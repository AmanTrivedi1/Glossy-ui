import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { topologicalOrder } from "../scripts/build.mjs";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distRoot = resolve(packageRoot, "dist");
const ajv = new Ajv2020({ allErrors: true });
addFormats(ajv);

test("registry build includes every source component and the shared theme", async () => {
  const registry = JSON.parse(
    await readFile(resolve(distRoot, "registry.json"), "utf8"),
  );
  assert.equal(registry.$schema, "https://glossy-ui.com/schema/registry.json");
  assert.equal(registry.name, "glossy-ui");
  assert.equal(registry.items[0].name, "glossy-theme");
  assert.equal(
    registry.items.filter((entry) => entry.type === "registry:ui").length,
    49,
  );
  assert.equal(Object.hasOwn(registry.items[0], "schemaVersion"), false);
  assert.match(registry.items[0].files[0].path, /^files\/glossy-theme\//);
  const itemSchema = JSON.parse(
    await readFile(resolve(distRoot, "registry-item.schema.json"), "utf8"),
  );
  const registrySchema = JSON.parse(
    await readFile(resolve(distRoot, "registry.schema.json"), "utf8"),
  );
  const registrySource = JSON.parse(
    await readFile(resolve(packageRoot, "registry/components.json"), "utf8"),
  );
  assert.equal(registrySource.items.length, 49);
  const configSchema = JSON.parse(
    await readFile(resolve(distRoot, "config.schema.json"), "utf8"),
  );
  for (const schema of [registrySchema, itemSchema, configSchema]) {
    assert.equal(ajv.validateSchema(schema), true, JSON.stringify(ajv.errors));
    assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
  }
  assert.equal(registrySchema.$id, "https://glossy-ui.com/schema/registry.json");
  assert.equal(itemSchema.$id, "https://glossy-ui.com/schema/registry-item.json");
  assert.equal(configSchema.$id, "https://glossy-ui.com/schema/config.json");
  ajv.addSchema(itemSchema);
  const validateRegistry = ajv.compile(registrySchema);
  assert.equal(
    validateRegistry(registrySource),
    true,
    `source registry failed validation: ${JSON.stringify(validateRegistry.errors)}`,
  );
  assert.equal(
    validateRegistry(registry),
    true,
    JSON.stringify(validateRegistry.errors),
  );
  const validateItem = ajv.compile(itemSchema);
  for (const schemaFile of [
    "registry.schema.json",
    "registry-item.schema.json",
    "config.schema.json",
  ]) {
    const schema = JSON.parse(await readFile(resolve(distRoot, schemaFile), "utf8"));
    assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
  }
  const names = new Set(registry.items.map((entry) => entry.name));
  assert.equal(names.size, registry.items.length, "registry item names must be unique");
  for (const entry of registry.items) {
    const detail = JSON.parse(
      await readFile(resolve(distRoot, `${entry.name}.json`), "utf8"),
    );
    assert.equal(detail.name, entry.name);
    assert.deepEqual(detail, entry, `${entry.name} standalone item differs from catalogue`);
    assert.equal(detail.$schema, "https://glossy-ui.com/schema/registry-item.json");
    assert.equal(
      validateItem(detail),
      true,
      `${entry.name} failed registry-item schema validation: ${JSON.stringify(validateItem.errors)}`,
    );
    assert.ok(detail.files.length > 0);
    const targets = new Set();
    for (const key of [
      "type",
      "title",
      "description",
      "registryDependencies",
      "dependencies",
      "devDependencies",
      "files",
    ]) {
      assert.deepEqual(detail[key], entry[key]);
    }
    for (const dependency of entry.registryDependencies) {
      assert.ok(names.has(dependency), `${entry.name} references missing ${dependency}`);
    }
    for (const file of detail.files) {
      assert.match(file.path, /^files\//);
      assert.equal(typeof file.target, "string");
      assert.ok(!targets.has(file.target), `${entry.name} repeats target ${file.target}`);
      targets.add(file.target);
      if (entry.name === "glossy-theme") {
        assert.ok(file.path.startsWith("files/glossy-theme/"));
        assert.equal(
          file.target,
          `@styles/${file.path.slice("files/glossy-theme/".length)}`,
        );
      } else {
        const sourcePrefix = `files/components/ui/${entry.name}/`;
        assert.ok(file.path.startsWith(sourcePrefix));
        assert.equal(
          file.target,
          `@ui/${entry.name}/${file.path.slice(sourcePrefix.length)}`,
        );
      }
      assert.equal(Number.isInteger(file.size), true);
      const filePath = resolve(distRoot, file.path);
      const relativePath = relative(distRoot, filePath);
      assert.ok(
        relativePath !== ".." &&
          !relativePath.startsWith(`..${sep}`) &&
          !relativePath.startsWith(`${sep}`),
        `${file.path} escapes the registry output`,
      );
      const bytes = await readFile(filePath);
      assert.equal(bytes.byteLength, file.size);
      assert.equal(
        `sha256-${createHash("sha256").update(bytes).digest("base64")}`,
        file.integrity,
      );
      if (file.type === "registry:ui") {
        const source = bytes.toString("utf8");
        assert.doesNotMatch(
          source,
          /(?:from\s*|import\s*)["']\.\.?\/[^"']+\.js["']/,
          `${file.path} retains NodeNext .js imports that cannot resolve to consumer TypeScript files`,
        );
        for (const match of source.matchAll(/(?:from\s*|import\s*)["'](\.\.?\/[^"']+)["']/g)) {
          const targetBase = resolve(dirname(filePath), match[1]);
          assert.ok(
            [targetBase, `${targetBase}.ts`, `${targetBase}.tsx`, `${targetBase}.css`]
              .some((candidate) => existsSync(candidate)),
            `${file.path} has unresolved local source import ${match[1]}`,
          );
        }
      }
    }
  }
  assert.equal(
    registry.items.find((entry) => entry.name === "button").files.length,
    2,
  );
  assert.equal(
    registry.items.find((entry) => entry.name === "card").files.length,
    2,
  );
  assert.equal(
    ajv.validate(configSchema, {
      $schema: "http://localhost:4173/config.schema.json",
      schemaVersion: 1,
      style: "default",
      registry: "http://localhost:4173/",
      registries: { "@glossy": "http://localhost:4173/{name}.json" },
      tailwind: { css: "src/app/globals.css", theme: "src/styles/glossy-ui" },
      aliases: {
        components: "@/components",
        ui: "@/components/ui",
        utils: "@/lib/utils",
      },
      paths: { ui: "src/components/ui" },
    }),
    true,
    JSON.stringify(ajv.errors),
  );
});

test("registry records internal and external dependencies from source imports", async () => {
  const registry = JSON.parse(
    await readFile(resolve(distRoot, "registry.json"), "utf8"),
  );
  const byName = new Map(registry.items.map((entry) => [entry.name, entry]));

  assert.ok(byName.get("attachment").registryDependencies.includes("button"));
  assert.ok(byName.get("attachment").dependencies.includes("@radix-ui/react-slot@^1.5.0"));
  assert.ok(
    byName.get("sidebar").registryDependencies.includes("sheet"),
  );
  assert.ok(byName.get("sidebar").registryDependencies.includes("tooltip"));
});

test("dependency ordering is recursive, unique, and cycle-safe", () => {
  const entries = [
    { name: "theme", registryDependencies: [] },
    { name: "button", registryDependencies: ["theme"] },
    { name: "card", registryDependencies: ["theme"] },
    { name: "attachment", registryDependencies: ["button", "theme"] },
  ];

  assert.deepEqual(
    topologicalOrder(entries, ["attachment", "button"]).map((entry) => entry.name),
    ["theme", "button", "attachment"],
  );
  assert.throws(
    () =>
      topologicalOrder(
        [
          { name: "a", registryDependencies: ["b"] },
          { name: "b", registryDependencies: ["a"] },
        ],
        ["a"],
      ),
    /Circular registry dependency detected/,
  );
  assert.throws(() => topologicalOrder(entries, ["unknown"]), /Unknown registry dependency/);
});

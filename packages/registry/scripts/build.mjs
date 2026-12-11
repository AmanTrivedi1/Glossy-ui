import { createHash } from "node:crypto";
import {
  access,
  copyFile,
  mkdir,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDir, "../../..");
const componentsRoot = resolve(
  repositoryRoot,
  "packages/react/src/components",
);
const stylesRoot = resolve(repositoryRoot, "packages/styles/src");
const reactPackagePath = resolve(repositoryRoot, "packages/react/package.json");
const manifestPath = resolve(scriptDir, "../registry/components.json");
const schemaRoot = resolve(scriptDir, "../schemas");
const hostingRoot = resolve(scriptDir, "../hosting");
const outputRoot = resolve(scriptDir, "../dist");
const registrySchema = "https://glossy-ui.com/schema/registry.json";
const itemSchema = "https://glossy-ui.com/schema/registry-item.json";
const peerDependencies = {
  react: "^18.2.0 || ^19.0.0",
  "react-dom": "^18.2.0 || ^19.0.0",
};

function toPosix(value) {
  return value.split(sep).join("/");
}

function assertSafeRelativePath(value, label) {
  if (
    typeof value !== "string" ||
    value.length === 0 ||
    value.includes("\\") ||
    value.startsWith("/") ||
    value.split("/").some((part) => part === ".." || part === "." || part === "")
  ) {
    throw new Error(`${label} must be a safe, non-empty relative path.`);
  }
}

function packageForImport(specifier, dependencies) {
  return Object.keys(dependencies)
    .sort((left, right) => right.length - left.length)
    .find(
      (name) =>
        specifier === name || specifier.startsWith(`${name}/`),
    );
}

function sourceImports(source) {
  return Array.from(
    source.matchAll(/(?:from\s*|import\s*)["']([^"']+)["']/g),
    (match) => match[1],
  );
}

function assertValid(label, validate, value) {
  if (!validate(value)) {
    throw new Error(
      `${label} does not match the Glossy UI schema: ${JSON.stringify(validate.errors)}`,
    );
  }
}

function rewriteRelativeJsImports(source) {
  return source.replace(
    /(["'])(\.\.?\/[^"']+)\.js\1/g,
    (_match, quote, specifier) => `${quote}${specifier}${quote}`,
  );
}

export function topologicalOrder(entries, requestedNames) {
  const byName = new Map(entries.map((entry) => [entry.name, entry]));
  const complete = new Set();
  const active = [];
  const result = [];

  function visit(name) {
    const entry = byName.get(name);
    if (!entry) {
      throw new Error(`Unknown registry dependency "${name}".`);
    }
    if (complete.has(name)) {
      return;
    }
    if (active.includes(name)) {
      const cycle = [...active.slice(active.indexOf(name)), name].join(" -> ");
      throw new Error(`Circular registry dependency detected: ${cycle}.`);
    }

    active.push(name);
    for (const dependency of entry.registryDependencies) {
      visit(dependency);
    }
    active.pop();
    complete.add(name);
    result.push(entry);
  }

  for (const name of requestedNames) {
    visit(name);
  }

  return result;
}

async function listSourceFiles(root) {
  const files = [];
  async function visit(directory) {
    for (const item of await readdir(directory, { withFileTypes: true })) {
      const fullPath = resolve(directory, item.name);
      if (item.isDirectory()) {
        await visit(fullPath);
      } else if (item.isFile() && /\.(?:tsx?|css)$/.test(item.name)) {
        files.push(fullPath);
      }
    }
  }
  await visit(root);
  return files.sort();
}

async function readComponentSources(name) {
  const componentDir = resolve(componentsRoot, name);
  await access(componentDir);
  const paths = (await listSourceFiles(componentDir)).filter(
    (path) => !path.endsWith(".d.ts"),
  );
  if (!paths.some((path) => path.endsWith(".tsx"))) {
    throw new Error(`Component "${name}" has no TSX implementation.`);
  }

  return Promise.all(
    paths.map(async (sourcePath) => ({
      sourcePath,
      source: rewriteRelativeJsImports(await readFile(sourcePath, "utf8")),
      fileName: toPosix(relative(componentDir, sourcePath)),
    })),
  );
}

function describeComponentMetadata(sourceFiles, name, dependencyVersions) {
  const registryDependencies = new Set(["glossy-theme"]);
  const dependencies = new Map();
  for (const file of sourceFiles) {
    for (const specifier of sourceImports(file.source)) {
      if (specifier === "react" || specifier === "react-dom") {
        continue;
      }
      if (specifier.startsWith(".")) {
        const importPath = specifier.replace(/\.js$/, "");
        const referencedName = importPath.match(/^\.\.\/([^/]+)\//)?.[1];
        if (referencedName && referencedName !== name) {
          registryDependencies.add(referencedName);
        }
        continue;
      }

      const packageName = packageForImport(specifier, dependencyVersions);
      if (!packageName) {
        throw new Error(
          `Component "${name}" imports "${specifier}", which is not declared in packages/react/package.json.`,
        );
      }
      dependencies.set(packageName, dependencyVersions[packageName]);
    }
  }

  return {
    registryDependencies: [...registryDependencies].sort((a, b) => {
      if (a === "glossy-theme") return -1;
      if (b === "glossy-theme") return 1;
      return a.localeCompare(b);
    }),
    dependencies: Object.fromEntries([...dependencies].sort()),
  };
}

async function copySourceFile(sourcePath, relativeOutputPath, contents) {
  assertSafeRelativePath(relativeOutputPath, "Registry output path");
  const outputPath = resolve(outputRoot, "files", relativeOutputPath);
  const text = contents === undefined ? await readFile(sourcePath) : Buffer.from(contents);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, text);
  return {
    path: `files/${toPosix(relativeOutputPath)}`,
    integrity: `sha256-${createHash("sha256").update(text).digest("base64")}`,
    size: text.byteLength,
  };
}

async function writeJson(relativePath, value) {
  const path = resolve(outputRoot, relativePath);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

export async function buildRegistry() {
  const registrySchemaDefinition = JSON.parse(
    await readFile(resolve(schemaRoot, "registry.schema.json"), "utf8"),
  );
  const itemSchemaDefinition = JSON.parse(
    await readFile(resolve(schemaRoot, "registry-item.schema.json"), "utf8"),
  );
  const configSchemaDefinition = JSON.parse(
    await readFile(resolve(schemaRoot, "config.schema.json"), "utf8"),
  );
  const validator = new Ajv2020({ allErrors: true });
  addFormats(validator);
  for (const [label, schema] of [
    ["registry", registrySchemaDefinition],
    ["registry item", itemSchemaDefinition],
    ["configuration", configSchemaDefinition],
  ]) {
    if (!validator.validateSchema(schema)) {
      throw new Error(
        `Glossy UI ${label} schema is invalid: ${JSON.stringify(validator.errors)}`,
      );
    }
  }
  validator.addSchema(itemSchemaDefinition);
  const validateRegistry = validator.compile(registrySchemaDefinition);
  const validateItem = validator.compile(itemSchemaDefinition);
  const sourceManifest = JSON.parse(await readFile(manifestPath, "utf8"));
  assertValid("Registry source", validateRegistry, sourceManifest);
  if (
    sourceManifest.$schema !== registrySchema ||
    typeof sourceManifest.name !== "string" ||
    typeof sourceManifest.homepage !== "string" ||
    !Array.isArray(sourceManifest.items)
  ) {
    throw new Error("Registry source must define a valid root registry and an items array.");
  }
  const reactPackage = JSON.parse(await readFile(reactPackagePath, "utf8"));
  const metadataByName = new Map(
    sourceManifest.items.map((item) => [item.name, item]),
  );
  if (
    metadataByName.size !== sourceManifest.items.length ||
    sourceManifest.items.some(
      (item) =>
        !item ||
        typeof item.name !== "string" ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.name) ||
        item.type !== "registry:ui" ||
        typeof item.description !== "string" ||
        (item.devDependencies !== undefined &&
          (!Array.isArray(item.devDependencies) ||
            !item.devDependencies.every((dependency) => typeof dependency === "string"))),
    )
  ) {
    throw new Error("Registry source contains an invalid or duplicate item definition.");
  }
  const concreteNames = [];
  for (const entry of await readdir(componentsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const files = await readdir(resolve(componentsRoot, entry.name));
    if (files.some((file) => file.endsWith(".tsx"))) {
      concreteNames.push(entry.name);
    }
  }
  concreteNames.sort();
  const metadataNames = [...metadataByName.keys()].sort();
  if (JSON.stringify(concreteNames) !== JSON.stringify(metadataNames)) {
    const missing = concreteNames.filter((name) => !metadataByName.has(name));
    const stale = metadataNames.filter((name) => !concreteNames.includes(name));
    throw new Error(
      `Registry component metadata does not match source folders. Missing metadata: ${missing.join(", ") || "none"}. Stale entries: ${stale.join(", ") || "none"}.`,
    );
  }

  await rm(outputRoot, { recursive: true, force: true });
  await mkdir(outputRoot, { recursive: true });
  const registryEntries = [];

  const styleFiles = (await listSourceFiles(stylesRoot)).filter(
    (path) => !path.endsWith(`${sep}tailwind.css`),
  );
  const themeFiles = [];
  for (const sourcePath of styleFiles) {
    const target = toPosix(relative(stylesRoot, sourcePath));
    const file = await copySourceFile(
      sourcePath,
      toPosix(join("glossy-theme", target)),
    );
    themeFiles.push({
      ...file,
      type: "registry:style",
      target: `@styles/${target}`,
    });
  }
  registryEntries.push({
    name: "glossy-theme",
    type: "registry:style",
    title: "Glossy UI Theme",
    description:
      "Tailwind CSS v4 design tokens, light and dark themes, and shared component styles.",
    registryDependencies: [],
    dependencies: [],
    devDependencies: [],
    files: themeFiles,
  });

  const componentEntries = [];
  for (const name of concreteNames) {
    const metadata = metadataByName.get(name);
    if (
      typeof metadata.description !== "string" ||
      metadata.description.trim().length === 0 ||
      metadata.type !== "registry:ui"
    ) {
      throw new Error(`Component "${name}" requires type registry:ui and a description.`);
    }
    const sourceFiles = await readComponentSources(name);
    const detected = describeComponentMetadata(
      sourceFiles,
      name,
      reactPackage.dependencies,
    );
    const files = [];
    for (const sourceFile of sourceFiles) {
      const relativePath = `components/ui/${name}/${sourceFile.fileName}`;
      const file = await copySourceFile(
        sourceFile.sourcePath,
        relativePath,
        sourceFile.source,
      );
      files.push({
        ...file,
        type: sourceFile.fileName.endsWith(".css")
          ? "registry:style"
          : "registry:ui",
        target: `@ui/${name}/${sourceFile.fileName}`,
      });
    }

    componentEntries.push({
      name,
      type: metadata.type,
      title: name
        .split("-")
        .map((part) => `${part[0].toUpperCase()}${part.slice(1)}`)
        .join(" "),
      description: metadata.description,
      registryDependencies: detected.registryDependencies,
      dependencies: Object.entries(detected.dependencies).map(
        ([packageName, version]) => `${packageName}@${version}`,
      ),
      devDependencies: metadata.devDependencies ?? [],
      meta: {
        glossy: {
          peerDependencies,
          requiredUtilities: [],
          requiredStyles: ["glossy-theme"],
        },
      },
      files,
    });
  }

  const allEntries = [...registryEntries, ...componentEntries];
  topologicalOrder(allEntries, componentEntries.map((entry) => entry.name));

  const generatedEntries = allEntries.map((entry) => ({
    $schema: itemSchema,
    ...entry,
  }));
  const generatedRegistry = {
    $schema: registrySchema,
    name: sourceManifest.name,
    homepage: sourceManifest.homepage,
    items: generatedEntries,
  };
  assertValid("Generated registry", validateRegistry, generatedRegistry);
  for (const entry of generatedEntries) {
    assertValid(`Generated item "${entry.name}"`, validateItem, entry);
  }
  await writeJson("registry.json", generatedRegistry);
  for (const entry of generatedEntries) {
    await writeJson(`${entry.name}.json`, entry);
  }

  await copyFile(
    resolve(schemaRoot, "registry.schema.json"),
    resolve(outputRoot, "registry.schema.json"),
  );
  await copyFile(
    resolve(schemaRoot, "registry-item.schema.json"),
    resolve(outputRoot, "registry-item.schema.json"),
  );
  await copyFile(
    resolve(schemaRoot, "config.schema.json"),
    resolve(outputRoot, "config.schema.json"),
  );
  await copyFile(resolve(hostingRoot, "_headers"), resolve(outputRoot, "_headers"));

  return allEntries;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const entries = await buildRegistry();
  console.log(`Built Glossy UI registry with ${entries.length - 1} components.`);
}

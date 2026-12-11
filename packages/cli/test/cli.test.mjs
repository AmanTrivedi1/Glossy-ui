import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createReadStream, existsSync } from "node:fs";
import { createServer } from "node:http";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { after, before, test } from "node:test";
import { spawn } from "node:child_process";

const cliRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const executable = resolve(cliRoot, "bin/glossy-ui.mjs");
const fixtureRoot = await mkdtemp(join(tmpdir(), "glossy-registry-fixture-"));
let server;
let registryUrl;

function integrity(content) {
  return `sha256-${createHash("sha256").update(content).digest("base64")}`;
}

async function writeEntry(entry, sourceFiles = []) {
  await writeFile(
    join(fixtureRoot, `${entry.name}.json`),
    `${JSON.stringify(entry, null, 2)}\n`,
  );
  for (const file of sourceFiles) {
    const target = resolve(fixtureRoot, file.path);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, file.content);
  }
}

async function createFixture() {
  const themeContent = "@theme inline { --color-glossy-test: #fff; }\n";
  const buttonContent = [
    'import type { ButtonHTMLAttributes } from "react";',
    "export function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {",
    "  return <button {...props} />;",
    "}",
    "",
  ].join("\n");
  const attachmentContent = [
    'import { Button } from "../button/index.js";',
    "export function Attachment() {",
    '  return <Button data-testid="attachment">Attachment</Button>;',
    "}",
    "",
  ].join("\n");
  const makeFile = (name, path, target, type, content) => ({
    path,
    target,
    type,
    integrity: integrity(content),
    size: Buffer.byteLength(content),
  });
  const themeFile = makeFile(
    "glossy-theme",
    "files/glossy-theme/index.css",
    "@styles/index.css",
    "registry:style",
    themeContent,
  );
  const buttonFile = makeFile(
    "button",
    "files/components/ui/button/index.ts",
    "@ui/button/index.ts",
    "registry:ui",
    'export { Button } from "./button.js";\n',
  );
  const buttonSourceFile = makeFile(
    "button",
    "files/components/ui/button/button.tsx",
    "@ui/button/button.tsx",
    "registry:ui",
    buttonContent,
  );
  const attachmentFile = makeFile(
    "attachment",
    "files/components/ui/attachment/index.ts",
    "@ui/attachment/index.ts",
    "registry:ui",
    'export { Attachment } from "./attachment.js";\n',
  );
  const attachmentSourceFile = makeFile(
    "attachment",
    "files/components/ui/attachment/attachment.tsx",
    "@ui/attachment/attachment.tsx",
    "registry:ui",
    attachmentContent,
  );
  const entries = [
    {
      name: "glossy-theme",
      type: "registry:style",
      title: "Glossy theme",
      description: "Test theme styles.",
      registryDependencies: [],
      dependencies: [],
      devDependencies: [],
      files: [themeFile],
    },
    {
      name: "button",
      type: "registry:ui",
      title: "Button",
      description: "Test button component.",
      registryDependencies: ["glossy-theme"],
      dependencies: [],
      devDependencies: ["prettier@3.0.0"],
      files: [buttonFile, buttonSourceFile],
    },
    {
      name: "attachment",
      type: "registry:ui",
      title: "Attachment",
      description: "Test attachment component.",
      registryDependencies: ["button", "glossy-theme"],
      dependencies: ["@radix-ui/react-slot@^1.2.0"],
      devDependencies: [],
      files: [attachmentFile, attachmentSourceFile],
    },
    {
      name: "inline-ui",
      type: "registry:ui",
      title: "Inline UI",
      description: "Test a standard item with inline file content.",
      registryDependencies: [],
      dependencies: [],
      devDependencies: [],
      files: [{
        path: "inline-ui.tsx",
        target: "@ui/inline-ui.tsx",
        type: "registry:ui",
        content: "export function InlineUI() { return null; }\n",
      }],
    },
  ];

  for (const entry of entries) {
    const sourceFiles = entry.files.map((file) => {
      const contents = file.content ?? (file === themeFile
        ? themeContent
        : file === buttonSourceFile
          ? buttonContent
          : file === attachmentSourceFile
            ? attachmentContent
            : file === buttonFile
              ? 'export { Button } from "./button.js";\n'
              : 'export { Attachment } from "./attachment.js";\n');
      return { path: file.path, content: contents };
    });
    await writeEntry(entry, sourceFiles);
  }

  await writeFile(
    join(fixtureRoot, "invalid-item.json"),
    JSON.stringify({
      name: "invalid-item",
      type: "registry:ui",
      files: [{ path: "../outside.tsx", type: "registry:ui" }],
    }),
  );
  const index = {
    $schema: "https://glossy-ui.com/schema/registry.json",
    name: "glossy-ui",
    homepage: "https://github.com/AmanTrivedi1/Glossy-ui",
    items: entries,
  };
  await writeFile(join(fixtureRoot, "registry.json"), JSON.stringify(index));
}

function run(cwd, args) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(process.execPath, [executable, ...args], {
      cwd,
      env: process.env,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => (stdout += chunk));
    child.stderr.setEncoding("utf8").on("data", (chunk) => (stderr += chunk));
    child.on("error", reject);
    child.on("close", (code) => resolvePromise({ code, stdout, stderr }));
  });
}

async function createConsumer({ tailwind = true } = {}) {
  const cwd = await mkdtemp(join(tmpdir(), "glossy-consumer-"));
  await writeFile(
    join(cwd, "package.json"),
    JSON.stringify({
      name: "glossy-consumer",
      version: "1.0.0",
      packageManager: "pnpm@10.0.0",
      ...(tailwind ? { devDependencies: { tailwindcss: "^4.1.0" } } : {}),
    }),
  );
  await mkdir(join(cwd, "src/app"), { recursive: true });
  await writeFile(
    join(cwd, "src/app/globals.css"),
    '@import "tailwindcss";\nbody { color: red; }\n',
  );
  return cwd;
}

async function initialize(cwd) {
  return run(cwd, ["init", "--registry", registryUrl, "--no-install"]);
}

before(async () => {
  await createFixture();
  server = createServer((request, response) => {
    const requestUrl = new URL(request.url ?? "/", registryUrl ?? "http://localhost");
    const isCorrupt = requestUrl.pathname.startsWith("/corrupt/");
    const pathname = decodeURIComponent(
      isCorrupt ? requestUrl.pathname.slice("/corrupt".length) : requestUrl.pathname,
    );
    const target = resolve(fixtureRoot, `.${pathname}`);
    const relativePath = relative(fixtureRoot, target);
    if (relativePath === ".." || relativePath.startsWith(`..${sep}`)) {
      response.writeHead(400).end();
      return;
    }
    if (!existsSync(target)) {
      response.writeHead(404, { "content-type": "application/json" });
      response.end(JSON.stringify({ error: "Not found" }));
      return;
    }
    response.writeHead(200, {
      "content-type": target.endsWith(".json")
        ? "application/json; charset=utf-8"
        : "text/plain; charset=utf-8",
    });
    if (isCorrupt && pathname.endsWith("/button.tsx")) {
      response.end("tampered registry payload");
      return;
    }
    createReadStream(target).pipe(response);
  });
  await new Promise((resolvePromise) => {
    server.listen(0, "127.0.0.1", resolvePromise);
  });
  const address = server.address();
  registryUrl = `http://127.0.0.1:${address.port}/`;
});

after(async () => {
  await new Promise((resolvePromise, reject) => {
    server.close((error) => (error ? reject(error) : resolvePromise()));
  });
  await Promise.all([
    rm(fixtureRoot, { recursive: true, force: true }),
  ]);
});

test("init configures Tailwind v4 and preserves the existing stylesheet", async () => {
  const cwd = await createConsumer();
  try {
    const result = await initialize(cwd);
    assert.equal(result.code, 0, result.stderr);
    const config = JSON.parse(await readFile(join(cwd, "glossy-ui.json"), "utf8"));
    assert.equal(config.registry, registryUrl);
    assert.equal(config.$schema, new URL("config.schema.json", registryUrl).toString());
    const css = await readFile(join(cwd, "src/app/globals.css"), "utf8");
    assert.match(css, /@import "tailwindcss";/);
    assert.match(css, /body \{ color: red; \}/);
    assert.match(css, /@import "\.\.\/styles\/glossy-ui\/index\.css";/);
    assert.match(css, /@source "\.\.\/components\/ui";/);
    assert.equal(
      await readFile(join(cwd, "src/styles/glossy-ui/index.css"), "utf8"),
      "@theme inline { --color-glossy-test: #fff; }\n",
    );
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("init rejects a non-Tailwind-v4 consumer before writing configuration", async () => {
  const cwd = await createConsumer({ tailwind: false });
  try {
    const result = await initialize(cwd);
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /Tailwind CSS v4/);
    await assert.rejects(readFile(join(cwd, "glossy-ui.json")));
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("add recursively installs dependencies and reports external packages", async () => {
  const cwd = await createConsumer();
  try {
    const initialized = await initialize(cwd);
    assert.equal(initialized.code, 0, initialized.stderr);
    const result = await run(cwd, ["add", "attachment", "--no-install"]);
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /@radix-ui\/react-slot/);
    assert.match(result.stdout, /prettier@3\.0\.0 \(dev\)/);
    assert.match(result.stdout, /Installed Button/);
    assert.equal(
      await readFile(join(cwd, "src/components/ui/attachment/attachment.tsx"), "utf8"),
      [
        'import { Button } from "../button/index.js";',
        "export function Attachment() {",
        '  return <Button data-testid="attachment">Attachment</Button>;',
        "}",
        "",
      ].join("\n"),
    );
    assert.equal(
      await readFile(join(cwd, "src/components/ui/button/index.ts"), "utf8"),
      'export { Button } from "./button.js";\n',
    );
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("add accepts configured registry namespaces and direct item URLs", async () => {
  const cwd = await createConsumer();
  try {
    const initialized = await initialize(cwd);
    assert.equal(initialized.code, 0, initialized.stderr);
    const namespaced = await run(cwd, ["add", "@glossy/button", "--no-install"]);
    assert.equal(namespaced.code, 0, namespaced.stderr);
    assert.match(namespaced.stdout, /Installed Button/);

    const direct = await run(cwd, [
      "add",
      `${registryUrl}button.json`,
      "--no-install",
    ]);
    assert.equal(direct.code, 0, direct.stderr);
    assert.match(direct.stdout, /Installed Button/);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("add accepts standard inline registry file content", async () => {
  const cwd = await createConsumer();
  try {
    const initialized = await initialize(cwd);
    assert.equal(initialized.code, 0, initialized.stderr);
    const result = await run(cwd, ["add", "inline-ui", "--no-install"]);
    assert.equal(result.code, 0, result.stderr);
    assert.equal(
      await readFile(join(cwd, "src/components/ui/inline-ui.tsx"), "utf8"),
      "export function InlineUI() { return null; }\n",
    );
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("add refuses conflicting files unless overwrite is explicit", async () => {
  const cwd = await createConsumer();
  try {
    const initialized = await initialize(cwd);
    assert.equal(initialized.code, 0, initialized.stderr);
    const first = await run(cwd, ["add", "button"]);
    assert.equal(first.code, 0, first.stderr);
    const target = join(cwd, "src/components/ui/button/button.tsx");
    await writeFile(target, "local edit\n");

    const refused = await run(cwd, ["add", "button"]);
    assert.notEqual(refused.code, 0);
    assert.match(refused.stderr, /--overwrite/);
    assert.equal(await readFile(target, "utf8"), "local edit\n");

    const overwritten = await run(cwd, ["add", "button", "--overwrite"]);
    assert.equal(overwritten.code, 0, overwritten.stderr);
    assert.match(await readFile(target, "utf8"), /ButtonHTMLAttributes/);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("add keeps conflicting files when --skip-existing is selected", async () => {
  const cwd = await createConsumer();
  try {
    const initialized = await initialize(cwd);
    assert.equal(initialized.code, 0, initialized.stderr);
    const first = await run(cwd, ["add", "button", "--no-install"]);
    assert.equal(first.code, 0, first.stderr);
    const target = join(cwd, "src/components/ui/button/button.tsx");
    await writeFile(target, "consumer-owned edit\n");

    const result = await run(cwd, ["add", "button", "--skip-existing", "--no-install"]);
    assert.equal(result.code, 0, result.stderr);
    assert.equal(await readFile(target, "utf8"), "consumer-owned edit\n");
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("add verifies source integrity before writing component files", async () => {
  const cwd = await createConsumer();
  try {
    const initialized = await initialize(cwd);
    assert.equal(initialized.code, 0, initialized.stderr);
    const result = await run(cwd, [
      "add",
      "button",
      "--registry",
      `${registryUrl}corrupt/`,
      "--no-install",
    ]);
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /Integrity check failed/);
    await assert.rejects(
      readFile(join(cwd, "src/components/ui/button/button.tsx")),
    );
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("add rejects missing registry entries without creating component files", async () => {
  const cwd = await createConsumer();
  try {
    const initialized = await initialize(cwd);
    assert.equal(initialized.code, 0, initialized.stderr);
    const result = await run(cwd, ["add", "missing-component"]);
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /not available/i);
    await assert.rejects(readFile(join(cwd, "src/components/ui/missing-component/index.ts")));
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("add rejects invalid registry item metadata before writing files", async () => {
  const cwd = await createConsumer();
  try {
    const initialized = await initialize(cwd);
    assert.equal(initialized.code, 0, initialized.stderr);
    const result = await run(cwd, [
      "add",
      `${registryUrl}invalid-item.json`,
      "--no-install",
    ]);
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /Registry file path is invalid/);
    assert.equal(existsSync(join(cwd, "src/components/ui/outside.tsx")), false);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("list reports registry network failures explicitly", async () => {
  const cwd = await createConsumer();
  try {
    const result = await run(cwd, ["list", "--registry", "http://127.0.0.1:1/"]);
    assert.notEqual(result.code, 0);
    assert.match(result.stderr, /Could not reach registry/);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("list and info read component metadata from the configured registry", async () => {
  const cwd = await createConsumer();
  try {
    const initialized = await initialize(cwd);
    assert.equal(initialized.code, 0, initialized.stderr);
    const list = await run(cwd, ["list"]);
    assert.equal(list.code, 0, list.stderr);
    assert.match(list.stdout, /attachment/);
    const info = await run(cwd, ["info", "attachment"]);
    assert.equal(info.code, 0, info.stderr);
    assert.match(info.stdout, /Test attachment component/);
    assert.match(info.stdout, /@radix-ui\/react-slot/);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

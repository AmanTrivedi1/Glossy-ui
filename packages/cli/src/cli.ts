#!/usr/bin/env node

import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import {
  access,
  mkdir,
  readFile,
  writeFile,
} from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createInterface } from "node:readline/promises";

const configFileName = "glossy-ui.json";

type RegistryFile = {
  path: string;
  target?: string;
  type: string;
  content?: string;
  integrity?: string;
  size?: number;
};

type RegistryItem = {
  name: string;
  type: string;
  title?: string;
  description?: string;
  registryDependencies?: string[];
  dependencies?: string[];
  devDependencies?: string[];
  files?: RegistryFile[];
  meta?: Record<string, unknown>;
};

type RegistryIndex = {
  name: string;
  homepage: string;
  items: RegistryItem[];
};

type GlossyConfig = {
  $schema: string;
  schemaVersion: 1;
  style: "default";
  registry: string;
  tailwind: {
    css: string;
    theme: string;
  };
  aliases: {
    components: string;
    ui: string;
    utils: string;
  };
  registries?: Record<string, string>;
  paths: {
    ui: string;
  };
};

type Options = {
  registry?: string;
  overwrite: boolean;
  skipExisting: boolean;
  noInstall: boolean;
};

type ParsedArguments = {
  command: string;
  values: string[];
  options: Options;
};

function log(message: string): void {
  process.stdout.write(`${message}\n`);
}

function fail(message: string): never {
  throw new Error(message);
}

function normalizeRegistryUrl(value: string): URL {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return fail(`Invalid registry URL "${value}".`);
  }
  if (!["http:", "https:", "file:"].includes(url.protocol)) {
    return fail("Registry URL must use HTTPS, HTTP, or a local file URL.");
  }
  if (url.pathname.endsWith("/registry.json")) {
    url.pathname = url.pathname.slice(0, -"registry.json".length);
  } else if (!url.pathname.endsWith("/")) {
    url.pathname += "/";
  }
  return url;
}

function parseArguments(args: string[]): ParsedArguments {
  const command = args[0] ?? "help";
  const values: string[] = [];
  const options: Options = {
    overwrite: false,
    skipExisting: false,
    noInstall: false,
  };

  for (let index = 1; index < args.length; index += 1) {
    const value = args[index];
    if (value === "--registry") {
      const next = args[index + 1];
      if (!next || next.startsWith("--")) {
        fail("--registry requires a URL.");
      }
      options.registry = next;
      index += 1;
    } else if (value.startsWith("--registry=")) {
      options.registry = value.slice("--registry=".length);
    } else if (value === "--overwrite") {
      options.overwrite = true;
    } else if (value === "--skip-existing") {
      options.skipExisting = true;
    } else if (value === "--no-install") {
      options.noInstall = true;
    } else if (value === "--help" || value === "-h") {
      return { command: "help", values: [], options };
    } else if (value.startsWith("--")) {
      fail(`Unknown option "${value}".`);
    } else {
      values.push(value);
    }
  }

  if (options.overwrite && options.skipExisting) {
    fail("Choose either --overwrite or --skip-existing, not both.");
  }

  return { command, values, options };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateConfig(value: unknown): GlossyConfig {
  if (!isRecord(value)) {
    return fail(`${configFileName} must contain a JSON object.`);
  }
  const tailwind = value.tailwind;
  const aliases = value.aliases;
  const paths = value.paths;
  const registries = value.registries;
  const registriesValid =
    registries === undefined ||
    (isRecord(registries) &&
      Object.entries(registries).every(
        ([namespace, template]) =>
          /^@[a-z0-9][a-z0-9._-]*$/.test(namespace) &&
          typeof template === "string" &&
          template.includes("{name}") &&
          !template.includes(".."),
      ));
  if (
    (value.schemaVersion !== undefined && value.schemaVersion !== 1) ||
    value.style !== "default" ||
    typeof value.registry !== "string" ||
    !isRecord(tailwind) ||
    typeof tailwind.css !== "string" ||
    typeof tailwind.theme !== "string" ||
    !isRecord(aliases) ||
    typeof aliases.components !== "string" ||
    typeof aliases.ui !== "string" ||
    typeof aliases.utils !== "string" ||
    !isRecord(paths) ||
    typeof paths.ui !== "string" ||
    !registriesValid
  ) {
    return fail(
    `${configFileName} is invalid. Run "glossy-ui init" and check its schema version, Tailwind paths, aliases, and install paths.`,
    );
  }

  return value as GlossyConfig;
}

async function readJsonFile(path: string): Promise<unknown> {
  try {
    return JSON.parse(await readFile(path, "utf8")) as unknown;
  } catch (error) {
    if (isRecord(error) && error.code === "ENOENT") {
      throw error;
    }
    return fail(`Could not read valid JSON from "${path}": ${String(error)}`);
  }
}

async function readConsumerConfig(cwd: string): Promise<GlossyConfig> {
  const configPath = resolve(cwd, configFileName);
  try {
    return validateConfig(await readJsonFile(configPath));
  } catch (error) {
    if (isRecord(error) && error.code === "ENOENT") {
      return fail(
        `Glossy UI is not initialized in this project. Run "glossy-ui init --registry <URL>" first.`,
      );
    }
    throw error;
  }
}

async function readResource(
  registryUrl: URL,
  relativePath: string,
): Promise<Uint8Array> {
  validateRegistryPath(relativePath, "Registry resource path");
  const resourceUrl = new URL(relativePath, registryUrl);
  if (registryUrl.protocol === "file:") {
    return readFile(fileURLToPath(resourceUrl));
  }
  let response: Response;
  try {
    response = await fetch(resourceUrl, {
      headers: { accept: "application/json, application/octet-stream" },
    });
  } catch (error) {
    return fail(`Could not reach registry at ${resourceUrl}: ${String(error)}`);
  }
  if (!response.ok) {
    return fail(
      `Registry request failed (${response.status} ${response.statusText}) for ${resourceUrl}.`,
    );
  }
  return new Uint8Array(await response.arrayBuffer());
}

function validateRegistryPath(value: string, label: string): void {
  if (
    typeof value !== "string" ||
    value.length === 0 ||
    value.includes("\\") ||
    value.startsWith("/") ||
    value.split("/").some((part) => part === ".." || part === "." || part === "")
  ) {
    fail(`${label} is invalid.`);
  }
}

const registryTypes = new Set([
  "registry:lib",
  "registry:block",
  "registry:component",
  "registry:ui",
  "registry:hook",
  "registry:theme",
  "registry:page",
  "registry:file",
  "registry:style",
  "registry:base",
  "registry:item",
]);

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function validateRegistryItem(value: unknown): RegistryItem {
  if (
    !isRecord(value) ||
    typeof value.name !== "string" ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.name) ||
    typeof value.type !== "string" ||
    !registryTypes.has(value.type) ||
    (value.title !== undefined && typeof value.title !== "string") ||
    (value.description !== undefined && typeof value.description !== "string") ||
    (value.registryDependencies !== undefined &&
      !isStringArray(value.registryDependencies)) ||
    (value.dependencies !== undefined && !isStringArray(value.dependencies)) ||
    (value.devDependencies !== undefined && !isStringArray(value.devDependencies)) ||
    (value.files !== undefined && !Array.isArray(value.files))
  ) {
    return fail("Registry item does not match the supported registry item schema.");
  }

  const files = (value.files ?? []).map((file): RegistryFile => {
    if (
      !isRecord(file) ||
      typeof file.path !== "string" ||
      typeof file.type !== "string" ||
      !registryTypes.has(file.type) ||
      (file.target !== undefined && typeof file.target !== "string") ||
      (file.content !== undefined && typeof file.content !== "string") ||
      (file.integrity !== undefined &&
        (typeof file.integrity !== "string" ||
          !/^sha256-[A-Za-z0-9+/]+={0,2}$/.test(file.integrity))) ||
      (file.size !== undefined &&
        (!Number.isInteger(file.size) || (file.size as number) < 0)) ||
      (["registry:page", "registry:file"].includes(file.type) &&
        typeof file.target !== "string")
    ) {
      return fail(`Registry item "${value.name}" contains an invalid file.`);
    }
    validateRegistryPath(file.path, "Registry file path");
    if (file.target !== undefined) {
      validateRegistryPath(file.target, "Registry target");
    }
    return file as RegistryFile;
  });

  if (value.meta !== undefined && !isRecord(value.meta)) {
    return fail(`Registry item "${value.name}" has invalid metadata.`);
  }
  if (
    isRecord(value.meta) &&
    isRecord(value.meta.glossy) &&
    value.meta.glossy.peerDependencies !== undefined &&
    !isRecord(value.meta.glossy.peerDependencies)
  ) {
    return fail(`Registry item "${value.name}" has invalid Glossy UI peer metadata.`);
  }

  return { ...(value as unknown as RegistryItem), files };
}

function isValidPackageName(name: string): boolean {
  return /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/.test(name);
}

function parsePackageDependency(value: string): [string, string | undefined] {
  const versionDelimiter = value.lastIndexOf("@");
  const scopedStart = value.startsWith("@") ? value.indexOf("/") : -1;
  const hasVersion = versionDelimiter > scopedStart;
  const name = hasVersion ? value.slice(0, versionDelimiter) : value;
  const version = hasVersion ? value.slice(versionDelimiter + 1) : undefined;
  if (
    !isValidPackageName(name) ||
    (version !== undefined &&
      !/^(?:\^|~|>=|<=)?\d+(?:\.\d+|\.x)*(?:-[A-Za-z0-9.-]+)?$/.test(version))
  ) {
    return fail(`Registry contains an unsafe or invalid npm dependency "${value}".`);
  }
  return [name, version];
}

async function loadRegistry(registryUrl: URL): Promise<RegistryIndex> {
  const bytes = await readResource(registryUrl, "registry.json");
  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder().decode(bytes)) as unknown;
  } catch (error) {
    return fail(`Registry index is not valid JSON: ${String(error)}`);
  }
  if (
    !isRecord(parsed) ||
    typeof parsed.name !== "string" ||
    typeof parsed.homepage !== "string" ||
    !Array.isArray(parsed.items)
  ) {
    return fail("Registry catalogue does not match the supported registry schema.");
  }

  const items = parsed.items.map(validateRegistryItem);
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.name)) {
      fail(`Registry contains duplicate item "${item.name}".`);
    }
    seen.add(item.name);
  }
  return { ...(parsed as unknown as RegistryIndex), items };
}

type ResolvedRegistryItem = {
  item: RegistryItem;
  registryUrl: URL;
  itemUrl: URL;
};

function itemUrlForReference(
  reference: string,
  registryUrl: URL,
  config: GlossyConfig,
): URL | undefined {
  try {
    const url = new URL(reference);
    if (["http:", "https:", "file:"].includes(url.protocol)) return url;
  } catch {
    // Non-URL registry references are names resolved below.
  }

  if (reference.startsWith("@")) {
    const slash = reference.indexOf("/");
    if (slash < 2) {
      return fail(`Invalid namespaced registry item "${reference}".`);
    }
    const namespace = reference.slice(0, slash);
    const name = reference.slice(slash + 1);
    const template = config.registries?.[namespace];
    if (!template || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
      return fail(`Registry namespace "${namespace}" is not configured.`);
    }
    const url = template.replace("{name}", name);
    return normalizeItemUrl(url);
  }

  validateRegistryPath(reference, "Registry item name");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(reference)) {
    return fail(`Invalid registry item name "${reference}".`);
  }
  return new URL(`${reference}.json`, registryUrl);
}

function normalizeItemUrl(value: string): URL {
  try {
    const url = new URL(value);
    if (!["http:", "https:", "file:"].includes(url.protocol)) {
      return fail("Registry item URL must use HTTPS, HTTP, or a local file URL.");
    }
    return url;
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("Registry item URL")) {
      throw error;
    }
    return fail(`Invalid registry item URL "${value}".`);
  }
}

function registryRootForItem(itemUrl: URL): URL {
  return new URL("./", itemUrl);
}

async function readRegistryItem(itemUrl: URL): Promise<RegistryItem> {
  const registryUrl = registryRootForItem(itemUrl);
  const relativePath = itemUrl.pathname.split("/").pop();
  if (!relativePath || !relativePath.endsWith(".json")) {
    return fail(`Registry item URL "${itemUrl}" must end in .json.`);
  }
  const bytes = await readResource(registryUrl, relativePath);
  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder().decode(bytes)) as unknown;
  } catch (error) {
    return fail(`Registry item at "${itemUrl}" is not valid JSON: ${String(error)}`);
  }
  return validateRegistryItem(parsed);
}

async function resolveRegistryItems(
  references: string[],
  registryUrl: URL,
  config: GlossyConfig,
): Promise<ResolvedRegistryItem[]> {
  const complete = new Set<string>();
  const active: string[] = [];
  const result: ResolvedRegistryItem[] = [];
  const catalogCache = new Map<string, Promise<RegistryIndex>>();

  async function visit(reference: string, parentRegistryUrl: URL): Promise<void> {
    const itemUrl = itemUrlForReference(reference, parentRegistryUrl, config);
    if (!itemUrl) return;
    const key = itemUrl.toString();
    if (complete.has(key)) return;
    const cycleAt = active.indexOf(key);
    if (cycleAt !== -1) {
      fail(`Circular registry dependency detected: ${[...active.slice(cycleAt), key].join(" -> ")}.`);
    }
    active.push(key);
    if (!/^(?:https?:|file:|@)/.test(reference)) {
      const catalogKey = parentRegistryUrl.toString();
      let catalogRequest = catalogCache.get(catalogKey);
      if (!catalogRequest) {
        catalogRequest = loadRegistry(parentRegistryUrl);
        catalogCache.set(catalogKey, catalogRequest);
      }
      const catalog = await catalogRequest;
      if (!catalog.items.some((item) => item.name === reference)) {
        fail(`Registry item "${reference}" is not available in ${parentRegistryUrl}.`);
      }
    }
    const item = await readRegistryItem(itemUrl);
    if (
      !reference.startsWith("http://") &&
      !reference.startsWith("https://") &&
      !reference.startsWith("file:") &&
      !reference.startsWith("@") &&
      item.name !== reference
    ) {
      fail(`Registry item identity mismatch for "${reference}".`);
    }
    const itemRegistryUrl = registryRootForItem(itemUrl);
    for (const dependency of item.registryDependencies ?? []) {
      await visit(dependency, itemRegistryUrl);
    }
    active.pop();
    complete.add(key);
    result.push({ item, registryUrl: itemRegistryUrl, itemUrl });
  }

  for (const reference of references) {
    await visit(reference, registryUrl);
  }
  return result;
}

function safeTargetPath(cwd: string, basePath: string, target: string): string {
  validateRegistryPath(target, "Registry target");
  const base = resolveProjectPath(cwd, basePath);
  const destination = resolve(base, target);
  const relativePath = relative(base, destination);
  if (
    relativePath === ".." ||
    relativePath.startsWith(`..${sep}`) ||
    isAbsolute(relativePath)
  ) {
    return fail(`Registry target "${target}" escapes the configured install path.`);
  }
  return destination;
}

function registryTargetPath(
  cwd: string,
  config: GlossyConfig,
  item: RegistryItem,
  file: RegistryFile,
): string {
  const target = file.target ?? file.path.split("/").pop();
  if (!target) {
    return fail(`Registry file "${file.path}" has no target filename.`);
  }
  if (target.startsWith("@ui/")) {
    return safeTargetPath(cwd, config.paths.ui, target.slice("@ui/".length));
  }
  if (target.startsWith("@styles/")) {
    return safeTargetPath(cwd, config.tailwind.theme, target.slice("@styles/".length));
  }
  if (target.startsWith("@components/")) {
    const aliasPath = config.aliases.components.replace(/^@\//, "");
    return safeTargetPath(cwd, aliasPath, target.slice("@components/".length));
  }
  const basePath = item.type === "registry:style"
    ? config.tailwind.theme
    : config.paths.ui;
  return safeTargetPath(cwd, basePath, target);
}

function resolveProjectPath(cwd: string, value: string): string {
  if (typeof value !== "string" || value.length === 0 || isAbsolute(value)) {
    return fail(`Project path "${value}" must be a non-empty relative path.`);
  }
  const destination = resolve(cwd, value);
  const relativePath = relative(cwd, destination);
  if (
    relativePath === ".." ||
    relativePath.startsWith(`..${sep}`) ||
    isAbsolute(relativePath)
  ) {
    return fail(`Project path "${value}" escapes the consumer project.`);
  }
  return destination;
}

async function hasFile(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch (error) {
    if (isRecord(error) && error.code === "ENOENT") return false;
    throw error;
  }
}

async function confirmOverwrite(paths: string[]): Promise<boolean> {
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    return fail(
      `Refusing to overwrite existing files:\n${paths.map((path) => `  ${path}`).join("\n")}\nUse --overwrite or --skip-existing to choose explicitly.`,
    );
  }
  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  try {
    const answer = await readline.question(
      `Overwrite ${paths.length} existing file(s)? [y/N] `,
    );
    return /^y(?:es)?$/i.test(answer.trim());
  } finally {
    readline.close();
  }
}

async function installEntries(
  entries: ResolvedRegistryItem[],
  config: GlossyConfig,
  cwd: string,
  options: Options,
): Promise<{
  externalDependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  written: string[];
}> {
  const sourceFiles: Array<{
    item: RegistryItem;
    registryUrl: URL;
    file: RegistryFile;
    bytes: Uint8Array;
  }> = [];
  const externalDependencies: Record<string, string> = {};
  const devDependencies: Record<string, string> = {};

  function collectDependencies(
    dependencies: string[],
    output: Record<string, string>,
  ): void {
    for (const dependency of dependencies) {
      const [name, version] = parsePackageDependency(dependency);
      const requestedVersion = version ?? "latest";
      const previous = output[name];
      if (previous && previous !== requestedVersion) {
        fail(`Registry requested incompatible versions of "${name}".`);
      }
      output[name] = requestedVersion;
    }
  }

  for (const { item, registryUrl } of entries) {
    collectDependencies(item.dependencies ?? [], externalDependencies);
    collectDependencies(item.devDependencies ?? [], devDependencies);
    for (const file of item.files ?? []) {
      const bytes = file.content === undefined
        ? await readResource(registryUrl, file.path)
        : new TextEncoder().encode(file.content);
      if (file.integrity !== undefined) {
        const integrity = `sha256-${createHash("sha256").update(bytes).digest("base64")}`;
        if (integrity !== file.integrity) {
          fail(`Integrity check failed for registry file "${file.path}".`);
        }
      }
      if (file.size !== undefined && bytes.byteLength !== file.size) {
        fail(`File size check failed for registry file "${file.path}".`);
      }
      sourceFiles.push({
        item,
        registryUrl,
        file,
        bytes,
      });
    }
  }

  const resolvedFiles = sourceFiles.map(({ item, registryUrl, file, bytes }) => ({
    item,
    registryUrl,
    file,
    bytes,
    destination: registryTargetPath(cwd, config, item, file),
  }));

  const destinations = new Set<string>();
  for (const file of resolvedFiles) {
    if (destinations.has(file.destination)) {
      fail(`Registry entries conflict at "${file.destination}".`);
    }
    destinations.add(file.destination);
  }

  const existing: string[] = [];
  const identical = new Set<string>();
  for (const file of resolvedFiles) {
    if (!(await hasFile(file.destination))) continue;
    const current = await readFile(file.destination);
    const expectedHash = createHash("sha256").update(file.bytes).digest("base64");
    if (createHash("sha256").update(current).digest("base64") === expectedHash) {
      identical.add(file.destination);
    } else {
      existing.push(file.destination);
    }
  }

  let overwrite = options.overwrite;
  if (existing.length > 0 && !options.skipExisting && !overwrite) {
    overwrite = await confirmOverwrite(existing);
    if (!overwrite) {
      log("No files were overwritten.");
    }
  }

  const written: string[] = [];
  for (const file of resolvedFiles) {
    if (identical.has(file.destination)) {
      continue;
    }
    if (existing.includes(file.destination) && options.skipExisting) {
      continue;
    }
    if (existing.includes(file.destination) && !overwrite) {
      continue;
    }
    await mkdir(dirname(file.destination), { recursive: true });
    await writeFile(file.destination, file.bytes);
    written.push(file.destination);
  }

  if (written.length > 0) {
    await ensureTailwindIntegration(config, cwd);
  }
  return { externalDependencies, devDependencies, written };
}

function relativeCssPath(fromCssFile: string, targetPath: string): string {
  let path = relative(dirname(fromCssFile), targetPath).split(sep).join("/");
  if (!path.startsWith(".")) path = `./${path}`;
  return path;
}

async function ensureTailwindIntegration(
  config: GlossyConfig,
  cwd: string,
): Promise<void> {
  const cssPath = resolveProjectPath(cwd, config.tailwind.css);
  await mkdir(dirname(cssPath), { recursive: true });
  let css = "";
  if (await hasFile(cssPath)) {
    css = await readFile(cssPath, "utf8");
  }

  if (!/@import\s+["']tailwindcss["']/.test(css)) {
    css = `@import "tailwindcss";\n${css}`;
  }

  const themePath = resolve(
    resolveProjectPath(cwd, config.tailwind.theme),
    "index.css",
  );
  const themeImport = `@import "${relativeCssPath(cssPath, themePath)}";`;
  if (!css.includes(themeImport)) {
    css = `${css.trimEnd()}\n${themeImport}\n`;
  }

  const uiPath = resolveProjectPath(cwd, config.paths.ui);
  const sourceDirective = `@source "${relativeCssPath(cssPath, uiPath)}";`;
  if (!css.includes(sourceDirective)) {
    css = `${css.trimEnd()}\n${sourceDirective}\n`;
  }
  await writeFile(cssPath, css, "utf8");
}

async function readPackageJson(cwd: string): Promise<Record<string, unknown>> {
  const path = resolve(cwd, "package.json");
  try {
    const parsed = await readJsonFile(path);
    if (!isRecord(parsed)) return fail("Consumer package.json must be an object.");
    return parsed;
  } catch (error) {
    if (isRecord(error) && error.code === "ENOENT") {
      return fail("A package.json is required to initialize Glossy UI.");
    }
    throw error;
  }
}

function getDependencyVersion(
  packageJson: Record<string, unknown>,
  name: string,
): string | undefined {
  for (const field of ["dependencies", "devDependencies", "optionalDependencies"]) {
    const values = packageJson[field];
    if (isRecord(values) && typeof values[name] === "string") {
      return values[name];
    }
  }
  return undefined;
}

function detectTailwindV4(packageJson: Record<string, unknown>): void {
  const version = getDependencyVersion(packageJson, "tailwindcss");
  if (!version) {
    fail(
      "Tailwind CSS is not declared in package.json. Glossy UI source installs currently require Tailwind CSS v4.",
    );
  }
  const major = version.match(/(?:^|[^0-9])(\d+)(?:\.|$)/)?.[1];
  if (major !== "4") {
    fail(
      `Detected Tailwind CSS "${version}". Glossy UI source installs currently require Tailwind CSS v4.`,
    );
  }
}

async function findCssPath(cwd: string): Promise<string> {
  const candidates = [
    "src/app/globals.css",
    "app/globals.css",
    "src/globals.css",
    "src/index.css",
    "src/main.css",
    "globals.css",
  ];
  for (const path of candidates) {
    if (await hasFile(resolve(cwd, path))) return path;
  }

  const hasSrc = await hasFile(resolve(cwd, "src"));
  const frameworkPackage = await readPackageJson(cwd);
  const dependencies = [
    frameworkPackage.dependencies,
    frameworkPackage.devDependencies,
  ];
  const isNextProject = dependencies.some(
    (value) => isRecord(value) && "next" in value,
  );
  if (isNextProject) return hasSrc ? "src/app/globals.css" : "app/globals.css";
  return hasSrc ? "src/index.css" : "index.css";
}

function detectProject(packageJson: Record<string, unknown>): string {
  const dependencies = [packageJson.dependencies, packageJson.devDependencies];
  if (dependencies.some((value) => isRecord(value) && "next" in value)) {
    return "Next.js";
  }
  if (dependencies.some((value) => isRecord(value) && "vite" in value)) {
    return "Vite";
  }
  return "React";
}

function detectPackageManager(cwd: string, packageJson: Record<string, unknown>): string {
  if (
    typeof packageJson.packageManager === "string" &&
    /^(pnpm|npm|yarn|bun)@/.test(packageJson.packageManager)
  ) {
    return packageJson.packageManager.split("@")[0];
  }
  const lockfiles = [
    { manager: "pnpm", files: ["pnpm-lock.yaml", "pnpm-lock.yml"] },
    { manager: "yarn", files: ["yarn.lock"] },
    { manager: "bun", files: ["bun.lockb", "bun.lock"] },
    { manager: "npm", files: ["package-lock.json", "npm-shrinkwrap.json"] },
  ];
  let directory = resolve(cwd);
  while (true) {
    for (const { manager, files } of lockfiles) {
      if (files.some((file) => existsSync(resolve(directory, file)))) {
        return manager;
      }
    }
    const parent = dirname(directory);
    if (parent === directory) break;
    directory = parent;
  }
  return "npm";
}

function defaultConfig(
  registryUrl: URL,
  cssPath: string,
  hasSrc: boolean,
): GlossyConfig {
  const uiPath = hasSrc ? "src/components/ui" : "components/ui";
  const stylesPath = hasSrc ? "src/styles/glossy-ui" : "styles/glossy-ui";
  return {
    $schema: new URL("config.schema.json", registryUrl).toString(),
    schemaVersion: 1,
    style: "default",
    registry: registryUrl.toString(),
    tailwind: { css: cssPath, theme: stylesPath },
    aliases: {
      components: "@/components",
      ui: "@/components/ui",
      utils: "@/lib/utils",
    },
    registries: {
      "@glossy": `${registryUrl.toString()}{name}.json`,
    },
    paths: { ui: uiPath },
  };
}

function getRegistryUrl(options: Options, config?: GlossyConfig): URL {
  const value = options.registry ?? config?.registry;
  if (!value) {
    return fail(
      'A registry URL is required. Pass "--registry <URL>" or initialize the project with a registry.',
    );
  }
  return normalizeRegistryUrl(value);
}

async function installExternalDependencies(
  dependencies: Record<string, string>,
  devDependencies: Record<string, string>,
  cwd: string,
  options: Options,
): Promise<void> {
  const packageJson = await readPackageJson(cwd);
  const missing = Object.entries(dependencies).filter(
    ([name]) => !getDependencyVersion(packageJson, name),
  );
  const missingDev = Object.entries(devDependencies).filter(
    ([name]) =>
      !getDependencyVersion(packageJson, name) &&
      !dependencies[name],
  );
  if (missing.length === 0 && missingDev.length === 0) return;
  if (options.noInstall) {
    log(
      `External dependencies not installed (--no-install): ${[
        ...missing.map(([name, version]) => `${name}@${version}`),
        ...missingDev.map(([name, version]) => `${name}@${version} (dev)`),
      ].join(", ")}`,
    );
    return;
  }

  const manager = detectPackageManager(cwd, packageJson);
  for (const [dependenciesToInstall, isDev] of [
    [missing, false],
    [missingDev, true],
  ] as const) {
    if (dependenciesToInstall.length === 0) continue;
    const packages = dependenciesToInstall.map(([name, version]) =>
      version === "latest" ? name : `${name}@${version}`,
    );
    const args = manager === "npm"
      ? ["install", isDev ? "--save-dev" : "--save", ...packages]
      : manager === "bun"
        ? ["add", ...(isDev ? ["--dev"] : []), ...packages]
        : ["add", ...(isDev ? ["--save-dev"] : []), ...packages];
    const result = spawnSync(manager, args, {
      cwd,
      encoding: "utf8",
      shell: process.platform === "win32",
      stdio: "inherit",
    });
    if (result.error) {
      fail(`Could not run ${manager} to install registry dependencies: ${result.error.message}`);
    }
    if (result.status !== 0) {
      fail(`${manager} failed to install registry dependencies.`);
    }
  }
}

async function commandInit(
  cwd: string,
  options: Options,
): Promise<void> {
  const packageJson = await readPackageJson(cwd);
  detectTailwindV4(packageJson);
  const framework = detectProject(packageJson);
  const hasSrc = await hasFile(resolve(cwd, "src"));
  const cssPath = await findCssPath(cwd);
  const configPath = resolve(cwd, configFileName);
  const configExists = await hasFile(configPath);
  let config: GlossyConfig;
  if (configExists) {
    config = validateConfig(await readJsonFile(configPath));
    if (options.registry) {
      config.registry = normalizeRegistryUrl(options.registry).toString();
    }
  } else {
    if (!options.registry) {
      fail('A registry URL is required for init. Pass "--registry <URL>".');
    }
    config = defaultConfig(normalizeRegistryUrl(options.registry), cssPath, hasSrc);
  }
  const activeRegistry = getRegistryUrl(options, config);
  const previousSchemaUrl = config.$schema;
  config.$schema = new URL("config.schema.json", activeRegistry).toString();
  config.registries ??= {};
  if (options.registry || !config.registries["@glossy"]) {
    config.registries["@glossy"] = `${activeRegistry.toString()}{name}.json`;
  }
  const registry = await loadRegistry(activeRegistry);
  if (!registry.items.some((entry) => entry.name === "glossy-theme")) {
    fail('The configured registry does not provide the required "glossy-theme" entry.');
  }
  const entries = await resolveRegistryItems(
    ["glossy-theme"],
    activeRegistry,
    config,
  );
  const result = await installEntries(
    entries,
    config,
    cwd,
    options,
  );
  await ensureTailwindIntegration(config, cwd);
  if (!configExists) {
    await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`, {
      flag: "wx",
    });
  } else if (options.registry || config.$schema !== previousSchemaUrl) {
    await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`);
  }
  await installExternalDependencies(
    result.externalDependencies,
    result.devDependencies,
    cwd,
    options,
  );
  log(`Initialized Glossy UI for ${framework}.`);
  log(`Tailwind CSS: ${config.tailwind.css}`);
  log(`Theme files: ${config.tailwind.theme}`);
  log(`UI components: ${config.paths.ui}`);
}

async function commandAdd(
  names: string[],
  cwd: string,
  options: Options,
): Promise<void> {
  if (names.length === 0) fail("Usage: glossy-ui add <component...>");
  const config = await readConsumerConfig(cwd);
  const registryUrl = getRegistryUrl(options, config);
  const entries = await resolveRegistryItems(names, registryUrl, config);
  for (const name of names) {
    const itemUrl = itemUrlForReference(name, registryUrl, config)?.toString();
    const item = entries.find((entry) => entry.itemUrl.toString() === itemUrl)?.item;
    if (!item) {
      fail(`Component "${name}" is not available in the configured registry.`);
    }
    if (item.type !== "registry:ui") {
      fail(`"${name}" is a registry support item and cannot be added as a UI component.`);
    }
  }
  const result = await installEntries(
    entries,
    config,
    cwd,
    options,
  );
  await ensureTailwindIntegration(config, cwd);
  await installExternalDependencies(
    result.externalDependencies,
    result.devDependencies,
    cwd,
    options,
  );
  for (const { item } of entries.filter(({ item }) => item.type === "registry:ui")) {
    log(`Installed ${item.title ?? item.name}`);
  }
  if (result.written.length === 0) log("All requested source files are already current.");
}

async function commandList(
  cwd: string,
  options: Options,
): Promise<void> {
  const config = (await hasFile(resolve(cwd, configFileName)))
    ? await readConsumerConfig(cwd)
    : undefined;
  const registryUrl = getRegistryUrl(options, config);
  const registry = await loadRegistry(registryUrl);
  for (const item of registry.items.filter((entry) => entry.type === "registry:ui")) {
    log(`${item.name.padEnd(18)} ${item.description ?? ""}`);
  }
}

async function commandInfo(
  name: string,
  cwd: string,
  options: Options,
): Promise<void> {
  if (!name) fail("Usage: glossy-ui info <component>");
  const config = (await hasFile(resolve(cwd, configFileName)))
    ? await readConsumerConfig(cwd)
    : undefined;
  const registryUrl = getRegistryUrl(options, config);
  const activeConfig = config ?? defaultConfig(registryUrl, "", false);
  const entries = await resolveRegistryItems([name], registryUrl, activeConfig);
  const detail = entries[entries.length - 1]?.item;
  if (!detail) fail(`Component "${name}" is not available in the configured registry.`);
  log(`${detail.title ?? detail.name} (${detail.name})`);
  log(detail.description ?? "");
  log(`Registry dependencies: ${detail.registryDependencies?.join(", ") || "none"}`);
  log(
    `External dependencies: ${
      detail.dependencies?.join(", ") || "none"
    }`,
  );
  const glossyMeta = isRecord(detail.meta?.glossy) ? detail.meta.glossy : undefined;
  const peerDependencies =
    glossyMeta && isRecord(glossyMeta.peerDependencies)
      ? Object.entries(glossyMeta.peerDependencies)
          .map(([packageName, version]) => `${packageName}@${String(version)}`)
          .join(", ")
      : "none";
  log(`Peer dependencies: ${peerDependencies}`);
  log(`Files: ${(detail.files ?? []).map((file) => file.target ?? file.path).join(", ") || "none"}`);
}

function printHelp(): void {
  log(`Glossy UI CLI

Usage:
  glossy-ui init --registry URL
  glossy-ui add <component|@namespace/component|item.json URL...> [--overwrite | --skip-existing] [--no-install]
  glossy-ui list [--registry URL]
  glossy-ui info <component|item.json URL> [--registry URL]

Options:
  --registry URL      Use a custom registry base URL.
  --overwrite         Explicitly replace files with different content.
  --skip-existing     Keep existing files and install only missing files.
  --no-install        Do not install external npm dependencies.
`);
}

export async function runCli(
  args: string[],
  cwd = process.cwd(),
): Promise<void> {
  const parsed = parseArguments(args);
  switch (parsed.command) {
    case "init":
      await commandInit(cwd, parsed.options);
      return;
    case "add":
      await commandAdd(parsed.values, cwd, parsed.options);
      return;
    case "list":
      await commandList(cwd, parsed.options);
      return;
    case "info":
      await commandInfo(parsed.values[0], cwd, parsed.options);
      return;
    case "help":
    case "--help":
      printHelp();
      return;
    default:
      fail(`Unknown command "${parsed.command}". Run "glossy-ui --help".`);
  }
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  runCli(process.argv.slice(2)).catch((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`glossy-ui: ${message}\n`);
    process.exitCode = 1;
  });
}

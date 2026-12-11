import { access, cp, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const registryRoot = resolve(scriptDir, "../dist");
const docsRegistryRoot = resolve(scriptDir, "../../../apps/docs/public/r");

await access(resolve(registryRoot, "registry.json"));
await rm(docsRegistryRoot, { recursive: true, force: true });
await mkdir(docsRegistryRoot, { recursive: true });
await cp(registryRoot, docsRegistryRoot, { recursive: true });
process.stdout.write(`Copied static registry to ${docsRegistryRoot}\n`);

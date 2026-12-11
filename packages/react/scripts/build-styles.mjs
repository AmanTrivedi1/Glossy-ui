import { cp, mkdir, readdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDir, "../../..");
const sourceRoot = resolve(repositoryRoot, "packages/styles/src");
const outputRoot = resolve(repositoryRoot, "packages/react/dist/styles");

async function copyCss(sourceDirectory, destinationDirectory) {
  await mkdir(destinationDirectory, { recursive: true });
  for (const entry of await readdir(sourceDirectory, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".css")) {
      if (entry.name === "tailwind.css") {
        continue;
      }
      await cp(
        resolve(sourceDirectory, entry.name),
        resolve(destinationDirectory, entry.name),
      );
    } else if (entry.isDirectory()) {
      await copyCss(
        resolve(sourceDirectory, entry.name),
        resolve(destinationDirectory, entry.name),
      );
    }
  }
}

await copyCss(sourceRoot, outputRoot);

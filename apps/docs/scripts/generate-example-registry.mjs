import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import {
  basename,
  dirname,
  isAbsolute,
  relative,
  resolve,
  sep,
} from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const examplesRoot = resolve(appRoot, "examples");
const registryPath = resolve(examplesRoot, "registry.json");
const outputPath = resolve(appRoot, ".source", "example-registry.ts");
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const exportNamePattern = /^[A-Za-z_$][\w$]*$/;

function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateEntry(value, index) {
  if (!isRecord(value)) {
    throw new Error(`Example registry entry ${index} must be an object.`);
  }

  const { id, sourceFile, exportName, title, language } = value;
  if (typeof id !== "string" || !idPattern.test(id)) {
    throw new Error(`Example registry entry ${index} has an invalid ID.`);
  }
  if (
    typeof sourceFile !== "string" ||
    !sourceFile.startsWith("examples/") ||
    !sourceFile.endsWith(".tsx")
  ) {
    throw new Error(
      `Example "${id}" must point to a TSX file inside examples/.`,
    );
  }
  if (typeof exportName !== "string" || !exportNamePattern.test(exportName)) {
    throw new Error(`Example "${id}" has an invalid component export name.`);
  }
  if (title !== undefined && typeof title !== "string") {
    throw new Error(`Example "${id}" title must be a string.`);
  }
  if (language !== undefined && typeof language !== "string") {
    throw new Error(`Example "${id}" language must be a string.`);
  }

  const sourcePath = resolve(appRoot, sourceFile);
  const relativeSourcePath = relative(examplesRoot, sourcePath);
  if (
    relativeSourcePath === ".." ||
    relativeSourcePath.startsWith(`..${sep}`) ||
    isAbsolute(relativeSourcePath)
  ) {
    throw new Error(`Example "${id}" source path escapes examples/.`);
  }

  return {
    id,
    sourceFile,
    sourcePath,
    exportName,
    fileName: basename(sourceFile),
    title,
    language,
  };
}

function createRegistrySource(entries) {
  const imports = entries.map(
    (entry, index) => {
      const importPath = relative(dirname(outputPath), entry.sourcePath)
        .split(sep)
        .join("/")
        .replace(/\.tsx$/, "");
      const modulePath = importPath.startsWith(".")
        ? importPath
        : `./${importPath}`;

      return `import { ${entry.exportName} as example${index} } from ${JSON.stringify(modulePath)};`;
    },
  );
  const definitions = entries.map(
    (entry, index) => `  ${JSON.stringify(entry.id)}: {
    id: ${JSON.stringify(entry.id)},
    component: example${index},
    sourceFile: ${JSON.stringify(entry.sourceFile)},
    fileName: ${JSON.stringify(entry.fileName)},${
      entry.title === undefined
        ? ""
        : `\n    title: ${JSON.stringify(entry.title)},`
    }${
      entry.language === undefined
        ? ""
        : `\n    language: ${JSON.stringify(entry.language)},`
    }
  }`,
  );

  return `import type { ComponentType } from "react";

${imports.join("\n")}

export type ComponentExample = {
  component: ComponentType;
  fileName: string;
  id: string;
  language?: string;
  sourceFile: string;
  title?: string;
};

export const exampleRegistry = {
${definitions.join(",\n")}
} satisfies Record<string, ComponentExample>;

export type ExampleId = keyof typeof exampleRegistry;
`;
}

export async function generateExampleRegistry() {
  const registryContent = await readFile(registryPath, "utf8");
  const parsedRegistry = JSON.parse(registryContent);
  if (!Array.isArray(parsedRegistry) || parsedRegistry.length === 0) {
    throw new Error("The example registry must be a non-empty array.");
  }

  const ids = new Set();
  const entries = [];
  for (const [index, rawEntry] of parsedRegistry.entries()) {
    const entry = validateEntry(rawEntry, index);
    if (ids.has(entry.id)) {
      throw new Error(`Duplicate example ID "${entry.id}".`);
    }
    ids.add(entry.id);
    await access(entry.sourcePath);
    entries.push(entry);
  }

  const generatedSource = createRegistrySource(entries);
  await mkdir(dirname(outputPath), { recursive: true });

  let existingSource;
  try {
    existingSource = await readFile(outputPath, "utf8");
  } catch (error) {
    if (!isRecord(error) || error.code !== "ENOENT") {
      throw error;
    }
  }

  if (existingSource !== generatedSource) {
    await writeFile(outputPath, generatedSource, "utf8");
  }

  return { entries, outputPath };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await generateExampleRegistry();
}

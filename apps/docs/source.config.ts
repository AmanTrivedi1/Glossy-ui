import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { basename, isAbsolute, relative, resolve, sep } from "node:path";
import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import rehypePrettyCode from "rehype-pretty-code";
import type { ShikiTransformer } from "shiki";

type ExampleDefinition = {
  id: string;
  sourceFile: string;
  exportName: string;
  title?: string;
  language?: string;
};

type AstNode = Record<string, unknown>;

function isRecord(value: unknown): value is AstNode {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readExampleName(node: AstNode, filePath: string) {
  const attributes = Array.isArray(node.attributes) ? node.attributes : [];
  const nameAttribute = attributes.find(
    (attribute) =>
      isRecord(attribute) &&
      attribute.type === "mdxJsxAttribute" &&
      attribute.name === "name",
  );

  if (!isRecord(nameAttribute) || typeof nameAttribute.value !== "string") {
    throw new Error(
      `ComponentPreview in "${filePath}" requires a literal name attribute.`,
    );
  }

  return nameAttribute.value;
}

function createExampleSourcePlugin() {
  const appRoot = process.cwd();
  const examplesRoot = resolve(appRoot, "examples");
  const registryPath = resolve(examplesRoot, "registry.json");
  const registryValue: unknown = JSON.parse(
    readFileSync(registryPath, "utf8"),
  );

  if (!Array.isArray(registryValue)) {
    throw new Error("The example registry must be an array.");
  }

  const examples = new Map<string, ExampleDefinition>();
  for (const value of registryValue) {
    if (
      !isRecord(value) ||
      typeof value.id !== "string" ||
      typeof value.sourceFile !== "string" ||
      typeof value.exportName !== "string"
    ) {
      throw new Error("The example registry contains an invalid entry.");
    }
    if (examples.has(value.id)) {
      throw new Error(`Duplicate example ID "${value.id}".`);
    }
    examples.set(value.id, value as ExampleDefinition);
  }

  async function visit(node: unknown, filePath: string) {
    if (!isRecord(node)) {
      return;
    }

    if (
      node.type === "mdxJsxFlowElement" &&
      node.name === "ComponentPreview"
    ) {
      const exampleName = readExampleName(node, filePath);
      const example = examples.get(exampleName);
      if (!example) {
        throw new Error(
          `Unknown ComponentPreview example "${exampleName}" in "${filePath}".`,
        );
      }

      const sourcePath = resolve(appRoot, example.sourceFile);
      const relativeSourcePath = relative(examplesRoot, sourcePath);
      if (
        !example.sourceFile.startsWith("examples/") ||
        relativeSourcePath === ".." ||
        relativeSourcePath.startsWith(`..${sep}`) ||
        isAbsolute(relativeSourcePath)
      ) {
        throw new Error(
          `Example "${exampleName}" source path must stay inside examples/.`,
        );
      }

      const children = Array.isArray(node.children) ? node.children : [];
      if (children.length > 0) {
        throw new Error(
          `ComponentPreview "${exampleName}" must not contain handwritten children.`,
        );
      }

      const source = await readFile(sourcePath, "utf8");
      node.children = [
        {
          type: "mdxJsxFlowElement",
          name: "PreviewCode",
          attributes: [],
          children: [
            {
              type: "code",
              lang: example.language ?? "tsx",
              meta: `title="${basename(example.sourceFile)}"`,
              value: source,
              data: {
                hProperties: {
                  __raw__: source,
                },
              },
            },
          ],
        },
      ];
    }

    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        await visit(child, filePath);
      }
    }
  }

  return async (tree: unknown, file: unknown) => {
    const filePath =
      isRecord(file) && typeof file.path === "string"
        ? file.path
        : "documentation content";
    await visit(tree, filePath);
  };
}

const docs = defineDocs({
  dir: "content/docs",
});

const rawCodeTransformer: ShikiTransformer = {
  code(node) {
    if (
      typeof node.properties.__raw__ !== "string" ||
      node.properties.__raw__.length === 0
    ) {
      node.properties.__raw__ = this.source;
    }
  },
};

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: false,
    remarkPlugins: (plugins) => [createExampleSourcePlugin, ...plugins],
    rehypePlugins: (plugins) => [
      [
        rehypePrettyCode,
        {
          keepBackground: false,
          theme: {
            dark: "github-dark-default",
            light: "github-light-default",
          },
          transformers: [rawCodeTransformer],
        },
      ],
      ...plugins,
    ],
  },
});

export { docs };

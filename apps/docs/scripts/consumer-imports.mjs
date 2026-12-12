import ts from "typescript";

const componentModulePattern = /^\.\/components\/([^/]+)\/index\.js$/;

export function createConsumerImportMap(reactEntrySource, registryComponentIds) {
  const registryIds = new Set(registryComponentIds);
  const sourceFile = ts.createSourceFile(
    "packages/react/src/index.ts",
    reactEntrySource,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const importMap = new Map();
  const mappedComponents = new Set();

  for (const statement of sourceFile.statements) {
    if (
      !ts.isExportDeclaration(statement) ||
      !statement.exportClause ||
      !ts.isNamedExports(statement.exportClause) ||
      !statement.moduleSpecifier ||
      !ts.isStringLiteral(statement.moduleSpecifier)
    ) {
      continue;
    }

    const match = componentModulePattern.exec(statement.moduleSpecifier.text);
    if (!match) continue;

    const componentId = match[1];
    if (!registryIds.has(componentId)) {
      throw new Error(
        `React export "${statement.moduleSpecifier.text}" has no matching registry component "${componentId}".`,
      );
    }
    mappedComponents.add(componentId);
    const importPath = `@/components/ui/${componentId}`;

    for (const specifier of statement.exportClause.elements) {
      const exportName = specifier.name.text;
      const existingPath = importMap.get(exportName);
      if (existingPath && existingPath !== importPath) {
        throw new Error(`React export "${exportName}" is ambiguous.`);
      }
      importMap.set(exportName, importPath);
    }
  }

  const missingComponents = [...registryIds].filter(
    (componentId) => !mappedComponents.has(componentId),
  );
  if (missingComponents.length > 0) {
    throw new Error(
      `Registry components have no React source exports: ${missingComponents.join(", ")}.`,
    );
  }

  return importMap;
}

export function rewriteConsumerImports(source, importMap, fileName = "example.tsx") {
  const lineEnding = source.includes("\r\n") ? "\r\n" : "\n";
  const sourceFile = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    fileName.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const replacements = [];

  for (const statement of sourceFile.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier) ||
      statement.moduleSpecifier.text !== "@glossy-ui/react"
    ) {
      continue;
    }

    const clause = statement.importClause;
    if (!clause || !clause.namedBindings || !ts.isNamedImports(clause.namedBindings)) {
      throw new Error(
        `${fileName} must use named imports from @glossy-ui/react to generate consumer examples.`,
      );
    }

    const importsByPath = new Map();
    for (const specifier of clause.namedBindings.elements) {
      const exportName = specifier.propertyName?.text ?? specifier.name.text;
      const importPath = importMap.get(exportName);
      if (!importPath) {
        throw new Error(
          `${fileName} imports "${exportName}" from @glossy-ui/react, but no consumer path is registered.`,
        );
      }
      const specifiers = importsByPath.get(importPath) ?? [];
      specifiers.push(specifier.getText(sourceFile));
      importsByPath.set(importPath, specifiers);
    }

    const rewrittenImports = [...importsByPath.entries()].map(
      ([importPath, specifiers]) => {
        const importClause = clause.isTypeOnly ? "import type" : "import";
        const namedImports =
          specifiers.length === 1
            ? `{ ${specifiers[0]} }`
            : `{\n  ${specifiers.join(",\n  ")},\n}`.replaceAll(
                "\n",
                lineEnding,
              );
        return `${importClause} ${namedImports} from ${JSON.stringify(importPath)};`;
      },
    );

    replacements.push({
      start: statement.getStart(sourceFile),
      end: statement.end,
      text: rewrittenImports.join(lineEnding),
    });
  }

  const rewrittenSource = replacements
    .sort((left, right) => right.start - left.start)
    .reduce(
      (output, replacement) =>
        `${output.slice(0, replacement.start)}${replacement.text}${output.slice(replacement.end)}`,
      source,
    );
  const rewrittenFile = ts.createSourceFile(
    fileName,
    rewrittenSource,
    ts.ScriptTarget.Latest,
    true,
    fileName.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const componentIds = new Set();
  const externalPackages = new Set();
  const nextImports = new Set();

  for (const statement of rewrittenFile.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier)
    ) {
      continue;
    }

    const moduleName = statement.moduleSpecifier.text;
    const componentMatch = /^@\/components\/ui\/([a-z0-9-]+)$/.exec(moduleName);
    if (componentMatch) {
      componentIds.add(componentMatch[1]);
      continue;
    }

    if (
      moduleName.startsWith(".") ||
      moduleName.startsWith("@/") ||
      moduleName === "react" ||
      moduleName.startsWith("react/") ||
      moduleName === "@glossy-ui/react" ||
      moduleName.startsWith("node:")
    ) {
      continue;
    }

    if (moduleName.startsWith("next/")) {
      nextImports.add(moduleName);
      continue;
    }

    const parts = moduleName.split("/");
    externalPackages.add(
      moduleName.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0],
    );
  }

  const notes = [];
  if (componentIds.size > 1) {
    notes.push(
      `// Install these Glossy UI components: npx @glossy-ui/cli add ${[...componentIds].join(" ")}`,
    );
  }
  if (externalPackages.size > 0) {
    notes.push(
      `// Example-only package dependency: npm install ${[...externalPackages].join(" ")}`,
    );
  }
  if (nextImports.size > 0) {
    notes.push(
      `// Next.js-specific example imports: ${[...nextImports].join(", ")}`,
    );
  }

  const notePattern =
    /^\/\/ (?:Install these Glossy UI components:|Example-only package dependency:|Next\.js-specific example imports:).*?\r?\n/gm;
  const sourceWithoutNotes = rewrittenSource.replace(notePattern, "");
  return notes.length > 0
    ? `${notes.join(lineEnding)}${lineEnding}${sourceWithoutNotes}`
    : sourceWithoutNotes;
}

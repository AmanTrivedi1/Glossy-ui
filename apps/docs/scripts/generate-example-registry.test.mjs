import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { resolve } from "node:path";
import { generateExampleRegistry } from "./generate-example-registry.mjs";

test("the typed registry references each registered TSX component and source path", async () => {
  const { entries, outputPath } = await generateExampleRegistry();
  const generatedSource = await readFile(outputPath, "utf8");

  for (const [index, entry] of entries.entries()) {
    assert.ok(
      generatedSource.includes(`id: ${JSON.stringify(entry.id)},`),
      `missing stable ID ${entry.id}`,
    );
    assert.ok(
      generatedSource.includes(`component: example${index},`),
      `missing component reference for ${entry.id}`,
    );
    assert.ok(
      generatedSource.includes(
        `sourceFile: ${JSON.stringify(entry.sourceFile)},`,
      ),
      `missing source path for ${entry.id}`,
    );
    assert.ok(entry.consumerSource, `missing consumer source for ${entry.id}`);
    assert.doesNotMatch(
      entry.consumerSource,
      /from ["']@glossy-ui\/react["']/,
      `consumer source for ${entry.id} still imports the internal package`,
    );
    assert.match(
      entry.consumerSource,
      /from ["']@\/components\/ui\/[a-z0-9-]+["']/,
      `consumer source for ${entry.id} has no installed component import`,
    );
    assert.ok(
      await readFile(resolve(process.cwd(), entry.sourceFile), "utf8"),
      `missing TSX source for ${entry.id}`,
    );
  }
});

test("consumer examples show required Glossy UI and example-only dependencies", async () => {
  const { entries } = await generateExampleRegistry();
  const dialogExample = entries.find((entry) => entry.id === "dialog-basic");
  const iconExample = entries.find(
    (entry) => entry.id === "dropdown-basic-actions",
  );
  const nextExample = entries.find((entry) => entry.id === "card-image");

  assert.ok(dialogExample);
  assert.match(
    dialogExample.consumerSource,
    /npx @glossy-ui\/cli add button dialog/,
  );
  assert.ok(iconExample);
  assert.match(iconExample.consumerSource, /npm install lucide-react/);
  assert.ok(nextExample);
  assert.match(
    nextExample.consumerSource,
    /Next\.js-specific example imports: next\/image/,
  );
});

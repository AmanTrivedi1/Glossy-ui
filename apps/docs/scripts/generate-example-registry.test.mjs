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
    assert.ok(
      await readFile(resolve(process.cwd(), entry.sourceFile), "utf8"),
      `missing TSX source for ${entry.id}`,
    );
  }
});

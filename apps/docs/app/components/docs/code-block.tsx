import type { ReactNode } from "react";
import { codeToHtml } from "shiki";
import { codeThemes } from "../../../code-themes";
import { CodeCopyButton } from "./code-copy-button";

type CodeBlockProps = {
  code: string;
  filename?: string;
  highlightedCode?: ReactNode;
  language?: string;
};

export async function CodeBlock({
  code,
  filename = "example.tsx",
  highlightedCode,
  language = "tsx",
}: CodeBlockProps) {
  const languageLabel = language.toUpperCase();
  const renderedCode =
    highlightedCode ??
    (
      <div
        dangerouslySetInnerHTML={{
          __html: await codeToHtml(code, {
            defaultColor: false,
            lang: language,
            themes: codeThemes,
          }),
        }}
      />
    );

  return (
    <div
      aria-label={`${filename} ${languageLabel} code example`}
      className="min-w-0 overflow-hidden rounded-glossy-xl border border-glossy-border bg-[#ffffff] text-[#1f2328] dark:bg-[#0d1117] dark:text-[#e6edf3]"
      role="group"
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-glossy-3 border-b border-glossy-border bg-black/[0.025] px-glossy-3 py-glossy-2 dark:bg-white/[0.035] sm:px-glossy-4">
        <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="min-w-0 truncate text-center text-glossy-xs font-medium text-glossy-foreground/70">
          {filename}
        </span>
        <div className="flex shrink-0 items-center gap-glossy-2">
          <span className="inline-flex rounded-glossy-sm border border-glossy-border px-glossy-2 py-1 text-[0.625rem] font-semibold tracking-[0.08em] text-glossy-foreground/60">
            {languageLabel}
          </span>
          <CodeCopyButton code={code} />
        </div>
      </div>
      <div className="docs-code-content max-w-full overflow-x-auto">
        {renderedCode}
      </div>
    </div>
  );
}

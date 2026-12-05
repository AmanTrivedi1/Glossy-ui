# Glossy UI Component Onboarding Guide

Use this guide whenever the user asks to add or onboard a component to Glossy UI. The task brief may be a component name with a reference URL (for example, a shadcn page), or a detailed prompt in the conversation explaining the desired component and behavior. A reference URL is optional.

## Working agreement

- Treat the user's most recent component request as the source of requirements. A detailed prompt or chat explanation is sufficient to onboard without a reference URL; when a URL is provided, use it as supplementary behavior/API context, never as implementation source. Follow explicit user requirements over reference conventions.
- If the request is a long-form prompt, extract its requirements and constraints before implementation just as you would from a reference-based request. Do not ask for a URL merely because none was provided; clarify only when a consequential behavior or scope question cannot be resolved from the prompt and repository conventions.
- The user has authorized routine local work needed to onboard components: inspect and edit repository files, install a dependency when required, and run development, build, lint, typecheck, and test commands. Proceed without asking permission for these ordinary actions.
- Work independently through audit, implementation, docs, examples, tests, consumer validation, and final reporting. Do not pause for approval on routine implementation choices or local commands. This does not authorize destructive operations, discarding user changes, publishing/deploying, exposing secrets, or bypassing tool, security, or platform safeguards; handle those according to their normal safety requirements.
- Do not copy shadcn source code or implementations. Recreate the requested behavior using Glossy UI's architecture and conventions, and use existing accessible primitives where they fit.
- Keep changes limited to the requested component and directly required integration. Preserve unrelated work, including any stashed Theme Studio/theme work.
- If an important behavioral requirement has multiple materially different interpretations, choose the safest conventional option when reasonable and document that assumption. Ask only if proceeding would risk data loss, destructive changes, or a substantial irreversible decision that cannot be resolved from repository conventions and the request. Never treat this guide as authorization to bypass safety requirements.
- Do not create a component until the repository audit is complete. Briefly report the plan and expected files before implementation, then continue with the work without waiting for approval.

## 1. Check whether it is already onboarded

Before planning implementation or creating files, check the requested component name and common naming variants (for example, kebab-case folder/page names and PascalCase exports) throughout the repository. Inspect:

- `packages/react/src/components` and `packages/react/src/index.ts` for an implementation and public exports.
- `packages/styles/src/components` and `packages/styles/src/index.css` for component styles.
- `packages/react/test` for relevant tests.
- `apps/docs/content/docs/components` and its `meta.json` for a docs page and navigation entry.
- `apps/docs/examples` and `apps/docs/examples/registry.json` for registered examples.
- `examples/next-app` for consumer integration.

Use file listing and targeted content search; do not rely on a single text match or only the navigation list. If the component is already fully onboarded, do not implement a duplicate: report where it exists and summarize its coverage. If it exists only partially, keep the current implementation and integrate or complete only the missing requested pieces. If the name is an alias for an existing component, determine whether the requested behavior is already covered before deciding whether a distinct component is necessary.

## 2. Audit the repository

Inspect the current worktree first and do not overwrite or revert existing user changes. Identify:

- The component and shared utility structure in `packages/react/src`.
- Public exports in `packages/react/src/index.ts` and each component's `index.ts`.
- Shared token/material conventions and component CSS in `packages/styles/src`.
- Closely related components and accessible primitives already installed.
- React package scripts, peer dependencies, TypeScript build configuration, and test conventions.
- The docs component pages, navigation metadata, example registry and example generator.
- Consumer integration patterns in `examples/next-app`.
- The existing marketing page showcase, deciding whether the new component is a genuine fit.
- Any relevant existing tests and documentation examples.

Read only the relevant neighboring files; do not broaden the task into an architecture refactor. Use code search and file reads to discover the actual conventions rather than assuming this guide is always current.

## 3. Choose the implementation approach

- Prefer a compatible accessible primitive already present in the workspace. Reuse an existing Glossy UI abstraction when that avoids duplicate interaction or positioning logic.
- Add a dependency only when existing packages cannot meet the required behavior cleanly. Put it in the correct workspace package, update the lockfile with pnpm, and explain why it is needed.
- Keep `packages/react` framework-independent. Do not introduce Next.js imports into the component package.
- Keep the public API focused: preserve native HTML/ARIA attributes, refs, `className`, and standard composition behavior according to neighboring component conventions. Avoid convenience APIs that do not solve a demonstrated requirement.
- Implement state and event behavior at the correct abstraction layer. Prefer controlled/uncontrolled conventions already used in the repository.
- Style using existing semantic tokens, shared glass materials, and CSS conventions. Do not invent a separate token system, hardcode arbitrary colors, or add excessive blur/shadow/gradients.
- Prefer Tailwind utilities and data/state variants for component styling. Do not add a per-component stylesheet when the styling can be expressed clearly with existing utilities or reasonable arbitrary variants. Add CSS to `packages/styles` only for behavior or visuals that Tailwind cannot express cleanly; keep it in the shared styles entry point and document the styles-package requirement.
- Keep Empty/state-only composition APIs lightweight. For interactive components, rely on an established primitive for keyboard/focus, dismissal, and positioning where practical.

### Production-quality bar

- Match the established component, TypeScript, styling, export, and test patterns. Read neighboring implementations before writing code; do not guess at conventions or introduce a parallel pattern.
- Solve the behavior at its source with the smallest complete change. Keep the public API intentional and typed, reuse shared helpers/primitives, and avoid duplicated logic, unnecessary abstractions, speculative configurability, or unrelated cleanup.
- Forward refs and supported native/ARIA attributes correctly. Avoid unsafe casts, ignored type errors, swallowed errors, silent defaults that hide invalid input, and placeholder or fake functionality.
- Keep state, effects, and event handlers correct under controlled/uncontrolled use, repeated interactions, unmounting, and relevant edge cases. Add focused regression tests for new behavior.
- Prefer Tailwind utilities and existing semantic tokens over component-specific CSS. Ensure styles work with the supported themes/directions, respect reduced motion when applicable, and do not break responsive layouts or surrounding composition.
- Keep documentation, API tables, and examples truthful and runnable. Examples may be creatively designed, but must use real exports and only demonstrate implemented behavior.
- Before completion, review the changed files for correctness and consistency, run the relevant checks, fix issues caused by the task, and report any remaining failure accurately. Do not trade correctness or maintainability for speed or a superficially passing check.

## 4. Implement and integrate

Usually expected locations (confirm exact paths in the current repository):

- `packages/react/src/components/<component>/<component>.tsx`
- `packages/react/src/components/<component>/index.ts`
- `packages/react/src/index.ts`
- `packages/styles/src/components/<component>.css` only when the component needs styling that Tailwind cannot express cleanly
- `packages/styles/src/index.css`
- `packages/react/test/<component>.test.mjs`
- `apps/docs/content/docs/components/<component>.mdx`
- `apps/docs/content/docs/components/meta.json`
- `apps/docs/examples/<component>/*.tsx`
- `apps/docs/examples/registry.json`
- `examples/next-app/app/` for the consumer verification
- `packages/react/package.json` and `pnpm-lock.yaml` only when a dependency is required

Use existing folder/file naming, export ordering, import extensions, class conventions, and documentation components. Export intended runtime values and public prop types from both the component barrel and package root. Prefer Tailwind classes; when component CSS is genuinely needed, import it through the shared styles entry point.

Keep the component composable with existing components (such as Field, Label, Card, Button, or Tooltip) when appropriate. Do not introduce fake components, duplicate preview implementations, or temporary showcase routes.

## 5. Accessibility and behavior

Derive exact behavior from the feature request and reference, then verify it against the implementation. Check the relevant subset of:

- Correct native semantics or ARIA role/state, naming, descriptions, and relationships.
- Keyboard interaction, tab order, focus-visible feedback, focus restoration, Escape/dismissal, and disabled behavior.
- Pointer, touch, and other input modalities.
- Controlled/uncontrolled behavior and callback values, including repeated/rapid changes.
- Directionality (RTL), form behavior, validation, and responsive layouts where relevant.
- Portals, positioning, collision behavior, and cleanup of timers/listeners for floating components.

Do not claim accessibility support solely because ARIA attributes were added. Use the primitive's behavior where applicable and test observable behavior with accessible roles/names.

## 6. Tests

Add focused tests in the existing test style. Cover meaningful user-visible behavior and important edge cases, not implementation details. Depending on the component, cover:

- Default, controlled, and uncontrolled rendering/state.
- Main interaction and callback behavior, including repeated interaction.
- Keyboard, pointer/touch, disabled, focus, and dismissal behavior.
- Accessibility relationships and attributes.
- Native form or HTML attribute integration.
- Composition and customization.
- Positioning, timer/listener cleanup, and RTL if applicable.

Use existing test dependencies and conventions. Do not add a test framework when the workspace already provides one. Investigate failures rather than weakening a test to fit an incorrect implementation.

## 7. Documentation and example registry

Create a component-specific MDX page using the existing docs format. Include the relevant sections:

1. Introduction and appropriate use cases.
2. Installation/import using the current project reality (do not claim a public install or CLI exists if it does not).
3. Basic usage.
4. Registered examples and variants requested by the task.
5. Accessibility and interaction notes.
6. API reference with accurate exported names, defaults, and native/primitive prop forwarding.
7. Related components.

For the **Basic usage** section, add a short explanation and use a registered `<ComponentPreview>` for the example. Do not add a separate fenced code block there; keep runnable example code in the registered TSX source, which the preview exposes through its View Code control. The Import section may still use a code block for the import statement.

Create examples as TSX files under the existing examples structure. The required example count must come from the component request: honor an explicit numeric count, or, when the user asks to match a reference exactly, count its distinct component-demo scenarios (not import/API snippets) and create that many previews. Include Basic usage in the requested total. If neither a count nor an exact-reference instruction is provided, ask the user to clarify before implementation; do not assume a default minimum. Keep examples distinct, meaningful, polished, and realistic. Do not implement unsupported features solely to match a count or imply capabilities that are not implemented; explain when a reference scenario must instead be represented through composition or is out of scope. Register each exact source path and exported component in `apps/docs/examples/registry.json`, and add the docs page to component navigation metadata. **When the docs dev server is running, register example IDs and generate `apps/docs/.source/example-registry.ts` before adding or editing MDX `<ComponentPreview>` references.** Fumadocs validates preview IDs when an MDX file is compiled, and changing the JSON registry does not necessarily retry a transform that already failed. After syncing the registry, re-save the affected MDX file or restart the docs dev server. Use the existing preview/code-generation mechanism so preview and View Code come from the same registered source. Do not paste duplicate example implementations into MDX. Verify every example imports actual exported Glossy UI components and is valid TypeScript/JSX.

## 8. Consumer and marketing integration

- Add a minimal, real usage of the public `@glossy-ui/react` entry point to `examples/next-app`, following its existing page/demo pattern. It should prove the component is consumable without framework-specific dependencies in the library.
- Inspect the marketing showcase and add the actual exported component only if it naturally fits an existing section. Otherwise leave marketing unchanged and say why.
- Do not create a new page solely as a temporary showcase.

## 9. Validate

Install/restore packages only after a manifest change or if a chosen check reports a missing package. Run relevant targeted checks first, then the required workspace checks when practical:

```powershell
pnpm --filter @glossy-ui/react test
pnpm --filter @glossy-ui/styles build
pnpm lint
pnpm typecheck
pnpm build
pnpm test
git diff --check
```

The workspace build covers the React package and both Next.js applications, including `apps/docs` and `examples/next-app`. If the task requires a targeted app check, use:

```powershell
pnpm --filter @glossy-ui/docs typecheck
pnpm --filter @glossy-ui/next-example typecheck
```

Do not claim a check passed unless it actually completed successfully. Fix regressions introduced by the component. Do not fix unrelated pre-existing failures; report them clearly with the command and relevant failure summary. Check the final worktree status and ensure generated build output or temporary files were not added unintentionally.

## 10. Final response

Summarize concisely:

- Component behavior and public API.
- Important files created/changed.
- Documentation and registered examples added.
- Tests and consumer validation.
- Exact build, lint, typecheck, and test results.
- Any limitation or unresolved issue.

Use Markdown links for workspace files. Do not say work was committed unless a commit was actually created.

# Glossy UI

Glossy UI is an independent, open-source React component library inspired by Apple's Liquid Glass design language. The repository provides a pnpm/Turborepo foundation and an initial Tailwind CSS v4 token system; it intentionally contains no reusable UI components yet. See [the project roadmap](docs/PROJECT-ROADMAP.md) for the architecture and delivery plan.

## Repository architecture

- `apps/docs` is the Next.js App Router documentation site and consumes the local workspace packages.
- `packages/react` is the canonical, framework-neutral TypeScript source for React components. Its private workspace package builds ESM and declarations for internal documentation and integration checks; it is not distributed as an npm component package.
- `packages/styles` is the canonical source for namespaced CSS custom-property tokens, light/dark themes, Tailwind v4 `@theme inline` mappings, glass materials, and motion. The private workspace package's compiled CSS is for internal builds and previews, not a consumer installation.
- Consumers will install Glossy UI only through the future `@glossy-ui/cli` and registry. The CLI will copy editable component source and configure consumer-owned theme CSS from the canonical styles source. The CLI and registry are not implemented yet.
- `apps/docs` and `examples/next-app` currently link the private workspace packages to validate canonical sources locally. The example is a workspace smoke test, not yet a registry-install fixture.
- pnpm workspaces link local packages; Turborepo orders package builds before dependent app builds.

Next.js belongs to the documentation and example applications only. The React source does not use Next.js APIs. Both applications were initialized with the official Next.js CLI and use TypeScript, Tailwind CSS, and ESLint. Tailwind's CLI is a build-time dependency of the internal styles package; its generated CSS does not include Tailwind Preflight.

## Requirements

- Node.js 20.9 or newer
- pnpm 10.34.9 (the version is recorded in the root `package.json`)

Install dependencies from the repository root:

```sh
pnpm install
```

## Local development

Run the documentation application at `http://localhost:3000`:

```sh
pnpm dev
```

Run the consumer example at `http://localhost:3000` (stop the docs server first):

```sh
pnpm dev:example
```

## Workspace checks

Run the complete configured workspace checks from the root:

```sh
pnpm build
pnpm lint
pnpm typecheck
pnpm test
```

Build the internal React source package independently:

```sh
pnpm --filter @glossy-ui/react build
```

Build the internal styles package independently:

```sh
pnpm --filter @glossy-ui/styles build
```

To build the documentation app and its local package dependencies:

```sh
pnpm exec turbo run build --filter=@glossy-ui/docs...
```

## Vercel deployment

Create a Vercel project for this repository and set its **Root Directory** to `apps/docs`. Keep the workspace install rooted at the repository so pnpm can resolve local packages. If setting a custom build command, build the docs app and its workspace dependencies from the repository root:

```sh
cd ../.. && pnpm exec turbo run build --filter=@glossy-ui/docs...
```

Use Next.js's default output directory. No separate Vercel configuration is required.

## Configuration overview

- `pnpm-workspace.yaml` defines the app, package, and example workspaces.
- `turbo.json` defines task caching, persistent development servers, and dependency-aware build/typecheck/test ordering.
- `tsconfig.json` provides the shared strict TypeScript defaults extended by the applications and React package.
- `packages/styles/src/tailwind.css` is the internal Tailwind CLI build entry; its `@source` includes the React package so component utility classes are present in the compiled workspace stylesheet.
- `packages/styles/src/index.css` composes the canonical token, theme, glass-material, and motion source files. Tailwind's `@theme inline` mappings expose namespaced tokens as utilities. The future CLI will derive consumer-owned theme CSS from this source rather than requiring installation of the styles package.
- `.github/workflows/ci.yml` runs install, lint, typecheck, test, and build checks on pushes and pull requests.
- `docs/PROJECT-ROADMAP.md` remains the source of truth for project direction and future milestones.

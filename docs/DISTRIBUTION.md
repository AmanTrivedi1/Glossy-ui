# Glossy UI distribution

Glossy UI uses two separate distribution paths:

1. **Registry source install:** the CLI copies editable component source and the shared theme into a consumer project. Installed source uses relative imports and does not import from `@glossy-ui/react`.
2. **Internal React workspace:** `@glossy-ui/react` is used by repository applications and examples; it is private and is not an external consumer distribution path.

Neither package path is published. The static production registry is hosted at
`https://glossy-ui.vercel.app/r/`.

## Registry architecture

The authored registry definitions live in `packages/registry/registry/components.json`. It is a standard registry catalogue with `$schema`, `name`, `homepage`, and `items`. The current single-file catalogue is intentional: the official `include` composition mechanism is useful for larger, partitioned source registries, but adds no value for this source manifest. The build emits a flattened catalogue.

Each source item declares its name, standard registry type, and description. The build resolves the matching component folder in `packages/react/src/components`, includes its TypeScript/CSS files, discovers internal component and external package imports, and validates dependency references. Component files are published as `registry:ui`; shared CSS is a `registry:style` item named `glossy-theme`. External npm runtime and development dependencies use the standard `name@version` string arrays. Glossy-specific React peer requirements are kept in `meta.glossy.peerDependencies`; file `integrity` and `size` fields extend the standard file entries without replacing their `path`, `type`, or `target`.

The builder validates source definitions, file paths, dependency graphs, and generated output, then creates:

- `packages/registry/dist/registry.json` — standard root catalogue using `items`.
- `packages/registry/dist/<item>.json` — standalone standard registry item JSON.
- `packages/registry/dist/files/` — static component and theme payloads with SHA-256 integrity metadata.
- `registry.schema.json`, `registry-item.schema.json`, and `config.schema.json`.

The generated static output is copied to `apps/docs/public/r` before the docs application starts or builds. Consequently, the existing Vercel docs deployment can serve `/r/registry.json` and `/r/<item>.json` from the same deployment. The exact generated/deploy directory is `apps/docs/public/r`; the source artifact is `packages/registry/dist`. Build from the monorepo root so Turbo builds the registry before the docs app. No separate hosting project or deployment is configured here.

Build and preview locally:

```sh
pnpm --filter @glossy-ui/registry build
pnpm --filter @glossy-ui/registry serve
```

The preview server listens on `http://127.0.0.1:4173/`. Production hosting is static; the preview server is for local development only.

## CLI and consumer config

The CLI defaults to the production registry. For local development, select the
local preview URL with `--registry`. The CLI package can be built and packed
without publishing:

```sh
pnpm --filter @glossy-ui/cli build
cd packages/cli
npm pack --dry-run
```

In a consumer project, run `glossy-ui init` to use the production registry, or
`glossy-ui init --registry <local-registry-base-url>` for local development.
The base URL serves `registry.json` and individual files such as `button.json`.
`init` requires Tailwind CSS v4, writes `glossy-ui.json`, installs the
`glossy-theme` item, and adds Tailwind imports/source registration without
replacing the existing stylesheet.

The configuration stores the registry base URL, consumer paths, and an item-name template for the `@glossy` namespace:

```json
{
  "$schema": "<registry-base-url>/config.schema.json",
  "schemaVersion": 1,
  "style": "default",
  "registry": "<registry-base-url>",
  "registries": {
    "@glossy": "<registry-base-url>{name}.json"
  },
  "tailwind": {
    "css": "src/app/globals.css",
    "theme": "src/styles/glossy-ui"
  },
  "aliases": {
    "components": "@/components",
    "ui": "@/components/ui",
    "utils": "@/lib/utils"
  },
  "paths": {
    "ui": "src/components/ui"
  }
}
```

Replace `<registry-base-url>` with the URL of the registry being used; it is notation, not a published endpoint. The CLI supports:

- `glossy-ui add button card` — install named items and recursively resolve their registry dependencies.
- `glossy-ui add @glossy/button` — resolve an item through the configured namespace template.
- `glossy-ui add https://host/r/button.json` — install a directly addressed item.
- `glossy-ui list` and `glossy-ui info button` — inspect the configured registry.

External runtime dependencies are installed with the selected package manager. Declared `devDependencies` are installed as development dependencies. Existing files are compared by content; conflicts are not overwritten unless `--overwrite` is passed. `--skip-existing` keeps conflicting files. Missing dependencies and cyclic registry dependencies fail with an error.

## Tailwind CSS v4

Registry installs copy the entire shared theme, including semantic CSS variables, light/dark theme styles, glass material rules, and specialized CSS. The CLI preserves the consumer stylesheet and adds an import for the copied theme plus an explicit `@source` for the installed component directory. This makes component utilities discoverable by Tailwind v4 without requiring `@glossy-ui/styles`.

The React package path is separate. Its classes are in compiled JavaScript, so its CSS consumer must explicitly register the package source. For a stylesheet at `src/app/globals.css`:

```css
@import "tailwindcss";
@import "@glossy-ui/react/styles.css";
@source "../../node_modules/@glossy-ui/react/dist";
```

Adjust the source path for the consumer's package-manager layout. Importing the React package does not itself run Tailwind or generate utility CSS.

## React npm package

`@glossy-ui/react` exports ESM JavaScript, TypeScript declarations, and `@glossy-ui/react/styles.css`. It does not publish a CommonJS `require` export. React and React DOM are peer dependencies; Radix, Base UI, and Embla packages are runtime dependencies. Next.js is not a dependency.

Check the package without publishing:

```sh
pnpm --filter @glossy-ui/react build
cd packages/react
npm pack --dry-run
```

## Release blockers

Before the first public npm release, maintainers must verify write access to the `@glossy-ui` scope, confirm `@glossy-ui/cli` is available, and approve publishing. The static production registry is hosted at `https://glossy-ui.vercel.app/r/`; npm packages have not been published. The repository is licensed under MIT.

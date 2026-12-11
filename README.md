# Glossy UI

Glossy UI is an independent React component library inspired by Apple's Liquid
Glass design language. It includes a Next.js documentation site, a consumer
example, shared Tailwind CSS v4 tokens, and a monorepo-maintained React package.

## Repository

- `packages/react` — reusable React components; it does not depend on Next.js.
- `packages/styles` — Tailwind CSS v4 theme tokens, themes, and shared styles.
- `packages/registry` — versioned static registry source and generated hosting
  artifacts.
- `packages/cli` — consumer-project initialization and source installation CLI.
- `apps/docs` — component documentation and live examples.
- `examples/next-app` — separate consumer application.

Registry-installed components are copied as editable source and do not import
from `@glossy-ui/react`. The conventional React npm package is a separate
distribution option.

## Development

Requirements: Node.js 20.9 or later and pnpm 10.

```sh
pnpm install
pnpm dev
pnpm dev:example
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Distribution

The registry is generated into `packages/registry/dist` as static JSON and
editable source files. The CLI and React package are prepared for packing and published at [https://www.npmjs.com/package/@glossy-ui/cli]. The expected hosting layout and consumer setup are documented in [`docs/DISTRIBUTION.md`](docs/DISTRIBUTION.md).

## License

Glossy UI is licensed under the MIT License. See [`LICENSE`](LICENSE).

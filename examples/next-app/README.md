# Glossy UI consumer example

This Next.js App Router application exercises Glossy UI's internal React and
styles workspace packages. It is a package-consumption example, not a clean
CLI registry-install fixture. External consumers should use the Glossy UI CLI
to install editable component source from the hosted registry.

Run commands from the repository root:

```sh
pnpm install
pnpm dev:example
```

The app is available at [http://localhost:3000](http://localhost:3000).
To validate a production build:

```sh
pnpm --filter @glossy-ui/next-example build
```

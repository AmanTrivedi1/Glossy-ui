# @glossy-ui/cli

The Glossy UI CLI initializes Tailwind CSS v4 projects and installs editable
Glossy UI component source from the static registry.

Requires Node.js 20.9 or later and a React project using Tailwind CSS v4.
Source-installed components and styles are copied into the consumer project;
they do not require `@glossy-ui/react` or `@glossy-ui/styles` at runtime.

## Usage

After the package is published, initialize a project with the production
registry and install a component:

```sh
npx @glossy-ui/cli@latest init
npx @glossy-ui/cli@latest add button
```

`init` saves the production registry URL in `glossy-ui.json`. Use
`--registry <URL>` to select a different registry, including a local
development registry:

```sh
npx @glossy-ui/cli@latest init --registry http://127.0.0.1:4173/
```

Install multiple components in one invocation:

```sh
npx @glossy-ui/cli@latest add button card
```

The CLI resolves registry dependencies, verifies downloaded file integrity,
preserves identical or conflicting consumer files unless overwrite is
explicitly selected, and installs declared external npm dependencies using
the consumer project's package manager.

## License

MIT License. See the included `LICENSE` file.

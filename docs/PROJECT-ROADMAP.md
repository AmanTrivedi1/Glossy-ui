# Glossy UI --- Project Architecture & Development Roadmap

> **Purpose:** This document is the living architecture and delivery map
> for Glossy UI. Keep it in the repository as `docs/PROJECT-ROADMAP.md`
> (or move it to the repository root as `PROJECT-ROADMAP.md`).
>
> **Project direction:** Build an original, open-source glass-inspired
> React UI system. Use Next.js for the documentation site and primary
> development experience. Keep the actual component package React-first
> and avoid coupling reusable components to Next.js APIs.

------------------------------------------------------------------------

## 1. Product vision

Glossy UI is an open-source UI system with:

-   An original visual language inspired by liquid glass and translucent
    surfaces.
-   Reusable, accessible React components written in TypeScript.
-   A design-token and CSS layer for themes, glass effects, motion, and
    typography.
-   A Next.js documentation site with live examples and installation
    instructions.
-   A public component registry and Glossy UI CLI as the only component
    installation method. Installed components remain editable source in
    the developer's application.
-   The CLI may be distributed through npm; `@glossy-ui/react` and
    `@glossy-ui/styles` are internal source packages and will not be
    published as consumer packages.
-   Contribution guidelines, automated checks, releases, and versioning.

### Important architectural principle

**Next.js is the framework for the Glossy UI website and the primary
project workspace---not a runtime dependency of every component.**

The component library should use React and standard web platform APIs.
It should not import `next/link`, `next/image`, `next/navigation`, or
other Next.js-only modules inside its core components.

This gives us two useful outcomes:

1.  Glossy UI's own website can be built with Next.js.
2.  The components can also be consumed by other React applications,
    such as Vite-based apps, where their peer dependencies and styling
    requirements are satisfied.

The first-party documentation and examples will focus on Next.js.
Broader React compatibility is a design constraint for the component
package, not a promise that every framework integration is already
supported on day one.

------------------------------------------------------------------------

## 2. High-level system flow

``` mermaid
flowchart TB
    A["Glossy UI Git repository"] --> B["pnpm workspace"]
    B --> C["packages/react<br/>React components"]
    B --> D["packages/styles<br/>CSS, themes and tokens"]
    B --> E["apps/docs<br/>Next.js documentation"]
    B --> F["examples/next-app<br/>Consumer integration test"]

    D --> C
    C --> E
    D --> E
    C --> F
    D --> F

    C --> G["Internal React source build"]
    D --> H["Internal styles build"]
    C --> I["Registry generator"]
    D --> I
    I --> J["Generated registry items"]
    J --> K["apps/docs/public/r"]

    E --> L["Vercel deployment"]
    K --> L
    C --> M["@glossy-ui/cli source"]
    M --> N["CLI release to npm"]

    L --> O["glossy-ui.com<br/>Docs + previews + registry JSON"]
    N --> P["Developer runs pnpm dlx @glossy-ui/cli"]
    O --> P
    P --> Q["Editable components and theme CSS<br/>in the developer's application"]
```

### How to read this diagram

-   The repository is the source of truth.
-   pnpm workspaces connect local packages during development.
-   Turborepo orchestrates builds, tests, linting, and type checking
    across packages and apps.
-   The React package owns component behavior and APIs.
-   The styles package owns the design language and CSS assets.
-   The Next.js docs app consumes the local packages and serves the
    documentation.
-   The registry build produces static JSON files that the docs app
    serves.
-   Vercel hosts the docs and registry endpoint.
-   The CLI is the only future npm-distributed installation package.
-   React and styles remain canonical internal sources; registry items
    are generated from them, not maintained as duplicate components.

Glossy UI has one consumer installation path: the CLI copies editable
source from the registry into the developer's application.

------------------------------------------------------------------------

## 3. Repository architecture

Start with this structure. Add packages only when there is a clear need.

``` text
glossy-ui/
├── apps/
│   └── docs/                         # Next.js documentation website
│       ├── app/
│       │   └── components/docs/       # Custom documentation UI
│       ├── content/docs/
│       │   ├── components/           # Component MDX pages
│       │   └── docs/                 # Guide MDX pages
│       ├── examples/                  # Interactive TSX examples
│       ├── lib/source.ts             # Generated Fumadocs source
│       ├── mdx-components.tsx        # Shared MDX component mapping
│       ├── source.config.ts          # MDX collections and plugins
│       └── public/
│           └── r/                    # Generated registry JSON output
│
├── packages/
│   ├── react/                        # Framework-neutral React components
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── primitives/
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── styles/                       # Design tokens and CSS
│       ├── src/
│       │   ├── tokens/
│       │   ├── themes/
│       │   ├── glass/
│       │   ├── animations/
│       │   └── index.css
│       └── package.json
│
├── examples/
│   └── next-app/                     # Separate consumer app for integration tests
│
├── registry/
│   ├── registry.json                 # Registry catalogue
│   └── components/                   # Registry-ready component source
│
├── tooling/                          # Add shared tooling only when needed
├── .github/
│   └── workflows/                    # CI and release workflows
│
├── docs/
│   └── PROJECT-ROADMAP.md            # This document
│
├── pnpm-workspace.yaml
├── turbo.json
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

### Package responsibilities

  -----------------------------------------------------------------------
  Area                    Owns                    Must not own
  ----------------------- ----------------------- -----------------------
  `packages/react`        Component APIs, React   Docs-site routing or
                          behavior,               Next.js page logic
                          accessibility,          
                          composition             

  `packages/styles`       CSS variables, themes,  Component business
                          glass surfaces,         logic
                          animations, typography  
                          tokens                  

  `apps/docs`             Documentation,          The only copy of
                          previews, guides,       reusable library
                          navigation, registry    components
                          hosting                 

  `examples/next-app`     Real consumer           Production component
                          integration and usage   source of truth
                          verification            

  `registry`              Registry metadata and   Manually maintained
                          generated source        duplicate component
                          entries                 implementations
  -----------------------------------------------------------------------

**Registry source strategy:** Generate registry items from
`packages/react/src` and per-component dependency metadata. The generator
must resolve internal imports into consumer-local paths and include
external dependencies and required files. Keep component implementations
canonical in `packages/react`; do not maintain a second source copy.

------------------------------------------------------------------------

## 4. Next.js and React compatibility strategy

The project website will use Next.js. The component library will be
React-first.

### Component package rules

-   Use React and TypeScript.
-   Use semantic HTML elements wherever possible.
-   Keep browser-only behavior inside effects or event handlers.
-   Avoid importing Next.js modules in `packages/react`.
-   Keep server/client boundaries explicit.
-   Add `"use client"` only to components that need client-side state,
    effects, refs, or browser event handling.
-   Ensure client components can be imported and rendered correctly in a
    Next.js App Router application.
-   Do not assume that every component can be a React Server Component.
-   Document which components require client rendering.
-   Treat CSS as a required peer asset or documented stylesheet import,
    not as an accidental side effect.

### Compatibility target

  -----------------------------------------------------------------------
  Environment                         Initial intent
  ----------------------------------- -----------------------------------
  Next.js App Router                  Primary supported integration

  Next.js Pages Router                Aim for compatibility; test before
                                      claiming support

  Vite + React                        Keep architecture compatible; add a
                                      test app when practical

  Other React frameworks              Possible if they support the
                                      package's React and CSS
                                      requirements
  -----------------------------------------------------------------------

### Next.js documentation site

The docs app can use Next.js-specific features such as:

-   App Router and layouts.
-   Server Components for static documentation content.
-   Client Components for interactive previews and playgrounds.
-   Static assets and metadata.
-   Vercel deployment.

Those Next.js features belong in `apps/docs`, not in the core React
package.

### MDX documentation content

-   Author guides and component pages as MDX under
    `apps/docs/content/docs`.
-   Use `fumadocs-mdx` to process content and generate the typed source;
    use `fumadocs-core` for page metadata, static routes, and navigation
    trees.
-   Use `rehype-pretty-code` with Shiki for build-time code highlighting.
-   Keep the custom documentation shell and reusable previews in
    `apps/docs`; Fumadocs UI is not part of the site architecture.
-   Keep interactive examples as TSX modules that import actual exports
    from `@glossy-ui/react`.

------------------------------------------------------------------------

## 5. Component engineering flow

Use this workflow for every component.

``` mermaid
flowchart TD
    A["Choose component and define use cases"] --> B["Review platform semantics and accessibility"]
    B --> C["Define public TypeScript API"]
    C --> D["Decide whether a primitive is needed"]
    D --> E["Implement React behavior and composition"]
    E --> F["Apply Glossy design tokens and styles"]
    F --> G["Add keyboard, focus, disabled and responsive states"]
    G --> H["Write unit and interaction tests"]
    H --> I["Add docs page and live preview"]
    I --> J["Test in apps/docs and examples/next-app"]
    J --> K{"Checks pass?"}
    K -- "No" --> E
    K -- "Yes" --> L["Generate registry item from canonical source and metadata"]
    L --> M["Pull request review and merge"]
    M --> N["Release when appropriate"]
```

### Component definition checklist

Before implementation:

-   What problem does the component solve?
-   Which semantic HTML element or accessibility pattern applies?
-   What are the required and optional props?
-   Which variants and sizes are needed?
-   Does it need internal state?
-   Does it need keyboard interaction?
-   Does it need a third-party accessible primitive?
-   Which design tokens does it use?
-   Does it need client-side rendering in Next.js?

Before marking it complete:

-   TypeScript types are correct.
-   Keyboard and focus behavior work.
-   Disabled and error states are handled.
-   Light and dark themes work.
-   Reduced-motion preferences are respected where motion exists.
-   Contrast and readability are checked.
-   Unit/interaction tests pass.
-   Documentation and examples exist.
-   Next.js consumer integration works.

------------------------------------------------------------------------

## 6. Design-system workflow

Design tokens should be established before building many components.

``` mermaid
flowchart TD
    A["Visual principles and references"] --> B["Semantic design decisions"]
    B --> C["Base tokens"]
    C --> D["Color and typography"]
    C --> E["Spacing, radius and sizing"]
    C --> F["Glass material tokens"]
    C --> G["Shadow, border and highlight tokens"]
    C --> H["Motion tokens"]
    D --> I["Light theme"]
    D --> J["Dark theme"]
    E --> K["CSS custom properties"]
    F --> K
    G --> K
    H --> K
    I --> K
    J --> K
    K --> L["Reusable component styles"]
    L --> M["Visual regression and accessibility review"]
```

### Design principles to define

1.  **Readable first:** Glass must not reduce text legibility.
2.  **Layering:** Distinguish background, surface, overlay, and floating
    layers.
3.  **Controlled blur:** Use a small set of intentional blur levels.
4.  **Consistent highlights:** Borders and reflections should follow
    shared tokens.
5.  **Theme support:** Light and dark themes must both be designed
    intentionally.
6.  **Fallbacks:** Provide readable solid or less-transparent surfaces
    where backdrop blur is unavailable.
7.  **Motion restraint:** Respect `prefers-reduced-motion`.
8.  **Performance:** Avoid excessive large-area blur and expensive
    continuous animation.

Do not make every component glass-heavy. The design system should allow
solid, subtle, and strong-glass variants so the interface remains
usable.

------------------------------------------------------------------------

## 7. Development and repository management

### Local development

-   Use pnpm workspaces for local package linking.
-   Use Turborepo for task orchestration and dependency-aware builds.
-   Use TypeScript project configuration consistently.
-   Keep package exports explicit.
-   Keep docs-only dependencies inside `apps/docs`.
-   Keep reusable component dependencies inside the relevant package.
-   Avoid adding a new workspace package until it has a distinct
    responsibility.

### Suggested root scripts

The exact scripts will be added when the repository is initialized. The
intended developer commands are:

``` bash
pnpm dev                 # Run the docs app and required local tasks
pnpm build               # Build workspace projects
pnpm lint                # Lint supported projects
pnpm typecheck           # Type-check packages and apps
pnpm test                # Run tests
pnpm format              # Format source files
```

### Git workflow

``` mermaid
flowchart TD
    A["main: stable branch"] --> B["Create feature branch"]
    B --> C["Implement component or improvement"]
    C --> D["Run lint, typecheck, tests and build"]
    D --> E["Open pull request"]
    E --> F["CI checks and review"]
    F --> G{"Approved?"}
    G -- "No" --> C
    G -- "Yes" --> H["Merge to main"]
    H --> I["Vercel preview / production deployment"]
    H --> J["Changeset and release when needed"]
```

Use focused branches such as:

-   `feat/button`
-   `feat/dialog`
-   `feat/glass-tokens`
-   `docs/installation-guide`
-   `fix/select-keyboard-navigation`

------------------------------------------------------------------------

## 8. Deployment and publishing architecture

There are three separate destinations:

1.  **GitHub:** Source code, issues, pull requests, CI workflows.
2.  **Vercel:** Next.js documentation website and static registry JSON.
3.  **npm:** The Glossy UI CLI only. React and styles packages are not
    published.

``` mermaid
flowchart TD
    A["GitHub repository"] --> B["Pull request checks"]
    B --> C["Merge to main"]
    C --> D["Vercel builds apps/docs"]
    D --> E["Production docs site"]
    E --> F["glossy-ui.com"]
    E --> G["glossy-ui.com/r/button.json"]

    C --> H["CLI release workflow"]
    H --> I["Build and test CLI"]
    I --> J["Publish @glossy-ui/cli"]
    I --> K["Create changelog and GitHub release"]
```

### Vercel v1 deployment

Create one Vercel project connected to the GitHub repository.

  -----------------------------------------------------------------------
  Setting                             Initial value
  ----------------------------------- -----------------------------------
  Framework preset                    Next.js

  Root directory                      `apps/docs`

  Production branch                   `main`

  Install command                     pnpm workspace install, normally
                                      auto-detected

  Build command                       Turborepo build targeting docs and
                                      dependencies, if needed

  Output directory                    Let Next.js/Vercel use its default
  -----------------------------------------------------------------------

Important deployment considerations:

-   The docs app imports local workspace packages.
-   Ensure Vercel can access files outside `apps/docs`.
-   Configure the workspace install and build commands correctly.
-   Test preview deployments on pull requests.
-   Keep registry JSON in the docs app's public output path.
-   Do not publish the CLI on every docs deployment.
-   Use a separate release workflow for the CLI's npm distribution.

Start with one Vercel project. Add a separate Vercel project only if a
standalone playground or another independently deployed app becomes
necessary.

### CLI release strategy

The eventual CLI commands use `pnpm dlx @glossy-ui/cli@latest`, so the
CLI is the only package that needs npm distribution. Keep its release
workflow separate from deployment. Do not publish `@glossy-ui/react` or
`@glossy-ui/styles`.

Choose the CLI's versioning and release tooling when the CLI milestone
begins.

------------------------------------------------------------------------

## 9. Public component installation flows

Glossy UI has one supported component installation method: the CLI and
registry. The CLI and registry are planned work; these commands are not
available yet.

``` bash
pnpm dlx @glossy-ui/cli@latest init
pnpm dlx @glossy-ui/cli@latest add button
pnpm dlx @glossy-ui/cli@latest add card
```

`init` will configure Tailwind v4 and copy or generate editable theme CSS
from `packages/styles/src` into the consumer's application. `add` will
copy component source and its declared component/dependency closure into
a Tailwind-scanned application path, rewriting internal imports to
consumer-local paths. Installed files belong to the developer and remain
customizable.

**Important:** Registry items must declare their dependencies and
required files accurately. The generator must derive source files from
`packages/react/src`; metadata must identify external dependencies and
required theme styles. Validate the generated registry and CLI output in
a clean consumer application before announcing support.

------------------------------------------------------------------------

## 10. Testing strategy

  -----------------------------------------------------------------------
  Test type               What it verifies        Where
  ----------------------- ----------------------- -----------------------
  Unit tests              Utility and component   `packages/react`
                          logic                   

  Interaction tests       Click, keyboard, focus  `packages/react`
                          and state behavior      

  Accessibility checks    Semantic roles, labels  Component tests and
                          and accessible          browser tests
                          interactions            

  Visual checks           Themes, variants,       Docs and browser tests
                          responsive appearance   

  Integration tests       Package use in a real   `examples/next-app`
                          Next.js app             

  Registry tests          Installation and        Clean consumer fixture
                          dependency resolution   

  Build checks            Package and docs        CI
                          production builds       
  -----------------------------------------------------------------------

Do not rely exclusively on screenshots. A component must work correctly
with a keyboard and assistive technologies as well as look correct.

------------------------------------------------------------------------

## 11. Phased implementation plan and completion tracking

This is the project delivery sequence. Update the status as work is
completed.

| Phase | Deliverable | Status |
| --- | --- | --- |
| 1 | Monorepo Foundation | Complete |
| 2 | Design System and Design Tokens | Complete |
| 3 | Core React Components | Not started |
| 4 | Documentation Website | In progress |
| 5 | Advanced Components | Not started |
| 6 | Distribution | Not started |
| 7 | Open-source Launch | Not started |

### Definition of the first milestone

The first milestone is complete when:

-   [ ] The GitHub repository exists.
-   [ ] pnpm workspace installs successfully.
-   [ ] Turborepo can run the required tasks.
-   [ ] `packages/react` builds.
-   [ ] `packages/styles` exposes its CSS successfully.
-   [ ] `apps/docs` imports both workspace packages.
-   [ ] The Next.js docs app deploys successfully to Vercel.
-   [ ] A separate Next.js consumer app can use a local Glossy UI
    component.

Do not begin a large component catalogue before this milestone is
stable.

------------------------------------------------------------------------

## 12. Architecture decisions and things to revisit

### Decisions for v1

-   One Git repository managed as a pnpm monorepo.
-   Turborepo for build and task orchestration.
-   Next.js for the documentation website.
-   React and TypeScript for reusable components.
-   Tailwind CSS plus CSS custom properties for styling.
-   A separate styles package.
-   Glossy UI CLI + registry as the only component installation method.
-   `packages/react` and `packages/styles` as canonical internal source,
    not npm consumer packages.
-   Generate registry items from canonical sources rather than manually
    maintaining duplicate components.
-   Vercel for docs and registry hosting.
-   shadcn source as a learning/reference point, not as a required
    runtime dependency.

### Decisions intentionally deferred

-   Whether to support frameworks beyond React.
-   Whether to create a separate playground deployment.
-   Whether to support multiple styling engines.
-   The final primitive strategy for every advanced component.
-   The CLI's release cadence and versioning tooling.

Revisit deferred decisions only when a concrete requirement appears.

------------------------------------------------------------------------

## 13. Useful references

-   [pnpm Workspaces](https://pnpm.io/workspaces)
-   [Turborepo documentation](https://turborepo.dev/docs)
-   [Vercel Monorepos](https://vercel.com/docs/monorepos)
-   [Next.js documentation](https://nextjs.org/docs)
-   [React documentation](https://react.dev/)
-   [shadcn Registry documentation](https://ui.shadcn.com/docs/registry)
-   [Radix UI Primitives](https://www.radix-ui.com/primitives)
-   [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
-   [Changesets](https://github.com/changesets/changesets)
-   [Vitest](https://vitest.dev/)
-   [Playwright](https://playwright.dev/)

------------------------------------------------------------------------

## 14. Working agreement for this repository

When making future architecture or implementation decisions:

1.  Update this document when the architecture materially changes.
2.  Keep completed and upcoming work reflected in the phase tracker.
3.  Prefer the simplest structure that satisfies a real requirement.
4.  Keep reusable components independent of the docs application.
5.  Avoid duplicate sources of truth for components and design tokens.
6.  Verify CLI registry installation in a clean consumer app.
7.  Treat accessibility, documentation, and tests as part of component
    completion.
8.  Keep docs/registry deployment separate from the CLI npm release;
    never publish the React or styles source packages.

**North star:** Glossy UI should be easy to understand, install,
customize, contribute to, and maintain---not merely visually impressive.

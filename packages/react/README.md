# @glossy-ui/react

Glossy UI is an ESM React component package. React and React DOM are peer
dependencies and must be provided by the consuming application.

## Install

```sh
npm install @glossy-ui/react
```

Import components from the package:

```tsx
import { Button } from "@glossy-ui/react";

export function Example() {
  return <Button>Continue</Button>;
}
```

## Styles

Import the package stylesheet from your global CSS entry point. With Tailwind
CSS v4 and a Next.js App Router stylesheet at `src/app/globals.css`, use:

```css
@import "tailwindcss";
@import "@glossy-ui/react/styles.css";
@source "../../node_modules/@glossy-ui/react/dist";
```

The `@source` path is relative to the CSS file; adjust it if your stylesheet
is in a different directory.

Requires React 18 or 19 and Tailwind CSS v4.

## License

MIT License. See the included `LICENSE` file.

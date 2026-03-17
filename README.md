# Design System UI Toolkit

A starter **React component library** with **design tokens**, **CSS3 styling**, and **Storybook** documentation.

## What’s inside

- **Tokens**: `src/lib/styles/tokens.css` (CSS variables) + `tokens/tokens.json` (source of truth)
- **Styles**: `src/lib/styles/base.css` (small reset + base defaults)
- **Components**: `src/lib/components/*` (Button, TextField, Card, Modal, Tooltip)
- **Library entry (public exports)**: `src/lib/index.ts`
- **Storybook docs**: `npm run storybook`
- **Local dev playground**: `src/dev/*` via `npm run dev`
- **Library build output**: `dist-lib/` via `npm run build:lib`

## Getting started

Install dependencies:

```bash
npm install
```

Run the local component playground:

```bash
npm run dev
```

Run Storybook:

```bash
npm run storybook
```

Build the library output (**ESM + `.d.ts`**):

```bash
npm run build:lib
```

## Scripts

- **`npm run dev`**: run the local playground (Vite)
- **`npm run build`**: build the local playground to `dist/`
- **`npm run preview`**: preview the built playground
- **`npm run storybook`**: run Storybook locally on port `6006`
- **`npm run build-storybook`**: build Storybook to `storybook-static/`
- **`npm run build:lib`**: build the component library to `dist-lib/`
- **`npm run typecheck`**: TypeScript typecheck

## Project structure (quick map)

```txt
tokens/
  tokens.json                 # source-of-truth tokens (align with Figma)
src/
  dev/                        # local playground app
  lib/
    components/               # reusable UI components + stories
    styles/                   # tokens.css + base.css
    utils/                    # small helpers (cx)
    index.ts                  # public exports
.storybook/                   # Storybook configuration
dist-lib/                     # library build output (generated)
storybook-static/             # Storybook build output (generated)
```

## Reuse the library in another React project (local install)

1) Build the library:

```bash
npm run build:lib
```

2) In your other project, install this toolkit via local path:

```bash
npm install "C:\Users\NIRMAL PC\Desktop\Design System UI Toolkit"
```

3) Import components and the built CSS:

```ts
import { Button, TextField } from 'design-system-ui-toolkit'
import 'design-system-ui-toolkit/dist-lib/index.css'
```

## Adding tokens

1) Update `tokens/tokens.json`
2) Mirror changes in `src/lib/styles/tokens.css` (manual for now)
3) Use tokens via `var(--ds-...)` in component CSS Modules

## Adding a new component (recommended pattern)

1) Create a folder: `src/lib/components/<ComponentName>/`
2) Add:
   - `<ComponentName>.tsx`
   - `<ComponentName>.module.css`
   - `<ComponentName>.stories.tsx`
3) Export it from `src/lib/index.ts`

## Suggested workflow (Figma → Tokens → Components)

1. Define tokens in Figma (color, type, spacing, radius)
2. Sync into `tokens/tokens.json`
3. Keep `src/lib/styles/tokens.css` aligned with the JSON (can be automated later via a token pipeline)
4. Build components strictly in terms of tokens + patterns

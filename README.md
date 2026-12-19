# Astra Consulting — React foundation

This branch adds a React 19 + Vite + TypeScript + Tailwind CSS 4 foundation and an animated sign-in experience. The existing static site files remain untouched on the main branch.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Component structure

Reusable shadcn-style components live in `src/components/ui`. The `@/*` alias maps to `src/*`; `components.json` configures shadcn/ui to use that location and the Tailwind 4 stylesheet at `src/index.css`.

The sign-in component is at `src/components/ui/pro-sign-in-animation.tsx`. It provides controlled email/password fields, password visibility, accessible status feedback, reduced-motion support and optional callbacks for authentication actions.

## Authentication

This component is a UI integration, not an authentication service. Supply `onSignIn`, `onGoogleSignIn` and `onFacebookSignIn` callbacks from your chosen authentication provider before enabling real customer sign-in. The component intentionally does not store credentials or simulate a successful login.

## shadcn/ui

To add additional primitives after installing dependencies:

```bash
npx shadcn@latest add button input label
```

The existing `components.json` keeps generated UI primitives under `src/components/ui`.

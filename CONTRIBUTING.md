# Contributing

Thanks for helping improve this Vue starter. The project is a Vue 3 + TypeScript SPA built with Vite, Pinia, Vue Router, Sass, Tailwind CSS, and Naive UI.

## Setup

- Use Node.js 26.x, matching CI.
- Install dependencies with `npm install`.
- Start the app with `npm run dev`. Vite listens on port 5173.
- Install the Playwright browser once with `npm run test:e2e:setup`.

## Project map

- `src/App.vue` contains the responsive shell, account menu, theme preference UI, and route transitions.
- `src/router/index.ts` defines the lazy-loaded Overview, Projects, Activity, and Settings pages.
- `src/store/` contains Pinia state. Shared theme/profile/workspace preferences are in `preferences.ts`.
- `src/components/global/vendor/icons.ts` is the typed Font Awesome SVG registry. Register new icons there before using them globally in templates.
- `test/unit/` contains Vitest tests. Use `mountComponent` from `test/unit/testhelper.ts` when a component needs Pinia or global plugins.
- `test/e2e/specs/features/` contains Gherkin scenarios, with step implementations beside features and shared steps in `test/e2e/specs/common/index.ts`.

## Checks

Run the relevant checks before submitting:

```sh
npm run validate:types
npm test
npm run test:e2e
npm run build
npm run lint
```

`npm run test:e2e` generates Playwright tests from `.feature` files and runs Chromium. Keep stable `data-cy` selectors for browser tests. In Linux/WSL environments, `npm run test:e2e:setup` installs Chromium and its system dependencies.

## Patterns

- Use Vue single-file components with `<script setup lang="ts">` and the `@/` alias for `src/` imports.
- Add routes through `src/router/index.ts`; keep pages lazy-loaded.
- Put shared state in a Pinia store when more than one view needs it. Persist user preferences in the preferences store rather than directly in page components.
- Use the existing CSS variables for surfaces, borders, and text colors so new views work in Light, System, and Dark themes.
- Respect `prefers-reduced-motion` for new animations and preserve responsive behavior on the 720px and 520px breakpoints used by the shell and pages.
- Use imported Font Awesome SVG definitions through the shared icon registry; avoid hand-written icon glyphs or untyped icon class strings.

## Pull requests

Keep changes focused, describe user-visible behavior and verification in the PR, and include or update tests for changed flows. Do not commit generated output such as `dist/`, `coverage/`, `.features-gen/`, or `test-results/`.

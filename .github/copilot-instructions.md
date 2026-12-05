# Project guide

## Architecture

- This is a Vue 3 + TypeScript Vite SPA. `src/main.ts` installs Vue Router, Pinia, and the `globalComponents` plugin before mounting `src/App.vue`.
- `src/App.vue` provides the responsive shell, account menu, route transitions, and Naive UI theme provider. Theme preference (`light`, `system`, `dark`) and profile/workspace settings live in `src/store/preferences.ts`; theme overrides live in `src/lib/theme.ts`.
- Routes live in `src/router/index.ts`: Overview (`src/views/HelloWorld.vue`), Projects, Activity, and Settings are lazy-loaded examples. Shared counter state lives in `src/store/main.ts`; stores are exported through `src/store/index.ts`.
- Use the `@/` alias for `src/` imports. Vue components use `<script setup lang="ts">`; existing styles combine Tailwind utilities with Sass.
- `src/components/global/index.ts` installs vendor plugins. Add globally used Naive UI components to `src/components/global/vendor/naive.ts`; typed Font Awesome SVG icons are registered via the enum and icon map in `src/components/global/vendor/icons.ts`.
- Global styles enter through `src/styles/index.sass`; Tailwind is configured in `src/styles/vendor/_tailwind.css` and processed by the Vite PostCSS plugin. Dark utilities are used alongside the root `dark` class.

## Workflows

- Install dependencies with `npm install`. `npm run dev` starts Vite on port 5173; `npm run build` runs `vue-tsc --noEmit` before the production build, and `npm run serve` previews it.
- `npm test` runs Vitest once; `npm run test:watch` watches, and `npm run coverage` generates V8 coverage. Run one file with `npx vitest run test/unit/views/HelloWorld.spec.ts`.
- Vitest uses `happy-dom` and globals in `vite.config.ts`. Use `mountComponent` from `test/unit/testhelper.ts` to install global components and a real Pinia; pass testing options for `createTestingPinia`, or `useRouter = true` when a router is needed.
- `npm run test:e2e` runs Playwright BDD: it generates Playwright tests from Gherkin, starts Vite through `playwright.config.ts`, and executes the Chromium project.
- Feature files live under `test/e2e/specs/**/*.feature`; step implementations live beside them or in `test/e2e/specs/common/index.ts`. Preserve `data-cy` selectors for stable Playwright locators.
- Scenarios tagged `@ignore` are excluded by the Playwright config. The Playwright setup also retains screenshots, traces, and reports in its standard output directories.
- `npm run lint` runs Biome checks with fixes over `src`, `test`, and the Vite/Playwright configs. `npm run format` runs `biome format --write .`; both modify files.

# AGENTS.md

Single-page Vite + React 19 portfolio site (JavaScript, no TypeScript). No tests or CI — `npm run lint` then `npm run build` is the only verification available.

## Commands

- `npm run dev` — dev server; `npm run build` + `npm run preview` — production build check
- `npm run lint` — ESLint only (no typecheck exists)

## Structure & content

- Entry: `index.html` → `src/main.jsx` → `src/App.jsx`, which composes sections from `src/sections/`.
- All site content (projects, skills, experience, contact info, UI/UX designs) lives in `src/data/portfolioData.js`. Edit data there, not in the section components.
- Most styling is plain CSS in `src/App.css` (custom classes like `.site-shell`, fonts Manrope/DM Mono loaded via `@import`). Sections mix these classes with Tailwind utilities.

## Gotchas

- **Tailwind v4 ignores `tailwind.config.js`.** Styling uses `@tailwindcss/vite` with `src/index.css` containing only `@import "tailwindcss"`. The config file (darkMode selector, Poppins font) is not referenced anywhere and has no effect. Use CSS `@theme`/`@config` in `index.css` instead if config changes are needed.
- **Theme is hardcoded dark**: `ThemeProvider` (`src/context/ThemeContext.jsx`) always adds `html.dark`; no `dark:` variants are used anywhere. Don't "fix" this asymmetry without asking.
- **`FIGMA_API_SETUP.md` is stale.** `src/utils/figmaApi.js` and `src/services/figmaBackendService.js` are dead code — no component imports them. Project images come from URLs in `portfolioData.js`.
- `portfolio/src/App.css` is a stray leftover file not part of the build; `README.md` is unmodified Vite template boilerplate. Ignore both.

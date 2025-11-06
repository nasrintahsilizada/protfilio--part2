## Quick context

This repository is a small Vite + React single-page site (no backend). Source is under `src/`. Components live in `src/assets/component/` and are mostly default-exported React function components (JSX).

Key files to read before making changes:
- `src/App.jsx` — main app layout and component imports (note: contains placeholder tags like `<header/>` and duplicate `LiveUpdates` entries).
- `src/assets/component/contactForm.jsx` — example of component state, `localStorage` usage, validation, and debounce logic for email hints.
- `src/index.css`, `src/App.css` — global styling used by the app.

Run & build
- Install dependencies: `npm install`
- Start dev server (HMR): `npm run dev`
- Build: `npm run build`
- Preview production build: `npm run preview`
- Lint: `npm run lint` (project uses ESLint `eslint.config.js`)

Patterns and conventions
- Components are in `src/assets/component/` and are default exports (import paths omit the `.jsx` extension). Keep edits consistent with default-export usage.
- Local state + persistence: several components (e.g. `contactForm.jsx`) persist state to `localStorage` and sync via `useEffect`. When changing keys or shape, update both `localStorage` usage and any live-preview UI.
- Debounced UI hints: `contactForm.jsx` uses a `useRef` timer for debouncing email validation; prefer clearing timers in handlers and not recreating refs.

Styling gotcha (important)
- Many components include Tailwind-like utility classes (e.g. `bg-white dark:bg-gray-800`, `text-red-500`). However, this project does NOT include Tailwind in `package.json` or PostCSS config. The actual CSS comes from `src/index.css` and `src/App.css`.
- Actionable: either (A) add Tailwind properly (install + config + include in CSS) if you intend to use it, or (B) convert the utility-class usages to the existing CSS/custom classnames so UI behaves consistently. Do not assume Tailwind exists.

Common fixes you may need to apply
- `src/App.jsx` contains invalid/placeholder JSX like `<header/>` and `<style/>`, and duplicates `LiveUpdates`. Replace them with proper elements or remove duplicates. Example: wrap header content in `<header>...</header>` and keep one `LiveUpdates` instance.
- Ensure component filenames and import names match intent (some files have inconsistent casing like `feedBackWall.jsx` — keep imports matching actual filenames).

Examples (patterns to follow)
- Persisted form: `contactForm.jsx` — use `useEffect` to write to `localStorage` and derive an `unsentHint` boolean from field content.
- Modal pattern: `contactForm.jsx` shows a simple modal overlay using conditional rendering; follow same z-index + backdrop approach if adding other overlays.

What to look for when changing UI
- If you add or remove Tailwind-like classes, verify styles in both dev (`npm run dev`) and preview (`npm run preview`), since there is no PostCSS/Tailwind build step currently.
- Use `npm run lint` after edits to catch common JS/React issues. There are no automated tests in the repo; run the app in dev to validate visual changes.

Integration points
- No external APIs or backend integrations found. Components are self-contained and communicate via props and localStorage.

If you need to add a new feature
- Keep components small and focused, default-export a function component, and add any persisted state keys to `localStorage` with a clear key name.

When in doubt, open these files first:
- `src/App.jsx`
- `src/index.css`, `src/App.css`
- `src/assets/component/contactForm.jsx`

Questions for the repository owner
- Do you want Tailwind/CSS utilities enabled? If yes, I can add Tailwind and wire it to the build. If not, I can convert the utility classes to the project's CSS.

Please review and tell me if you'd like me to (A) enable Tailwind or (B) convert components to use current CSS styles.

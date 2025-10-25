<!-- .github/copilot-instructions.md -->
# Copilot / AI assistant instructions — to-do-app

Purpose: give an AI contributor the minimal, concrete knowledge to be productive in this Vue 3 + Vite single-page app.

- Project type: Vue 3 (SFCs) + Vite. Entry is `src/main.js` which mounts `App.vue`.
- Build tools: Vite (see `vite.config.js`). Scripts in `package.json`:
  - `npm run dev` — start dev server (hot reload)
  - `npm run build` — production build
  - `npm run preview` — preview built app

- Key files/directories:
  - `src/main.js` — app bootstrap (creates and mounts the Vue app)
  - `src/App.vue` — root component
  - `src/components/` — component files (e.g. `Header.vue`, `Introduction.vue`)
  - `vite.config.js` — Vite config; alias `@` -> `./src` (use `@/components/...` imports)
  - `package.json` — scripts and dependencies (Vue 3, vite, vite plugin for devtools)
  - `public/` — static assets served as-is

- Big picture / architecture notes (what to know quickly):
  - This is a small client-only SPA scaffolded from Vite. There is no router or global store present by default.
  - State is expected to be local to components unless a new store/router is added.
  - UI components follow Single File Component (SFC) pattern and use `<script setup>` syntax.
  - Styles in components may use `scoped` (see `Header.vue`).

- Conventions to follow when editing:
  - Use PascalCase for component filenames (e.g. `MyComponent.vue`) and import with the alias: `import Foo from '@/components/Foo.vue'`.
  - Prefer `<script setup>` syntax in new components (matches current files).
  - Keep component-local styles `scoped` unless a global style is intentionally required.
  - Add fonts/assets to `index.html` or `public/` and reference them from components; do not assume external fonts are available.

- Dev & debug workflow (explicit):
  1. Install: `npm install` (project uses ESM — `type: "module"` in package.json). Node versions are constrained in `package.json` via `engines`.
  2. Dev server: `npm run dev` — open the port shown by Vite (hot-reload enabled).
  3. Debugging: use browser Vue devtools and the vite plugin `vite-plugin-vue-devtools` is already enabled in `vite.config.js`.
  4. Build: `npm run build` -> output is `dist/`. Preview the built site with `npm run preview`.

- Integration points / externals:
  - `vite-plugin-vue-devtools` is installed and configured — keep it unless you need to remove dev-only features.
  - No backend/service endpoints are present in the codebase; if adding APIs, document new env vars and where to configure them.

- Examples (copy-paste safe):
  - Importing a component using alias:
    - `import Header from '@/components/Header.vue'`
  - Mounting app (already present):

```javascript
import { createApp } from 'vue'
import App from './App.vue'
createApp(App).mount("#app")
```

- Small surprises found in the repo (do not change without reason):
  - `package.json` includes a Node `engines` constraint — be cautious updating it.
  - `Header.vue` uses a retro font `'Press Start 2P'` but the repo doesn't include font files — adding fonts should be explicit.

- What NOT to do (project-specific):
  - Don't introduce global state libraries (Pinia, Vuex) without documenting the justification — the app is intentionally minimal.
  - Avoid changing `type: "module"` or ESM patterns unless converting the whole repo.

- Where to look next for context:
  - `README.md` — has standard Vite dev/build instructions.
  - `vite.config.js` — alias + plugins
  - `src/components/Header.vue` — example of styling choices and `scoped` usage.

If anything here is unclear or missing (for example, intended TODO features, API endpoints, or test setup), please tell me which parts to expand and I'll iterate.

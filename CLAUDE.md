# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio site for Diego Flausino, built as an app-window UI inside the browser: the
page itself never scrolls, only the content area within the window, and navigation happens
exclusively through the horizontal tab menu (`NavBar`). Content is in Portuguese.

The Vite project lives at the repo root; run all commands from there.

## Commands

```bash
npm install       # install dependencies (Node.js 18+)
npm run dev        # dev server at http://localhost:5173
npm run build       # tsc -b (typecheck) + vite build -> dist/
npm run preview     # preview the production build
```

The downloadable résumé `public/curriculo-diego-flausino.pdf` is generated from
`curriculo/curriculo.html` by printing it with headless Chrome (the exact command is in that file's
header comment). Edit the HTML and regenerate; don't edit the PDF by hand.

There is no lint script and no test suite configured. `npm run build` is the closest thing to a
correctness check available (it runs `tsc -b` before bundling, so type errors fail the build).

## Architecture

- **Stack**: Vite 6, React 19 + TypeScript, Tailwind CSS 4 (CSS-first, no `tailwind.config.js`),
  React Router 7 (`HashRouter`), Lucide icons, Vercel Web Analytics. Animations are plain CSS
  keyframes in `src/index.css` (`animate-panel-in`, `animate-window-open`), gated by `motion-safe:`.
- **Content/presentation split**: all copy lives in `src/data/*.ts`, typed against
  `src/types.ts`. Components render whatever the data files provide and have no hardcoded
  content. When asked to change site text, edit the relevant `src/data/` file, not the
  component/section markup.
- **One section per route**: `src/App.tsx` defines the routes and maps each to a component in
  `src/sections/`. Adding a new page means: create the section component, add the `<Route>` in
  `App.tsx`, and add an entry in `src/data/navigation.ts`. The one nested route is
  `/projetos/:slug` (`sections/EstudoDeCaso.tsx`): a project gets a case-study page by setting
  its `caseStudy` field to an entry from `src/data/caseStudies.ts`.
- **`src/components/`** holds the structural/reusable pieces: `TitleBar` (breadcrumb, derived
  from the matched `navigation.ts` entry), `NavBar` (tab menu), `Panel` (animated wrapper used
  by every section), `ProjectCard`, `TimelineItem` (used for both experience and education), and
  `ui.tsx` (small shared primitives: `SectionHeader`, `SubTitle`, `Card`, `Chip`, `ActionLink`).
- **`@/*` path alias** maps to `src/*` (configured in both `vite.config.ts` and
  `tsconfig.app.json`) — use `@/...` imports rather than relative paths across directories.
- **HashRouter by design** (not `BrowserRouter`): allows static hosting anywhere (GitHub Pages,
  Vercel, Netlify) without server rewrites, and keeps deep links like `site.com/#/projetos`
  working with browser back/forward.
- **Design tokens**: colors, shadows, and font live as CSS custom properties in the `@theme`
  block of `src/index.css` (Tailwind v4 CSS-first theming) — e.g. changing `--color-brand`
  propagates through buttons, links, icons, and highlights sitewide. There is no JS/TS theme
  config to edit.
- **Dark mode**: a `.dark` class on `<html>` (set before first paint by an inline script in
  `index.html`, toggled by `src/lib/theme.ts`) redefines the same tokens in `src/index.css`.
  So inside the app window, use tokens (`bg-window`, `bg-surface`, `text-ink`, `text-body`…)
  instead of hardcoded colors. Brand color has two roles: `bg-brand` for fills that carry white
  text, `text-accent` for brand-colored text/icons (lighter in dark mode for contrast). The
  macOS chrome (menu bar, dock, terminal) sits on the wallpaper and uses fixed colors.
- **macOS shell**: `App.tsx` owns the shell state — `MenuBar` (functional menus; labels in
  `src/data/navigation.ts`), the About dialog, the lazily loaded `Terminal` (commands in
  `terminalCommands.tsx`, content in `src/data/terminal.ts`) and the `Dock`.
- **Accessibility conventions already in place**: visible focus outlines, `aria-label` on
  external links, `role="meter"` on language proficiency bars, and respect for reduced-motion.
  Preserve these when touching related components.

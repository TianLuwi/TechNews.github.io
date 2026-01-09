## Purpose

This repository is a minimal static site (TechNews) composed of plain HTML, CSS and JS. These instructions tell an AI coding agent how to be immediately productive here: the project structure, important patterns, and developer workflows to edit, test and extend the site.

## Big-picture architecture

- Single-page static site: served as plain files from the repo root. No build system (no package.json, no bundler). Files to know: `index.html`, `styles.css`, `script.js`, `admin.html`.
- Data/content flow: articles are stored in `localStorage` under the key `articles` as JSON array. Defaults are in `script.js`. Admin can post new articles via `admin.html`.
- Presentation logic: theme is controlled purely in the DOM via a `data-theme` attribute on `<html>` and CSS variables (custom properties). Theme state persists in `localStorage` under the key `theme`.

## Key files & examples

- `index.html` — main markup. Articles are rendered dynamically in `#articles-container`.
- `admin.html` — admin panel for posting news. Requires login and admin privileges.
- `styles.css` — styling and design tokens. Notable conventions:
  - Uses CSS variables defined in `:root` for light mode and overridden in `[data-theme="dark"]`.
  - Container width is `max-width: 800px` and responsive breakpoint at `600px`.
  - Font loaded via `@import` for Inter (optional fallback to system fonts).

- `script.js` — client behaviour. Includes theme toggling, article loading/rendering, pagination, search.
  - Articles: loaded from `localStorage['articles']` or defaults, rendered to `#articles-container`.
  - Theme: toggles `data-theme` on `<html>`, persisted in `localStorage['theme']`.

## Project-specific conventions & patterns

- Theme: prefer toggling `data-theme` on `<html>` rather than adding many utility classes. Read/modify `script.js` when changing theme behavior.
- CSS tokens: extend variables in `:root` and `[data-theme="dark"]` instead of hardcoding colors across selectors.
- Dynamic content: articles are data-driven from `localStorage`. Modify `defaultArticles` in `script.js` for initial content, or use `admin.html` to add new ones.
- Accessibility: links in headlines are plain anchors; preserve semantic heading order (h1 -> h2) when adding sections.

## Debugging & developer workflows

- No build step: to preview locally, open `index.html` in a browser or run a simple static server. Typical dev flows (examples you can include in PR notes):

  - Python 3 static server:

    python -m http.server 8000

  - Node static server (if Node is available):

    npx http-server -c-1 .

- Debugging tips:
  - Use browser DevTools to inspect `<html data-theme>` and `localStorage['theme']` when working on theme toggling.
  - CSS variables: change values in DevTools to verify color/token effects across components.
  - When editing layout, check responsive behavior at <=600px (mobile breakpoint).

## When you need to introduce changes outside the current scope

- Adding dynamic data: if you add an API or templating, document the new files and add a build step (update README and `.github/copilot-instructions.md` accordingly).
- Adding dependencies: introduce a `package.json` and a simple build command. Keep changes minimal and update this doc with the new dev commands.

## Quick actionable tasks an AI can do right away

1. Fix theme button text bug: ensure `themeToggle` text reflects the loaded theme on page load (see `script.js`).
2. Add more default articles: extend the `defaultArticles` array in `script.js`.
3. Improve admin panel: add validation or preview for news posts in `admin.html`.
4. Improve accessibility: add `aria-` attributes for the theme toggle and ensure anchor text is descriptive.

## Files to reference when making changes

- `index.html` — markup and content (articles live here dynamically).
- `styles.css` — design tokens and visuals (use CSS variables).
- `script.js` — client behaviour (theme toggle, localStorage key `theme`, articles rendering).
- `admin.html` — admin interface for posting news.

---

If any section is unclear or you'd like me to expand examples (for example, a small snippet to render articles from a JS array), tell me which part and I will update this file.

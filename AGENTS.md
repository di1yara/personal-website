# AGENTS.md — instructions for AI coding agents

## Scope
Static personal website of Dilyara (KBTU, Information Systems, 3rd year) for TSIS #01.
Pages: home, education, life (hobbies/achievements/favourites), projects (projects + plans), contact (+ privacy), 404.
Out of scope: login/authentication, databases, server-side PHP, analytics, cookies.

## Constraints
- Plain HTML + CSS + vanilla JS. No frameworks, no npm, no build step (InfinityFree static hosting).
- Every visible string lives in `site/js/i18n.js` and must exist in **kk, ru and en** with identical keys.
- HTML elements get text via `data-i18n="key"`; attributes via `data-i18n-alt`, `data-i18n-aria-label`, etc.
- Never publish: phone, home address, grades, ID numbers, documents, other people's names without consent.
- Do not invent achievements, dates or facts about the author. If information is missing, ask.
- No copyrighted images (logos, artwork), except the 12 posters in `site/assets/img/posters/`: an explicit, documented decision of the author. Every poster must show its rights holder (`credit` in `FAVOURITES`) and keep the pixel-icon fallback. Icons are drawn in `site/js/sprites.js`.
- Keep accessibility: semantic landmarks, one `<h1>` per page, alt text, labels, focus styles, `prefers-reduced-motion`.

## Commands
- Preview: `cd site && python3 -m http.server 8000`
- Check that all languages have the same keys: `node tools/check-i18n.js`
- Run browser tests (server must be running on 8790): `cd site && python3 -m http.server 8790` then `node tools/test-site.js`

## Conventions
- CSS: design tokens in `:root`; mobile breakpoints 820px / 560px / 360px.
- JS: IIFE modules, `"use strict"`, no globals except `I18N`, `FAVOURITES`, `Sprites`.
- Commit messages: imperative, e.g. `Add Kazakh translations for contact page`.

## Acceptance criteria (summary — full list in docs/report.md, section 1)
- Language switch works on every page and is remembered across pages.
- `<html lang>`, `<title>` and meta description change with the language.
- No horizontal scrolling at 360px width; all pages usable by keyboard.
- Contact form shows translated validation errors and never sends data to the web server (JS builds a mailto link; without JS the form uses action=mailto:).
- Public URL opens over HTTPS with no broken links or missing assets.

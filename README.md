# Dilyara — personal website (TSIS #01, Software Engineering, KBTU)

A trilingual (Kazakh / Russian / English) static personal website built through a documented vibe-coding workflow.

- **Live site:** https://<your-subdomain>.free.nf  ← replace after deployment
- **Hosting:** InfinityFree (free subdomain, HTTPS)
- **AI assistant used:** Claude (Anthropic), model `claude-sonnet-5-5`, in the Claude app

## Structure
```
site/                 ← upload the CONTENTS of this folder to InfinityFree /htdocs
  index.html          Home: intro, photo, language selector
  education.html      KBTU, major, previous school, subjects
  life.html           Hobbies, achievements, favourite anime & series
  projects.html       Projects and future plans
  contact.html        Contact form (mailto) + privacy statement
  404.html            Friendly error page
  css/style.css       All styles (design tokens at the top)
  js/i18n.js          ALL text in kk / ru / en (content separated from layout)
  js/sprites.js       Original pixel-art icons drawn as data → inline SVG
  js/main.js          Language switching, mobile menu, favourites, form validation
  assets/img/         Own photo + own project screenshot
  .htaccess           UTF-8, HTTPS redirect, 404 page, security headers
docs/                 Requirements, design, UML (Mermaid), tests, AI log
AGENTS.md             Instructions for AI coding agents working on this repo
```

## Run locally
No build step. Open `site/index.html` in a browser, or serve the folder:
```
cd site && python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy (InfinityFree)
1. Control panel → File Manager → open `htdocs`, delete the default `index2.html`.
2. Upload everything inside `site/` (including `.htaccess`) into `htdocs`.
3. Enable the free SSL certificate for the subdomain, then open the `https://` URL.

## Languages
Language priority: `?lang=` in the URL → saved choice (localStorage) → browser language → Kazakh.
To add a language: copy one block in `js/i18n.js`, translate every key, add a button in the header.

## Licenses and sources
- Code: MIT (see LICENSE). Written with AI assistance and reviewed by the author.
- Photos/screenshot: © Dilyara, own photo and own project screenshot (another user's name blurred). Not for reuse.
- Pixel icons: drawn for this site in `js/sprites.js` (no third-party art).
- Fonts: Pixelify Sans and JetBrains Mono, SIL Open Font License 1.1, served by Google Fonts.
- Posters in `site/assets/img/posters/` belong to their rights holders (credited on each card) and are used for non-commercial reference only; they are NOT covered by the MIT license.

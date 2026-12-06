---
title: "TSIS #01 — Vibe-Coded Personal Website"
subtitle: "Software Engineering · KBTU · Fall 2026"
author: "Dilyara Nokhat — Information Systems, 3rd year"
date: "6 December 2026"
---

| | |
|---|---|
| **Public URL** | https://dilyara-nokhat.free.nf |
| **Repository** | https://github.com/di1yara/personal-website |
| **Final commit** | `11377fc` |
| **Launch date** | 5 December 2026 (first upload) · final release 6 December 2026 |
| **AI assistant (vibe-coding platform)** | Claude by Anthropic, in the Claude app; model shown: `claude-sonnet-5-5` |
| **Hosting** | InfinityFree, free subdomain `dilyara-nokhat.free.nf`, HTTPS through InfinityFree's shared certificate |
| **Languages** | Kazakh (default), Russian, English |

> Parts marked **⟦TO FILL⟧** can only be filled by me: GitHub two-factor status, teacher comments from checkpoints, and my own reflection.

# 1. Requirements baseline and Agile plan (Task 1)

## 1.1 Audience, goals, scope

**Target audience**

- KBTU teachers and teaching assistants who grade the work.
- Classmates.
- Future internship recruiters and master's-programme admissions staff.
- Friends and family who read Kazakh or Russian.

**User goals**

- Find out quickly who I am, where I study and what I can do.
- Read the site in their own language.
- Contact me without seeing my private data.

**Scope (in)**

- A static five-page site plus a 404 page.
- Three languages.
- Photo, education, subjects, hobbies, achievements, favourite anime and series, projects, plans, contact form and privacy statement.

**Exclusions (out)**

- Login and authentication. These are not needed: no private content is published.
- Database, CMS, blog and analytics.
- Server-side e-mail sending.
- A paid domain or paid hosting.

**Constraints**

- Individual work.
- Deadline: 6 Dec 2026 23:59.
- Free InfinityFree hosting only. Nothing may be bought.
- Static files uploaded through the File Manager.
- Content must be truthful and safe to publish.
- Kazakh, Russian and English are all required.

**Risks**

| ID | Risk | Mitigation |
|---|---|---|
| R1 | AI invents facts about me | I gave the facts in a document. Every generated sentence was checked against it. |
| R2 | Weak Kazakh translation | Machine-assisted draft, then my own review (see §5) |
| R3 | Copyright of posters | Credits, non-commercial note, removal on request, pixel-icon fallback (see §2) |
| R4 | Hosting limits (no custom SSL, no `mail()`) | Shared HTTPS certificate; `mailto:` form |
| R5 | Deadline | Two short iterations, automated tests |

## 1.2 Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | The home page shows my name, nickname, a short introduction, my photo and a visible language selector. |
| FR-02 | The Education page shows KBTU, my major (Information Systems), year of study and previous school. |
| FR-03 | The site lists subjects I completed, with accurate topic descriptions and no grades. |
| FR-04 | The Hobbies page shows hobbies, sports, achievements and extracurricular activities. |
| FR-05 | The Hobbies page shows 12 favourite anime and series. Each card has a poster, localized title, type, year and rights holder. |
| FR-06 | The Projects page describes my projects (Sauda, Vibothim, this site) with technologies, and my future plans. |
| FR-07 | The Contact page shows a public e-mail address and a form (name, e-mail, message) with validation. A valid form opens the visitor's e-mail app. |
| FR-08 | Every page has a KZ/RU/EN switch. The choice changes all text, `<html lang>`, `<title>` and the meta description, and is kept across pages. |
| FR-09 | The Contact page contains a privacy statement, linked from the footer of every page. |
| FR-10 | Unknown URLs show a friendly 404 page with a link home. |

## 1.3 Non-functional requirements

| ID | Category | Requirement (measurable) |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal scrolling from 360 px to 1920 px; mobile menu below 820 px. |
| NFR-02 | Usability | Every page is reachable in one click from the header. The language switch is in the same place on every page. |
| NFR-03 | Accessibility | WCAG 2.1 AA basics: one `<h1>` per page, landmarks, skip link, labels, alt text, visible focus, text contrast ≥ 4.5:1, `prefers-reduced-motion`. |
| NFR-04 | Privacy | No phone, address, grades, ID numbers or documents. No cookies or trackers. Only the language choice is stored, in the visitor's own browser. |
| NFR-05 | Security | HTTPS. Input validation with length limits. Language parameter whitelisted. No secrets in the repository. Security headers (CSP, nosniff, frame and referrer policies). No server-side processing of input. |
| NFR-06 | Performance | No frameworks. Images compressed: posters 360×504 JPEG, photo ≤ 60 KB. Total size of all files ≈ 0.7 MB. |
| NFR-07 | Maintainability | All text in one file (`js/i18n.js`). Automated key check and browser tests. `AGENTS.md` and `README.md`. Meaningful commits. |
| NFR-08 | Compatibility | Current Chrome, Edge, Firefox and Safari; Chrome and Safari on mobile. |

## 1.4 User stories and acceptance criteria

**US-01**: As a teacher, I want to read the site in Kazakh so that I can use my preferred language.

- **AC-01**: *Given* any page, *when* I press KZ, *then* all visible text, the tab title and `<html lang>` change to Kazakh.
- **AC-02**: *Given* I chose KZ, *when* I open another page from the menu, *then* it is still in Kazakh.

**US-02**: As a recruiter, I want to see my education quickly so that I can judge my background.

- **AC-03**: *Given* the home page, *when* I click "Education", *then* I see KBTU, major, year, previous school and subjects.

**US-03**: As a classmate on a phone, I want the site to fit my screen so that I can read it comfortably.

- **AC-04**: *Given* a 360 px wide screen, *when* I open any page, *then* there is no horizontal scrolling, and the Menu button opens and closes the navigation.

**US-04**: As a visitor, I want to contact Dilyara without needing her phone number so that I can ask a question.

- **AC-05**: *Given* an empty or invalid form, *when* I submit, *then* error messages appear in the current language and focus moves to the first wrong field.
- **AC-06**: *Given* a valid form, *when* I submit, *then* my e-mail app opens with the message filled in, and nothing is stored or sent to the web server.

**US-05**: As a keyboard or screen-reader user, I want accessible navigation so that I can use the site without a mouse.

- **AC-07**: *Given* keyboard only, *when* I press Tab, *then* the skip link is focused first, focus is always visible, and every image has alternative text.

**US-06**: As a visitor who likes anime, I want to see Dilyara's favourites so that I learn about her interests.

- **AC-08**: *Given* the Hobbies page, *when* it loads, *then* 12 cards show poster, title, type, year and rights holder.
- **AC-09**: *Given* a poster file is missing, *when* the page loads, *then* a pixel icon is shown instead of a broken image.

**US-07**: As a visitor who follows an old or wrong link, I want a helpful error page so that I am not lost.

- **AC-10**: *Given* a URL that does not exist, *when* I open it, *then* a styled 404 page with a link home is shown.
- **AC-11**: *Given* the public address, *when* I open it, *then* it loads over HTTPS without certificate warnings.

## 1.5 Prioritized backlog and iterations

| # | Item | Priority | Iteration | Status |
|---|---|---|---|---|
| B1 | Collect truthful content and decide what is public or private | Must | 1 | Done |
| B2 | Requirements, stories, acceptance criteria | Must | 1 | Done |
| B3 | Generate v0.1 (5 pages, i18n, pixel style) | Must | 1 | Done |
| B4 | Kazakh, Russian and English texts | Must | 1 | Done (my review: no corrections needed) |
| B5 | Deploy to InfinityFree over HTTPS | Must | 1 | Done |
| B6 | Favourites with official posters and credits | Should | 1 | Done |
| B7 | Agentic code review and fixes | Must | 2 | Done |
| B8 | Automated tests (16) | Must | 2 | Done |
| B9 | Manual tests on the live site and with another person | Must | 2 | Done |
| B10 | Report, AI evidence, release tag | Must | 2 | In progress |
| B11 | Self-hosted fonts, more languages (Chinese) | Could | later | Not done |

**Iteration 1 (5 Dec, 15:45–18:10)** covered planning, content, the generated v0.1 and deployment.

**Iteration 2 (6 Dec)** covered the agentic review, fixes, tests and launch evidence.

**What changed after each checkpoint.** Teacher comments go in the column marked ⟦TO FILL⟧ if any were received. The rest is my own review at each checkpoint.

| Checkpoint | Result and change made |
|---|---|
| #1 Requirements | Decided not to publish grades, phone or my teacher's initials. Classified every detail (§2.2). |
| #2 Design | Changed from my own pixel icons to official posters with credits, because I prefer the real posters and named the authors. The pixel icons stayed as a fallback. |
| #3 Prototype | v0.1 was reviewed locally and the Cyrillic spelling of my name was corrected to "Дильяра Нохат". Defect D-01 (language buttons "not working") was found and analysed. Deployed via Upload & Unzip after D-02. |
| #4 Quality | Agentic review: 14 findings, 9 accepted, 1 corrected, 3 rejected, 1 partly done (§7). 16 automated tests pass. |
| #5 Launch | Public URL, final commit, screenshots, reflection (§8). Teacher comments: ⟦TO FILL⟧ |

# 2. Content, privacy and ethical review (Task 2)

## 2.1 Content inventory

All texts exist in kk, ru and en in `site/js/i18n.js`: 137 keys × 3 languages, checked by `tools/check-i18n.js`.

| Item | Where | Source / owner | Licence / permission |
|---|---|---|---|
| Portrait photo `dilyara.jpg` | Home | My own photo; I am the person in it | My consent; not for reuse |
| Screenshot `sauda.jpg` | Projects | My screenshot of our team project Sauda; the logged-in user's name was blurred | Own work; team project |
| 12 posters `posters/*.jpg` | Hobbies | Downloaded by me from public sites. © holders: Gege Akutami/Shueisha/MAPPA; Koyoharu Gotouge/Shueisha/Aniplex/ufotable; Qi Yingjun; Natsu Hyuuga/Shufunotomo/TOHO/OLM; HBO; tvN/Studio Dragon (×3); "Your Name." Production Committee; Studio Ghibli; "Weathering With You" Film Partners; KBS | Not licensed. Shown with credit, non-commercial, removed on request (see risk below). Download sites: Google Images and Pinterest |
| Pixel icons (flower, cat, computer, 12 motifs…) | All pages | Drawn as code for this site (`js/sprites.js`) | MIT with the code |
| Fonts Pixelify Sans, JetBrains Mono | All pages | Google Fonts | SIL Open Font License 1.1 |
| Texts | All pages | Facts from me; wording drafted with Claude; checked by me | Own |
| Favicon | All pages | Drawn as SVG for this site | MIT |

## 2.2 Classification of personal details

| Detail | Decision |
|---|---|
| Full name, nickname "Dilika" | Public |
| E-mail dilaranohat@gmail.com | Public: the only contact channel |
| Photo | Public (my choice) |
| KBTU, major, 3rd year | Public |
| School name and district; Altyn Belgi; school president | Public |
| Club "Tumar" role | Public |
| Hobbies, favourite titles, plans | Public |
| Grades / GPA | **Omitted** (forbidden by brief) |
| Phone, home address, date of birth, IIN, documents | **Omitted** |
| Initials of my favourite Russian teacher ("BRB") | **Omitted**: another person, no permission asked |
| Name of the logged-in user in the Sauda screenshot | **Omitted** (blurred): another person |
| Link to Vibothim / Sauda source | **Omitted** for now: not checked as safe to publish |
| Hosting/GitHub passwords | **Private**, never in the repository or report |

## 2.3 Privacy and ethical risk assessment

**Oversharing.** The photo and school name make me identifiable. I accept this because a personal site's purpose is identification. I do not publish my address, phone, birthday, city of residence or schedule. The e-mail is the only contact. The form does not store data.

**Copyright.** The posters are copyrighted. Naming the author is honest but does **not** give permission. I decided to keep them, and I reduced the risk in these ways:

- Small images.
- A clear credit on each card.
- A "non-commercial reference only" note.
- A promise to remove any poster on request.
- A built-in fallback to my own pixel icons, so any poster can be deleted without breaking the page.

The agentic review flagged this as high risk. I rejected the suggestion to delete them, with reasons, in §7.

**False claims.** The AI drafted descriptions. I checked each fact against what I wrote myself. The subject descriptions say "topics covered", not grades. Sauda is described as a team project with my own part listed separately. Altyn Belgi is explained, not exaggerated.

**Bias in generated text.** The AI's first drafts tend to be more confident and formal than I am, and they used generic phrases. I removed claims I cannot prove. Kazakh text generated by AI can sound unnatural, so I reviewed it myself and with one other reader. Title translations for Kazakh use original titles, because no official Kazakh titles exist.

**Account security.**

- InfinityFree and GitHub use unique passwords. GitHub two-factor authentication: ⟦TO FILL: on/off⟧.
- No passwords, API keys or `.env` files are in the repository.
- The site has no login, so there are no credentials to leak.

**Contact method.** A `mailto:` form opens the visitor's own e-mail app. No server script, no database, no stored messages. Spam bots can still find the address; that is an accepted limitation.

# 3. Software design and UML (Task 3)

## 3.1 Sitemap

![Sitemap](uml/sitemap.png){width=70%}

## 3.2 Low-fidelity wireframes (desktop and mobile)

![Wireframes](wireframes/wireframes.png){width=100%}

## 3.3 Architecture

The site is static (HTML, CSS, JavaScript) and has no build step, which suits InfinityFree's free hosting.

- **Pages.** There are six HTML files with semantic landmarks: `header`, `nav`, `main`, `footer`, a skip link and one `h1`. The header with the menu and KZ/RU/EN switch is identical on every page.
- **Content kept separate from presentation.** Every visible string lives in `js/i18n.js` (`I18N.kk`, `I18N.ru`, `I18N.en`) and in the `FAVOURITES` data. HTML only holds keys (`data-i18n="edu.title"`). CSS is in one file with design tokens in `:root`.
- **Behaviour.** `js/main.js` handles language detection and switching, the mobile menu, the favourites grid and form validation. `js/sprites.js` turns text-grid pixel art into inline SVG.
- **Navigation.** The header menu (a collapsible button below 820 px) has the current page marked with `aria-current="page"`. The footer links to the privacy statement and back to the top.
- **Language switching** (see the sequence diagram). The order is: `?lang=` in the URL, then the saved choice, then the browser language, then Kazakh. On a change, the script:
  - replaces texts and attributes;
  - sets `<html lang>`, `<title>` and the meta description;
  - marks the pressed button;
  - adds `?lang=` to internal links, so the language survives even if storage is blocked;
  - saves the choice to `localStorage`.
- **Storage.** There is no database or cookies. Only the language code is stored, in the visitor's own `localStorage`, with try/catch for private mode.
- **Server.** `.htaccess` sets UTF-8, the HTTPS redirect, the custom 404 page and security headers.

![Sequence diagram — language switching](uml/sequence-language-switch.png){width=95%}

![Component / class diagram](uml/component-diagram.png){width=100%}

The editable Mermaid sources are in `docs/uml/*.mmd`.

## 3.4 Design decisions and trade-offs

1. **One dictionary file and client-side switching, instead of three copies of every page.**
   - *Pro:* one HTML structure, so translations cannot drift apart. Adding a language means one new block. The key checker catches missing translations.
   - *Con:* text needs JavaScript, and search engines see the English fallback first.
   - *Mitigation:* a trilingual `<noscript>` notice, English fallback in navigation, and the form works without JS.
2. **`mailto:` contact form instead of a PHP mail script.**
   - *Pro:* nothing is stored or sent to the server, there is no spam processing, and it works on free hosting, where outgoing mail is limited.
   - *Con:* the visitor needs an e-mail app configured, and the address is visible to bots.
3. **Pixel art as code instead of image files.**
   - *Pro:* tiny, crisp at any size, original (no licensing), one style.
   - *Con:* harder to edit than a picture.
4. **Official posters with credits instead of only my own icons.**
   - *Pro:* the page shows what I actually watch, which is my personal choice.
   - *Con:* copyright risk.
   - *Mitigation:* credits, removal on request, automatic fallback (§2.3).

**Reuse and licences.**

- Google Fonts (OFL 1.1).
- Playwright (Apache-2.0) is used only for tests and is not shipped.
- No other third-party code.
- My code is MIT licensed (`LICENSE`). Photos and posters are excluded from that licence.

# 4. Vibe-coded implementation (Task 4)

- **Tool:** Claude (Anthropic) in the Claude app, model `claude-sonnet-5-5`, 5–6 December 2026.
- **Initial prompt.** On 5 Dec I sent the assignment PDF with "что нужно сделать сопроваждай меня по шагово". Then I sent my document *Information for Web-site.docx* with all facts, my photo, the Sauda screenshot and a design reference image (pixel "digital garden" style). The exact prompts and complete responses are in **03_AI_Evidence.pdf**.
- **First usable output:** commit `a9088be`, "Add first AI-generated version of trilingual site (v0.1)". It is archived in the repository history.
- **Repository:**
  - `README.md` explains structure, running, deployment and licences.
  - `AGENTS.md` gives scope, constraints, commands, conventions and acceptance criteria.
  - `docs/` holds this report's sources and the UML diagrams.
  - `tools/` holds the tests.
- **Cleaning the generated code:**
  - No packages or frameworks.
  - No secrets.
  - Placeholder text ("Website project." for Vibothim) was replaced with real descriptions.
  - The Sauda screenshot was cropped (browser tabs removed) and the other user's name blurred.
  - My teacher's initials were removed.
  - The oversized 1280 px screenshot was reduced to 720 px.

**Commit history (meaningful commits):**

| Commit | Message |
|---|---|
| `254f6b7` | Add README, AGENTS.md, license and i18n key checker |
| `a9088be` | Add first AI-generated version of trilingual site (v0.1) |
| `9691e2f` | Add posters with copyright credits, fix Cyrillic name, harden language switch |
| `cba4e56` | Apply agentic code review fixes and add automated tests |
| `11377fc` | Add CSP and Permissions-Policy headers (last change to the site files; later commits only add documentation) |

# 5. Three-language experience (Task 5)

- Kazakh, Russian and English cover every essential text: navigation labels, buttons, validation messages, alt texts, ARIA labels, page titles and meta descriptions. That is 137 keys × 3 languages, with the same keys in all three (automated check).
- The switch is in the header of **every** page. The choice is kept on navigation through `?lang=` plus `localStorage`.
- `<html lang>` is updated to `kk`, `ru` or `en`. Each language button carries its own `lang` attribute and `aria-label`.
- All files are UTF-8: there is `<meta charset="utf-8">`, and `.htaccess` sets `AddDefaultCharset UTF-8`. Kazakh letters ә ғ қ ң ө ұ ү і are rendered as text (test T15) and checked on the live site (M02).
- Terminology is the same across languages: page names in the menu match the H1 of each page. Anime titles use the official Russian title, the official English title, and the original title for Kazakh.
- **My translation review:** I read all pages in Kazakh and found no phrases I wanted to change. A second Kazakh-speaking reader (Milana) also found the text clear. The limit of this check is that two native readers are not a professional proofreading.

# 6. Testing, security and quality (Task 6)

## 6.1 Automated tests

`tools/test-site.js` uses Playwright and Chromium. It was run on 6 Dec 2026 against a local server and **passed 16/16**. Full output: `docs/automated-test-results.txt`.

| Test | What it checks | Result |
|---|---|---|
| T01 | 6 pages × 3 languages load, correct `lang`, no JS errors | PASS |
| T02 | Buttons change text, `lang`, title and meta description; `aria-pressed` | PASS |
| T03 | Language kept after navigating to another page | PASS |
| T04 | No horizontal scroll at 360, 768 and 1280 px on all pages | PASS |
| T05 | 84 internal links and asset references point to existing files | PASS |
| T06 | All 14 images have alt text and load | PASS |
| T07 | Empty form: translated errors, focus on first field, `aria-invalid`, re-translation | PASS |
| T08 | Invalid e-mail rejected; valid form shows status and opens `mailto:` | PASS |
| T09 | First Tab focuses the skip link, which jumps to `<main>` | PASS |
| T10 | Mobile menu `aria-expanded` toggle, Escape closes | PASS |
| T11 | Missing poster replaced by pixel icon (graceful failure) | PASS |
| T12 | 404 page keeps CSS and JS at a nested URL | PASS |
| T13 | Without JS: notice shown, nav visible on mobile, form falls back to `mailto:` | PASS |
| T14 | One `<h1>`, UTF-8 charset and viewport meta on every page | PASS |
| T15 | Kazakh-specific letters present as text | PASS |
| T16 | `?lang=<img onerror…>` is rejected by the whitelist (no injection) | PASS |

Also run: `node tools/check-i18n.js` reports "OK: 137 keys x 3 languages".

## 6.2 Manual tests on the deployed site

Tested on 6 Dec 2026 against https://dilyara-nokhat.free.nf. Screenshots are in `docs/evidence/`. Personal e-mail addresses in them are blurred.

| Test | Steps | Expected | Result / evidence |
|---|---|---|---|
| M01 HTTPS | Open the public URL | Padlock, HTTPS, no warning | **PASS**: padlock shown, URL starts with `https://` (`M01-https-padlock.png`) |
| M02 Languages live | KZ / RU / EN on the pages | All text changes; Kazakh letters correct | **PASS**: Contact in KZ, Education in RU, Home in EN (`M02-*.png`). I checked one page per language, not all 15 combinations; the automated test T01 covers all of them locally. |
| M03 Assets live | Open the Hobbies page | Photo, screenshot, 12 posters, icons load | **PASS**: posters load (`M03-posters-ru.png`) |
| M04 Phone | iPhone, Safari: menu, language switch | Fits screen, menu works | **PASS**: iPhone, Safari. Home, Education and Hobbies in KZ/RU/EN, no sideways scrolling (`M04-iphone-*.jpg`) |
| M05 Second browser | Edge and Chrome on a laptop | Same behaviour | **PASS**: Edge and Chrome show the same page (`M09-edge-home-kk.png`, `M09-chrome-home-kk.png`) |
| M06 Contact form | Submit empty, then valid | Errors, then e-mail app opens | **PASS**: empty form shows red errors in Kazakh (`M06-empty-form-errors-kk.png`). Valid form opened Outlook on the laptop and Mail on the iPhone with the address, subject and text filled in (`M06-*-mail-draft.*`). |
| M07 404 live | Open `/abc` | Styled 404 with link home | **PASS** (`M07-404.png`). The page is in Russian because the language was saved earlier. |
| M08 Security headers | DevTools → Network → document → Response headers | `Content-Security-Policy` present | **NOT CONFIRMED**: I could not find the header in DevTools. The free host may ignore or strip `.htaccess` header rules. I therefore do not claim the CSP is active (see §6.6). |
| M09 New version live | Compare after re-upload | Darker pink nickname under the name | **PASS** in Edge and Chrome (`M09-*.png`), so the post-review release is the one that is live |

## 6.3 User test with another person

| | |
|---|---|
| Tester | Milana (classmate), 6 Dec 2026, her own iPhone, Safari |
| Tasks | 1) Switch to Kazakh. 2) Find where Dilyara studied at school. 3) Find her favourite anime list. 4) Send her a message through the form. |
| Observed | All four tasks completed without help. She said everything was clear and she had no questions. She wrote "Сайттың әдемі екен 😍" in the form, and her mail app opened with the message ready (`M06-iphone-form-filled.jpg`, `M06-iphone-mail-draft.jpg`; her e-mail address is blurred). |
| Defects / changes | None found. Limitation of the test: one tester, who is a friend, so she may be kind; and I did not time the tasks. |

## 6.4 Requirements traceability

| AC | Requirement | Test(s) | Result |
|---|---|---|---|
| AC-01 | FR-08 | T01, T02, M02 | PASS (auto), PASS live |
| AC-02 | FR-08 | T03 | PASS |
| AC-03 | FR-02, FR-03 | T05, M02 | PASS |
| AC-04 | NFR-01 | T04, T10, M04 | PASS (auto), PASS on iPhone |
| AC-05 | FR-07 | T07, T08 | PASS |
| AC-06 | FR-07, NFR-04 | T08, T13, M06 | PASS (desktop and iPhone) |
| AC-07 | NFR-03 | T06, T09, T14 | PASS |
| AC-08 | FR-05 | T06, M03 | PASS |
| AC-09 | FR-05 | T11 | PASS |
| AC-10 | FR-10 | T12, M07 | PASS (auto), PASS live |
| AC-11 | NFR-05 | M01 | PASS |
| – | FR-01, FR-04, FR-06, FR-09 | T01, T05, T06, M03 | PASS |
| – | NFR-08 compatibility | M04, M05 | PASS (Safari iOS, Edge, Chrome) |
| – | NFR-05 (injection) | T16 | PASS |

## 6.5 Defects found and corrected

| ID | Defect | Cause | Correction |
|---|---|---|---|
| D-01 | "KZ/RU buttons do nothing" when I first opened v0.1 | I opened `index.html` inside the ZIP without extracting, so the `js/` folder was not available. Clicking worked in Chromium after extraction (verified by script). | Extract before opening (README). Wrapped `history.replaceState` in try/catch for local files. Real English labels in nav as no-JS fallback. |
| D-02 | Uploaded files were named `404[1].html`, `contact[1].html` | The browser renamed repeated downloads, so links would break | Deleted them; uploaded with **Upload & Unzip** of one archive |
| D-03 | A custom SSL certificate cannot be created | InfinityFree free subdomains only use a shared certificate | Use the shared HTTPS certificate (documented as a hosting limitation) |
| D-04…D-12 | Agentic review findings (form sends data without JS, 404 paths, contrast…) | See §7 | Fixed in commit `cba4e56` |

## 6.6 Security and dependability review

- **HTTPS:** InfinityFree shared certificate; `.htaccess` redirects HTTP to HTTPS.
- **Input validation:**
  - Name: at least 2 characters, max 80.
  - E-mail: pattern check, max 120.
  - Message: at least 10 characters, max 2000.
  - Errors are announced with `aria-live`.
  - The language parameter is whitelisted (`kk`, `ru`, `en`).
  - Card titles are HTML-escaped before insertion.
  - Nothing is processed on the server.
- **Secrets:** none exist. No API keys, no passwords in the repository, `.gitignore` present.
- **Authentication:** not implemented (out of scope, no private content), so no cosmetic login page.
- **Headers:** CSP (`default-src 'self'`, fonts from Google only, `form-action 'self' mailto:`), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`. M08 could **not** confirm that the host sends the CSP header, so I treat the headers as "configured, not verified". The real protection comes from the site's design: no server-side input handling, no inline scripts, escaped output.
- **Graceful failure:**
  - Custom 404 page.
  - Poster fallback.
  - Storage errors are caught.
  - `<noscript>` notice.
  - Reduced-motion support.
- **Backup:** the full source is in GitHub and in a local ZIP archive. The release is tagged `v1.0` (§8).

# 7. AI workflow and agentic code review (Task 7)

**Meaningful AI exchanges.** Full prompts and responses are in 03_AI_Evidence.pdf.

| # | Phase | Date | Summary |
|---|---|---|---|
| E1 | Planning | 5 Dec | Assignment PDF → plan with 9 steps, deliverables, timeline, information questionnaire |
| E2 | Implementation | 5 Dec | My facts document + photo + design reference → clarifying questions, then v0.1 (5 pages, 3 languages) |
| E3 | Implementation / refactoring | 5 Dec | My answers (e-mail, Vibothim, full name, posters with credits) → posters with credits and fallback |
| E4 | Debugging | 5 Dec | "KZ does nothing" + 12 posters → diagnosis by clicking test, hardening, name fix |
| E5 | Deployment debugging | 5 Dec | File Manager screenshot → found `[1]` file names, Upload & Unzip. SSL message → shared certificate explained |
| E6 | Review | 6 Dec | Separate AI agent reviewed the code against AGENTS.md, security, accessibility and maintainability |
| E7 | Testing / refactoring | 6 Dec | Fixes, 16 automated tests, docs |

**Context engineering.** I did not use vague prompts like "make me a website". The assistant received:

- the full assignment PDF;
- a document with all my facts, the photo and a design reference;
- answers to its clarifying questions.

For the review, the agent received the repository map, `AGENTS.md` with constraints and acceptance criteria, and the commands for running tests. It was told not to modify files and to give evidence for each finding.

**Agentic review results.** The reviewer was a separate agent with no knowledge of how the code was written. It reported 14 findings. I verified each important one myself: I reran the case, then wrote or ran an automated test for it.

| # | Finding (severity) | Decision | Reason and evidence |
|---|---|---|---|
| 1 | With JS off, the form submits to `contact.html?name=…` (high) | **Accepted** | Reproduced. Added `action="mailto:…" method="post" enctype="text/plain"`. Test T13. |
| 2 | 404 page loses CSS and JS at nested URLs (high) | **Accepted** | Reproduced. Root-absolute paths in 404.html. Test T12. |
| 4 | No navigation on mobile without JS (high) | **Accepted** | Reproduced. Nav is hidden only when `.js-ready` is set. Test T13. |
| 6 | Logo link has no accessible name on small screens (medium) | **Accepted** | Added translated `aria-label`. |
| 7, 8 | Pink nickname 2.72:1, blue links 4.16:1, focus ring below 3:1 (medium/low) | **Accepted** | New `--pink-text #b8336a`, `--blue #3556b8`, ink focus outline with a yellow halo. |
| 12 | Sauda screenshot 1280 px shown at ~350 px (low) | **Accepted** | Resized to 720 px. |
| 13 | Language buttons read as "KZ/RU/EN" (low) | **Accepted** | `aria-label` "Қазақша", "Русский", "English". |
| 9 | Add CSP, HSTS, Permissions-Policy (medium) | **Accepted with changes** | Added CSP and Permissions-Policy, with `img-src`, `base-uri` and `object-src` added. HSTS left out: the certificate is shared and controlled by the host. |
| 5 | Without JS most texts are empty; put English text in every HTML element (medium) | **Corrected** | The suggested fix would duplicate all English text in the HTML next to `i18n.js`, which breaks "one source of text" (NFR-07). I added a trilingual `<noscript>` notice instead. Navigation and the form already work without JS (T13). |
| 3 | Delete the copyrighted posters (high) | **Rejected** | Showing the posters is my informed choice, recorded as an exception in AGENTS.md. Each card shows the rights holder. The note promises removal on request. The fallback (T11) lets any poster be removed instantly. |
| 10 | HTTPS redirect may break before SSL is installed (low) | **Rejected** | InfinityFree states that free subdomains are always protected by the system-wide certificate. There is no "before SSL" state. |
| 11 | Self-host the fonts (low) | **Rejected for now** | It is a good idea, but the fonts could not be downloaded in the build environment before the deadline. Disclosed in the privacy statement. Backlog item B11. |
| 14 | Maintainability: checker misses JS keys; rename `clearFormErrors`; inline styles (low) | **Partly accepted** | The checker now also checks keys used from JS and favourite titles, and the function was renamed. Inline styles remain (known limitation). |

# 8. Deployment, launch evidence and reflection (Task 8)

- **Account and subdomain:** InfinityFree free account, subdomain `dilyara-nokhat.free.nf`.
- **Upload:** File Manager → `htdocs` → *Upload & Unzip* of `htdocs-upload.zip`.
- **Public URL:** https://dilyara-nokhat.free.nf
- **Final commit:** `11377fc`, tag `v1.0`
- **Launch date:** 5 Dec 2026 (first version), 6 Dec 2026 (final release)
- **Screenshots:** in `docs/evidence/` and listed in §6.2 (padlock, Home, Hobbies, Contact, mobile, 404).

**Hosting limitations:**

- No custom SSL certificate on free subdomains; HTTPS comes from the shared certificate.
- No server-side e-mail, hence the `mailto:` form.
- InfinityFree adds a JavaScript security check for first visits, which may block some crawlers and link previews.
- Free hosting has daily usage limits and no uptime guarantee.
- Custom headers in `.htaccess` were not visible in DevTools (M08), so they may be ignored by the host.

## Reflection (draft — I will rewrite it in my own words) ⟦TO FILL: 400–600 words⟧

When I started, I thought vibe coding meant typing "make me a personal website" and uploading whatever came out. My first real prompt was almost that short: I sent the assignment and asked to be guided step by step. The first important lesson was that the quality of the output depended on the context I gave. Once I wrote a document with my real facts, attached my photo and a reference design, and answered the clarifying questions, the AI produced a working three-language site in one iteration. That was far more useful than a generic template would have been.

The biggest change from the first prompt to the launch was not the look of the site but how much of it I had to check myself. The AI drafted all texts in three languages, but it does not know me. I had to correct my name in Cyrillic (Дильяра Нохат), remove my teacher's initials because she had not agreed to be named, blur another person's name in a screenshot, and describe Sauda honestly as a team project with my own part listed separately. I also had to make an ethical decision about anime posters. The AI first drew its own pixel icons to avoid copyright problems. I preferred the real posters, so we added the rights holder to every card and kept the icons as an automatic fallback. Later the independent AI reviewer flagged the posters again. I rejected that suggestion consciously, and I can explain why.

The deployment taught me that real problems are often small and practical. The language buttons "did nothing" only because I opened the site inside a ZIP file. The File Manager showed `contact[1].html` because my browser renamed a downloaded file. InfinityFree does not allow a custom certificate on a free subdomain. None of these was a coding error, but each one would have broken the final site if I had not looked carefully.

What I verified: 16 automated browser tests (language switching, mobile layout, links, images, form validation, keyboard access, the 404 page, behaviour without JavaScript and a simple injection attempt), the translation key check, the live site over HTTPS on my laptop and phone, and a test with another person. The agentic review was the most valuable step. It found real defects I would not have noticed, for example that without JavaScript the form sent the visitor's data in the URL. But it also made suggestions that did not fit my requirements, so I accepted some, corrected one and rejected others with evidence.

Remaining limitations:

- The site needs JavaScript to show translated text.
- The fonts load from Google.
- Some styles are still inline.
- The contact form depends on the visitor's e-mail app.
- The posters are used without a licence.

My next improvement would be to self-host the fonts, add Chinese as a fourth language (I am learning it), and generate separate static pages per language for better search-engine support.

⟦Add your own: what was hardest for you, what you learned about AI, what you would do differently.⟧

// Automated browser tests for the site (Playwright + Chromium).
// Usage:  cd site && python3 -m http.server 8790   (in another terminal)
//         node tools/test-site.js [baseUrl]          default http://localhost:8790
// Prints one PASS/FAIL line per test and exits 1 if anything failed.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const BASE = (process.argv[2] || "http://localhost:8790").replace(/\/$/, "");
const PAGES = ["index", "education", "life", "projects", "contact", "404"];
const SITE = path.join(__dirname, "..", "site");
const results = [];

async function test(id, name, fn) {
  try { const note = await fn(); results.push([id, "PASS", name, note || ""]); }
  catch (e) { results.push([id, "FAIL", name, String(e.message || e).slice(0, 200)]); }
}
function assert(c, msg) { if (!c) throw new Error(msg); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext();
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await test("T01", "Every page loads in kk/ru/en without JavaScript errors", async () => {
    for (const p of PAGES) for (const l of ["kk", "ru", "en"]) {
      await page.goto(`${BASE}/${p}.html?lang=${l}`);
      assert((await page.getAttribute("html", "lang")) === l, `${p} lang != ${l}`);
    }
    assert(errors.length === 0, errors.join("; "));
    return "18 page/language combinations";
  });

  await test("T02", "Language buttons change text, <html lang>, <title> and meta description", async () => {
    await page.goto(`${BASE}/index.html?lang=en`);
    const seen = {};
    for (const l of ["kk", "ru", "en"]) {
      await page.click(`.lang-switch button[data-lang=${l}]`);
      seen[l] = [await page.textContent("h1"), await page.title(),
        await page.getAttribute('meta[name="description"]', "content"), await page.getAttribute("html", "lang")];
      assert(seen[l][3] === l, "lang attr");
      assert((await page.getAttribute(`.lang-switch button[data-lang=${l}]`, "aria-pressed")) === "true", "aria-pressed");
    }
    assert(new Set(Object.values(seen).map((s) => s[1])).size === 3, "titles not different");
    assert(new Set(Object.values(seen).map((s) => s[2])).size === 3, "descriptions not different");
    return Object.values(seen).map((s) => s[0]).join(" / ");
  });

  await test("T03", "Chosen language is kept when navigating to another page", async () => {
    await page.goto(`${BASE}/index.html?lang=en`);
    await page.click('.lang-switch button[data-lang="kk"]');
    await page.click('.site-nav a[href^="education.html"]');
    await page.waitForLoadState();
    assert((await page.getAttribute("html", "lang")) === "kk", "lang lost");
    return await page.textContent("h1");
  });

  await test("T04", "No horizontal scrolling at 360, 768 and 1280 px on all pages", async () => {
    for (const w of [360, 768, 1280]) {
      await page.setViewportSize({ width: w, height: 800 });
      for (const p of PAGES) {
        await page.goto(`${BASE}/${p}.html?lang=kk`);
        const sw = await page.evaluate(() => document.documentElement.scrollWidth);
        assert(sw <= w, `${p} at ${w}px scrollWidth=${sw}`);
      }
    }
    await page.setViewportSize({ width: 1280, height: 800 });
    return "18 checks";
  });

  await test("T05", "All internal links and image sources point to existing files", async () => {
    let n = 0;
    for (const p of PAGES) {
      await page.goto(`${BASE}/${p}.html?lang=en`);
      const refs = await page.$$eval("a[href], img[src], link[rel=stylesheet][href], script[src]", (els) =>
        els.map((e) => e.getAttribute("href") || e.getAttribute("src")));
      for (const r of refs) {
        if (/^(https?:|mailto:|#)/.test(r)) continue;
        const file = r.split(/[?#]/)[0].replace(/^\//, "");
        if (!file) continue;
        assert(fs.existsSync(path.join(SITE, file)), `${p}: missing ${file}`);
        n++;
      }
    }
    return `${n} references checked`;
  });

  await test("T06", "Every image has alt text and loads (life page: 12 posters)", async () => {
    let n = 0;
    for (const p of PAGES) {
      await page.goto(`${BASE}/${p}.html?lang=ru`);
      await page.waitForLoadState("networkidle");
      const imgs = await page.$$eval("img", (els) => els.map((e) => [e.getAttribute("src"), e.getAttribute("alt"), e.complete && e.naturalWidth > 0]));
      for (const [src, alt, ok] of imgs) { assert(alt && alt.trim(), `${p}: no alt on ${src}`); assert(ok, `${p}: not loaded ${src}`); n++; }
    }
    return `${n} images`;
  });

  await test("T07", "Empty contact form shows translated errors and focuses the first bad field", async () => {
    await page.goto(`${BASE}/contact.html?lang=kk`);
    await page.click("#contact-form button[type=submit]");
    const kk = await page.textContent("#name-error");
    assert(kk.includes("Атыңызды"), "kk error missing: " + kk);
    assert((await page.evaluate(() => document.activeElement.id)) === "name", "focus not on name");
    assert((await page.getAttribute("#email", "aria-invalid")) === "true", "aria-invalid missing");
    await page.click('.lang-switch button[data-lang="en"]');
    const en = await page.textContent("#name-error");
    assert(en.includes("Please enter your name"), "error not re-translated: " + en);
    return `kk: "${kk}" → en: "${en}"`;
  });

  await test("T08", "Invalid email is rejected; valid form builds a mailto link and shows status", async () => {
    await page.goto(`${BASE}/contact.html?lang=en`);
    await page.fill("#name", "Aruzhan");
    await page.fill("#email", "aruzhan@mail");
    await page.fill("#message", "Hello, nice website!");
    await page.click("#contact-form button[type=submit]");
    assert((await page.textContent("#email-error")).includes("valid email"), "bad email accepted");
    await page.fill("#email", "aruzhan@mail.kz");
    await page.click("#contact-form button[type=submit]");
    await page.waitForTimeout(300);
    const status = await page.textContent("#form-status");
    assert(status.includes("Opening your email app"), "status: " + status);
    return "status shown: " + status.slice(0, 40) + "…";
  });

  await test("T09", "Keyboard: first Tab focuses the skip link, which moves to <main>", async () => {
    await page.goto(`${BASE}/life.html?lang=en`);
    await page.keyboard.press("Tab");
    assert((await page.evaluate(() => document.activeElement.className)) === "skip-link", "skip link not first");
    await page.keyboard.press("Enter");
    assert(page.url().endsWith("#main"), "did not jump to main");
    return "ok";
  });

  await test("T10", "Mobile menu: button toggles aria-expanded, Escape closes it", async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE}/index.html?lang=ru`);
    assert(!(await page.isVisible(".site-nav a")), "menu visible before click");
    await page.click(".menu-toggle");
    assert((await page.getAttribute(".menu-toggle", "aria-expanded")) === "true", "not expanded");
    assert(await page.isVisible('.site-nav a[href^="contact.html"]'), "links hidden");
    await page.keyboard.press("Escape");
    assert((await page.getAttribute(".menu-toggle", "aria-expanded")) === "false", "Escape did not close");
    await page.setViewportSize({ width: 1280, height: 800 });
    return "ok";
  });

  await test("T11", "Graceful failure: a missing poster is replaced by the pixel icon", async () => {
    const p2 = await ctx.newPage();
    await p2.route("**/posters/vincenzo.jpg", (r) => r.fulfill({ status: 404, body: "" }));
    await p2.goto(`${BASE}/life.html?lang=en`);
    await p2.waitForTimeout(500);
    const fallback = await p2.$$eval(".fav-art.no-poster svg", (e) => e.length);
    await p2.close();
    assert(fallback === 1, "fallback count " + fallback);
    return "1 card fell back to icon";
  });

  await test("T12", "404 page keeps its styles when served at a nested URL", async () => {
    const p3 = await ctx.newPage();
    const html = fs.readFileSync(path.join(SITE, "404.html"), "utf8");
    await p3.route(`${BASE}/old/blog/post`, (r) => r.fulfill({ status: 404, contentType: "text/html; charset=utf-8", body: html }));
    await p3.goto(`${BASE}/old/blog/post`);
    const bg = await p3.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const sprites = await p3.evaluate(() => typeof window.Sprites);
    await p3.close();
    assert(bg === "rgb(247, 243, 234)" && sprites === "object", `bg=${bg} sprites=${sprites}`);
    return "css + js loaded";
  });

  await test("T13", "Without JavaScript: notice shown, mobile nav visible, form falls back to mailto", async () => {
    const nojs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
    await nojs.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
    const p4 = await nojs.newPage();
    await p4.goto(`${BASE}/contact.html`);
    const visible = await p4.isVisible('.site-nav a[href^="life.html"]');
    const notice = await p4.isVisible(".noscript");
    const action = await p4.getAttribute("#contact-form", "action");
    await nojs.close();
    assert(visible && notice && action.startsWith("mailto:"), `nav=${visible} notice=${notice} action=${action}`);
    return "ok";
  });

  await test("T14", "Each page has exactly one <h1>, UTF-8 charset and a viewport meta", async () => {
    for (const p of PAGES) {
      await page.goto(`${BASE}/${p}.html?lang=kk`);
      assert((await page.$$("h1")).length === 1, `${p}: h1 count`);
      assert(await page.$('meta[charset="utf-8"]'), `${p}: charset`);
      assert(await page.$('meta[name="viewport"]'), `${p}: viewport`);
    }
    return "6 pages";
  });

  await test("T15", "Kazakh letters (ә ғ қ ң ө ұ ү һ і) are present and rendered as text", async () => {
    await page.goto(`${BASE}/index.html?lang=kk`);
    const text = await page.evaluate(() => document.body.innerText);
    const letters = ["ә", "ғ", "қ", "ң", "ө", "ұ", "ү", "і"].filter((c) => text.toLowerCase().includes(c));
    assert(letters.length >= 6, "only " + letters.join(""));
    return "found: " + letters.join(" ");
  });

  await test("T16", "URL parameter ?lang= cannot inject markup (whitelist)", async () => {
    await page.goto(`${BASE}/index.html?lang=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E`);
    const lang = await page.getAttribute("html", "lang");
    const injected = await page.$$eval('img[src="x"]', (e) => e.length);
    assert(["kk", "ru", "en"].includes(lang) && injected === 0, `lang=${lang} injected=${injected}`);
    return "fell back to " + lang;
  });

  await browser.close();
  const fails = results.filter((r) => r[1] === "FAIL").length;
  for (const r of results) console.log(r.join(" | "));
  console.log(`\n${results.length - fails}/${results.length} passed`);
  process.exit(fails ? 1 : 0);
})();

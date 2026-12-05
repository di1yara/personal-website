// Verifies that kk, ru and en contain exactly the same keys and no empty values.
// Usage: node tools/check-i18n.js
const fs = require("fs");
const vm = require("vm");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(__dirname + "/../site/js/i18n.js", "utf8"), ctx);
const d = ctx.window.I18N;
const langs = Object.keys(d);
const all = new Set(langs.flatMap((l) => Object.keys(d[l])));
let problems = 0;
for (const key of all) {
  for (const l of langs) {
    if (!(key in d[l])) { console.log(`MISSING ${l}: ${key}`); problems++; }
    else if (!String(d[l][key]).trim()) { console.log(`EMPTY   ${l}: ${key}`); problems++; }
  }
}
// keys used in HTML must exist
const html = fs.readdirSync(__dirname + "/../site").filter((f) => f.endsWith(".html"));
for (const f of html) {
  const src = fs.readFileSync(__dirname + "/../site/" + f, "utf8");
  for (const m of src.matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)) {
    if (!all.has(m[1])) { console.log(`UNKNOWN key in ${f}: ${m[1]}`); problems++; }
  }
}
// keys used from JavaScript (not visible in HTML)
const jsKeys = ["poster.alt", "contact.ok", "contact.subject", "contact.err.name", "contact.err.email", "contact.err.message"];
for (const p of ["home", "education", "life", "projects", "contact", "404"]) jsKeys.push(`meta.${p}.title`, `meta.${p}.desc`);
for (const f of ctx.window.FAVOURITES) {
  jsKeys.push(f.type);
  for (const l of langs) if (!String(f[l] || "").trim()) { console.log(`FAVOURITE ${f.id} has no ${l} title`); problems++; }
}
for (const key of jsKeys) if (!all.has(key)) { console.log(`UNKNOWN key used in JS: ${key}`); problems++; }
console.log(problems ? `${problems} problem(s)` : `OK: ${all.size} keys x ${langs.length} languages`);
process.exit(problems ? 1 : 0);

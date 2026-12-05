// Converts a Markdown file to PDF: pandoc → standalone HTML → Chromium print.
// Usage: node tools/build-pdf.js docs/report.md out.pdf
const { execFileSync } = require("child_process");
const { chromium } = require("playwright");
const path = require("path");
const [src, out] = process.argv.slice(2);
const dir = path.dirname(path.resolve(src));
const html = path.join(dir, path.basename(src, ".md") + ".html");
execFileSync("pandoc", [src, "-s", "--css", "report.css", "--metadata", "lang=en", "-o", html]);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto("file://" + html);
  await p.pdf({ path: out, format: "A4", printBackground: true,
    displayHeaderFooter: true, headerTemplate: "<span></span>",
    footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#777">TSIS #01 · Dilyara Nokhat · <span class="pageNumber"></span>/<span class="totalPages"></span></div>',
    margin: { top: "16mm", bottom: "16mm", left: "14mm", right: "14mm" } });
  await b.close();
  console.log("written", out);
})();

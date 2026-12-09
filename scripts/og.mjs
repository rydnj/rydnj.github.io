// Draws the 1200x630 Open Graph images in public/og/ from HTML cards, using Microsoft Edge in
// headless mode (installed with Windows). Run with `npm run og` after changing a card's text.
// Set EDGE to the browser's path if it lives somewhere else; Chrome works too.
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const out = join(root, "public", "og");
const tmp = join(root, "scripts", ".og-tmp");
const edge = process.env.EDGE ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
if (!existsSync(edge)) throw new Error(`No browser at ${edge}; set EDGE to Edge or Chrome.`);

const file = (p) => pathToFileURL(join(root, p)).href;
const font = (family, pkg, name, weight) =>
  `@font-face{font-family:"${family}";font-weight:${weight};src:url("${file(`node_modules/@fontsource/${pkg}/files/${name}`)}") format("woff2")}`;

const css = `
${font("Cinzel", "cinzel", "cinzel-latin-600-normal.woff2", 600)}
${font("IBM Plex Sans", "ibm-plex-sans", "ibm-plex-sans-latin-400-normal.woff2", 400)}
${font("IBM Plex Sans", "ibm-plex-sans", "ibm-plex-sans-latin-500-normal.woff2", 500)}
${font("IBM Plex Sans", "ibm-plex-sans", "ibm-plex-sans-latin-600-normal.woff2", 600)}
${font("JetBrains Mono", "jetbrains-mono", "jetbrains-mono-latin-500-normal.woff2", 500)}
:root{--ground:oklch(.962 .01 85);--dial:oklch(.99 .005 85);--line:oklch(.875 .012 80);--ink:oklch(.2 .012 60);--ink2:oklch(.4 .014 65);
--case:oklch(.24 .012 60);--case-ink:oklch(.955 .01 85);--case-ink2:oklch(.78 .014 80);--case-gold:oklch(.8 .11 88);
--gold-line:oklch(.45 .09 82);--gold-leaf:oklch(.84 .11 90);--rubric:oklch(.46 .15 340);--pattern:oklch(.938 .014 85)}
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{position:relative;isolation:isolate;background:var(--ground);color:var(--ink);font-family:"IBM Plex Sans",sans-serif;display:flex;flex-direction:column}
body::before,.case::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--pattern);-webkit-mask:url("${file("public/damask.svg")}") 0 0/60px 80px repeat;mask:url("${file("public/damask.svg")}") 0 0/60px 80px repeat}
.case{position:relative;isolation:isolate;background:var(--case);color:var(--case-ink);display:flex;justify-content:space-between;align-items:center;padding:0 64px;height:92px;flex:none}
.case::before{background:color-mix(in oklab,var(--case-gold) 15%,var(--case))}
.name{font:600 30px/1 Cinzel,serif;letter-spacing:.08em;text-transform:uppercase}
.site{font-size:22px;color:var(--case-ink2)}
.body{padding:48px 64px 0;flex:1;display:flex;flex-direction:column}
h1{font-size:52px;line-height:1.1;font-weight:500;letter-spacing:-.01em}
.lede{font-size:28px;color:var(--ink2);margin-top:14px}
.record{font:600 76px/1 Cinzel,serif;letter-spacing:.06em;text-transform:uppercase}
.record::before{content:"";display:block;width:56px;height:3px;background:var(--rubric);margin-bottom:20px}
.seam{width:480px;height:4px;border-top:1.5px solid var(--gold-line);background:var(--gold-leaf);margin:18px 0 16px}
.sub{font-size:32px;font-weight:500}
.cells{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:auto;margin-bottom:52px}
.cell{background:var(--dial);border:1px solid var(--line);padding:0 22px 20px}
.cell .gilt{height:4px;border-top:1.5px solid var(--gold-line);background:var(--gold-leaf);margin:0 -22px 18px}
.fig{font:500 50px/1 "JetBrains Mono",monospace;letter-spacing:-.02em;margin-bottom:10px;white-space:nowrap}
.cap{font-size:21px;line-height:1.3;color:var(--ink2)}
`;

const cells = (items, gilt) =>
  `<div class="cells">${items.map(([f, c]) => `<div class="cell">${gilt ? '<div class="gilt"></div>' : '<div style="height:22px"></div>'}<div class="fig">${f}</div><div class="cap">${c}</div></div>`).join("")}</div>`;

const page = (inner) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="case"><span class="name">Ryan Denny</span><span class="site">rydnj.github.io</span></div><div class="body">${inner}</div></body></html>`;

const caseCard = (title, sub, items) =>
  page(`<div class="record">${title}</div><div class="seam"></div><div class="sub">${sub}</div>${cells(items, false)}`);

const cards = {
  home: page(
    `<h1>AI Engineer · ML Engineer · Data Scientist</h1><p class="lede">Machine learning and LLM systems for insurance data</p>` +
      cells([["93%", "of large claims in the top 5%, reserve models at Jeex"], ["86%", "correct on ClaimLens's 150-question benchmark"], ["Springer", "paper on Indian Sign Language recognition"]], true),
  ),
  claimlens: caseCard("ClaimLens", "A governed AI analyst for insurance claims", [
    ["86%", "correct on a 150-question benchmark"],
    ["$0.0003", "per question"],
    ["0 of 72", "red-team runs got through"],
  ]),
  compliancescope: caseCard("ComplianceScope", "An LLM compliance analyst for SEC filings", [
    ["<2 min", "to screen a filing, against 4–6 analyst hours"],
    ["<3 s", "per answer, with citations"],
    ["7", "compliance risk categories"],
  ]),
};

mkdirSync(out, { recursive: true });
mkdirSync(tmp, { recursive: true });
try {
  for (const [slug, html] of Object.entries(cards)) {
    const src = join(tmp, `${slug}.html`);
    writeFileSync(src, html);
    execFileSync(edge, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--allow-file-access-from-files",
      "--virtual-time-budget=3000",
      `--user-data-dir=${join(tmp, "profile")}`,
      "--window-size=1200,630",
      `--screenshot=${join(out, `${slug}.png`)}`,
      pathToFileURL(src).href,
    ], { stdio: "ignore" });
    console.log(`public/og/${slug}.png`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

/** Renders client/public/og-image.png (1200x630) from the brand tokens and logo. */
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";

const b64 = (file: string) => readFileSync(file).toString("base64");
const font = (pkg: string, file: string) => `url(data:font/woff2;base64,${b64(`node_modules/@fontsource/${pkg}/files/${file}.woff2`)})`;

const html = `<style>
@font-face{font-family:S;src:${font("instrument-serif", "instrument-serif-latin-400-normal")}}
@font-face{font-family:S;font-style:italic;src:${font("instrument-serif", "instrument-serif-latin-400-italic")}}
@font-face{font-family:M;src:${font("ibm-plex-mono", "ibm-plex-mono-latin-500-normal")}}
body{margin:0;width:1200px;height:630px;background:#F6F5F0;color:#181E27;padding:72px;box-sizing:border-box;border-bottom:14px solid #0F2A4A;font-family:M}
header{display:flex;align-items:center;gap:22px;font-size:24px;letter-spacing:.08em}
h1{font:400 92px/1.02 S;margin:62px 0 44px}
em{color:#0F2A4A}b{font-weight:500;color:#C94A29}
p{font-size:23px;color:#1A6B5C;margin:0}
</style>
<header><img width="72" src="data:image/svg+xml;base64,${b64("client/public/logo.svg")}">YOGARAJ RAMAKRISHNAN</header>
<h1>Reliable <em>AI systems</em>,<br>resilient architecture,<br>autonomous <b style="font-family:S;font-weight:400">quality.</b></h1>
<p>Software &amp; AI Systems Engineer · Open to Worldwide Relocation</p>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "client/public/og-image.png" });
for (const [file, size] of [["apple-touch-icon", 180], ["icon-192", 192], ["icon-512", 512]] as const) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0;background:#0F2A4A}</style><img width="${size}" height="${size}" src="data:image/svg+xml;base64,${b64("client/public/logo.svg")}">`);
  await page.screenshot({ path: `client/public/${file}.png` });
}
await browser.close();

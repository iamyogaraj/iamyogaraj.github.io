/** Builds the site and prints its dossier view to client/public/<RESUME_FILE>. */
import { chromium } from "@playwright/test";
import { build, preview } from "vite";
import { RESUME_FILE } from "../client/src/data/content";

await build();
const server = await preview({ preview: { port: 3199 } });
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(server.resolvedUrls!.local[0]);
await page.emulateMedia({ media: "print" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: `client/public/${RESUME_FILE}`, preferCSSPageSize: true, printBackground: true });
await browser.close();
await server.close();

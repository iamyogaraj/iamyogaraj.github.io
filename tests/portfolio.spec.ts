import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  return errors;
}

// An ordinary day, so a festival card never covers controls when CI runs on a holiday.
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-06-16T12:00:00"));
});

const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test("no console errors across load, tabs, filters and console runs", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");
  for (const tab of await page.getByRole("tab").all()) {
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
  }
  for (const name of ["AI & ML", "Systems & OS", "Data Quality", "All"]) {
    await page.getByRole("button", { name, exact: true }).click();
  }
  for (const run of await page.locator("#console button[aria-pressed]").all()) await run.click();
  await page.getByRole("button", { name: "Re-run" }).click();
  await expect(page.getByRole("log")).toContainText("[DELIVERED]");
  expect(errors).toEqual([]);
});

const SIZES = [
  [320, 568], [360, 800], [390, 844], [430, 932], [844, 390], [768, 1024], [820, 1180],
  [1024, 768], [1280, 800], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440],
];

for (const [width, height] of SIZES) {
  test(`no horizontal overflow at ${width}x${height}`, async ({ page, isMobile }) => {
    // No phone or tablet is this wide, and 3x pixel density at this size stalls software rendering on CI.
    test.skip(isMobile && width > 1366);
    await page.setViewportSize({ width, height });
    await page.goto("/");
    // Each case study and scenario has different text lengths.
    for (const tab of await page.getByRole("tab").all()) {
      await tab.click();
      expect(await overflow(page)).toBeLessThanOrEqual(0);
    }
    for (const run of await page.locator("#console button[aria-pressed]").all()) {
      await run.click();
      expect(await overflow(page)).toBeLessThanOrEqual(0);
    }
    // body clips overflow, so also check that no visible element sticks out.
    const wide = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("main *, footer *, header *")]
        .filter((el) => el.getClientRects().length && el.getBoundingClientRect().right > window.innerWidth + 1 && !el.closest(".portrait-frame, .reveal-up:not(.is-visible)"))
        .map((el) => `${el.tagName}.${el.className}`),
    );
    expect(wide).toEqual([]);
  });
}

test("exactly four photos load, each with alt text", async ({ page }) => {
  await page.goto("/");
  const photos = page.locator('img[src*="assets/"]');
  await expect(photos).toHaveCount(4);
  for (const img of await photos.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    expect((await img.getAttribute("alt"))!.length).toBeGreaterThan(20);
  }
});

test("keyboard opens mobile nav and Escape closes it, restoring focus", async ({ page, browserName }) => {
  // Safari only tabs to links when a system preference is enabled.
  test.skip(browserName === "webkit");
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Toggle navigation" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(page.locator("#mobile-menu a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toHaveCount(0);
  await expect(toggle).toBeFocused();
});

test("case study tabs support arrow keys", async ({ page }) => {
  await page.goto("/");
  const tabs = page.getByRole("tab");
  await tabs.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
});

test("print view shows the résumé and hides the site", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("dossier")).toBeHidden();
  await page.emulateMedia({ media: "print" });
  await expect(page.getByTestId("dossier")).toBeVisible();
  await expect(page.locator("#top")).toBeHidden();
  await expect(page.locator("header")).toBeHidden();
});

test("no accessibility violations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
});

test("contact form submits", async ({ page }) => {
  await page.goto("/");
  const form = page.getByRole("form", { name: "Contact form" });
  await form.getByLabel("Name").fill("Test Recruiter");
  await form.getByLabel("Work email").fill("recruiter@example.com");
  await form.getByLabel("Role or message").fill("We have an opening to discuss.");
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(form.getByRole("status")).toContainText("Message received");
});

test("touch devices get no reticle", async ({ browser, baseURL, browserName }) => {
  test.skip(browserName === "firefox", "Firefox has no mobile emulation");
  const context = await browser.newContext({ baseURL, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator(".snap-reticle")).toBeHidden();
  await context.close();
});

test("API: health and profile return 200", async ({ request }) => {
  for (const url of ["/api/health", "/api/profile"]) expect((await request.get(url)).status()).toBe(200);
  expect((await request.get("/api/nope")).status()).toBe(404);
});

test("API: contact validates input", async ({ request }) => {
  const valid = { name: "Ada", email: "ada@example.com", message: "A message that is long enough." };
  const post = (data: unknown) => request.post("/api/contact", { data: data as object });
  expect((await post(valid)).status()).toBe(202);
  expect((await post({ ...valid, email: "nope" })).status()).toBe(400);
  expect((await post({ ...valid, message: "short" })).status()).toBe(400);
  expect((await post({ ...valid, name: { $gt: "" } })).status()).toBe(400);
  expect((await post({ ...valid, message: "x".repeat(20_000) })).status()).toBe(413);
  const malformed = await request.post("/api/contact", { headers: { "Content-Type": "application/json" }, data: Buffer.from("{bad") });
  expect(malformed.status()).toBe(400);
});

test("every nav link reaches its section, not hidden under the header", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Toggle navigation" });
  const compact = await toggle.isVisible();
  const nav = page.getByRole("navigation", { name: compact ? "Mobile" : "Primary" });
  if (compact) await toggle.click();
  const hrefs = await nav.locator('a[href^="#"]').evaluateAll((links) => links.map((a) => a.getAttribute("href")!));
  for (const href of hrefs) {
    if (compact && !(await nav.isVisible())) await toggle.click();
    await nav.locator(`a[href="${href}"]`).click();
    await expect.poll(() => page.locator(href).evaluate((el) => Math.round(el.getBoundingClientRect().top))).toBeLessThanOrEqual(65);
    await expect(page.locator(href)).toBeInViewport();
  }
});

test("résumé PDF downloads", async ({ request }) => {
  const res = await request.get("/Yogaraj_Ramakrishnan_Resume.pdf");
  expect(res.status()).toBe(200);
  expect((await res.body()).subarray(0, 4).toString()).toBe("%PDF");
});

test("release files: privacy, SEO, icons and a real 404", async ({ page, request }) => {
  for (const url of ["/robots.txt", "/sitemap.xml", "/og-image.png", "/apple-touch-icon.png", "/site.webmanifest"]) {
    expect((await request.get(url)).status(), url).toBe(200);
  }
  expect((await request.get("/no-such-page")).status()).toBe(404);
  expect((await request.get("/")).headers()["content-security-policy"]).toContain("default-src 'self'");
  await page.goto("/");
  await page.getByRole("link", { name: "Privacy & Copyright" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy & Copyright");
  expect(await overflow(page)).toBeLessThanOrEqual(0);
});

import { expect, test } from "@playwright/test";
import { festivalOn } from "../client/src/lib/festivals";

// Published calendar dates, used to check the computed ones.
const KNOWN: [string, string][] = [
  ["2025-03-14", "holi"], ["2027-03-22", "holi"],
  ["2025-10-20", "diwali"], ["2026-11-08", "diwali"], ["2027-10-29", "diwali"],
  ["2025-01-14", "pongal"], ["2027-01-15", "pongal"],
  ["2027-03-28", "easter"], ["2026-04-05", "easter"],
  ["2025-03-30", "eid-al-fitr"], ["2025-06-06", "eid-al-adha"],
  ["2027-02-06", "lunar-new-year"], ["2027-11-25", "thanksgiving"],
  ["2027-01-01", "new-year"], ["2040-12-25", "christmas"], ["2099-10-31", "halloween"],
];

const local = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

test("computed festival dates match published calendars", ({ browserName }) => {
  test.skip(browserName !== "chromium", "pure logic, run once");
  expect(KNOWN.map(([date]) => [date, festivalOn(local(date))?.id])).toEqual(KNOWN);
  expect(festivalOn(local("2027-06-16"))).toBeNull();
});

test("moon festivals resolve for every year to 2100", ({ browserName }) => {
  test.skip(browserName !== "chromium", "pure logic, run once");
  for (let year = 2026; year <= 2100; year++) {
    const seen = new Set<string>();
    for (let i = 0; i < 366; i++) festivalOn(new Date(year, 0, 1 + i))?.id.split("+").forEach((id) => seen.add(id));
    for (const id of ["diwali", "holi", "dussehra", "pongal", "easter"]) expect(seen, `${id} ${year}`).toContain(id);
  }
});

test("greeting appears, fits the screen and closes", async ({ page }) => {
  await page.goto("/?date=2027-10-29");
  const card = page.getByRole("complementary", { name: "Festival greeting" });
  await expect(card).toContainText("Happy Diwali");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  await page.getByRole("button", { name: "Close greeting" }).click();
  await expect(card).toHaveCount(0);
});

test("no greeting on an ordinary day", async ({ page }) => {
  await page.goto("/?date=2027-06-16");
  await expect(page.locator("h1").first()).toBeVisible();
  await expect(page.getByRole("complementary", { name: "Festival greeting" })).toHaveCount(0);
});

import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    { name: "firefox", use: devices["Desktop Firefox"] },
    { name: "safari", use: devices["Desktop Safari"] },
    { name: "iphone", use: devices["iPhone 14"] },
    { name: "ipad", use: devices["iPad (gen 7)"] },
    { name: "android", use: devices["Pixel 7"] },
  ],
  webServer: {
    command: "npm run build && npm start",
    url: `http://localhost:${PORT}/api/health`,
    reuseExistingServer: false,
    env: { PORT: String(PORT), CONTACT_LOG: "test-results/contact.jsonl", CONTACT_RATE_LIMIT: "50", CONTACT_WEBHOOK_URL: "" },
  },
});

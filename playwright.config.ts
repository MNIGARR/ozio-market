import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:3060";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  reporter: "list",
  use: {
    baseURL, trace: "retain-on-failure", screenshot: "only-on-failure",
    launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3060",
    url: baseURL, reuseExistingServer: !process.env.CI, timeout: 60000,
  },
});

import { defineConfig, devices } from "@playwright/test";

// BASE_URL set (e.g. https://alvarofernandes.com): test that site.
// Not set: serve the static build in ./out and test it locally.
const baseURL = process.env.BASE_URL ?? "http://localhost:4173";

export default defineConfig({
  testDir: "e2e",
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npx serve out -l 4173 --no-clipboard",
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
});

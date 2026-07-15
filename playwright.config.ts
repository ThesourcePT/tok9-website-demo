import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  timeout: 60_000,
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "retain-on-failure"
  },
  webServer: {
    command: "node scripts/serve-static.mjs 3100 out",
    url: "http://127.0.0.1:3100/en/",
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_MARKETPLACE_URL: "https://example.com/marketplace",
      NEXT_PUBLIC_MARKETPLACE_ENABLED: "false",
      NEXT_PUBLIC_STATS_ENABLED: "false",
      NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-TEST123",
    }
  }
});

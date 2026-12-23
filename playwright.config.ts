import { defineConfig } from "@playwright/test";

const PORT = 6010;
const OUT = "node_modules/.cache/e2e";

export default defineConfig({
  testDir: "e2e",
  outputDir: "node_modules/.cache/e2e-results",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    viewport: { width: 1280, height: 1000 },
    locale: "en-US",
    timezoneId: "Pacific/Auckland",
    // The fake cameras stream within the page. Without a network, that needs both of these.
    permissions: ["camera"],
    launchOptions: { args: ["--allow-loopback-in-peer-connection"] },
  },
  webServer: {
    command: `storybook build --quiet -o ${OUT} && vite preview --outDir ${OUT} --port ${PORT} --strictPort`,
    port: PORT,
    timeout: 120_000,
  },
});

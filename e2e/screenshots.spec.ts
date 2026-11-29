import { test } from "@playwright/test";
import { grayPng, sceneA, sceneB } from "./png";

// Regenerates docs/*.png. Opt-in: `SCREENSHOTS=1 npm run e2e -- screenshots --project=desktop`
test.skip(!process.env.SCREENSHOTS, "set SCREENSHOTS=1 to regenerate README screenshots");

const png = (name: string, w: number, f: (u: number, v: number) => number) => ({
  name,
  mimeType: "image/png",
  buffer: grayPng(w, w, f),
});

test("capture results and mobile views", async ({ page }, info) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page
    .locator("#pick-files")
    .setInputFiles([
      png("beach-original.png", 256, sceneA),
      png("beach-resized.png", 96, sceneA),
      png("beach-export.png", 160, sceneA),
      png("pattern.png", 200, sceneB),
      png("pattern-copy.png", 120, sceneB),
    ]);
  await page.locator(".group").nth(1).waitFor();
  await page.screenshot({ path: `docs/screenshot-${info.project.name}.png`, fullPage: true });
});

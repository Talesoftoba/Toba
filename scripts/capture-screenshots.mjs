// Captures real screenshots of your live projects into public/images/projects/.
//
//   npm i -D playwright
//   npx playwright install chromium
//   node scripts/capture-screenshots.mjs
//
// Commit the generated PNGs — the site uses them automatically.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const targets = [
  { slug: "marketstore", url: "https://nextjs-storeweb.vercel.app/" },
  { slug: "spendly", url: "https://spendly-steel.vercel.app/" },
  { slug: "primx", url: "https://primx-market.vercel.app/" },
];

await mkdir("public/images/projects", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });

for (const t of targets) {
  try {
    await page.goto(t.url, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `public/images/projects/${t.slug}.png` });
    console.log("captured", t.slug);
  } catch (err) {
    console.error("failed", t.slug, err instanceof Error ? err.message : err);
  }
}
await browser.close();

// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * Extended QA matrix for the full audit requested: horizontal-overflow and
 * broken-image checks across every route and a canonical viewport list
 * spanning mobile -> tablet -> desktop -> ultra-wide -> 4K.
 */

const ROUTES = [
  '/index.html',
  '/razorpay/product-manager/recon.html',
  '/internshala/product-manager/monetisation.html',
  '/internshala/product-manager/ats.html',
  '/servicenow/product-manager/id-management.html',
  '/frontbench/product-manager/shutdown.html',
  '/servicenow/prototype/merge-id.html',
];

// Canonical, deduped viewport widths spanning every device class requested.
const WIDTHS = [
  320, 360, 375, 390, 414, 430, // small mobile
  600, 768, 800, 834, 1024, 1100, // tablet / small laptop
  1280, 1366, 1440, 1536, 1600, 1728, // desktop
  1920, 2560, 2880, 3440, 3840, // large desktop / ultra-wide / 4K
];

for (const route of ROUTES) {
  test(`overflow + broken images across full width matrix: ${route}`, async ({ page }) => {
    const consoleErrors = [];
    page.on('pageerror', (e) => consoleErrors.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });

    await page.goto(route, { waitUntil: 'networkidle' });

    const overflowOffenders = [];
    for (const w of WIDTHS) {
      await page.setViewportSize({ width: w, height: 1000 });
      await page.waitForTimeout(120);
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      if (sw > w + 1) overflowOffenders.push(`${w}px (scrollWidth ${sw})`);
    }
    expect(overflowOffenders, `horizontal overflow on ${route}`).toEqual([]);

    // broken images: naturalWidth 0 on a loaded <img> means the asset failed
    await page.setViewportSize({ width: 1440, height: 900 });
    const broken = await page.evaluate(() =>
      Array.from(document.images)
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.src)
    );
    expect(broken, `broken images on ${route}`).toEqual([]);

    expect(consoleErrors, `console errors while resizing on ${route}`).toEqual([]);
  });
}

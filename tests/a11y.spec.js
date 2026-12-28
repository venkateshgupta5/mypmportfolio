// @ts-check
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const ROUTES = [
  '/index.html',
  '/razorpay/product-manager/recon.html',
  '/internshala/product-manager/monetisation.html',
  '/internshala/product-manager/ats.html',
  '/servicenow/product-manager/id-management.html',
  '/frontbench/product-manager/shutdown.html',
  '/servicenow/prototype/merge-id.html',
];

for (const route of ROUTES) {
  test(`axe a11y scan: ${route}`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'networkidle' });
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    if (serious.length) {
      console.log(`AXE_VIOLATIONS_${route}:` + JSON.stringify(serious.map(v => ({
        id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length,
        targets: v.nodes.slice(0,3).map(n => n.target),
      }))));
    }
    expect(serious, `serious/critical a11y violations on ${route}`).toEqual([]);
  });
}

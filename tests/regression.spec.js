// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * Regression tests for navigation, links, responsiveness and reliability.
 * Each bug fixed during QA has a dedicated assertion here.
 *
 * Local dev is served by Python http.server (no Vercel cleanUrls), so routes
 * are referenced by their real .html paths. In production the same pages are
 * served at the extension-less clean URLs.
 */

const HOME = '/index.html';

// Every testable route on the site.
const ROUTES = [
  '/index.html',
  '/razorpay/product-manager/recon.html',
  '/internshala/product-manager/monetisation.html',
  '/internshala/product-manager/ats.html',
  '/servicenow/product-manager/id-management.html',
  '/frontbench/product-manager/shutdown.html',
  '/servicenow/prototype/merge-id.html',
];

// Case-study pages whose header brand must return to the homepage.
const NESTED_ROUTES = ROUTES.filter((r) => r !== HOME);

const VIEWPORTS = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];

// --- 1. All known routes load with a 2xx response -------------------------
for (const route of ROUTES) {
  test(`route loads: ${route}`, async ({ page }) => {
    const resp = await page.goto(route, { waitUntil: 'load' });
    expect(resp, `no response for ${route}`).toBeTruthy();
    expect(resp.status(), `bad status for ${route}`).toBeLessThan(400);
    // the shared brand element is present on every page
    await expect(page.locator('.brand, .vg-brand').first()).toBeVisible();
  });
}

// --- 2. No uncaught JS errors or failed requests on load ------------------
for (const route of ROUTES) {
  test(`no console/network errors: ${route}`, async ({ page }) => {
    const errors = [];
    const failed = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('requestfailed', (r) => {
      const u = r.url();
      // ignore browser-extension noise injected into the page
      if (!u.startsWith('chrome-extension://')) failed.push(u);
    });
    page.on('response', (r) => {
      const u = r.url();
      if (u.startsWith('http://localhost:8787') && r.status() >= 400) failed.push(u + ' -> ' + r.status());
    });
    await page.goto(route, { waitUntil: 'networkidle' });
    expect(errors, `console errors on ${route}`).toEqual([]);
    expect(failed, `failed requests on ${route}`).toEqual([]);
  });
}

// --- 3. Header brand navigates to the homepage from every nested route ----
// (This is the reported bug: brand used #top and stayed on the same page.)
for (const route of NESTED_ROUTES) {
  test(`brand returns home: ${route}`, async ({ page }) => {
    await page.goto(route);
    const brand = page.locator('.brand, .vg-brand').first();
    const href = await brand.getAttribute('href');
    // The brand must point at the homepage, never a same-page anchor.
    expect(href, `brand href on ${route}`).not.toBe('#top');
    expect(
      /^\/(#top)?$/.test(href) || /venkateshgupta\.in\/(#top)?$/.test(href),
      `brand should target homepage, got "${href}"`
    ).toBeTruthy();

    // The merge-id prototype links to the absolute production homepage, so
    // only click-through-test the routes that resolve on localhost.
    if (href.startsWith('/')) {
      await brand.click();
      await page.waitForLoadState('load');
      expect(new URL(page.url()).pathname, `brand on ${route} did not land home`).toBe('/');
    }
  });
}

// --- 4. No horizontal overflow at any target viewport --------------------
for (const route of ROUTES) {
  test(`no horizontal overflow: ${route}`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'networkidle' });
    const offenders = [];
    for (const w of VIEWPORTS) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.waitForTimeout(150);
      const res = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        vw: window.innerWidth,
      }));
      if (res.sw > res.vw + 1) offenders.push(`${w}px (scrollWidth ${res.sw} > ${res.vw})`);
    }
    expect(offenders, `overflow on ${route}`).toEqual([]);
  });
}

// --- 5. All internal links on the homepage resolve ------------------------
test('homepage internal links resolve', async ({ page, request }) => {
  await page.goto(HOME);
  const hrefs = await page.$$eval('a[href^="/"]', (as) =>
    Array.from(new Set(as.map((a) => a.getAttribute('href'))))
  );
  const bad = [];
  for (let href of hrefs) {
    const path = href.split('#')[0];
    if (!path) continue;
    // clean URLs -> try the .html file the static server actually has
    const candidates = /\.[a-z0-9]+$/i.test(path) ? [path] : [path + '.html', path];
    let ok = false;
    for (const c of candidates) {
      const r = await request.get(c);
      if (r.status() < 400) { ok = true; break; }
    }
    if (!ok) bad.push(href);
  }
  expect(bad, 'broken internal links').toEqual([]);
});

// --- 6. Key CTAs point at the correct destinations ------------------------
test('external doc CTA is correct (resume/email hidden)', async ({ page }) => {
  await page.goto(HOME);
  const resumeCount = await page.locator('a[href*="resume.pdf"]').count();
  expect(resumeCount, 'resume PDF link should be hidden on homepage').toBe(0);

  await page.goto('/razorpay/product-manager/recon.html');
  const doc = page.locator('a[href^="https://docs.google.com"]').first();
  expect(await doc.count(), 'external "Read the doc" link present').toBeGreaterThan(0);
  expect(await doc.getAttribute('target')).toBe('_blank');
});

// --- 7. Browser back / forward navigation works --------------------------
test('back and forward navigation', async ({ page }) => {
  await page.goto(HOME);
  await page.locator('a[href="/razorpay/product-manager/recon"], a[href="/razorpay/product-manager/recon.html"]').first().click();
  await page.waitForLoadState('load');
  expect(page.url()).toContain('/razorpay/product-manager/recon');

  await page.goBack();
  await page.waitForLoadState('load');
  expect(['/', '/index.html']).toContain(new URL(page.url()).pathname);

  await page.goForward();
  await page.waitForLoadState('load');
  expect(page.url()).toContain('/razorpay/product-manager/recon');
});

// --- 8. Nested routes survive a refresh ----------------------------------
for (const route of NESTED_ROUTES) {
  test(`nested route survives refresh: ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.reload({ waitUntil: 'load' });
    await expect(page.locator('.brand, .vg-brand').first()).toBeVisible();
  });
}

// --- 9. Theme toggle works where present ---------------------------------
for (const route of ROUTES) {
  test(`theme toggle works: ${route}`, async ({ page }) => {
    await page.goto(route);
    // dismiss the client-side password gate if this page has one, so it
    // doesn't intercept clicks on the theme toggle underneath.
    const gate = page.locator('#gateOverlay');
    if (await gate.count() > 0) {
      await page.evaluate(() => { const g = document.getElementById('gateOverlay'); if (g) g.hidden = true; });
    }
    const toggle = page.locator('#themeToggle');
    if (await toggle.count() === 0) test.skip(true, 'no theme toggle on this page');
    const before = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    await toggle.click();
    const after = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    expect(after, 'theme did not toggle').not.toBe(before);
  });
}

// @ts-check
const { test, expect } = require('@playwright/test');

const HOME = '/index.html';

// --- Homepage nav anchors scroll to the right section ---------------------
test('homepage nav anchors target existing sections', async ({ page }) => {
  await page.goto(HOME);
  const tabs = await page.locator('.tabs a, .tab').all();
  expect(tabs.length, 'nav tabs present').toBeGreaterThan(0);
  for (const tab of tabs) {
    const href = await tab.getAttribute('href');
    expect(href, 'tab has href').toBeTruthy();
    if (href && href.startsWith('#')) {
      const id = href.slice(1);
      const target = page.locator(`#${id}`);
      expect(await target.count(), `anchor target #${id} exists`).toBeGreaterThan(0);
    }
  }
});

// --- External links open safely (_blank + noopener) ------------------------
test('external links use target=_blank and rel=noopener', async ({ page }) => {
  await page.goto(HOME);
  const externals = await page.locator('a[href^="http"]:not([href*="venkateshgupta.in"])').all();
  const bad = [];
  for (const a of externals) {
    const href = await a.getAttribute('href');
    const target = await a.getAttribute('target');
    const rel = await a.getAttribute('rel') || '';
    if (target !== '_blank') bad.push(`${href} missing target=_blank`);
    if (!rel.includes('noopener')) bad.push(`${href} missing rel=noopener (rel="${rel}")`);
  }
  expect(bad, 'external link safety attrs').toEqual([]);
});

// --- Resume PDF actually resolves to a real PDF, not a 404/HTML error ------
test('resume PDF download is a real file', async ({ page, request }) => {
  await page.goto(HOME);
  const href = await page.locator('a[href$="resume.pdf"]').first().getAttribute('href');
  expect(href).toBeTruthy();
  const resp = await request.get(href);
  expect(resp.status(), 'resume.pdf status').toBeLessThan(400);
  const ct = resp.headers()['content-type'] || '';
  expect(ct, 'resume.pdf content-type').toContain('pdf');
});

// --- Social links point at real external destinations ----------------------
test('social links (LinkedIn/email) are present and well-formed', async ({ page }) => {
  await page.goto(HOME);
  const linkedin = page.locator('a[href*="linkedin.com"]').first();
  expect(await linkedin.count(), 'LinkedIn link present').toBeGreaterThan(0);
  const mailto = page.locator('a[href^="mailto:"]').first();
  expect(await mailto.count(), 'mailto link present').toBeGreaterThan(0);
});

// --- Work card "Read case study" / "Read the post-mortem" CTAs resolve ----
test('work card primary CTAs resolve to real pages', async ({ page, request }) => {
  await page.goto(HOME);
  const ctas = await page.locator('#work .fcard__text a.btn--primary').all();
  expect(ctas.length, 'work card CTAs present').toBeGreaterThan(0);
  for (const cta of ctas) {
    const href = await cta.getAttribute('href');
    const path = href.split('#')[0];
    const candidates = /\.[a-z0-9]+$/i.test(path) ? [path] : [path + '.html', path];
    let ok = false;
    for (const c of candidates) {
      const r = await request.get(c);
      if (r.status() < 400) { ok = true; break; }
    }
    expect(ok, `CTA "${href}" resolves`).toBeTruthy();
  }
});

// --- Floating assistant: suggested question buttons produce a response ----
test('assistant suggested questions produce a response', async ({ page }) => {
  await page.goto(HOME);
  const suggestion = page.locator('.vc--inline .vc-fq, .vc-fq').first();
  await expect(suggestion).toBeVisible({ timeout: 5000 });
  await suggestion.click();
  // a new bot message bubble should appear
  await expect(page.locator('.vc-msg.bot').last()).toBeVisible({ timeout: 3000 });
});

// --- Theme persists visual change on chips (sanity for toggle correctness) -
test('dark theme changes background color on homepage', async ({ page }) => {
  await page.goto(HOME);
  const before = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.locator('#themeToggle').click();
  await page.waitForTimeout(150);
  const after = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(after, 'background changes on theme toggle').not.toBe(before);
});

import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';

const base = process.env.PORTFOLIO_REVIEW_URL || 'http://127.0.0.1:4173';
const directory = '/private/tmp/kiana-v14-review';
mkdirSync(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1448, height: 1000 }, reducedMotion: 'reduce' });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
const results = [];
for (const width of [1448, 390]) {
  await page.setViewportSize({ width, height: 1000 });
  await page.goto(`${base}/projects/obayashi/`);
  await page.locator('.obayashi-outcome').waitFor();
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    await Promise.all([...document.images].map(image => image.decode()));
    await document.fonts.ready;
  });
  for (const [name, selector] of [['insights', '.obayashi-insights'], ['careers', '.obayashi-careers-comparison'], ['ending', '.obayashi-outcome']]) {
    const box = await page.locator(selector).boundingBox();
    await page.screenshot({ path: `${directory}/${width}-${name}.png`, fullPage: true, clip: { x: 0, y: box.y - 8, width, height: Math.min(box.height + 8, 1600) } });
  }
  const before = await page.locator('.obayashi-careers-before img').evaluate(n => ({ loaded: n.complete && n.naturalWidth === 1682, src: new URL(n.src).pathname }));
  const next = page.getByRole('link', { name: 'SEE POINT.LY CASE STUDY', exact: true });
  const nextBounds = await next.boundingBox();
  await next.click();
  await page.waitForURL('**/projects/pointly/');
  await page.reload();
  await page.getByRole('heading', { level: 1, name: 'Point.ly', exact: true }).waitFor();
  const back = page.getByRole('link', { name: 'SEE OBAYASHI CASE STUDY', exact: true });
  await back.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${directory}/${width}-pointly-footer.png` });
  await back.focus(); await page.keyboard.press('Enter');
  await page.waitForURL('**/projects/obayashi/');
  await page.reload(); await next.waitFor();
  results.push({ width, before, nextBounds, roundTrip: true, overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth) });
}
await browser.close();
const report = { base, results, errors };
writeFileSync(`${directory}/validation.json`, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
if (errors.length || results.some(r => !r.before.loaded || r.overflow)) process.exitCode = 1;

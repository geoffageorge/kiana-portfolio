import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { projectRoutes } from '../src/data/projectRoutes.js';

const source = '../Assets/figma files/obayashi-v13-2026-12-08/';
const snapshot = JSON.parse(await readFile(new URL(`${source}design-inspection.json`, import.meta.url), 'utf8'));
const revision = JSON.parse(await readFile(new URL('../Assets/figma files/obayashi-v14-2026-12-09/design-inspection.json', import.meta.url), 'utf8'));
const imageNodes = [...snapshot.nodes, ...revision.nodes];
const inventory = JSON.parse(await readFile(new URL(`${source}asset-reuse.json`, import.meta.url), 'utf8'));
const geometry = Object.fromEntries(imageNodes.map(n => [n.id, { x: n.absoluteBoundingBox.x - 18887, y: n.absoluteBoundingBox.y + 16353, width: n.width, height: n.height }]));

async function ready(page) {
  await page.goto('/projects/obayashi/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Obayashi');
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    await Promise.all([...document.images].map(image => image.decode()));
    await document.fonts.ready;
  });
}

test('revised insight icons stay in the top right and Careers shows Before beside After', async ({ page }) => {
  await ready(page);
  for (const width of [320, 390, 768, 1024, 1448]) {
    await page.setViewportSize({ width, height: 1000 });
    const cards = page.locator('.obayashi-insight');
    for (let i = 0; i < 4; i++) {
      const card = await cards.nth(i).boundingBox();
      const icon = await cards.nth(i).locator('.obayashi-insight__icon').boundingBox();
      const heading = await cards.nth(i).locator('h4').boundingBox();
      expect(icon.y - card.y).toBeGreaterThan(20);
      expect(icon.y - card.y).toBeLessThan(30);
      expect(card.x + card.width - icon.x - icon.width).toBeGreaterThan(19);
      expect(card.x + card.width - icon.x - icon.width).toBeLessThan(34);
      expect(icon.y + icon.height).toBeLessThan(heading.y);
      if (width === 1448) {
        const source = revision.nodes.find(n => n.id === ['750:73','750:74','752:32','752:31'][i]).absoluteRenderBounds;
        expect(Math.abs(icon.x - (source.x - 18887))).toBeLessThan(3);
        expect(Math.abs(icon.y - (source.y + 16353))).toBeLessThan(3);
      }
    }
    const before = page.locator('.obayashi-careers-before .obayashi-exhibit');
    const after = page.locator('.obayashi-careers-after .obayashi-exhibit');
    await expect(before).toBeVisible();
    const first = await before.boundingBox(); const second = await after.boundingBox();
    expect(await before.locator('img').evaluate(n => n.complete && n.naturalWidth === 1682)).toBe(true);
    if (width >= 768) {
      expect(first.x + first.width).toBeLessThan(second.x);
      expect(Math.abs(first.y - second.y)).toBeLessThan(2);
    } else expect(first.y + first.height).toBeLessThan(second.y);
  }
  const downloaded = await readFile(new URL('../Assets/figma files/obayashi-v14-2026-12-09/careers-before.png', import.meta.url));
  const served = await readFile(new URL('../public/assets/obayashi-figma/existing-careers.png', import.meta.url));
  expect(downloaded.equals(served)).toBe(true);
});

test('bottom case study links navigate in both directions with keyboard and survive reload', async ({ page }) => {
  await ready(page);
  const next = page.getByRole('link', { name: 'SEE POINT.LY CASE STUDY', exact: true });
  await expect(next).toHaveAttribute('href', '/projects/pointly/');
  await expect(next).toHaveCSS('font-size', '14px');
  await expect(next.locator('span')).toHaveCSS('color', 'rgb(231, 239, 82)');
  if (!/mobile/.test(test.info().project.name)) {
    await page.setViewportSize({ width: 1448, height: 1000 });
    const box = await next.boundingBox();
    expect(Math.abs(box.y - 11730)).toBeLessThan(3);
    expect(Math.abs(box.x + box.width - 1296)).toBeLessThan(3);
  }
  await next.focus(); await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/projects\/pointly\/$/);
  await page.reload();
  const back = page.getByRole('link', { name: 'SEE OBAYASHI CASE STUDY', exact: true });
  await expect(back).toHaveAttribute('href', '/projects/obayashi/');
  await expect(back).toHaveCSS('font-size', '14px');
  await back.focus(); await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/projects\/obayashi\/$/);
  await page.reload(); await expect(next).toBeVisible();
  await expect(page.locator('.site-footer')).toHaveCount(0);
});

test('the home project opens the complete Obayashi 2 story and survives reload', async ({ page }) => {
  const errors=[]; page.on('pageerror', e=>errors.push(e.message));
  page.on('response', r=>{if(r.status()>=400)errors.push(r.url());});
  await page.goto('/');
  await page.getByRole('link', { name: 'View project 01: Obayashi North America', exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/obayashi\/$/);
  await page.reload();
  await expect(page.locator('.obayashi-case')).toHaveAttribute('data-figma-node','715:7');
  await expect(page.getByRole('heading',{level:1})).toHaveText('Obayashi');
  await expect(page.locator('.obayashi-facts dt')).toHaveText(['SCOPE','ROLE','TOOLS']);
  await expect(page.locator('.obayashi-facts dd')).toHaveText(['36-page redesign + 17 stakeholder interviews / 10 months','UX research, website design, content authoring & development','Figma, Claude']);
  await expect(page.locator('.obayashi-insight h4')).toHaveText(['Leadership','Business Development & Marketing','Engineering & Safety','HR']);
  await expect(page.locator('.obayashi-decision h3')).toHaveCount(3);
  await expect(page.locator('.obayashi-case > section')).toHaveCount(9);
  expect(await page.locator('.obayashi-case > section[id]').evaluateAll(ns=>ns.map(n=>n.id))).toEqual(['internal-research','web-audit','design-direction','homepage','site-design','careers','retrospective']);
  await expect(page.locator('.obayashi-outcome__summary')).toContainText('The site remained unpublished.');
  await expect(page.getByRole('navigation',{name:'Project sections'})).toHaveCount(0);
  await expect(page.locator('.site-header')).toBeVisible();
  await expect(page.locator('.site-footer')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('every exhibit opens a full-size asset and both calls to action work', async ({ page, request }) => {
  await ready(page);
  const links=page.locator('.obayashi-case a:not(.obayashi-next-study)');
  expect(await links.count()).toBeGreaterThan(12);
  const hrefs=new Set();
  for(const link of await links.all()) {
    const href=await link.getAttribute('href');
    expect(href).toBeTruthy();expect(href).not.toBe('#');
    await expect(link).toHaveAttribute('target','_blank');
    await expect(link).toHaveAttribute('rel',/noopener/);
    if(href.startsWith('/'))hrefs.add(href);
  }
  for(const href of hrefs) {
    const response=await request.get(href);
    expect(response.ok(),href).toBe(true);
    expect(response.headers()['content-type']).toMatch(/^image\//);
  }
  for(const img of await page.locator('.obayashi-case img:not([aria-hidden="true"])').all()) {
    if(await img.getAttribute('alt'))expect(await img.evaluate(n=>Boolean(n.closest('a[href]')))).toBe(true);
  }
  const first=page.locator('.obayashi-showcase a').first();
  await first.focus();
  const imagePromise=page.waitForEvent('popup');await page.keyboard.press('Enter');
  const image=await imagePromise;await image.waitForLoadState();
  expect(new URL(image.url()).pathname).toBe(await first.getAttribute('href'));await image.close();
  const audit=page.getByRole('link',{name:'View full audit',exact:true});
  await expect(audit).toHaveAttribute('data-audit-destination','external');
  await page.context().route('https://docs.google.com/spreadsheets/**', route=>route.fulfill({contentType:'text/html',body:'<title>Obayashi audit</title>'}));
  const auditPromise=page.waitForEvent('popup');await audit.click();const auditPage=await auditPromise;await auditPage.waitForLoadState();
  expect(auditPage.url()).toBe(await audit.getAttribute('href'));await auditPage.close();
  // The live destination is separately checked once; don't depend on YouTube
  // loading or account/cookie UI in six local browser regression projects.
  await page.context().route('https://www.youtube.com/watch?v=TxbdosIT9pM',route=>route.fulfill({contentType:'text/html',body:'<title>Obayashi video destination</title>'}));
  const videoPromise=page.waitForEvent('popup');await page.getByRole('link',{name:'Watch Video',exact:true}).click();
  const video=await videoPromise;await video.waitForLoadState();expect(video.url()).toBe('https://www.youtube.com/watch?v=TxbdosIT9pM');await video.close();
});

test('Figma asset bytes are preserved and local images and masks decode', async ({ page }) => {
  const external=[];page.on('request',r=>{if(!r.url().startsWith(test.info().project.use.baseURL))external.push(r.url());});
  await ready(page);
  expect(inventory.assets).toHaveLength(30);expect(inventory.assets.filter(a=>a.exactReuse)).toHaveLength(19);
  for(const asset of inventory.assets) {
    const original=await readFile(new URL(`../${asset.sourcePath}`,import.meta.url));
    const runtime=await readFile(new URL(`../public/${asset.runtimePath}`,import.meta.url));
    expect(runtime.equals(original),asset.file).toBe(true);
    expect(createHash('sha256').update(runtime).digest('hex')).toBe(asset.sha256);
  }
  expect(await page.locator('.obayashi-case img').evaluateAll(images=>images.every(i=>i.complete&&i.naturalWidth>0))).toBe(true);
  for(const node of await page.locator('.obayashi-image-viewport[style*="mask-image"]').all()) {
    const mask=await node.evaluate(n=>getComputedStyle(n).maskImage);expect(mask).not.toBe('none');
  }
  await expect(page.locator('.obayashi-case')).toHaveCSS('font-family', /^"?Obayashi Inter"?, sans-serif$/);
  await expect(page.locator('#obayashi-problem-title')).toHaveCSS('font-family', /Times New Roman/);
  await expect(page.locator('.obayashi-dark').first()).toHaveCSS('background-color','rgb(0, 0, 0)');
  expect(external).toEqual([]);
  await test.info().attach('Obayashi responsive page', { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
});

test('desktop section spacing, text origins, image crops and laptop match the inspected frame', async ({ page }) => {
  test.skip(/mobile/.test(test.info().project.name),'The Figma source specifies a desktop frame.');
  await page.setViewportSize({width:1448,height:1000});await ready(page);
  for(const id of ['715:21','876:411','801:35','719:21','719:48','720:52','720:49','715:36','721:58','742:12','743:13','743:11','743:14','751:13','756:213','750:64','752:29','752:26','755:103','755:100','784:10','784:7','933:13','933:10','756:222','756:219','788:45','784:34','787:39']) {
    const actual=await page.locator(`[data-figma-node="${id}"]`).boundingBox();
    for(const key of ['x','y'])expect(Math.abs(actual[key]-geometry[id][key]),`${id} ${key}`).toBeLessThan(3);
  }
  for(const layer of await page.locator('.obayashi-image-layer').all()) {
    const id=await layer.getAttribute('data-figma-node');const actual=await layer.boundingBox();
    for(const key of ['x','y','width','height'])expect(Math.abs(actual[key]-geometry[id][key]),`${id} ${key}`).toBeLessThan(3);
    const source=imageNodes.find(n=>n.id===id).fills.find(p=>p.type==='IMAGE');
    if(source.scaleMode==='CROP') {
      const [[a,,x],[,d,y]]=source.imageTransform;const rendered=await layer.locator('img').boundingBox();
      expect(rendered.width).toBeCloseTo(actual.width/a,0);expect(rendered.height).toBeCloseTo(actual.height/d,0);
      expect(rendered.x).toBeCloseTo(actual.x-x*actual.width/a,0);expect(rendered.y).toBeCloseTo(actual.y-y*actual.height/d,0);
    }
  }
  await test.info().attach('Obayashi 1448px Figma comparison', { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
});

test('native section dividers remain visible and old audit anchors still resolve', async ({ page }) => {
  await ready(page);
  await expect(page.locator('.obayashi-rule')).toHaveCount(9);
  for(const rule of await page.locator('.obayashi-rule:visible').all()) {
    await expect(rule).toHaveCSS('border-top-style','solid');
    expect(await rule.evaluate(n=>parseFloat(getComputedStyle(n).borderTopWidth))).toBeGreaterThan(0);
  }
  await page.goto('/projects/obayashi/#web-audit');
  await expect(page.locator('#obayashi-audit-title')).toBeInViewport();
  await page.reload();await expect(page.locator('#obayashi-audit-title')).toBeInViewport();
});
test('Careers autoplays without controls, loops inside the screen, pauses off-screen, and respects reduced motion', async ({ page }) => {
  await ready(page);
  const image = page.locator('.obayashi-laptop__webpage');
  await expect(image).toHaveCSS('animation-play-state', 'paused');
  await page.locator('.obayashi-careers').scrollIntoViewIfNeeded();
  await expect(image).toHaveCSS('animation-play-state', 'running');
  await expect.poll(() => image.evaluate(n => n.getAnimations()[0]?.currentTime ?? 0)).toBeGreaterThan(100);
  await expect(page.locator('.obayashi-careers button')).toHaveCount(0);
  const screen = await page.locator('.obayashi-laptop__screen').boundingBox();
  const hardware = await page.locator('.obayashi-laptop__hardware').boundingBox();
  expect(screen.x).toBeGreaterThan(hardware.x);
  expect(screen.y).toBeGreaterThan(hardware.y);
  expect(screen.x + screen.width).toBeLessThan(hardware.x + hardware.width);
  expect(screen.y + screen.height).toBeLessThan(hardware.y + hardware.height);
  await expect(page.locator('.obayashi-laptop__viewport')).toHaveCSS('overflow', 'hidden');
  const samples = await image.evaluate(async n => {
    const a = n.getAnimations()[0];
    a.pause();
    const positions = [];
    for (const ms of [0, 24000, 44000, 48000, 72000]) {
      a.currentTime = ms;
      await new Promise(requestAnimationFrame);
      positions.push(new DOMMatrix(getComputedStyle(n).transform).m42);
    }
    const travel = parseFloat(getComputedStyle(n.parentElement).getPropertyValue('--careers-travel'));
    a.play();
    return { positions, travel };
  });
  expect(samples.travel).toBeGreaterThan(300);
  expect(samples.positions[0]).toBeCloseTo(0);
  expect(samples.positions[1]).toBeLessThan(-100);
  expect(samples.positions[2]).toBeCloseTo(-samples.travel, 1);
  expect(samples.positions[3]).toBeCloseTo(0);
  expect(samples.positions[4]).toBeCloseTo(samples.positions[1], 1);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(image).toHaveCSS('animation-play-state', 'paused');
  await page.locator('.obayashi-careers').scrollIntoViewIfNeeded();
  await expect(image).toHaveCSS('animation-play-state', 'running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.obayashi-careers').scrollIntoViewIfNeeded();
  await expect(image).toHaveCSS('animation-name', 'none');
  await expect(image).toHaveCSS('transform', 'none');
  await expect(page.getByRole('button', { name: /Careers page animation/ })).toHaveCount(0);
});


test('sections reflow without overflow or collisions from 320 to 1920 pixels', async ({ page }) => {
  await ready(page);
  for(const width of [320,390,768,1024,1280,1448,1920]) {
    await page.setViewportSize({width,height:1000});await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const title=await page.locator('h1').boundingBox();const header=await page.locator('.site-header').boundingBox();expect(title.y).toBeGreaterThanOrEqual(header.height);
    const sections=await page.locator('.obayashi-case > section').evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {top:r.top,bottom:r.bottom}}));
    for(let i=1;i<sections.length;i++)expect(sections[i].top).toBeGreaterThanOrEqual(sections[i-1].bottom-1);
    const hardware=await page.locator('.obayashi-laptop').boundingBox();const caption=await page.locator('.obayashi-careers > figcaption').boundingBox();
    if(width<1024)expect(caption.y).toBeGreaterThanOrEqual(hardware.y+hardware.height-1);
    if(width<768)for(const node of await page.locator('.obayashi-solution-art > *:visible').all()) {
      expect((await node.boundingBox()).width).toBeGreaterThanOrEqual(250);
    }
    for(const target of ['.obayashi-homepage-detail','.obayashi-careers-comparison','.obayashi-insights','.obayashi-decision__row']) {
      for(const box of await page.locator(target).evaluateAll(ns=>ns.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,right:r.right}}))) {
        expect(box.x).toBeGreaterThanOrEqual(0);expect(box.right).toBeLessThanOrEqual(width+1);
      }
    }
  }
});
test('shared pages retain navigation and both Figma case studies open the UX selection', async ({ page }) => {
  for (const path of ['/', '/about/', ...projectRoutes.map(project => `/projects/${project.slug}/`)]) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const navigation = page.getByRole('navigation', { name: 'Main navigation' });
    await expect(navigation.getByRole('link')).toHaveText(['UX', 'VIDEO', 'JOURNALISM', 'ABOUT + CONTACT']);
    await navigation.getByRole('link', { name: 'UX', exact: true }).click();
    await expect(page).toHaveURL(/\/ux\/$/);
    await expect(page.getByRole('heading', { name: 'Selected Case Studies' })).toBeVisible();
  }
});

test('the new header has identical content and sizing across all routes', async ({ page }) => {
  const width = /mobile/.test(test.info().project.name) ? 390 : 1448;
  await page.setViewportSize({width,height:1000});
  let reference;
  for (const path of ['/', '/ux/', '/video/', '/journalism/', '/about/', ...projectRoutes.map(p=>`/projects/${p.slug}/`)]) {
    await page.goto(path);
    await expect(page.getByRole('heading',{level:1})).toBeVisible();
    await page.evaluate(()=>document.fonts.ready);
    const measurements = await page.locator('.site-header').evaluate(header=>{
      const rect=n=>{const r=n.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(v=>Math.round(v*100)/100);};
      const text=[header.querySelector('.brand-name'),...header.querySelectorAll('.site-nav__label')];
      return { logo:rect(header.querySelector('img')), text:text.map(n=>({box:rect(n),font:getComputedStyle(n).font,spacing:getComputedStyle(n).letterSpacing,text:n.textContent})) };
    });
    if (reference) expect(measurements, path).toEqual(reference); else reference=measurements;
    expect(measurements.logo.slice(2)).toEqual([40,27]);
    if (width===1448) {
      expect(measurements.logo.slice(0,2)).toEqual([122,54]);
      for (const [index,x] of [185,887,957,1054,1196].entries()) {
        expect(Math.abs(measurements.text[index].box[0]-x)).toBeLessThan(1);
        expect(Math.abs(measurements.text[index].box[1]-65)).toBeLessThan(1);
      }
      await expect(page.locator('.site-header .brand-name')).toHaveCSS('font-size','14px');
      expect(await page.locator('.site-nav').evaluate(n=>parseFloat(getComputedStyle(n).lineHeight))).toBeCloseTo(16.8,3);
    }
  }
});

test('Markets captions stay beside their intended images without overlap', async ({ page }) => {
  await ready(page);
  for (const width of [320,768,1448]) {
    await page.setViewportSize({width,height:1000});
    for (const [id,index] of [['784:14',0],['784:16',1],['784:18',2],['876:435',3]]) {
      const caption=await page.locator(`[data-figma-node="${id}"]`).boundingBox();
      const image=await page.locator('.obayashi-market-stages > a').nth(index).boundingBox();
      expect(caption.y+caption.height,`${id} at ${width}`).toBeLessThanOrEqual(image.y);
      expect(Math.abs(caption.x-image.x)).toBeLessThan(3);
    }
    const overview=await page.locator('[data-figma-node="784:17"]').boundingBox();
    const wireframe=await page.locator('.obayashi-market-stages > a').nth(1).boundingBox();
    expect(overview.y).toBeGreaterThanOrEqual(wireframe.y+wireframe.height);
  }
});

test('rendered copy and text colors match the approved live Figma text ranges', async ({ page }) => {
  await ready(page);
  for (const node of snapshot.nodes.filter(n=>n.type==='TEXT')) {
    const target=page.locator(`.obayashi-case [data-figma-node="${node.id}"]`);
    if (!await target.count()) continue;
    await expect(target).toHaveText(node.characters.replace(/\u2028/g,'\n').trim());
    const segments=target.locator(':scope > span, :scope > strong');
    for (let i=0;i<node.segments.length;i++) {
      const paint=node.segments[i].fills.find(p=>p.type==='SOLID'&&p.visible);
      if (!paint) continue;
      const {r,g,b}=paint.color;
      await expect(segments.nth(i)).toHaveCSS('color',`rgb(${[r,g,b].map(v=>Math.round(v*255)).join(', ')})`);
    }
  }
});

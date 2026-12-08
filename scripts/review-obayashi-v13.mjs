import { chromium, firefox, webkit } from '@playwright/test';
import { mkdtempSync } from 'node:fs';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';

// Read-only browser measurements and screenshots for the approved Figma revision.
const archive = 'Assets/figma files/obayashi-v13-2026-12-08';
const source = JSON.parse(readFileSync(`${archive}/design-inspection.json`));
const origin = source.nodes[0].absoluteBoundingBox;
const geometry = Object.fromEntries(source.nodes.map(n => [n.id, { x: n.absoluteBoundingBox.x - origin.x, y: n.absoluteBoundingBox.y - origin.y, width: n.width, height: n.height }]));
const engine = process.env.PORTFOLIO_REVIEW_BROWSER || 'chrome';
const directory = `/private/tmp/kiana-v13-review/${engine}`;
const browser = await (engine==='webkit'?webkit:engine==='firefox'?firefox:chromium).launch(engine==='chrome'?{channel:'chrome'}:engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:mkdtempSync('/private/tmp/kiana-v13-firefox-')}}:{});
const page = await browser.newPage({ viewport: { width: 1448, height: 1000 }, reducedMotion: 'reduce' });
await page.goto(process.env.PORTFOLIO_REVIEW_URL || 'http://127.0.0.1:5173/projects/obayashi/');
await page.locator('.obayashi-outcome').waitFor();
await page.evaluate(async () => { for (const i of document.images) i.loading='eager'; await Promise.all([...document.images].map(i=>i.decode())); await document.fonts.ready; });
const measurements = await page.locator('[data-figma-node]').evaluateAll(nodes=>nodes.map(n=>({id:n.dataset.figmaNode,tag:n.tagName,...n.getBoundingClientRect().toJSON()})));
const differences = measurements.filter(n=>geometry[n.id]).map(n=>({ id:n.id, tag:n.tag, x:n.x, y:n.y, dx:+(n.x-geometry[n.id].x).toFixed(2), dy:+(n.y-geometry[n.id].y).toFixed(2), dw:+(n.width-geometry[n.id].width).toFixed(2), dh:+(n.height-geometry[n.id].height).toFixed(2) }));
console.log(JSON.stringify(differences.filter(n=>Math.abs(n.dx)>2||Math.abs(n.dy)>2),null,2));
mkdirSync(directory,{recursive:true});
writeFileSync(`${directory}/geometry.json`,JSON.stringify(differences,null,2));
await page.screenshot({path:`${directory}/desktop.png`,fullPage:true});
for (const [name,y,height] of [['opening',0,1100],['solution',1400,1100],['research',3270,1100],['homepage',6300,1500],['markets',8000,950],['ending',11000,900]]) {
  await page.screenshot({path:`${directory}/${name}.png`,fullPage:true,clip:{x:0,y,width:1448,height:Math.min(height,await page.evaluate(()=>document.documentElement.scrollHeight)-y)}});
}
await page.setViewportSize({width:390,height:844});
await page.screenshot({path:`${directory}/mobile.png`,fullPage:true});
for (const [name,selector] of [['mobile-opening','.obayashi-intro'],['mobile-research','.obayashi-research'],['mobile-markets','.obayashi-markets'],['mobile-ending','.obayashi-outcome']]) {
  const box = await page.locator(selector).boundingBox();
  await page.screenshot({path:`${directory}/${name}.png`,fullPage:true,clip:{x:0,y:box.y,width:390,height:box.height}});
}
await browser.close();

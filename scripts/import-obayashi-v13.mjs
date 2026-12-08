import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// Rebuild the runtime data from the reviewed Figma snapshot; no network needed.
const source = 'Assets/figma files/obayashi-v13-2026-12-08';
const inspection = JSON.parse(readFileSync(`${source}/design-inspection.json`));
const inventory = JSON.parse(readFileSync(`${source}/asset-reuse.json`));
const frame = inspection.nodes[0].absoluteBoundingBox;
const families = { Inter: '"Obayashi Inter", sans-serif', 'Fira Mono': '"Obayashi Fira Mono", monospace', 'Times New Roman': '"Times New Roman", Times, serif' };
const weight = font => font?.variationSettings?.wght ?? (/semi.?bold/i.test(font?.style) ? 600 : /bold/i.test(font?.style) ? 700 : /medium/i.test(font?.style) ? 500 : 400);
const color = paints => {
  const c = paints?.find(p => p.type === 'SOLID' && p.visible)?.color;
  return c ? `#${[c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('')}` : undefined;
};
const nodes = Object.fromEntries(inspection.nodes.map(n => {
  const b = n.absoluteBoundingBox;
  const data = { x: b.x - frame.x, y: b.y - frame.y, width: n.width, height: n.height };
  if (n.type === 'LINE') data.stroke = { borderColor: color(n.strokes), borderTopWidth: n.strokeWeight };
  const paint = n.fills?.find(p => p.type === 'IMAGE');
  if (paint?.scaleMode === 'CROP') data.imageTransform = paint.imageTransform;
  if (n.type === 'TEXT') {
    const font = n.fontName === 'MIXED' ? n.segments[0].fontName : n.fontName;
    data.text = n.characters.replace(/\u2028/g, '\n').trimEnd();
    data.segments = n.segments.map(s => [s.characters.replace(/\u2028/g, '\n'), weight(s.fontName), color(s.fills)]);
    data.segments.at(-1)[0] = data.segments.at(-1)[0].trimEnd();
    data.style = { fontFamily: families[font.family], fontSize: n.fontSize, fontWeight: n.fontName === 'MIXED' ? 400 : weight(font), lineHeight: n.lineHeight.unit === 'PIXELS' ? `${n.lineHeight.value}px` : `${n.lineHeight.value / 100}`, letterSpacing: `${n.letterSpacing.value / 100}em`, color: color(n.fills), textAlign: n.textAlignHorizontal.toLowerCase() };
  }
  return [n.id, data];
}));
const assets = Object.fromEntries(inventory.assets.map(a => {
  const runtime = readFileSync(`public/${a.runtimePath}`);
  const original = readFileSync(a.sourcePath);
  if (!runtime.equals(original) || createHash('sha256').update(runtime).digest('hex') !== a.sha256) throw new Error(`Asset mismatch: ${a.file}`);
  return [a.name, { path: a.runtimePath, width: a.width, height: a.height, sha256: a.sha256 }];
}));
writeFileSync('public/assets/obayashi-v13-figma/manifest.json', `${JSON.stringify({ frameId: inspection.frameId, nodes, assets }, null, 2)}\n`);
console.log(`Prepared ${Object.keys(nodes).length} Figma nodes and verified ${Object.keys(assets).length} assets.`);

# Obayashi and global navigation revision — December 8, 2026

The user approved the Figma comparison and caption alignment correction before implementation. The reference is [Case studies → Obayashi 2, frame 715:7](https://www.figma.com/design/wZSRbIZZXfUlrq902OXE2W/?node-id=715-7), 1448 × 11880. The inspection contains 233 nodes and the current styled text ranges for every text node. `design-context.jsx` is the high-fidelity design reference, not application code; `reference.png` is the Figma export.

The shared header now uses the frame's 40 × 27 logo and 14px/120% Fira Mono Regular name/menu. At 1448px, the logo starts at (122,54), the name at (185,65), and UX/VIDEO/JOURNALISM/ABOUT + CONTACT at x=887/957/1054/1196. Desktop gaps are 53/55/58px. Every route uses the same component and measurements. Below 1100px text becomes 12px; below 768px the menu wraps onto a second row. Pointly's top content padding compensates for the formerly different header height, preserving its existing desktop content origins.

Obayashi uses the new blue accents and gray body text, revised hero background and image masks, updated whitespace/dividers, and Homepage → Markets → Careers order. The page ends with the black Outcome/reflections section; it has no shared site footer. Other routes retain their footer. The audit button now opens the Google Sheets URL supplied by Figma's click interaction. Existing full-size image links, video destination and animated Careers laptop remain functional.

Approved adaptations:

- The three new Markets captions retain their wording. “Early Markets sketch” is above the sketch; “Markets overview wireframe” is above the wireframe; “Market overview” is below that wireframe. This removes the overlapping and mismatched caption positions in the source.
- Full-width black panels stop at the viewport edges instead of reproducing off-canvas overshoot.
- The existing upward-scrolling Careers laptop replaces the static screenshot inside the laptop, preserving loop, offscreen/background pause and reduced motion.
- Duplicate overlapping Home and Rail layers render once. The empty Careers Before column remains empty on desktop and is omitted on narrow screens.
- Native CSS renders simple fills, thin rules and rectangular borders, preserving established WebKit compatibility. Exported originals are retained for provenance.

`asset-reuse.json` records all 30 downloaded reference assets, original dimensions, SHA-256 values and runtime paths. Nineteen match prior source bytes and reuse those files; eleven new SVG exports are archived here and under `public/assets/obayashi-v13-figma/`. No temporary Figma URL is used by the application. The complete prior revision remains intact. Rebuild and verify with `node scripts/import-obayashi-v13.mjs`.

Validation uses the production build with Chrome, WebKit and Firefox at desktop and phone sizes. Tests cover exact source text/color, desktop geometry/crops, global header equality across routes, captions without overlap, local asset hashes, footer scope, navigation/reloads, both CTAs, the animated laptop and widths from 320 to 1920px. External navigation tests intercept the third-party destination after checking the actual href; live service access is checked separately. WebKit is Safari-engine coverage and phone checks are emulated/phone-sized, not physical-device testing.

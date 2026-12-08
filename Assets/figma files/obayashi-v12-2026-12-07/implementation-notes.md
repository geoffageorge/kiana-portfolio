# Obayashi update 12 source and implementation notes

The reference is Case studies → Obayashi 2 (`715:7`), 1448 × 11549. `design-inspection.json` contains the frame and all 201 descendants. `design-context.jsx` is an archived high-fidelity Figma reference, not application code. `reference.png` is the original full-frame export. No screenshot of the complete design is used to implement the page.

`asset-reuse.json` records the 28 downloaded source assets, original bytes, actual decoded dimensions, hashes and runtime mapping. Eight reuse existing public files; twenty are new. Some Figma URLs end in PNG although their payload is JPEG; decoded dimensions are used. The old importer's incorrect dimensions are not carried into the new laptop configuration. All 41 prior Obayashi asset hashes remain unchanged. Run `node scripts/import-obayashi-v12.mjs` to verify source/runtime bytes and reproducibly regenerate the manifest.

The page uses semantic sections in normal document flow, with grids and flex layouts for text. Only the collages use local image/crop coordinates. Desktop reference checks cover section/text origins, image dimensions/crops and laptop placement at 1448px. On narrower screens, annotations reflow and images retain full-size links. Inter and Fira Mono reuse the existing local font files. Serif text follows the declared Times New Roman family, with Times/serif fallbacks; Figma flags 12 of these layers as missing-font layers in its environment.

Explicit adaptations:

- Shared global header/navigation and footer replace the empty top/bottom areas outside the case-study content.
- The existing live Careers laptop replaces the static laptop-screen placeholder and keeps its upward scroll, loop, hidden/offscreen pause and reduced-motion behavior.
- Source copies that overlap exactly (Home and Rail) render once. Hidden and empty editor layers are omitted.
- Thin section/table rules and rectangular/pill borders use native CSS for reliable WebKit rendering. Original SVG exports remain archived.
- The HR icon combines the two supplied SVG pieces.
- The Careers Before column has a label and no visible image in Figma. Its empty space remains on desktop; the empty column is omitted on narrow screens.
- The two Markets final-design captions retain the supplied wording, including the caption above the Rail design.

Prototype inspection remains partial: the documented interactions method is unavailable in the runtime. Native Figma inspection of both CTA groups showed no assigned interaction. The user explicitly approved continuing with the existing YouTube video and full-size screenshot links, with the audit URL to follow. `link-validation.json` records these decisions and the video availability check. `src/data/obayashiLinks.js` is the single place to set the pending external audit URL; the current CTA opens the full-size audit matrix.

Browser automation uses Chrome, Playwright WebKit (Safari engine) and Firefox. Phone checks use emulation or a phone-sized viewport, not physical devices. Native Safari and end-to-end viewing of the external video are outside the automated validation. See `validation.json` for final results and measured limits.

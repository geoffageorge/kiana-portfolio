# Kiana George — portfolio prototype

A local React + Vite portfolio built from `Design Template/KK design 1.png`, the prototype directions, and the architecture specifications. Tailwind CSS provides the base and utilities; each component owns its custom CSS. The build produces static files with no backend or external media services.

## Obayashi and global navigation update version 13

The December 8, 2026 user-approved [Obayashi 2 revision](https://www.figma.com/design/wZSRbIZZXfUlrq902OXE2W/?node-id=715-7) updates the global header to the same 40 × 27 logo, 14px Fira Mono menu/name, revised spacing, and `ABOUT + CONTACT` label on every route. Obayashi follows the revised colors, image masks, text and section spacing, with Homepage before Markets and Careers. The approved Markets caption alignment is included. Its final black Outcome panel is now the page ending: only Obayashi omits the shared footer. “View full audit” opens the Google Sheet linked in Figma.

Source inspection, original exports, exact asset reuse, approved adaptations and validation are recorded in `Assets/figma files/obayashi-v13-2026-12-08/`. Nineteen of thirty reference assets reuse prior files unchanged. Regenerate the runtime manifest with `node scripts/import-obayashi-v13.mjs`; build with `npm run build`; run the production regression with `PORTFOLIO_TEST_TARGET=production PORTFOLIO_TEST_CROSS_BROWSER=1 npx playwright test --workers=6`. The configured GitHub `main` branch continues to trigger the existing Cloudflare deployment.

Validated December 8, 2026: production build passed; **451 unique checks passed**, with three intentional phone skips for desktop-only geometry. All six browser configurations passed the final global-header check. Desktop and phone screenshots were reviewed in Chrome, WebKit and Firefox; details and previews are in the revision archive.

## Obayashi new case study page update version 12 — historical baseline

Version 12 implements `specs/changes/update 12.md` using the reviewed comparison and plan in `specs/changes/update-12-plan.md`. The source is [Case studies → Obayashi 2, frame 715:7](https://www.figma.com/design/wZSRbIZZXfUlrq902OXE2W/?node-id=715-7). The page now has the compact introduction, blue hero collage, Problem and Solution, stakeholder research and insights, combined audit, black Design Direction panel, separate Markets/Homepage/Careers sections, and black Outcome/reflections. The existing global navigation and footer remain in place.

Eight of the 28 downloaded assets reuse exact existing files. Twenty new source assets are available under `public/assets/obayashi-v12-figma/`; native CSS paints the thin divider strokes. The original source bytes, 202-node design inspection, reference screenshot and reuse hashes are archived in `Assets/figma files/obayashi-v12-2026-12-07/`. Rebuild the runtime manifest and verify every asset with `node scripts/import-obayashi-v12.mjs`. The existing laptop hardware and Careers page still scroll upward automatically, loop, pause offscreen/in hidden tabs, and respect reduced motion.

The user approved implementation despite the connector's incomplete prototype inspection. Screenshots open their full-size assets in a new tab, and Watch Video uses the existing Obayashi corporate-culture video. **The external full-audit URL is still pending:** View full audit currently opens the full-size audit matrix. Replace `audit: null` in `src/data/obayashiLinks.js` when that URL is supplied. Figma's empty Careers Before column is preserved on desktop and omitted on narrow layouts; no missing screenshot is invented. Duplicate overlapping Figma image layers are rendered once. The laptop's live Careers content intentionally replaces the static computer-screen placeholder.

Validated December 7, 2026: the production build and complete six-project regression passed **433 checks**, with three intentional phone skips for the desktop Figma geometry test. After a final decorative-border correction, all **45 affected Obayashi checks** passed again, with the same three skips and no failures or flaky results. Nine final screenshots were reviewed across all three engines. Separate subdirectory/reload checks passed in all six configurations; the manifest regenerates byte-for-byte and all 41 original Obayashi assets remain unchanged. Results, browser versions, approved fallbacks and screenshot previews are recorded in `Assets/figma files/obayashi-v12-2026-12-07/validation.json`. WebKit supplies Safari-engine coverage; native Safari and physical mobile devices are not automated.

To reproduce validation (the browser binaries used in this session are in `/private/tmp/kiana-playwright-browsers`):

```sh
node scripts/import-obayashi-v12.mjs
npm run build
PLAYWRIGHT_BROWSERS_PATH=/private/tmp/kiana-playwright-browsers npx playwright install webkit firefox
PLAYWRIGHT_BROWSERS_PATH=/private/tmp/kiana-playwright-browsers PORTFOLIO_TEST_TARGET=production PORTFOLIO_TEST_CROSS_BROWSER=1 npx playwright test --workers=2
git diff --check
```

After successful validation, stage only this update:

```sh
cd "/Users/geoffgeorge/Developer/Kiana Portfolio"
git add -- \
  README.md playwright.config.js \
  src/App.jsx src/pages/ObayashiCaseStudyPage.jsx src/pages/ObayashiCaseStudyPage.css \
  src/components/CareersLaptop/CareersLaptop.jsx src/components/CareersLaptop/CareersLaptop.css \
  src/data/obayashiLinks.js scripts/import-obayashi-v12.mjs \
  public/assets/obayashi-v12-figma/ \
  "Assets/figma files/obayashi-v12-2026-12-07/" \
  tests/obayashi-design.spec.js tests/version4.spec.js tests/hero-animation.spec.js \
  "specs/changes/update 12.md" specs/changes/update-12-plan.md
git diff --cached --check
git diff --cached --stat
```

Review the staged files, then commit and push the current `main` branch:

```sh
git commit -m "Update Obayashi case study to version 12"
git push origin main
```

The existing remote is `https://github.com/geoffageorge/kiana-portfolio.git`. The scoped paths exclude pre-existing `.node-version` and template-image deletions, placeholder images and personal RTF files. Keep `dist/`, dependencies, browser binaries and test output untracked. No commit, push or deployment is performed by this local update.

After the configured Cloudflare build finishes, open `https://www.kianageorge.com/projects/obayashi/` in Chrome, Safari and Firefox on desktop and phone. Check the new section order, image links, audit fallback, Watch Video, laptop scrolling/reduced motion, reload and shared navigation/footer. Check the home hero, Featured/UX project links, Pointly, Video, Journalism and About+Contact.

## Change Hero section update version 11 — reference

Version 11 implements `specs/changes/update 11.md`; the reviewed implementation plan is `specs/changes/update-11-plan.md`. The home hero now uses the six original files in `Assets/Hero 3/`: a complete centered opening ring, four expanding/fading labeled circles, their convergence and the gradient/headline reveal. It starts automatically when visible on page load, plays once and rests on its message. Reloading starts it again. The website contains no play, pause or replay controls.

The outgoing hero is archived under the requested name, `Assets/archived pages/Hero section version 2 old/`, with nine exact file snapshots and SHA-256 hashes. Its public runtime and active importer have been removed. The new runtime lives in `public/assets/hero-v11/`; regenerate it with `node scripts/import-hero-v11.mjs`. The importer verifies the six supplied variants, removes Replay and its event handler, and preserves the earlier responsive fallback and resize fixes. No dependencies or hosting configuration changes are required.

The eager iframe retains its accessible title/headline, direct placement below navigation, 560px desktop/460px phone scene and 32px gap before Featured. Reduced-motion visitors immediately see the final message. The original source files remain unchanged. `Assets/Hero 3/implementation-notes.md` documents the integration, and `figma-review.json` records the live design review: no matching Hero 3 exists on the inspected Figma page, so the supplied local package is the hero reference. Existing Figma-based navigation, Featured cards, page layouts and footer remain covered by regression checks.

Validated November 10, 2026: production build, JavaScript syntax and `git diff --check` pass. Final regression coverage validates **403 checks**, with one existing desktop-only Obayashi geometry check skipped on mobile. The full run passed 401 checks and found two archive-test failures caused by macOS treating `dist/Assets` as `dist/assets`; the corrected assertion passed all six project rechecks. No unresolved failures or flaky tests remain. Tests cover 24 source animation states, complete centered opening geometry, real-clock autoplay through completion on load/reload, no controls, reduced motion, standalone no-JavaScript fallback, responsive widths/resizing, archive integrity/build exclusion and existing website functionality. Opening/assembly/final screenshots were reviewed in Chrome, WebKit and Firefox on desktop and phone layouts. Results are recorded in `Assets/Hero 3/validation.json` and the version 11 plan. Automated Safari coverage uses WebKit; native Safari and physical mobile devices require a manual check.

To validate locally (install optional browsers once if needed):

```sh
npx playwright install webkit firefox
npm run build
PORTFOLIO_TEST_TARGET=production PORTFOLIO_TEST_CROSS_BROWSER=1 npx playwright test --workers=2
```

Historical version 11 commands (use version 12 above for the current update):

```sh
cd "/Users/geoffgeorge/Developer/Kiana Portfolio" &&
git add -- \
  README.md \
  src/components/HeroSection/HeroSection.jsx \
  scripts/import-hero-v9.mjs scripts/import-hero-v11.mjs \
  public/assets/hero-v9/ public/assets/hero-v11/ \
  tests/hero-animation.spec.js tests/hero-canvas.spec.js \
  tests/hero-layout.spec.js tests/ux.spec.js \
  "Assets/Hero 3/" "Assets/archived pages/Hero section version 2 old/" \
  "specs/changes/update 11.md" specs/changes/update-11-plan.md &&
git diff --cached --check &&
git diff --cached --stat
```

Review the staged files, then run:

```sh
git commit -m "Change Hero section update version 11" &&
git push origin main
```

The old runtime/importer paths intentionally stage their removal; their contents are preserved in the archive. These scoped commands exclude pre-existing `.node-version` and template-image deletions, placeholder images and personal RTF files. Keep `dist/`, `node_modules/`, downloaded browser binaries and test output untracked. No commit, GitHub push or production deployment has been performed by this update.

After Cloudflare finishes deploying the commit, open `https://www.kianageorge.com/` and check initial playback, reload, the final message, absence of controls, and desktop/phone layout in Chrome, Safari and Firefox. Check Featured links, UX, Video, Journalism and About+Contact. With reduced motion enabled, confirm the final message appears immediately. Wait for deployment to finish before checking the live site.

## JOURNALISM section changes update version 10 — reference

Version 10 implements `specs/changes/update 10.md` using the checked plan in `specs/changes/update-10-plan.md`. Official Figma MCP access is confirmed with a Pro plan and Full seat, using the design-to-code and Plugin API skills. The source is [JOURNALISM 2, frame 607:7](https://www.figma.com/design/wZSRbIZZXfUlrq902OXE2W/?node-id=607-7). The isolated Video 2 reference in the specification is treated as a copied label; Video 2 supplies the shared media assets.

The updated `/journalism/` page has SELECTED JOURNALISM WORK, **Written Articles** with the original four linked stories, **Multimedia Journalism** with the AAPI package, preview and CTA, and **Broadcast Journalism** with six stories. It matches the inspected copy, fonts, masks, crops, caption positions, section spacing and two native dividers. The existing four-option navigation and global footer are retained. The desktop layout reflows to two/one columns and stacks the multimedia copy/preview on smaller screens.

All **19 runtime assets** are exact matches for existing Journalism/Video images, masks, caption artwork and play icons. They reuse their existing source archives and runtime URLs; no duplicate image files are added to the build or new source archive. `Assets/figma files/journalism-v10-2026-11-09/` records all 147 nodes' design/prototype settings, independent text/geometry, high-fidelity reference, asset hashes/reuse mapping and external link validation. Only the new divider reference export is retained as an additional source SVG; the website uses native borders for Safari compatibility. Regenerate the content and reuse manifest with `node scripts/import-journalism-v10-figma.mjs`.

`src/components/VideoMedia/` now provides the preview and broadcast-card rendering shared by Journalism and Video. Existing subtle hover/focus/press feedback and reduced-motion behavior remain in use. As previously approved for Video, each play icon opens its matching preview destination. The multimedia preview/title opens the same package as its CTA. As explicitly confirmed, five overlapping screenshot filename labels are omitted as editor artifacts; the original layers remain fully documented. Duplicated Figma navigation/logo layers and the entirely occluded larger play symbol are represented by the existing shared branding and visible preview layers.

All **11 distinct external destinations** returned HTTP 200. The written PDF has a valid PDF signature, the three directly linked YouTube videos expose public metadata, and the four detected article embeds expose public video metadata. The AAPI page exposes its hosted video. These availability checks are recorded separately from deterministic keyboard/click/play-icon new-tab tests in `link-validation.json`; external videos were not watched end-to-end. No dependencies or hosting configuration changes are required.

Validated November 9, 2026: production build passed; the complete six-project regression suite passed **403 checks**, with one existing desktop-only Obayashi geometry check skipped on mobile. No failed or flaky results remain. Checks cover the new source layout/typography/assets and all links, responsive/reduced-motion behavior, shared Video rendering, direct/subdirectory routes and the existing website. Final Journalism desktop/phone screenshots were reviewed in Chrome, WebKit (Safari's engine) and Firefox against Figma. Native Safari and real mobile hardware were not automated. Detailed results, asset hashes, geometry and verification limits are in `validation.json`.

Historical version 10 commit/push commands (use version 11 above for the current update):

```sh
cd "/Users/geoffgeorge/Developer/Kiana Portfolio" &&
npm run build &&
git add -- \
  README.md \
  src/pages/JournalismPage.jsx src/pages/PortfolioSectionPages.css \
  src/pages/VideoPage.jsx src/pages/VideoPage.css \
  src/components/VideoMedia/ \
  scripts/import-journalism-v10-figma.mjs \
  public/assets/journalism-v10-figma/ \
  tests/journalism.spec.js tests/video.spec.js tests/update8.spec.js \
  "Assets/figma files/journalism-v10-2026-11-09/" \
  "specs/changes/update 10.md" specs/changes/update-10-plan.md &&
git diff --cached --stat &&
git commit -m "JOURNALISM section changes update version 10" &&
git push origin main
```

These scoped paths exclude unrelated `.node-version` and template-image deletions, placeholder images and personal RTF files. No version 10 commit, push or production deployment has been performed. After Cloudflare finishes deploying the new commit, refresh `https://www.kianageorge.com/journalism/`, verify all three sections and both dividers, open all written/media destinations and play icons, and check phone layout. Check `/video/`, the home hero and Featured links, both case studies and About+Contact. Wait for Cloudflare to finish before checking the live site.

## Home Page text update 9.1 — reference

Inspected [Selected Works Tiles, frame 28:2](https://www.figma.com/design/wZSRbIZZXfUlrq902OXE2W/?node-id=28-2) through the official Figma MCP connection using the design-to-code and Plugin API skills. The current design labels node 28:4 **Featured**; that wording is retained to match Figma. Its typography is Helvetica Neue Bold, 28px with 105% line height. CASE STUDIES (28:15) uses the existing local Fira Mono Regular at 14px with 120% line height. Both are black, left-aligned, with zero added letter spacing.

The text shares a left edge 2px inside the first tile, aligned with the divider, with caption top 36px below the heading and the divider 66px below it. The divider-to-tile gap is 43px, placing the heading 109px above the first tile as in Figma. The title uses the source's 472px text box where space permits and fits narrower screens. These specifications apply on desktop and phones. The approved hero dimensions/gap, project artwork, tile sizes and columns, native divider rendering and other pages are retained. The source frame's blank hero area is not used to override the approved version 9 hero.

`Assets/figma files/home-text-v9.1-2026-11-09/inspection.json` records live node typography and geometry. Figma reports a missing Helvetica Neue Bold font on the title; the website uses its existing system-font stack and locally served Fira Mono. No new assets or dependencies are required.

Validated November 9, 2026: production build passes; **90 home-page regression checks** are validated across Chrome, WebKit (Safari's engine) and Firefox at desktop and phone sizes. The initial run passed 89 checks and exposed one immediate resize measurement taken before layout settled. That assertion now waits for settling; all 48 affected checks passed after the final spacing update. No unresolved failures, skipped or flaky checks remain. Final screenshots were reviewed in all three engines at 1440px and 390px. Chrome reports the actual fonts as HelveticaNeue-Bold and FiraMono-Regular. Typography and relative placement match the source measurements within subpixel rounding. Native Safari and real mobile hardware were not automated. `validation.json` records the detailed results and verification limits.

Historical commit/push commands for update 9.1 (already on GitHub as `a1b0060`; use the version 11 commands above for the current update):

```sh
cd "/Users/geoffgeorge/Developer/Kiana Portfolio" &&
npm run build &&
git add -- \
  README.md \
  src/components/SelectedWork/SelectedWork.css \
  tests/home-about-design.spec.js tests/hero-layout.spec.js \
  "Assets/figma files/home-text-v9.1-2026-11-09/" &&
git diff --cached --stat &&
git commit -m "Home Page text update 9.1" &&
git push origin main
```

These scoped paths exclude the unrelated `.node-version` and template-image deletions, placeholder images and personal RTF files. No commit, push or deployment is performed by this local update. After Cloudflare finishes deploying the new commit, refresh `https://www.kianageorge.com/`, verify both labels on desktop and phone, open each project tile and check the header links. Allow the Cloudflare deployment to finish before checking the live site.

## New Hero animation section update version 9 — reference

Version 9 implements `specs/changes/update 9.md` using the checked plan in `specs/changes/update-9-plan.md`. All six original files in `Assets/new hero 2/` were reviewed. The home hero now uses their four labelled close-ups, faster four-circle convergence, merged ring and gradient-line/headline reveal, with no spirograph. It starts automatically on page load, plays once and rests on its final message.

The source package includes Replay; the explicit no-controls requirement takes precedence. The runtime removes that button and its event binding. There are **no play, pause or replay controls**. The eager iframe uses the remaining 560px desktop/460px phone scene. Two minimal responsive repairs preserve the supplied font-sizing formula without clipping on narrow no-JavaScript fallbacks or after browser resizing. Artwork, copy, colors and sequence timing are preserved. The shared header, Featured cards, footer and other pages remain unchanged.

The six original source files remain intact. `public/assets/hero-v9/manifest.json` records their hashes and the generated runtime hash. Regenerate with `node scripts/import-hero-v9.mjs`. `Assets/new hero 2/implementation-notes.md` explains source review, control removal, responsive adjustments and verification. The Figma page inspection found only an empty Hero 1 and an older About/portrait Hero 1, so the specifically supplied local package is the source for this replacement.

The previous runtime, HeroSection JSX/CSS and hero test snapshots are archived outside the production build at `Assets/archived pages/hero-v7-before-v9-2026-11-09/`. The user's already-renamed original source is retained at `Assets/new hero section 1/`; its three files match the previously tracked `Assets/new hero section/` byte-for-byte. Include the old source path deletion and renamed folder together when committing.

Validated November 9, 2026: the production build passes and final regression coverage validates **385 checks**, with one existing desktop-only Obayashi geometry check skipped on mobile. The full run passed 383 checks and exposed two Firefox source-comparison failures caused by the test's synthetic clock being lost during iframe navigation. The clock was corrected; all 12 affected checks then passed across six browser configurations. No failed or flaky checks remain unresolved. Coverage includes fourteen source animation states, real-clock autoplay/reload, no controls, reduced motion, no-JavaScript fallback, responsive resizing, direct/subdirectory routes, archive integrity and existing website functionality. Desktop/phone screenshots were reviewed in Chrome, WebKit (Safari's engine) and Firefox. Native Safari and real mobile hardware were not automated. Detailed results and hashes are recorded in `Assets/new hero 2/validation.json`.

Historical commit/push commands for version 9 (already on GitHub; use the update 9.1 commands above for this change):

```sh
cd "/Users/geoffgeorge/Developer/Kiana Portfolio" &&
npm run build &&
git add -A -- \
  README.md src/components/HeroSection/ tests/ \
  public/assets/hero-v9/ public/assets/hero-v7/ \
  scripts/import-hero-v9.mjs \
  "Assets/new hero 2/" \
  "Assets/new hero section/" "Assets/new hero section 1/" \
  "Assets/archived pages/hero-v7-before-v9-2026-11-09/" \
  "specs/changes/update 9.md" specs/changes/update-9-plan.md &&
git diff --cached --stat &&
git commit -m "Replace home hero animation version 9" &&
git push origin main
```

The removed source/runtime paths intentionally record the archive and source-folder rename. These historical paths exclude unrelated `.node-version` and template-image deletions, placeholder images and personal RTF files. Keep `dist/`, `node_modules/`, browser binaries and test output untracked. Version 9 is on GitHub as `4f0572a`; the user confirmed its Cloudflare deployment completed successfully.

After the existing Cloudflare Workers Builds deployment succeeds, open `https://www.kianageorge.com/` in a fresh or refreshed tab. Confirm the sequence starts without interaction, shows the four close-ups and convergence, ends on the headline, and displays no controls. Reload to verify autoplay restarts; check phone layout, desktop-to-phone resizing and reduced motion, then verify the Featured links and four navigation destinations. The current `main` build (`npm run build`, then `npx wrangler deploy`) needs no configuration changes. The integrated production build is tested locally; live-site playback is checked after the user deploys it.

## VIDEO section changes update version 8 — reference

Version 8 implements `specs/changes/update 8.md` using the checked plan in `specs/changes/update-8-plan.md`. Official Figma MCP access and the design-to-code/Plugin API skills were confirmed with a Pro plan and Full seat. The source is [Video 2, frame 657:7](https://www.figma.com/design/wZSRbIZZXfUlrq902OXE2W/?node-id=657-7).

The live `/video/` page now uses Video 2's eight clean thumbnails, eight smaller play icons, exact visible copy, separate masks/caption artwork, source crop geometry, three 32px section headings and two native dividers. The existing VIDEO menu option, shared four-option navigation and footer are retained. Selected Features on Journalism and Selected Case Studies on UX are also 32px. The previous Video page, runtime assets/data, importer, tests and shared motion CSS reference are archived outside the production build at `Assets/archived pages/video-v6-before-v8-2026-11-09/`, with hashes for all 17 original files and rollback directions.

Linked home/UX cards, Journalism tiles and Video previews/cards share the subtle effect observed on [Apple's Mac shop](https://www.apple.com/shop/buy-mac): 1% scale, a 300ms transition and light shadow, replacing the previous perspective/tilt. Keyboard focus and press use the same feedback; reduced motion disables transforms. As explicitly confirmed, the top two Video previews animate only the image boxes while their titles remain stationary. Each play icon opens its matching preview destination, correcting copied AAPI actions in Figma. Idle surfaces keep their Figma appearance.

`Assets/figma files/video-v8-2026-11-09/` retains the complete relevant 117-node design/prototype inspection, independent geometry/text, twenty original exports, local reference, Apple motion provenance and link/test validation. Twelve unchanged runtime assets and generated content are in `public/assets/video-v8-figma/`. Regenerate them with `node scripts/import-video-v8-figma.mjs`. No temporary Figma URLs, new dependencies or hosting configuration changes are required.

All eight distinct external destinations returned HTTP 200 and exposed video content in live checks. The Corporate YouTube URL now returns public video metadata successfully. The Wix package exposes a video element hosted by video.wixstatic.com; the three article destinations contain public YouTube embeds. These live checks are recorded separately from deterministic button/preview/play-icon navigation tests.

Validated November 9, 2026: production build passed. Final regression coverage verifies **367 passing checks**, with one existing desktop-only Obayashi geometry check skipped on mobile. The full run passed 364 checks and exposed three mobile test failures caused by focus scrolling/press targeting. Those measurements were corrected. A final geometry audit also corrected the new caption SVG's global width cap; production was rebuilt, and all 18 affected geometry/interaction rechecks passed across six browser projects. No failed or flaky checks remain unresolved. Coverage includes source assets/crops/copy, all button/preview/play destinations, 32px headings, subtle hover/focus/press and reduced motion, fixed preview titles, archive integrity/build exclusion, native dividers, all shared routes and existing pages. Desktop/phone screenshots were reviewed in Chrome, WebKit (Safari's engine) and Firefox. These are browser-engine/emulated or phone-sized checks; native Safari and real mobile hardware were not automated. Detailed original/final results are in the archived `validation.json`.

To commit and push version 8:

```sh
cd "/Users/geoffgeorge/Developer/Kiana Portfolio" &&
npm run build &&
git add -A -- \
  README.md src/ tests/ playwright.config.js \
  public/assets/video-v8-figma/ public/assets/video-figma/ \
  scripts/import-video-v8-figma.mjs scripts/import-video-figma.mjs \
  "Assets/archived pages/video-v6-before-v8-2026-11-09/" \
  "Assets/figma files/video-v8-2026-11-09/" \
  "specs/changes/update 8.md" specs/changes/update-8-plan.md &&
git diff --cached --stat &&
git commit -m "Update Video page and subtle tile motion version 8" &&
git push origin main
```

The removed old asset/importer paths are included intentionally so Git records their move into the archive. These historical version 8 paths exclude unrelated `.node-version` and template-image deletions, placeholder images and personal RTF files. Keep `dist/`, `node_modules/`, browser binaries and test output untracked. Use the version 11 commands above for the current update.

After the existing Cloudflare Workers Builds deployment succeeds, check `https://www.kianageorge.com/video/`, all eight video destinations and their play icons, the 32px headings on `/journalism/` and `/ux/`, subtle hover/keyboard feedback on all linked cards, and the top two previews' stationary titles. Also check the home hero, both case studies, About+Contact, phone layouts and reduced motion. The existing `main` build (`npm run build`, then `npx wrangler deploy`) does not need configuration changes.

## Change Hero section update version 7 — reference

Version 7 implements `specs/changes/update 7.md` using the checked plan in `specs/changes/update-7-plan.md`. Official Figma MCP access and the design-to-code/Plugin API skills were confirmed with a Pro plan and Full seat. The [UX frame](https://www.figma.com/design/wZSRbIZZXfUlrq902OXE2W/?node-id=619-58) contains its introductory header and exactly two case-study tiles.

The home page now uses the supplied `Assets/new hero section/animation.html` unchanged in an eager iframe directly below the navigation, replacing the old rendered Clarifying Chaos copy and SVG. The animation plays automatically once, retains its Replay button, and shows the final headline immediately for an initial reduced-motion preference. Its own recommended 630px desktop/540px phone sizing and isolated styles are preserved. The home work heading is now Featured, with CASE STUDIES, the existing divider and both linked cards retained.

The new `/ux/` page uses Figma's exact introductory copy, fonts, desktop positions and two 577px tiles, with responsive reflow. All six original image/mask exports are byte-for-byte matches for existing home assets, so UX composes the same two card components with their 3D hover/focus and reduced-motion rules. UX in the shared menu now opens `/ux/`; the logo/name still returns home. The existing four-option navigation, footer, About, Journalism, Video and case studies remain available. Direct, reloaded, index.html and subdirectory URLs are supported. No dependencies or hosting settings changed.

`Assets/figma files/ux-v7-2026-11-08/` retains the complete relevant 49-node design/prototype inspection, independent geometry/text, original exports, asset hashes/reuse mapping, local design reference and validation. The runtime animation is `public/assets/hero-v7/animation.html`. The source UX frame has no active prototype actions; both project destinations come from the explicit version 7 requirements.

Validated November 8, 2026: production build passed. Final regression coverage verifies **349 passing checks**, with one existing desktop-only Obayashi geometry check skipped on mobile. The full run passed 348 checks and found one exact-string typography assertion: WebKit reports a nominal 50px font as 49.999992px. After changing that test to a numeric tolerance, the affected Figma typography/geometry check passed in all six browser projects. No application change was needed and no failed or flaky checks remain unresolved. Coverage includes source asset identity, Figma copy/geometry, actual hero autoplay/replay/reload and initial reduced motion, responsive layouts, tile click/keyboard/3D behavior, all shared routes and existing-page functionality. Screenshots of home and UX were reviewed at 1440px and 390px in Chrome, WebKit and Firefox; responsive assertions also cover 320, 768, 1024 and 1920px. These are browser-engine/emulated or phone-sized checks; native Safari and real mobile hardware were not automated.

To commit and push version 7:

```sh
cd "/Users/geoffgeorge/Developer/Kiana Portfolio" &&
npm run build &&
git add -- \
  README.md src/ tests/ ux/ playwright.config.js \
  public/assets/hero-v7/ \
  "Assets/new hero section/" \
  "Assets/figma files/ux-v7-2026-11-08/" \
  "specs/changes/update 7.md" specs/changes/update-7-plan.md &&
git diff --cached --stat &&
git commit -m "Change Hero section update version 7" &&
git push origin main
```

These historical version 7 paths exclude unrelated `.node-version` and template-image deletions, placeholder images and personal RTF files. Keep `dist/`, `node_modules/`, browser binaries and test output untracked. Use the version 11 commands above for the current update.

The existing Cloudflare Workers Builds connection builds `main` with `npm run build` and deploys with `npx wrangler deploy`. After it succeeds, check `https://www.kianageorge.com/` for automatic hero playback, Replay and Featured; check `https://www.kianageorge.com/ux/` directly and through the UX menu; open both project tiles and verify the logo returns home. Also check Video, Journalism and About+Contact. Test a phone layout and a reduced-motion preference. Cloudflare configuration does not need to change.

## Add Video Page update version 6 — reference

Version 6 implements `specs/changes/update 6.md` using the checked plan in `specs/changes/update-6-plan.md`. Official Figma MCP access and the design-to-code/Plugin API skills were verified with a Pro plan and Full seat. The [Video frame](https://www.figma.com/design/wZSRbIZZXfUlrq902OXE2W/?node-id=609-115) contains Corporate Video, Multimedia Journalism, and Broadcast Journalism.

The `/video/` placeholder is replaced with two featured previews and six broadcast tiles, exact source text and prototype destinations, original assets, responsive layouts, and the shared home-card 3D hover/focus effect with reduced-motion support. The existing UX, VIDEO, JOURNALISM, and ABOUT+CONTACT navigation and footer are retained. Two native CSS dividers preserve Figma's half-pixel rules in Safari/WebKit.

`Assets/figma files/video-v6-2026-11-08/` contains the 102-node design/prototype inspection, independent text and geometry fixtures, original exports, design reference, and link/test validation. Ten unchanged runtime assets and generated content are in `public/assets/video-figma/`. Regenerate them with `node scripts/import-video-figma.mjs`.

Validated November 8, 2026: production build passed; the complete six-project regression suite passed **275 checks**, with one existing desktop-only Obayashi geometry check skipped on mobile. No failed or flaky results remained. Tests cover Figma content/geometry/crops, unchanged asset hashes, all ten Video links, keyboard focus, shared 3D/reduced-motion behavior, responsive containment, visible dividers, direct/reloaded/subdirectory routes, and existing home, About, Journalism and case-study functionality. Desktop and phone screenshots were reviewed in Chrome, Playwright WebKit (Safari's engine), and Firefox. These checks use browser engines and emulated or phone-sized viewports; native Safari and real mobile hardware were not automated.

All eight distinct external destinations returned HTTP 200; seven were verified to contain public video content. The Corporate YouTube video is **private**. As explicitly requested, its exact Figma URL is retained: `https://www.youtube.com/watch?v=TxbdosIT9pM`. Change its visibility to **public or unlisted** before public deployment so visitors can watch it.

To commit and push version 6:

```sh
cd "/Users/geoffgeorge/Developer/Kiana Portfolio" &&
npm run build &&
git add -- \
  README.md src/ tests/ video/ \
  public/assets/video-figma/ scripts/import-video-figma.mjs \
  playwright.config.js \
  "Assets/figma files/video-v6-2026-11-08/" \
  "specs/changes/update 6.md" specs/changes/update-6-plan.md &&
git diff --cached --stat &&
git commit -m "Add Video Page update version 6" &&
git push origin main
```

These historical version 6 paths exclude unrelated `.node-version` and template-image deletions, placeholder images, and personal RTF files. Keep `dist/`, `node_modules/`, browser binaries and test output untracked. Use the version 11 commands above for the current update.

The existing Cloudflare Workers Builds connection builds `main` using `npm run build` and deploys with `npx wrangler deploy`. After it succeeds, check `https://www.kianageorge.com/video/`, all eight preview destinations, the four navigation options, and the existing case studies. No hosting configuration changes are needed.

## Add Journalism Page update version 5 — reference

Version 5 follows `specs/changes/update 5.md` and the checked plan in `specs/changes/update-5-plan.md`. Figma MCP access and the design-to-code/Plugin API skills were verified with a Pro plan and Full seat. The source [Journalism frame](https://www.figma.com/design/wZSRbIZZXfUlrq902OXE2W/?node-id=607-7) contains Selected Features and four tiles.

The shared header now uses UX, VIDEO, JOURNALISM, and ABOUT+CONTACT, retains the existing logo/name, and removes the header descriptor and Social Media option. UX opens the home page, Journalism opens `/journalism/`, Video opens the `/video/` placeholder, and About+Contact retains `/about/`. The footer is reused unchanged. The hero's previous desktop position is preserved after replacing its dependency on the removed descriptor.

Journalism uses the four original PNGs and four original SVG masks, exact Figma text/styles/crops, a two-column desktop layout, and a single column on phones. The tiles reuse the home cards' 3D hover/focus effect and reduced-motion handling. All four prototype actions open their exact Figma destinations in new tabs without an opener. As explicitly approved, these destinations are one PDF and three articles, rather than four videos; all returned HTTP 200 in independent live checks.

`Assets/figma files/journalism-v5-2026-11-08/` retains complete relevant design/prototype settings, independent geometry and text fixtures, original assets, the source reference with local URLs, hero baseline measurements, and link/test validation. `public/assets/journalism-figma/manifest.json` records the dimensions and SHA-256 hashes of the eight unchanged runtime assets. Regenerate them with `node scripts/import-journalism-figma.mjs`. The two new static entries are generated before dev/build and work on direct loads, reloads, `index.html` URLs, and deployments below a subdirectory.

Validated November 8, 2026: production build passed; the complete six-project browser suite passed **233 checks**, with one existing desktop-only image geometry check skipped on mobile. No failed or flaky results remained. Tests cover source geometry/assets, all four navigation destinations and prototype actions, keyboard focus, 3D/reduced-motion behavior, hero animation/layout, About/resume/LinkedIn, both case studies, dividers, the scrolling Careers laptop, direct routes and subdirectory deployment. Journalism content geometry matches the Figma reference within one pixel. Desktop and phone screenshots were inspected in Google Chrome, Playwright WebKit (Safari's engine), and Firefox. These are browser-engine/emulated or phone-sized checks; native Safari and real mobile hardware were not automated.

To commit and push this version 5 update:

```sh
cd "/Users/geoffgeorge/Developer/Kiana Portfolio" &&
npm run build &&
git add -- \
  README.md src/ tests/ journalism/ video/ \
  public/assets/journalism-figma/ \
  scripts/import-journalism-figma.mjs scripts/scaffold-project-pages.mjs \
  vite.config.js playwright.config.js \
  "Assets/figma files/journalism-v5-2026-11-08/" \
  "specs/changes/update 5.md" specs/changes/update-5-plan.md &&
git diff --cached --stat &&
git commit -m "Add Journalism Page update version 5" &&
git push origin main
```

These historical version 5 paths exclude unrelated `.node-version` and template-image deletions, placeholder images, and personal RTF files. Keep `dist/`, `node_modules/`, browser binaries, and test output untracked. Use the version 11 commands above for the current update.

The existing Cloudflare Workers Builds connection builds `main` using `npm run build` and deploys with `npx wrangler deploy`. After the build succeeds, check `https://www.kianageorge.com/journalism/` and `https://www.kianageorge.com/video/`, the four header links, the four external tile links, and both existing case studies. Cloudflare configuration does not need to change for these static routes.

## Run locally

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Open **http://127.0.0.1:5173**. To create and preview the production build:

```sh
npm run build
npm run preview
```

The production output is in `dist/`. Its relative asset paths support hosting at a domain root or under a subdirectory. Upload the contents of `dist/` to a static host when ready.

## Publish through GitHub and Cloudflare Workers

The current Cloudflare deployment uses **Workers Builds**: it runs `npm run build`, followed by `npx wrangler deploy`. The root `wrangler.jsonc` configures an assets-only Worker named `kiana-portfolio` and uploads the built website from `dist/`. No Worker script or Cloudflare Vite plugin is required. The `auto-trailing-slash` HTML setting serves nested project entries such as `/projects/pointly/` directly, including on reload.

In the Cloudflare dashboard, open **Workers & Pages → kiana-portfolio → Settings → Build**, and use these settings:

| Setting | Value |
| --- | --- |
| Connected repository | `geoffageorge/kiana-portfolio` |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | Repository root (leave blank) |
| Node version | `22.16.0` (already detected in the build log) |

Commit `wrangler.jsonc` along with the source changes and push to `main` to trigger a new build. Re-running the failed deployment's old commit will not include the new configuration. Keep the Wrangler `name` identical to the Cloudflare Worker name. See Cloudflare's [Workers build configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) and [static HTML routing](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/) documentation.

For a local deployment check that does not publish anything:

```sh
npm run build
npx wrangler deploy --dry-run
```

The October 4, 2026 log shows a successful Vite build, followed by `Error parsing file: /opt/buildhome/repo/vite.config.js` during Wrangler deployment. Without a Wrangler configuration, the deploy tool attempted to inspect the Vite configuration. The explicit assets configuration avoids that detection step and publishes the existing static build.

## Alternative: Cloudflare Pages (the Zen Tea workflow)

This follows the workflow documented in `Green_Tea/zen-tea-v2/README.md`: push the source repository to GitHub, then connect it to Cloudflare Pages Git integration. Commit `src/`, `public/` (including all artwork and the GIF), the package files, and configuration. Keep `node_modules/`, `dist/`, and browser test output out of Git; Cloudflare installs dependencies and builds the website from source. These Pages settings are an alternative to the current Workers deployment.

Create a new repository such as `geoffageorge/kiana-portfolio`. In the [Cloudflare dashboard](https://dash.cloudflare.com/), choose **Workers & Pages → Create application → Pages → Connect to Git**, then select the repository.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | `Vite` (or use the explicit settings below) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Leave blank |
| Node version | `22.16.0`, set with the `NODE_VERSION` build environment variable if needed |
| Environment variables | None required |

Select **Save and Deploy**. Cloudflare gives the project a `pages.dev` URL and automatically republishes changes pushed to `main`. Refer to the official [Git integration guide](https://developers.cloudflare.com/pages/get-started/git-integration/) and [build environment documentation](https://developers.cloudflare.com/pages/configuration/build-image/) for the current dashboard and version settings.

## File structure

```text
src/
  App.jsx                       Page composition and dialog content
  main.jsx                      React entry point
  data/
    site.js                     Brand, hero, email, résumé, LinkedIn
    heroArtwork.json            Saved width, viewBox, and movement defaults
    projects.js                 Home page cards and case-study links
    projectRoutes.js            Project slugs and page metadata
    caseStudies/
      template.js               Reusable six-section template factory
      pointly.js                Point.ly content, captions, and image mapping
      index.js                  Project data registry
  lib/urls.js                   Links and assets on nested pages
  pages/AboutPage.jsx           Full About+Contact page from Figma frame 522:265
  pages/CaseStudyPage.jsx        Shared project page composition
  pages/PointlyCaseStudyPage.jsx Point.ly layout matching Figma frame 90:18
  pages/ObayashiCaseStudyPage.jsx Complete Obayashi case study from Figma frame 420:76
  data/caseStudies/obayashi_old.js Preserved original Obayashi placeholder
  styles/global.css             Design tokens, fonts, shared rules
  styles/case-study-theme.css    Local fonts shared by case studies and header
  components/                   Each folder contains JSX and its CSS
    Logo/                       Supplied Ki Logo, at the original displayed size
    BrandName/                  Name and UX design descriptor
    SiteHeader/                 Sticky logo, name, and navigation bar
    Navigation/                 UX, Video, Journalism and About+Contact links
    HeroSection/                Supplied version 7 animation embed
    HeroArtwork/                Retained legacy SVG reference, no longer rendered
    SectionHeading/             Reusable title and subtitle
    ProjectCard/                Figma artwork layers and linked project tiles
    SelectedWork/               Heading and two-column project grid
    SiteFooter/                 Black footer, brand, and contact links
    Modal/                      Accessible image and project dialogs
    CaseStudyHero/              Project summary, facts, and hero image
    CaseStudyNavigation/        Section navigation
    CaseStudySections/          Six independent section components
    CaseStudySection/           Consistent section layout and content blocks
    CaseStudyGallery/           Images, stage labels, and captions
    CaseStudyCards/             Personas, insights, and comparison cards
public/assets/
  favicon.svg
  brand/                        Transparent six-shape Ki Logo PNG
  hero/                         Previous GIF and poster (unused by the hero)
  projects/                     Four original SVG placeholder images
  pointly/                      21 original images extracted from the source
  pointly-2/                    Original MVP screenshots and preserved earlier assets
  pointly-figma/                50 unchanged layer exports and their provenance manifest
  obayashi/                     Archived PNG-based research exhibits
  obayashi-figma/                40 unchanged Figma exports, crop/text/layer manifest
  fonts/                        Local case-study fonts and their OFL licenses
projects/                       Static HTML entries for each project page
pointly project/                Archived source, extracted study, and assets
scripts/generate-assets.py       Optional artwork regeneration
scripts/import-pointly.py        Source archive and image extraction
scripts/import-pointly-design.py  Extracts artwork from the pointly_2 Figma PNG
scripts/import-pointly-figma.py   Copies the layer exports without changing image bytes
scripts/scaffold-project-pages.mjs  Generates page entries before dev/build
tests/portfolio.spec.js          Browser smoke checks
tests/hero-animation.spec.js     Original animation comparison and sticky header checks
tests/hero-layout.spec.js        Fixed framing, responsive placement, colors, and transparent logo checks
tests/hero-canvas.spec.js        Canvas containment and removal of temporary inspection UI
tests/pointly-design.spec.js     Source-pixel, typography, color, geometry, and responsive checks
Assets/clarifying-chaos-solid-colors.html  Original animation reference
specs/                          Original specifications, preserved
Design Template/                Original design reference, preserved
```

## Replace prototype content

- Edit `src/data/site.js` for branding, telephone, contact email, résumé, and LinkedIn destinations. The approved email is `kikig6204@gmail.com`; the new Figma phone is `650-817-5454`. Version 9 hero copy and motion come from `Assets/new hero 2/`; regenerate its control-free runtime with `node scripts/import-hero-v9.mjs`. UX introductory copy is in `src/data/ux.json`.
- Resume opens `public/assets/kiana-george-resume.pdf` in a new tab. It is an unchanged copy of `Assets/Kiana George Resume.pdf`.
- LinkedIn opens `https://www.linkedin.com/in/kiana-george-75b061209/` in a new tab from the About page.
- Put real project artwork in `public/assets/projects/`, then edit each record in `src/data/projects.js`. Replace its title, image, alt text, category, status, and description.
- Each card has a `slug` and `caseStudyUrl` pointing to its project page. Obayashi and Point.ly have dedicated case studies; the archived and reserved pages use the reusable template with labeled placeholder content.
- Only Obayashi and Point.ly appear on the home page. Project 03 and Project 04 remain defined with `showOnHome: false` in `src/data/projects.js`; their project pages and assets are retained. To add the next project, update Project 03's card details and case-study content, then set `showOnHome: true` to display its tile again.
- The current Figma biography is in `src/data/about.js` and rendered by `src/pages/AboutPage.jsx`; the portrait retains its original image, updated crop, rotation, and circular SVG mask.

The hero renders the native SVG from `Assets/clarifying-chaos-solid-colors.html` in `HeroArtwork.jsx` with scoped animation styles in `HeroArtwork.css`. It preserves the five moving labels, 10-second CSS cycle, 25 rotating spirograph ellipses with 12–16-second SVG animation cycles, and the final glowing outline and “Clarity” text. The four ring colors are `#9cbabc`, `#e5ef18`, `#afddb1`, and `#5fd1d3`; the spirograph and final outline use the same palette. It starts automatically and loops continuously. Reduced-motion visitors see the static final circle and labels. The SVG has a transparent background. Its final glowing circle uses native SVG arcs and a blur filter, replacing absolutely positioned HTML inside `foreignObject` that Safari can render in the wrong location. A scene clipPath, hidden SVG overflow, and a contained figure keep every drawing layer within the hero canvas.

All page backgrounds use `--color-page: #fff` in `src/styles/global.css`. Select Work now follows Figma's updated **Selected Works Tiles** frame (`28:2`): Obayashi's staircase tile is first, and the blue Point.ly laptop tile is second. Each tile has a 577px square reference size, 16px corner radius, and overlaid index, title, caption, short divider, and role list. The desktop gap is 27px; tiles stack on phones. The black 0.5px rule above them uses a native CSS border to remain visible in WebKit. The separate source image, laptop, webpage, and SVG mask exports are retained in `public/assets/home-figma/`. The frame's obscured duplicate labels and old footer artwork remain archived. The CASE STUDIES subtitle follows the current 18px Fira Mono setting.

**Overall Kiana website updates version 4** implements `specs/changes/update 4.md` using the Figma MCP connection, inspected October 22, 2026. The Figma connection was verified with a Pro / Full seat. The source file is `wZSRbIZZXfUlrq902OXE2W`. Exact current references and frame geometry are archived in `Assets/figma files/overall-website-v4-2026-10-22/`. `public/assets/website-v4-figma/manifest.json` records downloaded source assets, dimensions, SHA-256 values, and reuse of unchanged existing exports. Download URLs are replaced with local paths; original assets are not recompressed or edited.

About+Contact remains a full page at `/about/`. It follows the updated **About -NEW** frame (`522:265`, 1440 × 1204): a 626px biography column, 16px/26px Inter body, 36px/44px heading, updated 269px portrait crop, contact details alongside the portrait, and a full-width photo banner. Both overlapping portrait source layers and the banner's original SVG mask are retained. Contact uses `kikig6204@gmail.com` and `650-817-5454`, with `mailto:` and `tel:` links. Resume opens the supplied PDF and LinkedIn opens the existing profile in a new tab. The buttons retain the `#828a8b` hover/focus color. Layouts stack on smaller screens and preserve direct links, reloads, and subdirectory deployment.

Navigation is **Work / About+Contact** on every page. The hover underline now belongs to the text label, positioned 4px below its line box. Previously it was positioned 6px above the link's bottom edge, and the case-study headers' zero vertical padding moved it into the letters. Header positioning and the existing image-enlargement dialogs are retained.

The global footer follows Figma **Footer Revised** (`523:49`, 1440 × 234): slate `#3c444b`, a native 57 × 38px SVG logo, white Fira Mono brand text, and a two-line LET’S CONNECT link. The link changes to `#C5CDCE` on hover/focus and opens `/about/`. Older footer labels covered by the revised background are excluded from the rendered page. The earlier four source assets remain archived with their native dimensions and checksums in `public/assets/website-v2-figma/manifest.json`; complete frame settings, text runs, image transforms and local-path references are archived in `Assets/figma files/overall-website-v2-2026-10-21/`.

The 11 unchanged Figma exports and checksums are recorded in `public/assets/home-figma/manifest.json` and `public/assets/about-figma/manifest.json`. Complete frame metadata and generated reference layouts, with download URLs replaced by local paths, are archived in `Assets/figma files/home-about-2026-10-19/`. Figma reports Helvetica Neue Bold as missing on Select Work's heading; the existing Helvetica Neue / Helvetica / Arial system stack is retained. Inter and Fira Mono are served locally through `src/styles/portfolio-content.css`.

On devices with a mouse or trackpad, project tiles rise 8 pixels and tilt 2 degrees with a soft shadow on hover. Keyboard focus gives the tile the same lift while retaining the visible focus outline. The new tiles keep their image crops fixed. Touch devices keep the static layout; reduced-motion preferences disable the transforms while retaining the shadow cue.

Every header variant and the footer now use the same Figma SVG logo, `public/assets/brand/ki-logo-v4.svg`, whose small upper-right half circle is `#EFDD12`. The source already contains that requested color. Its 57 × 38 root dimensions and all six paths are unchanged. The default header keeps its established 54 × 36 desktop / 45 × 30 phone display size; case-study headers and the footer retain 57 × 38. Earlier logo files remain archived.

The shared header stays at the top while scrolling, with a translucent frosted-glass layer that blurs content behind the sharp navigation text. The glass fades to transparent along its lower edge so scrolling content passes smoothly behind it. Its measured height offsets anchor links and the desktop case-study sidebar so content stays visible below it. All fonts are local files or system fallbacks, with no remote font requests.

## Hero artwork placement

`src/data/heroArtwork.json` and `Assets/heroArtwork-1.json` contain the fixed settings: viewBox `50 0 1000 900`, maximum width 960 pixels, horizontal/vertical ring offsets of 200/200 SVG units, and 60% label spread. All visitors use these settings; the former adjustment controls, browser overrides, and local save endpoint have been removed. Keep both JSON files synchronized when changing future published settings.

The 200/200-unit offsets spread the four rings around the center during the opening phase. The chosen 1000 × 900 viewBox provides additional room on the right. The original animation timings and indefinite repeat behavior remain intact.

On desktop (1024 pixels and wider), the canvas's left edge aligns with the first S in the header's INSIGHTS. The Clarifying Chaos heading and description move together using `copyPlacement.y: -26.7`, shifting the text block 26.7 pixels above its original heading-centered position. `placement.x` defaults to 0 pixels of horizontal shift from the S anchor. `placement.y` defaults to a 20-pixel gap below the navigation bar. Measurements update on resizing without changing when the sticky header is scrolled. The canvas shrinks to the available page width and occupies normal grid space, keeping Select Work below it. On phones and tablets, the heading and artwork stack with a gap to preserve legibility.

## Hero artwork settings

The temporary canvas border, center lines, and Hero canvas inspector have been removed. Run `npm run dev`, then open **http://127.0.0.1:5173/** to view the saved animation. To adjust its settings in the future, edit both JSON files below and reload the preview.

| Setting in `src/data/heroArtwork.json` | Saved value | Effect |
| --- | --- | --- |
| `placement.x` | `0` px | Shift the canvas from the S anchor; negative moves left, positive moves right. On desktop its width adapts to the remaining page space. |
| `placement.y` | `20` px | Gap below navigation; increasing it moves the canvas and centered heading down. |
| `copyPlacement.y` | `-26.7` px | Desktop vertical shift of the Clarifying Chaos heading and description together; negative moves up, positive moves down. |
| `maxWidth` | `960` px | Maximum rendered canvas width, capped by the available page width. |
| `viewBox.x` | `50` SVG units | Internal frame's left coordinate; increasing it shifts the drawing left within the canvas. |
| `viewBox.y` | `0` SVG units | Internal frame's top coordinate; increasing it shifts the drawing up within the canvas. |
| `viewBox.width` | `1000` SVG units | Internal horizontal drawing area; increasing it reveals more and scales the drawing down at the same canvas width. |
| `viewBox.height` | `900` SVG units | Internal vertical drawing area; increasing it makes the rendered canvas taller at the same width. |
| `movement.x` / `movement.y` | `200` / `200` SVG units | How far the circles spread horizontally and vertically during the cycle. |
| `movement.labelSpread` | `60` percent | Scale of the labels' movement offsets. |

Desktop position is calculated in `HeroSection.jsx`: left = page-container left + measured S anchor + `placement.x`; top = navigation bottom + `placement.y`. The height is rendered width × viewBox height ÷ viewBox width. The heading's vertical center follows the canvas's midpoint plus `copyPlacement.y`; the description moves with it. Below 1024 pixels, the canvas stacks beneath the text and desktop position offsets are ignored.

The saved viewBox ends at x=1050 (left 50 + width 1000). The original full framing is `0 0 1200 900`. The tests sample ring boundaries including their strokes, labels, and spirograph through the cycle. Changing the frame width preserves the choreography; reducing circle offsets or label spread changes the movement. Shifting `viewBox.x` alone can trade right-side clipping for left-side clipping. The chosen 0-pixel placement separates the frame from the text so INSIGHTS stays clear of the heading during the cycle.

The temporary text-alignment line and controls have been removed after saving the chosen -26.7-pixel offset. The normal local preview at **http://127.0.0.1:5173/** now uses that position; old `?heroAlign=1` URLs show the same clean page. To change the position again, edit `copyPlacement.y` in both saved JSON files.

## Project pages and reusable template

Open `/projects/obayashi/` and `/projects/pointly/` for the current case studies, `/projects/obayashi_old/` for the original Obayashi placeholder, or `/projects/template/` for the six-section template preview. The home page shows Obayashi and Point.ly; reserved Project 03 and Project 04 tiles are hidden until their content is ready. Pages retain the sticky glass header and shared footer. Both Figma case studies use their inspected logos, spacing, and Fira Mono, with Work / About+Contact navigation shared by every page. The brand returns home, and the Work menu returns to selected work. Exhibit images can be enlarged in an accessible dialog or opened at full size.

The reusable template's six modules are **About**, **Deliverable**, **Completed**, **User Persona**, **Research**, and **Design Evolution**, in that order. Each has its own component in `src/components/CaseStudySections/` and uses the shared section layout. The template supplies placeholder text and imagery for all six. Point.ly now has its own layout in `PointlyCaseStudyPage.jsx` so the supplied redesign does not change other project templates.

Point.ly now follows the October 22, 2026 revision of the directly inspected Figma frame `90:18` (“Pointly Case Study 2”) in `wZSRbIZZXfUlrq902OXE2W`. Its desktop reference is 1440 × 10571, with 1200-pixel content and 120-pixel outer margins. `Assets/figma files/pointly-frame-90-18-2026-10-19.json` preserves the updated geometry, layer mapping, source hashes, and inspection limits. The original inspection remains in `Assets/figma files/pointly-frame-90-18.json`. CSS grid and normal document flow implement the layout; overlapping art uses local positioning. The version 4 `pointly-design.json` records every current image slot, crop transform, text node and section position. The current page renders the original high-resolution image fills through their inspected crops and SVG masks, replacing flattened old exports at runtime. All 50 original PNG/SVG exports remain archived unchanged in `public/assets/pointly-figma/`; the four section-divider SVGs now have native CSS border replacements. Its manifest records source paths, hashes, dimensions, and original layer IDs; regenerate those original exports with `python3 scripts/import-pointly-figma.py`. The revision manifest in `public/assets/pointly-figma-update/` maps reused assets to their current Figma layer IDs and positions. The page renders one Methods column, as approved, and excludes competitor drafts outside the selected frame.

Point.ly uses the inspected Inter body/headings, Fira Mono labels/navigation, Instrument Sans palette labels, and Poppins type samples. Normal, medium, bold, and italic text ranges are separate HTML elements. The last specimen is labeled “Inter Bold Italic” but uses normal bold in the Figma layer; the implementation preserves that supplied style. Fonts are hosted locally from the official [Google Fonts repository](https://github.com/google/fonts), with their OFL licenses under `public/assets/fonts/`. The page makes no external font requests. Exact colors include blue `#88cffd`, lime `#e7ef52`, and card gray `#f7f7f7`. The Point.ly header retains Fira Mono and uses the shared version 4 SVG logo.

The horizontal lines in the live Figma frame “Pointly Case Study 2” (`90:18`) were re-inspected for the Safari fix. `public/assets/pointly-figma-update/dividers.json` records the five black 0.5-pixel dividers: Project Details (`101:3`, Line 61, 1200 px), Interviews (`143:16`, Line 69, 892 px), Research (`143:18`, Line 70, 892 px), Design (`163:12`, Line 71, 892 px), and What I Learned (`413:11`, Line 72, 892 px). These render as native CSS top borders using the inspected widths and offsets, matching the Obayashi fix. The two 63-pixel, 1-pixel-stroke Goals connectors (`130:33`, `130:34`) retain their original SVGs. The original five divider SVGs stay archived, including the short Project Details SVG that WebKit cannot decode.


“From Research to High-Fidelity Prototype” retains all three screens and captions originally supplied in `Assets/pointly_2/MVP Section.png`. The October revision uses the unmodified high-resolution Figma originals in `public/assets/pointly-figma-update/`: `connected-wallet.png`, `recommended-stays.png`, and `stay-details.png`. That folder also contains the Figma project-details divider. Its manifest records source hashes and dimensions; the earlier template copies remain archived in `public/assets/pointly-2/`. The three rows are Rewards Dashboard, Personalized Recommendations, and Property Detail, with the exact descriptions to the right on desktop and below the images on phones. Captions use local Inter at 15 px with 24 px line height and 0 letter spacing, with bold labels and regular body text. The revision updates section spacing, heading sizes, the visual-identity and MVP introductions, and the three Reflection paragraphs with bold lead-ins. The gallery occupies normal document flow, followed by “What I Learned.” Product screenshots and research exhibits open in the existing accessible image dialog. The shared contact footer and return-to-work link remain available.

Obayashi follows the directly inspected October 19, 2026 Figma frame `420:76` in `wZSRbIZZXfUlrq902OXE2W`. The reference is 1440 × 12278 with 1200-pixel content, 120-pixel side margins, a 12-column grid and 24-pixel gutters. It includes five project-detail columns, Home/Markets hero screens, the challenge, four green guiding principles, competitive benchmarking, four website-audit findings, priorities and strategy, stakeholder research, a quote, storyboard and brand imagery, sketches and wireframes, final designs, outcomes and reflection. `Assets/figma files/obayashi-inspection-2026-10-19/` retains the exact text, styles, geometry, image fills, constraints, masks, effects, exports and source assets. The original inspection remains intact. The approved revision is saved in `Assets/figma files/obayashi-update-2026-10-19/`, including the current 190-node snapshot, an object-by-object comparison, and seven original SVG exports for the revised dividers, masks, and 35-pixel audit icon. All 24 raster sources are unchanged. The 41 reference PNG/SVG assets in `public/assets/obayashi-figma/` combine those updated exports with the unchanged originals; the manifest records their SHA-256 values, source paths, layer IDs, crop geometry, and seven individually identified dividers. Regenerate using `python3 scripts/import-obayashi-figma.py` (Python standard library only). The older PNG-based assets remain archived.

The approved editorial changes keep Obayashi numbered `01 /` to match its home tile, render one Methodology label, and repair the forced break inside “relevant.” Body/headings use local Inter; labels/navigation use local Fira Mono. Exact colors include slate `#3a4855`, green `#0ba147`, lime `#e7ef52`, and label gray `#60676c`. The six section links stay 24 pixels beneath the glass header on desktop and wrap above the content below 1024 pixels. All seven black section dividers use native CSS top borders, requesting Figma’s 0.5-pixel stroke weight and retaining each line’s width and offset, including the 1200-pixel Project Details rule and six 892-pixel section rules. Browsers may snap that border to one pixel on a 1x display. The two original divider SVG exports remain archived for provenance but are not embedded: WebKit fails to decode their intrinsic heights below one pixel, while Chrome loads them. Native borders avoid that Safari rendering failure and keep the lines visible. The revision updates the Project Details labels to 12 pixels, the hero Home crop, 202 × 200 guiding-principle cards, competitive matrix and interview montage masks, audit icons and text alignment, Key Decision width, storyboard spacing, design heading, and outcomes/reflection spacing. The actual Figma timeline is 10 months. The four revised outcome bullets and implementation-status paragraph come directly from Figma; the status explicitly states that usability and engagement impact has not yet been measured. Outcomes and reflection come from the live frame; no new results or metrics were invented. The original placeholder remains at `/projects/obayashi_old/`. Obayashi's home tile opens `/projects/obayashi/`. Its sentence-case summary is “Aligning teams, audiences, and priorities into a unified experience”; the final version 4 tools list is Figma and Claude, following the user’s content correction and removing Wix and Mobirise. Project Details uses the current deliverable, timeline, and methods. The user’s final contribution text replaces the Figma placeholder: Project Lead, UX research, Product Strategy, Interface Design, and Visual Identity. Both columns retain the shared Project Details body typography and the existing gap before the hero image. Its ending contains only “Next Project: Point.ly,” linking to `/projects/pointly/`.

`src/components/CareersLaptop/CareersLaptop.jsx` preserves the original laptop PNG and places the unmodified image from the updated `Careers 2` frame (`563:7`, child `555:30`) inside the screen. Its source frame is 658 × 2949 and its downloaded raster is 914 × 4096. The source display rectangle is `(180, 37, 1604, 1039)` within the 1964 × 1196 image. A clipped browser surface preserves the original bezel, camera notch and base. The page scrolls upward over a 48-second cycle, holds at the top and bottom, then fades briefly to reset. ResizeObserver calculates travel from the full page height and visible screen height, so the final footer appears without empty space. It starts automatically when visible, pauses off-screen or in a hidden tab, and displays a static preview for reduced-motion visitors. The Careers caption and the laptop's original desktop placement are retained. The approved final version displays no Pause/Play or full-page enlargement controls beneath the laptop; the automatic scrolling and loop timing remain unchanged.

### Deploy the Point.ly rounded shadows and third Goals circle placement through GitHub

The previous Point.ly opening-screen alignment correction (`494bdac`) is already committed on `main` and synchronized with `origin/main`. This follow-up bundles the three smaller screen shadows with the vertical text placement inside the third Goals circle, plus the regression check and Figma inspection notes.

The three screens in the second blue container now cast shadows from their rounded PNG alpha edges instead of rectangular button boxes. Image sizes, captions, and hover/enlargement behavior are retained.

Only the BUILD CONFIDENCE circle's vertical text placement changes. Its two-line heading is centered at 69px below the circle's top, and its description begins 103px below the top, matching the current Figma nodes `130:31` and `130:30` within circle `128:21`. The first two circles retain their previous text positions; no shared alignment is imposed across the three circles. Fonts, colors, line breaks, circle geometry, and horizontal positions are retained. `Assets/figma files/pointly-consistency-2026-10-27/third-goal-inspection.json` records the independent source geometry used by the responsive regression check, and `inspection.md` explains the derivation. No public assets are replaced.

The opening “Your points. More possibilities” screen now meets the blue panel’s bottom edge exactly, with no blue strip below its white edge and no bottom shadow. The panel clips painted overflow at that boundary, preserving Figma’s side shadow. Its source image and SVG mask remain unchanged. This supersedes the previous 16px clearance and matches the directly re-inspected Figma placement at desktop and smaller viewport sizes.

The next three screens use captions from Figma **Pointly Captions 1** (`462:26`), inspected October 27, 2026:

- Personalized Stay Recommendations (`462:22`)
- AI-Assisted Transfer Recommendations (`462:23`)
- Redemption Tips & Alerts (`462:24`)

They use black Inter Semi Bold (600), 15px type, 22px line height, zero letter spacing, and left alignment. Each caption sits 14px below its image with a 4px left inset, matching the source coordinates. The three images retain their desktop positions; the second column differs by less than one pixel because of grid rounding. The blue panel grows when captions wrap on tablets, and the three cards stack below 768px to preserve readable type. The source frame’s extra trailing blank line in the middle caption is omitted.

`Assets/figma files/pointly-captions-2026-10-27/` preserves the caption text/styles/positions and generated references with local asset paths. `Assets/figma files/pointly-alignment-2026-10-27/inspection.md` records the new alignment inspection: at the 1440px reference width, the blue panel and opening screen mask both end at y1258. The two top-screen images and their two masks were downloaded again and verified against the existing source hashes; no new public assets are needed.

The previous caption revision passed 191 checks, with one desktop-only geometry check skipped on mobile. The alignment correction restores the strict opening-screen y-coordinate comparison against Figma and updates the responsive check to require zero bottom clearance, clipping of painted overflow, and no bottom border.

Validated October 27, 2026: the previous opening-screen alignment correction passed the production build and all 76 affected geometry, caption, asset, navigation, and responsive regression checks. Desktop and phone screenshots confirmed matching bottom edges with no shadow beneath that panel.

Validated October 27, 2026: the final bundle passes the production build and all 76 affected regression checks, with no failures, skips, or flaky results. Chrome, WebKit (Safari’s engine), and Firefox desktop/phone screenshots confirm the third-circle placement and rounded shadows. The heading center is within 0.02px of the inspected 69px anchor and the description starts at 103px; responsive checks also cover 320px, 768px, and 1024px widths and preserve the first two circles' prior offsets. Phone checks use emulated or phone-sized viewports, rather than real mobile hardware. No commit or push has been made for this bundle.

To push both the rounded shadows and third-circle placement:

```sh
cd "/Users/geoffgeorge/Developer/Kiana Portfolio" &&
npm run build &&
git add -- \
  README.md \
  src/pages/PointlyCaseStudyPage.css \
  tests/version4.spec.js \
  "Assets/figma files/pointly-consistency-2026-10-27/" &&
git diff --cached --stat &&
git commit -m "Round Pointly screen shadows and match third Goals circle to Figma" &&
git push origin main
```

These paths exclude unrelated `.node-version` and template-image deletions, personal RTF files, and placeholder images. Keep `dist/` and `node_modules/` ignored; Cloudflare builds from committed source. No commit, push, or production deployment is performed by this local implementation task.

The existing remote is `https://github.com/geoffageorge/kiana-portfolio.git`. Its Cloudflare Workers Builds configuration uses production branch `main`, build command `npm run build`, deploy command `npx wrangler deploy`, and the repository root. After pushing, check the configured Cloudflare build, then reload `https://www.kianageorge.com/projects/pointly/` and verify both blue panels, all three captions, image enlargement, and navigation on desktop and phone widths. Browser automation uses Chrome, Playwright WebKit (Safari’s engine), and Firefox; phone tests use emulated or phone-sized viewports, rather than real mobile hardware. The live Cloudflare connection is not changed by this source update.

To add another case study:

1. Add its `{ slug, title, description }` to `src/data/projectRoutes.js`. Page entries are generated automatically before `npm run dev` and `npm run build`.
2. Update the reserved Project 03 card in `src/data/projects.js` and set `showOnHome: true`, or add a new card using `assetUrl()` for imagery and `projectUrl(slug)` for its link. Do the same for Project 04 when needed.
3. Start with `createProjectTemplate({ slug, title, number, image, imageAlt })` from `src/data/caseStudies/template.js`, then replace the six sections with the project's content.
4. Register that data in `src/data/caseStudies/index.js`. The shared page needs no layout changes.

Sections accept `text`, `list`, `cards`, `quote`, and `gallery` blocks. Gallery images have `src`, `alt`, optional `width`/`height`, `caption`, and `stage`. Cards support `title`, `body`, `quote`, and `attribution`. Optional sections use the same renderer and can be added to the `sections` array.

For future projects, useful additions are a project overview (role, team, timeline, scope), product strategy, outcomes with measured results when available, reflection and next steps, and a live prototype link when one is provided. The current Point.ly source does not include a working external prototype URL or quantified impact metrics.

The original shareable file is copied byte-for-byte into `pointly project/index.html`. `pointly project/case-study.html` extracts the earlier Point.ly case study with local image files. Its manifest records original image positions, alt text, dimensions, and checksums. Those earlier images remain archived in `public/assets/pointly/` and the earlier content in `src/data/caseStudies/pointly.js`; the active Point.ly route uses the new design. The archived source HTML pages are not part of the production site.

The build includes a real `index.html` under `/about/` and every project path, so direct links and reloads work on static hosts without a special SPA redirect. Relative asset paths and `src/lib/urls.js` support publishing the entire `dist/` folder at the domain root or below a directory. `useInitialHashNavigation.js` scrolls incoming fragment links after React, lazy content and fonts are ready, so Work returns directly to `/#work` from project pages and shared section links open at the correct heading.

## Verification

```sh
npm test
```

To run the same checks against the built website:

```sh
npm run build
PORTFOLIO_TEST_TARGET=production npm test
```

Browser checks use locally installed Google Chrome. If Chrome is unavailable, install Playwright Chromium (`npx playwright install chromium`) and remove `channel: 'chrome'` from the Playwright configuration. Tests cover media loading, the two visible project tiles, shared navigation and dialogs, project links and reloads, imported asset hashes and usage, image enlargement, the archived Obayashi page, the reusable template, keyboard focus, animation startup and looping, reduced motion, fixed hero artwork settings, transparent logo pixels, and responsive overflow. Obayashi's desktop raster placements, updated guiding-principle cards, audit icons, Key Decision panel, outcomes, reflection and all seven dividers are checked against the independently inspected revision geometry. Every divider is checked for a visible native CSS border, its Figma stroke setting, width and offset on desktop and mobile. Its laptop checks cover screen containment, upward scroll, the loop boundary, absence of playback/enlargement controls, off-screen pausing and automatic resumption, and reduced motion. Existing hero checks compare rendered motion with the original animation; shared-header checks cover all project routes.

To check both case studies’ Safari divider regressions with WebKit, install the optional browser once, then run the focused check:

```sh
npx playwright install webkit
PORTFOLIO_TEST_TARGET=production PORTFOLIO_TEST_WEBKIT=1 npx playwright test --project=safari-webkit --grep "section dividers"
```

The version 2 checks verify all 11 archived exports and four revised assets, the updated biography and portrait geometry, full-page About routing/reloads, footer placement, grey rollover states, underline clearance below the text, phone/email actions, PDF delivery, new-tab destinations, responsive layout, and subdirectory asset/link resolution. Run them with the same optional WebKit browser:

```sh
PORTFOLIO_TEST_TARGET=production PORTFOLIO_TEST_WEBKIT=1 npx playwright test --project=safari-webkit tests/home-about-design.spec.js
```

The generated artwork is already included; Python is not needed to run or build the website. To regenerate it, install Pillow and NumPy in a Python environment, then run `python3 scripts/generate-assets.py`.


Version 4 cross-browser regression checks can be run with optional WebKit and Firefox installations:

```sh
npx playwright install webkit firefox
npm run build
PORTFOLIO_TEST_TARGET=production PORTFOLIO_TEST_CROSS_BROWSER=1 npx playwright test --workers=2
```

The four additional projects run the page/navigation, source asset, About/PDF/LinkedIn, home animation, Careers 2, divider, logo-color, and responsive regressions on WebKit and Firefox desktop/mobile viewports. Firefox desktop uses a phone-sized viewport rather than `isMobile` emulation. Safari may quantize a half-pixel border to one physical pixel on a 3x display; checks account for device pixel ratio and verify a visible native stroke. Chrome also runs the full hero and detailed Figma geometry suites.

On macOS 27, the Firefox test projects use separate temporary app data through `CFFIXED_USER_HOME`. This avoids accessing the protected personal Firefox directory without changing browser permissions or the project’s Playwright version. See the [upstream Playwright report](https://github.com/microsoft/playwright/issues/42768).

Validated October 22, 2026: the production build succeeds; the complete six-project browser run passed 185 checks with one desktop-only geometry check skipped on mobile. After the final Point.ly typography, shadow, and full-frame-height adjustments, all 70 affected geometry and cross-browser behavior checks passed. No flaky or unexpected results remained.

The final Obayashi Tools/My Contribution content correction also passed the production build and 21 targeted browser checks, with one desktop-only check skipped on mobile. The shared Inter body styling is unchanged: 15px on desktop/tablet, 14px on phones, and 22px line height. The white gap before the following image remains 30px on desktop/tablet and 32px on phones.

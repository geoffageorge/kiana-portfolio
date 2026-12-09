# Obayashi follow-up — December 9, 2026

Source: Figma file `wZSRbIZZXfUlrq902OXE2W`, page `0:1`, Obayashi 2 frame `715:7`.

The live frame moves the four insight icons upward by approximately 84px. Their artwork bounds now start 26–29px below the card tops. The implementation preserves native SVG dimensions and accounts for their 0.625px stroke overhang.

The Careers Before image (`756:195` / `756:197`) and bottom LET’S CONNECT text (`1006:29`) are page-level objects visually positioned over Obayashi 2, not children of the frame. They were inspected separately using Figma design context and Plugin API bounds. The archived design-context file includes these additional objects after the frame export.

The Before image is at frame coordinates x125.195, y9436, size297.954×288.454. Its source bytes exactly match the existing runtime asset `public/assets/obayashi-figma/existing-careers.png` (SHA-256 `05b4919659aef467b630a8cdba11ab455b020d12c6bd46f2af808bcaabed4492`). The fresh download is archived here; runtime reuses the existing asset with the current Figma crop matrix in `src/data/obayashiRevision.json`. Before and After remain side by side on tablets and desktop, and stack on phones.

The Obayashi bottom link retains the source’s right edge x1296, top y11730, white Fira Mono 14px/120% text, and yellow arrow. Its user-requested label is SEE POINT.LY CASE STUDY and it opens `/projects/pointly/`. It stays within the black Outcome section; no shared footer is added. Point.ly’s existing shared footer replaces its contact CTA with SEE OBAYASHI CASE STUDY and opens `/projects/obayashi/`, preserving its existing footer placement and type styling.

Validation includes production build, Figma-relative geometry and image-crop checks, image byte equality, responsive widths320–1920, keyboard navigation between both case studies and reloads, shared header/footer regression checks, and visual review at1448px and390px. `scripts/review-obayashi-v14.mjs` captures the affected sections and supports a production URL through `PORTFOLIO_REVIEW_URL`.

Final production validation: 145 tests passed in Chrome, WebKit and Firefox across desktop and phone configurations; three desktop-only source-geometry tests were intentionally skipped on phones. The affected suites were `obayashi-design`, `home-about-design` and `pointly-design`. Existing footer geometry assertions now wait for lazy page loading and fonts, and tolerate Firefox's 0.0005px rounding. The screenshot review and navigation round trips reported no browser errors or horizontal overflow.

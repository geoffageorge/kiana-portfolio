# Obayashi new case study page update version 12

Reviewed December 7, 2026 against `specs/changes/update 12.md`, the current React page, and Figma **Case studies → Obayashi 2**, file `wZSRbIZZXfUlrq902OXE2W`, frame `715:7` (1448 × 11549).

## Access and source review

- Figma authentication and read access are confirmed. The official Figma tools and both Figma use/design-to-code skills are available.
- Captured the frame and all 201 descendants: geometry, hierarchy, fills, typography and styled text segments, strokes, effects, masks, constraints, layout, exports and variables. The source snapshot and high-fidelity design context are in `Assets/figma files/obayashi-v12-2026-12-07/`.
- Downloaded 28 source assets. Eight are byte-identical to existing public assets and will reuse those paths; twenty require new files. `asset-reuse.json` records dimensions, SHA-256 hashes and paths. All 41 original Obayashi assets remain unchanged.
- Figma reports missing Times New Roman on 12 text layers. Its rendered reference visibly uses serif headings matching the declared family. Preserve the specified Times New Roman style with a serif fallback, alongside existing local Inter and Fira Mono fonts.
- Recursive motion context returns no timeline motion nodes. This is not proof that prototype links are absent.
- The documented prototype inspection method `getInteractionsAsync` is unavailable in the connected runtime. Native Figma inspection of both CTA groups (`934:25`, View full audit; `952:11`, Watch Video) shows an empty Interactions list and Scroll with parent. This does not establish every descendant's prototype configuration. No text hyperlinks were returned in the design snapshot.
- The user approved proceeding with the inspected design, the existing Obayashi video and full-size asset links despite the unavailable prototype settings. The external full-audit URL will be supplied later; until then the CTA opens the existing audit matrix at full size. This is an explicitly accepted fallback, not verified prototype behavior.

## Differences to implement

| Existing page | Obayashi 2 replacement |
| --- | --- |
| Oversized title, index, five-column project details | 60px title, serif summary, compact Scope / Role / Tools facts beside the title |
| Tall slate hero collage | Shorter blue collage with the inspected Home and Markets crops |
| The Challenge and four green Guiding Principles cards | Problem narrative with three findings, followed by an illustrated Solution overview |
| Sticky six-link Methodology sidebar | Full-width editorial sections with generous spacing and no sidebar |
| Competitive Analysis, Web Audit, Priorities and Brand Narrative sequence | Internal research, four stakeholder insight cards, centered quote, combined competitive analysis/site audit and View full audit CTA |
| Lime priority/strategy panels | Black Design Direction section with three numbered decisions and supporting evidence |
| One combined Site Design gallery | Separate Markets, Homepage and Careers sections with annotated imagery; Careers has Before/After and Watch Video |
| Laptop near the end of Site Design | Existing automatically scrolling Careers laptop retained in the Solution overview |
| Lime retrospective panel and local next-project row | Black Outcome, What I Learned and Next Time section, followed by the existing global footer |

The shared global navigation/header and footer remain integrated through `App.jsx`. Other routes retain their current behavior.

## Development plan

1. Resolve the prototype/link prerequisite and record the decision. Keep source captures separate from runtime assets. Record the external destinations used and their provenance; never invent an audit or unpublished website URL.
2. Create a compact runtime manifest from the inspected text, geometry, styles, masks and asset mapping. Reuse exact existing assets; preserve source bytes and correct real raster dimensions rather than copying erroneous old metadata.
3. Replace the Obayashi page with semantic, normal-flow sections in the new order. Use local positioned layers only inside image collages. Match the 1448px reference's offsets, crops, typography, colors and whitespace; reflow text and annotations for smaller viewports.
4. Preserve the Careers laptop image and 48-second upward scrolling loop, offscreen/hidden-tab pausing, and reduced-motion behavior. Put its reusable styles with the component and place its caption beside the laptop as shown in the new frame.
5. Wire all approved media destinations with accessible link names and keyboard focus. Use the existing image viewer if approved as a fallback. Add the full-audit and video CTAs only with meaningful destinations. Decorative icons, masks and connecting lines are not independent links.
6. Replace tests tied to the outgoing sidebar, old copy and old geometry. Keep meaningful checks for route reloads, shared navigation/footer, images, source hashes, laptop animation and accessibility. Add checks against the new source geometry, content, links and responsive ordering. Include the new page tests in all six browser projects.
7. Run the production build, focused page checks, then complete regression in Chrome, WebKit and Firefox at desktop and phone sizes. Verify 320–1920px widths, no horizontal overflow, text/image separation, reduced motion, link destinations, and subdirectory asset paths. Inspect representative screenshots against Figma. WebKit is Safari-engine coverage; physical mobile devices and native Safari require separate reporting.
8. Record actual results and any unresolved limitations. Provide scoped GitHub staging, commit and push commands after successful validation. Exclude unrelated existing deletions, placeholder images, personal RTF files, generated build output and browser downloads. Do not commit, push or deploy automatically.

## Plan verification

This covers each requested change: explicit source access, before/after section comparison, replacement implementation, existing shared shell, asset reuse, laptop retention, Figma spacing, media links, responsive browser regression and GitHub instructions. The missing prototype information and audit URL must be resolved or explicitly accepted before the implementation can be considered complete.

## Validation status

- Baseline production build passes before application changes.
- All eight existing Obayashi desktop Chrome tests pass (20.5 seconds), including source integrity, geometry, shared routes, responsive reflow and the laptop animation. This validates the outgoing page only.
- Source assets are downloaded and reuse hashes verified.
- The existing Obayashi YouTube destination returned HTTP 200 on December 7, 2026. Link reachability alone is not a playback guarantee.
- Official Playwright Firefox and WebKit builds are prepared for subsequent regression testing.
- Implementation is authorized using the approved media fallbacks. The Figma Careers Before column contains only a label; preserve the empty space on desktop rather than inventing source content.


## Completed implementation and validation

All eight plan steps are complete with the user-approved media fallbacks. The Obayashi page uses the new nine-section story, reused assets, responsive annotations, native borders and retained scrolling laptop. The existing shared header/navigation and footer are unchanged. The audit CTA opens the full-size matrix while its external URL is pending in `src/data/obayashiLinks.js`.

The final production build, syntax checks and whitespace check pass. The complete six-project regression passed **433 checks with three intentional skips**, no failures and no flaky tests. Desktop geometry checks use the independent Figma snapshot at 1448px with a 3px tolerance in Chrome, WebKit and Firefox. Responsive checks cover 320–1920px, image links, keyboard/new-tab behavior, source integrity, laptop animation and reduced motion, direct/reload URLs and shared pages.

Final screenshot review identified an image border attached to the whole phone illustration group. The border now belongs to each image viewport. Following that scoped CSS correction, all **45 affected Obayashi checks passed** again with the same three desktop-only geometry skips on phone configurations. Nine final screenshots were reviewed, and corrected phone borders are confirmed. The separate subdirectory/reload checks passed in all six configurations.

`validation.json`, `browser-checks.json`, `link-validation.json`, source captures and two compact visual previews are retained with the source archive. Automated Safari coverage uses WebKit; native Safari and real mobile devices were not automated. The external video passed HTTP/player-metadata checks but was not watched end to end. README.md includes the scoped staging, commit, push and post-deployment checks. No commit, push or deployment has been performed, and unrelated pre-existing changes remain untouched.

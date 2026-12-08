# Verification — 27 September 2026

## Completed

- Original project inspected and run before changes; original code/assets backed up locally.
- Next.js updated from 16.2.4 to 16.3.6 and compatible dependency security fixes applied. npm audit reported zero vulnerabilities after the update (356 packages audited).
- ESLint: passed without warnings. Type checking: passed. Production build: passed on Next.js 16.3.6.
- 17 Node tests passed: required fields, dates, length limits, payload sanitisation, camera error messages, origin/body limits, honeypot, missing configuration, provider failures/timeouts, Turnstile verification and idempotent successful mocked delivery.
- HTTP smoke checks against the production preview: six pages, 52 internal links/anchors, seven original images plus optimised variants, five permanent redirects, 404, robots and sitemap passed. Re-run with `node tests/smoke.mjs`; default origin is http://127.0.0.1:3002, configurable via SMOKE_URL.
- Browser layout inspection of home, experiences, about, contact, online booth and privacy at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px: no horizontal overflow.
- Desktop/mobile navigation, mobile menu dismissal with Escape, route selection and enquiry service preselection checked.
- Gallery previous/next buttons, thumbnail selection, keyboard arrows, viewer previous/next, close button, native modal focus containment, Escape and return of focus checked.
- Form: empty submission focuses the first invalid field; accessible field names remain stable; complete test input reaches the unavailable-configuration response and preserves values. No real message was sent.
- Booth: landing, layouts, explicit permission step, pending request, 20-second timeout recovery and cancellation checked. Camera requests are not made on initial page load.
- No application console warnings/errors seen during normal page/navigation checks. The intentionally unavailable form endpoint produces an expected HTTP 503 when credentials are absent.

## Limits / launch checks

- The in-app browser did not grant a hardware camera stream. Actual capture, four-frame timing, preview templates, PNG download and native share need real-device testing on iOS Safari / Android Chrome over HTTPS. Camera-error mappings are unit tested; no claim of hardware verification is made.
- Touch swipe code is present; physical touch gestures need device testing.
- Email success/provider-error paths are tested using mocks. Real Turnstile verification, Resend sending-domain setup and inbox delivery need business credentials.
- Google Places integration has not been exercised against a real listing. Supply the key/Place ID, attribution URLs and final legal notices before enabling.
- Consent-gated analytics hooks are present; no external analytics provider is active.
- No Lighthouse score or formal WCAG certification is claimed. Complete a deployed performance/accessibility review with actual service integrations and real devices before launch.
- Domain-specific canonical URLs, sitemap/indexability, HTTPS and DNS can only be finally verified after deployment configuration.

See README.md for exact configuration and deployment steps. The local preview is not a public deployment.


## Original-design restoration
The original design/routes were restored after the checks above. Those earlier responsive/redirect results describe the saved redesign. The secure form and new Online Booth remain. Build, lint and 17 tests passed after restoration; the smoke script now covers the restored routes.

## Dependency security update — 30 October 2026

- Updated Next.js and `eslint-config-next` from 16.3.6 to 16.4.3; refreshed vulnerable transitive dependencies (`sharp` 0.35.5, `source-map-js` 1.2.2, and development-only `zod` 4.6.7).
- Full and production-only `npm audit` checks: zero vulnerabilities.
- After the update: 23 tests passed, ESLint passed, type generation and TypeScript checks passed, and the production build passed on Next.js 16.4.3.
- These checks validate the local checkout only. No production deployment was made.


## Next.js security upgrade - 8 December 2026

- Ran next upgrade --agent=security. Followed shared and same-major instructions; exact target Next.js 16.5.1.
- No equivalent local/remote branch or commit found; GitHub open-pull-request API returned no open PRs.
- Isolated worktree branch security/next-16.5.1; original checkout and its uncommitted SEO edits remain unchanged.
- Installed next and eslint-config-next 16.5.1; applied compatible npm audit fixes. npm audit reports zero vulnerabilities. Target supports experimental.agentUpgrade, set to security as requested.
- ESLint, all 25 automated tests, production build, explicit typecheck and git diff --check passed. next --version confirms 16.5.1.
- Production HTTP checks on port 3003 passed for home, Experiences, About, Online Booth, Privacy, robots, sitemap, icon, contact redirect, five legacy redirects, 404s, development-preview gates and image optimization.
- No browser visual, hardware camera or real provider delivery checks performed. No production credentials copied into worktree; no deployment or PR publication performed.
- Original tests/smoke.mjs has stale assumptions (contact is a redirect and Experiences lacks h1 in committed baseline); targeted HTTP checks above cover actual baseline behavior.
## SEO and responsive image pass - 8 December 2026

- Homepage title and description now describe London vintage photobooth hire; visible supporting copy includes London.
- Online Booth uses its own descriptive title rather than the homepage title. Experiences now has one h1; existing heading styles are retained. Homepage Meet the booth now uses h2.
- Hero uses its actual image dimensions, responsive sizes and the current Next.js preload API. Archive thumbnails and the opened image now declare responsive sizes. Shared route social metadata uses the existing 1200 x 630 preview.
- ESLint passed; all 25 automated tests passed. Local HTTP checks passed for home, Experiences and Online Booth: 200 responses, distinct titles and one h1 each. Hero preload and archive sizes verified in rendered HTML.
- Initial production build compiled and passed TypeScript/static generation, then returned a framework security advisory error for installed Next.js 16.4.3. Final retry/typecheck results are recorded below.
- Browser host unavailable: no visual browser or Lighthouse score claimed. No measured Core Web Vitals improvement claimed.
- Local development server: http://127.0.0.1:3002. No deployment performed. Production canonical/indexability configuration, Search Console coverage and real-user performance remain unverified. Existing preview/noindex protections retained.
- Final production build retry and explicit typecheck passed. Framework security warning remains unresolved; dependency upgrade was not included in this pass.

## Security upgrade applied to main checkout - 8 December 2026
- Fast-forwarded main to 909318e, preserving all uncommitted SEO source edits and both verification entries. Resolved only the log append conflict.
- npm install reports zero vulnerabilities; lint, all 25 tests, production build, explicit typecheck and diff check pass for the combined changes.
- Restarted development server on port 3002 with Next.js 16.5.1. HTTP checks confirm 200 responses, SEO titles and one h1 on home, Experiences and Online Booth.
- Next.js generated its upgrade reminder block in AGENTS.md. No deployment or push performed.


## Vercel Web Analytics setup - 8 December 2026
- Installed @vercel/analytics and mounted a consent-controlled Next.js adapter in the root layout. Added equal accept/decline choices and privacy-page consent withdrawal.
- beforeSend checks current consent for every event, permits only known public page paths, drops custom events and removes query strings/fragments. Local custom event hooks are not forwarded.
- Updated privacy notice and README. Lint, build, explicit typecheck, all 25 regression tests and diff check pass. npm install reports zero vulnerabilities.
- Browser consent interaction and actual Vercel event receipt remain unverified: browser host unavailable and production access to pixu1 is blocked. Code is local only; no analytics dashboard counts or deployment claimed.


## Production release - 8 December 2026
- Published security commit 909318e and SEO/analytics commit edffe56 to origin/main with founder production authorization.
- GitHub reports Vercel success: Deployment has completed, Production deployment 8391309932 for edffe5687e43ea95f117a25c68c71c7b56cdfb07.
- Vercel deployment: https://vercel.com/pixu1/pixu-studios-site/xYqeKkhCRcCu9vkWhSpEzyoPmEnF. Live browser review and analytics receipt not verified. Connector/CLI account remains Otherform; Git integration performed deployment.


## Live production QA - 8 December 2026
- https://pixustudios.com: five public pages return 200; each has a distinct title, expected canonical, one h1 and index/follow metadata. robots and sitemap point to the live domain.
- 66 internal linked resources/assets checked without HTTP failures; 38 linked anchors checked without missing targets. HTTPS and www redirect to canonical apex via 308. Five legacy redirects and contact redirect respond as configured. Missing page and development-only preview routes return 404.
- Analytics script is JavaScript (200); social preview is PNG (200); optimized hero returns AVIF (200, 15017 bytes at 640px). Security headers present.
- Empty JSON enquiry with same-site origin returns 400 validation errors; foreign origins return 403. No valid enquiry or real delivery attempted.
- Native Chrome review confirms homepage layout, hero/booth imagery, new London copy, consent prompt and privacy preference controls. Concurrent user input blocked click-through QA; no consent persistence/withdrawal, gallery keyboard, mobile layout, real camera or analytics dashboard receipt claim.
- Findings: legacy /reviews redirects to /#reviews, but that anchor is absent when reviews have no configured content. Privacy page still contains business-details-awaiting-confirmation wording. Both predate this release. No live fixes made during this QA pass.


## London search relevance pass - 8 December 2026
- Founder confirmed London and surrounding areas as target and access to Search Console/verified Business Profile. No nationwide coverage, exact travel boundary or extra city pages invented.
- Added Organization/WebSite JSON-LD on home and linked Service identity on Experiences using existing public business/social information. No unsupported address, ratings, prices or review markup.
- Expanded London service heading/description and added four visible planning answers from confirmed inclusions. Added contextual links to gallery/About and persistent footer links to service/About pages.
- Corrected brand logo sizes to 230px and photo-strip sizes to 125px, matching rendered CSS constraints.
- Lint, all 25 regression tests, production build, explicit typecheck and diff check pass. HTTP checks parse JSON-LD and confirm single h1, copy, booking anchor and image size hints.
- Desktop local screenshot of planning section reviewed. Narrow-window visual check interrupted by user input; no mobile visual claim, Lighthouse score, ranking gain or Core Web Vitals gain claimed. Search Console and Business Profile data not inspected or changed.

- Production release 51d808c: GitHub Vercel status reports success / Deployment has completed. Dashboard: https://vercel.com/pixu1/pixu-studios-site/9PyRbjs9pDYeXHeWDpbExm3W3D9R. Search rankings and field performance remain unmeasured.

## Coco Tang client logo - 8 December 2026
- Added the official SVG used by https://www.cocotang.co.uk/ in public/brands/coco-tang.svg, source /wp-content/uploads/2026/10/green-logo.svg. Preserved original colours to avoid monochrome filters flattening its background and lettering.
- Five-column brand grid on desktop, three columns at 641-900px, existing single column on mobile. Added accessible Coco Tang alt text and explicit dimensions.
- Lint, build, typecheck and local homepage/SVG HTTP checks pass. Desktop grid column count was corrected after build (CSS-only); visual inspection unavailable because the preview window was minimized.


## DColour Jewellers and La Mode Darelle logos - 8 December 2026
- Retrieved public og:image assets directly from the supplied official Instagram profiles dcolourjewellers and lamodedarelle. Visually inspected both downloaded images: DColour monogram on white and La Mode Darelle white wordmark on orange. No unrelated logo search results used.
- Stored original 150x150 JPEGs locally, displayed at 90px with original colours and accessible brand names. Added centered second-row positions for the seven-brand desktop grid and centered final tablet item; existing one-column mobile layout retained.
- Lint, build, typecheck, diff check and local homepage/image HTTP checks pass. Full responsive visual inspection not performed in this pass.


## Visitor prompt wording - 8 December 2026
- Founder requested no Vercel mention in visitor popup. Prompt now reads: May we use optional visitor statistics to improve your experience? Privacy details and Accept/Decline controls retained. Provider disclosure remains on privacy page; analytics behaviour unchanged.
- Lint, production build, typecheck and diff check pass. Text-only change; no new tests added.


## Coco Tang monochrome refinement - 8 December 2026
- Founder requested removal of green square. Removed only the SVG background rectangle, preserved all eight original lettering paths, cropped viewBox to lettering and applied the existing shared monochrome filter (white in dark theme, dark in light theme).
- Updated intrinsic dimensions and display width. Lint, production build, typecheck and local SVG delivery checks pass. Corrected existing SVG trailing whitespace; diff check passes afterward.


## Moving client-brand strip - 8 December 2026
- Founder requested brands moving across the section. Replaced static seven-logo grid with two identical groups in a CSS transform loop (48 seconds), using fixed-width logo cells and equal inter-group spacing for a seamless repeat.
- Added explicit pause/resume control, hover/focus pause, accessible names only on the first list and aria-hidden decorative duplicate. Reduced-motion preference disables animation, hides duplicate/control and displays a wrapping static list. Existing logo assets/colours retained.
- Lint, build, typecheck and diff check pass. Local HTTP verifies two groups, aria-hidden duplicate, one accessible name per brand and pause control. Actual animation, pause interactions and narrow viewport visual checks remain unverified: native Chrome windows are minimized and browser host unavailable.


## Transparent DColour and La Mode Darelle logos - 8 December 2026
- Founder requested removal of profile-image boxes. Used image-editing skill on the existing official profile assets to produce transparent monochrome cutouts. Rejected first outputs with artifacts; visually reviewed refined black-on-transparent outputs against white before integration.
- Optimized/cropped reviewed outputs into sibling transparent PNGs, preserving source JPEGs. Brand strip now uses shared white/dark theme filter and explicit aspect ratios/display sizes.
- Lint, production build, typecheck and diff check pass. Local HTTP checks confirm both PNGs are served and referenced by home; alpha-channel checks confirm fully transparent and opaque pixels. Full browser visual review remains unverified.


## Client logo size balance - 8 December 2026
- Founder requested newer logos similar in size to original brands. Reduced Coco Tang, DColour and La Mode Darelle to a 64px image height while preserving object-contain aspect ratios and per-brand widths. Existing original logo sizes, cells and animation unchanged.
- Updated responsive size hints and restored punctuation in two original brand accessible names.
- Lint, production build, typecheck and diff check pass. Full visual comparison in browser not performed in this pass.


## Continuous client-logo movement - 8 December 2026
- Founder requested no pause/resume control and uninterrupted movement. Removed button, state, hover/focus pause rules and client-component boundary; strip is now server-rendered with CSS-only animation.
- Reduced-motion static layout and hidden duplicate accessibility treatment retained. Lint, build, typecheck, diff check and local HTTP checks pass; no pause/resume text remains in rendered page.


## Smaller newer client logos - 8 December 2026
- Founder requested Coco Tang, La Mode Darelle and DColour smaller. Reduced their display dimensions approximately 25%: 48px image height, widths 82px / 135px / 48px respectively. Updated responsive size hints; other logos, cells and continuous animation unchanged.
- Lint, build, typecheck and diff check pass. CSS-only visual sizing refinement; no new tests added.


## Events-focused wording - 8 December 2026
- Founder requested removal of wedding references in website text/info, using events, brand activations, parties and more. Updated root search/social description, service description/body and planning answer; removed Wedding from website event choices. Remaining choices continue to map to the existing Google Form without new option values.
- Renamed gallery image URL to event-guests; original image preserved byte-for-byte via git rename, with permanent redirect for old URL. Updated test fixtures to existing Corporate option. Historical documentation retained.
- Lint, all 25 tests, production build, explicit typecheck and diff check pass after correcting redirect placement caught during validation. Local HTTP scans of all five public pages contain no wedding reference, including metadata/serialized options; image rename and 308 redirect pass.
- Separate external Google Form was not edited and may retain its original category. No real enquiry submitted.


## Expandable planning FAQs - 8 December 2026
- Founder requested toggled/dropdown answers. Converted four questions to native details/summary disclosures, closed initially with independent open states and CSS plus/minus indicators. Native keyboard interaction works without additional JavaScript; all answer content stays server-rendered.
- Existing events-focused copy and booking links retained. Lint, build, typecheck, diff check and local HTTP assertions for four disclosures, summary elements, answer content and no wedding references pass.
- Native Chrome preview attempted but minimized-window error prevented interactive/visual browser QA; no claim of tested click/keyboard behaviour made.


## Compact footer navigation - 8 December 2026
- Founder requested footer page links closer together. Grouped the three links in a labelled navigation element with 16px horizontal / 4px wrapping gaps; removed per-link auto margins that spread them across the footer. Copyright and group remain separately aligned; links wrap on narrow screens.
- Lint, production build, typecheck, diff check and local HTTP navigation markup check pass. No new tests for this small layout change; visual browser inspection not performed.


## Online Booth caption removal - 8 December 2026
- Removed Your moment awaits from the entry ticket by founder request. Enter the booth remains.
- Lint, build, typecheck, diff check and local HTTP caption/title checks pass.


## Online Booth speech bubble - 8 December 2026
- Styled Pull up a friend / Or steal a moment as a rounded, theme-aware CSS speech bubble with a small decorative tail. Existing heading semantics, wording, italic second line, description and entry control preserved.
- Responsive font/padding and max-width prevent the bubble exceeding its content column. No extra asset or animation added.
- Lint, build, typecheck, diff check and local HTTP heading/entry assertions pass. Visual browser check not performed; existing minimized browser limitation remains.


## Camera permission illustration - 8 December 2026
- Founder requested a better camera icon matching the site. Replaced the webcam-like mark with a custom code-native vintage camera sketch: lens rings, viewfinder, shutter, subtle strap lines and small sparkle. Uses currentColor and the existing slight rotation for theme consistency.
- Decorative icon remains aria-hidden and nonfocusable. Permission wording, buttons and camera lifecycle code unchanged.
- Lint, production build, typecheck and diff check pass. SVG rendered locally and visually inspected against ivory; full browser permission-step interaction not retested for this illustration-only change.


## Couple beside Online Booth - 8 December 2026
- Founder requested a couple posing next to the booth with connected speech bubble. Added a sibling code-native SVG scene retaining all original booth paths and adding two casually dressed adults leaning together, one posing playfully. Original standalone artwork retained.
- Updated image dimensions/description and landing grid proportions. Speech bubble tail points left toward the pair on desktop, upward toward them in stacked mobile layout. No camera flow changes.
- Lint, build, typecheck, diff check and local HTTP scene/bubble/entry checks pass. Rendered SVG scene visually inspected against ivory. Full responsive browser layout not visually tested in this pass.


## Restore original booth and move entry - 8 December 2026
- Founder rejected the couple cartoon; restored the original standalone booth artwork. Retained unused couple SVG as a reversible prior asset.
- Completed preceding request: removed playful-finishes description and moved entry ticket into the illustration group beneath the booth, labelled Step inside. Existing curtain entry, reduced-motion handling, tracking and return-focus selector preserved.
- Lint, build, typecheck, diff check and local HTTP checks confirm original artwork/entry and absence of couple/description. Full responsive visual or camera-flow browser testing not performed for this layout change.


## Compact smaller-logo slots - 8 December 2026
- Founder requested less space after Coco Tang, DColour and La Mode Darelle. Added individual item widths matching the logos' contained visible width plus the existing 24px side padding, instead of giving each a 240px desktop/200px mobile slot.
- Image boxes for Coco Tang/La Mode now follow their visible aspect ratio at the unchanged 48px height; visible logo size retained. Both repeated groups share the same slot classes, preserving the loop seam and shared inter-logo gap.
- Lint, build, typecheck, diff check and local HTTP checks for identical compact slot classes in both groups pass. Browser visual check not performed.


## Client reviews section preparation - 8 December 2026
- Founder requested Google review cards under the brand logos with scrolling. Prepared server-side Reviews placement after brands and a client ReviewStrip with duplicate-hidden/inert loop, pause control, hover/focus pausing, original attribution links and reduced-motion horizontal scrolling.
- Public listing requests returned only Google Maps shell without listing/review text; web extraction unavailable. Browser review retrieval blocked by minimized Chrome windows. Requested visible Reviews tab or pasted reviewer names/text; no fabricated or sample reviews added.
- Lint, build, typecheck and diff check passed for initial preparation. No live deployment; genuine review content remains required before completion.


## Verified Google reviews and release - 8 December 2026
- Visible Google Maps listing in the VS Code browser now accessible. Confirmed Pixu Studios, website pixustudios.com, 5.0 / 22 reviews; selected three observed five-star client reviews: Mia CocoTang, She LLa and Brittany Orrin. No aggregate rating is hardcoded into the public section.
- Captured each original review's Google share link via Share/Copy Link. Added short exact excerpts (each under 25 words), labelled Review excerpt, with author, observed stars and original-review attribution. These are curated snapshots, not automatically refreshed Google data; no paid API activated.
- Google review originals: https://maps.app.goo.gl/WGgBXCoYMxjGwgUf7 ; https://maps.app.goo.gl/ec4SyVrGcd7d8rzs6 ; https://maps.app.goo.gl/fTe8RdpWsEYMU5rLA .
- Lint, build, typecheck, diff check and local HTTP assertions pass: reviews follow brands, names/links exist, two loops have six rendered cards with inert/hidden duplicate, pause control present and no wedding copy. Corrected excerpt punctuation after initial check.
- Desktop review section visually inspected; movement observed. Concurrent user input prevented completing the pause-button click check. Reduced-motion rules and inert duplicate inspected in code; mobile browser review remains unverified.


## Static client brands, moving reviews - 8 December 2026
- Founder requested only reviews scroll. Replaced duplicated moving brand groups with one static flex-wrapping list. Removed brand transform animation and its obsolete reduced-motion rules; compact per-brand slots, logo sizes and original colours retained.
- Review animation, pause control, attribution and reduced-motion behaviour unchanged. Lint, build, typecheck and diff check pass. Local HTTP/code assertions verify one brand list, no brand track/keyframes and six review cards with review animation/control retained. Visual browser check not performed for this small layout update.


## Simplified review cards - 8 December 2026
- Founder requested a professional minimal review section. Removed visible pause/resume control, per-card Review excerpt label and Original review on Google Maps text. Stars, quote and client name remain; client names link directly to their verified source reviews, with one shared More reviews on Google Maps link below.
- Removed client state/boundary and obsolete control styles. CSS scrolling, hover/focus reading pause, reduced-motion bypass and hidden/inert duplicate retained. Brand logos remain static.
- Lint, production build, typecheck, diff check and local HTTP assertions pass for removed labels/controls, retained sources, six cards and static brand list. No full browser visual check for this text/control removal.


## Plain reviewer names - 8 December 2026
- Founder requested non-clickable names. Review cards now render author names as plain text; shared Google reviews link below remains. Original source URLs remain in review data for provenance.
- Lint, build, typecheck, diff check and local HTTP checks pass: six plain-name spans, no name anchors, shared Google link retained.


## Consistent review author placement - 8 December 2026
- Founder reported names at differing heights. Converted each review card to a flex column and pushed figcaption to the bottom with automatic top margin, preserving a minimum 24px gap above names. Existing stretched card groups provide equal card height.
- Lint, production build, typecheck and diff check pass. Desktop native browser screenshot confirms Mia CocoTang, She LLa and Brittany Orrin names share a consistent baseline despite different quote lengths.


## Review-section link removal - 8 December 2026
- Founder requested removal of More reviews on Google Maps beneath the cards. Removed that link and its unused style; review content/source records, author alignment and animation retained. Empty review data now omits the section instead of rendering a link-only heading.
- Lint, build, typecheck, diff check and local HTTP checks pass: requested link absent and six looping review cards retained.


## Reviews continue on hover - 8 December 2026
- Founder requested reviews not pause when hovered. Removed only the hover animation-play-state selector; keyboard-focus pause and reduced-motion support retained.
- Lint, production build, typecheck and diff check pass. CSS-only selector removal; no new tests added.


## Star above client reviews - 8 December 2026
- Founder requested replacing A few kind words with a star. Added a small decorative outlined star, and retained Client reviews as a screen-reader-only heading for section navigation.
- Lint, build, typecheck, diff check and local HTTP checks pass: old heading absent, star and accessible label present, six looping review cards retained.


## Five-star review decoration - 8 December 2026
- Founder requested four more stars above reviews. Decorative heading now has five matching outlined SVG stars in a centered row. Screen-reader section heading retained; no rating data changed.
- Lint, build, typecheck, diff check and local HTTP five-star count pass.


## Booking caption removal - 8 December 2026
- Removed Made for your occasion from shared booking section at founder request. Form and remaining supporting content retained.
- Lint, build, typecheck, diff check and local HTTP checks on home/Experiences pass.


## Lowercase footer labels - 8 December 2026
- Founder requested lowercase page links. Updated labels to photobooth hire in london, about pixu (with original umlaut) and privacy & cookies. Destinations and spacing retained.
- Lint, build, typecheck and diff check pass. Text-only change.


## Manual and automatic review scrolling - 8 December 2026
- Reviews now use native horizontal scrolling with mouse drag, touch/trackpad and arrow-key browsing. Automatic movement runs at 32 pixels per second and resumes after 1.2 seconds of inactivity; hover does not pause it. Reduced motion disables automatic movement. Three copies support seamless looping, with duplicates hidden from assistive technology.
- Lint, all 27 tests, production build, typecheck and diff check pass. Local HTTP markup checked. Loop boundary tests added. Native browser input could not reliably target the local preview, so interactive desktop and physical-phone swipe checks remain unverified.


## Hidden review scrollbar - 8 December 2026
- Hid the review scrollbar using standard and WebKit scrollbar rules. Native horizontal scrolling and automatic movement remain enabled.

- Lint, production build including TypeScript, and diff check pass. CSS-only change.

## Expanded client reviews - 8 December 2026
- Verified all 22 named five-star reviews in the public Google Maps review list (https://www.google.com/maps?cid=8663538873303340974) via the connected native browser. Added the other 19 reviewers using faithful short excerpts. Original wording and author names retained; no owner responses used. Excerpts omit event categories the founder previously removed.
- Review strip now cycles through all 22 people before repeating. Existing movement, manual scrolling, hidden scrollbar, plain names and consistent author placement retained.
- Lint and production build including TypeScript pass. Local HTTP confirms 66 loop cards for 22 unique reviewers, including first and last added authors, and no removed event wording. Diff check passes.

## First names on review cards - 8 December 2026
- Review author labels now show only the first word of each reviewer name, including future reviews from the optional Google adapter. Original source attribution data retained internally.
- Manual/automatic scrolling and all 22 reviews retained.
- Lint and production build including TypeScript pass. Local HTTP verifies all 66 loop cards use single-word author labels. Diff check passes.

# BanterBox — Public beta visual refinement

Apply to the Day 10 codebase after the dependency security updates. This is a frontend-only patch. Back up or commit any local work before extracting; if you have modified one of these files after Day 10, review the diff before replacing it.

## Changes
- New typography: DM Sans for interface and body, Fraunces for editorial headlines and wordmark, via Next.js font optimization. Font aliases are resolved on the body where next/font supplies its CSS variables. Font downloads occur during the Next.js build; internet access is required for those downloads. No font files or new npm packages included.
- Plain BanterBox wordmark and a simpler B favicon; custom SVG number cards, brain and existing cupcake artwork on the marketing page and game shelf; no generic starbursts in visible game UI. Functional controls and reactions remain.
- Native scrolling; no smooth-scroll interception, endlessly animated hero art, looping decorative marquee, noise blend overlay or infinite mascot breathing/blinking. Brief feedback and celebrations remain; reduced-motion support is preserved. Brain Sync progress uses a transform instead of animating width. Server deadlines are unchanged.
- Responsive landing and play styles, improved title line height and spacing, readable card descriptions, touch-friendly controls and compact mobile artwork.

## Apply and verify
1. On the development branch, extract the ZIP at project root and replace matching files.
2. Run `npm test`, `npm run build`, `npm run dev`. The build is necessary to verify real font fetching, React types and bundling.
3. On a real phone: check home, /play, setup, all three multiplayer and solo games, reactions, result download and audio, as well as native scrolling. Check a 320px narrow viewport, a typical phone, and desktop. Enable reduced motion and confirm the UI remains usable.
4. Review `git status` and `git diff`, commit and push the development branch; use the existing stable branch URL. Merge only after preview verification.

Do not redeploy Cloudflare for this patch. No .env files, Worker files, package manifests, lockfiles, analytics implementation or deployment configuration are included. Existing production stays unchanged until you merge.

## Verification in the authoring environment
- Frontend tests 37/37 and backend tests 41/41 passed.
- 44 TypeScript/TSX files syntax-transpiled and all 3 CSS files parsed. These are not full type/build checks.
- Static Chromium layout checks on source-derived markup (mocked React hooks, link/icon components, fallback fonts, without a full Tailwind/Next build) at 320, 390, 768 and 1440px for home, play shelf and setup showed no document-level horizontal overflow. These checks do not verify actual font metrics, interactive behavior, multiplayer or scroll FPS on a real phone.
- Actual Next.js production build not run because project dependencies are unavailable in the environment. Confirm locally before publishing.

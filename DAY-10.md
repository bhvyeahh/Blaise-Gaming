# BanterBox Day 10 — public beta release candidate

Apply this overlay to your Day 9 development branch, not main. Based on the uploaded project and the previous patches, not a fresh checkout of your remote repository. Back up and inspect local changes first. No secrets, lockfile edits, backend source changes, or Worker configuration replacements are included. The production Worker still needs the Day 9 code deployed using the existing production configuration.

## 1. Install and patch dependencies (release gate)

The source snapshot pins Next.js 16.2.1. The official November 3, 2026 Next.js security release recommends 16.4.5; 16.4.6 was subsequently released November 9. Before exposing the beta, update to a currently patched stable release, and check all dependencies. The following pins the stable 16.4.6 verified when this patch was prepared; check official advisories for any newer fixes. npm must regenerate the real lockfile. Do not use `npm audit fix --force` blindly.

```powershell
git branch --show-current
npm install --save-exact next@16.4.6
npm install -D --save-exact eslint-config-next@16.4.6
npm audit --omit=dev --audit-level=high
npm test
npm run build
cd realtime-worker
npm ci
npm audit --omit=dev --audit-level=high
npm test
npm run check:deploy
npx wrangler deploy --config wrangler.production.jsonc --dry-run
cd ..
```

Review audit findings and fix applicable production vulnerabilities before launch; audit cannot prove safety. If the existing public main is also on an affected release, patch it separately if the beta isn't being released promptly. Do not delay security updates to a live site. npm registry and dependencies unavailable here, so the package and lockfiles were intentionally not edited. Build, upgraded dependency tests, Wrangler dry run and actual browser tests are local release gates. Sources: https://nextjs.org/blog/november-2026-security-release and https://github.com/vercel/next.js/releases/tag/v16.4.6.

## 2. Environment and optional features

Keep existing env separation:
- Local `.env.local` and Vercel Preview/Development: `NEXT_PUBLIC_REALTIME_URL=https://banterbox-realtime-dev.banterbox.workers.dev`
- Vercel Production only: `NEXT_PUBLIC_REALTIME_URL=https://banterbox-realtime.banterbox.workers.dev`

No new required environment keys for playing games. Do not expose RESEND_API_KEY publicly. For safety, the optional email-updates form and its API are disabled unless `NEXT_PUBLIC_BANTERBOX_EMAIL_UPDATES=true` is set at build time. This does not delete existing contacts. To enable: configure Vercel Firewall for POST `/api/waitlist` (suggest 3 requests per IP per 60 seconds with 429; check availability and price), confirm Resend verified sending domain, key, contact-save and duplicate behavior, receive a welcome email with your own test address, and implement unsubscribe handling for future emails. Test in Preview before enabling in Production. If spam persists, keep off until stronger protection. Confirm `hello@layoutory.in` is a monitored inbox, or replace SUPPORT_EMAIL in `src/lib/beta.ts` and the welcome-email sender/contact copy with verified details. Feedback opens the user's mail client; no database or server submission. Review privacy/terms for your actual operator identity, retention, audience and applicable law; drafts are not legal certification.

Optional analytics: Enable Web Analytics in the Vercel project dashboard. In its HTML quickstart, copy the exact same-origin script path (e.g. `/_vercel/insights/script.js`, or its project-specific path), set `NEXT_PUBLIC_BANTERBOX_ANALYTICS_SCRIPT` in Production only, then redeploy. The optional script is only loaded on the production domain when entering via an allowlisted public page without query/hash. The documented `beforeSend` callback drops events from private lobby URLs, unknown pages or URLs with query/hash. No custom events or player identifiers are sent by this integration. Verify actual browser requests, including navigating from a public page to a private invitation and back, before enabling publicly. If provider behavior differs, disable the variable and redeploy. Review applicable consent requirements. Analytics off by default. Docs: https://vercel.com/docs/analytics/quickstart and https://vercel.com/docs/analytics/package.

Monitoring: Vercel > Logs for server-side failures (Next request instrumentation emits route pattern and route type, no raw request/error); Cloudflare > Workers & Pages > banterbox-realtime > Observability/Logs for Worker errors. Enable available logging and inspect quotas/retention. Cloudflare Worker already logs error categories. Client render recovery pages are provided; no remote client-error aggregation or automated alerts configured. Keep tokens/room URLs out of screenshots and logs. Check provider retention and pricing.

## 3. Push and verify Preview first

```powershell
git status
git diff
# stage only the intended Day 10 files and regenerated package.json / lockfile
git add src tests/beta.test.ts scripts/release-smoke.mjs DAY-10.md package.json package-lock.json
git diff --cached --stat
git commit -m "feat: Day 10 public beta release candidate"
git push origin develop/banterbox-mvp
node scripts/release-smoke.mjs dev
```

Stable preview: https://blaise-gaming-git-develop-banterbox-mvp-bhvyeahhs-projects.vercel.app/play. Script performs read-only HTTP/OPTIONS checks; Vercel Authentication can block the website portion (401/403), so test with an authorized browser. It does not create rooms or verify WebSockets. Test all three games on two devices, reconnection, reactions, rematches, game switching, share cards, mobile layouts, new pages and 404. Do not proceed if tests/build or CI fail. Backend unchanged for Day 10, so dev deployment unnecessary unless local changes differ from the deployed Day 9 version.

## 4. Launch production only after the release gates pass

Confirm current Vercel production deployment ID and existing production Worker version for rollback. Make sure `wrangler.production.jsonc` targets `banterbox-realtime`, contains `https://banterbox.vercel.app` as allowed origin, and preserves existing bindings/migration history. Do not use `npm run deploy` for production (that deploys dev).

```powershell
cd realtime-worker
npm run deploy:production
cd ..
```

Verify printed URL is the production Worker and health / preflight pass. For now the website may still be old until merged, so run the full smoke after merging. Keep Production environment URL pointing to the non-dev Worker. In GitHub create a pull request from `develop/banterbox-mvp` into `main`, review diff and checks, resolve conflicts carefully, then merge when ready. Vercel will deploy main automatically if configured as production branch. Don't push an unreviewed branch or change the stable preview CORS settings.

```powershell
node scripts/release-smoke.mjs production
```

Open https://banterbox.vercel.app/play in two incognito browsers/devices without Vercel login. Standard deployment protection should leave the production domain public; keep preview protection as appropriate. Test fresh rooms, all three games, error handling, feedback inbox, and optional email/analytics if enabled. Do not advertise until actual production smoke and two-device checks pass. Existing test invitations aren't transferable to production; create new rooms.

## 5. Rollback and ongoing operations

If frontend breaks: Vercel Deployments > select last known-good production deployment > rollback/promote as available. If Worker breaks: Cloudflare Workers & Pages > production Worker > Deployments > choose known-good version and rollback if supported. Revert the Git changes or prepare a fix so future deploys don't undo the rollback. Worker rollback changes code, not Durable Object storage; schema/state compatibility and migration restrictions apply. Coordinate frontend and Worker versions, and re-test fresh rooms. Never delete production Durable Objects or reset data just to rollback. Official: https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/.

Check provider usage, error logs, waitlist/feedback and real-device reports after launch. Don't claim a production capacity from simulated tests. Check provider plan terms before commercial use. Rotate previously shared secrets if not already done. No external deployment, merge, firewall, analytics enablement, or email was performed here.

## Verification

37 frontend and 41 backend Node tests pass (78 total), including analytics URL and script path validation. These tests do not run the actual analytics script or exercise live HTTP. Full Next build, browser behavior, dependency security audit and real Worker runtime are unverified here. The source snapshot and patch were checked offline; the release is not live until you complete the gates above.

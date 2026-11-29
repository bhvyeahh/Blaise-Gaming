# Day 9 — Security, reliability and release infrastructure

Patch based on Blaise-Gaming(2).rar plus Day 8. Extract into the existing project root. No secrets, dependencies, original wrangler.jsonc, design files or gameplay-rule files are included. Back up local edits first. Review git diff and status before committing.

## 1. Separate development Worker (required one-time migration)

Use Node 22 (at least 22.15) or a compatible later LTS. From the project root:

```powershell
npm test
cd realtime-worker
npm install
npm test
npm run check:deploy
npm run deploy
cd ..
```

`npm run deploy` now explicitly deploys `wrangler.dev.jsonc`, with Worker name `banterbox-realtime-dev`. The existing `banterbox-realtime` is not touched. Confirm the actual deployed URL in your terminal; expected: `https://banterbox-realtime-dev.banterbox.workers.dev`. If your current stable preview domain differs, update the exact allowed origin in `wrangler.dev.jsonc` before deploying. Do not use arbitrary `*.vercel.app` origins. `wrangler.production.jsonc` is a prepared release config targeting the original Worker; don't run `npm run deploy:production` until Day 10. Its exact allowed origin is the existing production domain `https://banterbox.vercel.app`. If you add a custom domain later, add it explicitly.

The development Worker has a new Durable Object namespace and fresh rooms. Existing rooms on the previous Worker cannot be migrated by this patch. Start new rooms after the switch; old browser sessions are invalidated on purpose. Do not share an old invite. Existing remote Worker stays online until explicitly changed.

## 2. Update frontend configuration

Edit the local `.env.local` (preserve existing Resend and other values):

```
NEXT_PUBLIC_REALTIME_URL=https://banterbox-realtime-dev.banterbox.workers.dev
```

In Vercel > Project > Settings > Environment Variables, set separate values for `NEXT_PUBLIC_REALTIME_URL`:

- Preview (development branch): the new development Worker URL printed by Wrangler.
- Production: `https://banterbox-realtime.banterbox.workers.dev` (unchanged).

If the old entry targets both environments, edit its scope or split it into two entries. Restart the local dev server after editing `.env.local`. Build locally, then push to `develop/banterbox-mvp` to rebuild preview with the new value. Open the existing stable development URL, not a random deployment URL. No changes to main or production during Day 9.

```powershell
npm run build
npm run dev
# after reviewing git status and diff:
git add .
git commit -m "feat: Day 9 security and release infrastructure"
git push origin develop/banterbox-mvp
```

Check the new Worker endpoint `/health` for `{"ok":true}`; this is only liveness, not proof of Durable Object or WebSocket health. Check preflight with PowerShell (replace the origins if yours differ):

```powershell
curl.exe -i -X OPTIONS "https://banterbox-realtime-dev.banterbox.workers.dev/rooms" -H "Origin: https://blaise-gaming-git-develop-banterbox-mvp-bhvyeahhs-projects.vercel.app" -H "Access-Control-Request-Method: POST" -H "Access-Control-Request-Headers: content-type"
```

Expect 204 and matching Access-Control-Allow-Origin. Then open two devices and play all games.

## 3. Optional deployment automation

`.github/workflows/banterbox-ci.yml` checks frontend tests/build, backend tests and Wrangler dry-run on branch pushes and PRs. Its development deploy job is disabled until you explicitly enable it. In GitHub repository > Settings > Secrets and variables > Actions, add repository secrets `CLOUDFLARE_API_TOKEN` (Cloudflare Workers deploy token scoped to your account; use minimum needed privileges for Worker, Durable Object and rate-limit deploy) and `CLOUDFLARE_ACCOUNT_ID`. Never paste the token into code or chat. Under Variables create `ENABLE_CF_DEV_DEPLOY` with value `true`. Run the workflow manually on the development branch if desired; future backend changes trigger deployment after checks pass. Vercel still builds independently, so wait for both checks and deployments to finish before testing. This does not auto-deploy production. Set the variable to `false` to disable deployment. Avoid manual deployments while an automated deployment is running. No GitHub or Cloudflare access was used to configure this remotely.

## 4. Security changes and limitations

- Persistent per-seat WebSocket rate window (30 actions / 10 seconds), 1.2-second reaction cooldown across reconnections; a superseded socket cannot send actions. This adds Durable Object storage writes; monitor usage during beta.
- Exact origin checks fail closed when config is missing; strict JSON media type, 429 Retry-After, existing body-size caps and hashed tokens retained. Origin alone is not authentication, and Cloudflare edge rate limits are not a global DDoS guarantee.
- Backend-specific browser room sessions and clearer fetch errors. Old sessions cleared deliberately.
- Basic HTTP security headers (no full CSP yet: test against animations/Next scripts before enabling a stricter CSP).
- Waitlist input size/type/email validation, same-origin browser guard, reduced logging, contact API result checking, and welcome-send idempotency (Resend 24-hour deduplication). A contact-save error is reported as a failed signup rather than silently treated as success; verify duplicate signup behavior with a test address you control. If the contact saves but welcome delivery returns an error, the signup still succeeds. No real email sent by tests. This does not stop bots from submitting many distinct addresses. Before opening the beta, configure an available rate-limit or anti-bot rule for POST /api/waitlist in Vercel Firewall, verify plan/cost and test it; consider Turnstile if needed. Check Vercel and Cloudflare quotas and logs. Rotate any previously shared keys.

## 5. Acceptance checklist

- [ ] Full Next.js build and Wrangler dry-run pass on your machine.
- [ ] Development Worker /health and preflight pass, wrong origins rejected.
- [ ] Vercel preview uses development Worker, production env remains unchanged.
- [ ] New rooms: complete Number Rush, Brain Sync, Poison Picks on two devices.
- [ ] Refresh and reconnect, send reactions, rematch, verify scores and no duplicated UI.
- [ ] Test simultaneous joins, invalid invite, third-player rejection and expired rooms.
- [ ] Verify legitimate waitlist signup, duplicate signup, invalid email, welcome delivery with your own test email; enable spam protection before launch.
- [ ] Check GitHub Actions and optionally enable automatic development deploy.
- [ ] Confirm mobile and desktop layouts from Day 8 still work.

Verification here: 34 frontend Node tests + 41 backend Node tests passed (75 total), including 50 concurrent rooms / 100 simulated players in the in-memory transport harness. This is not a real load test or Cloudflare runtime benchmark. Dependency installation from the available npm cache failed (packages unavailable); full Next build, Wrangler dry-run, live deployment and real-device tests remain unverified. No claim of penetration-test certification or production capacity. Day 10 should be gated on successful live checks.

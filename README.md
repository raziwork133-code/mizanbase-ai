# MizanBase.ai / MizanBase (PWA)
Static app (no build step) plus one serverless function.

## Run locally
- `npx serve .` for the UI (cloud AI shows an offline message)
- `npx vercel dev` for UI + `/api/mizan-ai` (set `ANTHROPIC_API_KEY`, optional `MIZAN_MODEL`)

## Deploy free
- **Vercel:** import the folder/repo, add `ANTHROPIC_API_KEY`. `api/` is picked up automatically.
- **Netlify:** the static app works as-is. To enable cloud AI, port `api/mizan-ai.js` to `netlify/functions/` and redirect `/api/mizan-ai` to it.
- **PWA:** served over HTTPS, `manifest.webmanifest` + `sw.js` give "Install app" on desktop and mobile. For store-grade installs add 192/512 PNG icons (`npx pwa-asset-generator icon.svg icons`) and list them in the manifest.

## Extend
- New category/tool: one line in `js/data.js` (`id|group|English|اردو|Roman|Tool,Pro Tool*`). Search, chips and counts update automatically.
- Plans, coupons, credits, trials, feature flags: `js/appConfig.js`. UI text: `js/i18n.js`. Search aliases: `SYN` in `js/search.js`.

## Release an update
1. Bump `VERSION` and add a `RELEASES` entry in `js/appConfig.js`.
2. Set the same version and notes in `version.json`.
3. Deploy. Open apps see the "New version available" banner and update with one tap.

## Before taking real payments
"Activate" is a client-side demo. Connect Stripe/Paddle checkout, verify plans server-side, and add rate limiting to `/api/mizan-ai`.

[![Deploy to Cloudflare Workers](https://github.com/10xengineering/freeme/actions/workflows/deploy.yml/badge.svg)](https://github.com/10xengineering/freeme/actions/workflows/deploy.yml)

# freeme

One-page animated site with a pressable button. Deployed as a Cloudflare Worker.

- **Live:** https://freeme.alhourani1434.workers.dev
- **Stack:** Static HTML/CSS/JS served via Workers static assets, SPA fallback routing

## CI/CD

Pushes to `main` trigger the GitHub Action (`.github/workflows/deploy.yml`), which runs `wrangler deploy` against the live Worker.

Required repo secrets (Settings → Secrets and variables → Actions):

- `CLOUDFLARE_API_TOKEN` — API token with **Workers Scripts Edit** permission (scoped!)
- `CLOUDFLARE_ACCOUNT_ID` — the account ID

Local dev: edit `public/index.html`, then `npx wrangler deploy`.

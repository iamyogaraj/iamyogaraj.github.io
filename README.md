# Yogaraj Ramakrishnan — Portfolio

React + TypeScript + Vite + Tailwind front end, Express API, Playwright verification.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Verify

```bash
npm run typecheck
npx playwright install chromium webkit firefox   # first time only
npm test
```

## Festival greetings

Shown automatically from the visitor's date, computed for any year in `client/src/lib/festivals.ts`. Preview with `?date=2027-10-29`.

## API

| Route | Purpose |
| --- | --- |
| `GET /api/health` | Liveness |
| `GET /api/profile` | Profile data, from the same source as the UI |
| `POST /api/contact` | Validated, rate-limited enquiry form |

Contact delivery: set `CONTACT_WEBHOOK_URL` (Slack incoming webhook, n8n, etc.). Without it, messages append to `data/contact-messages.jsonl` (override with `CONTACT_LOG`). Behind a reverse proxy set `TRUST_PROXY=1`.

## Deploy

- **Vercel:** import the repo; `vercel.json` handles build and API. Set `CONTACT_WEBHOOK_URL`, or the form offers email instead.
- **GitHub Pages:** push to `main`, set Settings → Pages → Source to "GitHub Actions". Static only, so the form falls back to email.
- **Different domain:** change `VITE_SITE_URL` in `client/.env`; robots.txt, sitemap and social tags follow.

Edit resume content in `client/src/data/content.ts`. `npm run og` regenerates the social card. After editing content, run `npm run resume` to regenerate the downloadable PDF and commit it.

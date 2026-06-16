# InvestingGeorgia — Railway deployment

Production hosting: **Railway** (not Vercel).

## Stack

| Item | Value |
|------|--------|
| Platform | [Railway](https://railway.com) |
| Framework | Next.js 16 (`npm run build` → `npm run start`) |
| GitHub repo | `erhanz1973-droid/investing-georgia` |
| Branch | `main` |
| Domain | `investinggeorgia.net` (GoDaddy DNS → Railway) |

## First-time setup

### 1. GitHub

Create an empty repo (no README):  
https://github.com/new?name=investing-georgia&owner=erhanz1973-droid

```bash
cd /Users/macbookpro/Documents/InvestingGeorgia
git push -u origin main
```

### 2. Railway project

1. [railway.com/new](https://railway.com/new) → **Deploy from GitHub repo**
2. Select `erhanz1973-droid/investing-georgia`
3. Root directory: `/` (repo root)
4. Railway reads `railway.toml` + `nixpacks.toml` automatically

### 3. Environment variables

In Railway → Service → **Variables**:

| Variable | Example |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | `https://investinggeorgia.net` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `9955XXXXXXXX` |
| `INQUIRY_TO_EMAIL` | `hello@investinggeorgia.net` |
| `INQUIRY_FROM_EMAIL` | `noreply@investinggeorgia.net` |
| `SMTP_HOST` | your SMTP host |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | … |
| `SMTP_PASS` | … |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | optional |
| `NEXT_PUBLIC_SEARCH_CONSOLE_VERIFICATION` | optional |

Copy from local `.env.local` — never commit secrets.

### 4. Custom domain (GoDaddy)

1. Railway → Service → **Settings** → **Networking** → **Custom Domain**
2. Add `investinggeorgia.net` and `www.investinggeorgia.net`
3. Railway shows DNS targets — enter them in GoDaddy → DNS:

Typical setup:

| Type | Name | Value |
|------|------|--------|
| CNAME | `www` | Railway-provided hostname (e.g. `xxxx.up.railway.app`) |
| CNAME or ALIAS | `@` | Railway root-domain target (follow Railway UI) |

DNS propagation: 15 min – 48 h.

## Deploy workflow

```
git push origin main  →  Railway auto-builds and deploys
```

Health check: `GET /` (configured in `railway.toml`).

## Manual CLI deploy (optional)

```bash
cd /Users/macbookpro/Documents/InvestingGeorgia
railway login
railway init        # link to new or existing project
railway up
```

## Local production test

```bash
npm run build
npm run start
```

## Notes

- Large PDF/video assets live in `public/` (~230 MB) — Railway handles this better than Vercel Hobby limits.
- `images.unoptimized: true` in `next.config.ts` — static files served from `/public`.
- Inquiry form needs SMTP variables on Railway or emails will not send.

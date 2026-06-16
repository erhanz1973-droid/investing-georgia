# InvestingGeorgia

Premium real estate investment platform for properties in **Batumi** and **Tbilisi**, Georgia.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS 4**
- **Supabase** (prepared, mock data for now)
- **Lucide Icons**

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, featured properties, investment sections |
| `/properties` | Property grid with search & filters |
| `/properties/[slug]` | Property detail with gallery & inquiry form |
| `/about` | About Us |
| `/contact` | Contact form & info |
| `/admin` | Admin dashboard (placeholder) |
| `/assistant` | AI investment assistant (placeholder) |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/
│   ├── home/               # Homepage sections
│   ├── layout/             # Header, Footer, WhatsApp
│   ├── properties/         # Property cards, filters, gallery
│   └── ui/                 # Shared UI primitives
├── config/                 # Site configuration
├── data/                   # Mock property data
├── lib/
│   ├── ai/                 # AI assistant (future)
│   ├── crm/                # CRM integration (future)
│   ├── i18n/               # Multi-language (future)
│   ├── supabase/           # Database client & types
│   └── utils/              # Helpers
└── types/                  # TypeScript types
```

## Future Roadmap

- [ ] Multi-language (EN, TR, HE, DE) via `next-intl`
- [ ] Supabase property & lead management
- [ ] Admin dashboard with auth
- [ ] CRM webhook integration
- [ ] AI investment assistant
- [ ] Google Maps embed
- [ ] Meta Pixel / analytics

## Environment Variables

See `.env.example` for all configuration options.

## Deploy

Optimized for Vercel:

```bash
npm run build
npm run start
```

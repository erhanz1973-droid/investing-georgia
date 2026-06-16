# Supabase — InvestingGeorgia

## Schema

| Table | Purpose |
|-------|---------|
| `properties` | Property listings (Batumi & Tbilisi) |
| `property_images` | Ordered gallery images per property |
| `leads` | Inbound investor inquiries |

### ER diagram

```
properties (1) ──< property_images
     │
     └──< leads (property_id nullable)
```

## Apply migrations

### Option A — Supabase SQL Editor
1. Open your Supabase project → SQL Editor
2. Run `migrations/20260616120000_investing_georgia_schema.sql`
3. Optionally run `migrations/20260616120100_investing_georgia_seed.sql`

### Option B — Supabase CLI
```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

## Environment variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...   # server only — admin/CRM reads
```

## Row Level Security

| Table | anon/authenticated | service_role |
|-------|-------------------|--------------|
| `properties` | SELECT | full access |
| `property_images` | SELECT | full access |
| `leads` | INSERT only | full access |

Lead reads (`getLeads`, `countLeads`) require `SUPABASE_SERVICE_ROLE_KEY`.

## TypeScript usage

```typescript
import {
  getProperties,
  getPropertyBySlug,
  createLead,
} from "@/lib/supabase/queries";

// List with filters
const properties = await getProperties({
  city: "batumi",
  maxPrice: 200000,
  featured: true,
});

// Single property with images
const property = await getPropertyBySlug("orbi-tower-sea-view-batumi");

// Submit lead
await createLead({
  fullName: "Ahmet Yılmaz",
  email: "ahmet@example.com",
  phone: "+90 532 000 0000",
  country: "Turkey",
  budget: 150000,
  message: "Interested in sea-view apartments",
  propertyId: property?.id,
});
```

## Regenerate types (after schema changes)

```bash
npx supabase gen types typescript --project-id YOUR_PROJECT_REF > src/lib/supabase/types.ts
```

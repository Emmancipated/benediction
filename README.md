# Benediction Logistics

Next.js full-stack logistics platform: partner selection, tracking, dynamic pricing, batch shipping, analytics, customer accounts, pickups, and integrations (WhatsApp/USSD). Uses the existing design system (brand orange, warm grays, accent teal).

## Getting Started

### Without database (mock + localStorage)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Shipments, addresses, and pickups are stored in the browser.

### With PostgreSQL (API + DB)

1. Create a PostgreSQL database and set its URL in `.env` (copy from `.env.example`).
2. Install dependencies and generate Prisma client:

```bash
npm install
npm run db:generate
```

3. Push the schema and seed partners (and a demo user):

```bash
npm run db:push
npm run db:seed
```

4. In `.env`, set:
   - `DATABASE_URL` — your Postgres connection string
   - `NEXT_PUBLIC_USE_API=true` — so the frontend uses the API
   - `NEXT_PUBLIC_DEMO_USER_ID` — copy the demo user id printed by `db:seed`

5. Run the app:

```bash
npm run dev
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Prisma generate + Next.js build |
| `npm run db:push` | Push Prisma schema to DB (no migrations) |
| `npm run db:migrate` | Run migrations (creates migration history) |
| `npm run db:seed` | Seed partners and demo user |
| `npm run db:generate` | Generate Prisma client |

## API routes

- `GET/POST /api/shipments` — list, create
- `GET /api/shipments/[id]` — one shipment
- `POST /api/shipments/batch` — batch create
- `GET /api/tracking?q=` — track by number or id
- `GET /api/pricing/quote` — dynamic quote (origin, destination, weight, express, insurance)
- `GET /api/partners` — list partners
- `GET /api/analytics/overview` — revenue, delivery rates, by partner/region
- `GET/POST /api/addresses`, `PATCH/DELETE /api/addresses/[id]` — saved addresses (requires `x-user-id` or `DEMO_USER_ID`)
- `GET/POST /api/pickups` — pickups (requires user)
- `GET /api/rewards` — loyalty points and history (optional user)

## Development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

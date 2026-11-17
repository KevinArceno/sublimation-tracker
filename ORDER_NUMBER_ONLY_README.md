# CIAGARS Tracker: order-number-only lookup

## Exact files changed

- `src/app/tracking-experience.tsx` — removed private tracking code input and changed the tracking form to one field.
- `src/app/actions.ts` — replaced `lookup_customer_order(p_order_number,p_tracking_code)` RPC with server-side Supabase queries by order number; returns only order status, dates, products, quantities, and history stages.
- `src/app/page.tsx` — removed customer-facing instructions that refer to requiring a private tracking code.

## Setup

1. Extract the ZIP and open `sublimation-tracker`.
2. Copy your own `.env.local` to the project root. Required: `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SECRET_KEY` (the publishable key may also be present).
3. Run `npm install`, then `npm run dev`.
4. Test an order number created in your admin app.

No SQL migration is required if your database has the `orders`, `order_items`, and `production_history` tables used by the admin project.

## Security considerations

Anyone who has an order number can now see its production status, items, dates, and status history. Customer names, phone numbers, addresses, prices, order IDs, and the private tracking code are not returned. Keep order numbers unguessable, avoid publishing them, and add a server-side rate limit before exposing the application publicly. Keep `SUPABASE_SECRET_KEY` server-only.

## Validation

Code was reviewed against the uploaded tracker and admin source. `npm ci --offline` was blocked by an unavailable dependency in this environment, so TypeScript/lint/build could not be completed here. Run `npm install`, `npx tsc --noEmit`, and `npm run lint` locally.

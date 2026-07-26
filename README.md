# Tech Solutions

A modern, minimalist electronics storefront for the Kenyan market — React frontend + Express backend, built to plug into M-Pesa/Airtel Money/T-Kash payment later (Pesapal or DPO Group recommended).

## Design

- Palette: paper white, near-black ink, and a single signal-green accent (the color of a device status LED).
- Type: Space Grotesk (display), Inter (body), IBM Plex Mono (prices, specs, SKUs — reads like a spec sheet).
- Signature detail: product cards are styled as "spec tickets" — a perforated line separates the image from a mono spec stub, like a torn price tag.

## Structure

```
tech-solutions/
├── frontend/   React + Vite storefront (cart, product pages, checkout)
└── backend/    Express API (products, orders) with mock data — swap for Supabase/Pesapal later
```

## Running locally

### Backend

```
cd backend
cp .env.example .env
npm install
npm run dev
```

Runs on http://localhost:4000. Endpoints:
- `GET /api/products` — list products (supports `?category=` and `?q=`)
- `GET /api/products/:id`
- `POST /api/orders` — create an order, simulates an M-Pesa STK push response
- `GET /api/orders/:id`

### Frontend

```
cd frontend
cp .env.example .env
npm install
npm run dev
```

Runs on http://localhost:5173 and expects the backend on port 4000 (set in `VITE_API_URL`).

The frontend also ships with a local fallback product dataset (`src/data/products.js`), so the storefront stays browsable even if the backend isn't running.

## Wiring up real payments

`backend/routes/orders.js` currently simulates an STK push. Replace the marked block with a real call to Pesapal, DPO Group, or Safaricom's Daraja API — the order record and validation (Kenyan phone format, required fields) are already in place.

## Wiring up Supabase

Swap the JSON file reads in `backend/data/` for Supabase queries once you're ready — the route handlers are already isolated in `backend/routes/`, so only the data-access layer needs to change.

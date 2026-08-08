# Central Properties Bengaluru

A premium property listing interface built with Next.js, React, TypeScript, Tailwind CSS, Node/Express, and MongoDB.

## Setup

1. Copy `.env.example` to `.env.local`.
2. Install dependencies:
   ```bash
   npm install
   ```

## Local development

Start the API and frontend together:
```bash
npm run dev
```

The Next.js app will run on `http://localhost:3000` and the Express API on `http://localhost:4000`.

MongoDB is optional for local browsing: when `MONGODB_URI` is absent, the API serves the curated local collection. Set a MongoDB URI and run `npm run seed` when you want persistent database-backed listings.

Property enquiries require MongoDB because they contain customer contact details and must be persisted reliably. When MongoDB is unavailable, the API returns `503` and the form displays an honest service-unavailable message instead of a mock success.

Set `NEXT_PUBLIC_BUSINESS_PHONE` and `NEXT_PUBLIC_BUSINESS_WHATSAPP` only when the real public business numbers are available. The call and WhatsApp actions remain hidden when these values are empty. The WhatsApp value should include the country code and digits only.

Set `ADMIN_USERNAME` and a strong `ADMIN_PASSWORD` on the API server to enable the private lead dashboard at `http://localhost:3000/admin`. These values are never exposed as `NEXT_PUBLIC_*` variables. Use HTTPS in production. If the API runs behind a trusted reverse proxy, set `TRUST_PROXY=1` so IP-based rate limiting receives the correct client address.

## Backend

- `server/src/server.ts` starts the Express API.
- `server/src/routes/propertyRoutes.ts` exposes `/api/properties`.
- `server/src/models/Property.ts` defines the MongoDB schema.
- `server/src/models/Enquiry.ts` defines persisted property enquiries.
- `GET`, `PATCH`, and `DELETE /api/enquiries` require HTTP Basic admin credentials.
- `server/src/utils/seed.ts` seeds sample data.

Property records can include a `videos` array containing direct browser-playable video URLs (for example, MP4 or WebM files). The detail gallery loads video metadata only when the visitor opens a property.

## Build

```bash
npm run build
```

The build compiles both applications. Run them as separate production processes:

```bash
npm start
npm run start:server
```

Before deployment, replace every localhost value in `.env.example` with the public HTTPS URLs. Production requires `MONGODB_URI`, `ORIGIN`, `ADMIN_USERNAME`, and an `ADMIN_PASSWORD` of at least 12 characters. Set both `API_BASE_URL` and `NEXT_PUBLIC_API_BASE_URL` to the public API origin, and set `NEXT_PUBLIC_SITE_URL` to the canonical website URL.

Run the strict TypeScript check separately with:

```bash
npm run typecheck
```

Run linting and the focused validation/filter tests with:

```bash
npm run lint
npm test
```

## Notes

- The frontend fetches property data from the backend API.
- If the API is unavailable during build or preview, the app uses the same curated local collection.
- The design is mobile-first and intentionally minimal, with a premium palette and soft spacing.
- The homepage uses responsive WebP tower artwork from `public/images/hero` in a lightweight scroll-driven fallback. A genuine 360-degree camera orbit requires a real `.glb` building model or a rendered multi-angle sequence.
- Property detail galleries support keyboard navigation, touch swipe, focus return, direct video URLs, and image failure states without a gallery dependency.

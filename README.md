# Grafton Hair DXB

Website for Grafton Hair DXB, a dimensional hair, beauty and nail studio at Madina Tower, Cluster O, JLT Dubai. Multi-page site with service menus, lookbook, boutique, team profiles, and WhatsApp booking, backed by Supabase for booking requests.

Built as a Vite + React + TypeScript + Tailwind app.

## Structure

```
├── index.html              # Vite entry + SEO/OG tags
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── public/images/          # 18 self-hosted WebP photos (fast loading)
├── supabase/migrations/    # booking_requests table
└── src/
    ├── pages/              # Home, Services, About, Lookbook, Boutique, Contact
    ├── components/         # Header, Navbar, BookingDrawer, Lookbook, Footer
    ├── lib/                # salon data, booking logic, Supabase client
    └── index.css           # Tailwind + brand tokens (onyx, champagne)
```

## Run locally

Prerequisites: Node.js 20+

```
npm install
npm run dev        # local dev server
npm run build      # production build to dist/
npm run typecheck  # TypeScript check
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` (copy from `.env.example` values or your Supabase project) to enable booking persistence. Without them the site still runs and bookings fall back to WhatsApp.

## Notes

- Photography is license-free stock from Pexels, self-hosted as WebP (65% smaller than the originals) and used as placeholders until real salon photos are supplied.
- Booking flow opens WhatsApp with a pre-filled summary; the Supabase table stores requests for the dashboard.

---

Demo purpose only, 100% customizable · Developed by **Arbab**

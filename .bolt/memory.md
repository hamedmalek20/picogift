# Project memory

## Product intent & audience

- **PicoGift (پیکوگیفت)** — Persian/Farsi RTL e-commerce showcase site for personalized gifts and printed products (mugs, T-shirts, hoodies, puzzles, photo frames, keychains, magnets, custom gifts).
- Audiences: individual customers (سفارش شخصی) and corporate/organizational/bulk buyers (سفارش سازمانی — companies, schools, educational institutions).
- Final destination: a custom WordPress theme. Current build is a Vite/React frontend with structured mock data mirroring future WP REST API responses.

## Brand personality & voice

- Premium, professional, warm; business-oriented tone on corporate pages, friendlier on consumer pages.
- Persian copy throughout; typo-free Persian required (typos caught and fixed during build).

## Visual design & UX direction

- Brand palette: yellow accent on warm off-white background with charcoal text.
- Typography: Vazirmatn (Persian font).
- Layout: RTL, sticky header that compacts on scroll, with product search, mega menus (products, occasions), mobile drawer, comprehensive footer.
- Imagery strategy: one master advertising-style image reused everywhere via CSS crops (`object-fit`, `background-position`, aspect ratios). Every product/portfolio image field must stay independently replaceable with real photography later — never present a master-image crop as a true individual product photo.
- Animations: subtle scroll reveals, fade-ins, gentle hero floating, light parallax, smooth hovers; respect `prefers-reduced-motion`; no heavy animation libraries; no floating contact button.
- Product cards: image, name, short description, "از قیمت پایه" pricing; sticky category filter chips on the products hub; masonry portfolio preview on homepage.
- Product detail page pattern: everything stacked/scroll-comparable — no model dropdowns. Models as alternating full sections with per-model price and "سفارش این مدل" button; راهنمای انتخاب comparison table (name, standout feature, material, price); striped specs list; per-product FAQ accordion (first item open); reviews as display-only stars/quote/author/order-type; corporate CTA; related products.
- Contact form UX: validated fields, sending state, success confirmation with "send another" option, visible error state on failure.

## Decisions, constraints & rationale

- Content/data layer fully separated from UI (structured mock data: 9 categories, 11 products with models/specs/FAQs/reviews, 5 occasions, 6 magazine articles, portfolio, editable site data for about page) — mandatory for WordPress conversion. No hardcoded content in components.
- All order CTAs, links, contact details, and social links are configurable placeholders, never invented values. Order forms (personal/corporate) and WordPress form integration points remain configurable locations only.
- Occasions are reachable via main navigation only — no occasion section on the homepage.
- Built and working: RTL setup, header/footer, full homepage (hero, category cards, why-us, ordering process, portfolio, corporate banner, magazine previews), routing with stub pages, typecheck and production build pass.
- Products hub at `/products` (all-product grid + sticky category filter chips + corporate banner), per-category pages (Persian slug routes like `/products/لیوان`) with breadcrumb, title, intro, product grid, price formatter + reusable product card component, and header search landing on a filtered listing with "no results" state.
- Full product detail pages complete: intro, stacked per-model sections with pricing/order buttons, selection-guide comparison table, full specs, product portfolio, FAQ accordion, display-only reviews (no submission endpoint in scope), corporate CTA, related products — all data from the structured layer.
- **About page built**: brand story, philosophy, six production capabilities, closing CTA — all from editable site data.
- **Contact page built**: contact details (placeholders), social links as buttons, and a working customer message form persisted to a Supabase database table (form is an exception to the mock-data pattern since it needs a real backend to function). Messages table created for this purpose.
- Customer message submissions are the only live data write; no authentication flow is in scope. Any future secrets/keys must live in secure storage, never in memory or code.

## Open questions & assumptions

- Remaining pages: occasion, corporate, and magazine (data already written), plus WordPress conversion documentation.
- Actual contact details, social URLs, order form URLs, and article/company content pending client/WordPress input.
- Placeholder stock photos currently in use; real product photography to replace later per the image-field architecture.
- How Supabase-backed contact messages map to WordPress form handling (e.g. Contact Form 7 / Fluent Forms) during conversion is undecided.
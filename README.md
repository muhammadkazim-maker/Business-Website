# Dar & Saffron — Luxury International E-Commerce Revamp

Branch: `revamp/luxury-food-perfume` (original `main` clothing boutique remains untouched and safe).

## Highlights
- **Luxury Editorial Visual System:** Ivory `#FAF7F2`, Charcoal `#161412`, Gold `#B08D57` (accessible dark bronze `#7A5C2E` for small light-bg text), Deep Olive `#2F3E2C` (food world), Deep Plum `#2E1A2B` (perfume world), `Cormorant Garamond` + `Manrope` + `Noto Nastaliq Urdu` + `Noto Naskh Arabic`.
- **Two Worlds Under One Roof:**
  - **Food & Beverages:** Unbranded studio photography, ingredients, nutrition facts per 100g, allergens, net weight, shelf life, storage, origin, dietary tags, optional verified-only certification badge.
  - **Branded Perfumes:** Honest labelled placeholders (never fake photos of real branded products), full visual scent pyramid (top / heart / base notes), concentration, longevity, sillage, season, occasion, gender, and 2ml sample vials.
- **International Readiness:** Full `en` / `ur` / `ar` translations with true **RTL** switching, `PKR` / `USD` / `AED` / `GBP` multi-currency with fixed per-currency prices, 6 shipping zones with dial codes and dynamic address labels, per-product country restrictions blocked at checkout, COD gating per country, tax/duty notices, `hreflang` tags, and cookie consent.
- **Special Interactive Experiences:** 5-question **Scent Finder Quiz**, **Custom Gift Box Builder** (combine food + perfume + wrapping + message card), instant search overlay with thumbnails, mega menu with category images, carousel, quick view, wishlist, recently viewed, back-in-stock alerts, floating WhatsApp button.
- **Admin Console (`#/admin`):** Dashboard KPIs & low-stock watchlist, products & CSV bulk import, order status updates, customers/newsletter/restock signups, coupons, shipping zones & COD toggle, currencies, honest payment gateway status list, staff roles, and live no-code brand/banner/hero text editor.

## Important: What Still Requires a Production Backend & Merchant Setup
This repository runs as a clean zero-build client-side web app (using `localStorage` for state preview). Before taking real live payments or storing real customer PII, connect:
1. Real HTTPS backend API & database (PostgreSQL / Supabase / Stripe / custom Node/Rails/Django).
2. Server-side password hashing (Argon2/bcrypt), signed sessions, protected Admin routes, rate limiting, and server-side price/stock validation.
3. Real payment merchant accounts:
   - **Pakistan cards:** PayFast / Safepay (KYB required).
   - **Pakistan wallets:** JazzCash / Easypaisa Merchant APIs.
   - **International cards:** Stripe (requires eligible non-PK entity e.g. UK/US/UAE).
4. Transactional email provider (order confirmations, password resets, back-in-stock alerts).
5. Authorized brand names, logos, real product photography, halal/lab proof PDFs, and legal counsel review for Privacy & Terms drafts.

# Implementation Plan — Luxury International E-Commerce Revamp

## 1. Audit of Existing Project (`main` branch)
- **Previous site:** `Meher Atelier` — a zero-build static women's clothing boutique (`index.html`, `css/tokens.css`, `css/styles.css`, `js/icons.js`, `js/data.js`, `js/store.js`, `js/app.js`, 11 editorial clothing `.jpg` images).
- **Environment:** Windows without local Node.js, Python, or `git` CLI; official `gh` CLI connected as `muhammadkazim-maker`.
- **Safety:** Original `main` branch (`287c7e165fe2eec5897cbf62ba0825109d33aea1`) and local `meher-atelier/` folder remain completely untouched. All revamp work lives in `meher-atelier-revamp/` and pushes to the new GitHub branch `revamp/luxury-food-perfume`.
- **Existing working features preserved:** Responsive sticky header, live search, category filtering, quick view, slide-over cart with `localStorage` persistence, checkout validation, floating/direct WhatsApp ordering, contact form validation, zero console errors.

## 2. Target Architecture (Zero-Build Modular SPA + Static Readiness)
To work reliably everywhere (double-click, GitHub Pages, Netlify, Vercel) with clean URLs/hash routing and zero build dependency failures:
- `index.html` — Semantic shell with SEO meta, Open Graph, JSON-LD `Store` / `Organization` schema, `hreflang` placeholders, Google Fonts (`Cormorant Garamond`, `Manrope`, `Noto Nastaliq Urdu`, `Noto Naskh Arabic`), and clean script loading order.
- `css/tokens.css` — 8px spacing scale, 12-column grid, Ivory `#FAF7F2`, Charcoal `#161412`, Gold `#B08D57` (plus accessible dark bronze `#7A5C2E` for small light-bg text), Deep Olive `#2F3E2C`, Deep Plum `#2E1A2B`, typography & RTL rules, reduced-motion support.
- `css/styles.css` — Unified design system for buttons, inputs, cards, badges, skeletons, mega menu, modals, drawers, carousel, Scent Finder, Gift Box Builder, checkout, account, admin panel, and mobile bottom bar.
- `js/icons.js` — Single uniform Lucide-style inline SVG icon set.
- `js/locales/` — `en.js`, `ur.js`, `ar.js` complete translation dictionaries with full RTL support (`dir="rtl"`, Noto Nastaliq Urdu / Noto Naskh Arabic taller line heights).
- `js/data/config.js` — Editable brand details, countries, shipping zones, country restrictions, tax/duty notes, payment gateways (COD enabled per country; unconnected gateways hidden and documented), currencies (`PKR`, `USD`, `AED`, `GBP`), categories, staff roles.
- `js/data/products.js` — Rich Food & Beverages catalog (ingredients, nutrition, allergens, net weight, shelf life, storage, origin, dietary tags, unbranded artisan photography) + Branded Perfumes catalog (visual scent pyramid top/heart/base notes, scent family, concentration, volume, longevity, season/occasion, gender, sample sizes, architectural labelled placeholders — zero fake branded photos).
- `js/store.js` — Persistent app state (cart, coupons, order note, wishlist, recently viewed, back-in-stock alerts, newsletter signups, orders, customer accounts, cookie consent, selected country/lang/currency, admin overrides for banners/text/products/orders/zones/currencies/staff/coupons).
- `js/i18n.js` — Translation helper, currency formatter (fixed per-currency prices editable in Admin), local date/number formatting (`Intl`), country-specific phone codes & address fields.
- `js/router.js` — Clean hash router (`#/`, `#/shop`, `#/shop/food`, `#/shop/perfumes`, `#/shop/gifts`, `#/shop/new`, `#/shop/offers`, `#/product/:slug`, `#/scent-finder`, `#/gift-builder`, `#/checkout`, `#/account`, `#/admin`, `#/about`, `#/contact`, `#/faq`, `#/shipping`, `#/returns`, `#/privacy`, `#/terms`, `#/404`). Legacy anchors redirect cleanly.
- `js/components/` — Header (transparent→solid, mega menu, instant search with thumbnails, selectors), Cart Drawer, Quick View Modal, Mobile Menu & Bottom Bar, Floating WhatsApp button, Cookie Banner, Skeleton Loaders, Toast.
- `js/views/` — Home (all 13 sections in exact order; Reviews hidden because no real verified reviews yet), Shop/Category (all filters + removable chips + 4-col desktop/2-col mobile), Product Detail (gallery zoom, scent pyramid / nutrition facts, sticky mobile buy bar, related & recently viewed), Scent Finder (5-question quiz), Gift Box Builder (combine food + perfume + wrapping + card), Checkout (3-step guest flow with country restriction blocking, COD gating, tax/duty notices), Account, Admin Panel, Content Pages + 404.
- `sitemap.xml` & `robots.txt` — SEO readiness.

## 3. Strict Compliance & Honesty Boundaries
- **No fake reviews, ratings, awards, customer counts, or countdown timers.**
- **No fake photos of real branded perfumes.** Generic unbranded editorial photography is generated strictly for food/beverages & unbranded mood/gift photography; branded perfume SKUs use elegant labelled studio placeholders until authorized imagery is supplied.
- **No fake payment processing.** Only Cash on Delivery (enabled countries) is shown at checkout; Card/Stripe, JazzCash, Easypaisa, and PayPal are cleanly hidden and documented as requiring real merchant accounts & server-side verification.
- **Backend requirements transparently documented** (real password hashing, server-side price/stock validation, rate limiting, HTTPS API, transactional emails, persistent database, CSV/image hosting).

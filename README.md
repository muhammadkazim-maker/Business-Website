# Meher Atelier

A modern, responsive, zero-build storefront designed for a boutique Pakistani clothing business. Features bespoke editorial styling, interactive catalog filtering and search, a quick-view product modal with sizing, a slide-over order bag with free-shipping progress, Cash on Delivery checkout, and direct WhatsApp ordering.

## Preview Locally

No build step or dependencies required — simply open `index.html` in any modern web browser, or serve the folder with any static HTTP server.

## Customize Brand & Products

Edit `js/data.js` to update:
- `config`: brand name, founder name, currency prefix, WhatsApp number, email, phone, address, hours, and delivery fees.
- `products`: titles, descriptions, prices, fabric/care notes, sizes, badges, and imagery.
- `pillars`, `testimonials`, and `trustPoints`.

## Project Structure

```text
meher-atelier/
├── index.html          # Main semantic page markup
├── css/
│   ├── tokens.css      # Design system color, type, spacing & shadow tokens
│   └── styles.css      # Responsive layout and component styles
├── js/
│   ├── icons.js        # Consistent inline SVG line icons
│   ├── data.js         # Brand config, catalog, reviews & value pillars
│   ├── store.js        # Cart state with localStorage persistence
│   └── app.js          # Filtering, quick view, cart drawer & validation
└── assets/
    └── images/         # Editorial & studio product photography
```

## Deploy

Ready for one-click static hosting on **GitHub Pages**, **Netlify**, or **Vercel**.

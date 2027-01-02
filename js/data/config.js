/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Editable Store Config, 9 Categories,
   Countries, Currencies & Honest Payment Gateways
   ========================================================================== */

window.DSConfig = {
  brand: {
    name: 'Mahdi Flourish Collection',
    shortName: 'MFC',
    monogram: 'MFC',
    tagline: 'Faith • Elegance • Quality',
    logo: 'assets/images/mfc-logo.png',
    homeCountry: 'PK',
    whatsappNumber: '923000000000',
    phoneDisplay: '+92 300 000 0000',
    email: 'orders@mahdiflourish.com',
    address: 'Studio Address — Update in Admin Settings',
    hours: 'Mon – Sat · 10:00 AM – 7:00 PM PKT',
    social: { instagram: 'https://instagram.com/', facebook: 'https://facebook.com/' }
  },

  /* Exact 10 primary navigation portions in exact required order */
  navItems: [
    { key: 'home', label: 'Home', href: '#/', match: '' },
    { key: 'hijab', label: 'Hijab', href: '#/shop/hijab', match: 'hijab' },
    { key: 'books', label: 'Books', href: '#/shop/books', match: 'books' },
    { key: 'cosmetics', label: 'Cosmetics', href: '#/shop/cosmetics', match: 'cosmetics' },
    { key: 'perfumes', label: 'Perfumes', href: '#/shop/perfumes', match: 'perfumes' },
    { key: 'foodItems', label: 'Food Items', href: '#/shop/food-items', match: 'food-items' },
    { key: 'dresses', label: 'Dresses', href: '#/shop/dresses', match: 'dresses' },
    { key: 'tabarrukat', label: 'Tabarrukat', href: '#/shop/tabarrukat', match: 'tabarrukat' },
    { key: 'bags', label: 'Bags', href: '#/shop/bags', match: 'bags' },
    { key: 'banners', label: 'Banners', href: '#/shop/banners', match: 'banners' }
  ],

  /* All 9 store categories */
  categories: [
    { id: 'hijab', name: 'Hijab', icon: 'scarf', tint: '#0B4D43', desc: 'Elegant, breathable Iranian chadors, floral namaz chadars, maghnaehs, and everyday chiffon, jersey & matte silk wraps crafted for effortless modesty, graceful drape, and all-day comfort.', image: 'assets/images/cat-hijab.svg' },
    { id: 'books', name: 'Books', icon: 'book', tint: '#1D3530', desc: 'A thoughtfully curated library of enriching Islamic literature, timeless reflections, Arabic-Urdu-English dua collections, ethics, and inspiring family & young reader editions chosen to nurture faith and knowledge.', image: 'assets/images/cat-books.jpg' },
    { id: 'cosmetics', name: 'Cosmetics', icon: 'sparkles', tint: '#2E2B25', desc: 'Gentle, authentic everyday personal care essentials—botanical shampoos, artisan soaps, nourishing hair oils, oral care, and spa staples crafted for clean, refreshing daily routines.', image: 'assets/images/cat-cosmetics.svg' },
    { id: 'perfumes', name: 'Perfumes', icon: 'flacon', tint: '#1B2E2B', desc: 'Long-lasting luxury Eau de Parfum, rich traditional attar oils, smoky oud blends, and curated discovery vials crafted with layered scent pyramids that linger gracefully from morning through evening.', image: 'assets/images/world-perfume.jpg' },
    { id: 'food-items', name: 'Food Items', icon: 'leaf', tint: '#233A2E', desc: 'Authentic Iranian gourmet delicacies and wholesome pantry favorites—pistachio dark chocolates, artisanal biscuits and toffees, pure highland honey, royal stuffed dates, crimson saffron, and rose-pistachio nougat.', image: 'assets/images/world-food.jpg' },
    { id: 'dresses', name: 'Dresses', icon: 'shirt', tint: '#123832', desc: 'Refined modest couture, tailored abayas, flowing everyday dresses, and breathable festive silhouettes designed with graceful cuts, soft fabrics, and timeless elegance for every occasion.', image: 'assets/images/cat-dresses.svg' },
    { id: 'tabarrukat', name: 'Tabarrukat', icon: 'crescent', tint: '#142A27', desc: 'Sacred keepsakes and meaningful spiritual gifts—authentic Karbala clay Sajdagah (Mohr-e-Namaz), fine stone tasbeehs, traditional Iranian checkered Baseej/Chafiyeh scarves, prayer mats, and majlis gift sets.', image: 'assets/images/cat-tabarrukat.jpg' },
    { id: 'bags', name: 'Bags', icon: 'handbag', tint: '#2A2722', desc: 'Structured everyday totes, quilted crossbody purses, and refined occasion handbags crafted with durable finishes, thoughtful compartments, and timeless silhouettes that elevate any outfit.', image: 'assets/images/cat-bags.svg' },
    { id: 'banners', name: 'Banners', icon: 'flag', tint: '#064E43', desc: 'Ceremonial deep emerald and black velvet Islamic banners adorned with intricate gold and silver calligraphy, fine embroidery, and decorative tassels for home, majlis, Eid, and commemorative spaces.', image: 'assets/images/cat-banners.svg' }
  ],

  currencies: {
    PKR: { code: 'PKR', symbol: 'Rs.', decimals: 0, rateFromPKR: 1, name: 'Pakistani Rupee' },
    USD: { code: 'USD', symbol: '$', decimals: 2, rateFromPKR: 0.0036, name: 'US Dollar' },
    AED: { code: 'AED', symbol: 'AED', decimals: 2, rateFromPKR: 0.0132, name: 'UAE Dirham' },
    GBP: { code: 'GBP', symbol: '£', decimals: 2, rateFromPKR: 0.0028, name: 'British Pound' }
  },

  countries: {
    PK: {
      code: 'PK', name: 'Pakistan', dialCode: '+92', defaultCurrency: 'PKR',
      codEnabled: true, shippingPKR: 350, freeOverPKR: 10000, taxRate: 0,
      etaDays: '2–4 business days', regionLabel: 'Province', postalLabel: 'Postal Code',
      dutyNotice: 'Prices include applicable local charges where required. No import duties apply.'
    },
    AE: {
      code: 'AE', name: 'United Arab Emirates', dialCode: '+971', defaultCurrency: 'AED',
      codEnabled: false, shippingPKR: 4200, freeOverPKR: 35000, taxRate: 0.05,
      etaDays: '4–6 business days', regionLabel: 'Emirate', postalLabel: 'PO Box / Area',
      dutyNotice: 'Estimated VAT (5%) shown at checkout. Any courier clearance fees are recipient responsibility.'
    },
    SA: {
      code: 'SA', name: 'Saudi Arabia', dialCode: '+966', defaultCurrency: 'USD',
      codEnabled: false, shippingPKR: 4600, freeOverPKR: 40000, taxRate: 0.15,
      etaDays: '5–8 business days', regionLabel: 'Province / City', postalLabel: 'Postal Code',
      dutyNotice: 'Import VAT/customs may apply upon arrival depending on declared shipment value.'
    },
    GB: {
      code: 'GB', name: 'United Kingdom', dialCode: '+44', defaultCurrency: 'GBP',
      codEnabled: false, shippingPKR: 6200, freeOverPKR: 48000, taxRate: 0,
      etaDays: '6–9 business days', regionLabel: 'County', postalLabel: 'Postcode',
      dutyNotice: 'Shipped DDU. UK VAT and import duties may be collected by the carrier.'
    },
    US: {
      code: 'US', name: 'United States', dialCode: '+1', defaultCurrency: 'USD',
      codEnabled: false, shippingPKR: 6900, freeOverPKR: 52000, taxRate: 0,
      etaDays: '6–10 business days', regionLabel: 'State', postalLabel: 'ZIP Code',
      dutyNotice: 'Alcohol-based perfumes & select food items face air-freight/FDA restrictions.'
    },
    CA: {
      code: 'CA', name: 'Canada', dialCode: '+1', defaultCurrency: 'USD',
      codEnabled: false, shippingPKR: 6700, freeOverPKR: 50000, taxRate: 0,
      etaDays: '7–11 business days', regionLabel: 'Province', postalLabel: 'Postal Code',
      dutyNotice: 'Provincial taxes and customs duties may be assessed upon import.'
    }
  },

  paymentGateways: [
    { id: 'cod', name: 'Cash on Delivery (COD)', connected: true, countries: ['PK'], note: 'Active for enabled countries only (currently Pakistan).' },
    { id: 'bank', name: 'Manual Bank Transfer', connected: true, countries: ['PK', 'AE', 'SA', 'GB', 'US', 'CA'], note: 'Order held pending manual verification; bank details supplied after confirmation.' },
    { id: 'jazzcash', name: 'JazzCash Merchant API', connected: false, countries: ['PK'], note: 'Hidden from checkout until merchant registration & server-side IPN are connected.' },
    { id: 'easypaisa', name: 'Easypaisa Merchant API', connected: false, countries: ['PK'], note: 'Hidden from checkout until merchant registration & webhook verification are connected.' },
    { id: 'stripe', name: 'Stripe (Cards / Apple Pay)', connected: false, countries: ['GB', 'US', 'AE', 'CA'], note: 'Hidden from checkout. Requires eligible foreign entity (e.g. UK/US/UAE).' },
    { id: 'payfast', name: 'PayFast / Safepay (Pakistan Cards)', connected: false, countries: ['PK'], note: 'Hidden from checkout until KYB approval is complete.' }
  ],

  defaultCoupons: [
    { code: 'WELCOME10', type: 'percent', value: 10, minPKR: 3000, active: true, label: '10% off qualifying orders' },
    { code: 'MFC500', type: 'fixedPKR', value: 500, minPKR: 5000, active: true, label: 'Rs. 500 off orders above Rs. 5,000' }
  ],

  staffRoles: [
    { name: 'Store Owner', email: 'owner@mahdiflourish.com', role: 'Owner', access: 'Full access incl. currencies, gateways & staff' },
    { name: 'Operations Lead', email: 'ops@mahdiflourish.com', role: 'Fulfillment', access: 'Orders, tracking updates & low-stock alerts' },
    { name: 'Merchandiser', email: 'catalog@mahdiflourish.com', role: 'Catalog', access: 'Products, variants, banners & CSV imports' }
  ],

  verifiedReviews: []
};

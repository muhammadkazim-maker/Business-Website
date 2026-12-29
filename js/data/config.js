/* ==========================================================================
   Dar & Saffron — Editable Store Config, Countries, Currencies & Gateways
   Note: Values marked provisional should be updated with real merchant data
   via this file or Admin Panel -> Content & Settings.
   ========================================================================== */

window.DSConfig = {
  brand: {
    name: 'Dar & Saffron',
    monogram: 'D&S',
    tagline: 'Fine Pantry & Curated Perfumery',
    provisionalNotice: true,
    homeCountry: 'PK',
    whatsappNumber: '923000000000', // Replace with real WhatsApp number
    phoneDisplay: '+92 300 000 0000',
    email: 'hello@example-store.com',
    address: 'Studio Address — Update in Admin Settings',
    hours: 'Mon – Sat · 10:00 AM – 7:00 PM PKT',
    social: { instagram: 'https://instagram.com/', facebook: 'https://facebook.com/' }
  },

  currencies: {
    PKR: { code: 'PKR', symbol: 'Rs.', decimals: 0, rateFromPKR: 1, name: 'Pakistani Rupee' },
    USD: { code: 'USD', symbol: '$', decimals: 2, rateFromPKR: 0.0036, name: 'US Dollar' },
    AED: { code: 'AED', symbol: 'AED', decimals: 2, rateFromPKR: 0.0132, name: 'UAE Dirham' },
    GBP: { code: 'GBP', symbol: '£', decimals: 2, rateFromPKR: 0.0028, name: 'British Pound' }
  },

  countries: {
    PK: {
      code: 'PK', name: 'Pakistan', dialCode: '+92', defaultCurrency: 'PKR',
      codEnabled: true, shippingPKR: 350, freeOverPKR: 12000, taxRate: 0,
      etaDays: '2–4 business days', regionLabel: 'Province', postalLabel: 'Postal Code',
      dutyNotice: 'Local prices include applicable sales taxes where required. No import duties apply.'
    },
    AE: {
      code: 'AE', name: 'United Arab Emirates', dialCode: '+971', defaultCurrency: 'AED',
      codEnabled: false, shippingPKR: 4200, freeOverPKR: 35000, taxRate: 0.05,
      etaDays: '4–6 business days', regionLabel: 'Emirate', postalLabel: 'PO Box / Area',
      dutyNotice: 'VAT (5%) estimated at checkout. Any courier customs clearance fees are the recipient’s responsibility.'
    },
    SA: {
      code: 'SA', name: 'Saudi Arabia', dialCode: '+966', defaultCurrency: 'USD',
      codEnabled: false, shippingPKR: 4600, freeOverPKR: 40000, taxRate: 0.15,
      etaDays: '5–8 business days', regionLabel: 'Province / City', postalLabel: 'Postal Code',
      dutyNotice: 'Saudi import VAT/customs may apply upon arrival depending on declared shipment value.'
    },
    GB: {
      code: 'GB', name: 'United Kingdom', dialCode: '+44', defaultCurrency: 'GBP',
      codEnabled: false, shippingPKR: 6200, freeOverPKR: 48000, taxRate: 0,
      etaDays: '6–9 business days', regionLabel: 'County', postalLabel: 'Postcode',
      dutyNotice: 'Shipped DDU (Delivered Duty Unpaid). UK VAT and import duties may be collected by the carrier.'
    },
    US: {
      code: 'US', name: 'United States', dialCode: '+1', defaultCurrency: 'USD',
      codEnabled: false, shippingPKR: 6900, freeOverPKR: 52000, taxRate: 0,
      etaDays: '6–10 business days', regionLabel: 'State', postalLabel: 'ZIP Code',
      dutyNotice: 'Alcohol-based perfumes & select agricultural goods face air-freight/FDA import restrictions.'
    },
    CA: {
      code: 'CA', name: 'Canada', dialCode: '+1', defaultCurrency: 'USD',
      codEnabled: false, shippingPKR: 6700, freeOverPKR: 50000, taxRate: 0,
      etaDays: '7–11 business days', regionLabel: 'Province', postalLabel: 'Postal Code',
      dutyNotice: 'Provincial taxes and customs duties may be assessed by the carrier upon import.'
    }
  },

  /* Strictly honest payment gateway list — unconnected gateways stay HIDDEN from checkout */
  paymentGateways: [
    { id: 'cod', name: 'Cash on Delivery (COD)', connected: true, countries: ['PK'], note: 'Active for enabled countries only (currently Pakistan).' },
    { id: 'bank', name: 'Manual Bank Transfer', connected: true, countries: ['PK', 'AE', 'SA', 'GB', 'US', 'CA'], note: 'Order held pending manual verification; bank details supplied after confirmation.' },
    { id: 'jazzcash', name: 'JazzCash Merchant API', connected: false, countries: ['PK'], note: 'Hidden from checkout. Requires Pakistani merchant registration & server-side IPN verification.' },
    { id: 'easypaisa', name: 'Easypaisa Merchant API', connected: false, countries: ['PK'], note: 'Hidden from checkout. Requires Pakistani merchant registration & server-side webhook verification.' },
    { id: 'stripe', name: 'Stripe (Cards / Apple Pay)', connected: false, countries: ['GB', 'US', 'AE', 'CA'], note: 'Hidden from checkout. Note: Stripe does not natively onboard Pakistan-registered entities — requires eligible foreign entity (e.g., UK/US/UAE).' },
    { id: 'payfast', name: 'PayFast / Safepay (Pakistan Cards)', connected: false, countries: ['PK'], note: 'Hidden from checkout. Supports Pakistan-registered merchants for Visa/Mastercard once KYB-approved.' }
  ],

  defaultCoupons: [
    { code: 'WELCOME10', type: 'percent', value: 10, minPKR: 3000, active: true, label: '10% off qualifying orders' },
    { code: 'GIFT500', type: 'fixedPKR', value: 500, minPKR: 5000, active: true, label: 'Rs. 500 off gift orders' }
  ],

  staffRoles: [
    { name: 'Store Owner', email: 'owner@example-store.com', role: 'Owner', access: 'Full access incl. currencies, gateways & staff' },
    { name: 'Operations Lead', email: 'ops@example-store.com', role: 'Fulfillment', access: 'Orders, tracking updates & low-stock alerts' },
    { name: 'Merchandiser', email: 'catalog@example-store.com', role: 'Catalog', access: 'Products, variants, banners & CSV imports' }
  ],

  categories: [
    { id: 'honey', world: 'food', name: 'Raw Honey', image: 'assets/images/food-honey.jpg' },
    { id: 'spices', world: 'food', name: 'Saffron & Spices', image: 'assets/images/food-saffron.jpg' },
    { id: 'tea-coffee', world: 'food', name: 'Tea & Coffee', image: 'assets/images/food-tea.jpg' },
    { id: 'pantry', world: 'food', name: 'Oils & Dates', image: 'assets/images/food-olive-oil.jpg' },
    { id: 'oud-amber', world: 'perfume', name: 'Oud & Amber', image: 'assets/images/world-perfume.jpg' },
    { id: 'floral-fresh', world: 'perfume', name: 'Floral & Fresh', image: 'assets/images/spotlight-perfume.jpg' },
    { id: 'gifts', world: 'gifts', name: 'Gift Hampers', image: 'assets/images/gift-box.jpg' }
  ],

  /* Reviews intentionally EMPTY — strict rule: real verified reviews only; hide section when empty */
  verifiedReviews: []
};

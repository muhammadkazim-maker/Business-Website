/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Curated 9-Category Catalog
   Categories: hijab, books, cosmetics, perfumes, food-items, dresses,
   tabarrukat, bags, banners.
   Uses verified existing assets for Food Items & Perfumes, and crisp
   emerald/gold category-themed placeholders where photos are awaiting upload.
   ========================================================================== */

window.DSProducts = [
  /* ===================== 1. HIJAB ===================== */
  {
    id: 'mfc-emerald-chiffon-hijab',
    slug: 'emerald-georgette-chiffon-hijab',
    category: 'hijab',
    brand: 'MFC Modesty',
    name: 'Emerald Georgette Chiffon Hijab',
    subtitle: 'Lightweight, opaque-friendly drape in signature deep emerald teal with neatly rolled hems.',
    isNew: true,
    isFeatured: true,
    onOffer: false,
    image: null,
    photoPending: true,
    placeholderTint: '#064E43',
    placeholderIcon: 'scarf',
    stock: 28,
    restrictedCountries: [],
    variants: [
      { id: 'std', label: 'Standard (72 × 28 in)', sku: 'MFC-HJ01-S', prices: { PKR: 1650, USD: 7, AED: 25, GBP: 5.5 }, comparePKR: null, stock: 20 },
      { id: 'maxi', label: 'Maxi (80 × 30 in)', sku: 'MFC-HJ01-M', prices: { PKR: 1950, USD: 8.5, AED: 30, GBP: 6.5 }, comparePKR: null, stock: 8 }
    ],
    specs: [['Fabric', 'Soft Korean Georgette Chiffon'], ['Finish', 'Micro-rolled edges'], ['Care', 'Gentle hand wash cold'], ['Opacity', 'Medium-high (pin-friendly)']]
  },
  {
    id: 'mfc-ivory-jersey-hijab',
    slug: 'ivory-breathable-jersey-hijab',
    category: 'hijab',
    brand: 'MFC Modesty',
    name: 'Ivory Everyday Cotton Jersey Hijab',
    subtitle: 'No-slip, breathable stretch cotton jersey made for effortless all-day wear without pins.',
    isNew: false,
    isFeatured: false,
    onOffer: true,
    image: null,
    photoPending: true,
    placeholderTint: '#1D3530',
    placeholderIcon: 'scarf',
    stock: 22,
    restrictedCountries: [],
    variants: [
      { id: 'std', label: 'Standard (70 × 27 in)', sku: 'MFC-HJ02-S', prices: { PKR: 1450, USD: 6, AED: 22, GBP: 4.8 }, comparePKR: 1750, stock: 22 }
    ],
    specs: [['Fabric', 'Combed Cotton Viscose Jersey'], ['Season', 'All-season breathable'], ['Care', 'Machine wash cold gentle']]
  },
  {
    id: 'mfc-gold-trim-silk-hijab',
    slug: 'champagne-gold-border-silk-hijab',
    category: 'hijab',
    brand: 'MFC Occasion',
    name: 'Gold-Bordered Matte Silk Hijab',
    subtitle: 'Subtle brushed satin luster finished with delicate gold piping for Eid and gatherings.',
    isNew: true,
    isFeatured: false,
    onOffer: false,
    image: null,
    photoPending: true,
    placeholderTint: '#0A574B',
    placeholderIcon: 'scarf',
    stock: 14,
    restrictedCountries: [],
    variants: [
      { id: 'std', label: '72 × 28 in', sku: 'MFC-HJ03-S', prices: { PKR: 2450, USD: 10.5, AED: 38, GBP: 8.5 }, comparePKR: null, stock: 14 }
    ],
    specs: [['Fabric', 'Matte Medallion Silk Blend'], ['Edge', 'Delicate brushed gold border'], ['Occasion', 'Formal & festive']]
  },

  /* ===================== 2. BOOKS ===================== */
  {
    id: 'mfc-nahj-reflections',
    slug: 'reflections-of-wisdom-hardcover',
    category: 'books',
    brand: 'MFC Library',
    name: 'Reflections of Wisdom — Hardcover',
    subtitle: 'Selected timeless sermons, letters, and ethical reflections presented on cream matte paper.',
    isNew: false,
    isFeatured: true,
    onOffer: false,
    image: null,
    photoPending: true,
    placeholderTint: '#16302B',
    placeholderIcon: 'book',
    stock: 19,
    restrictedCountries: [],
    variants: [
      { id: 'hc', label: 'English Hardcover', sku: 'MFC-BK01-EN', prices: { PKR: 2800, USD: 12, AED: 44, GBP: 9.5 }, comparePKR: null, stock: 12 },
      { id: 'ur', label: 'Urdu Edition', sku: 'MFC-BK01-UR', prices: { PKR: 2400, USD: 10, AED: 37, GBP: 8 }, comparePKR: null, stock: 7 }
    ],
    specs: [['Binding', 'Smyth-sewn linen hardcover'], ['Pages', '384 cream acid-free pages'], ['Ribbon', 'Gold woven bookmark ribbon']]
  },
  {
    id: 'mfc-daily-duas-pocket',
    slug: 'pocket-companion-duas-munajat',
    category: 'books',
    brand: 'MFC Library',
    name: 'Pocket Companion: Duas & Munajat',
    subtitle: 'Compact Arabic-Urdu-English supplication booklet designed to travel easily in any bag.',
    isNew: true,
    isFeatured: false,
    onOffer: false,
    image: null,
    photoPending: true,
    placeholderTint: '#064E43',
    placeholderIcon: 'book',
    stock: 35,
    restrictedCountries: [],
    variants: [
      { id: 'pk', label: 'Pocket Edition (Hardbound)', sku: 'MFC-BK02-PK', prices: { PKR: 950, USD: 4.5, AED: 16, GBP: 3.5 }, comparePKR: null, stock: 35 }
    ],
    specs: [['Languages', 'Arabic with Urdu & English'], ['Size', '4 × 6 in pocket format'], ['Cover', 'Gold-foil emerald cover']]
  },
  {
    id: 'mfc-family-stories-set',
    slug: 'illustrated-moral-stories-children',
    category: 'books',
    brand: 'MFC Kids',
    name: 'Moral Stories Set for Young Readers',
    subtitle: 'Set of 3 warm, thoughtfully written storybooks celebrating kindness, honesty, and patience.',
    isNew: true,
    isFeatured: false,
    onOffer: true,
    image: null,
    photoPending: true,
    placeholderTint: '#1F3F38',
    placeholderIcon: 'book',
    stock: 16,
    restrictedCountries: [],
    variants: [
      { id: 'set3', label: '3-Book Gift Set', sku: 'MFC-BK03-S3', prices: { PKR: 2250, USD: 9.5, AED: 35, GBP: 7.5 }, comparePKR: 2700, stock: 16 }
    ],
    specs: [['Age Range', '5–11 years'], ['Format', 'Matte laminated softcovers'], ['Count', '3 volumes in slip sleeve']]
  },

  /* ===================== 3. COSMETICS ===================== */
  {
    id: 'mfc-rosewater-mist',
    slug: 'botanical-rosewater-face-mist',
    category: 'cosmetics',
    brand: 'MFC Botanicals',
    name: 'Damask Rosewater Hydrating Mist',
    subtitle: 'Steam-distilled floral hydrosol mist in frosted glass to refresh and calm daily skin.',
    isNew: true,
    isFeatured: false,
    onOffer: false,
    image: null,
    photoPending: true,
    placeholderTint: '#2B2A24',
    placeholderIcon: 'sparkles',
    stock: 20,
    restrictedCountries: [],
    variants: [
      { id: '100ml', label: '100ml Spray Bottle', sku: 'MFC-CS01-100', prices: { PKR: 1850, USD: 8, AED: 29, GBP: 6.2 }, comparePKR: null, stock: 20 }
    ],
    specs: [['Size', '100ml'], ['Key Note', 'Steam-distilled rose hydrosol'], ['Skin Type', 'All skin types'], ['Packaging', 'UV frosted glass atomizer']]
  },
  {
    id: 'mfc-herbal-lip-tint',
    slug: 'shea-rose-tinted-lip-balm',
    category: 'cosmetics',
    brand: 'MFC Botanicals',
    name: 'Shea & Rose Velvet Lip Tint',
    subtitle: 'Sheer buildable tint enriched with plant waxes and sweet almond oil for soft hydration.',
    isNew: false,
    isFeatured: false,
    onOffer: true,
    image: null,
    photoPending: true,
    placeholderTint: '#36272B',
    placeholderIcon: 'sparkles',
    stock: 26,
    restrictedCountries: [],
    variants: [
      { id: 'rose', label: 'Muted Rose (4g)', sku: 'MFC-CS02-R', prices: { PKR: 1200, USD: 5.5, AED: 19, GBP: 4.2 }, comparePKR: 1500, stock: 14 },
      { id: 'berry', label: 'Warm Berry (4g)', sku: 'MFC-CS02-B', prices: { PKR: 1200, USD: 5.5, AED: 19, GBP: 4.2 }, comparePKR: 1500, stock: 12 }
    ],
    specs: [['Net Weight', '4g'], ['Finish', 'Soft satin sheer tint'], ['Storage', 'Keep away from direct heat']]
  },

  /* ===================== 4. PERFUMES (Verified photos + Pyramids) ===================== */
  {
    id: 'mfc-amber-oud-extrait',
    slug: 'amber-oud-extrait-edition-01',
    category: 'perfumes',
    brand: 'MFC Apothecary',
    name: 'Amber Oud Extrait — Edition 01',
    subtitle: 'Deep resinous oud, warm ambergris accord, and smoked saffron crafted for evening wear.',
    isNew: false,
    isFeatured: true,
    onOffer: false,
    image: 'assets/images/world-perfume.jpg',
    hoverImage: 'assets/images/spotlight-perfume.jpg',
    gallery: ['assets/images/world-perfume.jpg', 'assets/images/spotlight-perfume.jpg'],
    photoPending: false,
    stock: 12,
    restrictedCountries: ['US'],
    perfumeMeta: {
      gender: 'Unisex',
      family: 'Oud & Amber',
      concentration: 'Extrait de Parfum',
      longevity: '10–12 hours',
      sillage: 'Moderate to Strong',
      season: 'Autumn / Winter / Evening',
      occasion: 'Formal Gatherings & Celebrations',
      pyramid: { top: ['Saffron', 'Black Pepper', 'Bergamot'], heart: ['Smoked Oud', 'Damask Rose', 'Labdanum'], base: ['Amber Resin', 'Sandalwood', 'Dark Musk'] },
      quizTags: ['warm', 'evening', 'oud', 'rich', 'cool']
    },
    variants: [
      { id: '2ml', label: '2ml Sample Vial', sku: 'MFC-PF01-2', prices: { PKR: 1100, USD: 5, AED: 18, GBP: 4 }, comparePKR: null, stock: 25 },
      { id: '50ml', label: '50ml Flacon', sku: 'MFC-PF01-50', prices: { PKR: 18500, USD: 72, AED: 265, GBP: 58 }, comparePKR: null, stock: 8 },
      { id: '100ml', label: '100ml Flacon', sku: 'MFC-PF01-100', prices: { PKR: 28900, USD: 112, AED: 410, GBP: 89 }, comparePKR: 31500, stock: 4 }
    ]
  },
  {
    id: 'mfc-neroli-white-musk',
    slug: 'neroli-white-musk-edp',
    category: 'perfumes',
    brand: 'MFC Apothecary',
    name: 'Neroli & White Musk EDP',
    subtitle: 'Crisp sunlit Calabrian citrus lifted by orange blossom and clean skin musk.',
    isNew: true,
    isFeatured: true,
    onOffer: false,
    image: 'assets/images/spotlight-perfume.jpg',
    gallery: ['assets/images/spotlight-perfume.jpg', 'assets/images/world-perfume.jpg'],
    photoPending: false,
    stock: 16,
    restrictedCountries: [],
    perfumeMeta: {
      gender: 'Unisex',
      family: 'Fresh & Citrus',
      concentration: 'Eau de Parfum',
      longevity: '6–8 hours',
      sillage: 'Intimate to Moderate',
      season: 'Spring / Summer / Daily',
      occasion: 'Office, Daytime & Travel',
      pyramid: { top: ['Neroli', 'Bergamot', 'Petitgrain'], heart: ['Orange Blossom', 'White Tea', 'Jasmine'], base: ['White Musk', 'Cedarwood', 'Ambrette'] },
      quizTags: ['fresh', 'daytime', 'citrus', 'clean', 'warm']
    },
    variants: [
      { id: '2ml', label: '2ml Sample Vial', sku: 'MFC-PF02-2', prices: { PKR: 950, USD: 4.5, AED: 16, GBP: 3.5 }, comparePKR: null, stock: 22 },
      { id: '100ml', label: '100ml Flacon', sku: 'MFC-PF02-100', prices: { PKR: 21500, USD: 84, AED: 308, GBP: 66 }, comparePKR: null, stock: 16 }
    ]
  },
  {
    id: 'mfc-damask-rose-attar',
    slug: 'damask-rose-attar-oil',
    category: 'perfumes',
    brand: 'MFC Apothecary',
    name: 'Damask Rose & Patchouli Oil',
    subtitle: 'Alcohol-free concentrated attar blending velvety rose petals with warm benzoin.',
    isNew: false,
    isFeatured: false,
    onOffer: true,
    image: null,
    photoPending: true,
    placeholderTint: '#2E1F2A',
    placeholderIcon: 'flacon',
    stock: 9,
    restrictedCountries: [],
    perfumeMeta: {
      gender: 'Women',
      family: 'Floral & Spicy',
      concentration: 'Concentrated Oil (Alcohol-Free)',
      longevity: '8–10 hours',
      sillage: 'Moderate',
      season: 'Year-Round',
      occasion: 'Daily & Special Gatherings',
      pyramid: { top: ['Pink Pepper', 'Mandarin'], heart: ['Damask Rose', 'Peony'], base: ['Patchouli', 'Benzoin', 'Vanilla'] },
      quizTags: ['floral', 'evening', 'romantic', 'rich', 'mild']
    },
    variants: [
      { id: '6ml', label: '6ml Roll-On', sku: 'MFC-PF03-6', prices: { PKR: 3200, USD: 13, AED: 48, GBP: 10.5 }, comparePKR: 3800, stock: 9 },
      { id: '12ml', label: '12ml Crystal Bottle', sku: 'MFC-PF03-12', prices: { PKR: 5800, USD: 23, AED: 86, GBP: 18 }, comparePKR: null, stock: 5 }
    ]
  },

  /* ===================== 5. FOOD ITEMS (Verified photos + Nutrition) ===================== */
  {
    id: 'sidr-raw-honey',
    slug: 'wildflower-sidr-raw-honey',
    category: 'food-items',
    brand: 'MFC Pantry',
    name: 'Raw Sidr Wildflower Honey',
    subtitle: 'Unheated, unfiltered monofloral harvest with warm caramel-butterscotch depth.',
    isNew: false,
    isFeatured: true,
    onOffer: false,
    image: 'assets/images/food-honey.jpg',
    hoverImage: 'assets/images/world-food.jpg',
    gallery: ['assets/images/food-honey.jpg', 'assets/images/world-food.jpg'],
    photoPending: false,
    stock: 24,
    restrictedCountries: [],
    dietary: ['Raw', 'Gluten-Free', 'No Added Sugar'],
    certVerified: false,
    variants: [
      { id: '250g', label: '250g Glass Jar', sku: 'MFC-FD01-250', prices: { PKR: 3400, USD: 14, AED: 52, GBP: 11 }, comparePKR: null, stock: 14 },
      { id: '500g', label: '500g Glass Jar', sku: 'MFC-FD01-500', prices: { PKR: 6200, USD: 25, AED: 92, GBP: 20 }, comparePKR: 6800, stock: 10 }
    ],
    foodMeta: {
      ingredients: '100% raw, unfiltered Sidr blossom honey.',
      nutrition: [['Energy', '304 kcal'], ['Carbohydrates', '82 g'], ['Natural Sugars', '80 g'], ['Protein', '0.3 g']],
      allergens: 'Not suitable for infants under 12 months.',
      netWeight: '250g / 500g', shelfLife: '24 months', storage: 'Cool, dry place away from sunlight.', origin: 'Northern Highlands, Pakistan'
    }
  },
  {
    id: 'crimson-saffron',
    slug: 'select-crimson-saffron-threads',
    category: 'food-items',
    brand: 'MFC Pantry',
    name: 'Select Crimson Saffron Threads',
    subtitle: 'Hand-separated deep red stigmas for kahwa, desserts, and celebratory rice dishes.',
    isNew: true,
    isFeatured: false,
    onOffer: false,
    image: 'assets/images/food-saffron.jpg',
    hoverImage: 'assets/images/spotlight-food.jpg',
    gallery: ['assets/images/food-saffron.jpg', 'assets/images/spotlight-food.jpg'],
    photoPending: false,
    stock: 18,
    restrictedCountries: [],
    dietary: ['Vegan', 'Gluten-Free'],
    certVerified: false,
    variants: [
      { id: '2g', label: '2g Apothecary Vial', sku: 'MFC-FD02-2', prices: { PKR: 2800, USD: 12, AED: 44, GBP: 9.5 }, comparePKR: null, stock: 12 },
      { id: '5g', label: '5g Jar', sku: 'MFC-FD02-5', prices: { PKR: 6400, USD: 26, AED: 96, GBP: 21 }, comparePKR: null, stock: 6 }
    ],
    foodMeta: {
      ingredients: '100% dried whole saffron stigmas (Crocus sativus).',
      nutrition: [['Energy', '310 kcal'], ['Carbohydrates', '65 g'], ['Protein', '11 g']],
      allergens: 'Packed in a facility handling tree nuts.',
      netWeight: '2g / 5g', shelfLife: '24 months', storage: 'Airtight away from heat & light.', origin: 'Mountain Valley Cooperative'
    }
  },
  {
    id: 'saffron-cardamom-tea',
    slug: 'saffron-cardamom-kahwa-tea',
    category: 'food-items',
    brand: 'MFC Pantry',
    name: 'Saffron & Green Cardamom Kahwa',
    subtitle: 'Whole-leaf green tea blended with crushed cardamom and saffron strands.',
    isNew: false,
    isFeatured: true,
    onOffer: true,
    image: 'assets/images/food-tea.jpg',
    hoverImage: 'assets/images/spotlight-food.jpg',
    gallery: ['assets/images/food-tea.jpg', 'assets/images/spotlight-food.jpg'],
    photoPending: false,
    stock: 30,
    restrictedCountries: [],
    dietary: ['Vegan', 'Loose-Leaf'],
    variants: [
      { id: '100g', label: '100g Matte Tin', sku: 'MFC-FD03-100', prices: { PKR: 2200, USD: 9.5, AED: 35, GBP: 7.5 }, comparePKR: 2600, stock: 20 },
      { id: '200g', label: '200g Caddy', sku: 'MFC-FD03-200', prices: { PKR: 3950, USD: 16.5, AED: 60, GBP: 13 }, comparePKR: null, stock: 10 }
    ],
    foodMeta: {
      ingredients: 'Whole-leaf green tea, crushed cardamom pods, cinnamon chips, saffron.',
      nutrition: [['Energy (brewed)', '2 kcal'], ['Sugar', '0 g']],
      allergens: 'None.', netWeight: '100g / 200g', shelfLife: '18 months', storage: 'Keep sealed in a cool cupboard.', origin: 'Small-batch blend'
    }
  },
  {
    id: 'royal-medjool-dates',
    slug: 'royal-medjool-dates-pistachio-box',
    category: 'food-items',
    brand: 'MFC Pantry',
    name: 'Royal Medjool Dates & Pistachios',
    subtitle: 'Plump amber dates paired with roasted whole pistachios in a walnut keepsake box.',
    isNew: false,
    isFeatured: false,
    onOffer: false,
    image: 'assets/images/food-dates.jpg',
    hoverImage: 'assets/images/spotlight-food.jpg',
    gallery: ['assets/images/food-dates.jpg', 'assets/images/spotlight-food.jpg'],
    photoPending: false,
    stock: 4,
    restrictedCountries: ['US'],
    dietary: ['Vegan', 'No Added Sugar'],
    variants: [
      { id: '450g', label: '450g Keepsake Box', sku: 'MFC-FD04-450', prices: { PKR: 4850, USD: 20, AED: 72, GBP: 16 }, comparePKR: null, stock: 4 }
    ],
    foodMeta: {
      ingredients: 'Whole Medjool dates, roasted pistachios, almonds, sea salt.',
      nutrition: [['Energy', '340 kcal'], ['Fiber', '7.2 g'], ['Protein', '6.1 g']],
      allergens: 'Contains tree nuts.', netWeight: '450g', shelfLife: '9 months', storage: 'Keep cool below 20°C.', origin: 'Selected Oasis Harvest'
    }
  },

  /* ===================== 6. DRESSES ===================== */
  {
    id: 'mfc-emerald-abaya-dress',
    slug: 'deep-emerald-pleated-abaya-dress',
    category: 'dresses',
    brand: 'MFC Couture',
    name: 'Deep Emerald Modest Pleated Dress',
    subtitle: 'Graceful floor-length flowing nida silhouette with subtle antique gold cuff embroidery.',
    isNew: true,
    isFeatured: true,
    onOffer: false,
    image: null,
    photoPending: true,
    placeholderTint: '#064E43',
    placeholderIcon: 'shirt',
    stock: 11,
    restrictedCountries: [],
    variants: [
      { id: 's', label: 'Small (52 in)', sku: 'MFC-DR01-S', prices: { PKR: 8900, USD: 36, AED: 132, GBP: 28 }, comparePKR: null, stock: 4 },
      { id: 'm', label: 'Medium (54 in)', sku: 'MFC-DR01-M', prices: { PKR: 8900, USD: 36, AED: 132, GBP: 28 }, comparePKR: null, stock: 4 },
      { id: 'l', label: 'Large (56 in)', sku: 'MFC-DR01-L', prices: { PKR: 8900, USD: 36, AED: 132, GBP: 28 }, comparePKR: null, stock: 3 }
    ],
    specs: [['Fabric', 'Premium Korean Nida'], ['Fit', 'Relaxed modest drape'], ['Care', 'Dry clean or gentle steam']]
  },
  {
    id: 'mfc-ivory-embroidered-kurta',
    slug: 'ivory-cotton-silk-embroidered-kurta',
    category: 'dresses',
    brand: 'MFC Couture',
    name: 'Ivory Embroidered Kurta Ensemble',
    subtitle: 'Breathable cotton-silk two-piece dress finished with crisp emerald resham detailing.',
    isNew: false,
    isFeatured: false,
    onOffer: true,
    image: null,
    photoPending: true,
    placeholderTint: '#1C3B35',
    placeholderIcon: 'shirt',
    stock: 9,
    restrictedCountries: [],
    variants: [
      { id: 'm', label: 'Medium', sku: 'MFC-DR02-M', prices: { PKR: 6800, USD: 27, AED: 99, GBP: 22 }, comparePKR: 7800, stock: 5 },
      { id: 'l', label: 'Large', sku: 'MFC-DR02-L', prices: { PKR: 6800, USD: 27, AED: 99, GBP: 22 }, comparePKR: 7800, stock: 4 }
    ],
    specs: [['Fabric', 'Cotton-Silk Blend'], ['Pieces', '2-Piece Kurta & Matching Trouser'], ['Care', 'Dry clean recommended']]
  },

  /* ===================== 7. TABARRUKAT ===================== */
  {
    id: 'mfc-aqeeq-tasbih-set',
    slug: 'olive-wood-tasbih-gift-box',
    category: 'tabarrukat',
    brand: 'MFC Heritage',
    name: '100-Bead Carved Tasbih & Velvet Box',
    subtitle: 'Smooth hand-turned prayer beads with brushed gold spacer markers in a keepsake box.',
    isNew: false,
    isFeatured: true,
    onOffer: false,
    image: null,
    photoPending: true,
    placeholderTint: '#142A27',
    placeholderIcon: 'crescent',
    stock: 20,
    restrictedCountries: [],
    variants: [
      { id: '33', label: '33-Bead Travel', sku: 'MFC-TB01-33', prices: { PKR: 1800, USD: 8, AED: 28, GBP: 6 }, comparePKR: null, stock: 12 },
      { id: '100', label: '100-Bead Full', sku: 'MFC-TB01-100', prices: { PKR: 3100, USD: 13, AED: 48, GBP: 10.5 }, comparePKR: null, stock: 8 }
    ],
    specs: [['Presentation', 'Deep emerald velvet keepsake box'], ['Origin', 'Artisan crafted'], ['Ideal For', 'Personal use & thoughtful gifting']]
  },
  {
    id: 'mfc-velvet-prayer-mat',
    slug: 'padded-emerald-velvet-janamaz',
    category: 'tabarrukat',
    brand: 'MFC Heritage',
    name: 'Padded Emerald Velvet Prayer Mat',
    subtitle: 'Plush quilted janamaz woven with understated geometric dome motifs and gold trim.',
    isNew: true,
    isFeatured: false,
    onOffer: false,
    image: null,
    photoPending: true,
    placeholderTint: '#064E43',
    placeholderIcon: 'crescent',
    stock: 15,
    restrictedCountries: [],
    variants: [
      { id: 'std', label: 'Standard (115 × 70 cm)', sku: 'MFC-TB02-S', prices: { PKR: 4200, USD: 17, AED: 62, GBP: 14 }, comparePKR: null, stock: 15 }
    ],
    specs: [['Surface', 'Soft dense velvet with foam padding'], ['Backing', 'Anti-slip woven cotton'], ['Care', 'Spot clean gently']]
  },

  /* ===================== 8. BAGS ===================== */
  {
    id: 'mfc-structured-tote',
    slug: 'structured-everyday-leatherette-tote',
    category: 'bags',
    brand: 'MFC Essentials',
    name: 'Structured Emerald Everyday Tote',
    subtitle: 'Roomy minimalist carryall sized to fit books, diary, pouches, and daily essentials neatly.',
    isNew: true,
    isFeatured: true,
    onOffer: false,
    image: null,
    photoPending: true,
    placeholderTint: '#1F302D',
    placeholderIcon: 'handbag',
    stock: 13,
    restrictedCountries: [],
    variants: [
      { id: 'em', label: 'Deep Emerald', sku: 'MFC-BG01-EM', prices: { PKR: 5400, USD: 22, AED: 80, GBP: 17.5 }, comparePKR: null, stock: 7 },
      { id: 'ch', label: 'Warm Charcoal', sku: 'MFC-BG01-CH', prices: { PKR: 5400, USD: 22, AED: 80, GBP: 17.5 }, comparePKR: null, stock: 6 }
    ],
    specs: [['Material', 'Pebbled cruelty-free vegan leather'], ['Closure', 'Brushed gold magnetic zip top'], ['Capacity', 'Fits up to 14" laptop & books']]
  },
  {
    id: 'mfc-crossbody-clutch',
    slug: 'minimalist-gold-clasp-crossbody',
    category: 'bags',
    brand: 'MFC Essentials',
    name: 'Minimalist Gold-Clasp Crossbody Bag',
    subtitle: 'Refined compact shoulder bag crafted for evenings, events, and light travel.',
    isNew: false,
    isFeatured: false,
    onOffer: true,
    image: null,
    photoPending: true,
    placeholderTint: '#2A2722',
    placeholderIcon: 'handbag',
    stock: 0,
    restrictedCountries: [],
    variants: [
      { id: 'std', label: 'Ivory / Gold Strap', sku: 'MFC-BG02-IV', prices: { PKR: 3900, USD: 16, AED: 59, GBP: 12.5 }, comparePKR: 4500, stock: 0 }
    ],
    specs: [['Hardware', 'Tarnish-resistant brushed gold'], ['Strap', 'Adjustable & detachable']]
  },

  /* ===================== 9. BANNERS ===================== */
  {
    id: 'mfc-calligraphy-wall-banner',
    slug: 'embroidered-emerald-calligraphy-banner',
    category: 'banners',
    brand: 'MFC Decor',
    name: 'Embroidered Calligraphy Wall Banner',
    subtitle: 'Deep emerald velvet hanging banner finished in warm gold calligraphy and silk tassels.',
    isNew: true,
    isFeatured: true,
    onOffer: false,
    image: null,
    photoPending: true,
    placeholderTint: '#064E43',
    placeholderIcon: 'flag',
    stock: 10,
    restrictedCountries: [],
    variants: [
      { id: 'md', label: '2 × 3 ft Hanging', sku: 'MFC-BN01-MD', prices: { PKR: 3600, USD: 15, AED: 55, GBP: 12 }, comparePKR: null, stock: 6 },
      { id: 'lg', label: '3 × 5 ft Majlis Size', sku: 'MFC-BN01-LG', prices: { PKR: 6200, USD: 25, AED: 92, GBP: 20 }, comparePKR: null, stock: 4 }
    ],
    specs: [['Material', 'Heavy velvet with machine gold threadwork'], ['Mounting', 'Top rod sleeve & wooden dowel slot'], ['Use', 'Home decor, Eid & majlis settings']]
  },
  {
    id: 'mfc-custom-event-banner',
    slug: 'custom-eid-majlis-fabric-banner',
    category: 'banners',
    brand: 'MFC Decor',
    name: 'Custom Event & Majlis Fabric Banner',
    subtitle: 'Made-to-order matte satin fabric banner printed sharply with your custom greeting or message.',
    isNew: false,
    isFeatured: false,
    onOffer: false,
    image: null,
    photoPending: true,
    placeholderTint: '#16302B',
    placeholderIcon: 'flag',
    stock: 18,
    restrictedCountries: [],
    variants: [
      { id: '4x2', label: '4 × 2 ft', sku: 'MFC-BN02-42', prices: { PKR: 2800, USD: 12, AED: 44, GBP: 9.5 }, comparePKR: null, stock: 10 },
      { id: '6x3', label: '6 × 3 ft', sku: 'MFC-BN02-63', prices: { PKR: 4800, USD: 19, AED: 71, GBP: 15 }, comparePKR: null, stock: 8 }
    ],
    specs: [['Customization', 'Share wording in order note or WhatsApp'], ['Finish', 'Reinforced hem & brass grommets'], ['Dispatch', '3–5 business days']]
  }
];

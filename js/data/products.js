/* ==========================================================================
   Dar & Saffron — Unified Product Catalog (Food & Beverages + Branded Perfumes + Gifts)
   Strict compliance:
   - Food uses unbranded bespoke photography & full ingredients/nutrition/allergens.
   - Branded Perfumes use architectural labelled placeholders (photoPending: true)
     so we NEVER generate fake photos of real branded products.
   - Fixed per-currency prices editable in Admin Panel.
   - Halal certification shown ONLY if certVerified === true (proof provided).
   ========================================================================== */

window.DSProducts = [
  /* ===================== FOOD & BEVERAGES ===================== */
  {
    id: 'sidr-raw-honey',
    slug: 'wildflower-sidr-raw-honey',
    world: 'food',
    category: 'honey',
    brand: 'Highland Apiary Selection',
    name: 'Raw Sidr Wildflower Honey',
    subtitle: 'Unheated, unfiltered monofloral harvest with warm caramel-butterscotch depth.',
    isNew: false,
    isFeatured: true,
    onOffer: false,
    image: 'assets/images/food-honey.jpg',
    hoverImage: 'assets/images/world-food.jpg',
    gallery: ['assets/images/food-honey.jpg', 'assets/images/world-food.jpg', 'assets/images/spotlight-food.jpg'],
    photoPending: false,
    stock: 24,
    restrictedCountries: [],
    dietary: ['Raw', 'Gluten-Free', 'No Added Sugar'],
    certVerified: false,
    certNote: 'Certification badge hidden until official lab/halal documentation is uploaded.',
    variants: [
      { id: '250g', label: '250g Glass Jar', sku: 'DS-F101-250', prices: { PKR: 3400, USD: 14, AED: 52, GBP: 11 }, comparePKR: null, stock: 14 },
      { id: '500g', label: '500g Glass Jar', sku: 'DS-F101-500', prices: { PKR: 6200, USD: 25, AED: 92, GBP: 20 }, comparePKR: 6800, stock: 10 }
    ],
    foodMeta: {
      ingredients: '100% raw, unfiltered Sidr blossom honey.',
      nutrition: [
        ['Energy', '304 kcal'],
        ['Carbohydrates', '82 g'],
        ['Natural Sugars', '80 g'],
        ['Protein', '0.3 g'],
        ['Fat', '0 g']
      ],
      allergens: 'Not suitable for infants under 12 months.',
      netWeight: '250g / 500g',
      shelfLife: '24 months from harvest',
      storage: 'Store tightly sealed in a cool, dry place away from direct sunlight.',
      origin: 'Northern Highlands, Pakistan'
    }
  },
  {
    id: 'crimson-saffron',
    slug: 'kashmiri-style-saffron-threads',
    world: 'food',
    category: 'spices',
    brand: 'Heritage Harvest',
    name: 'Select Crimson Saffron Threads',
    subtitle: 'Hand-separated deep red stigmas for kahwa, desserts, and celebratory rice dishes.',
    isNew: true,
    isFeatured: true,
    onOffer: false,
    image: 'assets/images/food-saffron.jpg',
    hoverImage: 'assets/images/spotlight-food.jpg',
    gallery: ['assets/images/food-saffron.jpg', 'assets/images/spotlight-food.jpg'],
    photoPending: false,
    stock: 18,
    restrictedCountries: [],
    dietary: ['Vegan', 'Gluten-Free', 'Single-Origin'],
    certVerified: false,
    variants: [
      { id: '2g', label: '2g Apothecary Vial', sku: 'DS-F102-2', prices: { PKR: 2800, USD: 12, AED: 44, GBP: 9.5 }, comparePKR: null, stock: 12 },
      { id: '5g', label: '5g Apothecary Jar', sku: 'DS-F102-5', prices: { PKR: 6400, USD: 26, AED: 96, GBP: 21 }, comparePKR: null, stock: 6 }
    ],
    foodMeta: {
      ingredients: '100% dried whole saffron stigmas (Crocus sativus).',
      nutrition: [
        ['Energy', '310 kcal'],
        ['Carbohydrates', '65 g'],
        ['Dietary Fiber', '3.9 g'],
        ['Protein', '11 g'],
        ['Fat', '5.9 g']
      ],
      allergens: 'None declared. Packed in a facility handling tree nuts.',
      netWeight: '2g / 5g',
      shelfLife: '24 months',
      storage: 'Keep airtight away from heat, moisture, and light.',
      origin: 'Mountain Valley Cooperative'
    }
  },
  {
    id: 'saffron-cardamom-tea',
    slug: 'ceremonial-saffron-cardamom-kahwa',
    world: 'food',
    category: 'tea-coffee',
    brand: 'Dar Pantry',
    name: 'Saffron & Green Cardamom Kahwa',
    subtitle: 'Whole-leaf green tea blended gently with crushed green cardamom and saffron petals.',
    isNew: false,
    isFeatured: true,
    onOffer: true,
    image: 'assets/images/food-tea.jpg',
    hoverImage: 'assets/images/spotlight-food.jpg',
    gallery: ['assets/images/food-tea.jpg', 'assets/images/spotlight-food.jpg'],
    photoPending: false,
    stock: 30,
    restrictedCountries: [],
    dietary: ['Vegan', 'Gluten-Free', 'Loose-Leaf'],
    certVerified: false,
    variants: [
      { id: '100g', label: '100g Matte Tin', sku: 'DS-F103-100', prices: { PKR: 2200, USD: 9.5, AED: 35, GBP: 7.5 }, comparePKR: 2600, stock: 20 },
      { id: '200g', label: '200g Refill Caddy', sku: 'DS-F103-200', prices: { PKR: 3950, USD: 16.5, AED: 60, GBP: 13 }, comparePKR: null, stock: 10 }
    ],
    foodMeta: {
      ingredients: 'Whole-leaf green tea, crushed green cardamom pods, cinnamon bark chips, saffron threads.',
      nutrition: [
        ['Energy (brewed)', '2 kcal'],
        ['Carbohydrates', '0.4 g'],
        ['Sugar', '0 g'],
        ['Sodium', '0 mg']
      ],
      allergens: 'None.',
      netWeight: '100g / 200g',
      shelfLife: '18 months',
      storage: 'Keep tin sealed in a cool cupboard.',
      origin: 'Small-batch blend'
    }
  },
  {
    id: 'cold-pressed-olive-oil',
    slug: 'first-press-extra-virgin-olive-oil',
    world: 'food',
    category: 'pantry',
    brand: 'Grove Reserve',
    name: 'Cold-Pressed Extra-Virgin Olive Oil',
    subtitle: 'Early-harvest peppery green olive oil bottled in UV-protective matte stoneware.',
    isNew: true,
    isFeatured: false,
    onOffer: false,
    image: 'assets/images/food-olive-oil.jpg',
    hoverImage: 'assets/images/world-food.jpg',
    gallery: ['assets/images/food-olive-oil.jpg', 'assets/images/world-food.jpg'],
    photoPending: false,
    stock: 15,
    restrictedCountries: [],
    dietary: ['Vegan', 'Cold-Pressed', 'Keto-Friendly'],
    certVerified: false,
    variants: [
      { id: '500ml', label: '500ml Ceramic Carafe', sku: 'DS-F104-500', prices: { PKR: 4600, USD: 19, AED: 68, GBP: 15 }, comparePKR: null, stock: 15 }
    ],
    foodMeta: {
      ingredients: '100% first cold-pressed extra-virgin olive oil.',
      nutrition: [
        ['Energy', '884 kcal'],
        ['Total Fat', '100 g'],
        ['Monounsaturated Fat', '73 g'],
        ['Carbohydrates', '0 g']
      ],
      allergens: 'None.',
      netWeight: '500ml',
      shelfLife: '18 months',
      storage: 'Store away from stove heat in sealed ceramic vessel.',
      origin: 'Mediterranean Harvest'
    }
  },
  {
    id: 'royal-medjool-dates',
    slug: 'royal-medjool-dates-pistachio-box',
    world: 'food',
    category: 'pantry',
    brand: 'Oasis Table',
    name: 'Royal Medjool Dates & Roasted Pistachios',
    subtitle: 'Plump amber dates paired with lightly salted whole roasted pistachios in a walnut box.',
    isNew: false,
    isFeatured: true,
    onOffer: false,
    image: 'assets/images/food-dates.jpg',
    hoverImage: 'assets/images/spotlight-food.jpg',
    gallery: ['assets/images/food-dates.jpg', 'assets/images/spotlight-food.jpg'],
    photoPending: false,
    stock: 4, // Low stock demo for Admin low-stock dashboard & badge
    restrictedCountries: ['US'], // Demonstrates per-product country restriction at checkout
    dietary: ['Vegan', 'Gluten-Free', 'No Added Sugar'],
    certVerified: false,
    variants: [
      { id: '450g', label: '450g Walnut Keepsake Box', sku: 'DS-F105-450', prices: { PKR: 4850, USD: 20, AED: 72, GBP: 16 }, comparePKR: null, stock: 4 }
    ],
    foodMeta: {
      ingredients: 'Whole Medjool dates, roasted pistachios, roasted whole almonds, pinch of sea salt.',
      nutrition: [
        ['Energy', '340 kcal'],
        ['Carbohydrates', '64 g'],
        ['Dietary Fiber', '7.2 g'],
        ['Protein', '6.1 g'],
        ['Fat', '9.5 g']
      ],
      allergens: 'Contains tree nuts (pistachios, almonds). May contain date pits.',
      netWeight: '450g',
      shelfLife: '9 months',
      storage: 'Keep chilled or in a cool dry room below 20°C.',
      origin: 'Selected Oasis Harvest'
    }
  },
  {
    id: 'arabic-cardamom-coffee',
    slug: 'cardamom-arabic-roast-coffee',
    world: 'food',
    category: 'tea-coffee',
    brand: 'Dar Pantry',
    name: 'Cardamom-Spiced Arabic Roast Coffee',
    subtitle: 'Light-medium roasted Arabica ground finely with fragrant green cardamom for slow brewing.',
    isNew: true,
    isFeatured: false,
    onOffer: false,
    image: 'assets/images/food-coffee.jpg',
    hoverImage: 'assets/images/world-food.jpg',
    gallery: ['assets/images/food-coffee.jpg', 'assets/images/world-food.jpg'],
    photoPending: false,
    stock: 22,
    restrictedCountries: [],
    dietary: ['Vegan', 'Small-Batch', 'Gluten-Free'],
    certVerified: false,
    variants: [
      { id: '250g', label: '250g Ceramic Canister', sku: 'DS-F106-250', prices: { PKR: 3100, USD: 13, AED: 48, GBP: 10.5 }, comparePKR: null, stock: 22 }
    ],
    foodMeta: {
      ingredients: 'Single-origin Arabica coffee beans (88%), whole green cardamom (12%).',
      nutrition: [
        ['Energy (brewed)', '2 kcal'],
        ['Carbohydrates', '0 g'],
        ['Sugar', '0 g']
      ],
      allergens: 'None.',
      netWeight: '250g',
      shelfLife: '12 months',
      storage: 'Seal tightly after each use to preserve volatile aromatics.',
      origin: 'High-Altitude Arabica Roast'
    }
  },

  /* ===================== BRANDED PERFUMES (Labelled Placeholders) ===================== */
  {
    id: 'velvet-oud-extrait',
    slug: 'amber-oud-extrait-placeholder',
    world: 'perfume',
    category: 'oud-amber',
    brand: 'House A (Supply Brand)',
    name: 'Amber Oud Extrait — Edition 01',
    subtitle: 'Deep resinous oud, warm ambergris accord, and smoked saffron crafted for evening wear.',
    isNew: false,
    isFeatured: true,
    onOffer: false,
    image: null, // Strictly honest labelled placeholder — replace in Admin with authorized brand photo
    hoverImage: null,
    placeholderTint: '#2E1A2B',
    placeholderAccent: '#D4B47C',
    photoPending: true,
    stock: 12,
    restrictedCountries: ['US'], // Example flammable air-freight notice
    perfumeMeta: {
      gender: 'Unisex',
      family: 'Oud & Amber',
      concentration: 'Extrait de Parfum',
      longevity: '10–12 hours',
      sillage: 'Moderate to Strong',
      season: 'Autumn / Winter / Evening',
      occasion: 'Formal Gatherings & Celebrations',
      pyramid: {
        top: ['Saffron', 'Black Pepper', 'Bergamot'],
        heart: ['Smoked Oud', 'Damask Rose', 'Labdanum'],
        base: ['Amber Resin', 'Sandalwood', 'Dark Musk']
      },
      quizTags: ['warm', 'evening', 'oud', 'rich', 'cool']
    },
    variants: [
      { id: '2ml', label: '2ml Sample Vial', sku: 'DS-P201-2', prices: { PKR: 1100, USD: 5, AED: 18, GBP: 4 }, comparePKR: null, stock: 25 },
      { id: '50ml', label: '50ml Flacon', sku: 'DS-P201-50', prices: { PKR: 18500, USD: 72, AED: 265, GBP: 58 }, comparePKR: null, stock: 8 },
      { id: '100ml', label: '100ml Flacon', sku: 'DS-P201-100', prices: { PKR: 28900, USD: 112, AED: 410, GBP: 89 }, comparePKR: 31500, stock: 4 }
    ]
  },
  {
    id: 'neroli-white-musk',
    slug: 'neroli-citrus-musk-edp',
    world: 'perfume',
    category: 'floral-fresh',
    brand: 'House B (Supply Brand)',
    name: 'Neroli & White Musk EDP — Edition 02',
    subtitle: 'Crisp sunlit Calabrian citrus lifted by orange blossom and clean skin musk.',
    isNew: true,
    isFeatured: true,
    onOffer: false,
    image: null,
    placeholderTint: '#1F2B26',
    placeholderAccent: '#D4B47C',
    photoPending: true,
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
      pyramid: {
        top: ['Neroli', 'Bergamot', 'Petitgrain'],
        heart: ['Orange Blossom', 'White Tea', 'Jasmine'],
        base: ['White Musk', 'Cedarwood', 'Ambrette']
      },
      quizTags: ['fresh', 'daytime', 'citrus', 'clean', 'warm']
    },
    variants: [
      { id: '2ml', label: '2ml Sample Vial', sku: 'DS-P202-2', prices: { PKR: 950, USD: 4.5, AED: 16, GBP: 3.5 }, comparePKR: null, stock: 22 },
      { id: '100ml', label: '100ml Flacon', sku: 'DS-P202-100', prices: { PKR: 21500, USD: 84, AED: 308, GBP: 66 }, comparePKR: null, stock: 16 }
    ]
  },
  {
    id: 'velvet-rose-patchouli',
    slug: 'damask-rose-patchouli-edp',
    world: 'perfume',
    category: 'floral-fresh',
    brand: 'House C (Supply Brand)',
    name: 'Damask Rose & Patchouli — Edition 03',
    subtitle: 'Luminous dark rose layered over warm cocoa patchouli and velvety benzoin.',
    isNew: false,
    isFeatured: true,
    onOffer: true,
    image: null,
    placeholderTint: '#361E2B',
    placeholderAccent: '#E2C391',
    photoPending: true,
    stock: 9,
    restrictedCountries: [],
    perfumeMeta: {
      gender: 'Women',
      family: 'Floral & Spicy',
      concentration: 'Eau de Parfum',
      longevity: '8–10 hours',
      sillage: 'Moderate',
      season: 'Year-Round / Evening',
      occasion: 'Dinners & Special Occasions',
      pyramid: {
        top: ['Pink Pepper', 'Lychee', 'Mandarin'],
        heart: ['Damask Rose', 'Peony', 'Geranium'],
        base: ['Patchouli', 'Benzoin', 'Vanilla Bean']
      },
      quizTags: ['floral', 'evening', 'romantic', 'rich', 'mild']
    },
    variants: [
      { id: '2ml', label: '2ml Sample Vial', sku: 'DS-P203-2', prices: { PKR: 1050, USD: 4.5, AED: 17, GBP: 3.8 }, comparePKR: null, stock: 15 },
      { id: '50ml', label: '50ml Flacon', sku: 'DS-P203-50', prices: { PKR: 16200, USD: 62, AED: 228, GBP: 49 }, comparePKR: 18500, stock: 9 }
    ]
  },
  {
    id: 'vetiver-cedar-noir',
    slug: 'vetiver-cedar-noir-edp',
    world: 'perfume',
    category: 'oud-amber',
    brand: 'House D (Supply Brand)',
    name: 'Vetiver & Cedarwood Noir — Edition 04',
    subtitle: 'Crisp earthy Haitian vetiver grounded in dry cedarwood, cardamom, and incense smoke.',
    isNew: true,
    isFeatured: false,
    onOffer: false,
    image: null,
    placeholderTint: '#1F1D1A',
    placeholderAccent: '#C9A871',
    photoPending: true,
    stock: 0, // Out of stock demo for Back-in-Stock Alert!
    restrictedCountries: [],
    perfumeMeta: {
      gender: 'Men',
      family: 'Woody & Spicy',
      concentration: 'Eau de Parfum',
      longevity: '8–10 hours',
      sillage: 'Moderate',
      season: 'Autumn / Spring / Office',
      occasion: 'Workwear & Evening Dinners',
      pyramid: {
        top: ['Cardamom', 'Grapefruit', 'Elemi'],
        heart: ['Haitian Vetiver', 'Cypress', 'Iris'],
        base: ['Atlas Cedar', 'Frankincense', 'Oakmoss']
      },
      quizTags: ['woody', 'daytime', 'earthy', 'moderate', 'mild']
    },
    variants: [
      { id: '100ml', label: '100ml Flacon', sku: 'DS-P204-100', prices: { PKR: 24000, USD: 92, AED: 338, GBP: 74 }, comparePKR: null, stock: 0 }
    ]
  },
  {
    id: 'vanilla-tonka-elixir',
    slug: 'smoked-vanilla-tonka-elixir',
    world: 'perfume',
    category: 'oud-amber',
    brand: 'House A (Supply Brand)',
    name: 'Smoked Vanilla & Tonka Elixir — Edition 05',
    subtitle: 'Roasted Madagascar vanilla pod warmed by toasted tonka bean and golden honey.',
    isNew: true,
    isFeatured: false,
    onOffer: false,
    image: null,
    placeholderTint: '#2C2119',
    placeholderAccent: '#D8B982',
    photoPending: true,
    stock: 11,
    restrictedCountries: [],
    perfumeMeta: {
      gender: 'Unisex',
      family: 'Amber & Gourmand',
      concentration: 'Extrait de Parfum',
      longevity: '10–14 hours',
      sillage: 'Strong',
      season: 'Winter / Evening',
      occasion: 'Celebrations & Intimate Evenings',
      pyramid: {
        top: ['Bitter Almond', 'Cinnamon', 'Plum'],
        heart: ['Honey Accord', 'Tobacco Leaf', 'Iris'],
        base: ['Vanilla Bean', 'Tonka Bean', 'Benzoin']
      },
      quizTags: ['warm', 'evening', 'sweet', 'rich', 'cool']
    },
    variants: [
      { id: '2ml', label: '2ml Sample Vial', sku: 'DS-P205-2', prices: { PKR: 1150, USD: 5, AED: 18, GBP: 4 }, comparePKR: null, stock: 20 },
      { id: '50ml', label: '50ml Flacon', sku: 'DS-P205-50', prices: { PKR: 19800, USD: 76, AED: 279, GBP: 61 }, comparePKR: null, stock: 11 }
    ]
  },
  {
    id: 'bergamot-fig-leaf',
    slug: 'fig-leaf-bergamot-cologne',
    world: 'perfume',
    category: 'floral-fresh',
    brand: 'House B (Supply Brand)',
    name: 'Green Fig & Bergamot — Edition 06',
    subtitle: 'Crisp sunlit orchard green notes softened by creamy white fig and pale woods.',
    isNew: false,
    isFeatured: false,
    onOffer: true,
    image: null,
    placeholderTint: '#242F25',
    placeholderAccent: '#C9B182',
    photoPending: true,
    stock: 14,
    restrictedCountries: [],
    perfumeMeta: {
      gender: 'Unisex',
      family: 'Fresh & Citrus',
      concentration: 'Eau de Parfum',
      longevity: '6–7 hours',
      sillage: 'Soft to Moderate',
      season: 'Spring / Summer',
      occasion: 'Daily Wear & Brunches',
      pyramid: {
        top: ['Bergamot', 'Crushed Fig Leaf', 'Mandarin'],
        heart: ['Green Fig', 'Sage', 'Neroli'],
        base: ['Fig Wood', 'Clean Musk', 'Vetiver']
      },
      quizTags: ['fresh', 'daytime', 'green', 'clean', 'warm']
    },
    variants: [
      { id: '50ml', label: '50ml Flacon', sku: 'DS-P206-50', prices: { PKR: 14500, USD: 56, AED: 205, GBP: 45 }, comparePKR: 16800, stock: 14 }
    ]
  },

  /* ===================== CURATED GIFT COLLECTIONS ===================== */
  {
    id: 'signature-duet-hamper',
    slug: 'signature-pantry-and-scent-hamper',
    world: 'gifts',
    category: 'gifts',
    brand: 'Dar & Saffron Curations',
    name: 'The Sovereign Hospitality Hamper',
    subtitle: 'Matte charcoal linen keepsake box pairing raw Sidr honey, saffron kahwa, and a sample flacon slot.',
    isNew: false,
    isFeatured: true,
    onOffer: true,
    image: 'assets/images/gift-box.jpg',
    hoverImage: 'assets/images/spotlight-food.jpg',
    gallery: ['assets/images/gift-box.jpg', 'assets/images/spotlight-food.jpg'],
    photoPending: false,
    stock: 10,
    restrictedCountries: [],
    dietary: ['Gift-Wrapped', 'Bundle Savings'],
    certVerified: false,
    variants: [
      { id: 'classic', label: 'Classic Box (Food + Card)', sku: 'DS-G301-C', prices: { PKR: 7800, USD: 32, AED: 118, GBP: 26 }, comparePKR: 8800, stock: 10 },
      { id: 'discovery', label: 'Deluxe (+ 3 Perfume Samples)', sku: 'DS-G301-D', prices: { PKR: 10900, USD: 44, AED: 162, GBP: 35 }, comparePKR: 12200, stock: 6 }
    ],
    foodMeta: {
      ingredients: 'Includes 250g Raw Sidr Honey, 100g Saffron Cardamom Kahwa, deckle-edge gift card & ribboned keepsake box.',
      nutrition: [['Bundle', 'See individual product labels']],
      allergens: 'Honey not suitable for infants under 12 months.',
      netWeight: '350g food contents + gift box',
      shelfLife: '18 months',
      storage: 'Store cool and dry.',
      origin: 'Curated in-house'
    }
  }
];

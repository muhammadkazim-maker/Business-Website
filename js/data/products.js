/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Full 72-Product Curated Catalog
   9 categories × 8 products each (2 complete rows of 4 cards on desktop).
   All items carry valid id, slug, category, brand, name, subtitle, stock,
   and multi-currency variants (PKR, USD, AED, GBP).
   Uses verified assets/images/* for Food Items & Perfumes; crisp
   category-themed placeholders elsewhere (zero broken <img> tags).
   ========================================================================== */

(function () {
  function v(id, label, sku, pkr, usd, aed, gbp, stock = 14, comparePKR = null) {
    return { id, label, sku, prices: { PKR: pkr, USD: usd, AED: aed, GBP: gbp }, comparePKR, stock };
  }

  function make(opts) {
    const vars = opts.variants || [];
    const totalStock = vars.reduce((s, x) => s + (x.stock || 0), 0);
    return {
      id: opts.id,
      slug: opts.slug || opts.id,
      category: opts.category,
      brand: opts.brand,
      name: opts.name,
      subtitle: opts.subtitle,
      isNew: Boolean(opts.isNew),
      isFeatured: Boolean(opts.isFeatured),
      onOffer: Boolean(opts.onOffer),
      image: opts.image || null,
      hoverImage: opts.hoverImage || null,
      gallery: opts.gallery || (opts.image ? [opts.image] : []),
      photoPending: !opts.image,
      placeholderTint: opts.tint || null,
      placeholderIcon: opts.icon || null,
      stock: opts.stock !== undefined ? opts.stock : totalStock,
      restrictedCountries: opts.restrictedCountries || [],
      dietary: opts.dietary || [],
      variants: vars,
      perfumeMeta: opts.perfumeMeta || null,
      foodMeta: opts.foodMeta || null,
      specs: opts.specs || null
    };
  }

  const hijab = [
    make({ id: 'mfc-hj-01', category: 'hijab', brand: 'MFC Modesty', name: 'Emerald Georgette Chiffon Hijab', subtitle: 'Lightweight opaque-friendly drape in signature deep emerald teal with rolled hems.', isNew: true, isFeatured: true, tint: '#064E43', icon: 'scarf',
      variants: [v('std', 'Standard (72×28 in)', 'MFC-HJ01-S', 1650, 7, 25, 5.5, 20), v('maxi', 'Maxi (80×30 in)', 'MFC-HJ01-M', 1950, 8.5, 30, 6.5, 8)], specs: [['Fabric', 'Korean Georgette Chiffon'], ['Care', 'Gentle cold hand wash']] }),
    make({ id: 'mfc-hj-02', category: 'hijab', brand: 'MFC Modesty', name: 'Ivory Everyday Cotton Jersey Hijab', subtitle: 'No-slip breathable stretch jersey crafted for effortless pin-free daily comfort.', onOffer: true, tint: '#16453D', icon: 'scarf',
      variants: [v('std', 'Standard (70×27 in)', 'MFC-HJ02-S', 1450, 6, 22, 4.8, 22, 1750)], specs: [['Fabric', 'Combed Cotton Viscose'], ['Opacity', 'Full coverage']] }),
    make({ id: 'mfc-hj-03', category: 'hijab', brand: 'MFC Occasion', name: 'Gold-Bordered Matte Silk Hijab', subtitle: 'Subtle satin luster finished with delicate brushed gold piping for Eid and gatherings.', isNew: true, tint: '#0A574B', icon: 'scarf',
      variants: [v('std', '72×28 in', 'MFC-HJ03-S', 2450, 10.5, 38, 8.5, 14)], specs: [['Fabric', 'Matte Medallion Silk Blend'], ['Edge', 'Gold border trim']] }),
    make({ id: 'mfc-hj-04', category: 'hijab', brand: 'MFC Modesty', name: 'Sage Mist Crinkle Modal Hijab', subtitle: 'Airy textured modal wrap that stays naturally airy without needing heavy ironing.', tint: '#1B4B43', icon: 'scarf',
      variants: [v('std', '72×28 in', 'MFC-HJ04-S', 1800, 7.5, 27, 6, 18)], specs: [['Fabric', '100% Woven Modal'], ['Finish', 'Raw eyelash ends']] }),
    make({ id: 'mfc-hj-05', category: 'hijab', brand: 'MFC Modesty', name: 'Charcoal Satin-Trim Chiffon Wrap', subtitle: 'Deep charcoal evening wrap bordered cleanly with whisper-thin satin binding.', tint: '#1B2D2A', icon: 'scarf',
      variants: [v('std', '74×28 in', 'MFC-HJ05-S', 1750, 7.2, 26, 5.8, 16)], specs: [['Fabric', 'Fine Chiffon'], ['Occasion', 'Evening & formal']] }),
    make({ id: 'mfc-hj-06', category: 'hijab', brand: 'MFC Modesty', name: 'Warm Sand Pleated Lawn Stole', subtitle: 'Crisp summer-friendly cotton lawn stole with fine tonal pleating and neat drape.', isNew: true, tint: '#2B4B43', icon: 'scarf',
      variants: [v('std', '72×30 in', 'MFC-HJ06-S', 1350, 5.8, 21, 4.5, 24)], specs: [['Fabric', 'Breathable Cotton Lawn'], ['Season', 'Spring & Summer']] }),
    make({ id: 'mfc-hj-07', category: 'hijab', brand: 'MFC Essentials', name: 'No-Slip Cotton Undercap Duo', subtitle: 'Soft breathable tie-back undercaps in emerald and ivory to anchor any scarf smoothly.', onOffer: true, tint: '#0E4A40', icon: 'scarf',
      variants: [v('set2', 'Pack of 2', 'MFC-HJ07-P2', 950, 4.2, 15, 3.3, 30, 1200)], specs: [['Fabric', 'Stretch Cotton'], ['Colors', 'Deep Emerald & Ivory']] }),
    make({ id: 'mfc-hj-08', category: 'hijab', brand: 'MFC Essentials', name: 'Brushed Gold Magnetic Hijab Pins', subtitle: 'Snag-free matte gold magnetic clasps engineered to protect delicate silk and chiffon.', tint: '#0C3F37', icon: 'scarf',
      variants: [v('set4', 'Set of 4 Clasps', 'MFC-HJ08-P4', 1100, 4.8, 17, 3.8, 26)], specs: [['Finish', 'Brushed antique gold'], ['Protection', 'Snag-free magnetic lock']] })
  ];

  const books = [
    make({ id: 'mfc-bk-01', category: 'books', brand: 'MFC Library', name: 'Reflections of Wisdom — Hardcover', subtitle: 'Timeless sermons, letters, and ethical reflections printed on calm cream matte paper.', isFeatured: true, tint: '#5A431B', icon: 'book',
      variants: [v('hc', 'English Hardcover', 'MFC-BK01-EN', 2800, 12, 44, 9.5, 12), v('ur', 'Urdu Edition', 'MFC-BK01-UR', 2400, 10, 37, 8, 7)], specs: [['Binding', 'Linen hardcover'], ['Pages', '384 cream pages']] }),
    make({ id: 'mfc-bk-02', category: 'books', brand: 'MFC Library', name: 'Pocket Companion: Duas & Munajat', subtitle: 'Compact Arabic-Urdu-English supplication booklet sized cleanly for purse or travel.', isNew: true, tint: '#6A4E1F', icon: 'book',
      variants: [v('pk', 'Pocket Hardbound', 'MFC-BK02-PK', 950, 4.5, 16, 3.5, 35)], specs: [['Languages', 'Arabic / Urdu / English'], ['Size', '4×6 in']] }),
    make({ id: 'mfc-bk-03', category: 'books', brand: 'MFC Kids', name: 'Moral Stories Set for Young Readers', subtitle: 'Three warm, thoughtfully illustrated volumes celebrating honesty, patience, and kindness.', onOffer: true, tint: '#7A5C2E', icon: 'book',
      variants: [v('s3', '3-Book Gift Set', 'MFC-BK03-S3', 2250, 9.5, 35, 7.5, 16, 2700)], specs: [['Age', '5–11 years'], ['Count', '3 softcover books']] }),
    make({ id: 'mfc-bk-04', category: 'books', brand: 'MFC Library', name: 'Atlas of Classical Islamic Heritage', subtitle: 'Concise visual guide exploring historic libraries, calligraphy, and architecture.', isNew: true, tint: '#4D3B19', icon: 'book',
      variants: [v('hc', 'Coffee-Table Edition', 'MFC-BK04-HC', 3950, 16.5, 60, 13, 10)], specs: [['Pages', '240 heavyweight pages'], ['Finish', 'Matte linen cover']] }),
    make({ id: 'mfc-bk-05', category: 'books', brand: 'MFC Library', name: 'Morning & Evening Supplications', subtitle: 'Large-print easy-reading Arabic script paired with clean English translation and notes.', tint: '#614820', icon: 'book',
      variants: [v('pb', 'Sewn Softcover', 'MFC-BK05-PB', 1150, 5, 18, 4, 28)], specs: [['Script', 'Clear large-print Arabic'], ['Binding', 'Lay-flat binding']] }),
    make({ id: 'mfc-bk-06', category: 'books', brand: 'MFC Library', name: 'Letters on Character & Patience', subtitle: 'Thoughtful essays exploring gratitude, family warmth, and quiet daily discipline.', tint: '#543E1A', icon: 'book',
      variants: [v('hc', 'Hardcover', 'MFC-BK06-HC', 1950, 8.2, 30, 6.5, 15)], specs: [['Pages', '224 pages'], ['Ribbon', 'Silk bookmark']] }),
    make({ id: 'mfc-bk-07', category: 'books', brand: 'MFC Kids', name: 'Ramadan Activity & Reflection Journal', subtitle: 'Guided daily checklists, kindness prompts, and coloring pages for young learners.', tint: '#85642A', icon: 'book',
      variants: [v('std', 'Spiral Workbook', 'MFC-BK07-SP', 1250, 5.5, 20, 4.4, 22)], specs: [['Age', '6–12 years'], ['Pages', '96 thick pages']] }),
    make({ id: 'mfc-bk-08', category: 'books', brand: 'MFC Library', name: 'Daily Gratitude Hardbound Notebook', subtitle: 'Minimalist parchment-lined journal with brushed gold foil edge and ribbon marker.', isNew: true, tint: '#6E5120', icon: 'book',
      variants: [v('a5', 'A5 Hardbound', 'MFC-BK08-A5', 1450, 6, 22, 4.8, 25)], specs: [['Paper', '120gsm ivory paper'], ['Pages', '192 lined pages']] })
  ];

  const cosmetics = [
    make({ id: 'mfc-cs-01', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Damask Rosewater Hydrating Mist', subtitle: 'Steam-distilled floral hydrosol mist in frosted glass to refresh and calm daily skin.', isNew: true, isFeatured: true, tint: '#6B3941', icon: 'sparkles',
      variants: [v('100ml', '100ml Mist Bottle', 'MFC-CS01-100', 1850, 8, 29, 6.2, 20)], specs: [['Skin Type', 'All skin types'], ['Packaging', 'Frosted glass']] }),
    make({ id: 'mfc-cs-02', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Shea & Rose Velvet Lip Tint', subtitle: 'Sheer buildable tint enriched with plant waxes and sweet almond oil for soft wear.', onOffer: true, tint: '#7D434B', icon: 'sparkles',
      variants: [v('rose', 'Muted Rose (4g)', 'MFC-CS02-R', 1200, 5.5, 19, 4.2, 14, 1500), v('berry', 'Warm Berry (4g)', 'MFC-CS02-B', 1200, 5.5, 19, 4.2, 12, 1500)], specs: [['Finish', 'Soft satin sheer'], ['Weight', '4g']] }),
    make({ id: 'mfc-cs-03', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Sweet Almond & Saffron Night Oil', subtitle: 'Lightweight botanical facial oil formulated to nourish dry skin overnight gently.', tint: '#5F3238', icon: 'sparkles',
      variants: [v('30ml', '30ml Dropper', 'MFC-CS03-30', 2650, 11, 41, 8.8, 12)], specs: [['Size', '30ml amber dropper'], ['Key Oils', 'Sweet almond & saffron']] }),
    make({ id: 'mfc-cs-04', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Traditional Kohl Surma & Applicator', subtitle: 'Finely milled heritage kohl housed neatly in a brushed brass miniature vial.', tint: '#4F2A30', icon: 'sparkles',
      variants: [v('std', 'Brass Vial (5g)', 'MFC-CS04-5', 1450, 6.2, 23, 5, 18)], specs: [['Container', 'Brass kohl holder'], ['Weight', '5g']] }),
    make({ id: 'mfc-cs-05', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Vitamin E & Rosehip Hand Cream', subtitle: 'Fast-absorbing velvety hand balm carrying a whisper-soft natural floral aroma.', isNew: true, tint: '#763E46', icon: 'sparkles',
      variants: [v('50ml', '50ml Tube', 'MFC-CS05-50', 1350, 5.8, 21, 4.6, 20)], specs: [['Texture', 'Non-greasy cream'], ['Volume', '50ml']] }),
    make({ id: 'mfc-cs-06', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Multani Clay & Rose Petal Mask', subtitle: 'Mineral-rich purifying dry clay powder blended with crushed rose petals for weekly care.', tint: '#64353C', icon: 'sparkles',
      variants: [v('100g', '100g Jar', 'MFC-CS06-100', 1600, 6.8, 25, 5.4, 16)], specs: [['Form', 'Mix-with-rosewater powder'], ['Weight', '100g']] }),
    make({ id: 'mfc-cs-07', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Organic Argan Cuticle & Lash Serum', subtitle: 'Cold-pressed argan and castor blend with clean precision spoolie brush applicator.', tint: '#5A2F36', icon: 'sparkles',
      variants: [v('10ml', '10ml Wand', 'MFC-CS07-10', 1550, 6.5, 24, 5.2, 19)], specs: [['Brush', 'Soft precision wand'], ['Volume', '10ml']] }),
    make({ id: 'mfc-cs-08', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Velvet Cream Blush — Peony Dusk', subtitle: 'Blendable everyday cheek tint offering a natural sunlit flush without heavy shimmer.', onOffer: true, tint: '#844A52', icon: 'sparkles',
      variants: [v('std', '6g Compact', 'MFC-CS08-6', 1750, 7.2, 27, 5.8, 15, 2100)], specs: [['Finish', 'Natural skin-like'], ['Weight', '6g']] })
  ];

  const perfumes = [
    make({ id: 'mfc-pf-01', slug: 'amber-oud-extrait-edition-01', category: 'perfumes', brand: 'MFC Apothecary', name: 'Amber Oud Extrait — Edition 01', subtitle: 'Deep resinous oud, warm ambergris accord, and smoked saffron crafted for evening wear.', isFeatured: true, image: 'assets/images/world-perfume.jpg', hoverImage: 'assets/images/spotlight-perfume.jpg', gallery: ['assets/images/world-perfume.jpg', 'assets/images/spotlight-perfume.jpg'], restrictedCountries: ['US'],
      perfumeMeta: { gender: 'Unisex', family: 'Oud & Amber', concentration: 'Extrait de Parfum', longevity: '10–12 hours', season: 'Autumn / Winter', pyramid: { top: ['Saffron', 'Black Pepper', 'Bergamot'], heart: ['Smoked Oud', 'Damask Rose'], base: ['Amber Resin', 'Sandalwood', 'Musk'] }, quizTags: ['warm', 'evening', 'oud', 'rich', 'cool'] },
      variants: [v('2ml', '2ml Sample Vial', 'MFC-PF01-2', 1100, 5, 18, 4, 25), v('50ml', '50ml Flacon', 'MFC-PF01-50', 18500, 72, 265, 58, 8), v('100ml', '100ml Flacon', 'MFC-PF01-100', 28900, 112, 410, 89, 4, 31500)] }),
    make({ id: 'mfc-pf-02', slug: 'neroli-white-musk-edp', category: 'perfumes', brand: 'MFC Apothecary', name: 'Neroli & White Musk EDP', subtitle: 'Crisp sunlit Calabrian citrus lifted by orange blossom and clean skin musk.', isNew: true, isFeatured: true, image: 'assets/images/spotlight-perfume.jpg', gallery: ['assets/images/spotlight-perfume.jpg', 'assets/images/world-perfume.jpg'],
      perfumeMeta: { gender: 'Unisex', family: 'Fresh & Citrus', concentration: 'Eau de Parfum', longevity: '6–8 hours', season: 'Spring / Summer', pyramid: { top: ['Neroli', 'Bergamot'], heart: ['Orange Blossom', 'White Tea'], base: ['White Musk', 'Cedarwood'] }, quizTags: ['fresh', 'daytime', 'citrus', 'clean', 'warm'] },
      variants: [v('2ml', '2ml Sample Vial', 'MFC-PF02-2', 950, 4.5, 16, 3.5, 22), v('100ml', '100ml Flacon', 'MFC-PF02-100', 21500, 84, 308, 66, 16)] }),
    make({ id: 'mfc-pf-03', category: 'perfumes', brand: 'MFC Apothecary', name: 'Damask Rose & Patchouli Oil', subtitle: 'Alcohol-free concentrated attar blending velvety rose petals with warm benzoin.', onOffer: true, tint: '#4B2D4E', icon: 'flacon',
      perfumeMeta: { gender: 'Women', family: 'Floral & Spicy', concentration: 'Concentrated Oil', longevity: '8–10 hours', season: 'All-season', pyramid: { top: ['Pink Pepper', 'Mandarin'], heart: ['Damask Rose', 'Peony'], base: ['Patchouli', 'Benzoin', 'Vanilla'] }, quizTags: ['floral', 'evening', 'romantic', 'rich', 'mild'] },
      variants: [v('6ml', '6ml Roll-On', 'MFC-PF03-6', 3200, 13, 48, 10.5, 9, 3800), v('12ml', '12ml Crystal', 'MFC-PF03-12', 5800, 23, 86, 18, 5)] }),
    make({ id: 'mfc-pf-04', category: 'perfumes', brand: 'MFC Apothecary', name: 'Smoked Vanilla & Tonka Elixir', subtitle: 'Roasted Madagascar vanilla pod warmed by toasted tonka bean and golden honey.', isNew: true, tint: '#3F2442', icon: 'flacon',
      perfumeMeta: { gender: 'Unisex', family: 'Amber & Gourmand', concentration: 'Extrait de Parfum', longevity: '10–14 hours', season: 'Winter / Evening', pyramid: { top: ['Cinnamon', 'Plum'], heart: ['Honey Accord', 'Tobacco Leaf'], base: ['Vanilla Bean', 'Tonka Bean'] }, quizTags: ['warm', 'evening', 'sweet', 'rich', 'cool'] },
      variants: [v('50ml', '50ml Flacon', 'MFC-PF04-50', 19800, 76, 279, 61, 11)] }),
    make({ id: 'mfc-pf-05', category: 'perfumes', brand: 'MFC Apothecary', name: 'Vetiver & Cedarwood Noir EDP', subtitle: 'Crisp earthy Haitian vetiver grounded in dry cedarwood, cardamom, and incense smoke.', tint: '#322035', icon: 'flacon',
      perfumeMeta: { gender: 'Men', family: 'Woody & Spicy', concentration: 'Eau de Parfum', longevity: '8–10 hours', season: 'Autumn / Office', pyramid: { top: ['Cardamom', 'Grapefruit'], heart: ['Vetiver', 'Cypress'], base: ['Atlas Cedar', 'Frankincense'] }, quizTags: ['woody', 'daytime', 'moderate', 'mild'] },
      variants: [v('100ml', '100ml Flacon', 'MFC-PF05-100', 24000, 92, 338, 74, 8)] }),
    make({ id: 'mfc-pf-06', category: 'perfumes', brand: 'MFC Apothecary', name: 'White Musk Tahara Attar', subtitle: 'Pure silky alcohol-free clean musk cherished for daily freshness and calm elegance.', tint: '#543557', icon: 'flacon',
      perfumeMeta: { gender: 'Unisex', family: 'Clean & Musk', concentration: 'Concentrated Oil', longevity: '8–10 hours', season: 'All-season', pyramid: { top: ['Aldehydes', 'White Linen'], heart: ['Cotton Blossom', 'Iris'], base: ['Creamy White Musk'] }, quizTags: ['fresh', 'daytime', 'clean', 'warm'] },
      variants: [v('6ml', '6ml Bottle', 'MFC-PF06-6', 2400, 10, 37, 8, 22)] }),
    make({ id: 'mfc-pf-07', category: 'perfumes', brand: 'MFC Apothecary', name: 'Green Fig & Bergamot Cologne', subtitle: 'Crisp sunlit orchard greens softened by creamy white fig and pale woods.', onOffer: true, tint: '#3C2840', icon: 'flacon',
      perfumeMeta: { gender: 'Unisex', family: 'Fresh & Green', concentration: 'Eau de Parfum', longevity: '6–7 hours', season: 'Spring / Summer', pyramid: { top: ['Bergamot', 'Fig Leaf'], heart: ['Green Fig', 'Sage'], base: ['Fig Wood', 'Musk'] }, quizTags: ['fresh', 'daytime', 'citrus', 'warm'] },
      variants: [v('50ml', '50ml Flacon', 'MFC-PF07-50', 14500, 56, 205, 45, 14, 16800)] }),
    make({ id: 'mfc-pf-08', category: 'perfumes', brand: 'MFC Apothecary', name: 'Discovery Sample Set (5 × 2ml)', subtitle: 'Experience five signature MFC fragrances at home before choosing your full flacon.', isNew: true, image: 'assets/images/world-perfume.jpg',
      perfumeMeta: { gender: 'Unisex', family: 'Assorted Discovery', concentration: 'EDP & Extrait', longevity: '6–12 hours', season: 'All-season', pyramid: { top: ['Saffron', 'Neroli', 'Bergamot'], heart: ['Oud', 'Rose', 'Fig'], base: ['Amber', 'Musk', 'Vanilla'] }, quizTags: ['warm', 'fresh', 'floral', 'moderate'] },
      variants: [v('set5', '5 × 2ml Vials Box', 'MFC-PF08-S5', 4200, 17, 62, 13.5, 18)] })
  ];

  const foodItems = [
    make({ id: 'mfc-fd-01', slug: 'wildflower-sidr-raw-honey', category: 'food-items', brand: 'MFC Pantry', name: 'Raw Sidr Wildflower Honey', subtitle: 'Unheated, unfiltered monofloral harvest with warm caramel-butterscotch depth.', isFeatured: true, image: 'assets/images/food-honey.jpg', hoverImage: 'assets/images/world-food.jpg',
      foodMeta: { ingredients: '100% raw Sidr blossom honey.', nutrition: [['Energy', '304 kcal'], ['Carbs', '82 g'], ['Protein', '0.3 g']], allergens: 'Not for infants under 12 months.', netWeight: '250g / 500g', shelfLife: '24 months', storage: 'Cool & dry', origin: 'Northern Highlands' },
      variants: [v('250g', '250g Glass Jar', 'MFC-FD01-250', 3400, 14, 52, 11, 14), v('500g', '500g Glass Jar', 'MFC-FD01-500', 6200, 25, 92, 20, 10, 6800)] }),
    make({ id: 'mfc-fd-02', slug: 'select-crimson-saffron-threads', category: 'food-items', brand: 'MFC Pantry', name: 'Select Crimson Saffron Threads', subtitle: 'Hand-separated deep red stigmas for kahwa, desserts, and celebratory rice dishes.', isNew: true, image: 'assets/images/food-saffron.jpg', hoverImage: 'assets/images/spotlight-food.jpg',
      foodMeta: { ingredients: '100% dried saffron stigmas.', nutrition: [['Energy', '310 kcal'], ['Protein', '11 g']], allergens: 'Packed near tree nuts.', netWeight: '2g / 5g', shelfLife: '24 months', storage: 'Airtight dark place', origin: 'Mountain Valley' },
      variants: [v('2g', '2g Vial', 'MFC-FD02-2', 2800, 12, 44, 9.5, 12), v('5g', '5g Jar', 'MFC-FD02-5', 6400, 26, 96, 21, 6)] }),
    make({ id: 'mfc-fd-03', slug: 'saffron-cardamom-kahwa-tea', category: 'food-items', brand: 'MFC Pantry', name: 'Saffron & Green Cardamom Kahwa', subtitle: 'Whole-leaf green tea gently blended with crushed cardamom and saffron strands.', onOffer: true, isFeatured: true, image: 'assets/images/food-tea.jpg', hoverImage: 'assets/images/spotlight-food.jpg',
      foodMeta: { ingredients: 'Green tea, cardamom, cinnamon, saffron.', nutrition: [['Energy', '2 kcal'], ['Sugar', '0 g']], allergens: 'None.', netWeight: '100g / 200g', shelfLife: '18 months', storage: 'Seal tin tightly', origin: 'Small-batch blend' },
      variants: [v('100g', '100g Matte Tin', 'MFC-FD03-100', 2200, 9.5, 35, 7.5, 20, 2600), v('200g', '200g Caddy', 'MFC-FD03-200', 3950, 16.5, 60, 13, 10)] }),
    make({ id: 'mfc-fd-04', category: 'food-items', brand: 'MFC Pantry', name: 'Cold-Pressed Extra-Virgin Olive Oil', subtitle: 'Early-harvest peppery green olive oil in UV-protective matte ceramic bottle.', isNew: true, image: 'assets/images/food-olive-oil.jpg', hoverImage: 'assets/images/world-food.jpg',
      foodMeta: { ingredients: '100% first cold-pressed olive oil.', nutrition: [['Energy', '884 kcal'], ['Fat', '100 g']], allergens: 'None.', netWeight: '500ml', shelfLife: '18 months', storage: 'Cool away from heat', origin: 'Mediterranean Harvest' },
      variants: [v('500ml', '500ml Ceramic', 'MFC-FD04-500', 4600, 19, 68, 15, 15)] }),
    make({ id: 'mfc-fd-05', slug: 'royal-medjool-dates-pistachio-box', category: 'food-items', brand: 'MFC Pantry', name: 'Royal Medjool Dates & Pistachios', subtitle: 'Plump amber dates paired with roasted whole pistachios in a walnut keepsake box.', image: 'assets/images/food-dates.jpg', hoverImage: 'assets/images/spotlight-food.jpg', restrictedCountries: ['US'],
      foodMeta: { ingredients: 'Medjool dates, pistachios, almonds, sea salt.', nutrition: [['Energy', '340 kcal'], ['Fiber', '7.2 g']], allergens: 'Contains tree nuts.', netWeight: '450g', shelfLife: '9 months', storage: 'Below 20°C', origin: 'Oasis Harvest' },
      variants: [v('450g', '450g Walnut Box', 'MFC-FD05-450', 4850, 20, 72, 16, 4)] }),
    make({ id: 'mfc-fd-06', category: 'food-items', brand: 'MFC Pantry', name: 'Cardamom Arabic Roast Coffee', subtitle: 'Light-medium roasted Arabica ground finely with fragrant green cardamom.', isNew: true, image: 'assets/images/food-coffee.jpg', hoverImage: 'assets/images/world-food.jpg',
      foodMeta: { ingredients: 'Arabica coffee (88%), green cardamom (12%).', nutrition: [['Energy', '2 kcal'], ['Sugar', '0 g']], allergens: 'None.', netWeight: '250g', shelfLife: '12 months', storage: 'Airtight canister', origin: 'High-Altitude Arabica' },
      variants: [v('250g', '250g Canister', 'MFC-FD06-250', 3100, 13, 48, 10.5, 22)] }),
    make({ id: 'mfc-fd-07', category: 'food-items', brand: 'MFC Pantry', name: 'Roasted Pistachio & Honey Tin', subtitle: 'Crisp kiln-roasted whole pistachios glazed subtly with pure wildflower honey.', image: 'assets/images/spotlight-food.jpg',
      foodMeta: { ingredients: 'Pistachios, wildflower honey, sea salt.', nutrition: [['Energy', '560 kcal'], ['Protein', '18 g']], allergens: 'Contains tree nuts.', netWeight: '300g', shelfLife: '10 months', storage: 'Cool & dry', origin: 'Small-batch roast' },
      variants: [v('300g', '300g Gift Tin', 'MFC-FD07-300', 2950, 12.5, 46, 10, 16)] }),
    make({ id: 'mfc-fd-08', category: 'food-items', brand: 'MFC Curations', name: 'Sovereign Pantry Gift Hamper', subtitle: 'Curated linen keepsake box pairing raw Sidr honey, saffron kahwa & greeting card.', onOffer: true, image: 'assets/images/gift-box.jpg',
      foodMeta: { ingredients: '250g Raw Honey, 100g Saffron Kahwa, gift box & card.', nutrition: [['Bundle', 'See individual labels']], allergens: 'Honey not for infants under 12 months.', netWeight: '350g net', shelfLife: '18 months', storage: 'Cool & dry', origin: 'Curated in-house' },
      variants: [v('classic', 'Classic Box', 'MFC-FD08-C', 7800, 32, 118, 26, 10, 8800)] })
  ];

  const dresses = [
    make({ id: 'mfc-dr-01', category: 'dresses', brand: 'MFC Couture', name: 'Deep Emerald Pleated Modest Dress', subtitle: 'Graceful floor-length nida silhouette with subtle antique gold cuff embroidery.', isNew: true, isFeatured: true, tint: '#6E4126', icon: 'shirt',
      variants: [v('s', 'Small (52 in)', 'MFC-DR01-S', 8900, 36, 132, 28, 4), v('m', 'Medium (54 in)', 'MFC-DR01-M', 8900, 36, 132, 28, 4), v('l', 'Large (56 in)', 'MFC-DR01-L', 8900, 36, 132, 28, 3)], specs: [['Fabric', 'Korean Nida'], ['Care', 'Dry clean or steam']] }),
    make({ id: 'mfc-dr-02', category: 'dresses', brand: 'MFC Couture', name: 'Ivory Embroidered Kurta Ensemble', subtitle: 'Breathable cotton-silk 2-piece finished with crisp emerald resham detailing.', onOffer: true, tint: '#7A492C', icon: 'shirt',
      variants: [v('m', 'Medium', 'MFC-DR02-M', 6800, 27, 99, 22, 5, 7800), v('l', 'Large', 'MFC-DR02-L', 6800, 27, 99, 22, 4, 7800)], specs: [['Fabric', 'Cotton-Silk'], ['Pieces', '2-Piece set']] }),
    make({ id: 'mfc-dr-03', category: 'dresses', brand: 'MFC Couture', name: 'Champagne Open Front Abaya', subtitle: 'Flowing tailored matte crepe abaya complete with matching belt and inner slip.', tint: '#8C5332', icon: 'shirt',
      variants: [v('54', 'Length 54 in', 'MFC-DR03-54', 9400, 38, 139, 30, 6), v('56', 'Length 56 in', 'MFC-DR03-56', 9400, 38, 139, 30, 5)], specs: [['Fabric', 'Matte Crepe'], ['Includes', 'Belt & slip']] }),
    make({ id: 'mfc-dr-04', category: 'dresses', brand: 'MFC Modesty', name: 'Sage Hand-Block Summer Lawn Suit', subtitle: 'Airy combed cotton lawn kurta and dupatta printed using carved wood blocks.', isNew: true, tint: '#63432D', icon: 'shirt',
      variants: [v('s', 'Small', 'MFC-DR04-S', 5400, 22, 80, 17.5, 8), v('m', 'Medium', 'MFC-DR04-M', 5400, 22, 80, 17.5, 8)], specs: [['Fabric', '100% Cotton Lawn'], ['Season', 'Summer']] }),
    make({ id: 'mfc-dr-05', category: 'dresses', brand: 'MFC Couture', name: 'Warm Terracotta Linen Co-ord Set', subtitle: 'Minimalist relaxed linen tunic with shell buttons and wide-leg trousers.', tint: '#7E4529', icon: 'shirt',
      variants: [v('m', 'Medium', 'MFC-DR05-M', 5950, 24, 88, 19, 10), v('l', 'Large', 'MFC-DR05-L', 5950, 24, 88, 19, 6)], specs: [['Fabric', 'Pre-washed Linen'], ['Pockets', 'Deep side pockets']] }),
    make({ id: 'mfc-dr-06', category: 'dresses', brand: 'MFC Couture', name: 'Midnight Raw Silk Festive Set', subtitle: 'Luminous 3-piece raw silk formal ensemble with fine gold gota lace border.', tint: '#4F3524', icon: 'shirt',
      variants: [v('s', 'Small', 'MFC-DR06-S', 12500, 50, 184, 39, 4), v('m', 'Medium', 'MFC-DR06-M', 12500, 50, 184, 39, 5)], specs: [['Fabric', 'Pure Raw Silk'], ['Pieces', '3-Piece']] }),
    make({ id: 'mfc-dr-07', category: 'dresses', brand: 'MFC Modesty', name: 'Pearl-Buttoned Everyday Tunic', subtitle: 'Clean modest longline tunic tailored in wrinkle-resistant breathable crepe.', tint: '#6B4229', icon: 'shirt',
      variants: [v('std', 'Standard S–L', 'MFC-DR07-M', 4200, 17, 62, 13.5, 14)], specs: [['Fabric', 'Soft Crepe'], ['Care', 'Gentle wash']] }),
    make({ id: 'mfc-dr-08', category: 'dresses', brand: 'MFC Couture', name: 'Scalloped Organza Formal Dupatta', subtitle: 'Sheer champagne silk organza finished along four edges with delicate micro pearls.', onOffer: true, tint: '#845030', icon: 'shirt',
      variants: [v('std', '2.5 Yards', 'MFC-DR08-STD', 4200, 17, 62, 13.5, 12, 4800)], specs: [['Fabric', 'Pure Silk Organza'], ['Border', 'Hand-tacked pearls']] })
  ];

  const tabarrukat = [
    make({ id: 'mfc-tb-01', category: 'tabarrukat', brand: 'MFC Heritage', name: '100-Bead Carved Tasbih & Velvet Box', subtitle: 'Smooth hand-turned prayer beads with gold spacer markers inside a keepsake box.', isFeatured: true, tint: '#0A5E50', icon: 'crescent',
      variants: [v('33', '33-Bead Travel', 'MFC-TB01-33', 1800, 8, 28, 6, 12), v('100', '100-Bead Full', 'MFC-TB01-100', 3100, 13, 48, 10.5, 8)], specs: [['Box', 'Velvet keepsake box'], ['Ideal For', 'Gift & personal use']] }),
    make({ id: 'mfc-tb-02', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Padded Emerald Velvet Prayer Mat', subtitle: 'Plush quilted janamaz woven with understated geometric dome motifs and gold trim.', isNew: true, tint: '#064E43', icon: 'crescent',
      variants: [v('std', '115×70 cm', 'MFC-TB02-S', 4200, 17, 62, 14, 15)], specs: [['Surface', 'Soft padded velvet'], ['Backing', 'Anti-slip cotton']] }),
    make({ id: 'mfc-tb-03', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Turbat Pocket Holder & Cloth', subtitle: 'Protective velvet zip pouch with embroidered green cover for respectful storage.', tint: '#0D5247', icon: 'crescent',
      variants: [v('std', 'Standard Pouch', 'MFC-TB03-S', 1100, 4.8, 17, 3.8, 25)], specs: [['Fabric', 'Soft velvet'], ['Closure', 'Brass snap']] }),
    make({ id: 'mfc-tb-04', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Handcrafted Brass Zari Tasbih Counter', subtitle: 'Tactile quiet click counter finished cleanly in warm brushed brass tone.', tint: '#144940', icon: 'crescent',
      variants: [v('std', 'Gold Finish', 'MFC-TB04-G', 850, 3.8, 14, 3, 30)], specs: [['Finish', 'Brushed gold tone'], ['Size', 'Finger ring fit']] }),
    make({ id: 'mfc-tb-05', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Green Velvet Prayer Gift Set', subtitle: 'Coordinated janamaz, 33-bead tasbih, and compact dua booklet in a gift sleeve.', onOffer: true, tint: '#08594C', icon: 'crescent',
      variants: [v('set', '3-Piece Gift Set', 'MFC-TB05-S3', 5900, 24, 88, 19, 9, 6800)], specs: [['Includes', 'Mat, Tasbih, Pocket Dua'], ['Presentation', 'Ribboned box']] }),
    make({ id: 'mfc-tb-06', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Embroidered Quran Cover Sleeve', subtitle: 'Protective deep emerald velvet slipcover with delicate gold border calligraphy.', isNew: true, tint: '#0E4E44', icon: 'crescent',
      variants: [v('md', 'Medium (7×10 in)', 'MFC-TB06-M', 2200, 9.2, 34, 7.2, 16)], specs: [['Material', 'Lined velvet'], ['Closure', 'Tie ribbon']] }),
    make({ id: 'mfc-tb-07', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Natural Olive-Wood 33-Bead Misbaha', subtitle: 'Lightweight smoothly polished wooden beads strung on reinforced braided cord.', tint: '#16453C', icon: 'crescent',
      variants: [v('33', '33 Beads (8mm)', 'MFC-TB07-33', 1450, 6.2, 23, 5, 22)], specs: [['Bead Size', '8mm polished wood'], ['Tassel', 'Woven silk cord']] }),
    make({ id: 'mfc-tb-08', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Mini Travel Janamaz in Zip Pouch', subtitle: 'Foldable lightweight prayer mat fitting neatly in any work bag, backpack, or pocket.', tint: '#0A443A', icon: 'crescent',
      variants: [v('std', 'Compact Fold', 'MFC-TB08-TR', 1650, 7, 25, 5.5, 24)], specs: [['Weight', 'Ultra-light nylon weave'], ['Pouch', 'Matching zip case']] })
  ];

  const bags = [
    make({ id: 'mfc-bg-01', category: 'bags', brand: 'MFC Essentials', name: 'Structured Emerald Everyday Tote', subtitle: 'Roomy minimalist carryall sized to fit books, diary, pouches, and daily essentials.', isNew: true, isFeatured: true, tint: '#2B3B3A', icon: 'handbag',
      variants: [v('em', 'Deep Emerald', 'MFC-BG01-EM', 5400, 22, 80, 17.5, 7), v('ch', 'Warm Charcoal', 'MFC-BG01-CH', 5400, 22, 80, 17.5, 6)], specs: [['Material', 'Vegan leather'], ['Capacity', 'Fits 14" laptop & books']] }),
    make({ id: 'mfc-bg-02', category: 'bags', brand: 'MFC Essentials', name: 'Minimalist Gold-Clasp Crossbody', subtitle: 'Compact structured shoulder bag crafted for evenings, events, and light travel.', onOffer: true, tint: '#384645', icon: 'handbag',
      variants: [v('std', 'Ivory / Gold', 'MFC-BG02-IV', 3900, 16, 59, 12.5, 10, 4500)], specs: [['Hardware', 'Brushed gold'], ['Strap', 'Adjustable & detachable']] }),
    make({ id: 'mfc-bg-03', category: 'bags', brand: 'MFC Essentials', name: 'Quilted Evening Envelope Clutch', subtitle: 'Refined slim clutch with concealed magnetic snap and fine chain shoulder strap.', tint: '#23302F', icon: 'handbag',
      variants: [v('std', 'Emerald Velvet', 'MFC-BG03-EV', 3400, 14, 52, 11, 14)], specs: [['Finish', 'Velvet quilted'], ['Chain', 'Detachable gold chain']] }),
    make({ id: 'mfc-bg-04', category: 'bags', brand: 'MFC Essentials', name: 'Canvas Book & Mosque Carry Tote', subtitle: 'Heavyweight washable ivory canvas tote reinforced for books, prayer mat & bottle.', isNew: true, tint: '#435250', icon: 'handbag',
      variants: [v('std', 'Heavy Canvas', 'MFC-BG04-CV', 1950, 8.2, 30, 6.5, 25)], specs: [['Material', '14oz cotton canvas'], ['Pocket', 'Interior zip pocket']] }),
    make({ id: 'mfc-bg-05', category: 'bags', brand: 'MFC Essentials', name: 'Embroidered Drawstring Potli Pouch', subtitle: 'Festive satin drawstring evening pouch finished delicately with brushed gold tassels.', tint: '#2F403E', icon: 'handbag',
      variants: [v('std', 'Gold / Emerald', 'MFC-BG05-GE', 2650, 11, 41, 8.8, 16)], specs: [['Fabric', 'Duchess satin'], ['Occasion', 'Eid & weddings']] }),
    make({ id: 'mfc-bg-06', category: 'bags', brand: 'MFC Essentials', name: 'Compact Everyday Cardholder Wallet', subtitle: 'Slim zip-around wallet with six card slots and smooth matte pebbled texture.', tint: '#283635', icon: 'handbag',
      variants: [v('std', 'Charcoal Matte', 'MFC-BG06-CM', 1800, 7.5, 27, 6, 22)], specs: [['Slots', '6 cards + coin zip'], ['Size', 'Palm-sized slim']] }),
    make({ id: 'mfc-bg-07', category: 'bags', brand: 'MFC Essentials', name: 'Travel Cosmetic & Perfume Organizer', subtitle: 'Padded twin-compartment pouch protecting lip tints, mist bottles, and sample vials.', tint: '#334241', icon: 'handbag',
      variants: [v('std', 'Ivory Linen', 'MFC-BG07-IL', 2250, 9.5, 35, 7.5, 18)], specs: [['Lining', 'Wipe-clean satin'], ['Dividers', 'Cushioned interior']] }),
    make({ id: 'mfc-bg-08', category: 'bags', brand: 'MFC Essentials', name: 'Structured Mini Top-Handle Satchel', subtitle: 'Timeless small silhouette balancing everyday practicality with tailored gold accents.', tint: '#1F2B2A', icon: 'handbag',
      variants: [v('std', 'Forest Slate', 'MFC-BG08-FS', 4850, 20, 72, 16, 11)], specs: [['Handle', 'Sturdy top handle'], ['Strap', 'Crossbody included']] })
  ];

  const banners = [
    make({ id: 'mfc-bn-01', category: 'banners', brand: 'MFC Decor', name: 'Embroidered Calligraphy Wall Banner', subtitle: 'Deep emerald velvet hanging banner finished in warm gold calligraphy and silk tassels.', isNew: true, isFeatured: true, tint: '#0D5B50', icon: 'flag',
      variants: [v('md', '2×3 ft Hanging', 'MFC-BN01-MD', 3600, 15, 55, 12, 6), v('lg', '3×5 ft Majlis', 'MFC-BN01-LG', 6200, 25, 92, 20, 4)], specs: [['Material', 'Heavy velvet'], ['Mounting', 'Top rod sleeve']] }),
    make({ id: 'mfc-bn-02', category: 'banners', brand: 'MFC Decor', name: 'Custom Event & Majlis Fabric Banner', subtitle: 'Made-to-order matte satin banner printed sharply with your custom greeting or wording.', tint: '#0A4D43', icon: 'flag',
      variants: [v('4x2', '4×2 ft', 'MFC-BN02-42', 2800, 12, 44, 9.5, 10), v('6x3', '6×3 ft', 'MFC-BN02-63', 4800, 19, 71, 15, 8)], specs: [['Finish', 'Hemmed & grommets'], ['Lead Time', '3–5 business days']] }),
    make({ id: 'mfc-bn-03', category: 'banners', brand: 'MFC Decor', name: 'Eid Mubarak Linen Garland Banner', subtitle: 'Minimalist ivory-and-gold pennant bunting strung cleanly on braided cotton twine.', onOffer: true, tint: '#1B5E52', icon: 'flag',
      variants: [v('std', '10 ft Garland', 'MFC-BN03-10', 1450, 6.2, 23, 5, 22, 1750)], specs: [['Reusable', 'Foldable linen flags'], ['Length', '10 feet']] }),
    make({ id: 'mfc-bn-04', category: 'banners', brand: 'MFC Decor', name: 'Ramadan Kareem Entrance Drape', subtitle: 'Vertical welcome door banner printed cleanly in deep teal with brushed gold crescent.', tint: '#0F4D44', icon: 'flag',
      variants: [v('std', '2×5 ft Door Size', 'MFC-BN04-25', 2600, 11, 40, 8.5, 14)], specs: [['Fabric', 'Wrinkle-resistant satin'], ['Hang', 'Wooden dowel ready']] }),
    make({ id: 'mfc-bn-05', category: 'banners', brand: 'MFC Decor', name: 'Black & Gold Commemorative Flag', subtitle: 'Dignified heavyweight cloth banner with crisp golden script edging for majlis halls.', tint: '#192927', icon: 'flag',
      variants: [v('md', '3×5 ft Flag', 'MFC-BN05-35', 4200, 17, 62, 13.5, 10)], specs: [['Material', 'Matte gabardine cloth'], ['Trim', 'Gold tassel border']] }),
    make({ id: 'mfc-bn-06', category: 'banners', brand: 'MFC Decor', name: 'Table Runner Calligraphic Banner', subtitle: 'Long centerpiece cloth finished with delicate gold corner motifs for gatherings.', isNew: true, tint: '#13574C', icon: 'flag',
      variants: [v('std', '14×80 in Runner', 'MFC-BN06-80', 2950, 12.5, 46, 10, 12)], specs: [['Length', '80 inches'], ['Care', 'Gentle steam press']] }),
    make({ id: 'mfc-bn-07', category: 'banners', brand: 'MFC Decor', name: 'Home Blessing Vertical Scroll', subtitle: 'Minimalist wooden-rod scroll banner adding quiet faith and warmth to any entryway.', tint: '#0E5248', icon: 'flag',
      variants: [v('std', '16×32 in Scroll', 'MFC-BN07-SC', 2100, 9, 32, 7, 16)], specs: [['Hardware', 'Walnut hanging bars'], ['Fabric', 'Textured cotton linen']] }),
    make({ id: 'mfc-bn-08', category: 'banners', brand: 'MFC Decor', name: 'Custom Backdrop Curtain Panel', subtitle: 'Seamless matte photo-friendly backdrop banner tailored for Nikah, Milad & family events.', tint: '#0A473E', icon: 'flag',
      variants: [v('std', '6×8 ft Backdrop', 'MFC-BN08-68', 7900, 32, 118, 25.5, 6)], specs: [['Size', '6×8 ft matte satin'], ['Custom', 'Submit text via WhatsApp']] })
  ];

  window.DSProducts = [...hijab, ...books, ...cosmetics, ...perfumes, ...foodItems, ...dresses, ...tabarrukat, ...bags, ...banners];
})();

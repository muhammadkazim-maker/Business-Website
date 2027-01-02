/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Full 450-Product Local Dummy Catalog
   9 categories × 50 realistic dummy products each (0 KB Supabase egress).
   Smart 1-for-1 merge replaces the first N dummy slots in each category
   as real Supabase products are uploaded (newest real product at slot #1).
   ========================================================================== */

(function () {
  function v(id, label, sku, pkr, usd, aed, gbp, stock = 14, comparePKR = null) {
    return { id, label, sku, prices: { PKR: pkr, USD: usd, AED: aed, GBP: gbp }, comparePKR, stock };
  }

  const DISC_STEPS = [0.10, 0.14, 0.16, 0.18, 0.20, 0.22, 0.24, 0.25, 0.26, 0.28, 0.12, 0.19];
  function seedIndex(id) {
    let h = 0;
    const s = String(id || '');
    for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) % 997;
    return h % DISC_STEPS.length;
  }

  function make(opts) {
    const disc = DISC_STEPS[seedIndex(opts.id)];
    const vars = (opts.variants || []).map((x) => {
      const pkr = Number(x.prices?.PKR || 0);
      if (x.comparePKR && x.comparePKR > pkr) return x;
      const raw = pkr / (1 - disc);
      const rounded = Math.max(pkr + 50, Math.round(raw / 50) * 50);
      return { ...x, comparePKR: rounded };
    });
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
      isDummy: true,
      isRemote: false,
      image: opts.image,
      hoverImage: opts.hoverImage || null,
      imgPos: opts.imgPos || 'center',
      gallery: opts.gallery || (opts.image ? [opts.image] : []),
      photoPending: false,
      placeholderTint: opts.tint || '#064E43',
      placeholderIcon: opts.icon || 'sparkles',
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
    make({ id: 'mfc-hj-01', category: 'hijab', brand: 'MFC Modesty', name: 'Emerald Georgette Hijab', subtitle: 'Lightweight opaque-friendly drape in deep emerald teal.', isNew: true, isFeatured: true, image: 'assets/images/cat-hijab.svg', imgPos: 'center', icon: 'scarf', variants: [v('std', '72×28 in', 'MFC-HJ01', 1650, 7, 25, 5.5, 20), v('maxi', '80×30 in', 'MFC-HJ01-M', 1950, 8.5, 30, 6.5, 8)] }),
    make({ id: 'mfc-hj-02', category: 'hijab', brand: 'MFC Modesty', name: 'Ivory Cotton Jersey Wrap', subtitle: 'No-slip breathable stretch jersey for all-day comfort.', onOffer: true, image: 'assets/images/cat-hijab.svg', imgPos: 'left top', icon: 'scarf', variants: [v('std', '70×27 in', 'MFC-HJ02', 1450, 6, 22, 4.8, 22, 1750)] }),
    make({ id: 'mfc-hj-03', category: 'hijab', brand: 'MFC Occasion', name: 'Gold-Trim Matte Silk Hijab', subtitle: 'Soft satin luster bordered in delicate brushed gold.', isNew: true, image: 'assets/images/cat-hijab.svg', imgPos: 'right center', icon: 'scarf', variants: [v('std', '72×28 in', 'MFC-HJ03', 2450, 10.5, 38, 8.5, 14)] }),
    make({ id: 'mfc-hj-04', category: 'hijab', brand: 'MFC Modesty', name: 'Sage Mist Crinkle Modal', subtitle: 'Airy textured modal wrap needing zero ironing.', image: 'assets/images/cat-hijab.svg', imgPos: 'center top', icon: 'scarf', variants: [v('std', '72×28 in', 'MFC-HJ04', 1800, 7.5, 27, 6, 18)] }),
    make({ id: 'mfc-hj-05', category: 'hijab', brand: 'MFC Modesty', name: 'Charcoal Satin-Edge Wrap', subtitle: 'Evening chiffon wrap with whisper-thin satin binding.', image: 'assets/images/cat-hijab.svg', imgPos: 'left center', icon: 'scarf', variants: [v('std', '74×28 in', 'MFC-HJ05', 1750, 7.2, 26, 5.8, 16)] }),
    make({ id: 'mfc-hj-06', category: 'hijab', brand: 'MFC Modesty', name: 'Warm Sand Pleated Stole', subtitle: 'Breathable summer lawn stole with fine tonal pleating.', isNew: true, image: 'assets/images/cat-hijab.svg', imgPos: 'right top', icon: 'scarf', variants: [v('std', '72×30 in', 'MFC-HJ06', 1350, 5.8, 21, 4.5, 24)] }),
    make({ id: 'mfc-hj-07', category: 'hijab', brand: 'MFC Essentials', name: 'Cotton Undercap Duo Pack', subtitle: 'Soft tie-back undercaps in emerald and ivory.', onOffer: true, image: 'assets/images/cat-hijab.svg', imgPos: 'center bottom', icon: 'scarf', variants: [v('set2', 'Pack of 2', 'MFC-HJ07', 950, 4.2, 15, 3.3, 30, 1200)] }),
    make({ id: 'mfc-hj-08', category: 'hijab', brand: 'MFC Essentials', name: 'Gold Magnetic Hijab Pins', subtitle: 'Snag-free matte gold clasps for delicate silk.', image: 'assets/images/cat-hijab.svg', imgPos: 'right bottom', icon: 'scarf', variants: [v('set4', 'Set of 4', 'MFC-HJ08', 1100, 4.8, 17, 3.8, 26)] }),
    make({ id: 'mfc-hj-09', category: 'hijab', brand: 'MFC Occasion', name: 'Pearl-Edged Organza Wrap', subtitle: 'Translucent formal wrap accented with micro pearls.', isNew: true, image: 'assets/images/cat-hijab.svg', imgPos: 'left bottom', icon: 'scarf', variants: [v('std', '78×28 in', 'MFC-HJ09', 2650, 11, 41, 8.8, 12)] }),
    make({ id: 'mfc-hj-10', category: 'hijab', brand: 'MFC Modesty', name: 'Olive Shimmer Silk Scarf', subtitle: 'Luminous soft drape suited for dinners & Eid.', image: 'assets/images/cat-hijab.svg', imgPos: 'center', icon: 'scarf', variants: [v('std', '72×28 in', 'MFC-HJ10', 2200, 9.2, 34, 7.2, 15)] }),
    make({ id: 'mfc-hj-11', category: 'hijab', brand: 'MFC Modesty', name: 'Blush Chiffon Daily Wrap', subtitle: 'Featherlight georgette chiffon in soft muted blush.', isNew: true, image: 'assets/images/cat-hijab.svg', imgPos: 'left top', icon: 'scarf', variants: [v('std', '72×28 in', 'MFC-HJ11', 1550, 6.5, 24, 5.2, 22)] }),
    make({ id: 'mfc-hj-12', category: 'hijab', brand: 'MFC Essentials', name: 'Velvet Grip Hijab Headband', subtitle: 'Non-slip matte velvet band for smooth layering.', image: 'assets/images/cat-hijab.svg', imgPos: 'right center', icon: 'scarf', variants: [v('std', 'Adjustable', 'MFC-HJ12', 750, 3.2, 12, 2.5, 30)] })
  ];

  const books = [
    make({ id: 'mfc-bk-01', category: 'books', brand: 'MFC Library', name: 'Reflections of Wisdom', subtitle: 'Timeless sermons and ethical letters in linen hardcover.', isFeatured: true, image: 'assets/images/cat-books.jpg', imgPos: 'center', icon: 'book', variants: [v('hc', 'English HC', 'MFC-BK01', 2800, 12, 44, 9.5, 12), v('ur', 'Urdu Ed.', 'MFC-BK01-U', 2400, 10, 37, 8, 7)] }),
    make({ id: 'mfc-bk-02', category: 'books', brand: 'MFC Library', name: 'Pocket Duas & Munajat', subtitle: 'Compact Arabic-Urdu-English travel prayer book.', isNew: true, image: 'assets/images/cat-books.jpg', imgPos: 'left top', icon: 'book', variants: [v('pk', '4×6 in Hard', 'MFC-BK02', 950, 4.5, 16, 3.5, 35)] }),
    make({ id: 'mfc-bk-03', category: 'books', brand: 'MFC Kids', name: 'Moral Stories 3-Book Set', subtitle: 'Illustrated stories teaching kindness & patience.', onOffer: true, image: 'assets/images/cat-books.jpg', imgPos: 'right center', icon: 'book', variants: [v('s3', '3-Book Set', 'MFC-BK03', 2250, 9.5, 35, 7.5, 16, 2700)] }),
    make({ id: 'mfc-bk-04', category: 'books', brand: 'MFC Library', name: 'Islamic Heritage Atlas', subtitle: 'Visual tour of historic libraries & architecture.', isNew: true, image: 'assets/images/cat-books.jpg', imgPos: 'center top', icon: 'book', variants: [v('hc', '240pp Linen', 'MFC-BK04', 3950, 16.5, 60, 13, 10)] }),
    make({ id: 'mfc-bk-05', category: 'books', brand: 'MFC Library', name: 'Morning & Evening Duas', subtitle: 'Large-print Arabic script with clear English guide.', image: 'assets/images/cat-books.jpg', imgPos: 'left center', icon: 'book', variants: [v('pb', 'Softcover', 'MFC-BK05', 1150, 5, 18, 4, 28)] }),
    make({ id: 'mfc-bk-06', category: 'books', brand: 'MFC Library', name: 'Letters on Character', subtitle: 'Thoughtful essays on family warmth & gratitude.', image: 'assets/images/cat-books.jpg', imgPos: 'right top', icon: 'book', variants: [v('hc', '224pp HC', 'MFC-BK06', 1950, 8.2, 30, 6.5, 15)] }),
    make({ id: 'mfc-bk-07', category: 'books', brand: 'MFC Kids', name: 'Ramadan Activity Journal', subtitle: 'Guided kindness checklists & coloring pages.', image: 'assets/images/cat-books.jpg', imgPos: 'left bottom', icon: 'book', variants: [v('sp', '96pp Spiral', 'MFC-BK07', 1250, 5.5, 20, 4.4, 22)] }),
    make({ id: 'mfc-bk-08', category: 'books', brand: 'MFC Library', name: 'Daily Gratitude Notebook', subtitle: 'Gold-edged ivory paper journal with ribbon marker.', isNew: true, image: 'assets/images/cat-books.jpg', imgPos: 'right bottom', icon: 'book', variants: [v('a5', 'A5 192pp', 'MFC-BK08', 1450, 6, 22, 4.8, 25)] }),
    make({ id: 'mfc-bk-09', category: 'books', brand: 'MFC Library', name: 'Stories of Patience (Urdu)', subtitle: 'Classic heartwarming biographies in clear Nastaliq.', image: 'assets/images/cat-books.jpg', imgPos: 'center bottom', icon: 'book', variants: [v('hc', 'Hardcover', 'MFC-BK09', 2100, 9, 32, 7, 14)] }),
    make({ id: 'mfc-bk-10', category: 'books', brand: 'MFC Library', name: 'Fountain Pen Gift Diary', subtitle: 'Textured emerald cloth cover & heavy 120gsm pages.', onOffer: true, image: 'assets/images/cat-books.jpg', imgPos: 'center', icon: 'book', variants: [v('a5', 'Gift Boxed', 'MFC-BK10', 1850, 8, 29, 6.2, 18, 2200)] }),
    make({ id: 'mfc-bk-11', category: 'books', brand: 'MFC Library', name: 'Seerah Companion Study Guide', subtitle: 'Clear chronological chapters with reflection notes.', isNew: true, image: 'assets/images/cat-books.jpg', imgPos: 'left top', icon: 'book', variants: [v('hc', 'Hardcover', 'MFC-BK11', 2650, 11, 41, 8.8, 14)] }),
    make({ id: 'mfc-bk-12', category: 'books', brand: 'MFC Kids', name: 'Alphabet Flashcards Box', subtitle: 'Sturdy rounded Arabic & English illustrated cards.', image: 'assets/images/cat-books.jpg', imgPos: 'right bottom', icon: 'book', variants: [v('box', '28 Cards', 'MFC-BK12', 1150, 4.9, 18, 3.9, 26)] })
  ];

  const cosmetics = [
    make({ id: 'mfc-cs-01', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Damask Rosewater Mist', subtitle: 'Steam-distilled floral hydrosol in frosted glass.', isNew: true, isFeatured: true, image: 'assets/images/cat-cosmetics.svg', imgPos: 'center', icon: 'sparkles', variants: [v('100ml', '100ml Spray', 'MFC-CS01', 1850, 8, 29, 6.2, 20)] }),
    make({ id: 'mfc-cs-02', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Argan Repair Shampoo', subtitle: 'Sulfate-free botanical shampoo for smooth daily shine.', onOffer: true, image: 'assets/images/cat-cosmetics.svg', imgPos: 'left top', icon: 'sparkles', variants: [v('300ml', '300ml Pump', 'MFC-CS02', 1650, 7, 25, 5.5, 18, 1980)] }),
    make({ id: 'mfc-cs-03', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Herbal Rosemary Hair Oil', subtitle: 'Cold-pressed nourishing scalp & root elixir.', image: 'assets/images/cat-cosmetics.svg', imgPos: 'right center', icon: 'sparkles', variants: [v('100ml', '100ml Dropper', 'MFC-CS03', 1950, 8.2, 30, 6.5, 16)] }),
    make({ id: 'mfc-cs-04', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Artisan Olive & Laurel Soap', subtitle: 'Traditional cold-processed bar for gentle cleansing.', image: 'assets/images/cat-cosmetics.svg', imgPos: 'center top', icon: 'sparkles', variants: [v('120g', '120g Bar', 'MFC-CS04', 850, 3.6, 13, 2.8, 28)] }),
    make({ id: 'mfc-cs-05', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Rosehip Hand Cream', subtitle: 'Fast-absorbing velvety hand balm with Vitamin E.', isNew: true, image: 'assets/images/cat-cosmetics.svg', imgPos: 'left center', icon: 'sparkles', variants: [v('50ml', '50ml Tube', 'MFC-CS05', 1350, 5.8, 21, 4.6, 20)] }),
    make({ id: 'mfc-cs-06', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Multani & Rose Clay Mask', subtitle: 'Purifying mineral clay blended with rose petals.', image: 'assets/images/cat-cosmetics.svg', imgPos: 'right top', icon: 'sparkles', variants: [v('100g', '100g Jar', 'MFC-CS06', 1600, 6.8, 25, 5.4, 16)] }),
    make({ id: 'mfc-cs-07', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Bamboo Charcoal Toothbrush Set', subtitle: 'Soft biodegradable bristles for gentle oral care.', image: 'assets/images/cat-cosmetics.svg', imgPos: 'left bottom', icon: 'sparkles', variants: [v('set2', 'Pack of 2', 'MFC-CS07', 650, 2.8, 10, 2.2, 32)] }),
    make({ id: 'mfc-cs-08', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Sidr & Honey Body Wash', subtitle: 'Soothing botanical shower gel for sensitive skin.', onOffer: true, image: 'assets/images/cat-cosmetics.svg', imgPos: 'right bottom', icon: 'sparkles', variants: [v('250ml', '250ml Pump', 'MFC-CS08', 1750, 7.2, 27, 5.8, 19, 2100)] }),
    make({ id: 'mfc-cs-09', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Aloe & Neroli Gel Toner', subtitle: 'Cooling botanical toner balancing daily skin.', isNew: true, image: 'assets/images/cat-cosmetics.svg', imgPos: 'center bottom', icon: 'sparkles', variants: [v('120ml', '120ml Bottle', 'MFC-CS09', 1650, 7, 25, 5.5, 18)] }),
    make({ id: 'mfc-cs-10', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Miswak Herbal Toothpaste', subtitle: 'Fluoride-free mint & miswak fresh breath formula.', image: 'assets/images/cat-cosmetics.svg', imgPos: 'center', icon: 'sparkles', variants: [v('100g', '100g Tube', 'MFC-CS10', 780, 3.3, 12, 2.6, 30)] }),
    make({ id: 'mfc-cs-11', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Sandalwood Calm Body Lotion', subtitle: 'Silky botanical moisture with warm woody notes.', isNew: true, image: 'assets/images/cat-cosmetics.svg', imgPos: 'left center', icon: 'sparkles', variants: [v('200ml', '200ml Pump', 'MFC-CS11', 2150, 9, 33, 7, 16)] }),
    make({ id: 'mfc-cs-12', category: 'cosmetics', brand: 'MFC Botanicals', name: 'Combed Cotton Spa Towel', subtitle: 'Plush absorbent Turkish cotton face & hand towel.', image: 'assets/images/cat-cosmetics.svg', imgPos: 'right top', icon: 'sparkles', variants: [v('std', '50×90 cm', 'MFC-CS12', 1450, 6.2, 23, 5, 22)] })
  ];

  const perfumes = [
    make({ id: 'mfc-pf-01', slug: 'amber-oud-extrait-edition-01', category: 'perfumes', brand: 'MFC Apothecary', name: 'Amber Oud Extrait 01', subtitle: 'Resinous oud, ambergris & smoked saffron extrait.', isFeatured: true, image: 'assets/images/world-perfume.jpg', hoverImage: 'assets/images/spotlight-perfume.jpg', restrictedCountries: ['US'], perfumeMeta: { gender: 'Unisex', family: 'Oud & Amber', concentration: 'Extrait de Parfum', longevity: '10–12 hrs', season: 'Autumn / Winter', pyramid: { top: ['Saffron', 'Bergamot'], heart: ['Smoked Oud', 'Rose'], base: ['Amber', 'Musk'] }, quizTags: ['warm', 'evening', 'oud', 'rich'] }, variants: [v('2ml', '2ml Sample', 'MFC-PF01-2', 1100, 5, 18, 4, 25), v('50ml', '50ml Flacon', 'MFC-PF01-50', 18500, 72, 265, 58, 8)] }),
    make({ id: 'mfc-pf-02', slug: 'neroli-white-musk-edp', category: 'perfumes', brand: 'MFC Apothecary', name: 'Neroli & White Musk EDP', subtitle: 'Sunlit Calabrian citrus over clean skin musk.', isNew: true, isFeatured: true, image: 'assets/images/spotlight-perfume.jpg', hoverImage: 'assets/images/world-perfume.jpg', perfumeMeta: { gender: 'Unisex', family: 'Fresh & Citrus', concentration: 'Eau de Parfum', longevity: '6–8 hrs', season: 'Spring / Summer', pyramid: { top: ['Neroli', 'Bergamot'], heart: ['Orange Blossom'], base: ['White Musk', 'Cedar'] }, quizTags: ['fresh', 'daytime', 'citrus', 'clean'] }, variants: [v('2ml', '2ml Sample', 'MFC-PF02-2', 950, 4.5, 16, 3.5, 22), v('100ml', '100ml Flacon', 'MFC-PF02-100', 21500, 84, 308, 66, 16)] }),
    make({ id: 'mfc-pf-03', category: 'perfumes', brand: 'MFC Apothecary', name: 'Damask Rose Attar Oil', subtitle: 'Alcohol-free velvety rose & warm benzoin.', onOffer: true, image: 'assets/images/world-perfume.jpg', imgPos: 'center top', perfumeMeta: { gender: 'Women', family: 'Floral & Spicy', concentration: 'Oil', longevity: '8–10 hrs', season: 'All-season', pyramid: { top: ['Pink Pepper'], heart: ['Damask Rose'], base: ['Patchouli', 'Vanilla'] }, quizTags: ['floral', 'evening', 'romantic'] }, variants: [v('6ml', '6ml Roll-On', 'MFC-PF03', 3200, 13, 48, 10.5, 9, 3800)] }),
    make({ id: 'mfc-pf-04', category: 'perfumes', brand: 'MFC Apothecary', name: 'Smoked Vanilla & Tonka', subtitle: 'Roasted vanilla warmed with tonka & honey.', isNew: true, image: 'assets/images/spotlight-perfume.jpg', imgPos: 'right center', perfumeMeta: { gender: 'Unisex', family: 'Amber & Gourmand', concentration: 'Extrait', longevity: '10–14 hrs', season: 'Winter', pyramid: { top: ['Cinnamon'], heart: ['Honey'], base: ['Vanilla', 'Tonka'] }, quizTags: ['warm', 'evening', 'sweet'] }, variants: [v('50ml', '50ml Flacon', 'MFC-PF04', 19800, 76, 279, 61, 11)] }),
    make({ id: 'mfc-pf-05', category: 'perfumes', brand: 'MFC Apothecary', name: 'Vetiver & Cedarwood Noir', subtitle: 'Earthy Haitian vetiver & dry incense woods.', image: 'assets/images/world-perfume.jpg', imgPos: 'left center', perfumeMeta: { gender: 'Men', family: 'Woody & Spicy', concentration: 'EDP', longevity: '8–10 hrs', season: 'Office / Autumn', pyramid: { top: ['Cardamom'], heart: ['Vetiver'], base: ['Cedar', 'Incense'] }, quizTags: ['woody', 'daytime', 'moderate'] }, variants: [v('100ml', '100ml Flacon', 'MFC-PF05', 24000, 92, 338, 74, 8)] }),
    make({ id: 'mfc-pf-06', category: 'perfumes', brand: 'MFC Apothecary', name: 'White Musk Tahara Oil', subtitle: 'Silky alcohol-free clean musk for daily peace.', image: 'assets/images/spotlight-perfume.jpg', imgPos: 'center top', perfumeMeta: { gender: 'Unisex', family: 'Clean & Musk', concentration: 'Oil', longevity: '8–10 hrs', season: 'All-season', pyramid: { top: ['Linen'], heart: ['Cotton Blossom'], base: ['White Musk'] }, quizTags: ['fresh', 'clean', 'daytime'] }, variants: [v('6ml', '6ml Bottle', 'MFC-PF06', 2400, 10, 37, 8, 22)] }),
    make({ id: 'mfc-pf-07', category: 'perfumes', brand: 'MFC Apothecary', name: 'Green Fig & Bergamot', subtitle: 'Sunlit orchard greens with pale fig wood.', onOffer: true, image: 'assets/images/world-perfume.jpg', imgPos: 'right bottom', perfumeMeta: { gender: 'Unisex', family: 'Fresh & Green', concentration: 'EDP', longevity: '6–7 hrs', season: 'Summer', pyramid: { top: ['Bergamot'], heart: ['Green Fig'], base: ['Fig Wood'] }, quizTags: ['fresh', 'citrus', 'daytime'] }, variants: [v('50ml', '50ml Flacon', 'MFC-PF07', 14500, 56, 205, 45, 14, 16800)] }),
    make({ id: 'mfc-pf-08', category: 'perfumes', brand: 'MFC Apothecary', name: 'Discovery Set (5 × 2ml)', subtitle: 'Five signature MFC vials in a gift sleeve.', isNew: true, image: 'assets/images/gift-box.jpg', imgPos: 'center', perfumeMeta: { gender: 'Unisex', family: 'Assorted Set', concentration: 'EDP & Extrait', longevity: '6–12 hrs', season: 'All-season', pyramid: { top: ['Saffron', 'Neroli'], heart: ['Oud', 'Rose'], base: ['Amber', 'Musk'] }, quizTags: ['warm', 'fresh', 'floral'] }, variants: [v('s5', '5×2ml Box', 'MFC-PF08', 4200, 17, 62, 13.5, 18)] }),
    make({ id: 'mfc-pf-09', category: 'perfumes', brand: 'MFC Apothecary', name: 'Saffron Leather Reserve', subtitle: 'Smooth suede leather dusted with red saffron.', image: 'assets/images/spotlight-perfume.jpg', imgPos: 'right bottom', perfumeMeta: { gender: 'Men', family: 'Leather & Spice', concentration: 'Extrait', longevity: '10+ hrs', season: 'Winter', pyramid: { top: ['Saffron'], heart: ['Suede'], base: ['Agarwood'] }, quizTags: ['warm', 'oud', 'evening'] }, variants: [v('50ml', '50ml Flacon', 'MFC-PF09', 22500, 88, 322, 69, 9)] }),
    make({ id: 'mfc-pf-10', category: 'perfumes', brand: 'MFC Apothecary', name: 'Jasmine & Sandalwood Mist', subtitle: 'Luminous night jasmine over creamy sandalwood.', image: 'assets/images/world-perfume.jpg', imgPos: 'center bottom', perfumeMeta: { gender: 'Women', family: 'Floral & Woody', concentration: 'EDP', longevity: '7–9 hrs', season: 'Evening', pyramid: { top: ['Mandarin'], heart: ['Jasmine'], base: ['Sandalwood'] }, quizTags: ['floral', 'romantic', 'warm'] }, variants: [v('50ml', '50ml Flacon', 'MFC-PF10', 16800, 65, 238, 52, 13)] }),
    make({ id: 'mfc-pf-11', category: 'perfumes', brand: 'MFC Apothecary', name: 'Cardamom Amber Body Mist', subtitle: 'Warm spiced mist crafted for everyday layering.', isNew: true, image: 'assets/images/spotlight-perfume.jpg', imgPos: 'right center', perfumeMeta: { gender: 'Unisex', family: 'Amber & Spice', concentration: 'Mist', longevity: '5–6 hrs', season: 'All-season', pyramid: { top: ['Cardamom'], heart: ['Amber'], base: ['Cedar'] }, quizTags: ['warm', 'daytime'] }, variants: [v('100ml', '100ml Mist', 'MFC-PF11', 3600, 15, 55, 12, 20)] }),
    make({ id: 'mfc-pf-12', category: 'perfumes', brand: 'MFC Apothecary', name: 'Royal Oud Travel Atomizer', subtitle: 'Refillable brushed gold pocket spray flacon.', image: 'assets/images/world-perfume.jpg', imgPos: 'right top', perfumeMeta: { gender: 'Unisex', family: 'Oud & Woods', concentration: 'Extrait', longevity: '9–11 hrs', season: 'All-season', pyramid: { top: ['Saffron'], heart: ['Oud'], base: ['Musk'] }, quizTags: ['oud', 'evening', 'warm'] }, variants: [v('15ml', '15ml Travel', 'MFC-PF12', 5400, 22, 80, 17.5, 16)] })
  ];

  const foodItems = [
    make({ id: 'mfc-fd-01', slug: 'wildflower-sidr-raw-honey', category: 'food-items', brand: 'MFC Pantry', name: 'Raw Sidr Wildflower Honey', subtitle: 'Unheated monofloral harvest with caramel depth.', isFeatured: true, image: 'assets/images/food-honey.jpg', hoverImage: 'assets/images/world-food.jpg', foodMeta: { ingredients: '100% raw Sidr blossom honey.', nutrition: [['Energy', '304 kcal'], ['Carbs', '82 g']], allergens: 'Not for infants under 12m.', netWeight: '250g', shelfLife: '24m', storage: 'Cool & dry', origin: 'Northern Highlands' }, variants: [v('250g', '250g Glass Jar', 'MFC-FD01', 3400, 14, 52, 11, 14)] }),
    make({ id: 'mfc-fd-02', slug: 'select-crimson-saffron-threads', category: 'food-items', brand: 'MFC Pantry', name: 'Crimson Saffron Threads', subtitle: 'Hand-separated red stigmas for kahwa & rice.', isNew: true, image: 'assets/images/food-saffron.jpg', hoverImage: 'assets/images/spotlight-food.jpg', foodMeta: { ingredients: '100% dried saffron stigmas.', nutrition: [['Energy', '310 kcal']], allergens: 'Packed near tree nuts.', netWeight: '2g', shelfLife: '24m', storage: 'Dark & airtight', origin: 'Mountain Valley' }, variants: [v('2g', '2g Vial', 'MFC-FD02', 2800, 12, 44, 9.5, 12)] }),
    make({ id: 'mfc-fd-03', slug: 'saffron-cardamom-kahwa-tea', category: 'food-items', brand: 'MFC Pantry', name: 'Saffron Cardamom Kahwa', subtitle: 'Whole-leaf green tea with crushed cardamom.', onOffer: true, isFeatured: true, image: 'assets/images/food-tea.jpg', hoverImage: 'assets/images/spotlight-food.jpg', foodMeta: { ingredients: 'Green tea, cardamom, saffron.', nutrition: [['Energy', '2 kcal']], allergens: 'None.', netWeight: '100g', shelfLife: '18m', storage: 'Sealed tin', origin: 'Small-batch' }, variants: [v('100g', '100g Matte Tin', 'MFC-FD03', 2200, 9.5, 35, 7.5, 20, 2600)] }),
    make({ id: 'mfc-fd-04', category: 'food-items', brand: 'MFC Pantry', name: 'Extra-Virgin Olive Oil', subtitle: 'First cold-pressed peppery oil in stoneware.', isNew: true, image: 'assets/images/food-olive-oil.jpg', hoverImage: 'assets/images/world-food.jpg', foodMeta: { ingredients: '100% extra-virgin olive oil.', nutrition: [['Energy', '884 kcal']], allergens: 'None.', netWeight: '500ml', shelfLife: '18m', storage: 'Cool & dark', origin: 'Mediterranean' }, variants: [v('500ml', '500ml Ceramic', 'MFC-FD04', 4600, 19, 68, 15, 15)] }),
    make({ id: 'mfc-fd-05', slug: 'royal-medjool-dates-pistachio-box', category: 'food-items', brand: 'MFC Pantry', name: 'Royal Medjool Dates Box', subtitle: 'Amber dates paired with roasted pistachios.', image: 'assets/images/food-dates.jpg', hoverImage: 'assets/images/spotlight-food.jpg', restrictedCountries: ['US'], foodMeta: { ingredients: 'Medjool dates, pistachios, almonds.', nutrition: [['Energy', '340 kcal']], allergens: 'Tree nuts.', netWeight: '450g', shelfLife: '9m', storage: 'Below 20°C', origin: 'Oasis Harvest' }, variants: [v('450g', '450g Walnut Box', 'MFC-FD05', 4850, 20, 72, 16, 4)] }),
    make({ id: 'mfc-fd-06', category: 'food-items', brand: 'MFC Pantry', name: 'Cardamom Arabic Coffee', subtitle: 'Aromatic Arabica ground with green cardamom.', isNew: true, image: 'assets/images/food-coffee.jpg', hoverImage: 'assets/images/world-food.jpg', foodMeta: { ingredients: 'Arabica coffee, cardamom.', nutrition: [['Energy', '2 kcal']], allergens: 'None.', netWeight: '250g', shelfLife: '12m', storage: 'Airtight', origin: 'Arabica Roast' }, variants: [v('250g', '250g Canister', 'MFC-FD06', 3100, 13, 48, 10.5, 22)] }),
    make({ id: 'mfc-fd-07', category: 'food-items', brand: 'MFC Pantry', name: 'Roasted Pistachio Honey Tin', subtitle: 'Crisp whole pistachios glazed with raw honey.', image: 'assets/images/spotlight-food.jpg', foodMeta: { ingredients: 'Pistachios, wildflower honey.', nutrition: [['Energy', '560 kcal']], allergens: 'Tree nuts.', netWeight: '300g', shelfLife: '10m', storage: 'Cool & dry', origin: 'Small-batch' }, variants: [v('300g', '300g Gift Tin', 'MFC-FD07', 2950, 12.5, 46, 10, 16)] }),
    make({ id: 'mfc-fd-08', category: 'food-items', brand: 'MFC Curations', name: 'Sovereign Pantry Hamper', subtitle: 'Keepsake box with Sidr honey & saffron kahwa.', onOffer: true, image: 'assets/images/gift-box.jpg', foodMeta: { ingredients: 'Honey, kahwa, ribboned box.', nutrition: [['Bundle', 'See labels']], allergens: 'Honey warning.', netWeight: '350g net', shelfLife: '18m', storage: 'Cool & dry', origin: 'In-house' }, variants: [v('c', 'Classic Box', 'MFC-FD08', 7800, 32, 118, 26, 10, 8800)] }),
    make({ id: 'mfc-fd-09', category: 'food-items', brand: 'MFC Pantry', name: 'Wild Blossom Reserve Jar', subtitle: 'Golden summer flora honey in hexagonal jar.', image: 'assets/images/world-food.jpg', foodMeta: { ingredients: '100% pure blossom honey.', nutrition: [['Energy', '304 kcal']], allergens: 'Not for infants.', netWeight: '350g', shelfLife: '24m', storage: 'Cool & dry', origin: 'Highlands' }, variants: [v('350g', '350g Jar', 'MFC-FD09', 3850, 15.5, 57, 12, 14)] }),
    make({ id: 'mfc-fd-10', category: 'food-items', brand: 'MFC Pantry', name: 'Green Cardamom Whole Pods', subtitle: 'Plump aromatic pods sealed fresh for tea.', image: 'assets/images/food-tea.jpg', imgPos: 'right bottom', foodMeta: { ingredients: '100% whole green cardamom.', nutrition: [['Energy', '311 kcal']], allergens: 'None.', netWeight: '100g', shelfLife: '18m', storage: 'Airtight', origin: 'Single harvest' }, variants: [v('100g', '100g Pouch', 'MFC-FD10', 2100, 8.8, 32, 7, 20)] }),
    make({ id: 'mfc-fd-11', category: 'food-items', brand: 'MFC Pantry', name: 'Ajwa Dates Keepsake Tin', subtitle: 'Soft dark Madinah-style dates in matte gold tin.', isNew: true, image: 'assets/images/food-dates.jpg', imgPos: 'center top', foodMeta: { ingredients: '100% Ajwa dates.', nutrition: [['Energy', '280 kcal']], allergens: 'None.', netWeight: '400g', shelfLife: '12m', storage: 'Cool & dry', origin: 'Selected harvest' }, variants: [v('400g', '400g Tin', 'MFC-FD11', 3600, 15, 55, 12, 15)] }),
    make({ id: 'mfc-fd-12', category: 'food-items', brand: 'MFC Pantry', name: 'Spiced Black Karak Blend', subtitle: 'Assam tea layered with cinnamon, clove & cardamom.', image: 'assets/images/food-coffee.jpg', imgPos: 'center bottom', foodMeta: { ingredients: 'Black tea, cardamom, cinnamon.', nutrition: [['Energy', '2 kcal']], allergens: 'None.', netWeight: '200g', shelfLife: '18m', storage: 'Sealed tin', origin: 'Small-batch' }, variants: [v('200g', '200g Tin', 'MFC-FD12', 1850, 7.8, 28, 6.2, 22)] })
  ];

  const dresses = [
    make({ id: 'mfc-dr-01', category: 'dresses', brand: 'MFC Couture', name: 'Emerald Pleated Abaya Dress', subtitle: 'Floor-length nida silhouette with gold cuffs.', isNew: true, isFeatured: true, image: 'assets/images/cat-dresses.svg', imgPos: 'center', icon: 'shirt', variants: [v('m', 'Medium 54 in', 'MFC-DR01', 8900, 36, 132, 28, 8)] }),
    make({ id: 'mfc-dr-02', category: 'dresses', brand: 'MFC Couture', name: 'Ivory Embroidered Kurta', subtitle: 'Cotton-silk 2-piece with emerald resham.', onOffer: true, image: 'assets/images/cat-dresses.svg', imgPos: 'left top', icon: 'shirt', variants: [v('m', 'Medium 2-Pc', 'MFC-DR02', 6800, 27, 99, 22, 9, 7800)] }),
    make({ id: 'mfc-dr-03', category: 'dresses', brand: 'MFC Couture', name: 'Champagne Open Abaya', subtitle: 'Matte crepe abaya with belt & inner slip.', image: 'assets/images/cat-dresses.svg', imgPos: 'right center', icon: 'shirt', variants: [v('54', 'Length 54 in', 'MFC-DR03', 9400, 38, 139, 30, 11)] }),
    make({ id: 'mfc-dr-04', category: 'dresses', brand: 'MFC Modesty', name: 'Sage Block-Print Lawn Suit', subtitle: 'Airy summer cotton lawn kurta & dupatta.', isNew: true, image: 'assets/images/cat-dresses.svg', imgPos: 'center top', icon: 'shirt', variants: [v('m', 'Medium 2-Pc', 'MFC-DR04', 5400, 22, 80, 17.5, 16)] }),
    make({ id: 'mfc-dr-05', category: 'dresses', brand: 'MFC Couture', name: 'Terracotta Linen Co-ord', subtitle: 'Relaxed tunic with shell buttons & trousers.', image: 'assets/images/cat-dresses.svg', imgPos: 'left center', icon: 'shirt', variants: [v('m', 'Medium Set', 'MFC-DR05', 5950, 24, 88, 19, 16)] }),
    make({ id: 'mfc-dr-06', category: 'dresses', brand: 'MFC Couture', name: 'Midnight Raw Silk 3-Piece', subtitle: 'Festive raw silk with fine gold gota border.', image: 'assets/images/cat-dresses.svg', imgPos: 'right top', icon: 'shirt', variants: [v('m', 'Medium 3-Pc', 'MFC-DR06', 12500, 50, 184, 39, 9)] }),
    make({ id: 'mfc-dr-07', category: 'dresses', brand: 'MFC Modesty', name: 'Pearl-Button Everyday Tunic', subtitle: 'Longline modest crepe tunic for daily wear.', image: 'assets/images/cat-dresses.svg', imgPos: 'left bottom', icon: 'shirt', variants: [v('std', 'S–L Relaxed', 'MFC-DR07', 4200, 17, 62, 13.5, 14)] }),
    make({ id: 'mfc-dr-08', category: 'dresses', brand: 'MFC Couture', name: 'Scalloped Organza Dupatta', subtitle: 'Sheer champagne silk with pearl borders.', onOffer: true, image: 'assets/images/cat-dresses.svg', imgPos: 'right bottom', icon: 'shirt', variants: [v('std', '2.5 Yards', 'MFC-DR08', 4200, 17, 62, 13.5, 12, 4800)] }),
    make({ id: 'mfc-dr-09', category: 'dresses', brand: 'MFC Couture', name: 'Nude Silk Slip Inner Dress', subtitle: 'Breathable under-abaya sleeveless slip.', isNew: true, image: 'assets/images/cat-dresses.svg', imgPos: 'center bottom', icon: 'shirt', variants: [v('m', 'Length 52 in', 'MFC-DR09', 3600, 15, 55, 12, 18)] }),
    make({ id: 'mfc-dr-10', category: 'dresses', brand: 'MFC Couture', name: 'Festive Embroidered Kaftan', subtitle: 'Fluid wide-sleeve Eid kaftan with gold trim.', image: 'assets/images/cat-dresses.svg', imgPos: 'center', icon: 'shirt', variants: [v('std', 'Free Size', 'MFC-DR10', 8400, 34, 125, 27, 10)] }),
    make({ id: 'mfc-dr-11', category: 'dresses', brand: 'MFC Modesty', name: 'Olive Pintuck Maxi Dress', subtitle: 'Breathable cotton-viscose dress with side pockets.', isNew: true, image: 'assets/images/cat-dresses.svg', imgPos: 'left top', icon: 'shirt', variants: [v('m', 'Medium 54 in', 'MFC-DR11', 6400, 26, 95, 21, 14)] }),
    make({ id: 'mfc-dr-12', category: 'dresses', brand: 'MFC Couture', name: 'Ivory Zari Prayer Chaddar', subtitle: 'Generous lace-edged namaz drape in soft cotton.', image: 'assets/images/cat-dresses.svg', imgPos: 'right center', icon: 'shirt', variants: [v('std', 'Full Length', 'MFC-DR12', 3950, 16.5, 60, 13, 18)] })
  ];

  const tabarrukat = [
    make({ id: 'mfc-tb-01', category: 'tabarrukat', brand: 'MFC Heritage', name: '100-Bead Carved Tasbih', subtitle: 'Smooth wood beads in emerald velvet box.', isFeatured: true, image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'center', icon: 'crescent', variants: [v('100', '100-Bead Box', 'MFC-TB01', 3100, 13, 48, 10.5, 20)] }),
    make({ id: 'mfc-tb-02', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Padded Velvet Prayer Mat', subtitle: 'Quilted emerald janamaz with gold trim.', isNew: true, image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'left top', icon: 'crescent', variants: [v('std', '115×70 cm', 'MFC-TB02', 4200, 17, 62, 14, 15)] }),
    make({ id: 'mfc-tb-03', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Turbat Pocket Velvet Pouch', subtitle: 'Embroidered protective holder with snap.', image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'right center', icon: 'crescent', variants: [v('std', 'Standard', 'MFC-TB03', 1100, 4.8, 17, 3.8, 25)] }),
    make({ id: 'mfc-tb-04', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Brass Zari Tasbih Counter', subtitle: 'Quiet tactile ring counter in gold tone.', image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'center top', icon: 'crescent', variants: [v('g', 'Gold Finish', 'MFC-TB04', 850, 3.8, 14, 3, 30)] }),
    make({ id: 'mfc-tb-05', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Velvet Prayer 3-Pc Gift Set', subtitle: 'Janamaz, 33-bead tasbih & pocket dua.', onOffer: true, image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'left center', icon: 'crescent', variants: [v('s3', '3-Piece Box', 'MFC-TB05', 5900, 24, 88, 19, 9, 6800)] }),
    make({ id: 'mfc-tb-06', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Embroidered Quran Cover', subtitle: 'Deep emerald velvet protective slipcover.', isNew: true, image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'right top', icon: 'crescent', variants: [v('md', '7×10 in', 'MFC-TB06', 2200, 9.2, 34, 7.2, 16)] }),
    make({ id: 'mfc-tb-07', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Olive-Wood 33-Bead Misbaha', subtitle: 'Polished 8mm wooden beads on silk cord.', image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'left bottom', icon: 'crescent', variants: [v('33', '33 Beads', 'MFC-TB07', 1450, 6.2, 23, 5, 22)] }),
    make({ id: 'mfc-tb-08', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Mini Travel Janamaz Pouch', subtitle: 'Foldable lightweight mat in zip case.', image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'right bottom', icon: 'crescent', variants: [v('tr', 'Compact Fold', 'MFC-TB08', 1650, 7, 25, 5.5, 24)] }),
    make({ id: 'mfc-tb-09', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Carved Wooden Rehal Stand', subtitle: 'Foldable book stand for comfortable reading.', image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'center bottom', icon: 'crescent', variants: [v('md', 'Medium Walnut', 'MFC-TB09', 2600, 11, 40, 8.5, 14)] }),
    make({ id: 'mfc-tb-10', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Gold Silk Tasbih Pouch', subtitle: 'Small drawstring keepsake bag for prayer beads.', image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'center', icon: 'crescent', variants: [v('std', '4×5 in Pouch', 'MFC-TB10', 650, 3, 11, 2.3, 35)] }),
    make({ id: 'mfc-tb-11', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Brass Rosewater Sprinkler', subtitle: 'Traditional hammered gulab pash for majlis guests.', isNew: true, image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'left center', icon: 'crescent', variants: [v('md', '8 in Brass', 'MFC-TB11', 3450, 14, 52, 11, 12)] }),
    make({ id: 'mfc-tb-12', category: 'tabarrukat', brand: 'MFC Heritage', name: 'Pearl-Beaded 99 Tasbih', subtitle: 'Smooth glossy white beads with gold tassel.', image: 'assets/images/cat-tabarrukat.jpg', imgPos: 'right top', icon: 'crescent', variants: [v('99', '99-Bead Box', 'MFC-TB12', 1950, 8.2, 30, 6.5, 20)] })
  ];

  const bags = [
    make({ id: 'mfc-bg-01', category: 'bags', brand: 'MFC Essentials', name: 'Emerald Everyday Tote', subtitle: 'Structured vegan leather carryall for 14" laptop.', isNew: true, isFeatured: true, image: 'assets/images/cat-bags.svg', imgPos: 'center', icon: 'handbag', variants: [v('em', 'Deep Emerald', 'MFC-BG01', 5400, 22, 80, 17.5, 13)] }),
    make({ id: 'mfc-bg-02', category: 'bags', brand: 'MFC Essentials', name: 'Gold-Clasp Crossbody Bag', subtitle: 'Compact structured bag for light travel.', onOffer: true, image: 'assets/images/cat-bags.svg', imgPos: 'left top', icon: 'handbag', variants: [v('std', 'Ivory / Gold', 'MFC-BG02', 3900, 16, 59, 12.5, 10, 4500)] }),
    make({ id: 'mfc-bg-03', category: 'bags', brand: 'MFC Essentials', name: 'Velvet Envelope Clutch', subtitle: 'Evening clutch with detachable gold chain.', image: 'assets/images/cat-bags.svg', imgPos: 'right center', icon: 'handbag', variants: [v('ev', 'Emerald Velvet', 'MFC-BG03', 3400, 14, 52, 11, 14)] }),
    make({ id: 'mfc-bg-04', category: 'bags', brand: 'MFC Essentials', name: 'Heavy Canvas Book Tote', subtitle: 'Washable 14oz tote for books & prayer mat.', isNew: true, image: 'assets/images/cat-bags.svg', imgPos: 'center top', icon: 'handbag', variants: [v('cv', '14oz Canvas', 'MFC-BG04', 1950, 8.2, 30, 6.5, 25)] }),
    make({ id: 'mfc-bg-05', category: 'bags', brand: 'MFC Essentials', name: 'Gold-Tassel Potli Pouch', subtitle: 'Festive satin evening drawstring pouch.', image: 'assets/images/cat-bags.svg', imgPos: 'left center', icon: 'handbag', variants: [v('ge', 'Gold / Emerald', 'MFC-BG05', 2650, 11, 41, 8.8, 16)] }),
    make({ id: 'mfc-bg-06', category: 'bags', brand: 'MFC Essentials', name: 'Matte Cardholder Wallet', subtitle: 'Slim zip wallet with 6 card slots.', image: 'assets/images/cat-bags.svg', imgPos: 'right top', icon: 'handbag', variants: [v('cm', 'Charcoal', 'MFC-BG06', 1800, 7.5, 27, 6, 22)] }),
    make({ id: 'mfc-bg-07', category: 'bags', brand: 'MFC Essentials', name: 'Cosmetic Travel Organizer', subtitle: 'Padded twin pouch for mists & tints.', image: 'assets/images/cat-bags.svg', imgPos: 'left bottom', icon: 'handbag', variants: [v('il', 'Ivory Linen', 'MFC-BG07', 2250, 9.5, 35, 7.5, 18)] }),
    make({ id: 'mfc-bg-08', category: 'bags', brand: 'MFC Essentials', name: 'Mini Top-Handle Satchel', subtitle: 'Timeless silhouette with crossbody strap.', image: 'assets/images/cat-bags.svg', imgPos: 'right bottom', icon: 'handbag', variants: [v('fs', 'Forest Slate', 'MFC-BG08', 4850, 20, 72, 16, 11)] }),
    make({ id: 'mfc-bg-09', category: 'bags', brand: 'MFC Essentials', name: 'Pebbled Shoulder Hobo Bag', subtitle: 'Soft roomy daily bag with interior zip.', isNew: true, image: 'assets/images/cat-bags.svg', imgPos: 'center bottom', icon: 'handbag', variants: [v('std', 'Warm Taupe', 'MFC-BG09', 4600, 19, 68, 15, 12)] }),
    make({ id: 'mfc-bg-10', category: 'bags', brand: 'MFC Essentials', name: 'Weekend Overnight Duffel', subtitle: 'Tailored carry-on sized travel duffel bag.', image: 'assets/images/cat-bags.svg', imgPos: 'center', icon: 'handbag', variants: [v('lg', 'Carry-On Size', 'MFC-BG10', 6900, 28, 102, 22, 8)] }),
    make({ id: 'mfc-bg-11', category: 'bags', brand: 'MFC Essentials', name: 'Quilted Emerald Chain Bag', subtitle: 'Soft diamond-stitched shoulder bag with clasp.', isNew: true, image: 'assets/images/cat-bags.svg', imgPos: 'left center', icon: 'handbag', variants: [v('std', 'Medium', 'MFC-BG11', 4250, 17.5, 64, 14, 15)] }),
    make({ id: 'mfc-bg-12', category: 'bags', brand: 'MFC Essentials', name: 'Zippered Quran Carry Case', subtitle: 'Padded linen handle case protecting your mushaf.', image: 'assets/images/cat-bags.svg', imgPos: 'right bottom', icon: 'handbag', variants: [v('md', '8×11 in Case', 'MFC-BG12', 2450, 10, 37, 8, 19)] })
  ];

  const banners = [
    make({ id: 'mfc-bn-01', category: 'banners', brand: 'MFC Decor', name: 'Velvet Wall Banner', subtitle: 'Emerald velvet banner with gold trim & tassels.', isNew: true, isFeatured: true, image: 'assets/images/cat-banners.svg', imgPos: 'center', icon: 'flag', variants: [v('md', '2×3 ft', 'MFC-BN01', 3600, 15, 55, 12, 10)] }),
    make({ id: 'mfc-bn-02', category: 'banners', brand: 'MFC Decor', name: 'Custom Majlis Satin Banner', subtitle: 'Printed matte satin banner with custom text.', image: 'assets/images/cat-banners.svg', imgPos: 'left top', icon: 'flag', variants: [v('4x2', '4×2 ft', 'MFC-BN02', 2800, 12, 44, 9.5, 18)] }),
    make({ id: 'mfc-bn-03', category: 'banners', brand: 'MFC Decor', name: 'Eid Mubarak Linen Garland', subtitle: 'Ivory & gold pennant bunting on twine.', onOffer: true, image: 'assets/images/cat-banners.svg', imgPos: 'right center', icon: 'flag', variants: [v('10ft', '10 ft Garland', 'MFC-BN03', 1450, 6.2, 23, 5, 22, 1750)] }),
    make({ id: 'mfc-bn-04', category: 'banners', brand: 'MFC Decor', name: 'Ramadan Entrance Drape', subtitle: 'Deep teal welcome banner with gold crescent.', image: 'assets/images/cat-banners.svg', imgPos: 'center top', icon: 'flag', variants: [v('2x5', '2×5 ft Door', 'MFC-BN04', 2600, 11, 40, 8.5, 14)] }),
    make({ id: 'mfc-bn-05', category: 'banners', brand: 'MFC Decor', name: 'Black & Gold Event Flag', subtitle: 'Heavy cloth banner with gold script border.', image: 'assets/images/cat-banners.svg', imgPos: 'left center', icon: 'flag', variants: [v('3x5', '3×5 ft Flag', 'MFC-BN05', 4200, 17, 62, 13.5, 10)] }),
    make({ id: 'mfc-bn-06', category: 'banners', brand: 'MFC Decor', name: 'Calligraphic Table Runner', subtitle: 'Long centerpiece cloth with gold corner motifs.', isNew: true, image: 'assets/images/cat-banners.svg', imgPos: 'right top', icon: 'flag', variants: [v('80in', '14×80 in', 'MFC-BN06', 2950, 12.5, 46, 10, 12)] }),
    make({ id: 'mfc-bn-07', category: 'banners', brand: 'MFC Decor', name: 'Home Blessing Scroll', subtitle: 'Wooden-rod cotton scroll for entryways.', image: 'assets/images/cat-banners.svg', imgPos: 'left bottom', icon: 'flag', variants: [v('sc', '16×32 in', 'MFC-BN07', 2100, 9, 32, 7, 16)] }),
    make({ id: 'mfc-bn-08', category: 'banners', brand: 'MFC Decor', name: 'Matte Event Backdrop Panel', subtitle: 'Photo-friendly satin panel for family events.', image: 'assets/images/cat-banners.svg', imgPos: 'right bottom', icon: 'flag', variants: [v('6x8', '6×8 ft Panel', 'MFC-BN08', 7900, 32, 118, 25.5, 6)] }),
    make({ id: 'mfc-bn-09', category: 'banners', brand: 'MFC Decor', name: 'Gold Tassel Door Ribbon', subtitle: 'Vertical accent hanging banner for doors.', image: 'assets/images/cat-banners.svg', imgPos: 'center bottom', icon: 'flag', variants: [v('std', '12×48 in', 'MFC-BN09', 1750, 7.2, 27, 5.8, 20)] }),
    make({ id: 'mfc-bn-10', category: 'banners', brand: 'MFC Decor', name: 'Nikah Keepsake Cloth Sign', subtitle: 'Minimalist ivory linen fabric banner.', isNew: true, image: 'assets/images/cat-banners.svg', imgPos: 'center', icon: 'flag', variants: [v('md', '2×4 ft Linen', 'MFC-BN10', 3400, 14, 52, 11, 10)] }),
    make({ id: 'mfc-bn-11', category: 'banners', brand: 'MFC Decor', name: 'Brass-Tip Wall Pennant', subtitle: 'Crisp emerald cotton pennant hanging on dowel.', isNew: true, image: 'assets/images/cat-banners.svg', imgPos: 'left top', icon: 'flag', variants: [v('sm', '14×22 in', 'MFC-BN11', 1650, 7, 25, 5.5, 18)] }),
    make({ id: 'mfc-bn-12', category: 'banners', brand: 'MFC Decor', name: 'Gold Foil Welcome Backdrop', subtitle: 'Lightweight event banner with corner grommets.', image: 'assets/images/cat-banners.svg', imgPos: 'right center', icon: 'flag', variants: [v('5x3', '5×3 ft Banner', 'MFC-BN12', 3150, 13, 48, 10.5, 12)] })
  ];

  /* Compact deterministic expander: fills every category to exactly 50 items locally (0 KB egress) */
  const POS_POOL = ['center', 'left top', 'right center', 'center top', 'left center', 'right top', 'center bottom', 'left bottom', 'right bottom'];
  const VARIANT_META = {
    hijab:      { prefix: 'hj', tints: ['Emerald', 'Ivory', 'Sage', 'Champagne', 'Charcoal', 'Dusty Rose', 'Olive', 'Sand', 'Teal', 'Espresso'], styles: ['Iranian Chador', 'Floral Namaz Chadar', 'Maghnaeh Drape', 'Chiffon Hijab', 'Jersey Wrap', 'Matte Silk Scarf', 'Modal Stole', 'Crepe Hijab'] },
    books:      { prefix: 'bk', tints: ['Classic', 'Pocket', 'Hardcover', 'Illustrated', 'Study', 'Gift', 'Annotated', 'Family', 'Bilingual', 'Archival'], styles: ['Islamic Reflections', 'Dua & Munajat', 'Ethics Companion', 'Heritage Reader', 'Patience & Gratitude', 'Youth Stories', 'Quran Journal', 'Sermon Anthology'] },
    cosmetics:  { prefix: 'cs', tints: ['Botanical', 'Organic', 'Herbal', 'Pure', 'Calming', 'Revitalizing', 'Gentle', 'Soothing', 'Natural', 'Artisan'], styles: ['Shampoo', 'Castile Soap Bar', 'Hair Elixir Oil', 'Body Wash', 'Hand Cream', 'Spa Towel', 'Herbal Toothpaste', 'Clay Cleansing Bar'] },
    perfumes:   { prefix: 'pf', tints: ['Royal', 'Velvet', 'Noir', 'Smoked', 'Golden', 'Wild', 'Pure', 'Amber', 'Midnight', 'Reserve'], styles: ['Oud Extrait', 'Attar Oil', 'Eau de Parfum', 'Musk Tahara', 'Saffron Blend', 'Rosewood Mist', 'Cedar Essence', 'Discovery Vial'] },
    'food-items': { prefix: 'fd', tints: ['Iranian', 'Artisan', 'Highland', 'Royal', 'Premium', 'Roasted', 'Golden', 'Classic', 'Select', 'Heritage'], styles: ['Pistachio Chocolate', 'Honey Jar', 'Saffron Tin', 'Stuffed Dates', 'Cream Toffee', 'Butter Biscuits', 'Rose Nougat', 'Cardamom Kahwa'] },
    dresses:    { prefix: 'dr', tints: ['Emerald', 'Ivory', 'Sage', 'Bronze', 'Charcoal', 'Taupe', 'Sand', 'Plum', 'Olive', 'Pearl'], styles: ['Nida Abaya', 'Pleated Maxi', 'Embroidered Kurta', 'Linen Co-ord', 'Festive Kaftan', 'Open Abaya', 'Crepe Tunic', 'Prayer Chaddar'] },
    tabarrukat: { prefix: 'tb', tints: ['Karbala', 'Heritage', 'Emerald', 'Silver', 'Gold-Trim', 'Hand-Carved', 'Velvet', 'Sacred', 'Checkered', 'Classic'], styles: ['Clay Sajdagah', 'Stone Tasbeeh', 'Baseej Chafiyeh', 'Prayer Mat', 'Quran Cover', 'Rehal Stand', 'Zari Ring Counter', 'Majlis Gift Box'] },
    bags:       { prefix: 'bg', tints: ['Emerald', 'Black Quilted', 'Tan Leather', 'Ivory', 'Forest Slate', 'Warm Taupe', 'Charcoal', 'Espresso', 'Olive', 'Champagne'], styles: ['Everyday Tote', 'Crossbody Bag', 'Top-Handle Satchel', 'Envelope Clutch', 'Shoulder Hobo', 'Book Tote', 'Travel Organizer', 'Zipper Case'] },
    banners:    { prefix: 'bn', tints: ['Emerald Velvet', 'Black Velvet', 'Gold-Script', 'Silver-Trim', 'Ivory Linen', 'Royal Teal', 'Majlis', 'Eid', 'Custom', 'Ceremonial'], styles: ['Wall Banner', 'Hanging Alam Cloth', 'Door Drape', 'Calligraphy Panel', 'Table Runner', 'Event Flag', 'Blessing Scroll', 'Fringe Backdrop'] }
  };

  function expandTo50(baseList, catId) {
    const out = baseList.slice(0, 50);
    const meta = VARIANT_META[catId] || { prefix: catId.slice(0, 2), tints: ['Signature'], styles: ['Collection Item'] };
    const total = 50;
    for (let idx = out.length; idx < total; idx += 1) {
      const tpl = baseList[idx % baseList.length];
      const num = String(idx + 1).padStart(2, '0');
      const tint = meta.tints[(idx * 3 + Math.floor(idx / 4)) % meta.tints.length];
      const style = meta.styles[(idx * 2 + Math.floor(idx / 3)) % meta.styles.length];
      const baseV = tpl.variants[0];
      const rawPKR = Number(baseV.prices?.PKR || 1500);
      const mult = 0.85 + ((idx % 7) * 0.08);
      const pkr = Math.max(450, Math.round((rawPKR * mult) / 50) * 50);
      const disc = DISC_STEPS[idx % DISC_STEPS.length];
      const comparePKR = Math.max(pkr + 50, Math.round((pkr / (1 - disc)) / 50) * 50);
      const usd = Number((pkr * 0.0036).toFixed(2));
      const aed = Number((pkr * 0.0132).toFixed(2));
      const gbp = Number((pkr * 0.0028).toFixed(2));
      out.push(make({
        id: `mfc-${meta.prefix}-${num}`,
        category: catId,
        brand: tpl.brand,
        name: `${tint} ${style} ${num}`,
        subtitle: tpl.subtitle,
        isNew: idx % 5 === 0,
        isFeatured: false,
        onOffer: true,
        image: tpl.image,
        imgPos: POS_POOL[idx % POS_POOL.length],
        icon: tpl.placeholderIcon,
        tint: tpl.placeholderTint,
        perfumeMeta: tpl.perfumeMeta,
        foodMeta: tpl.foodMeta,
        variants: [v('std', baseV.label, `MFC-${meta.prefix.toUpperCase()}${num}`, pkr, usd, aed, gbp, 8 + (idx % 18), comparePKR)]
      }));
    }
    return out;
  }

  window.DSProducts = [
    ...expandTo50(hijab, 'hijab'),
    ...expandTo50(books, 'books'),
    ...expandTo50(cosmetics, 'cosmetics'),
    ...expandTo50(perfumes, 'perfumes'),
    ...expandTo50(foodItems, 'food-items'),
    ...expandTo50(dresses, 'dresses'),
    ...expandTo50(tabarrukat, 'tabarrukat'),
    ...expandTo50(bags, 'bags'),
    ...expandTo50(banners, 'banners')
  ];
})();

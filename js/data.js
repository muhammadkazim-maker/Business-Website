/* ==========================================================================
   Meher Atelier — Store Configuration, Catalog, Pillars & Testimonials
   100% realistic boutique copy, PKR pricing, Lahore Pakistan
   Update `CONFIG` below to customize business name, WhatsApp & contact details
   ========================================================================== */

window.MeherData = {
  config: {
    brandName: 'Meher Atelier',
    tagline: 'Hand-Finished Pakistani Pret & Heirloom Dupattas',
    founderName: 'Amna Siddiqui',
    currencyPrefix: 'Rs.',
    freeShippingThreshold: 10000,
    shippingFee: 300,
    whatsappNumber: '923004182950', // Update with actual WhatsApp number (international format, no +)
    phoneDisplay: '+92 300 418 2950',
    email: 'orders@meheratelier.pk',
    city: 'Gulberg III, Lahore, Pakistan',
    hours: 'Mon – Sat · 10:00 AM – 8:00 PM PKT',
    social: {
      instagram: 'https://instagram.com/',
      facebook: 'https://facebook.com/'
    }
  },

  categories: [
    { id: 'all', label: 'All Pieces' },
    { id: 'bestsellers', label: 'Bestsellers' },
    { id: 'new', label: 'New Arrivals' },
    { id: 'specials', label: 'Festive & Specials' },
    { id: 'gifts', label: 'Gift Sets' }
  ],

  products: [
    {
      id: 'zoya-ivory-kurta',
      name: 'Zoya Ivory Embroidered Kurta',
      category: 'Everyday Pret',
      tags: ['bestsellers'],
      badge: 'Bestseller',
      badgeTone: 'accent',
      price: 6850,
      compareAt: 7800,
      sku: 'MA-101',
      image: 'assets/images/prod-zoya-kurta.jpg',
      shortDesc: 'Breathable cotton-silk kurta finished with delicate emerald resham neckline embroidery.',
      description: 'Tailored in our Lahore studio from luminous ivory cotton-silk that drapes effortlessly through warm afternoons. Each neckline motif is hand-finished with fine deep emerald threadwork, French seams inside, and soft cotton lining for all-day comfort.',
      fabric: 'Pure Cotton-Silk (2-Piece with Matching Dupatta)',
      care: 'Dry clean recommended or gentle cold hand wash inside out.',
      delivery: 'Dispatches within 2–3 business days across Pakistan',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      rating: 4.9,
      reviews: 48,
      featured: true
    },
    {
      id: 'noor-emerald-silk',
      name: 'Noor Deep Emerald Silk Set',
      category: 'Festive Pret',
      tags: ['bestsellers', 'specials'],
      badge: 'Bestseller',
      badgeTone: 'accent',
      price: 12500,
      compareAt: null,
      sku: 'MA-104',
      image: 'assets/images/prod-noor-emerald.jpg',
      shortDesc: 'Rich raw silk three-piece ensemble accented with antique gold gota trim and sheer organza.',
      description: 'Designed for intimate family dinners and Eid mornings alike. Cut in a flattering relaxed silhouette from pure deep emerald raw silk, edged delicately with antique gold gota lace and paired with a feather-light matching organza dupatta.',
      fabric: '80g Pure Raw Silk with Organza Dupatta (3-Piece)',
      care: 'Dry clean only. Steam press from the reverse side.',
      delivery: 'Dispatches within 3–4 business days (Free shipping)',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      rating: 5.0,
      reviews: 62,
      featured: true
    },
    {
      id: 'saira-handblock-lawn',
      name: 'Saira Hand-Block Lawn Suit',
      category: 'Everyday Pret',
      tags: ['new'],
      badge: 'New Arrival',
      badgeTone: 'ink',
      price: 5400,
      compareAt: null,
      sku: 'MA-108',
      image: 'assets/images/prod-saira-lawn.jpg',
      shortDesc: 'Soft sage botanical wood-block prints on airy 100% combed cotton lawn with lace edging.',
      description: 'Printed in small runs using carved sheesham wood blocks and low-impact sage dyes. Light, breathable, and genuinely effortless to wear from morning errands to afternoon tea, complete with fine scalloped cotton lace at the cuffs.',
      fabric: '100% Combed Summer Lawn (2-Piece)',
      care: 'Gentle machine wash cold. Dry in shade.',
      delivery: 'Dispatches within 2 business days nationwide',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      rating: 4.8,
      reviews: 27,
      featured: true
    },
    {
      id: 'mehr-organza-dupatta',
      name: 'Meher Pearl Scallop Dupatta',
      category: 'Dupattas',
      tags: ['new', 'gifts'],
      badge: 'New Arrival',
      badgeTone: 'ink',
      price: 4200,
      compareAt: null,
      sku: 'MA-112',
      image: 'assets/images/prod-mehr-dupatta.jpg',
      shortDesc: 'Translucent ivory-champagne silk organza finished by hand with tiny freshwater pearl scallops.',
      description: 'The finishing touch that transforms any solid kurta into a quietly refined statement. Woven in sheer champagne-toned silk organza measuring 2.5 yards, bordered along all four sides with crisp scalloped embroidery and hand-tacked micro pearls.',
      fabric: 'Pure Silk Organza (2.5 Yards)',
      care: 'Dry clean only. Store folded in the included muslin bag.',
      delivery: 'Dispatches within 1–2 business days nationwide',
      sizes: ['Standard (2.5 yds)'],
      rating: 4.9,
      reviews: 34,
      featured: false
    },
    {
      id: 'ayesha-champagne-chiffon',
      name: 'Ayesha Champagne Chiffon Set',
      category: 'Festive Pret',
      tags: ['specials'],
      badge: 'Limited Run',
      badgeTone: 'gold',
      price: 15900,
      compareAt: 17500,
      sku: 'MA-115',
      image: 'assets/images/prod-ayesha-festive.jpg',
      shortDesc: 'Heirloom sand-champagne pure chiffon formal with tonal pearl and muted gold handwork.',
      description: 'Made to order in small batches of fifteen pieces per season. Soft flowing champagne chiffon layered over breathable silk-cotton slip, intricately stitched with tonal ivory resham and antique gold accents for weddings and formal evenings.',
      fabric: 'Pure Crinkle Chiffon with Silk-Cotton Slip (3-Piece)',
      care: 'Dry clean only. Keep in garment cover away from perfume spray.',
      delivery: 'Dispatches within 4–5 business days (Free shipping)',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      rating: 5.0,
      reviews: 19,
      featured: false
    },
    {
      id: 'hina-pashmina-shawl',
      name: 'Hina Midnight Pashmina Shawl',
      category: 'Dupattas',
      tags: ['specials', 'bestsellers'],
      badge: 'Signature',
      badgeTone: 'gold',
      price: 8900,
      compareAt: null,
      sku: 'MA-119',
      image: 'assets/images/prod-hina-shawl.jpg',
      shortDesc: 'Brushed deep midnight navy wool-blend shawl bordered with quiet antique gold paisley weave.',
      description: 'Wonderfully soft, warm without feeling heavy, and versatile across winter evenings. Deep midnight navy complements creams, emeralds, and jewel tones effortlessly. Generously sized at 80 x 40 inches for graceful draping.',
      fabric: 'Fine Brushed Wool-Silk Blend (80 × 40 in)',
      care: 'Dry clean only. Fold neatly to maintain soft drape.',
      delivery: 'Dispatches within 2 business days nationwide',
      sizes: ['Standard (80 × 40 in)'],
      rating: 4.9,
      reviews: 41,
      featured: false
    },
    {
      id: 'meher-heirloom-gift-box',
      name: 'The Meher Heirloom Gift Box',
      category: 'Gift Sets',
      tags: ['bestsellers', 'gifts'],
      badge: 'Gift Ready',
      badgeTone: 'accent',
      price: 7500,
      compareAt: 8400,
      sku: 'MA-124',
      image: 'assets/images/prod-gift-box.jpg',
      shortDesc: 'Rigid ivory linen keepsake box with embroidered silk dupatta, jasmine attar, and handwritten note.',
      description: 'Thoughtfully curated for mothers, sisters, weddings, and Eid gifting. Arrives in our reusable linen keepsake box tied with deep emerald satin ribbon, containing a folded pearl-edged silk dupatta, a 6ml natural jasmine attar vial, and your personal handwritten calligraphy card.',
      fabric: 'Silk Organza Dupatta · 6ml Jasmine Attar · Linen Keepsake Box',
      care: 'Add your gift message at checkout or via WhatsApp.',
      delivery: 'Same-day delivery in Lahore · 2–3 days nationwide',
      sizes: ['Standard Gift Box'],
      rating: 5.0,
      reviews: 53,
      featured: true
    },
    {
      id: 'farah-terracotta-coord',
      name: 'Farah Terracotta Linen Co-ord',
      category: 'Everyday Pret',
      tags: ['new'],
      badge: 'New Arrival',
      badgeTone: 'ink',
      price: 5950,
      compareAt: null,
      sku: 'MA-127',
      image: 'assets/images/prod-farah-co-ord.jpg',
      shortDesc: 'Relaxed two-piece breathable terracotta linen tunic and wide-leg trousers with shell buttons.',
      description: 'A modern everyday essential inspired by warm clay tones and relaxed tailoring. Features crisp tonal pintuck details across the bodice, mother-of-pearl buttons, deep side pockets, and a softly elasticated waist for effortless movement.',
      fabric: 'Pre-Washed Pure Breathable Linen (2-Piece)',
      care: 'Machine wash cold gentle cycle. Steam while slightly damp.',
      delivery: 'Dispatches within 2 business days nationwide',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      rating: 4.8,
      reviews: 22,
      featured: false
    }
  ],

  pillars: [
    {
      icon: 'scissors',
      title: 'Small-Batch Hand Finishing',
      desc: 'Every neckline, hem, and scalloped border is inspected piece by piece by our master tailors in Lahore before it is ever folded.'
    },
    {
      icon: 'award',
      title: 'Honest, Breathable Fabrics',
      desc: 'We source pure combed lawn, cotton-silk, raw silk, and organza made for real weather—never stiff blends or flimsy linings.'
    },
    {
      icon: 'truck',
      title: 'Nationwide COD & Fast Dispatch',
      desc: 'Reliable Cash on Delivery across Pakistan within 2–4 working days, carefully wrapped in reusable muslin bags and sturdy boxes.'
    },
    {
      icon: 'heart-handshake',
      title: 'Personal WhatsApp Care',
      desc: 'Not sure about sleeve length, sizing, or gift notes? Message us directly and speak with a real member of our family studio.'
    }
  ],

  testimonials: [
    {
      name: 'Sana Tariq',
      city: 'Lahore',
      product: 'Noor Deep Emerald Silk Set',
      rating: 5,
      quote: 'I wore the Noor set to my sister’s nikah and three relatives asked which designer made it. The stitching inside is cleaner than brands twice the price.'
    },
    {
      name: 'Hira Mansoor',
      city: 'Karachi',
      product: 'The Meher Heirloom Gift Box',
      rating: 5,
      quote: 'Ordered the gift box for my mother’s birthday with a custom handwritten note. She loved the linen box almost as much as the pearl-edged dupatta.'
    },
    {
      name: 'Ayesha Kamran',
      city: 'Islamabad',
      product: 'Zoya Ivory Embroidered Kurta',
      rating: 5,
      quote: 'The cotton-silk fabric is genuinely breathable and the emerald embroidery looks even more delicate in person. Delivered neatly pressed in just two days.'
    }
  ],

  trustPoints: [
    { icon: 'shield-check', label: '100% Quality Inspected' },
    { icon: 'truck', label: 'Cash on Delivery Nationwide' },
    { icon: 'refresh-ccw', label: '7-Day Easy Size Exchange' },
    { icon: 'star-filled', label: '4.9/5 from 300+ Customers' }
  ]
};

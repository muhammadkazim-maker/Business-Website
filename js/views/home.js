/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Home View
   Hero + 4 Trust Cards + 9 Color-Graded Category Sections (2 rows × 6 cards each)
   + Scent Finder, Gift Builder, Story & Newsletter
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.home = function () {
  const { esc, renderProductCard } = window.DSUI;
  const T = (k, fb) => window.DSI18n.t(k, fb);
  const I = window.DSIcons;
  const products = window.DSStore.getProducts();
  const s = window.DSStore.state;
  const heroTitle = s.heroTitleOverride || T('hero.title');
  const heroSub = s.heroSubtitleOverride || T('hero.subtitle');
  const trustList = T('trust') || [];
  const heroSlides = [
    { src: 'assets/images/hero-new-1.jpg', label: 'Luxury Bags' },
    { src: 'assets/images/hero-new-2.jpg', label: 'Cosmetics & Personal Care' },
    { src: 'assets/images/hero-new-3.jpg', label: 'Fine Oud Perfumes' },
    { src: 'assets/images/hero-new-4.jpg', label: 'Islamic Ceremonial Banners' },
    { src: 'assets/images/hero-new-5.jpg', label: 'Gourmet Food & Iranian Chocolates' }
  ];

  const allBands = [
    { id: 'hijab',      name: 'Hijab',      dark: false, secImg: 'assets/images/section-bg-hijab.jpg',      shade: 'linear-gradient(180deg, rgba(4, 52, 44, 0.78) 0%, rgba(10, 76, 66, 0.65) 50%, rgba(3, 38, 32, 0.82) 100%)',  tileImg: 'assets/images/cat-hijab.svg',      tileScrim: 'linear-gradient(135deg, rgba(6, 56, 47, 0.74) 0%, rgba(12, 34, 30, 0.56) 100%)', bg: '#04342C', head: '#063B32', text: '#1E4D44', accent: '#064E43', cardPrice: '#064E43', boxBg: '#064E43',                                         boxInk: '#FAF8F3', boxBorder: 'rgba(200, 162, 74, 0.55)',  sub: 'Breathable chiffon, jersey & matte silk wraps with graceful drape.' },
    { id: 'books',      name: 'Books',      dark: false, secImg: 'assets/images/section-bg-books.jpg',      shade: 'linear-gradient(180deg, rgba(44, 28, 12, 0.78) 0%, rgba(78, 50, 20, 0.65) 50%, rgba(32, 20, 8, 0.82) 100%)',  tileImg: 'assets/images/cat-books.jpg',      tileScrim: 'linear-gradient(135deg, rgba(46, 28, 12, 0.72) 0%, rgba(28, 19, 12, 0.56) 100%)', bg: '#2C1C0C', head: '#3A2611', text: '#5A4024', accent: '#8B5E1A', cardPrice: '#6F4910', boxBg: '#3B2412',                                         boxInk: '#FAF3E3', boxBorder: 'rgba(200, 157, 82, 0.55)',  sub: 'Enriching Islamic literature, duas, reflections & young readers.' },
    { id: 'cosmetics',  name: 'Cosmetics',  dark: false, secImg: 'assets/images/section-bg-cosmetics.jpg',  shade: 'linear-gradient(180deg, rgba(58, 22, 34, 0.78) 0%, rgba(92, 38, 54, 0.65) 50%, rgba(42, 14, 24, 0.82) 100%)',  tileImg: 'assets/images/cat-cosmetics.svg',  tileScrim: 'linear-gradient(135deg, rgba(72, 24, 38, 0.74) 0%, rgba(40, 18, 26, 0.56) 100%)', bg: '#3A1622', head: '#4B1C28', text: '#6E3342', accent: '#963F55', cardPrice: '#7A2D41', boxBg: '#5C1E31',                                         boxInk: '#FFF5F7', boxBorder: 'rgba(224, 168, 180, 0.55)', sub: 'Botanical shampoos, artisan soaps, hair oils & daily personal care.' },
    { id: 'perfumes',   name: 'Perfumes',   dark: true,  secImg: 'assets/images/perfumes-showroom-21x9.jpg',   shade: 'linear-gradient(180deg, rgba(22, 10, 32, 0.80) 0%, rgba(42, 20, 56, 0.66) 50%, rgba(16, 8, 24, 0.84) 100%)',   tileImg: 'assets/images/world-perfume.jpg',  tileScrim: 'linear-gradient(135deg, rgba(24, 12, 34, 0.74) 0%, rgba(16, 12, 22, 0.56) 100%)', bg: '#160A20', head: '#FAF6EE', text: 'rgba(250, 246, 238, 0.82)', accent: '#DFBE75', cardPrice: '#4B2D4E', boxBg: 'linear-gradient(135deg, #E8CA82 0%, #CFA34E 100%)', boxInk: '#1B1024', boxBorder: 'rgba(255, 245, 220, 0.5)',  sub: 'Long-lasting Eau de Parfum, attar oils & 2ml discovery vials.' },
    { id: 'food-items', name: 'Food Items', dark: false, secImg: 'assets/images/section-bg-food-items.jpg', shade: 'linear-gradient(180deg, rgba(22, 38, 18, 0.78) 0%, rgba(42, 62, 30, 0.65) 50%, rgba(16, 28, 12, 0.82) 100%)',  tileImg: 'assets/images/world-food.jpg',     tileScrim: 'linear-gradient(135deg, rgba(26, 44, 22, 0.72) 0%, rgba(18, 28, 16, 0.56) 100%)', bg: '#162612', head: '#1F331A', text: '#384E32', accent: '#2E4A26', cardPrice: '#2E4A26', boxBg: '#243B1F',                                         boxInk: '#F9F6EC', boxBorder: 'rgba(212, 164, 70, 0.55)',  sub: 'Raw Sidr honey, crimson saffron, kahwa, olive oil & royal dates.' },
    { id: 'dresses',    name: 'Dresses',    dark: false, secImg: 'assets/images/section-bg-dresses.jpg',    shade: 'linear-gradient(180deg, rgba(60, 26, 14, 0.78) 0%, rgba(98, 46, 26, 0.65) 50%, rgba(42, 18, 10, 0.82) 100%)',  tileImg: 'assets/images/cat-dresses.svg',    tileScrim: 'linear-gradient(135deg, rgba(74, 32, 18, 0.74) 0%, rgba(42, 20, 14, 0.56) 100%)', bg: '#3C1A0E', head: '#4A2314', text: '#6B3C29', accent: '#944B2A', cardPrice: '#7B3A1D', boxBg: '#5E2716',                                         boxInk: '#FDF5EE', boxBorder: 'rgba(223, 166, 123, 0.55)', sub: 'Tailored modest dresses, flowing abayas & breathable kurtas.' },
    { id: 'tabarrukat', name: 'Tabarrukat', dark: true,  secImg: 'assets/images/section-bg-tabarrukat.jpg', shade: 'linear-gradient(180deg, rgba(3, 40, 32, 0.80) 0%, rgba(8, 62, 52, 0.66) 50%, rgba(2, 28, 22, 0.84) 100%)',    tileImg: 'assets/images/cat-tabarrukat.jpg', tileScrim: 'linear-gradient(135deg, rgba(4, 46, 39, 0.74) 0%, rgba(8, 30, 26, 0.56) 100%)',   bg: '#032820', head: '#FAF8F2', text: 'rgba(250, 248, 242, 0.84)', accent: '#D9B566', cardPrice: '#064E43', boxBg: 'linear-gradient(135deg, #F6EFE0 0%, #E7D5AE 100%)', boxInk: '#05352D', boxBorder: 'rgba(217, 181, 102, 0.75)', sub: 'Tasbihs, velvet prayer mats, keepsakes & majlis gift sets.' },
    { id: 'bags',       name: 'Bags',       dark: true,  secImg: 'assets/images/section-bg-bags.jpg',       shade: 'linear-gradient(180deg, rgba(16, 22, 26, 0.80) 0%, rgba(34, 42, 46, 0.66) 50%, rgba(12, 16, 18, 0.84) 100%)',  tileImg: 'assets/images/cat-bags.svg',       tileScrim: 'linear-gradient(135deg, rgba(22, 29, 33, 0.76) 0%, rgba(34, 28, 24, 0.58) 100%)', bg: '#10161A', head: '#F7F8F9', text: 'rgba(247, 248, 249, 0.80)', accent: '#D6A469', cardPrice: '#233135', boxBg: 'linear-gradient(135deg, #CF9A60 0%, #B37B41 100%)', boxInk: '#161B1E', boxBorder: 'rgba(255, 232, 200, 0.45)', sub: 'Structured everyday totes, crossbody purses & evening clutches.' },
    { id: 'banners',    name: 'Banners',    dark: false, secImg: 'assets/images/section-bg-banners.jpg',    shade: 'linear-gradient(180deg, rgba(6, 38, 44, 0.78) 0%, rgba(12, 66, 74, 0.65) 50%, rgba(4, 26, 30, 0.82) 100%)',   tileImg: 'assets/images/cat-banners.svg',    tileScrim: 'linear-gradient(135deg, rgba(8, 52, 59, 0.74) 0%, rgba(12, 32, 36, 0.56) 100%)',  bg: '#06262C', head: '#0A373E', text: '#245158', accent: '#0B535D', cardPrice: '#0B535D', boxBg: '#093A42',                                         boxInk: '#FFFFFF', boxBorder: 'rgba(212, 175, 90, 0.55)',  sub: 'Calligraphic velvet & custom banners for home, Eid & majlis.' }
  ];
  const savedOrder = window.MFCBackend?.getCategoryOrder?.() || allBands.map((b) => b.id);
  const byBandId = new Map(allBands.map((b) => [b.id, b]));
  const categoryBands = savedOrder.map((id) => byBandId.get(id)).filter(Boolean);
  const isAdminDrag = Boolean(window.MFCBackend?.isAdmin?.() && document.body.classList.contains('is-admin-portal'));

  const cfCardsHTML = categoryBands.map((band, idx) => {
    const n = categoryBands.length;
    let d = ((idx % n) + n) % n;
    if (d > n / 2) d -= n;
    const offsetAttr = d === 0 ? '0' : d === -1 ? '-1' : d === 1 ? '1' : d === -2 ? '-2' : d === 2 ? '2' : (d < 0 ? 'hidden-l' : 'hidden-r');
    return `
      <a href="#/shop/${esc(band.id)}" class="cf-card${d === 0 ? ' is-center' : ''}${isAdminDrag ? ' is-draggable' : ''}" data-cf-idx="${idx}" data-cf-slug="${esc(band.id)}" data-offset="${offsetAttr}" ${isAdminDrag ? `draggable="true" data-cat-drag="${esc(band.id)}"` : ''} aria-label="Explore ${esc(band.name)}">
        <img class="cf-card-bg" src="${esc(band.secImg)}" alt="${esc(band.name)} collection" loading="lazy" decoding="async" draggable="false" />
        <span class="cf-card-scrim" aria-hidden="true"></span>
        ${isAdminDrag ? `<span class="col-tile-drag-badge" aria-hidden="true">#${idx + 1} · Drag</span>` : ''}
        <div class="cf-card-body">
          <h3 class="cf-card-title">${esc(band.name)}</h3>
          <p class="cf-card-sub">${esc(band.sub)}</p>
          <span class="cf-card-cta">Explore ${I.get('arrow-right', 13)}</span>
        </div>
      </a>`;
  }).join('');

  const cfDotsHTML = categoryBands.map((band, idx) => `
    <button type="button" class="cf-dot${idx === 0 ? ' active' : ''}" data-cf-dot="${idx}" role="tab" aria-label="Show ${esc(band.name)}" aria-selected="${idx === 0 ? 'true' : 'false'}"></button>`).join('');

  const bandsHTML = categoryBands.map((band) => {
    const items = products.filter((p) => p && p.category === band.id).slice(0, 12);
    if (!items.length) return '';
    return `
      <section class="cat-band${band.dark ? ' is-dark-band' : ''}" id="band-${esc(band.id)}" style="--band-bg:${band.bg};--band-shade:${band.shade};--band-head:${band.head};--band-text:${band.text};--band-accent:${band.accent};--card-price:${band.cardPrice};--box-bg:${band.boxBg};--box-ink:${band.boxInk};--box-border:${band.boxBorder};">
        <img class="cat-section-bg-img" src="${esc(band.secImg)}" alt="" loading="lazy" decoding="async" aria-hidden="true" />
        <div class="cat-section-shade" aria-hidden="true"></div>
        <div class="container cat-band-content">
          <div class="cat-band-head reveal">
            <div class="cat-band-head-row">
              <a href="#/shop/${esc(band.id)}" class="cat-title-box" aria-label="Explore ${esc(band.name)}">
                <h2 class="cat-band-title">${esc(band.name)}</h2>
              </a>
              <a href="#/shop/${esc(band.id)}" class="cat-band-link">View All ${I.get('arrow-right', 14)}</a>
            </div>
            <p class="cat-band-sub">${esc(band.sub)}</p>
          </div>
          <div class="product-grid compact-grid">
            ${items.map((p) => renderProductCard(p, true)).join('')}
          </div>
        </div>
      </section>`;
  }).join('');

  return `
    <!-- Hero -->
    <section class="hero" id="hero">
      <div class="hero-slider" id="heroSlider" aria-roledescription="carousel" aria-label="Featured collections showcase">
        ${heroSlides.map((sl, i) => `
          <div class="hero-slide${i === 0 ? ' is-active' : ''}" data-slide="${i}" aria-hidden="${i === 0 ? 'false' : 'true'}">
            <img src="${esc(sl.src)}" alt="${esc(sl.label)}" ${i === 0 ? 'fetchpriority="high" loading="eager"' : 'loading="lazy" decoding="async"'} />
          </div>`).join('')}
      </div>
      <div class="hero-scrim" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div class="hero-content">
          <div class="eyebrow">${I.get('sparkles', 13)} ${esc(T('hero.eyebrow'))}</div>
          <h1 class="hero-title">${esc(heroTitle)}</h1>
          <p class="hero-subtitle">${esc(heroSub)}</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-gold" id="heroExploreBtn" data-scroll-to="explore-collections">${esc(T('hero.ctaPrimary', 'Explore Collection'))} ${I.get('arrow-right', 15)}</button>
            <a href="#/about" class="btn btn-outline-light">${esc(T('hero.ctaSecondary', 'About Us'))}</a>
          </div>
        </div>
      </div>
      <div class="hero-dots" id="heroDots" role="tablist" aria-label="Hero slide indicators">
        ${heroSlides.map((sl, i) => `
          <button type="button" class="hero-dot${i === 0 ? ' active' : ''}" data-hero-dot="${i}" role="tab" aria-label="Show slide ${i + 1}: ${esc(sl.label)}" aria-selected="${i === 0 ? 'true' : 'false'}"></button>`).join('')}
      </div>
    </section>

    <!-- 4 Standalone Curved-Edge Trust Cards -->
    <section class="trust-strip" aria-label="Store commitments">
      <div class="container trust-grid">
        ${trustList.map((it) => `
          <div class="trust-item reveal">
            <span class="trust-icon">${I.get(it.icon, 20)}</span>
            <div><strong>${esc(it.title)}</strong><span>${esc(it.text)}</span></div>
          </div>`).join('')}
      </div>
    </section>

    <!-- Explore Our Collections (Luxury 3D Coverflow Stacked Category Carousel) -->
    <section class="collections-showcase" id="explore-collections" aria-labelledby="exploreCollectionsTitle">
      <div class="container">
        <div class="collections-head reveal">
          <span class="collections-eyebrow">Shop by Department</span>
          <h2 class="collections-title" id="exploreCollectionsTitle">Explore Our Collections</h2>
          <span class="collections-rule" aria-hidden="true"></span>
        </div>
      </div>
      <div class="cf-carousel" id="cfCarousel" aria-roledescription="carousel" aria-label="Explore Our Collections 3D Carousel">
        <div class="cf-stage">
          <div class="cf-track" id="cfTrack">
            ${cfCardsHTML}
          </div>
        </div>
        <div class="cf-controls">
          <button type="button" class="cf-arrow" id="cfPrevBtn" aria-label="Previous collection">${I.get('chevron-left', 18)}</button>
          <div class="cf-dots" id="cfDots" role="tablist" aria-label="Collection indicators">
            ${cfDotsHTML}
          </div>
          <button type="button" class="cf-arrow" id="cfNextBtn" aria-label="Next collection">${I.get('chevron-right', 18)}</button>
        </div>
      </div>
    </section>

    <!-- Deal of the Day Luxury Spotlight Banner (Zero-Egress from catalog_meta.deal_of_the_day) -->
    ${(() => {
      const dod = window.MFCBackend?.getDealOfTheDay?.();
      if (!dod || dod.active !== true || !dod.title) return '';
      const endMs = dod.ends_at ? Date.parse(dod.ends_at) : 0;
      if (endMs && endMs <= Date.now()) return '';
      const dodThemeMap = {
        hijab:        'linear-gradient(135deg, #04322B 0%, #0A5A4D 100%)',
        books:        'linear-gradient(135deg, #2B1A0B 0%, #573618 100%)',
        cosmetics:    'linear-gradient(135deg, #3A1420 0%, #6E263B 100%)',
        perfumes:     'linear-gradient(135deg, #170B22 0%, #331B45 100%)',
        'food-items': 'linear-gradient(135deg, #162612 0%, #2E4A26 100%)',
        dresses:      'linear-gradient(135deg, #3C180D 0%, #71321B 100%)',
        tabarrukat:   'linear-gradient(135deg, #03261F 0%, #0A4D41 100%)',
        bags:         'linear-gradient(135deg, #11171B 0%, #263138 100%)',
        banners:      'linear-gradient(135deg, #06282E 0%, #0F4E59 100%)'
      };
      const dodBg = dodThemeMap[dod.category] || dodThemeMap.hijab;
      const offerPKR = Number(dod.offer_price || 0);
      const cmpPKR = Number(dod.compare_price || 0);
      const discPct = cmpPKR > offerPKR && offerPKR > 0 ? Math.round(((cmpPKR - offerPKR) / cmpPKR) * 100) : 0;
      const dodImg = dod.image_url ? (window.MFCBackend?.optimizeCloudinaryUrl ? window.MFCBackend.optimizeCloudinaryUrl(dod.image_url, 800) : dod.image_url) : '';
      const claimHref = dod.product_id ? `#/product/${esc(dod.product_id)}` : `#/shop/${esc(dod.category || 'hijab')}`;
      return `
        <section class="dod-section" id="dealOfTheDaySection" aria-labelledby="dodTitle">
          <div class="container">
            <div class="dod-eyebrow-row reveal">
              <span class="dod-hairline" aria-hidden="true"></span>
              <span class="dod-eyebrow">Deal of the Day</span>
              <span class="dod-hairline" aria-hidden="true"></span>
            </div>
            <div class="dod-card reveal" style="--dod-bg:${dodBg};">
              <div class="dod-left">
                <div class="dod-badges">
                  <span class="dod-badge-gold">Deal of the Day</span>
                  <span class="dod-limited">✦ Limited Time Offer ✦</span>
                </div>
                <h2 class="dod-title" id="dodTitle">${esc(dod.title)}</h2>
                ${endMs ? `
                  <div class="dod-timer" id="dodCountdown" data-ends-at="${esc(dod.ends_at)}" aria-label="Offer countdown timer">
                    <div class="dod-tbox"><strong id="dodHrs">00</strong><span>HRS</span></div>
                    <span class="dod-tsep">:</span>
                    <div class="dod-tbox"><strong id="dodMin">00</strong><span>MIN</span></div>
                    <span class="dod-tsep">:</span>
                    <div class="dod-tbox"><strong id="dodSec">00</strong><span>SEC</span></div>
                  </div>` : ''}
                <div class="dod-price-row">
                  <strong class="dod-offer-price tabular">Rs. ${offerPKR.toLocaleString('en-US')}</strong>
                  ${cmpPKR > offerPKR ? `<span class="dod-compare-price tabular">Rs. ${cmpPKR.toLocaleString('en-US')}</span>` : ''}
                  ${discPct > 0 ? `<span class="dod-disc-pill">-${discPct}% OFF</span>` : ''}
                </div>
                <div class="dod-cta-row">
                  <a href="${claimHref}" class="btn dod-claim-btn">Claim Offer ${I.get('arrow-right', 16)}</a>
                </div>
                ${dod.note ? `<p class="dod-note">${esc(dod.note)}</p>` : ''}
              </div>
              <div class="dod-right">
                ${dodImg ? `<div class="dod-photo-frame"><img src="${esc(dodImg)}" alt="${esc(dod.title)}" loading="lazy" decoding="async" /></div>` : ''}
              </div>
            </div>
          </div>
        </section>`;
    })()}

    <!-- 9 Color-Graded Category Sections (2 Complete Rows of 6 Cards Each) -->
    ${bandsHTML}

    <!-- Brand Story -->
    <section class="section">
      <div class="container" style="max-width:820px;text-align:center;">
        <div class="reveal">
          <span class="eyebrow">${esc(T('home.storyEyebrow'))}</span>
          <h2 class="section-title" style="margin-bottom:16px;">${esc(T('home.storyTitle'))}</h2>
          <p style="margin-bottom:14px;font-size:1.02rem;">${esc(T('home.storyP1'))}</p>
          <p style="margin-bottom:24px;color:var(--color-muted);">${esc(T('home.storyP2'))}</p>
          <a href="#/about" class="btn-link">${esc(T('home.storyCta'))} ${I.get('arrow-right', 14)}</a>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="section section-emerald">
      <div class="container">
        <div class="newsletter-box reveal">
          <span class="eyebrow">${esc(T('home.newsEyebrow'))}</span>
          <h2 class="section-title" style="color:#FFFFFF;">${esc(T('home.newsTitle'))}</h2>
          <p class="section-desc" style="margin:10px auto 0;">${esc(T('home.newsDesc'))}</p>
          <form class="newsletter-form" id="newsletterForm">
            <label for="newsEmail" class="sr-only">Email address</label>
            <input id="newsEmail" class="input" type="email" required placeholder="${esc(T('home.newsPlaceholder'))}" />
            <button type="submit" class="btn btn-gold">${esc(T('home.newsBtn'))}</button>
          </form>
          <div id="newsMsg" style="margin-top:10px;font-size:var(--text-xs);color:var(--color-gold-light);"></div>
        </div>
      </div>
    </section>`;
};

window.DSViewHooks.home = function () {
  document.getElementById('heroExploreBtn')?.addEventListener('click', () => {
    const target = document.getElementById('explore-collections');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Hero 5-slide auto-carousel (3s interval, leak-free & tab-visibility safe)
  window.DSApp?.stopHeroSlider?.();
  const slider = document.getElementById('heroSlider');
  if (slider) {
    const slides = [...slider.querySelectorAll('.hero-slide')];
    const dots = [...document.querySelectorAll('#heroDots .hero-dot')];
    let current = 0;
    let leaveTimer = null;

    const goTo = (nextIdx) => {
      if (!slides.length) return;
      const target = ((nextIdx % slides.length) + slides.length) % slides.length;
      if (target === current) return;
      const prevEl = slides[current];
      const nextEl = slides[target];
      clearTimeout(leaveTimer);
      slides.forEach((el) => el.classList.remove('is-leaving'));
      if (prevEl) {
        prevEl.classList.remove('is-active');
        prevEl.classList.add('is-leaving');
        prevEl.setAttribute('aria-hidden', 'true');
      }
      if (nextEl) {
        nextEl.classList.add('is-active');
        nextEl.setAttribute('aria-hidden', 'false');
      }
      dots.forEach((d, idx) => {
        const isAct = idx === target;
        d.classList.toggle('active', isAct);
        d.setAttribute('aria-selected', isAct ? 'true' : 'false');
      });
      current = target;
      leaveTimer = setTimeout(() => {
        prevEl?.classList.remove('is-leaving');
      }, 800);
    };

    const startTimer = () => {
      if (window.__mfcHeroSliderTimer) {
        clearInterval(window.__mfcHeroSliderTimer);
        window.__mfcHeroSliderTimer = null;
      }
      if (document.hidden || slides.length < 2) return;
      window.__mfcHeroSliderTimer = setInterval(() => {
        if (!document.hidden && document.getElementById('heroSlider')) {
          goTo(current + 1);
        }
      }, 3000);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (window.__mfcHeroSliderTimer) {
          clearInterval(window.__mfcHeroSliderTimer);
          window.__mfcHeroSliderTimer = null;
        }
      } else if (document.getElementById('heroSlider')) {
        startTimer();
      }
    };
    window.__mfcHeroVisibilityHandler = onVisibility;
    window.__mfcHeroLeaveTimer = () => clearTimeout(leaveTimer);
    document.addEventListener('visibilitychange', onVisibility);

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.heroDot);
        if (Number.isNaN(idx)) return;
        goTo(idx);
        startTimer();
      });
    });

    startTimer();
  }

  // Luxury 3D Coverflow Stacked Category Carousel (continuous 2s auto-swipe, touch-safe, leak-free)
  window.DSApp?.stopCollectionsCarousel?.();
  const cfCarousel = document.getElementById('cfCarousel');
  const cfTrack = document.getElementById('cfTrack');
  if (cfCarousel && cfTrack) {
    let cards = [...cfTrack.querySelectorAll('.cf-card')];
    const dots = [...document.querySelectorAll('#cfDots .cf-dot')];
    let activeIdx = 0;
    let isTouching = false;

    const getCircularOffset = (idx, active, total) => {
      let d = ((idx - active) % total + total) % total;
      if (d > total / 2) d -= total;
      return d;
    };

    const applyOffsets = () => {
      cards = [...cfTrack.querySelectorAll('.cf-card')];
      const total = cards.length;
      if (!total) return;
      if (activeIdx >= total) activeIdx = 0;
      cards.forEach((card, i) => {
        card.dataset.cfIdx = String(i);
        const d = getCircularOffset(i, activeIdx, total);
        const off = d === 0 ? '0' : d === -1 ? '-1' : d === 1 ? '1' : d === -2 ? '-2' : d === 2 ? '2' : (d < 0 ? 'hidden-l' : 'hidden-r');
        card.setAttribute('data-offset', off);
        card.classList.toggle('is-center', d === 0);
        card.setAttribute('aria-current', d === 0 ? 'true' : 'false');
        const badge = card.querySelector('.col-tile-drag-badge');
        if (badge) badge.textContent = `#${i + 1} · Drag`;
      });
      dots.forEach((dot, i) => {
        const isAct = i === activeIdx;
        dot.classList.toggle('active', isAct);
        dot.setAttribute('aria-selected', isAct ? 'true' : 'false');
      });
    };

    const stopAuto = () => {
      if (window.__mfcCollectionsTimer) {
        clearInterval(window.__mfcCollectionsTimer);
        window.__mfcCollectionsTimer = null;
      }
    };

    const startAuto = () => {
      stopAuto();
      if (document.hidden || cards.length < 2) return;
      window.__mfcCollectionsTimer = setInterval(() => {
        const liveTrack = document.getElementById('cfTrack');
        if (!liveTrack) { stopAuto(); return; }
        if (document.hidden || isTouching) return;
        const total = liveTrack.querySelectorAll('.cf-card').length;
        if (total < 2) return;
        activeIdx = (activeIdx + 1) % total;
        applyOffsets();
      }, 2000);
    };

    const goTo = (nextIdx, resetTimer = true) => {
      const total = cfTrack.querySelectorAll('.cf-card').length || cards.length;
      if (!total) return;
      activeIdx = ((nextIdx % total) + total) % total;
      applyOffsets();
      if (resetTimer) startAuto();
    };

    // Click side card -> slide to center; click active center card -> navigate to #/shop/<slug>
    cfTrack.addEventListener('click', (e) => {
      const card = e.target.closest('.cf-card');
      if (!card) return;
      const idx = Number(card.dataset.cfIdx);
      if (Number.isNaN(idx)) return;
      if (idx !== activeIdx) {
        e.preventDefault();
        goTo(idx, true);
      }
    });

    document.getElementById('cfPrevBtn')?.addEventListener('click', () => goTo(activeIdx - 1, true));
    document.getElementById('cfNextBtn')?.addEventListener('click', () => goTo(activeIdx + 1, true));
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.cfDot);
        if (!Number.isNaN(idx)) goTo(idx, true);
      });
    });

    // Native touch-swipe (threshold >= 36px) with safety timeout so isTouching never gets stuck
    let touchStartX = 0;
    let touchStartY = 0;
    const clearTouchSafety = () => {
      if (window.__mfcCollectionsTouchTimer) {
        clearTimeout(window.__mfcCollectionsTouchTimer);
        window.__mfcCollectionsTouchTimer = null;
      }
    };
    const endTouch = () => {
      clearTouchSafety();
      isTouching = false;
      startAuto();
    };
    cfCarousel.addEventListener('touchstart', (e) => {
      isTouching = true;
      clearTouchSafety();
      touchStartX = e.touches?.[0]?.clientX || 0;
      touchStartY = e.touches?.[0]?.clientY || 0;
      window.__mfcCollectionsTouchTimer = setTimeout(endTouch, 2200);
    }, { passive: true });
    cfCarousel.addEventListener('touchend', (e) => {
      const dx = (e.changedTouches?.[0]?.clientX || 0) - touchStartX;
      const dy = (e.changedTouches?.[0]?.clientY || 0) - touchStartY;
      clearTouchSafety();
      isTouching = false;
      if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)) {
        goTo(dx < 0 ? activeIdx + 1 : activeIdx - 1, true);
      } else {
        startAuto();
      }
    }, { passive: true });
    cfCarousel.addEventListener('touchcancel', endTouch, { passive: true });

    // Resume continuously whenever tab returns to foreground
    const onCfVis = () => {
      if (document.hidden) stopAuto();
      else if (document.getElementById('cfTrack')) { isTouching = false; startAuto(); }
    };
    window.__mfcCollectionsVisHandler = onCfVis;
    document.addEventListener('visibilitychange', onCfVis);

    // Expose live refresh hook for Admin Portal drag-and-drop category reordering
    window.__mfcRefreshCollectionsCarousel = (newOrder) => {
      if (!Array.isArray(newOrder)) { applyOffsets(); return; }
      newOrder.forEach((slug) => {
        const el = cfTrack.querySelector(`[data-cf-slug="${slug}"]`);
        if (el) cfTrack.appendChild(el);
      });
      activeIdx = 0;
      applyOffsets();
    };

    applyOffsets();
    startAuto();
  }

  // Deal of the Day Live Countdown Timer (cleared cleanly on route change)
  window.DSApp?.stopDealTimer?.();
  const dodEl = document.getElementById('dodCountdown');
  if (dodEl && dodEl.dataset.endsAt) {
    const endMs = Date.parse(dodEl.dataset.endsAt);
    const hrsEl = document.getElementById('dodHrs');
    const minEl = document.getElementById('dodMin');
    const secEl = document.getElementById('dodSec');
    const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');
    const tick = () => {
      const diff = endMs - Date.now();
      if (!document.getElementById('dodCountdown')) {
        window.DSApp?.stopDealTimer?.();
        return;
      }
      if (diff <= 0) {
        window.DSApp?.stopDealTimer?.();
        const secWrap = document.getElementById('dealOfTheDaySection');
        if (secWrap) secWrap.remove();
        return;
      }
      const totalSec = Math.floor(diff / 1000);
      if (hrsEl) hrsEl.textContent = pad(totalSec / 3600);
      if (minEl) minEl.textContent = pad((totalSec % 3600) / 60);
      if (secEl) secEl.textContent = pad(totalSec % 60);
    };
    tick();
    window.__mfcDealTimer = setInterval(tick, 1000);
  }

  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = (document.getElementById('newsEmail')?.value || '').trim();
    if (!email) return;
    if (!window.DSStore.state.newsletter.includes(email)) {
      window.DSStore.state.newsletter.push(email);
      window.DSStore.emit();
    }
    const msg = document.getElementById('newsMsg');
    if (msg) msg.textContent = window.DSI18n.t('home.newsSuccess');
    e.target.reset();
  });
};

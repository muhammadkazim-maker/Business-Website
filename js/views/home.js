/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Home View
   Hero + 4 Trust Cards + 9 Color-Graded Category Sections (2 rows × 4 cards each)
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
  const brand = window.DSStore.getBrand();
  const heroTitle = s.heroTitleOverride || T('hero.title');
  const heroSub = s.heroSubtitleOverride || T('hero.subtitle');
  const trustList = T('trust') || [];

  const categoryBands = [
    { id: 'hijab',      num: '01', name: 'Hijab',      dark: false, bg: 'linear-gradient(135deg, #D9ECE6 0%, #C6E0D7 100%)', head: '#063B32', text: '#1E4D44', accent: '#064E43', cardPrice: '#064E43', accentSoft: 'rgba(6, 78, 67, 0.12)',       sub: 'Breathable chiffon, jersey & matte silk wraps with graceful drape.' },
    { id: 'books',      num: '02', name: 'Books',      dark: false, bg: 'linear-gradient(135deg, #EFE1C6 0%, #E3CCA6 100%)', head: '#3A2611', text: '#5A4024', accent: '#8B5E1A', cardPrice: '#6F4910', accentSoft: 'rgba(139, 94, 26, 0.14)',     sub: 'Enriching Islamic literature, duas, reflections & young readers.' },
    { id: 'cosmetics',  num: '03', name: 'Cosmetics',  dark: false, bg: 'linear-gradient(135deg, #F0D2D8 0%, #E4B9C3 100%)', head: '#4B1C28', text: '#6E3342', accent: '#963F55', cardPrice: '#7A2D41', accentSoft: 'rgba(150, 63, 85, 0.13)',     sub: 'Botanical mists, soft tints & gentle everyday beauty essentials.' },
    { id: 'perfumes',   num: '04', name: 'Perfumes',   dark: true,  bg: 'linear-gradient(135deg, #1B1024 0%, #2E1A3B 100%)', head: '#FAF6EE', text: 'rgba(250, 246, 238, 0.80)', accent: '#DFBE75', cardPrice: '#4B2D4E', accentSoft: 'rgba(223, 190, 117, 0.16)', sub: 'Long-lasting Eau de Parfum, attar oils & 2ml discovery vials.' },
    { id: 'food-items', num: '05', name: 'Food Items', dark: false, bg: 'linear-gradient(135deg, #DCE5C9 0%, #C8D7AF 100%)', head: '#1F331A', text: '#384E32', accent: '#2E4A26', cardPrice: '#2E4A26', accentSoft: 'rgba(46, 74, 38, 0.13)',      sub: 'Raw Sidr honey, crimson saffron, kahwa, olive oil & royal dates.' },
    { id: 'dresses',    num: '06', name: 'Dresses',    dark: false, bg: 'linear-gradient(135deg, #EDD4C3 0%, #DFBCA5 100%)', head: '#4A2314', text: '#6B3C29', accent: '#944B2A', cardPrice: '#7B3A1D', accentSoft: 'rgba(148, 75, 42, 0.13)',     sub: 'Tailored modest dresses, flowing abayas & breathable kurtas.' },
    { id: 'tabarrukat', num: '07', name: 'Tabarrukat', dark: true,  bg: 'linear-gradient(135deg, #063830 0%, #0C5246 100%)', head: '#FAF8F2', text: 'rgba(250, 248, 242, 0.82)', accent: '#D9B566', cardPrice: '#064E43', accentSoft: 'rgba(217, 181, 102, 0.16)', sub: 'Tasbihs, velvet prayer mats, keepsakes & majlis gift sets.' },
    { id: 'bags',       num: '08', name: 'Bags',       dark: true,  bg: 'linear-gradient(135deg, #1C2327 0%, #2A3439 100%)', head: '#F7F8F9', text: 'rgba(247, 248, 249, 0.78)', accent: '#D6A469', cardPrice: '#233135', accentSoft: 'rgba(214, 164, 105, 0.16)', sub: 'Structured everyday totes, crossbody purses & evening clutches.' },
    { id: 'banners',    num: '09', name: 'Banners',    dark: false, bg: 'linear-gradient(135deg, #CFE3E6 0%, #B8D4D8 100%)', head: '#0A373E', text: '#245158', accent: '#0B535D', cardPrice: '#0B535D', accentSoft: 'rgba(11, 83, 93, 0.12)',      sub: 'Calligraphic velvet & custom banners for home, Eid & majlis.' }
  ];

  const bandsHTML = categoryBands.map((band) => {
    const items = products.filter((p) => p && p.category === band.id).slice(0, 10);
    if (!items.length) return '';
    return `
      <section class="cat-band${band.dark ? ' is-dark-band' : ''}" id="band-${esc(band.id)}" style="--band-bg:${band.bg};--band-head:${band.head};--band-text:${band.text};--band-accent:${band.accent};--card-price:${band.cardPrice};--band-soft:${band.accentSoft};">
        <div class="container">
          <div class="cat-band-head reveal">
            <div>
              <span class="cat-band-pill">${esc(band.num)} · COLLECTION</span>
              <h2 class="cat-band-title">${esc(band.name)}</h2>
              <p class="cat-band-sub">${esc(band.sub)}</p>
            </div>
            <a href="#/shop/${esc(band.id)}" class="cat-band-link">View All ${I.get('arrow-right', 14)}</a>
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
      <img class="hero-bg" src="assets/images/hero-luxury.jpg" alt="" fetchpriority="high" decoding="async" />
      <div class="hero-scrim"></div>
      <div class="container hero-grid">
        <div class="hero-content">
          <div class="eyebrow">${I.get('sparkles', 13)} ${esc(T('hero.eyebrow'))}</div>
          <h1 class="hero-title">${esc(heroTitle)}</h1>
          <p class="hero-subtitle">${esc(heroSub)}</p>
          <div class="hero-actions">
            <a href="#/shop" class="btn btn-gold">${esc(T('hero.ctaPrimary'))} ${I.get('arrow-right', 15)}</a>
            <a href="#/about" class="btn btn-outline-light">${esc(T('hero.ctaSecondary'))}</a>
          </div>
        </div>
        <div class="hero-emblem-card">
          <img src="${esc(brand.logo)}" alt="${esc(brand.name)}" fetchpriority="high" decoding="async" />
          <div class="hero-emblem-meta">
            <span>9 Departments</span>
            <span>COD in Pakistan</span>
            <span>Global Zones</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 4 Standalone Curved-Edge Trust Cards -->
    <section class="trust-strip" aria-label="Store commitments">
      <div class="container trust-grid">
        ${trustList.map((it) => `
          <div class="trust-item">
            <span class="trust-icon">${I.get(it.icon, 20)}</span>
            <div><strong>${esc(it.title)}</strong><span>${esc(it.text)}</span></div>
          </div>`).join('')}
      </div>
    </section>

    <!-- 9 Color-Graded Category Sections (2 Complete Rows of 4 Compact Cards Each) -->
    ${bandsHTML}

    <!-- Spotlight: Scent Finder -->
    <section class="spotlight section-emerald">
      <img class="spotlight-bg" src="assets/images/spotlight-perfume.jpg" alt="Moody amber glass perfume flacon" loading="lazy" decoding="async" />
      <div class="spotlight-scrim"></div>
      <div class="container">
        <div class="spotlight-content reveal">
          <span class="eyebrow">${I.get('droplet', 13)} ${esc(T('home.spotPerfumeEyebrow'))}</span>
          <h2>${esc(T('home.spotPerfumeTitle'))}</h2>
          <p>${esc(T('home.spotPerfumeDesc'))}</p>
          <a href="#/scent-finder" class="btn btn-gold">${esc(T('home.spotPerfumeCta'))} ${I.get('arrow-right', 15)}</a>
        </div>
      </div>
    </section>

    <!-- Custom Gift Box Builder -->
    <section class="section section-tint">
      <div class="container split-feature">
        <div class="split-media reveal">
          <img src="assets/images/gift-box.jpg" alt="Curated keepsake gift box with ribbon" loading="lazy" decoding="async" />
        </div>
        <div class="reveal">
          <span class="eyebrow">${I.get('gift', 13)} ${esc(T('home.spotGiftEyebrow'))}</span>
          <h2 class="section-title">${esc(T('home.spotGiftTitle'))}</h2>
          <div class="gold-rule"></div>
          <p style="margin-bottom:24px;max-width:480px;">${esc(T('home.spotGiftDesc'))}</p>
          <div style="display:flex;flex-wrap:wrap;gap:12px;">
            <a href="#/gift-builder" class="btn btn-primary">${esc(T('home.spotGiftCta'))} ${I.get('arrow-right', 15)}</a>
            <a href="#/shop/food-items" class="btn btn-outline">Browse Food Items</a>
          </div>
        </div>
      </div>
    </section>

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

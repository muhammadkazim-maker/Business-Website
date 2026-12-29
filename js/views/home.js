/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Home View
   9-Department Showcase, Featured Highlights, Scent Finder, Gift Builder & Story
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
  const cats = window.DSConfig.categories || [];

  const featured = products.filter((p) => p.isFeatured).slice(0, 8);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const heroTitle = s.heroTitleOverride || T('hero.title');
  const heroSub = s.heroSubtitleOverride || T('hero.subtitle');
  const trustList = T('trust') || [];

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

    <!-- Trust Strip -->
    <section class="trust-strip" aria-label="Store commitments">
      <div class="container trust-grid">
        ${trustList.map((it) => `
          <div class="trust-item">
            <span class="trust-icon">${I.get(it.icon, 20)}</span>
            <div><strong>${esc(it.title)}</strong><span>${esc(it.text)}</span></div>
          </div>`).join('')}
      </div>
    </section>

    <!-- 9 Departments Grid -->
    <section class="section">
      <div class="container">
        <div class="section-head row reveal">
          <div>
            <span class="eyebrow">${esc(T('home.catEyebrow'))}</span>
            <h2 class="section-title">${esc(T('home.catTitle'))}</h2>
            <p class="section-desc">${esc(T('home.catDesc'))}</p>
          </div>
          <a href="#/shop" class="btn-link">Browse All ${I.get('arrow-right', 14)}</a>
        </div>
        <div class="cat-9-grid">
          ${cats.map((c) => `
            <a href="#/shop/${esc(c.id)}" class="cat-card reveal">
              <div class="cat-card-media${c.image ? ' has-img' : ''}" style="--cat-tint:${esc(c.tint)}">
                ${c.image ? `<img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy" decoding="async" />` : I.get(c.icon, 38)}
              </div>
              <div class="cat-card-body">
                <strong>${esc(c.name)}</strong>
                <span>${I.get('arrow-right', 14)}</span>
              </div>
            </a>`).join('')}
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section section-tint">
      <div class="container">
        <div class="section-head row reveal">
          <div>
            <span class="eyebrow">${esc(T('home.bestEyebrow'))}</span>
            <h2 class="section-title">${esc(T('home.bestTitle'))}</h2>
          </div>
          <a href="#/shop" class="btn-link">View Full Catalog ${I.get('arrow-right', 14)}</a>
        </div>
        <div class="product-grid">
          ${featured.map(renderProductCard).join('')}
        </div>
      </div>
    </section>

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

    <!-- Fresh Arrivals -->
    <section class="section">
      <div class="container">
        <div class="section-head row reveal">
          <div>
            <span class="eyebrow">${esc(T('home.newEyebrow'))}</span>
            <h2 class="section-title">${esc(T('home.newTitle'))}</h2>
          </div>
          <a href="#/shop" class="btn-link">See All ${I.get('arrow-right', 14)}</a>
        </div>
        <div class="product-grid">${newArrivals.map(renderProductCard).join('')}</div>
      </div>
    </section>

    <!-- Brand Story -->
    <section class="section section-tint">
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

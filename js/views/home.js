/* ==========================================================================
   Dar & Saffron — Home View (Exact 13-Section Luxury Editorial Order)
   Strict rule: Reviews section (11) hidden when verifiedReviews is empty!
   ========================================================================== */

window.DSViews = window.DSViews || {};

window.DSViews.home = function () {
  const { esc, renderProductCard } = window.DSUI;
  const T = (k, fb) => window.DSI18n.t(k, fb);
  const I = window.DSIcons;
  const products = window.DSStore.getProducts();
  const s = window.DSStore.state;

  const bestSellers = products.filter((p) => p.isFeatured);
  const newArrivals = products.filter((p) => p.isNew);
  const heroTitle = s.heroTitleOverride || T('hero.title');
  const heroSub = s.heroSubtitleOverride || T('hero.subtitle');
  const trustList = T('trust') || [];
  const realReviews = window.DSConfig.verifiedReviews || [];

  return `
    <!-- 1. Full-Screen Editorial Hero -->
    <section class="hero" id="hero">
      <img class="hero-bg" src="assets/images/hero-luxury.jpg" alt="Artisan gourmet pantry paired with fine unbranded amber perfume flacon" />
      <div class="hero-scrim"></div>
      <div class="container hero-content">
        <div class="eyebrow">${I.get('sparkles', 13)} ${esc(T('hero.eyebrow'))}</div>
        <h1 class="hero-title">${esc(heroTitle)}</h1>
        <p class="hero-subtitle">${esc(heroSub)}</p>
        <div class="hero-actions">
          <a href="#/shop/food" class="btn btn-gold">${esc(T('hero.ctaFood'))} ${I.get('arrow-right', 15)}</a>
          <a href="#/shop/perfumes" class="btn btn-outline-light">${esc(T('hero.ctaPerfume'))}</a>
        </div>
      </div>
    </section>

    <!-- 2. Trust Strip (True Claims Only) -->
    <section class="trust-strip" aria-label="Store commitments">
      <div class="container trust-grid">
        ${trustList.map((it) => `
          <div class="trust-item">
            <span class="trust-icon">${I.get(it.icon, 20)}</span>
            <div><strong>${esc(it.title)}</strong><span>${esc(it.text)}</span></div>
          </div>`).join('')}
      </div>
    </section>

    <!-- 3. Split Showcase of Two Worlds -->
    <section class="section">
      <div class="container">
        <div class="section-head center reveal">
          <span class="eyebrow">${esc(T('home.worldsEyebrow'))}</span>
          <h2 class="section-title">${esc(T('home.worldsTitle'))}</h2>
        </div>
        <div class="worlds-grid">
          <a href="#/shop/food" class="world-card food reveal">
            <img src="assets/images/world-food.jpg" alt="Gourmet raw honey, saffron, olive oil, and cardamom on dark olive linen" loading="lazy" />
            <div class="world-card-inner">
              <span class="eyebrow" style="color:var(--color-gold-light);">${esc(T('home.foodWorldEyebrow'))}</span>
              <h3>${esc(T('home.foodWorldTitle'))}</h3>
              <p>${esc(T('home.foodWorldDesc'))}</p>
              <span class="btn btn-outline-light btn-sm">${esc(T('home.foodWorldCta'))} ${I.get('arrow-right', 14)}</span>
            </div>
          </a>
          <a href="#/shop/perfumes" class="world-card perfume reveal">
            <img src="assets/images/world-perfume.jpg" alt="Moody dark-lit minimalist unbranded amber perfume flacon" loading="lazy" />
            <div class="world-card-inner">
              <span class="eyebrow" style="color:var(--color-gold-light);">${esc(T('home.perfumeWorldEyebrow'))}</span>
              <h3>${esc(T('home.perfumeWorldTitle'))}</h3>
              <p>${esc(T('home.perfumeWorldDesc'))}</p>
              <span class="btn btn-outline-light btn-sm">${esc(T('home.perfumeWorldCta'))} ${I.get('arrow-right', 14)}</span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- 4. Shop by Category Tiles -->
    <section class="section section-ivory-deep">
      <div class="container">
        <div class="section-head row reveal">
          <div>
            <span class="eyebrow">${esc(T('home.catEyebrow'))}</span>
            <h2 class="section-title">${esc(T('home.catTitle'))}</h2>
          </div>
          <a href="#/shop" class="btn-link">View Full Collection ${I.get('arrow-right', 14)}</a>
        </div>
        <div class="cat-grid">
          ${window.DSConfig.categories.map((c) => `
            <a href="#/shop/${c.world === 'gifts' ? 'gifts' : c.world === 'perfume' ? 'perfumes' : 'food'}?cat=${c.id}" class="cat-tile reveal">
              <div class="cat-tile-media"><img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy" /></div>
              <span class="cat-tile-name">${esc(c.name)}</span>
            </a>`).join('')}
        </div>
      </div>
    </section>

    <!-- 5. Best Sellers / Signature Highlights Carousel -->
    <section class="section">
      <div class="container">
        <div class="section-head row reveal">
          <div>
            <span class="eyebrow">${esc(T('home.bestEyebrow'))}</span>
            <h2 class="section-title">${esc(T('home.bestTitle'))}</h2>
          </div>
          <div class="carousel-arrows">
            <button type="button" class="carousel-btn" id="bestPrev" aria-label="Previous">${I.get('chevron-left', 18)}</button>
            <button type="button" class="carousel-btn" id="bestNext" aria-label="Next">${I.get('chevron-right', 18)}</button>
          </div>
        </div>
        <div class="carousel-wrap">
          <div class="carousel-track" id="bestCarousel">
            ${bestSellers.map(renderProductCard).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Cinematic Dark Spotlight — Signature Perfume & Scent Finder -->
    <section class="spotlight section-plum">
      <img class="spotlight-bg" src="assets/images/spotlight-perfume.jpg" alt="Moody volcanic stone and unbranded amber glass perfume flacon" loading="lazy" />
      <div class="spotlight-scrim"></div>
      <div class="container">
        <div class="spotlight-content reveal">
          <span class="eyebrow">${I.get('droplet', 13)} ${esc(T('home.perfumeSpotEyebrow'))}</span>
          <h2>${esc(T('home.perfumeSpotTitle'))}</h2>
          <p>${esc(T('home.perfumeSpotDesc'))}</p>
          <a href="#/scent-finder" class="btn btn-gold">${esc(T('home.perfumeSpotCta'))} ${I.get('arrow-right', 15)}</a>
        </div>
      </div>
    </section>

    <!-- 7. Warm Spotlight — Gourmet Food -->
    <section class="spotlight olive-spot section-olive">
      <img class="spotlight-bg" src="assets/images/spotlight-food.jpg" alt="Golden saffron tea poured beside dried figs, pistachios, and raw honey" loading="lazy" />
      <div class="spotlight-scrim"></div>
      <div class="container">
        <div class="spotlight-content reveal">
          <span class="eyebrow">${I.get('leaf', 13)} ${esc(T('home.foodSpotEyebrow'))}</span>
          <h2>${esc(T('home.foodSpotTitle'))}</h2>
          <p>${esc(T('home.foodSpotDesc'))}</p>
          <a href="#/shop/food" class="btn btn-outline-light">${esc(T('home.foodSpotCta'))} ${I.get('arrow-right', 15)}</a>
        </div>
      </div>
    </section>

    <!-- 8. Gift Collections & Gift Box Builder -->
    <section class="section section-ivory-deep">
      <div class="container split-feature">
        <div class="split-media reveal">
          <img src="assets/images/gift-box.jpg" alt="Matte charcoal luxury gift box lined with linen paper, honey, tea tin, and card" loading="lazy" />
        </div>
        <div class="reveal">
          <span class="eyebrow">${I.get('gift', 13)} ${esc(T('home.giftEyebrow'))}</span>
          <h2 class="section-title">${esc(T('home.giftTitle'))}</h2>
          <div class="gold-rule"></div>
          <p style="margin-bottom:24px;max-width:480px;">${esc(T('home.giftDesc'))}</p>
          <div style="display:flex;flex-wrap:wrap;gap:12px;">
            <a href="#/gift-builder" class="btn btn-primary">${esc(T('home.giftBuilderCta'))} ${I.get('arrow-right', 15)}</a>
            <a href="#/shop/gifts" class="btn btn-outline">Ready-Made Hampers</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. New Arrivals -->
    <section class="section">
      <div class="container">
        <div class="section-head row reveal">
          <div>
            <span class="eyebrow">${esc(T('home.newEyebrow'))}</span>
            <h2 class="section-title">${esc(T('home.newTitle'))}</h2>
          </div>
          <a href="#/shop/new" class="btn-link">Explore All New ${I.get('arrow-right', 14)}</a>
        </div>
        <div class="product-grid">
          ${newArrivals.slice(0, 4).map(renderProductCard).join('')}
        </div>
      </div>
    </section>

    <!-- 10. Brand Story -->
    <section class="section section-ivory-deep">
      <div class="container" style="max-width:860px;text-align:center;">
        <div class="reveal">
          <span class="eyebrow">${esc(T('home.storyEyebrow'))}</span>
          <h2 class="section-title" style="margin-bottom:20px;">${esc(T('home.storyTitle'))}</h2>
          <p style="margin-bottom:16px;font-size:1.05rem;">${esc(T('home.storyP1'))}</p>
          <p style="margin-bottom:28px;color:var(--color-muted);">${esc(T('home.storyP2'))}</p>
          <a href="#/about" class="btn-link">${esc(T('home.storyCta'))} ${I.get('arrow-right', 14)}</a>
        </div>
      </div>
    </section>

    <!-- 11. Customer Reviews — STRICTLY HIDDEN until real verified reviews exist -->
    ${realReviews.length ? `
      <section class="section">
        <div class="container">
          <div class="section-head center"><span class="eyebrow">Verified Reviews</span><h2 class="section-title">From Our Customers</h2></div>
          <div class="product-grid">${realReviews.map((r) => `<div class="panel-box"><p>“${esc(r.quote)}”</p><strong style="display:block;margin-top:12px;">${esc(r.author)}</strong></div>`).join('')}</div>
        </div>
      </section>` : ''}

    <!-- 12. Newsletter Signup -->
    <section class="section section-dark">
      <div class="container">
        <div class="newsletter-box reveal">
          <span class="eyebrow">${esc(T('home.newsEyebrow'))}</span>
          <h2 class="section-title">${esc(T('home.newsTitle'))}</h2>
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

window.DSViewHooks = window.DSViewHooks || {};
window.DSViewHooks.home = function () {
  const track = document.getElementById('bestCarousel');
  document.getElementById('bestPrev')?.addEventListener('click', () => track?.scrollBy({ left: -340, behavior: 'smooth' }));
  document.getElementById('bestNext')?.addEventListener('click', () => track?.scrollBy({ left: 340, behavior: 'smooth' }));
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsEmail').value.trim();
    if (!email) return;
    if (!window.DSStore.state.newsletter.includes(email)) {
      window.DSStore.state.newsletter.push(email);
      window.DSStore.emit();
    }
    document.getElementById('newsMsg').textContent = window.DSI18n.t('home.newsSuccess');
    e.target.reset();
  });
};

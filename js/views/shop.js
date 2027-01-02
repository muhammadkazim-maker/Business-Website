/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Clean Luxury Category Pages
   Supports #/shop/{hijab|books|cosmetics|perfumes|food-items|dresses|tabarrukat|bags|banners}
   - Showroom background + category color shade hero
   - Centered curved-edge Heading Box + 2–3 sentence description (no breadcrumb, eyebrow, or pills)
   - Full-width centered product grid (no left Filters sidebar, no redundant filter chips)
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.shop = function (route) {
  const { esc } = window.DSUI;
  const T = (k, fb) => window.DSI18n.t(k, fb);
  const cats = window.DSConfig?.categories || [];
  const rawScope = route?.segments?.[1] || '';
  const activeCat = cats.find((c) => c.id === rawScope) || null;
  if (!activeCat) {
    return `<div class="container section" style="text-align:center;padding:84px 16px;"><p style="color:var(--color-muted);">Redirecting to homepage...</p></div>`;
  }
  const themeKey = activeCat.id;
  const isDarkTheme = ['perfumes', 'tabarrukat', 'bags'].includes(themeKey);
  const title = activeCat.name;
  const desc = activeCat.desc;

  return `
    <div class="shop-page${isDarkTheme ? ' is-dark-cat' : ''}" data-category-theme="${esc(themeKey)}">
      <section class="cat-hero">
        <img class="cat-hero-bg-img" src="assets/images/${themeKey === 'perfumes' ? 'perfumes-showroom-21x9.jpg' : `section-bg-${esc(themeKey)}.jpg`}" alt="" loading="eager" fetchpriority="high" decoding="async" aria-hidden="true" />
        <div class="cat-hero-shade" aria-hidden="true"></div>
        <div class="cat-hero-glow" aria-hidden="true"></div>
        <div class="container cat-hero-inner">
          <div class="cat-hero-box">
            <h1 class="cat-hero-title">${esc(title)}</h1>
          </div>
          <p class="cat-hero-desc">${esc(desc)}</p>
        </div>
      </section>

      <div class="cat-canvas">
        <div class="container shop-centered-wrap">
          <div class="shop-toolbar reveal">
            <span id="shopResultCount" class="shop-result-count"></span>
            <label class="sr-only" for="shopSort">Sort products</label>
            <select id="shopSort" class="cat-sort-select">
              <option value="featured">${esc(T('shop.sort', 'Sort'))}: ${esc(T('shop.sortFeatured', 'Featured'))}</option>
              <option value="price-asc">${esc(T('shop.sortPriceAsc', 'Price: Low to High'))}</option>
              <option value="price-desc">${esc(T('shop.sortPriceDesc', 'Price: High to Low'))}</option>
              <option value="new">${esc(T('shop.sortNew', 'Newest Arrivals'))}</option>
            </select>
          </div>
          <div class="product-grid shop-prod-grid" id="shopGrid"></div>
        </div>
      </div>
    </div>`;
};

window.DSViewHooks.shop = function (route) {
  const { esc, renderProductCard } = window.DSUI;
  const Cur = window.DSI18n;
  const T = (k, fb) => window.DSI18n.t(k, fb);
  const products = window.DSStore.getProducts();
  const scope = route?.segments?.[1] || '';
  const activeCat = (window.DSConfig?.categories || []).find((c) => c.id === scope) || null;
  if (!activeCat) {
    window.DSRouter?.go?.('/');
    return;
  }
  const b = window.DSStore.getBrand();
  document.title = `${activeCat.name} · ${b.name}`;

  function apply() {
    try {
      const sort = document.getElementById('shopSort')?.value || 'featured';
      let list = products.filter((p) => p && Array.isArray(p.variants) && p.variants.length && p.category === activeCat.id);

      if (sort === 'price-asc') list.sort((a, b) => Cur.getVariantPrice(a.variants[0]) - Cur.getVariantPrice(b.variants[0]));
      if (sort === 'price-desc') list.sort((a, b) => Cur.getVariantPrice(b.variants[0]) - Cur.getVariantPrice(a.variants[0]));
      if (sort === 'new') list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));

      const cnt = document.getElementById('shopResultCount');
      if (cnt) cnt.textContent = `Showing ${list.length} item${list.length === 1 ? '' : 's'}`;

      const grid = document.getElementById('shopGrid');
      if (grid) {
        grid.innerHTML = list.length
          ? list.map((p) => renderProductCard(p, true)).join('')
          : `<div class="cat-empty-state">
              <div class="cat-empty-icon">${window.DSIcons.get(activeCat?.icon || 'search', 28)}</div>
              <h3>${esc(T('shop.noResults', 'No items available yet'))}</h3>
              <p>${esc(T('shop.noResultsDesc', 'Please check back soon as new arrivals are added to this collection.'))}</p>
            </div>`;
      }
      window.DSApp?.initScrollReveal?.();
    } catch (err) {
      console.error('Shop category render error recovered:', err);
    }
  }

  document.getElementById('shopSort')?.addEventListener('change', apply);
  apply();
};

/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Individually Color-Themed Category Pages
   Supports #/shop and #/shop/{hijab|books|cosmetics|perfumes|food-items|dresses|tabarrukat|bags|banners}
   Each page receives data-category-theme="<slug>" driving its full palette.
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.shop = function (route) {
  const { esc } = window.DSUI;
  const T = (k, fb) => window.DSI18n.t(k, fb);
  const Cur = window.DSI18n;
  const I = window.DSIcons;
  const products = window.DSStore.getProducts();
  const cats = window.DSConfig?.categories || [];
  const rawScope = route?.segments?.[1] || 'all';
  const activeCat = cats.find((c) => c.id === rawScope) || null;
  const themeKey = activeCat ? activeCat.id : 'all';
  const isDarkTheme = ['perfumes', 'tabarrukat', 'bags'].includes(themeKey);

  const HIGHLIGHTS = {
    all: '9 Flagship Departments',
    hijab: 'Breathable Chiffon & Silk',
    books: 'Hardcover & Gift Editions',
    cosmetics: 'Gentle Botanical Care',
    perfumes: 'Extrait & Attar Oils',
    'food-items': 'Small-Batch Harvest',
    dresses: 'Tailored Modest Wear',
    tabarrukat: 'Heritage Keepsakes',
    bags: 'Structured Everyday Carry',
    banners: 'Velvet & Custom Decor'
  };

  const EYEBROWS = {
    all: 'Full Storefront',
    hijab: '01 · Modest Drapes',
    books: '02 · Library & Gifts',
    cosmetics: '03 · Botanical Beauty',
    perfumes: '04 · Fine Apothecary',
    'food-items': '05 · Gourmet Pantry',
    dresses: '06 · Couture & Daily',
    tabarrukat: '07 · Sacred Keepsakes',
    bags: '08 · Leather & Carry',
    banners: '09 · Ceremonial Decor'
  };

  const title = activeCat ? activeCat.name : T('shop.allTitle', 'All Collections');
  const desc = activeCat ? activeCat.desc : 'Browse all 9 curated departments of Mahdi Flourish Collection — Faith • Elegance • Quality.';
  const scopedItems = products.filter((p) => p && (!activeCat || p.category === activeCat.id));
  const scopedBrands = [...new Set(scopedItems.map((p) => p.brand).filter(Boolean))];
  const prices = products.flatMap((p) => (p?.variants || []).map((v) => Cur.getVariantPrice(v)));
  const step = Cur.getCurrency().code === 'PKR' ? 500 : 5;
  const maxRaw = prices.length ? Math.max(...prices) : 10000;
  const maxAll = Math.ceil((maxRaw * 1.05) / step) * step;

  return `
    <div class="shop-page${isDarkTheme ? ' is-dark-cat' : ''}" data-category-theme="${esc(themeKey)}">
      <section class="cat-hero">
        ${activeCat ? `<img class="cat-hero-bg-blur" src="assets/images/section-bg-${esc(themeKey)}.jpg" alt="" decoding="async" aria-hidden="true" /><img class="cat-hero-bg-img" src="assets/images/section-bg-${esc(themeKey)}.jpg" alt="" fetchpriority="high" decoding="async" aria-hidden="true" />` : ''}
        <div class="cat-hero-shade" aria-hidden="true"></div>
        <div class="cat-hero-glow" aria-hidden="true"></div>
        <div class="container cat-hero-inner">
          <nav class="cat-breadcrumb" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span aria-hidden="true">/</span>
            ${activeCat ? `<a href="#/shop">Shop</a><span aria-hidden="true">/</span><span class="current" aria-current="page">${esc(title)}</span>` : `<span class="current" aria-current="page">All Collections</span>`}
          </nav>
          <span class="cat-hero-eyebrow">${esc(EYEBROWS[themeKey] || 'Department')}</span>
          <h1 class="cat-hero-title">${esc(title)}</h1>
          <p class="cat-hero-desc">${esc(desc)}</p>
          <div class="cat-hero-pills">
            <span class="cat-meta-pill">${I.get('sparkles', 13)} ${scopedItems.length} Curated Items</span>
            <span class="cat-meta-pill">${I.get('truck', 13)} Nationwide COD</span>
            <span class="cat-meta-pill">${I.get(activeCat?.icon || 'grid', 13)} ${esc(HIGHLIGHTS[themeKey] || 'Curated Selection')}</span>
          </div>
        </div>
      </section>

      <div class="cat-canvas">
        <div class="container shop-layout">
          <aside class="filter-panel" id="filterPanel" aria-label="Product filters">
            <div class="filter-panel-head">
              <strong class="filter-panel-title">${esc(T('shop.filters', 'Filters'))}</strong>
              <button type="button" class="filter-reset-inline" id="sidebarResetBtn">Reset</button>
              <button type="button" class="icon-action filter-close-mobile mobile-only" id="closeFilterMobile" aria-label="Close filters">${I.get('x', 20)}</button>
            </div>

            <div class="filter-group">
              <h4>${esc(T('shop.category', 'Category'))}</h4>
              <div class="check-list">
                ${cats.map((c) => `<label class="check-row"><input type="checkbox" data-f-cat="${esc(c.id)}" ${themeKey === c.id ? 'checked' : ''} /> <span>${esc(c.name)}</span></label>`).join('')}
              </div>
            </div>

            <div class="filter-group">
              <h4>${esc(T('shop.priceMax', 'Max Price'))}: <span id="priceMaxLabel" class="tabular">${esc(Cur.formatAmount(maxAll))}</span></h4>
              <input type="range" class="cat-range" id="fPriceMax" min="0" max="${maxAll}" step="${step}" value="${maxAll}" />
              <div class="cat-range-scale tabular"><span>${esc(Cur.formatAmount(0))}</span><span>${esc(Cur.formatAmount(maxAll))}</span></div>
            </div>

            ${scopedBrands.length ? `
              <div class="filter-group">
                <h4>${esc(T('shop.brand', 'Brand'))}</h4>
                <div class="check-list">
                  ${scopedBrands.map((b) => `<label class="check-row"><input type="checkbox" data-f-brand="${esc(b)}" /> <span>${esc(b)}</span></label>`).join('')}
                </div>
              </div>` : ''}

            <div class="filter-group filter-group-last">
              <h4>Availability</h4>
              <label class="check-row"><input type="checkbox" id="fInStock" /> <span>${esc(T('shop.inStockOnly', 'In Stock Only'))}</span></label>
            </div>

            <button type="button" class="cat-apply-btn mobile-only" id="applyFilterMobile">Show Results</button>
          </aside>

          <div class="shop-main-col">
            <div class="shop-toolbar">
              <div class="shop-toolbar-left">
                <button type="button" class="cat-mobile-filter-btn mobile-only" id="openFilterMobile">${I.get('sliders', 15)} ${esc(T('shop.filters', 'Filters'))}</button>
                <span id="shopResultCount" class="shop-result-count"></span>
              </div>
              <label class="sr-only" for="shopSort">Sort products</label>
              <select id="shopSort" class="cat-sort-select">
                <option value="featured">${esc(T('shop.sort', 'Sort'))}: ${esc(T('shop.sortFeatured', 'Featured'))}</option>
                <option value="price-asc">${esc(T('shop.sortPriceAsc', 'Price: Low to High'))}</option>
                <option value="price-desc">${esc(T('shop.sortPriceDesc', 'Price: High to Low'))}</option>
                <option value="new">${esc(T('shop.sortNew', 'Newest Arrivals'))}</option>
              </select>
            </div>
            <div class="chip-row" id="activeChips"></div>
            <div class="product-grid shop-prod-grid" id="shopGrid"></div>
          </div>
        </div>
      </div>
    </div>`;
};

window.DSViewHooks.shop = function (route) {
  const { esc, renderProductCard, getCat } = window.DSUI;
  const Cur = window.DSI18n;
  const T = (k, fb) => window.DSI18n.t(k, fb);
  const products = window.DSStore.getProducts();
  const maxInput = document.getElementById('fPriceMax');
  const defaultMax = Number(maxInput?.max || 999999);
  const panel = document.getElementById('filterPanel');
  const scope = route?.segments?.[1] || 'all';
  const activeCat = (window.DSConfig?.categories || []).find((c) => c.id === scope) || null;
  if (activeCat) {
    const b = window.DSStore.getBrand();
    document.title = `${activeCat.name} · ${b.name}`;
  }

  document.getElementById('openFilterMobile')?.addEventListener('click', () => {
    panel?.classList.add('mobile-open');
    document.body.classList.add('no-scroll');
  });
  const closeDrawer = () => {
    panel?.classList.remove('mobile-open');
    document.body.classList.remove('no-scroll');
  };
  document.getElementById('closeFilterMobile')?.addEventListener('click', closeDrawer);
  document.getElementById('applyFilterMobile')?.addEventListener('click', closeDrawer);

  const getChecked = (attr) => [...document.querySelectorAll(`[${attr}]:checked`)].map((el) => el.getAttribute(attr));

  function resetAllFilters() {
    document.querySelectorAll('#filterPanel input[type="checkbox"]').forEach((c) => {
      const catId = c.getAttribute('data-f-cat');
      c.checked = Boolean(activeCat && catId === activeCat.id);
    });
    if (maxInput) maxInput.value = String(defaultMax);
    apply();
  }

  document.getElementById('sidebarResetBtn')?.addEventListener('click', resetAllFilters);

  function apply() {
    try {
      const cats = getChecked('data-f-cat');
      const brands = getChecked('data-f-brand');
      const inStock = Boolean(document.getElementById('fInStock')?.checked);
      const maxPrice = Number(maxInput?.value || defaultMax);
      const sort = document.getElementById('shopSort')?.value || 'featured';
      const maxLbl = document.getElementById('priceMaxLabel');
      if (maxLbl) maxLbl.textContent = Cur.formatAmount(maxPrice);

      let list = products.filter((p) => {
        if (!p || !Array.isArray(p.variants) || !p.variants.length) return false;
        if (cats.length && !cats.includes(p.category)) return false;
        if (brands.length && !brands.includes(p.brand)) return false;
        if (inStock && (p.stock || 0) <= 0) return false;
        const minVar = Math.min(...p.variants.map((v) => Cur.getVariantPrice(v)));
        if (minVar > maxPrice) return false;
        return true;
      });

      if (sort === 'price-asc') list.sort((a, b) => Cur.getVariantPrice(a.variants[0]) - Cur.getVariantPrice(b.variants[0]));
      if (sort === 'price-desc') list.sort((a, b) => Cur.getVariantPrice(b.variants[0]) - Cur.getVariantPrice(a.variants[0]));
      if (sort === 'new') list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));

      const cnt = document.getElementById('shopResultCount');
      if (cnt) cnt.textContent = `Showing ${list.length} item${list.length === 1 ? '' : 's'}`;

      const chips = [];
      cats.forEach((v) => chips.push({ label: getCat(v).name, clear: () => { const el = document.querySelector(`[data-f-cat="${v}"]`); if (el) el.checked = false; } }));
      brands.forEach((v) => chips.push({ label: v, clear: () => { const el = document.querySelector(`[data-f-brand="${v}"]`); if (el) el.checked = false; } }));
      if (inStock) chips.push({ label: 'In stock', clear: () => { const el = document.getElementById('fInStock'); if (el) el.checked = false; } });
      if (maxPrice < defaultMax) chips.push({ label: `Under ${Cur.formatAmount(maxPrice)}`, clear: () => { if (maxInput) maxInput.value = String(defaultMax); } });

      const chipRow = document.getElementById('activeChips');
      if (chipRow) {
        chipRow.innerHTML = chips.length
          ? chips.map((c, idx) => `<button type="button" class="chip cat-chip" data-chip-idx="${idx}">${esc(c.label)} ${window.DSIcons.get('x', 12)}</button>`).join('') +
            `<button type="button" class="cat-clear-link" id="clearAllFilters">${esc(T('shop.clearAll', 'Clear all'))}</button>`
          : '';
        chipRow.querySelectorAll('[data-chip-idx]').forEach((b) => b.addEventListener('click', () => { chips[Number(b.dataset.chipIdx)]?.clear(); apply(); }));
        document.getElementById('clearAllFilters')?.addEventListener('click', resetAllFilters);
      }

      const grid = document.getElementById('shopGrid');
      if (grid) {
        grid.innerHTML = list.length
          ? list.map((p) => renderProductCard(p, true)).join('')
          : `<div class="cat-empty-state">
              <div class="cat-empty-icon">${window.DSIcons.get(activeCat?.icon || 'search', 28)}</div>
              <h3>${esc(T('shop.noResults', 'No matching items found'))}</h3>
              <p>${esc(T('shop.noResultsDesc', 'Try clearing one or more filters to explore more from this collection.'))}</p>
              <button type="button" class="cat-reset-btn" id="emptyResetBtn">Reset Filters</button>
            </div>`;
        document.getElementById('emptyResetBtn')?.addEventListener('click', resetAllFilters);
      }
    } catch (err) {
      console.error('Shop filter error recovered:', err);
    }
  }

  document.querySelectorAll('#filterPanel input, #shopSort').forEach((el) => {
    el.addEventListener('input', apply);
    el.addEventListener('change', apply);
  });
  apply();
};

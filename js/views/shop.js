/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Unified Shop View Across All 9 Categories
   Supports #/shop and #/shop/{hijab|books|cosmetics|perfumes|food-items|dresses|tabarrukat|bags|banners}
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.shop = function (route) {
  const { esc } = window.DSUI;
  const T = (k) => window.DSI18n.t(k);
  const Cur = window.DSI18n;
  const I = window.DSIcons;
  const products = window.DSStore.getProducts();
  const cats = window.DSConfig.categories || [];
  const scope = route?.segments?.[1] || 'all';
  const activeCat = cats.find((c) => c.id === scope) || null;
  const title = activeCat ? activeCat.name : T('shop.allTitle');
  const desc = activeCat ? activeCat.desc : 'Browse all 9 departments of Mahdi Flourish Collection — Faith • Elegance • Quality.';

  const scopedBrands = [...new Set(products.filter((p) => !activeCat || p.category === activeCat.id).map((p) => p.brand).filter(Boolean))];
  const prices = products.flatMap((p) => (p.variants || []).map((v) => Cur.getVariantPrice(v)));
  const step = Cur.getCurrency().code === 'PKR' ? 500 : 5;
  const maxRaw = prices.length ? Math.max(...prices) : 10000;
  const maxAll = Math.ceil((maxRaw * 1.05) / step) * step;

  return `
    <div class="page-banner">
      <div class="container">
        <span class="eyebrow" style="color:var(--color-gold-light);">${activeCat ? 'Department' : 'Full Storefront'}</span>
        <h1>${esc(title)}</h1>
        <p>${esc(desc)}</p>
      </div>
    </div>

    <div class="container shop-layout">
      <aside class="filter-panel" id="filterPanel" aria-label="Product filters">
        <div style="display:flex;justify-content:space-between;align-items:center;" class="mobile-only">
          <strong style="font-family:var(--font-display);font-size:1.45rem;">${esc(T('shop.filters'))}</strong>
          <button type="button" class="icon-action" id="closeFilterMobile">${I.get('x', 20)}</button>
        </div>

        <div class="filter-group">
          <h4>${esc(T('shop.category'))}</h4>
          <div class="check-list">
            ${cats.map((c) => `<label class="check-row"><input type="checkbox" data-f-cat="${c.id}" ${scope === c.id ? 'checked' : ''} /> ${esc(c.name)}</label>`).join('')}
          </div>
        </div>

        <div class="filter-group">
          <h4>${esc(T('shop.priceMax'))}: <span id="priceMaxLabel" class="tabular">${esc(Cur.formatAmount(maxAll))}</span></h4>
          <input type="range" id="fPriceMax" min="0" max="${maxAll}" step="${step}" value="${maxAll}" style="width:100%;accent-color:var(--color-emerald);" />
        </div>

        ${scopedBrands.length ? `
          <div class="filter-group">
            <h4>${esc(T('shop.brand'))}</h4>
            <div class="check-list">
              ${scopedBrands.map((b) => `<label class="check-row"><input type="checkbox" data-f-brand="${esc(b)}" /> ${esc(b)}</label>`).join('')}
            </div>
          </div>` : ''}

        <div class="filter-group">
          <h4>Availability</h4>
          <label class="check-row"><input type="checkbox" id="fInStock" /> ${esc(T('shop.inStockOnly'))}</label>
        </div>

        <button type="button" class="btn btn-primary mobile-only" id="applyFilterMobile">Show Results</button>
      </aside>

      <div>
        <div class="shop-toolbar">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" class="btn btn-outline btn-sm mobile-only" id="openFilterMobile">${I.get('sliders', 15)} ${esc(T('shop.filters'))}</button>
            <span id="shopResultCount" style="font-size:var(--text-sm);color:var(--color-muted);"></span>
          </div>
          <select id="shopSort" class="select" style="width:auto;min-width:190px;min-height:40px;">
            <option value="featured">${esc(T('shop.sort'))}: ${esc(T('shop.sortFeatured'))}</option>
            <option value="price-asc">${esc(T('shop.sortPriceAsc'))}</option>
            <option value="price-desc">${esc(T('shop.sortPriceDesc'))}</option>
            <option value="new">${esc(T('shop.sortNew'))}</option>
          </select>
        </div>
        <div class="chip-row" id="activeChips"></div>
        <div class="product-grid" id="shopGrid"></div>
      </div>
    </div>`;
};

window.DSViewHooks.shop = function () {
  const { esc, renderProductCard, getCat } = window.DSUI;
  const Cur = window.DSI18n;
  const T = (k) => window.DSI18n.t(k);
  const products = window.DSStore.getProducts();
  const maxInput = document.getElementById('fPriceMax');
  const defaultMax = Number(maxInput?.max || 999999);
  const panel = document.getElementById('filterPanel');

  document.getElementById('openFilterMobile')?.addEventListener('click', () => panel?.classList.add('mobile-open'));
  document.getElementById('closeFilterMobile')?.addEventListener('click', () => panel?.classList.remove('mobile-open'));
  document.getElementById('applyFilterMobile')?.addEventListener('click', () => panel?.classList.remove('mobile-open'));

  const getChecked = (attr) => [...document.querySelectorAll(`[${attr}]:checked`)].map((el) => el.getAttribute(attr));

  function apply() {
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
    if (cnt) cnt.textContent = `${list.length} item${list.length === 1 ? '' : 's'}`;

    const chips = [];
    cats.forEach((v) => chips.push({ label: getCat(v).name, clear: () => { const el = document.querySelector(`[data-f-cat="${v}"]`); if (el) el.checked = false; } }));
    brands.forEach((v) => chips.push({ label: v, clear: () => { const el = document.querySelector(`[data-f-brand="${v}"]`); if (el) el.checked = false; } }));
    if (inStock) chips.push({ label: 'In stock', clear: () => { const el = document.getElementById('fInStock'); if (el) el.checked = false; } });
    if (maxPrice < defaultMax) chips.push({ label: `Under ${Cur.formatAmount(maxPrice)}`, clear: () => { if (maxInput) maxInput.value = defaultMax; } });

    const chipRow = document.getElementById('activeChips');
    if (chipRow) {
      chipRow.innerHTML = chips.length
        ? chips.map((c, idx) => `<button type="button" class="chip" data-chip-idx="${idx}">${esc(c.label)} ${window.DSIcons.get('x', 12)}</button>`).join('') +
          `<button type="button" class="btn-link" id="clearAllFilters" style="font-size:0.72rem;">${esc(T('shop.clearAll'))}</button>`
        : '';
      chipRow.querySelectorAll('[data-chip-idx]').forEach((b) => b.addEventListener('click', () => { chips[b.dataset.chipIdx]?.clear(); apply(); }));
      document.getElementById('clearAllFilters')?.addEventListener('click', () => {
        document.querySelectorAll('#filterPanel input[type="checkbox"]').forEach((c) => { c.checked = false; });
        if (maxInput) maxInput.value = defaultMax;
        apply();
      });
    }

    const grid = document.getElementById('shopGrid');
    if (grid) {
      grid.innerHTML = list.length
        ? list.map(renderProductCard).join('')
        : `<div class="panel-box" style="grid-column:1/-1;text-align:center;padding:56px 24px;">
            <h3 style="font-size:1.7rem;margin-bottom:8px;">${esc(T('shop.noResults'))}</h3>
            <p style="font-size:var(--text-sm);color:var(--color-muted);margin-bottom:20px;">${esc(T('shop.noResultsDesc'))}</p>
            <a href="#/shop" class="btn btn-primary">${esc(T('shop.clearAll'))}</a>
          </div>`;
    }
  }

  document.querySelectorAll('#filterPanel input, #shopSort').forEach((el) => {
    el.addEventListener('input', apply);
    el.addEventListener('change', apply);
  });
  apply();
};

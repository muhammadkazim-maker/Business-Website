/* ==========================================================================
   Dar & Saffron — Shop & Category View (Full Food & Perfume Filters + Chips)
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.shop = function (route) {
  const { esc, renderProductCard } = window.DSUI;
  const T = (k) => window.DSI18n.t(k);
  const Cur = window.DSI18n;
  const I = window.DSIcons;
  const products = window.DSStore.getProducts();

  const scope = route.segments[1] || 'all'; // food | perfumes | gifts | new | offers | all
  const qCat = route.query.get('cat') || '';

  const bannerMeta = {
    all: { cls: '', title: T('shop.allTitle'), desc: 'Explore small-batch gourmet pantry provisions, curated branded perfumes, and bespoke gift hampers.' },
    food: { cls: 'olive', title: T('shop.foodTitle'), desc: 'Raw honeys, single-origin spices, ceremonial teas, cold-pressed oils, and artisan dates with full ingredient details.' },
    perfumes: { cls: 'plum', title: T('shop.perfumesTitle'), desc: 'Authentic fragrances with scent pyramids, sample vials, and transparent placeholder labels where official brand photos are pending.' },
    gifts: { cls: '', title: T('shop.giftsTitle'), desc: 'Thoughtfully composed keepsake boxes uniting fine taste and fragrance.' },
    new: { cls: '', title: T('shop.newTitle'), desc: 'Freshly added seasonal harvests and newly curated fragrance editions.' },
    offers: { cls: '', title: T('shop.offersTitle'), desc: 'Curated bundles and seasonal savings across our pantry and perfumery.' }
  };
  const bm = bannerMeta[scope] || bannerMeta.all;

  const brands = [...new Set(products.map((p) => p.brand))];
  const genders = [...new Set(products.map((p) => p.perfumeMeta?.gender).filter(Boolean))];
  const families = [...new Set(products.map((p) => p.perfumeMeta?.family).filter(Boolean))];
  const volumes = [...new Set(products.flatMap((p) => p.world === 'perfume' ? p.variants.map((v) => v.label.split(' ')[0]) : []))];
  const dietary = [...new Set(products.flatMap((p) => p.dietary || []))];

  const step = Cur.getCurrency().code === 'PKR' ? 500 : 5;
  const maxRaw = Math.max(...products.flatMap((p) => p.variants.map((v) => Cur.getVariantPrice(v))));
  const maxAll = Math.ceil((maxRaw * 1.05) / step) * step;

  return `
    <div class="page-top-space">
      <div class="page-banner ${bm.cls}">
        <div class="container">
          <span class="eyebrow" style="color:var(--color-gold-light);">${esc(scope.toUpperCase())}</span>
          <h1>${esc(bm.title)}</h1>
          <p>${esc(bm.desc)}</p>
        </div>
      </div>

      <div class="container shop-layout">
        <aside class="filter-panel" id="filterPanel" aria-label="Product filters">
          <div style="display:flex;justify-content:space-between;align-items:center;" class="mobile-only">
            <strong style="font-family:var(--font-display);font-size:1.5rem;">${esc(T('shop.filters'))}</strong>
            <button type="button" class="icon-action" id="closeFilterMobile">${I.get('x', 20)}</button>
          </div>

          <div class="filter-group">
            <h4>${esc(T('shop.category'))}</h4>
            <div class="check-list">
              ${window.DSConfig.categories.map((c) => `
                <label class="check-row"><input type="checkbox" data-f-cat="${c.id}" ${qCat === c.id ? 'checked' : ''} /> ${esc(c.name)}</label>`).join('')}
            </div>
          </div>

          <div class="filter-group">
            <h4>${esc(T('shop.priceMax'))}: <span id="priceMaxLabel" class="tabular">${esc(Cur.formatAmount(maxAll))}</span></h4>
            <input type="range" id="fPriceMax" min="0" max="${maxAll}" step="${Cur.getCurrency().code === 'PKR' ? 500 : 5}" value="${maxAll}" style="width:100%;accent-color:var(--color-charcoal);" />
          </div>

          <div class="filter-group">
            <h4>${esc(T('shop.brand'))}</h4>
            <div class="check-list">
              ${brands.map((b) => `<label class="check-row"><input type="checkbox" data-f-brand="${esc(b)}" /> ${esc(b)}</label>`).join('')}
            </div>
          </div>

          <div class="filter-group">
            <h4>Availability</h4>
            <label class="check-row"><input type="checkbox" id="fInStock" /> ${esc(T('shop.inStockOnly'))}</label>
          </div>

          ${(scope === 'perfumes' || scope === 'all') ? `
            <div class="filter-group">
              <h4>${esc(T('shop.gender'))}</h4>
              <div class="check-list">${genders.map((g) => `<label class="check-row"><input type="checkbox" data-f-gender="${esc(g)}" /> ${esc(g)}</label>`).join('')}</div>
            </div>
            <div class="filter-group">
              <h4>${esc(T('shop.scentFamily'))}</h4>
              <div class="check-list">${families.map((f) => `<label class="check-row"><input type="checkbox" data-f-family="${esc(f)}" /> ${esc(f)}</label>`).join('')}</div>
            </div>
            <div class="filter-group">
              <h4>${esc(T('shop.volume'))}</h4>
              <div class="check-list">${volumes.map((v) => `<label class="check-row"><input type="checkbox" data-f-vol="${esc(v)}" /> ${esc(v)}</label>`).join('')}</div>
            </div>` : ''}

          ${(scope === 'food' || scope === 'gifts' || scope === 'all') ? `
            <div class="filter-group">
              <h4>${esc(T('shop.dietary'))}</h4>
              <div class="check-list">${dietary.map((d) => `<label class="check-row"><input type="checkbox" data-f-diet="${esc(d)}" /> ${esc(d)}</label>`).join('')}</div>
            </div>` : ''}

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
      </div>
    </div>`;
};

window.DSViewHooks.shop = function (route) {
  const { esc, renderProductCard } = window.DSUI;
  const Cur = window.DSI18n;
  const T = (k) => window.DSI18n.t(k);
  const products = window.DSStore.getProducts();
  const scope = route.segments[1] || 'all';
  const maxInput = document.getElementById('fPriceMax');
  const defaultMax = Number(maxInput?.max || 999999);

  const panel = document.getElementById('filterPanel');
  document.getElementById('openFilterMobile')?.addEventListener('click', () => panel.classList.add('mobile-open'));
  document.getElementById('closeFilterMobile')?.addEventListener('click', () => panel.classList.remove('mobile-open'));
  document.getElementById('applyFilterMobile')?.addEventListener('click', () => panel.classList.remove('mobile-open'));

  function getChecked(attr) {
    return [...document.querySelectorAll(`[${attr}]:checked`)].map((el) => el.getAttribute(attr));
  }

  function apply() {
    const cats = getChecked('data-f-cat');
    const brands = getChecked('data-f-brand');
    const genders = getChecked('data-f-gender');
    const families = getChecked('data-f-family');
    const vols = getChecked('data-f-vol');
    const diets = getChecked('data-f-diet');
    const inStock = Boolean(document.getElementById('fInStock')?.checked);
    const maxPrice = Number(maxInput?.value || defaultMax);
    const sort = document.getElementById('shopSort')?.value || 'featured';
    document.getElementById('priceMaxLabel').textContent = Cur.formatAmount(maxPrice);

    let list = products.filter((p) => {
      if (scope === 'food' && p.world !== 'food') return false;
      if (scope === 'perfumes' && p.world !== 'perfume') return false;
      if (scope === 'gifts' && p.world !== 'gifts') return false;
      if (scope === 'new' && !p.isNew) return false;
      if (scope === 'offers' && !p.onOffer) return false;
      if (cats.length && !cats.includes(p.category)) return false;
      if (brands.length && !brands.includes(p.brand)) return false;
      if (inStock && p.stock <= 0) return false;
      if (genders.length && !genders.includes(p.perfumeMeta?.gender)) return false;
      if (families.length && !families.includes(p.perfumeMeta?.family)) return false;
      if (vols.length && !p.variants.some((v) => vols.some((vv) => v.label.startsWith(vv)))) return false;
      if (diets.length && !diets.some((d) => (p.dietary || []).includes(d))) return false;
      if (Math.min(...p.variants.map((v) => Cur.getVariantPrice(v))) > maxPrice) return false;
      return true;
    });

    if (sort === 'price-asc') list.sort((a, b) => Cur.getVariantPrice(a.variants[0]) - Cur.getVariantPrice(b.variants[0]));
    if (sort === 'price-desc') list.sort((a, b) => Cur.getVariantPrice(b.variants[0]) - Cur.getVariantPrice(a.variants[0]));
    if (sort === 'new') list.sort((a, b) => Number(b.isNew) - Number(a.isNew));

    document.getElementById('shopResultCount').textContent = `${list.length} item${list.length === 1 ? '' : 's'}`;

    /* Removable filter chips */
    const chips = [];
    cats.forEach((v) => chips.push({ label: v, clear: () => { const el = document.querySelector(`[data-f-cat="${v}"]`); if (el) el.checked = false; } }));
    brands.forEach((v) => chips.push({ label: v, clear: () => { const el = document.querySelector(`[data-f-brand="${v}"]`); if (el) el.checked = false; } }));
    genders.forEach((v) => chips.push({ label: v, clear: () => { const el = document.querySelector(`[data-f-gender="${v}"]`); if (el) el.checked = false; } }));
    families.forEach((v) => chips.push({ label: v, clear: () => { const el = document.querySelector(`[data-f-family="${v}"]`); if (el) el.checked = false; } }));
    vols.forEach((v) => chips.push({ label: v, clear: () => { const el = document.querySelector(`[data-f-vol="${v}"]`); if (el) el.checked = false; } }));
    diets.forEach((v) => chips.push({ label: v, clear: () => { const el = document.querySelector(`[data-f-diet="${v}"]`); if (el) el.checked = false; } }));
    if (inStock) chips.push({ label: 'In stock', clear: () => { document.getElementById('fInStock').checked = false; } });
    if (maxPrice < defaultMax) chips.push({ label: `Under ${Cur.formatAmount(maxPrice)}`, clear: () => { maxInput.value = defaultMax; } });

    const chipRow = document.getElementById('activeChips');
    chipRow.innerHTML = chips.length
      ? chips.map((c, idx) => `<button type="button" class="chip" data-chip-idx="${idx}">${esc(c.label)} ${window.DSIcons.get('x', 12)}</button>`).join('') +
        `<button type="button" class="btn-link" id="clearAllFilters" style="font-size:0.72rem;background:none;border:none;border-bottom:1px solid var(--color-gold);cursor:pointer;">${esc(T('shop.clearAll'))}</button>`
      : '';
    chipRow.querySelectorAll('[data-chip-idx]').forEach((b) => b.addEventListener('click', () => { chips[b.dataset.chipIdx].clear(); apply(); }));
    document.getElementById('clearAllFilters')?.addEventListener('click', () => {
      document.querySelectorAll('#filterPanel input[type="checkbox"]').forEach((c) => { c.checked = false; });
      if (maxInput) maxInput.value = defaultMax;
      apply();
    });

    const grid = document.getElementById('shopGrid');
    grid.innerHTML = list.length
      ? list.map(renderProductCard).join('')
      : `<div class="panel-box" style="grid-column:1/-1;text-align:center;padding:64px 24px;">
          <h3 style="font-size:1.75rem;margin-bottom:8px;">${esc(T('shop.noResults'))}</h3>
          <p style="font-size:var(--text-sm);color:var(--color-muted);margin-bottom:20px;">${esc(T('shop.noResultsDesc'))}</p>
          <a href="#/shop" class="btn btn-primary">${esc(T('shop.clearAll'))}</a>
        </div>`;
  }

  document.querySelectorAll('#filterPanel input, #shopSort').forEach((el) => el.addEventListener('input', apply));
  document.querySelectorAll('#filterPanel input, #shopSort').forEach((el) => el.addEventListener('change', apply));
  apply();
};

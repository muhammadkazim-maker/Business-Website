/* ==========================================================================
   Dar & Saffron — Product Detail Page (Gallery Zoom, Scent Pyramid, Nutrition,
   Allergens, Stock Alerts, Sticky Mobile Buy Bar, Related & Recently Viewed)
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.product = function (route) {
  const { esc, renderPerfumePlaceholder, renderProductCard } = window.DSUI;
  const Cur = window.DSI18n;
  const T = (k) => window.DSI18n.t(k);
  const I = window.DSIcons;
  const slug = route.segments[1];
  const p = window.DSStore.getProductBySlug(slug);
  if (!p) return window.DSViews.notFound();

  window.DSStore.markViewed(p.id);
  const s = window.DSStore.state;
  const ctry = window.DSStore.getCountries()[s.country] || window.DSStore.getCountries().PK;
  const restricted = (p.restrictedCountries || []).includes(s.country);
  const isPerfume = p.world === 'perfume';
  const wished = s.wishlist.includes(p.id);
  const v0 = p.variants[0];
  const gallery = p.gallery && p.gallery.length ? p.gallery : (p.image ? [p.image] : []);

  const related = window.DSStore.getProducts().filter((x) => x.id !== p.id && (x.world === p.world || x.category === p.category)).slice(0, 4);
  const recent = s.recentlyViewed.filter((id) => id !== p.id).map((id) => window.DSStore.getProductById(id)).filter(Boolean).slice(0, 4);

  return `
    <div class="page-top-space">
      <div class="container">
        <nav style="font-size:0.76rem;color:var(--color-muted);padding-top:24px;" aria-label="Breadcrumb">
          <a href="#/">Home</a> / <a href="#/shop/${p.world === 'perfume' ? 'perfumes' : p.world === 'gifts' ? 'gifts' : 'food'}">${isPerfume ? 'Perfumes' : p.world === 'gifts' ? 'Gifts' : 'Food & Beverages'}</a> / <span style="color:var(--color-charcoal);">${esc(p.name)}</span>
        </nav>

        <div class="pdp-grid">
          <div class="pdp-gallery">
            <div class="pdp-main-media" id="pdpMainMedia">
              ${gallery.length ? `<img id="pdpHeroImg" src="${esc(gallery[0])}" alt="${esc(p.name)}" />` : renderPerfumePlaceholder(p)}
            </div>
            ${gallery.length > 1 ? `
              <div class="pdp-thumbs">
                ${gallery.map((img, i) => `<button type="button" class="pdp-thumb${i === 0 ? ' active' : ''}" data-thumb="${esc(img)}"><img src="${esc(img)}" alt="" /></button>`).join('')}
              </div>` : ''}
          </div>

          <div class="pdp-info">
            <div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                <span class="badge ${isPerfume ? 'badge-plum' : 'badge-olive'}">${esc(p.brand)}</span>
                <span id="pdpStockBadge" class="badge ${v0.stock <= 0 ? 'badge-danger' : v0.stock <= 5 ? 'badge-gold' : 'badge-success'}">
                  ${v0.stock <= 0 ? esc(T('product.outOfStock')) : v0.stock <= 5 ? `${esc(T('product.lowStock'))} (${v0.stock})` : esc(T('product.inStock'))}
                </span>
              </div>
              <h1 class="pdp-title">${esc(p.name)}</h1>
              <p style="margin-top:8px;color:var(--color-charcoal-muted);">${esc(p.subtitle)}</p>
            </div>

            <div style="display:flex;align-items:baseline;gap:12px;">
              <strong id="pdpPrice" class="tabular" style="font-size:1.75rem;color:var(--color-charcoal);">${esc(Cur.formatVariantPrice(v0))}</strong>
              <span id="pdpCompare" class="prod-compare tabular">${v0.comparePKR ? esc(Cur.formatPKR(v0.comparePKR)) : ''}</span>
              <span id="pdpSku" style="font-size:0.74rem;color:var(--color-muted);margin-inline-start:auto;">SKU: ${esc(v0.sku)}</span>
            </div>

            ${restricted ? `<div class="notice warn">${I.get('alert', 16)} <strong>${esc(T('product.restrictedNote'))} (${esc(ctry.name)}).</strong> You can switch destination in Region settings or explore eligible items.</div>` : ''}

            <div>
              <div style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px;">Select Option</div>
              <div class="variant-row">
                ${p.variants.map((v, i) => `<button type="button" class="variant-pill${i === 0 ? ' active' : ''}" data-pdp-var="${esc(v.id)}">${esc(v.label)}</button>`).join('')}
              </div>
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;" id="pdpBuyArea">
              <div class="qty-box" style="height:46px;">
                <button type="button" id="pdpQtyDec">${I.get('minus', 14)}</button>
                <span id="pdpQtyVal">1</span>
                <button type="button" id="pdpQtyInc">${I.get('plus', 14)}</button>
              </div>
              <button type="button" class="btn btn-primary" style="flex:1;" id="pdpAddBtn" ${v0.stock <= 0 || restricted ? 'disabled' : ''}>${esc(T('product.addToCart'))}</button>
              <button type="button" class="btn btn-gold" id="pdpBuyNowBtn" ${v0.stock <= 0 || restricted ? 'disabled' : ''}>${esc(T('product.buyNow'))}</button>
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" data-wish="${esc(p.id)}">${I.get(wished ? 'heart-filled' : 'heart', 14)} ${wished ? esc(T('product.wishlisted')) : esc(T('product.wishlist'))}</button>
              <button type="button" class="btn btn-outline btn-sm" id="pdpShareBtn">${I.get('share', 14)} ${esc(T('product.share'))}</button>
            </div>

            <div class="notice">
              <div style="display:flex;align-items:center;gap:8px;">${I.get('truck', 16)} <strong>${esc(T('product.deliveryEst'))} (${esc(ctry.name)}):</strong> ${esc(ctry.etaDays)}</div>
              <div style="font-size:0.78rem;color:var(--color-muted);margin-top:4px;">${esc(ctry.dutyNotice)}</div>
            </div>

            ${p.stock <= 0 ? `
              <form class="panel-box" id="stockAlertForm">
                <h4 style="font-size:1.15rem;margin-bottom:6px;">${I.get('bell', 15)} ${esc(T('product.notifyTitle'))}</h4>
                <div style="display:flex;gap:8px;margin-top:8px;">
                  <input id="alertEmail" class="input" type="email" required placeholder="${esc(T('product.notifyPlaceholder'))}" />
                  <button type="submit" class="btn btn-primary btn-sm">${esc(T('product.notifyBtn'))}</button>
                </div>
              </form>` : ''}

            ${isPerfume ? `
              <div class="pyramid">
                <h3>${esc(T('product.scentPyramid'))}</h3>
                <div class="pyramid-tier"><small>${esc(T('product.topNotes'))}</small><div class="note-pills">${p.perfumeMeta.pyramid.top.map((n) => `<span class="note-pill">${esc(n)}</span>`).join('')}</div></div>
                <div class="pyramid-tier"><small>${esc(T('product.heartNotes'))}</small><div class="note-pills">${p.perfumeMeta.pyramid.heart.map((n) => `<span class="note-pill">${esc(n)}</span>`).join('')}</div></div>
                <div class="pyramid-tier"><small>${esc(T('product.baseNotes'))}</small><div class="note-pills">${p.perfumeMeta.pyramid.base.map((n) => `<span class="note-pill">${esc(n)}</span>`).join('')}</div></div>
              </div>
              <table class="spec-table">
                <tr><th>Scent Family</th><td>${esc(p.perfumeMeta.family)}</td></tr>
                <tr><th>Concentration</th><td>${esc(p.perfumeMeta.concentration)}</td></tr>
                <tr><th>Longevity</th><td>${esc(p.perfumeMeta.longevity)}</td></tr>
                <tr><th>Sillage</th><td>${esc(p.perfumeMeta.sillage)}</td></tr>
                <tr><th>Best Season</th><td>${esc(p.perfumeMeta.season)}</td></tr>
                <tr><th>Occasion</th><td>${esc(p.perfumeMeta.occasion)}</td></tr>
                <tr><th>Gender</th><td>${esc(p.perfumeMeta.gender)}</td></tr>
              </table>` : `
              <div class="panel-box">
                <h3 style="font-size:1.4rem;margin-bottom:10px;">${esc(T('product.ingredients'))}</h3>
                <p style="font-size:var(--text-sm);margin-bottom:12px;">${esc(p.foodMeta.ingredients)}</p>
                <table class="spec-table">
                  <tr><th>Allergens</th><td>${esc(p.foodMeta.allergens)}</td></tr>
                  <tr><th>Net Weight</th><td>${esc(p.foodMeta.netWeight)}</td></tr>
                  <tr><th>Shelf Life</th><td>${esc(p.foodMeta.shelfLife)}</td></tr>
                  <tr><th>Storage</th><td>${esc(p.foodMeta.storage)}</td></tr>
                  <tr><th>Origin</th><td>${esc(p.foodMeta.origin)}</td></tr>
                </table>
                ${p.certVerified ? `<div class="badge badge-success" style="margin-top:12px;">Verified Certification</div>` : `<div style="font-size:0.74rem;color:var(--color-muted);margin-top:10px;">No certification badge displayed until official proof is uploaded in Admin.</div>`}
                <h4 style="font-size:1.15rem;margin:18px 0 8px;">${esc(T('product.nutrition'))}</h4>
                <table class="spec-table">
                  ${p.foodMeta.nutrition.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}
                </table>
              </div>`}
          </div>
        </div>

        <section class="section" style="padding-top:32px;">
          <div class="section-head"><span class="eyebrow">Curated Pairing</span><h2 class="section-title">${esc(T('product.related'))}</h2></div>
          <div class="product-grid">${related.map(renderProductCard).join('')}</div>
        </section>

        ${recent.length ? `
          <section class="section section-ivory-deep" style="margin:0 -16px;padding:48px 16px;">
            <div class="container">
              <div class="section-head"><span class="eyebrow">History</span><h2 class="section-title">${esc(T('product.recentlyViewed'))}</h2></div>
              <div class="product-grid">${recent.map(renderProductCard).join('')}</div>
            </div>
          </section>` : ''}
      </div>

      <div class="sticky-buy-bar">
        <div>
          <div style="font-size:0.72rem;color:var(--color-muted);">${esc(p.name)}</div>
          <strong class="tabular" id="stickyPrice">${esc(Cur.formatVariantPrice(v0))}</strong>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="stickyAddBtn" ${v0.stock <= 0 || restricted ? 'disabled' : ''}>${esc(T('product.addToCart'))}</button>
      </div>
    </div>`;
};

window.DSViewHooks.product = function (route) {
  const p = window.DSStore.getProductBySlug(route.segments[1]);
  if (!p) return;
  const Cur = window.DSI18n;
  const Store = window.DSStore;
  let activeVar = p.variants[0];
  let qty = 1;
  const restricted = (p.restrictedCountries || []).includes(Store.state.country);

  document.querySelectorAll('[data-thumb]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-thumb]').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    document.getElementById('pdpHeroImg').src = b.dataset.thumb;
  }));

  document.getElementById('pdpMainMedia')?.addEventListener('click', () => {
    const src = document.getElementById('pdpHeroImg')?.src;
    if (!src) return;
    document.getElementById('dsModalContent').innerHTML = `<img src="${src}" alt="${p.name}" style="width:100%;max-height:80vh;object-fit:contain;" />`;
    document.getElementById('dsModal').classList.add('open');
    document.getElementById('dsBackdrop').classList.add('open');
  });

  document.querySelectorAll('[data-pdp-var]').forEach((btn) => btn.addEventListener('click', () => {
    activeVar = p.variants.find((v) => v.id === btn.dataset.pdpVar) || p.variants[0];
    qty = 1;
    document.getElementById('pdpQtyVal').textContent = '1';
    document.querySelectorAll('[data-pdp-var]').forEach((b) => b.classList.toggle('active', b === btn));
    document.getElementById('pdpPrice').textContent = Cur.formatVariantPrice(activeVar);
    document.getElementById('stickyPrice').textContent = Cur.formatVariantPrice(activeVar);
    document.getElementById('pdpCompare').textContent = activeVar.comparePKR ? Cur.formatPKR(activeVar.comparePKR) : '';
    document.getElementById('pdpSku').textContent = `SKU: ${activeVar.sku}`;
    const badge = document.getElementById('pdpStockBadge');
    badge.className = `badge ${activeVar.stock <= 0 ? 'badge-danger' : activeVar.stock <= 5 ? 'badge-gold' : 'badge-success'}`;
    badge.textContent = activeVar.stock <= 0 ? 'Out of Stock' : activeVar.stock <= 5 ? `Limited Stock (${activeVar.stock})` : 'In Stock';
    const disabled = activeVar.stock <= 0 || restricted;
    document.getElementById('pdpAddBtn').disabled = disabled;
    document.getElementById('pdpBuyNowBtn').disabled = disabled;
    document.getElementById('stickyAddBtn').disabled = disabled;
  }));

  document.getElementById('pdpQtyDec')?.addEventListener('click', () => { qty = Math.max(1, qty - 1); document.getElementById('pdpQtyVal').textContent = qty; });
  document.getElementById('pdpQtyInc')?.addEventListener('click', () => { qty = Math.min(Math.max(1, activeVar.stock), qty + 1); document.getElementById('pdpQtyVal').textContent = qty; });

  const add = (goCheckout) => {
    if (Store.addToCart(p.id, activeVar.id, qty)) {
      window.DSUI.toast(`Added ${p.name} to bag`);
      if (goCheckout) window.DSRouter.go('/checkout');
      else window.DSApp.openCart();
    }
  };
  document.getElementById('pdpAddBtn')?.addEventListener('click', () => add(false));
  document.getElementById('stickyAddBtn')?.addEventListener('click', () => add(false));
  document.getElementById('pdpBuyNowBtn')?.addEventListener('click', () => add(true));

  document.getElementById('pdpShareBtn')?.addEventListener('click', () => {
    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => {});
    window.DSUI.toast('Product link copied');
  });

  document.getElementById('stockAlertForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('alertEmail').value.trim();
    Store.state.stockAlerts.push({ productId: p.id, name: p.name, email, date: new Date().toISOString() });
    Store.emit();
    window.DSUI.toast('Restock alert saved for ' + email);
    e.target.reset();
  });
};

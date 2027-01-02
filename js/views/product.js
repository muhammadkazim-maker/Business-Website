/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Crash-Proof Product Detail Page
   Works gracefully for ALL 9 categories (perfumeMeta, foodMeta, specs, or none)
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.product = function (route) {
  const { esc, getCat, renderCategoryPlaceholder, renderProductCard } = window.DSUI;
  const Cur = window.DSI18n;
  const T = (k) => window.DSI18n.t(k);
  const I = window.DSIcons;
  const p = window.DSStore.getProductBySlug(route?.segments?.[1]);
  if (!p || !Array.isArray(p.variants) || !p.variants.length) return window.DSViews.notFound();

  window.DSStore.markViewed(p.id);
  const s = window.DSStore.state;
  const cat = getCat(p.category);
  const ctry = window.DSStore.getCountries()[s.country] || window.DSStore.getCountries().PK;
  const restricted = Array.isArray(p.restrictedCountries) && p.restrictedCountries.includes(s.country);
  const wished = s.wishlist.includes(p.id);
  const v0 = p.variants[0];
  const isApprovedRes = Boolean(window.MFCBackend?.isApprovedReseller?.());
  const rpEntry = isApprovedRes ? window.MFCBackend?.getResellerEntry?.(p.id) : null;
  const hasResellerBox = Boolean(rpEntry && Number(rpEntry.reseller_price) > 0);
  const rpPricePKR = hasResellerBox ? Number(rpEntry.reseller_price) : 0;
  const rpMinQty = hasResellerBox ? Math.max(1, Number(rpEntry.min_qty || 1)) : 1;
  const v0RetailPKR = Number(v0.prices?.PKR || 0);
  const v0ComparePKR = Number(v0.comparePKR || 0);
  const v0DiscPct = v0ComparePKR > v0RetailPKR ? Math.round(((v0ComparePKR - v0RetailPKR) / v0ComparePKR) * 100) : 0;
  const v0EffectivePKR = window.MFCBackend?.getEffectivePrice ? window.MFCBackend.getEffectivePrice(p, v0) : v0RetailPKR;
  const v0SaveRef = Math.max(v0ComparePKR, v0RetailPKR);
  const v0SavePKR = hasResellerBox && v0SaveRef > rpPricePKR ? Math.round(v0SaveRef - rpPricePKR) : 0;
  const v0PriceText = Cur.formatVariantPrice(v0);
  const pdpSubtitle = String(p.subtitle || '').trim();
  const pdpDescription = String(p.description || '').trim();
  const rawGallery = Array.isArray(p.gallery) && p.gallery.length
    ? p.gallery
    : (Array.isArray(p.gallery_images) && p.gallery_images.length ? p.gallery_images : (p.image ? [p.image] : []));
  const gallery = rawGallery.map((u) => window.MFCBackend?.optimizeCloudinaryUrl ? window.MFCBackend.optimizeCloudinaryUrl(u, 1000) : u);
  const brand = window.DSStore.getBrand();
  const waNum = String(brand.whatsappNumber || '923000000000').replace(/\D/g, '');
  const waInitialText = `Hello Mahdi Flourish Collection, I would like to order: ${p.name} (${v0PriceText}). Link: ${window.location.href}`;
  const waInitialHref = `https://wa.me/${waNum}?text=${encodeURIComponent(waInitialText)}`;

  const related = window.DSStore.getProducts().filter((x) => x.id !== p.id && x.category === p.category).slice(0, 4);
  const fallbackRelated = related.length ? related : window.DSStore.getProducts().filter((x) => x.id !== p.id && x.isFeatured).slice(0, 4);
  const recent = s.recentlyViewed.filter((id) => id !== p.id).map((id) => window.DSStore.getProductById(id)).filter(Boolean).slice(0, 4);

  return `
    <div class="pdp-page-wrap" data-pdp-theme="${esc(cat.id)}">
    <div class="container">
      <nav class="pdp-breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Home</a> / <a href="#/shop/${esc(cat.id)}">${esc(cat.name)}</a> / <span style="color:var(--color-charcoal);">${esc(p.name)}</span>
      </nav>

      <div class="pdp-grid">
        <div>
          <div class="pdp-main-media" id="pdpMainMedia">
            ${gallery.length ? `<img id="pdpHeroImg" src="${esc(gallery[0])}" alt="${esc(p.name)}" loading="eager" fetchpriority="high" decoding="async" />` : renderCategoryPlaceholder(p)}
            ${gallery.length > 1 ? `
              <button type="button" class="pdp-gal-arrow prev" id="pdpPrevImg" aria-label="Previous image">‹</button>
              <button type="button" class="pdp-gal-arrow next" id="pdpNextImg" aria-label="Next image">›</button>
              <span class="pdp-gal-counter" id="pdpGalCounter">1 / ${gallery.length}</span>` : ''}
          </div>
          ${gallery.length > 1 ? `<div class="pdp-thumbs">${gallery.map((img, i) => `<button type="button" class="pdp-thumb${i === 0 ? ' active' : ''}" data-thumb="${esc(img)}" data-thumb-idx="${i}"><img src="${esc(img)}" alt="" loading="lazy" /></button>`).join('')}</div>` : ''}
        </div>

        <div class="pdp-info">
          <div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
              <span class="badge pdp-cat-badge">${esc(cat.name)}</span>
              <span id="pdpStockBadge" class="badge ${(v0.stock || 0) <= 0 ? 'badge-danger' : (v0.stock || 0) <= 5 ? 'badge-gold' : 'badge-success'}">
                ${(v0.stock || 0) <= 0 ? esc(T('product.outOfStock')) : (v0.stock || 0) <= 5 ? `${esc(T('product.lowStock'))} (${v0.stock})` : esc(T('product.inStock'))}
              </span>
            </div>
            <h1 class="pdp-title">${esc(p.name)}</h1>
            ${pdpSubtitle ? `<p style="margin-top:8px;color:var(--color-charcoal-muted);">${esc(pdpSubtitle)}</p>` : ''}
            ${pdpDescription && pdpDescription !== pdpSubtitle ? `<p style="margin-top:10px;color:var(--color-charcoal-muted);font-size:0.94rem;line-height:1.62;">${esc(pdpDescription)}</p>` : ''}
          </div>

          <div class="pdp-price-row">
            <strong id="pdpPrice" class="tabular pdp-accent-price">${esc(v0PriceText)}</strong>
            <span id="pdpCompare" class="prod-compare tabular">${v0ComparePKR > v0RetailPKR ? esc(Cur.formatPKR(v0ComparePKR)) : ''}</span>
            <span id="pdpDisc" class="prod-disc" ${v0DiscPct > 0 ? '' : 'hidden'}>${v0DiscPct > 0 ? `-${v0DiscPct}%` : ''}</span>
            <span id="pdpSku" style="font-size:0.74rem;color:var(--color-muted);margin-inline-start:auto;">SKU: ${esc(v0.sku || '')}</span>
          </div>

          ${hasResellerBox ? `
            <div class="pdp-reseller-box" id="pdpResellerBox">
              <div class="pdp-reseller-head">
                <span class="prod-reseller-label">Reseller Price</span>
                <span class="mfc-hdr-reseller-pill is-inline">Verified Reseller</span>
              </div>
              <div class="pdp-reseller-values">
                <strong class="pdp-reseller-price tabular" id="pdpResellerPrice">${esc(Cur.formatPKR(rpPricePKR))}</strong>
                <span class="pdp-reseller-retail tabular" id="pdpResellerRetail">Retail Price: <s>${esc(Cur.formatPKR(v0RetailPKR))}</s></span>
                ${v0SavePKR > 0 ? `<span class="prod-reseller-save tabular" id="pdpResellerSave">Save ${esc(Cur.formatPKR(v0SavePKR))}</span>` : `<span class="prod-reseller-save tabular" id="pdpResellerSave" hidden></span>`}
              </div>
              ${rpMinQty > 1 ? `<div class="pdp-reseller-minqty">Minimum Wholesale Quantity: <strong>${rpMinQty}</strong> units</div>` : ''}
            </div>` : ''}

          ${restricted ? `<div class="notice warn">${I.get('alert', 16)} <strong>${esc(T('product.restrictedNote'))} (${esc(ctry.name)}).</strong></div>` : ''}

          <div>
            <div style="font-size:0.7rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px;">Select Option</div>
            <div class="variant-row">
              ${p.variants.map((v, i) => `<button type="button" class="variant-pill pdp-var-pill${i === 0 ? ' active' : ''}" data-pdp-var="${esc(v.id)}">${esc(v.label)}</button>`).join('')}
            </div>
          </div>

          <div class="pdp-cta-stack">
            <div class="pdp-qty-row">
              <div class="qty-box" style="height:44px;">
                <button type="button" id="pdpQtyDec">${I.get('minus', 14)}</button>
                <span id="pdpQtyVal">1</span>
                <button type="button" id="pdpQtyInc">${I.get('plus', 14)}</button>
              </div>
              <button type="button" class="btn pdp-btn-cart-outline" id="pdpAddBtn" ${(v0.stock || 0) <= 0 || restricted ? 'disabled' : ''}>${esc(T('product.addToCart'))}</button>
            </div>
            <button type="button" class="btn pdp-btn-buy-solid" id="pdpBuyNowBtn" ${(v0.stock || 0) <= 0 || restricted ? 'disabled' : ''}>${esc(T('product.buyNow'))}</button>
            <a href="${esc(waInitialHref)}" target="_blank" rel="noopener noreferrer" class="btn pdp-whatsapp-btn" id="pdpWhatsAppBtn">
              ${I.get('message', 17)}
              <span>Order Directly on WhatsApp</span>
            </a>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" data-wish="${esc(p.id)}">${I.get(wished ? 'heart-filled' : 'heart', 14)} ${wished ? esc(T('product.wishlisted')) : esc(T('product.wishlist'))}</button>
            <button type="button" class="btn btn-outline btn-sm" id="pdpShareBtn">${I.get('share', 14)} ${esc(T('product.share'))}</button>
          </div>

          <div class="notice">
            <div style="display:flex;align-items:center;gap:8px;">${I.get('truck', 16)} <strong>${esc(T('product.deliveryEst'))} (${esc(ctry.name)}):</strong> ${esc(ctry.etaDays)}</div>
            <div style="font-size:0.78rem;color:var(--color-muted);margin-top:4px;">${esc(ctry.dutyNotice)}</div>
          </div>

          ${(p.stock || 0) <= 0 ? `
            <form class="panel-box" id="stockAlertForm">
              <h4 style="font-size:1.15rem;margin-bottom:6px;">${I.get('bell', 15)} ${esc(T('product.notifyTitle'))}</h4>
              <div style="display:flex;gap:8px;margin-top:8px;">
                <input id="alertEmail" class="input" type="email" required placeholder="${esc(T('product.notifyPlaceholder'))}" />
                <button type="submit" class="btn btn-primary btn-sm">${esc(T('product.notifyBtn'))}</button>
              </div>
            </form>` : ''}

          ${p.perfumeMeta ? `
            <div class="pyramid">
              <h3>${esc(T('product.scentPyramid'))}</h3>
              <div class="pyramid-tier"><small>${esc(T('product.topNotes'))}</small><div class="note-pills">${(p.perfumeMeta.pyramid?.top || []).map((n) => `<span class="note-pill">${esc(n)}</span>`).join('')}</div></div>
              <div class="pyramid-tier"><small>${esc(T('product.heartNotes'))}</small><div class="note-pills">${(p.perfumeMeta.pyramid?.heart || []).map((n) => `<span class="note-pill">${esc(n)}</span>`).join('')}</div></div>
              <div class="pyramid-tier"><small>${esc(T('product.baseNotes'))}</small><div class="note-pills">${(p.perfumeMeta.pyramid?.base || []).map((n) => `<span class="note-pill">${esc(n)}</span>`).join('')}</div></div>
            </div>
            <table class="spec-table">
              <tr><th>Scent Family</th><td>${esc(p.perfumeMeta.family)}</td></tr>
              <tr><th>Concentration</th><td>${esc(p.perfumeMeta.concentration)}</td></tr>
              <tr><th>Longevity</th><td>${esc(p.perfumeMeta.longevity)}</td></tr>
              <tr><th>Best Season</th><td>${esc(p.perfumeMeta.season)}</td></tr>
              <tr><th>Gender</th><td>${esc(p.perfumeMeta.gender)}</td></tr>
            </table>` : ''}

          ${p.foodMeta ? `
            <div class="panel-box">
              <h3 style="font-size:1.35rem;margin-bottom:8px;">${esc(T('product.ingredients'))}</h3>
              <p style="font-size:var(--text-sm);margin-bottom:10px;">${esc(p.foodMeta.ingredients)}</p>
              <table class="spec-table">
                <tr><th>Allergens</th><td>${esc(p.foodMeta.allergens)}</td></tr>
                <tr><th>Net Weight</th><td>${esc(p.foodMeta.netWeight)}</td></tr>
                <tr><th>Shelf Life</th><td>${esc(p.foodMeta.shelfLife)}</td></tr>
                <tr><th>Storage</th><td>${esc(p.foodMeta.storage)}</td></tr>
                <tr><th>Origin</th><td>${esc(p.foodMeta.origin)}</td></tr>
              </table>
              ${(p.foodMeta.nutrition || []).length ? `<h4 style="font-size:1.1rem;margin:16px 0 6px;">${esc(T('product.nutrition'))}</h4><table class="spec-table">${p.foodMeta.nutrition.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>` : ''}
            </div>` : ''}

          ${Array.isArray(p.specs) && p.specs.length ? `
            <div class="panel-box">
              <h3 style="font-size:1.3rem;margin-bottom:8px;">${esc(T('product.details'))}</h3>
              <table class="spec-table">${p.specs.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>
            </div>` : ''}
        </div>
      </div>

      <section class="section" style="padding-top:24px;">
        <div class="section-head reveal"><span class="eyebrow">Curated Pairing</span><h2 class="section-title">${esc(T('product.related'))}</h2></div>
        <div class="product-grid">${fallbackRelated.map(renderProductCard).join('')}</div>
      </section>

      ${recent.length ? `<section class="section" style="padding-top:0;"><div class="section-head reveal"><span class="eyebrow">History</span><h2 class="section-title">${esc(T('product.recentlyViewed'))}</h2></div><div class="product-grid">${recent.map(renderProductCard).join('')}</div></section>` : ''}
    </div>

    <div class="sticky-buy-bar" role="region" aria-label="Quick purchase bar">
      <div class="sticky-buy-price-wrap">
        <span class="sticky-buy-label">${esc(p.name)}</span>
        <strong class="tabular sticky-buy-price" id="stickyPrice">${esc(hasResellerBox ? Cur.formatPKR(v0EffectivePKR) : v0PriceText)}</strong>
      </div>
      <div class="sticky-buy-actions">
        <button type="button" class="btn sticky-btn-cart" id="stickyAddBtn" ${(v0.stock || 0) <= 0 || restricted ? 'disabled' : ''}>${esc(T('product.addToCart'))}</button>
        <button type="button" class="btn sticky-btn-buy" id="stickyBuyBtn" ${(v0.stock || 0) <= 0 || restricted ? 'disabled' : ''}>${esc(T('product.buyNow'))}</button>
      </div>
    </div>
    </div>`;
};

window.DSViewHooks.product = function (route) {
  const p = window.DSStore.getProductBySlug(route?.segments?.[1]);
  if (!p || !Array.isArray(p.variants) || !p.variants.length) return;
  const Cur = window.DSI18n;
  const Store = window.DSStore;
  let activeVar = p.variants[0];
  let qty = 1;
  const restricted = Array.isArray(p.restrictedCountries) && p.restrictedCountries.includes(Store.state.country);

  const rawGal = Array.isArray(p.gallery) && p.gallery.length
    ? p.gallery
    : (Array.isArray(p.gallery_images) && p.gallery_images.length ? p.gallery_images : (p.image ? [p.image] : []));
  const galUrls = rawGal.map((u) => window.MFCBackend?.optimizeCloudinaryUrl ? window.MFCBackend.optimizeCloudinaryUrl(u, 1000) : u);
  let galIdx = 0;
  const setGalIdx = (next) => {
    if (!galUrls.length) return;
    galIdx = ((next % galUrls.length) + galUrls.length) % galUrls.length;
    const hero = document.getElementById('pdpHeroImg');
    if (hero) hero.src = galUrls[galIdx];
    const ctr = document.getElementById('pdpGalCounter');
    if (ctr) ctr.textContent = `${galIdx + 1} / ${galUrls.length}`;
    document.querySelectorAll('[data-thumb]').forEach((x, idx) => x.classList.toggle('active', idx === galIdx));
  };

  document.querySelectorAll('[data-thumb]').forEach((b) => b.addEventListener('click', () => {
    setGalIdx(Number(b.dataset.thumbIdx || 0));
  }));
  document.getElementById('pdpPrevImg')?.addEventListener('click', (e) => { e.stopPropagation(); setGalIdx(galIdx - 1); });
  document.getElementById('pdpNextImg')?.addEventListener('click', (e) => { e.stopPropagation(); setGalIdx(galIdx + 1); });

  const mediaBox = document.getElementById('pdpMainMedia');
  if (mediaBox && galUrls.length > 1) {
    let touchStartX = 0;
    mediaBox.addEventListener('touchstart', (e) => { touchStartX = e.touches?.[0]?.clientX || 0; }, { passive: true });
    mediaBox.addEventListener('touchend', (e) => {
      const dx = (e.changedTouches?.[0]?.clientX || 0) - touchStartX;
      if (Math.abs(dx) > 42) setGalIdx(galIdx + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  document.getElementById('pdpMainMedia')?.addEventListener('click', (e) => {
    if (e.target.closest('.pdp-gal-arrow')) return;
    const src = document.getElementById('pdpHeroImg')?.src;
    const modalContent = document.getElementById('dsModalContent');
    if (!src || !modalContent) return;
    modalContent.innerHTML = `<img src="${src}" alt="${window.DSUI.esc(p.name)}" style="width:100%;max-height:80vh;object-fit:contain;" />`;
    document.getElementById('dsModal')?.classList.add('open');
    document.getElementById('dsBackdrop')?.classList.add('open');
    document.body.classList.add('no-scroll');
  });

  document.querySelectorAll('[data-pdp-var]').forEach((btn) => btn.addEventListener('click', () => {
    activeVar = p.variants.find((v) => v.id === btn.dataset.pdpVar) || p.variants[0];
    qty = 1;
    const qtyEl = document.getElementById('pdpQtyVal');
    if (qtyEl) qtyEl.textContent = '1';
    document.querySelectorAll('[data-pdp-var]').forEach((b) => b.classList.toggle('active', b === btn));
    const priceEl = document.getElementById('pdpPrice');
    const stickyEl = document.getElementById('stickyPrice');
    const cmpEl = document.getElementById('pdpCompare');
    const discEl = document.getElementById('pdpDisc');
    const skuEl = document.getElementById('pdpSku');
    const isApprovedRes = Boolean(window.MFCBackend?.isApprovedReseller?.());
    const rpEntry = isApprovedRes ? window.MFCBackend?.getResellerEntry?.(p.id) : null;
    const hasRes = Boolean(rpEntry && Number(rpEntry.reseller_price) > 0);
    const rRet = Number(activeVar.prices?.PKR || 0);
    const rCmp = Number(activeVar.comparePKR || 0);
    const rDisc = rCmp > rRet ? Math.round(((rCmp - rRet) / rCmp) * 100) : 0;
    const effPKR = window.MFCBackend?.getEffectivePrice ? window.MFCBackend.getEffectivePrice(p, activeVar) : rRet;
    if (priceEl) priceEl.textContent = Cur.formatVariantPrice(activeVar);
    if (stickyEl) stickyEl.textContent = hasRes ? Cur.formatPKR(effPKR) : Cur.formatVariantPrice(activeVar);
    if (discEl) {
      if (rDisc > 0) { discEl.textContent = `-${rDisc}%`; discEl.hidden = false; }
      else { discEl.textContent = ''; discEl.hidden = true; }
    }
    if (hasRes) {
      const rSave = Math.max(rCmp, rRet) > Number(rpEntry.reseller_price) ? Math.round(Math.max(rCmp, rRet) - Number(rpEntry.reseller_price)) : 0;
      const retEl = document.getElementById('pdpResellerRetail');
      const saveEl = document.getElementById('pdpResellerSave');
      if (retEl) retEl.innerHTML = `Retail Price: <s>${window.DSUI.esc(Cur.formatPKR(rRet))}</s>`;
      if (saveEl) {
        if (rSave > 0) { saveEl.textContent = `Save ${Cur.formatPKR(rSave)}`; saveEl.hidden = false; }
        else { saveEl.textContent = ''; saveEl.hidden = true; }
      }
    }
    if (cmpEl) cmpEl.textContent = rCmp > rRet ? Cur.formatPKR(rCmp) : '';
    if (skuEl) skuEl.textContent = `SKU: ${activeVar.sku || ''}`;
    const badge = document.getElementById('pdpStockBadge');
    if (badge) {
      badge.className = `badge ${(activeVar.stock || 0) <= 0 ? 'badge-danger' : (activeVar.stock || 0) <= 5 ? 'badge-gold' : 'badge-success'}`;
      badge.textContent = (activeVar.stock || 0) <= 0 ? 'Out of Stock' : (activeVar.stock || 0) <= 5 ? `Limited Stock (${activeVar.stock})` : 'In Stock';
    }
    const waBtn = document.getElementById('pdpWhatsAppBtn');
    if (waBtn) {
      const waNum = String(Store.getBrand().whatsappNumber || '923000000000').replace(/\D/g, '');
      const priceLabel = hasRes ? Cur.formatPKR(effPKR) : Cur.formatVariantPrice(activeVar);
      const waText = `Hello Mahdi Flourish Collection, I would like to order: ${p.name} (${priceLabel}). Link: ${window.location.href}`;
      waBtn.href = `https://wa.me/${waNum}?text=${encodeURIComponent(waText)}`;
    }
    const disabled = (activeVar.stock || 0) <= 0 || restricted;
    const addBtn = document.getElementById('pdpAddBtn');
    const buyBtn = document.getElementById('pdpBuyNowBtn');
    const stAddBtn = document.getElementById('stickyAddBtn');
    const stBuyBtn = document.getElementById('stickyBuyBtn');
    if (addBtn) addBtn.disabled = disabled;
    if (buyBtn) buyBtn.disabled = disabled;
    if (stAddBtn) stAddBtn.disabled = disabled;
    if (stBuyBtn) stBuyBtn.disabled = disabled;
  }));

  document.getElementById('pdpQtyDec')?.addEventListener('click', () => {
    qty = Math.max(1, qty - 1);
    const el = document.getElementById('pdpQtyVal');
    if (el) el.textContent = String(qty);
  });
  document.getElementById('pdpQtyInc')?.addEventListener('click', () => {
    qty = Math.min(Math.max(1, activeVar.stock || 1), qty + 1);
    const el = document.getElementById('pdpQtyVal');
    if (el) el.textContent = String(qty);
  });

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
  document.getElementById('stickyBuyBtn')?.addEventListener('click', () => add(true));
  document.getElementById('pdpShareBtn')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    window.DSUI.toast('Product link copied');
  });
  document.getElementById('stockAlertForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('alertEmail')?.value.trim();
    if (!email) return;
    Store.state.stockAlerts.push({ productId: p.id, name: p.name, email, date: new Date().toISOString() });
    Store.emit();
    window.DSUI.toast(`Restock alert saved for ${email}`);
    e.target.reset();
  });
};

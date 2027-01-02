/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Shared UI Helpers
   Compact floating curved-edge navbar (10 exact portions), real logo,
   crash-proof product cards & dynamic category placeholders.
   ========================================================================== */

window.DSUI = (function () {
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const I = () => window.DSIcons;
  const T = (k, fb) => window.DSI18n.t(k, fb);
  const Cur = () => window.DSI18n;
  const Store = () => window.DSStore;
  const getCat = (id) => (window.DSConfig?.categories || []).find((c) => c.id === id) || { id: id || 'item', name: id || 'Collection', icon: 'sparkles', tint: '#064E43' };

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById('dsToast');
    if (!el) return;
    el.innerHTML = `${I().get('check-circle', 16)}<span>${esc(msg)}</span>`;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function renderCategoryPlaceholder(p) {
    const cat = getCat(p?.category);
    const iconName = p?.placeholderIcon || cat.icon || 'sparkles';
    return `
      <div class="mfc-studio-fallback" style="--ph-bg:${esc(p?.placeholderTint || cat.tint || '#064E43')}">
        ${I().get(iconName, 40)}
      </div>`;
  }

  function renderProductCard(p, compact = false) {
    if (!p || !Array.isArray(p.variants) || !p.variants.length) return '';
    const v0 = p.variants[0];
    const cat = getCat(p.category);
    const wished = Store().state.wishlist.includes(p.id);
    const out = (p.stock || 0) <= 0 || p.variants.every((v) => (v.stock || 0) <= 0);
    const basePKR = Number(v0.prices?.PKR || 0);
    const comparePKR = Number(v0.comparePKR || 0);
    const discPct = comparePKR > basePKR
      ? Math.round(((comparePKR - basePKR) / comparePKR) * 100)
      : 0;
    const posStyle = p.imgPos ? ` style="--img-pos:${esc(p.imgPos)}"` : '';
    const isSvg = typeof p.image === 'string' && /\.svg($|\?)/i.test(p.image);
    const loadAttr = isSvg ? 'eager' : 'lazy';
    const optImg = p.image && window.MFCBackend?.optimizeCloudinaryUrl
      ? window.MFCBackend.optimizeCloudinaryUrl(p.image, 500)
      : p.image;
    const mediaHTML = optImg
      ? `<img class="main-img" src="${esc(optImg)}" alt="${esc(p.name)}" loading="${loadAttr}" decoding="async"${posStyle} />`
      : renderCategoryPlaceholder(p);
    const pdpHref = `#/product/${esc(p.slug || p.id)}`;

    const isApprovedRes = Boolean(window.MFCBackend?.isApprovedReseller?.());
    const rpEntry = isApprovedRes ? window.MFCBackend?.getResellerEntry?.(p.id) : null;
    const hasResellerBox = Boolean(rpEntry && Number(rpEntry.reseller_price) > 0);
    const rpPricePKR = hasResellerBox ? Number(rpEntry.reseller_price) : 0;
    const rpSavePKR = hasResellerBox && basePKR > rpPricePKR ? Math.round(basePKR - rpPricePKR) : 0;

    const standardPriceBlock = `
      <div class="prod-price tabular">${esc(Cur().formatVariantPrice(v0))}</div>
      <div class="prod-compare-row">
        ${comparePKR > basePKR ? `<span class="prod-compare tabular">${esc(Cur().formatPKR(comparePKR))}</span><span class="prod-disc">-${discPct}%</span>` : '<span class="prod-compare-spacer" aria-hidden="true"></span>'}
      </div>`;

    const priceHTML = hasResellerBox
      ? `<div class="prod-price-block prod-price-block-reseller" data-nav="${pdpHref}">
           ${standardPriceBlock}
           <div class="prod-reseller-box">
             <span class="prod-reseller-label">Reseller Price</span>
             <div class="prod-reseller-row">
               <strong class="prod-reseller-price tabular">${esc(Cur().formatPKR(rpPricePKR))}</strong>
               ${rpSavePKR > 0 ? `<span class="prod-reseller-save tabular">Save ${esc(Cur().formatPKR(rpSavePKR))}</span>` : ''}
             </div>
           </div>
         </div>`
      : `<div class="prod-price-block" data-nav="${pdpHref}">
           ${standardPriceBlock}
         </div>`;

    const isAdminMode = Boolean(window.MFCBackend?.isAdmin?.() && (document.body.classList.contains('is-admin-portal') || window.DSRouter?.parse?.().segments?.[0] === 'admin' || window.DSRouter?.parse?.().segments?.[0] === 'shop'));
    const isDemoAdmin = Boolean(isAdminMode && p.isDummy && !p.isRemote);
    return `
      <div class="prod-reveal-wrap reveal">
        <article class="prod-card${compact ? ' is-compact' : ''}${hasResellerBox ? ' has-reseller-price' : ''}" data-prod="${esc(p.id)}" data-card-cat="${esc(cat.id)}">
          <div class="prod-media" data-nav="${pdpHref}" role="link" tabindex="0" aria-label="${esc(p.name)}">
            ${mediaHTML}
            ${isDemoAdmin ? `<span class="mfc-admin-demo-pill" title="Local placeholder item — replaced automatically when real products are uploaded">Demo</span>` : ''}
            <button type="button" class="prod-wish${wished ? ' active' : ''}" data-wish="${esc(p.id)}" aria-label="${esc(wished ? T('product.wishlisted') : T('product.wishlist'))}">
              ${I().get(wished ? 'heart-filled' : 'heart', 12)}
            </button>
          </div>
          <div class="prod-info">
            <a href="${pdpHref}" class="prod-name-link">
              <h3 class="prod-name" title="${esc(p.name)}">${esc(p.name)}</h3>
            </a>
            ${priceHTML}
            <div class="prod-actions">
              <button type="button" class="prod-btn prod-btn-cart" data-card-add="${esc(p.id)}" data-var="${esc(v0.id)}" ${out ? 'disabled' : ''}>${out ? 'Sold Out' : 'Add to Cart'}</button>
              <button type="button" class="prod-btn prod-btn-buy" data-buy-now="${esc(p.id)}" data-var="${esc(v0.id)}" ${out ? 'disabled' : ''}>${out ? 'Sold Out' : 'Buy Now'}</button>
            </div>
            ${isAdminMode ? `
              <div class="prod-admin-bar">
                <button type="button" class="prod-admin-btn edit" data-admin-edit="${esc(p.id)}" aria-label="Edit ${esc(p.name)}">${I().get('edit', 11)} ${isDemoAdmin ? 'Replace' : 'Edit'}</button>
                ${!isDemoAdmin ? `<button type="button" class="prod-admin-btn del" data-admin-del="${esc(p.id)}" aria-label="Delete ${esc(p.name)}">${I().get('trash', 11)} Delete</button>` : ''}
              </div>` : ''}
          </div>
        </article>
      </div>`;
  }

  function renderHeader(route) {
    const brand = Store().getBrand();
    const s = Store().state;
    const summary = Store().getCartSummary();
    const seg0 = route?.segments?.[0] || '';
    const seg1 = route?.segments?.[1] || '';
    const navItems = window.MFCBackend?.getOrderedNavItems?.() || window.DSConfig.navItems || [];
    const isSignedIn = Boolean(window.MFCBackend?.user);
    const isApprovedReseller = Boolean(window.MFCBackend?.isApprovedReseller?.());

    return `
      <header class="mfc-header-wrap" id="siteHeader">
        <div class="container">
          <div class="header-single-row">
            <a href="#/" class="header-logo-link" aria-label="${esc(brand.name)} — ${esc(brand.tagline)}">
              <img class="header-logo-img" src="${esc(brand.logo)}" alt="${esc(brand.name)}" loading="eager" fetchpriority="high" decoding="async" />
            </a>

            <div class="mfc-floating-nav-wrap">
              <nav class="mfc-floating-nav" aria-label="Primary navigation">
                ${navItems.map((item) => {
                  const isActive = item.match === '' ? seg0 === '' : (seg0 === 'shop' && seg1 === item.match);
                  return `<a href="${item.href}" class="mfc-nav-link${isActive ? ' active' : ''}"${isActive ? ' aria-current="page"' : ''}>${esc(T(`nav.${item.key}`, item.label))}</a>`;
                }).join('')}
              </nav>
            </div>

            <div class="mfc-search-slot">
              <div class="mfc-search-pill" id="mfcSearchPill" role="search">
                <span class="mfc-search-icon" aria-hidden="true">${I().get('search', 16)}</span>
                <input
                  type="search"
                  id="mfcSearchInput"
                  class="mfc-search-input"
                  placeholder="Search Hijabs, Perfumes, Food, Books..."
                  autocomplete="off"
                  aria-label="Search Mahdi Flourish Collection"
                />
                <button type="button" class="mfc-search-clear" id="mfcSearchClear" aria-label="Close search" hidden>
                  ${I().get('x', 15)}
                </button>
              </div>
            </div>

            <div class="header-utils header-utils-two">
              <button type="button" class="icon-action header-cart-btn" id="openCartBtn" aria-label="My Cart">
                ${I().get('bag', 17)}
                <span class="my-cart-label">My Cart</span>
                <span class="icon-badge header-cart-badge" id="hdrCartBadge">${summary.count}</span>
              </button>
              <a href="${isSignedIn ? '#/account' : '#/account?tab=signin'}" class="icon-action header-account-btn${isApprovedReseller ? ' is-reseller' : ''}" aria-label="${isSignedIn ? 'My Profile' : 'Sign In'}">
                ${I().get('user', 17)}
                <span class="header-account-label">${isSignedIn ? 'My Profile' : 'Sign In'}</span>
                ${isApprovedReseller ? `<span class="mfc-reseller-micro-tag" aria-label="Verified Reseller">Reseller</span>` : ''}
              </a>
              <button type="button" class="icon-action mobile-only" id="openMobileMenuBtn" aria-label="Menu">${I().get('menu', 20)}</button>
            </div>
          </div>
        </div>
      </header>`;
  }

  function renderFooter() {
    const brand = Store().getBrand();
    const cats = window.DSConfig.categories || [];
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid reveal">
            <div>
              <a href="#/" class="footer-logo-wrap" aria-label="${esc(brand.name)}">
                <img src="${esc(brand.logo)}" alt="${esc(brand.name)}" loading="lazy" decoding="async" />
              </a>
              <p style="font-size:var(--text-sm);max-width:310px;color:rgba(250,248,244,0.74);">${esc(T('footer.about'))}</p>
              <div style="margin-top:14px;font-size:0.78rem;color:rgba(250,248,244,0.62);">
                <div>${esc(brand.address)}</div>
                <div>${esc(brand.email)} · ${esc(brand.phoneDisplay)}</div>
              </div>
            </div>
            <div class="footer-col">
              <h4>${esc(T('footer.deptCol'))}</h4>
              <ul>
                ${cats.slice(0, 5).map((c) => `<li><a href="#/shop/${c.id}">${esc(c.name)}</a></li>`).join('')}
              </ul>
            </div>
            <div class="footer-col">
              <h4>More Sections</h4>
              <ul>
                ${cats.slice(5).map((c) => `<li><a href="#/shop/${c.id}">${esc(c.name)}</a></li>`).join('')}
              </ul>
            </div>
            <div class="footer-col">
              <h4>${esc(T('footer.moreCol'))}</h4>
              <ul>
                <li><a href="#/scent-finder">${esc(T('nav.scentFinder'))}</a></li>
                <li><a href="#/gift-builder">${esc(T('nav.giftBuilder'))}</a></li>
                <li><a href="#/account">${esc(T('nav.account'))}</a></li>
                <li><a href="#/admin">${esc(T('nav.admin'))} Console</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>${esc(T('footer.helpCol'))}</h4>
              <ul>
                <li><a href="#/about">${esc(T('nav.ourStory'))}</a></li>
                <li><a href="#/contact">Contact Us</a></li>
                <li><a href="#/faq">FAQ</a></li>
                <li><a href="#/shipping">Shipping &amp; Duties</a></li>
                <li><a href="#/returns">Returns</a></li>
                <li><a href="#/privacy">Privacy (Draft)</a></li>
                <li><a href="#/terms">Terms (Draft)</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${esc(brand.name)} (${esc(brand.shortName)}). ${esc(T('footer.rights'))}</span>
            <span>${esc(T('footer.demoNote'))}</span>
          </div>
        </div>
      </footer>`;
  }

  function renderCartDrawerBody() {
    const sum = Store().getCartSummary();
    const s = Store().state;
    const headCount = document.getElementById('cartDrawerCount');
    if (headCount) headCount.textContent = `${sum.count} item${sum.count === 1 ? '' : 's'}`;
    const body = document.getElementById('cartDrawerBody');
    const foot = document.getElementById('cartDrawerFoot');
    if (!body || !foot) return;

    if (!sum.items.length) {
      foot.style.display = 'none';
      body.innerHTML = `
        <div style="text-align:center;padding:56px 16px;">
          <div style="opacity:.4;margin-bottom:12px;">${I().get('bag', 36)}</div>
          <h3 style="font-size:1.5rem;margin-bottom:6px;">${esc(T('cart.empty'))}</h3>
          <p style="font-size:var(--text-sm);color:var(--color-muted);margin-bottom:20px;">${esc(T('cart.emptyDesc'))}</p>
          <a href="#/" class="btn btn-primary" data-close-overlay>${esc(T('cart.continueShopping'))}</a>
        </div>`;
      return;
    }

    foot.style.display = 'flex';
    body.innerHTML = `
      ${sum.isResellerOrder ? `<div class="mfc-reseller-banner"><strong>Verified Reseller Rates Applied</strong>${sum.resellerSavingsPKR > 0 ? `<span class="tabular">Total Savings: ${esc(Cur().formatPKR(sum.resellerSavingsPKR))}</span>` : ''}</div>` : ''}
      ${sum.hasRestricted ? `<div class="notice warn" style="margin-bottom:14px;"><strong>Shipping restriction:</strong> ${sum.restrictedItems.length} item(s) cannot ship to ${esc(sum.countryObj.name)}.</div>` : ''}
      ${sum.items.map((item) => {
        if (item.customBox) {
          return `
            <div class="cart-row">
              <div class="cart-thumb"><img src="${esc(item.image)}" alt="Custom Gift Box" /></div>
              <div>
                <div style="display:flex;justify-content:space-between;gap:8px;">
                  <strong style="font-size:var(--text-sm);color:var(--color-charcoal);">${esc(item.name)}</strong>
                  <button type="button" class="icon-action" style="width:28px;height:28px;" data-cart-rm="${esc(item.key)}">${I().get('trash', 14)}</button>
                </div>
                <div style="font-size:0.74rem;color:var(--color-muted);">${esc(item.summary)} · ${esc(item.wrap)}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
                  <div class="qty-box"><button type="button" data-cart-dec="${esc(item.key)}">${I().get('minus', 12)}</button><span>${item.qty}</span><button type="button" data-cart-inc="${esc(item.key)}">${I().get('plus', 12)}</button></div>
                  <strong class="tabular">${esc(Cur().formatAmount(item.lineDisplay))}</strong>
                </div>
              </div>
            </div>`;
        }
        return `
          <div class="cart-row">
            <div class="cart-thumb">
              ${item.product.image ? `<img src="${esc(item.product.image)}" alt="${esc(item.product.name)}" />` : `<div class="mfc-placeholder" style="padding:4px;--ph-bg:${esc(item.product.placeholderTint || '#064E43')}"><span class="ph-icon">${I().get(item.product.placeholderIcon || 'sparkles', 20)}</span></div>`}
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;gap:8px;">
                <a href="#/product/${esc(item.product.slug || item.product.id)}" data-close-overlay style="font-size:var(--text-sm);font-weight:600;color:var(--color-charcoal);line-height:1.25;">${esc(item.product.name)}</a>
                <button type="button" class="icon-action" style="width:28px;height:28px;" data-cart-rm="${esc(item.key)}">${I().get('trash', 14)}</button>
              </div>
              <div style="font-size:0.74rem;color:var(--color-muted);margin-top:2px;">${esc(item.variant.label)}${item.restricted ? ' · <span style="color:var(--color-danger);font-weight:600;">Restricted</span>' : ''}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
                <div class="qty-box"><button type="button" data-cart-dec="${esc(item.key)}">${I().get('minus', 12)}</button><span>${item.qty}</span><button type="button" data-cart-inc="${esc(item.key)}">${I().get('plus', 12)}</button></div>
                <strong class="tabular">${esc(Cur().formatAmount(item.lineDisplay))}</strong>
              </div>
            </div>
          </div>`;
      }).join('')}
      <div style="display:flex;gap:8px;margin-top:16px;">
        <input id="drawerCouponInput" class="input" style="min-height:40px;" placeholder="${esc(T('cart.couponPlaceholder'))}" value="${esc(s.appliedCoupon || '')}" />
        <button type="button" class="btn btn-outline btn-sm" id="applyCouponBtn">${esc(T('cart.apply'))}</button>
      </div>
      ${sum.couponError ? `<div style="font-size:0.74rem;color:var(--color-danger);margin-top:6px;">${esc(sum.couponError)}</div>` : ''}
      ${s.appliedCoupon && sum.discountPKR > 0 ? `<div style="font-size:0.74rem;color:var(--color-success);margin-top:6px;">${esc(s.appliedCoupon)} applied <button type="button" id="rmCouponBtn" style="border:none;background:none;text-decoration:underline;cursor:pointer;">Remove</button></div>` : ''}
      <div class="field" style="margin-top:14px;">
        <label for="drawerOrderNote">${esc(T('cart.orderNote'))}</label>
        <input id="drawerOrderNote" class="input" style="min-height:40px;" value="${esc(s.orderNote || '')}" placeholder="Delivery instructions or gift note" />
      </div>`;

    foot.innerHTML = `
      ${sum.totalSavingsPKR > 0 ? `<div class="mfc-savings-pill"><span>${I().get('check', 14)}</span><strong>You Save ${esc(Cur().formatPKR(sum.totalSavingsPKR))}</strong></div>` : ''}
      <div class="sum-line"><span>${esc(T('cart.subtotal'))}</span><span class="tabular">${esc(Cur().formatAmount(sum.subtotalDisplay))}</span></div>
      ${sum.discountDisplay > 0 ? `<div class="sum-line" style="color:var(--color-success);"><span>${esc(T('cart.discount'))}</span><span class="tabular">− ${esc(Cur().formatAmount(sum.discountDisplay))}</span></div>` : ''}
      <div class="sum-line"><span>${esc(T('cart.shipping'))} (${esc(sum.countryObj.code)})</span><span class="tabular">${sum.shippingDisplay === 0 ? 'Free' : esc(Cur().formatAmount(sum.shippingDisplay))}</span></div>
      ${sum.taxDisplay > 0 ? `<div class="sum-line"><span>${esc(T('cart.tax'))}</span><span class="tabular">${esc(Cur().formatAmount(sum.taxDisplay))}</span></div>` : ''}
      <div class="sum-line total"><span>${esc(T('cart.total'))}</span><span class="tabular">${esc(Cur().formatAmount(sum.totalDisplay))}</span></div>
      <a href="#/checkout" class="btn btn-primary btn-block" data-close-overlay>${esc(T('cart.checkout'))}</a>`;

    body.querySelectorAll('[data-cart-inc]').forEach((b) => b.addEventListener('click', () => Store().updateCartQty(b.dataset.cartInc, 1)));
    body.querySelectorAll('[data-cart-dec]').forEach((b) => b.addEventListener('click', () => Store().updateCartQty(b.dataset.cartDec, -1)));
    body.querySelectorAll('[data-cart-rm]').forEach((b) => b.addEventListener('click', () => Store().removeCartItem(b.dataset.cartRm)));
    body.querySelector('#applyCouponBtn')?.addEventListener('click', () => {
      const res = Store().applyCoupon(document.getElementById('drawerCouponInput')?.value);
      toast(res.message);
      renderCartDrawerBody();
    });
    body.querySelector('#rmCouponBtn')?.addEventListener('click', () => { Store().removeCoupon(); renderCartDrawerBody(); });
    body.querySelector('#drawerOrderNote')?.addEventListener('change', (e) => { Store().state.orderNote = e.target.value; });
  }

  function renderQuickView(productId) {
    const p = Store().getProductById(productId);
    if (!p || !Array.isArray(p.variants) || !p.variants.length) return;
    const modal = document.getElementById('dsModal');
    const content = document.getElementById('dsModalContent');
    if (!modal || !content) return;
    let selectedVar = p.variants[0];

    const draw = () => {
      const media = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" style="width:100%;height:100%;object-fit:cover;" />` : renderCategoryPlaceholder(p);
      content.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:24px;align-items:start;">
          <div style="aspect-ratio:4/5;overflow:hidden;border-radius:var(--radius-md);border:1px solid var(--color-line);">${media}</div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <span class="eyebrow" style="margin:0;">${esc(getCat(p.category).name)} · ${esc(p.brand)}</span>
            <h2 style="font-size:1.95rem;">${esc(p.name)}</h2>
            <div style="font-size:1.25rem;font-weight:700;color:var(--color-emerald);" class="tabular">${esc(Cur().formatVariantPrice(selectedVar))}</div>
            <p style="font-size:var(--text-sm);color:var(--color-charcoal-muted);">${esc(p.subtitle)}</p>
            <div class="variant-row">
              ${p.variants.map((v) => `<button type="button" class="variant-pill${v.id === selectedVar.id ? ' active' : ''}" data-qv-var="${esc(v.id)}" ${v.stock <= 0 ? 'disabled' : ''}>${esc(v.label)}</button>`).join('')}
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;">
              <button type="button" class="btn btn-primary" style="flex:1;" id="qvAddBtn" ${selectedVar.stock <= 0 ? 'disabled' : ''}>${selectedVar.stock <= 0 ? esc(T('shop.outOfStock')) : esc(T('product.addToCart'))}</button>
              <a href="#/product/${esc(p.slug || p.id)}" class="btn btn-outline" data-close-overlay>Full Details</a>
            </div>
          </div>
        </div>`;
      content.querySelectorAll('[data-qv-var]').forEach((b) => b.addEventListener('click', () => {
        selectedVar = p.variants.find((v) => v.id === b.dataset.qvVar) || p.variants[0];
        draw();
      }));
      content.querySelector('#qvAddBtn')?.addEventListener('click', () => {
        if (Store().addToCart(p.id, selectedVar.id, 1)) {
          toast(`Added ${p.name} to bag`);
          window.DSApp.closeOverlays();
          window.DSApp.openCart();
        }
      });
    };
    draw();
    modal.classList.add('open');
    document.getElementById('dsBackdrop')?.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function renderLocaleModal() {
    const s = Store().state;
    const countries = Store().getCountries();
    const currencies = Store().getCurrencies();
    const modal = document.getElementById('dsModal');
    const content = document.getElementById('dsModalContent');
    if (!modal || !content) return;
    content.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:18px;padding:6px 0;">
        <div><span class="eyebrow">International Storefront</span><h2 style="font-size:1.95rem;">Region, Language &amp; Currency</h2></div>
        <div class="field"><label for="locCountry">Shipping Destination</label>
          <select id="locCountry" class="select">${Object.values(countries).map((c) => `<option value="${c.code}" ${s.country === c.code ? 'selected' : ''}>${esc(c.name)} (${esc(c.dialCode)}) — ${c.codEnabled ? 'COD Available' : 'Prepaid / Bank'}</option>`).join('')}</select>
        </div>
        <div class="form-2">
          <div class="field"><label for="locLang">Language / Script</label>
            <select id="locLang" class="select">${Object.entries(window.DSLocales).map(([k, v]) => `<option value="${k}" ${s.lang === k ? 'selected' : ''}>${esc(v.label)} (${v.dir.toUpperCase()})</option>`).join('')}</select>
          </div>
          <div class="field"><label for="locCur">Display Currency</label>
            <select id="locCur" class="select">${Object.values(currencies).map((c) => `<option value="${c.code}" ${s.currency === c.code ? 'selected' : ''}>${esc(c.code)} — ${esc(c.name)}</option>`).join('')}</select>
          </div>
        </div>
        <div class="notice">${esc(countries[s.country]?.dutyNotice || '')}</div>
        <button type="button" class="btn btn-primary" id="saveLocaleBtn">Save Preferences</button>
      </div>`;
    content.querySelector('#saveLocaleBtn')?.addEventListener('click', () => {
      Store().setCountry(document.getElementById('locCountry').value);
      Store().setCurrency(document.getElementById('locCur').value);
      Store().setLang(document.getElementById('locLang').value);
      window.DSApp.closeOverlays();
      toast('Preferences updated');
      window.DSApp.renderRoute();
    });
    modal.classList.add('open');
    document.getElementById('dsBackdrop')?.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  return { esc, toast, getCat, renderCategoryPlaceholder, renderProductCard, renderHeader, renderFooter, renderCartDrawerBody, renderQuickView, renderLocaleModal };
})();

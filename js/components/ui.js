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
      <div class="mfc-placeholder" style="--ph-bg:${esc(p?.placeholderTint || cat.tint || '#064E43')}">
        <div class="ph-icon">${I().get(iconName, 44)}</div>
        <div class="ph-cat">${esc(cat.name)}</div>
        <span class="ph-brand">${esc(p?.brand || 'MFC')}</span>
        <span class="ph-label">${esc(T('shop.photoPending', 'Brand Photo Coming Soon'))}</span>
      </div>`;
  }

  function renderProductCard(p) {
    if (!p || !Array.isArray(p.variants) || !p.variants.length) return '';
    const v0 = p.variants[0];
    const cat = getCat(p.category);
    const wished = Store().state.wishlist.includes(p.id);
    const out = (p.stock || 0) <= 0 || p.variants.every((v) => (v.stock || 0) <= 0);
    const low = !out && (p.stock || 0) <= 5;
    const mediaHTML = p.image
      ? `<img class="main-img" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" decoding="async" />${p.hoverImage ? `<img class="hover-img" src="${esc(p.hoverImage)}" alt="" loading="lazy" decoding="async" />` : ''}`
      : renderCategoryPlaceholder(p);

    return `
      <article class="prod-card reveal in" data-prod="${esc(p.id)}">
        <div class="prod-media" data-nav="#/product/${esc(p.slug || p.id)}" role="link" tabindex="0" aria-label="${esc(p.name)}">
          ${mediaHTML}
          <div class="prod-badges">
            <span class="badge badge-emerald">${esc(cat.name)}</span>
            ${p.isNew ? `<span class="badge badge-dark">New</span>` : ''}
            ${out ? `<span class="badge badge-danger">${esc(T('shop.outOfStock'))}</span>` : low ? `<span class="badge badge-outline">Low Stock</span>` : ''}
            ${p.onOffer ? `<span class="badge badge-gold">Offer</span>` : ''}
          </div>
          <button type="button" class="prod-wish${wished ? ' active' : ''}" data-wish="${esc(p.id)}" aria-label="${esc(wished ? T('product.wishlisted') : T('product.wishlist'))}">
            ${I().get(wished ? 'heart-filled' : 'heart', 15)}
          </button>
          <div class="prod-quick-bar">
            <button type="button" class="btn btn-outline btn-sm" data-qv="${esc(p.id)}">${esc(T('shop.quickView'))}</button>
            <button type="button" class="btn btn-primary btn-sm" data-qadd="${esc(p.id)}" data-var="${esc(v0.id)}" ${out ? 'disabled' : ''}>${out ? esc(T('shop.outOfStock')) : esc(T('shop.quickAdd'))}</button>
          </div>
        </div>
        <div class="prod-info">
          <div class="prod-brand">${esc(p.brand || 'MFC')}</div>
          <h3 class="prod-name" data-nav="#/product/${esc(p.slug || p.id)}">${esc(p.name)}</h3>
          <div class="prod-meta-line">${esc(v0.label || '')}</div>
          <div class="prod-price-row">
            <span class="prod-price tabular">${esc(Cur().formatVariantPrice(v0))}</span>
            ${v0.comparePKR ? `<span class="prod-compare tabular">${esc(Cur().formatPKR(v0.comparePKR))}</span>` : ''}
          </div>
        </div>
      </article>`;
  }

  function renderHeader(route) {
    const brand = Store().getBrand();
    const s = Store().state;
    const summary = Store().getCartSummary();
    const announcement = s.announcementOverride || T('announcement');
    const ctry = Store().getCountries()[s.country] || Store().getCountries().PK;
    const seg0 = route?.segments?.[0] || '';
    const seg1 = route?.segments?.[1] || '';
    const navItems = window.DSConfig.navItems || [];

    return `
      <div class="announcement">${esc(announcement)}</div>
      <div class="mfc-header-wrap" id="siteHeader">
        <div class="container">
          <div class="header-top-row">
            <a href="#/" class="header-logo-link" aria-label="${esc(brand.name)} — ${esc(brand.tagline)}">
              <img class="header-logo-img" src="${esc(brand.logo)}" alt="${esc(brand.name)}" fetchpriority="high" decoding="async" />
            </a>
            <div class="header-utils">
              <button type="button" class="locale-btn" id="openLocaleBtn" aria-label="Region, language and currency">
                ${I().get('globe', 13)} ${esc(ctry?.code || 'PK')} · ${esc((s.lang || 'en').toUpperCase())} · ${esc(s.currency || 'PKR')}
              </button>
              <button type="button" class="icon-action" id="openSearchBtn" aria-label="${esc(T('bottom.search'))}">${I().get('search', 18)}</button>
              <a href="#/account?tab=wishlist" class="icon-action desktop-only" aria-label="${esc(T('nav.wishlist'))}">
                ${I().get('heart', 18)}
                ${s.wishlist.length ? `<span class="icon-badge">${s.wishlist.length}</span>` : ''}
              </a>
              <a href="#/account" class="icon-action desktop-only" aria-label="${esc(T('nav.account'))}">${I().get('user', 18)}</a>
              <button type="button" class="icon-action" id="openCartBtn" aria-label="${esc(T('nav.cart'))}">
                ${I().get('bag', 18)}
                <span class="icon-badge" id="hdrCartBadge">${summary.count}</span>
              </button>
              <button type="button" class="icon-action mobile-only" id="openMobileMenuBtn" aria-label="Menu">${I().get('menu', 20)}</button>
            </div>
          </div>

          <div class="mfc-floating-nav-wrap">
            <nav class="mfc-floating-nav" aria-label="Primary navigation">
              ${navItems.map((item) => {
                const isActive = item.match === '' ? seg0 === '' : (seg0 === 'shop' && seg1 === item.match);
                return `<a href="${item.href}" class="mfc-nav-link${isActive ? ' active' : ''}"${isActive ? ' aria-current="page"' : ''}>${esc(T(`nav.${item.key}`, item.label))}</a>`;
              }).join('')}
            </nav>
          </div>
        </div>
      </div>`;
  }

  function renderFooter() {
    const brand = Store().getBrand();
    const cats = window.DSConfig.categories || [];
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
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
                <li><a href="#/shop">All Collections</a></li>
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
          <a href="#/shop" class="btn btn-primary" data-close-overlay>${esc(T('cart.continueShopping'))}</a>
        </div>`;
      return;
    }

    foot.style.display = 'flex';
    body.innerHTML = `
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

/* ==========================================================================
   Dar & Saffron — Shared UI Helpers (Product Card, Placeholders, Header, Footer,
   Cart Drawer, Quick View Modal, Search Overlay, Locale Modal, Cookie Banner)
   ========================================================================== */

window.DSUI = (function () {
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const I = () => window.DSIcons;
  const T = (k, fb) => window.DSI18n.t(k, fb);
  const Cur = () => window.DSI18n;
  const Store = () => window.DSStore;

  let toastTimer = null;

  function toast(msg) {
    const el = document.getElementById('dsToast');
    if (!el) return;
    el.innerHTML = `${I().get('check-circle', 16)}<span>${esc(msg)}</span>`;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function renderPerfumePlaceholder(p) {
    const family = p.perfumeMeta?.family || 'Eau de Parfum';
    return `
      <div class="perfume-placeholder" style="--ph-bg:${esc(p.placeholderTint || '#2E1A2B')}">
        <div class="ph-flacon">
          ${I().get('flacon', 50)}
          <div style="font-family:var(--font-display);font-size:1.05rem;margin-top:6px;color:#FAF7F2;line-height:1.2;">${esc(family)}</div>
        </div>
        <span class="ph-brand">${esc(p.brand)}</span>
        <span class="ph-label">${esc(T('shop.photoPending', 'Authorized Brand Photo Pending'))}</span>
      </div>`;
  }

  function renderProductCard(p) {
    const v0 = p.variants[0];
    const wished = Store().state.wishlist.includes(p.id);
    const out = p.stock <= 0 || p.variants.every((v) => v.stock <= 0);
    const low = !out && p.stock <= 5;
    const isPerfume = p.world === 'perfume';
    const mediaHTML = p.image
      ? `<img class="main-img" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />${p.hoverImage ? `<img class="hover-img" src="${esc(p.hoverImage)}" alt="" loading="lazy" />` : ''}`
      : renderPerfumePlaceholder(p);

    return `
      <article class="prod-card reveal in" data-prod="${esc(p.id)}">
        <div class="prod-media" data-nav="#/product/${esc(p.slug)}" role="link" tabindex="0" aria-label="${esc(p.name)}">
          ${mediaHTML}
          <div class="prod-badges">
            <span class="badge ${isPerfume ? 'badge-plum' : p.world === 'gifts' ? 'badge-gold' : 'badge-olive'}">${isPerfume ? 'Perfume' : p.world === 'gifts' ? 'Gift' : 'Pantry'}</span>
            ${p.isNew ? `<span class="badge badge-dark">New</span>` : ''}
            ${out ? `<span class="badge badge-danger">${esc(T('shop.outOfStock'))}</span>` : low ? `<span class="badge badge-outline">Low Stock</span>` : ''}
            ${p.onOffer ? `<span class="badge badge-gold">Offer</span>` : ''}
          </div>
          <button type="button" class="prod-wish${wished ? ' active' : ''}" data-wish="${esc(p.id)}" aria-label="${esc(wished ? T('product.wishlisted') : T('product.wishlist'))}">
            ${I().get(wished ? 'heart-filled' : 'heart', 16)}
          </button>
          <div class="prod-quick-bar">
            <button type="button" class="btn btn-outline btn-sm" style="background:rgba(250,247,242,.95);" data-qv="${esc(p.id)}">${esc(T('shop.quickView'))}</button>
            <button type="button" class="btn btn-primary btn-sm" data-qadd="${esc(p.id)}" data-var="${esc(v0.id)}" ${out ? 'disabled' : ''}>${out ? esc(T('shop.outOfStock')) : esc(T('shop.quickAdd'))}</button>
          </div>
        </div>
        <div class="prod-info">
          <div class="prod-brand">${esc(p.brand)}</div>
          <h3 class="prod-name" data-nav="#/product/${esc(p.slug)}">${esc(p.name)}</h3>
          <div class="prod-meta-line">${isPerfume ? `${esc(p.perfumeMeta.family)} · ${esc(v0.label)}` : `${esc(v0.label)}`}</div>
          <div class="prod-price-row">
            <span class="prod-price tabular">${esc(Cur().formatVariantPrice(v0))}</span>
            ${v0.comparePKR ? `<span class="prod-compare tabular">${esc(Cur().formatPKR(v0.comparePKR))}</span>` : ''}
          </div>
        </div>
      </article>`;
  }

  function renderHeader(isHome) {
    const brand = Store().getBrand();
    const s = Store().state;
    const summary = Store().getCartSummary();
    const announcement = s.announcementOverride || T('announcement');
    const ctry = Store().getCountries()[s.country] || Store().getCountries().PK;

    return `
      <div class="announcement">${esc(announcement)}</div>
      <header class="site-header ${isHome ? 'over-hero' : 'solid'}" id="siteHeader">
        <div class="container header-inner">
          <a href="#/" class="header-brand" aria-label="${esc(brand.name)}">
            <span class="brand-seal">${esc(brand.monogram)}</span>
            <span class="brand-wordmark">
              <strong>${esc(brand.name)}</strong>
              <span>${esc(brand.tagline)}</span>
            </span>
          </a>

          <nav class="header-nav" aria-label="Primary">
            <button type="button" class="nav-item" data-mega="food">${esc(T('nav.food'))} ${I().get('chevron-down', 13)}</button>
            <button type="button" class="nav-item" data-mega="perfume">${esc(T('nav.perfumes'))} ${I().get('chevron-down', 13)}</button>
            <a href="#/shop/gifts" class="nav-item">${esc(T('nav.gifts'))}</a>
            <a href="#/shop/new" class="nav-item">${esc(T('nav.newArrivals'))}</a>
            <a href="#/shop/offers" class="nav-item">${esc(T('nav.offers'))}</a>
            <a href="#/about" class="nav-item">${esc(T('nav.ourStory'))}</a>
          </nav>

          <div class="header-utils">
            <button type="button" class="locale-btn" id="openLocaleBtn" aria-label="Region, language and currency">
              ${I().get('globe', 14)} ${esc(ctry.code)} · ${esc(s.lang.toUpperCase())} · ${esc(s.currency)}
            </button>
            <button type="button" class="icon-action" id="openSearchBtn" aria-label="${esc(T('bottom.search'))}">${I().get('search', 19)}</button>
            <a href="#/account?tab=wishlist" class="icon-action desktop-only" aria-label="${esc(T('nav.wishlist'))}">
              ${I().get('heart', 19)}
              ${s.wishlist.length ? `<span class="icon-badge">${s.wishlist.length}</span>` : ''}
            </a>
            <a href="#/account" class="icon-action desktop-only" aria-label="${esc(T('nav.account'))}">${I().get('user', 19)}</a>
            <button type="button" class="icon-action" id="openCartBtn" aria-label="${esc(T('nav.cart'))}">
              ${I().get('bag', 19)}
              <span class="icon-badge" id="hdrCartBadge">${summary.count}</span>
            </button>
            <button type="button" class="icon-action mobile-only" id="openMobileMenuBtn" aria-label="Menu">${I().get('menu', 21)}</button>
          </div>
        </div>
      </header>
      <div class="mega-menu" id="megaMenu"></div>`;
  }

  function renderMegaMenu(world) {
    const cats = window.DSConfig.categories.filter((c) => c.world === world || (world === 'food' && c.id === 'gifts'));
    const links = world === 'food'
      ? [
          ['#/shop/food', 'All Food & Beverages'],
          ['#/shop/food?cat=honey', 'Raw Highland Honey'],
          ['#/shop/food?cat=spices', 'Saffron & Whole Spices'],
          ['#/shop/food?cat=tea-coffee', 'Kahwa, Tea & Arabic Coffee'],
          ['#/shop/food?cat=pantry', 'Olive Oil & Royal Dates'],
          ['#/gift-builder', 'Build a Gourmet Gift Box']
        ]
      : [
          ['#/shop/perfumes', 'All Branded Perfumes'],
          ['#/shop/perfumes?cat=oud-amber', 'Oud, Amber & Gourmand'],
          ['#/shop/perfumes?cat=floral-fresh', 'Floral, Citrus & Fresh'],
          ['#/scent-finder', '5-Question Scent Finder Quiz'],
          ['#/gift-builder', 'Pair Scent + Pantry Gift']
        ];

    return `
      <div class="container mega-grid">
        <div>
          <div class="eyebrow">${world === 'food' ? 'The Pantry' : 'The Apothecary'}</div>
          <div class="mega-links">
            ${links.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join('')}
          </div>
        </div>
        <div class="mega-cards">
          ${cats.slice(0, 3).map((c) => `
            <a href="#/shop/${world === 'food' && c.id === 'gifts' ? 'gifts' : world + '?cat=' + c.id}" class="mega-card">
              <div class="mega-card-media"><img src="${esc(c.image)}" alt="${esc(c.name)}" /></div>
              <div class="mega-card-title">${esc(c.name)}</div>
            </a>`).join('')}
        </div>
      </div>`;
  }

  function renderFooter() {
    const brand = Store().getBrand();
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="header-brand" style="color:var(--color-ivory);margin-bottom:14px;">
                <span class="brand-seal">${esc(brand.monogram)}</span>
                <span class="brand-wordmark">
                  <strong>${esc(brand.name)}</strong>
                  <span>${esc(brand.tagline)}</span>
                </span>
              </div>
              <p style="font-size:var(--text-sm);max-width:300px;color:rgba(250,247,242,.72);">${esc(T('footer.about'))}</p>
              <div style="margin-top:16px;font-size:0.78rem;color:rgba(250,247,242,.6);">
                <div>${esc(brand.address)}</div>
                <div>${esc(brand.email)} · ${esc(brand.phoneDisplay)}</div>
              </div>
            </div>
            <div class="footer-col">
              <h4>${esc(T('footer.shopCol'))}</h4>
              <ul>
                <li><a href="#/shop/food">${esc(T('nav.food'))}</a></li>
                <li><a href="#/shop/perfumes">${esc(T('nav.perfumes'))}</a></li>
                <li><a href="#/shop/gifts">${esc(T('nav.gifts'))}</a></li>
                <li><a href="#/shop/new">${esc(T('nav.newArrivals'))}</a></li>
                <li><a href="#/shop/offers">${esc(T('nav.offers'))}</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>${esc(T('footer.expCol'))}</h4>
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
                <li><a href="#/returns">Returns Policy</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>${esc(T('footer.legalCol'))}</h4>
              <ul>
                <li><a href="#/privacy">Privacy Policy (Draft)</a></li>
                <li><a href="#/terms">Terms of Service (Draft)</a></li>
                <li><button type="button" id="footerLocaleBtn" class="btn-link" style="font-size:0.74rem;padding:0;background:none;border:none;border-bottom:1px solid var(--color-gold);color:rgba(250,247,242,.8);cursor:pointer;">Region &amp; Currency</button></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${esc(brand.name)}. ${esc(T('footer.rights'))}</span>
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
        <div style="text-align:center;padding:64px 16px;">
          <div style="opacity:.4;margin-bottom:12px;">${I().get('bag', 36)}</div>
          <h3 style="font-size:1.5rem;margin-bottom:6px;">${esc(T('cart.empty'))}</h3>
          <p style="font-size:var(--text-sm);color:var(--color-muted);margin-bottom:20px;">${esc(T('cart.emptyDesc'))}</p>
          <a href="#/shop" class="btn btn-primary" data-close-overlay>${esc(T('cart.continueShopping'))}</a>
        </div>`;
      return;
    }

    foot.style.display = 'flex';
    body.innerHTML = `
      ${sum.hasRestricted ? `<div class="notice warn" style="margin-bottom:14px;"><strong>Shipping restriction:</strong> ${sum.restrictedItems.length} item(s) in your bag cannot ship to ${esc(sum.countryObj.name)}. Remove them or switch destination at checkout.</div>` : ''}
      ${sum.items.map((item) => {
        if (item.customBox) {
          return `
            <div class="cart-row">
              <div class="cart-thumb"><img src="${esc(item.image)}" alt="Custom Gift Box" /></div>
              <div>
                <div style="display:flex;justify-content:space-between;gap:8px;">
                  <strong style="font-size:var(--text-sm);color:var(--color-charcoal);">${esc(item.name)}</strong>
                  <button type="button" class="icon-action" style="width:28px;height:28px;" data-cart-rm="${esc(item.key)}" aria-label="Remove">${I().get('trash', 14)}</button>
                </div>
                <div style="font-size:0.74rem;color:var(--color-muted);margin:3px 0;">${esc(item.summary)} · Wrap: ${esc(item.wrap)}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
                  <div class="qty-box">
                    <button type="button" data-cart-dec="${esc(item.key)}">${I().get('minus', 12)}</button>
                    <span>${item.qty}</span>
                    <button type="button" data-cart-inc="${esc(item.key)}">${I().get('plus', 12)}</button>
                  </div>
                  <strong class="tabular">${esc(Cur().formatAmount(item.lineDisplay))}</strong>
                </div>
              </div>
            </div>`;
        }
        return `
          <div class="cart-row">
            <div class="cart-thumb">
              ${item.product.image ? `<img src="${esc(item.product.image)}" alt="${esc(item.product.name)}" />` : `<div class="perfume-placeholder" style="padding:4px;--ph-bg:${esc(item.product.placeholderTint || '#2E1A2B')}"><span style="font-size:0.55rem;margin:auto;color:#D4B47C;">${I().get('flacon', 22)}</span></div>`}
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;gap:8px;">
                <a href="#/product/${esc(item.product.slug)}" data-close-overlay style="font-size:var(--text-sm);font-weight:600;color:var(--color-charcoal);line-height:1.25;">${esc(item.product.name)}</a>
                <button type="button" class="icon-action" style="width:28px;height:28px;" data-cart-rm="${esc(item.key)}" aria-label="Remove">${I().get('trash', 14)}</button>
              </div>
              <div style="font-size:0.74rem;color:var(--color-muted);margin-top:2px;">${esc(item.variant.label)}${item.restricted ? ' · <span style="color:var(--color-danger);font-weight:600;">Restricted</span>' : ''}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
                <div class="qty-box">
                  <button type="button" data-cart-dec="${esc(item.key)}" aria-label="Decrease">${I().get('minus', 12)}</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${esc(item.key)}" aria-label="Increase">${I().get('plus', 12)}</button>
                </div>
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
        <input id="drawerOrderNote" class="input" style="min-height:40px;" value="${esc(s.orderNote || '')}" placeholder="Delivery instructions or gift card text" />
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
      const val = document.getElementById('drawerCouponInput')?.value;
      const res = Store().applyCoupon(val);
      toast(res.message);
      renderCartDrawerBody();
    });
    body.querySelector('#rmCouponBtn')?.addEventListener('click', () => { Store().removeCoupon(); renderCartDrawerBody(); });
    body.querySelector('#drawerOrderNote')?.addEventListener('change', (e) => { Store().state.orderNote = e.target.value; });
  }

  function renderQuickView(productId) {
    const p = Store().getProductById(productId);
    if (!p) return;
    const modal = document.getElementById('dsModal');
    const content = document.getElementById('dsModalContent');
    let selectedVar = p.variants[0];

    const draw = () => {
      const media = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" style="width:100%;height:100%;object-fit:cover;" />` : renderPerfumePlaceholder(p);
      content.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px;align-items:start;">
          <div style="aspect-ratio:4/5;overflow:hidden;border-radius:var(--radius-xs);border:1px solid var(--color-line);">${media}</div>
          <div style="display:flex;flex-direction:column;gap:14px;padding-top:4px;">
            <span class="eyebrow" style="margin:0;">${esc(p.brand)}</span>
            <h2 style="font-size:2rem;">${esc(p.name)}</h2>
            <div style="font-size:1.25rem;font-weight:700;" class="tabular">${esc(Cur().formatVariantPrice(selectedVar))}</div>
            <p style="font-size:var(--text-sm);color:var(--color-charcoal-muted);">${esc(p.subtitle)}</p>
            <div class="variant-row">
              ${p.variants.map((v) => `<button type="button" class="variant-pill${v.id === selectedVar.id ? ' active' : ''}" data-qv-var="${esc(v.id)}" ${v.stock <= 0 ? 'disabled' : ''}>${esc(v.label)}</button>`).join('')}
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;">
              <button type="button" class="btn btn-primary" style="flex:1;" id="qvAddBtn" ${selectedVar.stock <= 0 ? 'disabled' : ''}>${selectedVar.stock <= 0 ? esc(T('shop.outOfStock')) : esc(T('product.addToCart'))}</button>
              <a href="#/product/${esc(p.slug)}" class="btn btn-outline" data-close-overlay>Full Details</a>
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
    document.getElementById('dsBackdrop').classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function renderLocaleModal() {
    const s = Store().state;
    const countries = Store().getCountries();
    const currencies = Store().getCurrencies();
    const modal = document.getElementById('dsModal');
    const content = document.getElementById('dsModalContent');
    content.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:20px;padding:8px 0;">
        <div>
          <span class="eyebrow">International Storefront</span>
          <h2 style="font-size:2rem;">Region, Language &amp; Currency</h2>
        </div>
        <div class="field">
          <label for="locCountry">Shipping Destination</label>
          <select id="locCountry" class="select">
            ${Object.values(countries).map((c) => `<option value="${c.code}" ${s.country === c.code ? 'selected' : ''}>${esc(c.name)} (${esc(c.dialCode)}) — ${c.codEnabled ? 'COD Available' : 'Prepaid / Bank'}</option>`).join('')}
          </select>
        </div>
        <div class="form-2">
          <div class="field">
            <label for="locLang">Language / Script</label>
            <select id="locLang" class="select">
              ${Object.entries(window.DSLocales).map(([k, v]) => `<option value="${k}" ${s.lang === k ? 'selected' : ''}>${esc(v.label)} (${v.dir.toUpperCase()})</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="locCur">Display Currency</label>
            <select id="locCur" class="select">
              ${Object.values(currencies).map((c) => `<option value="${c.code}" ${s.currency === c.code ? 'selected' : ''}>${esc(c.code)} — ${esc(c.name)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="notice">${esc(countries[s.country]?.dutyNotice || '')}</div>
        <button type="button" class="btn btn-primary" id="saveLocaleBtn">Save Preferences</button>
      </div>`;
    content.querySelector('#saveLocaleBtn').addEventListener('click', () => {
      Store().setCountry(document.getElementById('locCountry').value);
      Store().setCurrency(document.getElementById('locCur').value);
      Store().setLang(document.getElementById('locLang').value);
      window.DSApp.closeOverlays();
      toast('Region & language updated');
      window.DSApp.renderRoute();
    });
    modal.classList.add('open');
    document.getElementById('dsBackdrop').classList.add('open');
    document.body.classList.add('no-scroll');
  }

  return { esc, toast, renderPerfumePlaceholder, renderProductCard, renderHeader, renderMegaMenu, renderFooter, renderCartDrawerBody, renderQuickView, renderLocaleModal };
})();

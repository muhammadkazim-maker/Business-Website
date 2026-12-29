/* ==========================================================================
   Dar & Saffron — Application Bootstrap & Global Event Orchestration
   ========================================================================== */

window.DSApp = (function () {
  const Store = window.DSStore;
  const UI = window.DSUI;
  const Router = window.DSRouter;
  const I = window.DSIcons;

  function syncAnnouncementHeight() {
    const ann = document.querySelector('.announcement');
    if (ann) {
      document.documentElement.style.setProperty('--announcement-h', `${Math.ceil(ann.getBoundingClientRect().height)}px`);
    }
  }

  function closeOverlays() {
    document.getElementById('cartDrawer')?.classList.remove('open');
    document.getElementById('dsModal')?.classList.remove('open');
    document.getElementById('searchOverlay')?.classList.remove('open');
    document.getElementById('mobileMenu')?.classList.remove('open');
    document.getElementById('megaMenu')?.classList.remove('open');
    document.getElementById('dsBackdrop')?.classList.remove('open');
    document.body.classList.remove('no-scroll');
    syncHeaderScroll();
  }

  function openCart() {
    closeOverlays();
    UI.renderCartDrawerBody();
    document.getElementById('cartDrawer')?.classList.add('open');
    document.getElementById('dsBackdrop')?.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function openSearch() {
    closeOverlays();
    const ov = document.getElementById('searchOverlay');
    ov?.classList.add('open');
    document.body.classList.add('no-scroll');
    setTimeout(() => document.getElementById('globalSearchInput')?.focus(), 60);
    renderSearchResults('');
  }

  function renderSearchResults(q) {
    const out = document.getElementById('globalSearchResults');
    if (!out) return;
    const term = q.trim().toLowerCase();
    const list = Store.getProducts().filter((p) => {
      if (!term) return p.isFeatured;
      return (
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.subtitle.toLowerCase().includes(term) ||
        (p.perfumeMeta?.family || '').toLowerCase().includes(term) ||
        (p.perfumeMeta?.pyramid?.top || []).join(' ').toLowerCase().includes(term) ||
        (p.perfumeMeta?.pyramid?.heart || []).join(' ').toLowerCase().includes(term) ||
        (p.perfumeMeta?.pyramid?.base || []).join(' ').toLowerCase().includes(term)
      );
    }).slice(0, 8);

    out.innerHTML = list.length
      ? list.map((p) => `
        <a href="#/product/${UI.esc(p.slug)}" class="mega-card" data-close-overlay style="display:flex;align-items:center;gap:12px;padding:10px;">
          <div style="width:54px;height:68px;flex-shrink:0;overflow:hidden;border-radius:var(--radius-xs);background:var(--color-ivory-deep);">
            ${p.image ? `<img src="${UI.esc(p.image)}" alt="" style="width:100%;height:100%;object-fit:cover;" />` : `<div class="perfume-placeholder" style="padding:4px;--ph-bg:${UI.esc(p.placeholderTint || '#2E1A2B')}">${I.get('flacon', 18)}</div>`}
          </div>
          <div>
            <div style="font-size:0.65rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--color-muted);">${UI.esc(p.brand)}</div>
            <div style="font-family:var(--font-display);font-size:1.05rem;font-weight:600;color:var(--color-charcoal);">${UI.esc(p.name)}</div>
            <div style="font-size:0.78rem;font-weight:600;" class="tabular">${UI.esc(window.DSI18n.formatVariantPrice(p.variants[0]))}</div>
          </div>
        </a>`).join('')
      : `<div style="grid-column:1/-1;text-align:center;color:var(--color-muted);padding:32px;">No matches found for “${UI.esc(q)}”.</div>`;
  }

  function updateHeaderBadges() {
    const sum = Store.getCartSummary();
    const b1 = document.getElementById('hdrCartBadge');
    const b2 = document.getElementById('bottomCartBadge');
    if (b1) {
      b1.textContent = sum.count;
      b1.classList.remove('bump');
      void b1.offsetWidth;
      b1.classList.add('bump');
    }
    if (b2) b2.textContent = sum.count;
  }

  function observeReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    els.forEach((e) => io.observe(e));
  }

  function syncHeaderScroll() {
    const hdr = document.getElementById('siteHeader');
    if (!hdr) return;
    const isHome = hdr.classList.contains('over-hero');
    const scrolled = window.scrollY > 40;
    hdr.classList.toggle('scrolled', scrolled);
    if (isHome) hdr.classList.toggle('solid', scrolled);
  }

  function renderMobileMenu() {
    const brand = Store.getBrand();
    const T = (k) => window.DSI18n.t(k);
    const el = document.getElementById('mobileMenu');
    if (!el) return;
    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div class="header-brand" style="color:var(--color-ivory);">
          <span class="brand-seal">${UI.esc(brand.monogram)}</span>
          <span class="brand-wordmark"><strong>${UI.esc(brand.name)}</strong><span>${UI.esc(brand.tagline)}</span></span>
        </div>
        <button type="button" class="icon-action" style="color:var(--color-ivory);" data-close-overlay aria-label="Close">${I.get('x', 24)}</button>
      </div>
      <nav style="display:flex;flex-direction:column;gap:4px;">
        <a href="#/" data-close-overlay>Home</a>
        <a href="#/shop/food" data-close-overlay>${UI.esc(T('nav.food'))}</a>
        <a href="#/shop/perfumes" data-close-overlay>${UI.esc(T('nav.perfumes'))}</a>
        <a href="#/shop/gifts" data-close-overlay>${UI.esc(T('nav.gifts'))}</a>
        <a href="#/scent-finder" data-close-overlay>${UI.esc(T('nav.scentFinder'))}</a>
        <a href="#/gift-builder" data-close-overlay>${UI.esc(T('nav.giftBuilder'))}</a>
        <a href="#/about" data-close-overlay>${UI.esc(T('nav.ourStory'))}</a>
        <a href="#/account" data-close-overlay>${UI.esc(T('nav.account'))}</a>
        <a href="#/admin" data-close-overlay>${UI.esc(T('nav.admin'))}</a>
      </nav>
      <button type="button" class="btn btn-gold" id="mobLocaleBtn">${I.get('globe', 16)} Region · ${Store.state.country} · ${Store.state.lang.toUpperCase()} · ${Store.state.currency}</button>`;
    el.querySelector('#mobLocaleBtn')?.addEventListener('click', () => { closeOverlays(); UI.renderLocaleModal(); });
  }

  function renderBottomBar(path) {
    const T = (k) => window.DSI18n.t(k);
    const bar = document.getElementById('mobileBottomBar');
    if (!bar) return;
    const count = Store.getCartSummary().count;
    bar.innerHTML = `
      <a href="#/" class="bottom-tab ${path === '/' ? 'active' : ''}">${I.get('home', 19)}<span>${UI.esc(T('bottom.home'))}</span></a>
      <a href="#/shop" class="bottom-tab ${path.startsWith('/shop') ? 'active' : ''}">${I.get('grid', 19)}<span>${UI.esc(T('bottom.shop'))}</span></a>
      <button type="button" class="bottom-tab" id="botSearchBtn">${I.get('search', 19)}<span>${UI.esc(T('bottom.search'))}</span></button>
      <a href="#/account?tab=wishlist" class="bottom-tab">${I.get('heart', 19)}<span>${UI.esc(T('bottom.wishlist'))}</span></a>
      <button type="button" class="bottom-tab" id="botCartBtn">${I.get('bag', 19)}<span id="bottomCartBadge" class="icon-badge" style="top:4px;inset-inline-end:18%;">${count}</span><span>${UI.esc(T('bottom.cart'))}</span></button>`;
    bar.querySelector('#botSearchBtn')?.addEventListener('click', openSearch);
    bar.querySelector('#botCartBtn')?.addEventListener('click', openCart);
  }

  function renderCookieBanner() {
    const el = document.getElementById('cookieBanner');
    if (!el) return;
    if (Store.state.cookieConsent) { el.style.display = 'none'; return; }
    el.style.display = 'flex';
    el.innerHTML = `
      <p>${UI.esc(window.DSI18n.t('cookie.text'))}</p>
      <div style="display:flex;gap:8px;flex-shrink:0;">
        <button type="button" class="btn btn-outline-light btn-sm" id="cookieDecline">${UI.esc(window.DSI18n.t('cookie.decline'))}</button>
        <button type="button" class="btn btn-gold btn-sm" id="cookieAccept">${UI.esc(window.DSI18n.t('cookie.accept'))}</button>
      </div>`;
    el.querySelector('#cookieAccept').addEventListener('click', () => { Store.state.cookieConsent = 'all'; Store.emit(); el.style.display = 'none'; });
    el.querySelector('#cookieDecline').addEventListener('click', () => { Store.state.cookieConsent = 'essential'; Store.emit(); el.style.display = 'none'; });
  }

  function renderRoute() {
    window.DSI18n.applyDocumentDirection();
    const route = Router.parse();
    const first = route.segments[0] || '';
    const isHome = first === '';

    document.getElementById('headerHost').innerHTML = UI.renderHeader(isHome);
    document.getElementById('footerHost').innerHTML = UI.renderFooter();

    let viewKey = 'home';
    if (first === 'shop') viewKey = 'shop';
    else if (first === 'product') viewKey = 'product';
    else if (first === 'scent-finder') viewKey = 'scentFinder';
    else if (first === 'gift-builder') viewKey = 'giftBuilder';
    else if (first === 'checkout') viewKey = 'checkout';
    else if (first === 'account') viewKey = 'account';
    else if (first === 'admin') viewKey = 'admin';
    else if (['about', 'contact', 'faq', 'shipping', 'returns', 'privacy', 'terms'].includes(first)) viewKey = first;
    else if (!isHome) viewKey = 'notFound';

    const viewFn = window.DSViews[viewKey] || window.DSViews.notFound;
    document.getElementById('appMain').innerHTML = viewFn(route);

    /* Update dynamic SEO title */
    const bName = Store.getBrand().name;
    document.title = isHome ? `${bName} — Fine Pantry & Curated Perfumery` : `${viewKey.toUpperCase()} · ${bName}`;

    /* Hook view JS */
    if (window.DSViewHooks?.[viewKey]) window.DSViewHooks[viewKey](route);

    /* Wire header controls */
    document.getElementById('openCartBtn')?.addEventListener('click', openCart);
    document.getElementById('openSearchBtn')?.addEventListener('click', openSearch);
    document.getElementById('openLocaleBtn')?.addEventListener('click', UI.renderLocaleModal);
    document.getElementById('footerLocaleBtn')?.addEventListener('click', UI.renderLocaleModal);
    document.getElementById('openMobileMenuBtn')?.addEventListener('click', () => {
      renderMobileMenu();
      document.getElementById('mobileMenu')?.classList.add('open');
      document.body.classList.add('no-scroll');
    });

    /* Mega menu */
    const mega = document.getElementById('megaMenu');
    document.querySelectorAll('[data-mega]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const world = btn.dataset.mega;
        if (mega.classList.contains('open') && mega.dataset.world === world) {
          mega.classList.remove('open');
        } else {
          mega.innerHTML = UI.renderMegaMenu(world);
          mega.dataset.world = world;
          mega.classList.add('open');
        }
      });
    });

    /* WhatsApp FAB — hidden on checkout, admin & gift builder to prevent button collisions */
    const wa = document.getElementById('whatsappFab');
    if (wa) {
      wa.href = `https://wa.me/${Store.getBrand().whatsappNumber}`;
      wa.innerHTML = I.get('message', 22);
      wa.style.display = ['checkout', 'admin', 'gift-builder'].includes(first) ? 'none' : 'inline-flex';
    }

    renderBottomBar(route.path);
    renderCookieBanner();
    syncAnnouncementHeight();
    syncHeaderScroll();
    observeReveals();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function bindGlobal() {
    window.addEventListener('hashchange', () => { closeOverlays(); renderRoute(); });
    window.addEventListener('ds:route', () => { closeOverlays(); renderRoute(); });
    window.addEventListener('scroll', syncHeaderScroll, { passive: true });
    window.addEventListener('resize', syncAnnouncementHeight, { passive: true });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeOverlays(); });

    /* Global click delegation */
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-overlay]')) { closeOverlays(); return; }
      const wishBtn = e.target.closest('[data-wish]');
      if (wishBtn) {
        const added = Store.toggleWishlist(wishBtn.dataset.wish);
        wishBtn.classList.toggle('active', added);
        wishBtn.innerHTML = I.get(added ? 'heart-filled' : 'heart', 16);
        UI.toast(added ? 'Saved to wishlist' : 'Removed from wishlist');
        return;
      }
      const qvBtn = e.target.closest('[data-qv]');
      if (qvBtn) { UI.renderQuickView(qvBtn.dataset.qv); return; }
      const qaBtn = e.target.closest('[data-qadd]');
      if (qaBtn) {
        if (Store.addToCart(qaBtn.dataset.qadd, qaBtn.dataset.var, 1)) {
          UI.toast('Added to bag');
          openCart();
        }
        return;
      }
      const navTarget = e.target.closest('[data-nav]');
      if (navTarget) { Router.go(navTarget.dataset.nav); return; }

      /* Click outside mega menu closes it */
      if (!e.target.closest('#megaMenu') && !e.target.closest('[data-mega]')) {
        document.getElementById('megaMenu')?.classList.remove('open');
      }
    });

    document.getElementById('dsBackdrop')?.addEventListener('click', closeOverlays);
    document.getElementById('cartCloseBtn')?.addEventListener('click', closeOverlays);
    document.getElementById('modalCloseBtn')?.addEventListener('click', closeOverlays);
    document.getElementById('searchCloseBtn')?.addEventListener('click', closeOverlays);
    document.getElementById('globalSearchInput')?.addEventListener('input', (e) => renderSearchResults(e.target.value));

    Store.subscribe(() => {
      updateHeaderBadges();
      if (document.getElementById('cartDrawer')?.classList.contains('open')) UI.renderCartDrawerBody();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindGlobal();
    renderRoute();
  });

  return { renderRoute, openCart, openSearch, closeOverlays };
})();

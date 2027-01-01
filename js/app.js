/* ==========================================================================
   Mahdi Flourish Collection (MFC) — App Bootstrap & Crash-Proof Orchestration
   Debounced search (150ms), rAF-throttled passive scroll, safe route fallback.
   ========================================================================== */

window.DSApp = (function () {
  const Store = window.DSStore;
  const UI = window.DSUI;
  const Router = window.DSRouter;
  const I = window.DSIcons;

  let searchTimer = null;
  let scrollTicking = false;
  let revealObserver = null;
  let revealFallbackTimer = null;

  function stopHeroSlider() {
    if (window.__mfcHeroSliderTimer) {
      clearInterval(window.__mfcHeroSliderTimer);
      window.__mfcHeroSliderTimer = null;
    }
    if (typeof window.__mfcHeroLeaveTimer === 'function') {
      try { window.__mfcHeroLeaveTimer(); } catch (_) {}
      window.__mfcHeroLeaveTimer = null;
    }
    if (window.__mfcHeroVisibilityHandler) {
      document.removeEventListener('visibilitychange', window.__mfcHeroVisibilityHandler);
      window.__mfcHeroVisibilityHandler = null;
    }
  }

  function hasOpenOverlay() {
    return ['cartDrawer', 'dsModal', 'searchOverlay', 'mobileMenu'].some((id) =>
      document.getElementById(id)?.classList.contains('open')
    ) || Boolean(document.querySelector('#filterPanel.mobile-open'));
  }

  function closeOverlays() {
    ['cartDrawer', 'dsModal', 'searchOverlay', 'mobileMenu', 'dsBackdrop'].forEach((id) => {
      document.getElementById(id)?.classList.remove('open');
    });
    document.querySelector('#filterPanel.mobile-open')?.classList.remove('mobile-open');
    document.body.classList.remove('no-scroll');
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
    document.getElementById('searchOverlay')?.classList.add('open');
    document.body.classList.add('no-scroll');
    setTimeout(() => document.getElementById('globalSearchInput')?.focus(), 60);
    renderSearchResults('');
  }

  function renderSearchResults(q) {
    const out = document.getElementById('globalSearchResults');
    if (!out) return;
    const term = String(q || '').trim().toLowerCase();
    const list = Store.getProducts().filter((p) => {
      if (!p || !Array.isArray(p.variants) || !p.variants.length) return false;
      if (!term) return p.isFeatured;
      return (
        (p.name || '').toLowerCase().includes(term) ||
        (p.brand || '').toLowerCase().includes(term) ||
        (p.category || '').toLowerCase().includes(term) ||
        (p.subtitle || '').toLowerCase().includes(term) ||
        (p.perfumeMeta?.family || '').toLowerCase().includes(term)
      );
    }).slice(0, 16);

    out.innerHTML = list.length
      ? list.map((p) => {
          const cat = UI.getCat(p.category);
          return `
            <a href="#/product/${UI.esc(p.slug || p.id)}" class="search-item" data-close-overlay>
              <div style="width:52px;height:66px;flex-shrink:0;overflow:hidden;border-radius:8px;background:var(--color-ivory-deep);">
                ${p.image ? `<img src="${UI.esc(p.image)}" alt="" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;" />` : `<div class="mfc-placeholder" style="padding:4px;--ph-bg:${UI.esc(p.placeholderTint || cat.tint)}"><span class="ph-icon">${I.get(p.placeholderIcon || cat.icon, 20)}</span></div>`}
              </div>
              <div style="min-width:0;">
                <div style="font-size:0.65rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--color-muted);">${UI.esc(cat.name)}</div>
                <div style="font-family:var(--font-display);font-size:1.05rem;font-weight:600;color:var(--color-charcoal);line-height:1.2;">${UI.esc(p.name)}</div>
                <div style="font-size:0.78rem;font-weight:700;color:var(--color-emerald);" class="tabular">${UI.esc(window.DSI18n.formatVariantPrice(p.variants[0]))}</div>
              </div>
            </a>`;
        }).join('')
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
    if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
    clearTimeout(revealFallbackTimer);

    const els = [...document.querySelectorAll('.reveal')];
    if (!els.length) return;

    // Gentle 30ms stagger capped at 180ms for visible card grids
    const bandCounters = new WeakMap();
    els.forEach((el) => {
      const parent = el.parentElement;
      if (parent && parent.classList.contains('product-grid')) {
        const idx = bandCounters.get(parent) || 0;
        bandCounters.set(parent, idx + 1);
        el.style.transitionDelay = `${Math.min(idx * 30, 180)}ms`;
      }
    });

    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          revealObserver?.unobserve(en.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '40px 0px' });

    const vh = window.innerHeight || 900;
    els.forEach((e) => {
      if (e.getBoundingClientRect().top < vh * 1.15) e.classList.add('in');
      else revealObserver.observe(e);
    });

    // Ironclad safety net: never leave any element stuck invisible
    revealFallbackTimer = setTimeout(() => {
      els.forEach((e) => {
        if (!e.classList.contains('in') && e.getBoundingClientRect().top < (window.innerHeight || 900) * 1.35) {
          e.classList.add('in');
        }
      });
    }, 600);
  }

  function spawnRipple(e) {
    try {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      const target = e.target?.closest?.('.btn, .mfc-nav-link, .col-tile, .cat-title-box, .cat-band-link, .icon-action, .bottom-tab, .cat-mobile-filter-btn, .cat-apply-btn, .cat-reset-btn, .prod-btn, .chip, .variant-pill, .quiz-opt, .admin-tab');
      if (!target || target.disabled) return;
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const size = Math.max(rect.width, rect.height);
      const r = document.createElement('span');
      r.className = 'mfc-ripple';
      r.style.width = `${size}px`;
      r.style.height = `${size}px`;
      r.style.left = `${(e.clientX || rect.left + rect.width / 2) - rect.left - size / 2}px`;
      r.style.top = `${(e.clientY || rect.top + rect.height / 2) - rect.top - size / 2}px`;
      target.classList.add('mfc-ripple-host');
      target.appendChild(r);
      const cleanup = () => { if (r.parentNode) r.parentNode.removeChild(r); };
      r.addEventListener('animationend', cleanup, { once: true });
      setTimeout(cleanup, 500);
    } catch (_) {}
  }

  function syncHeaderScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      document.getElementById('siteHeader')?.classList.toggle('scrolled', window.scrollY > 18);
      scrollTicking = false;
    });
  }

  function renderMobileMenu() {
    const brand = Store.getBrand();
    const T = (k, fb) => window.DSI18n.t(k, fb);
    const el = document.getElementById('mobileMenu');
    if (!el) return;
    const navItems = window.DSConfig.navItems || [];
    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <div style="background:#FFFFFF;padding:5px 10px;border-radius:10px;display:inline-flex;">
          <img src="${UI.esc(brand.logo)}" alt="${UI.esc(brand.name)}" style="height:34px;width:auto;object-fit:contain;" />
        </div>
        <button type="button" class="icon-action" style="color:#FFFFFF;background:rgba(255,255,255,0.14);border-color:rgba(255,255,255,0.3);" data-close-overlay aria-label="Close">${I.get('x', 22)}</button>
      </div>
      <nav style="display:flex;flex-direction:column;gap:4px;">
        ${navItems.map((item) => {
          const r = Router.parse();
          const s0 = r.segments?.[0] || '';
          const s1 = r.segments?.[1] || '';
          const act = item.match === '' ? s0 === '' : (s0 === 'shop' && s1 === item.match);
          return `<a href="${item.href}" class="${act ? 'active' : ''}"${act ? ' aria-current="page"' : ''} data-close-overlay>${UI.esc(T(`nav.${item.key}`, item.label))}</a>`;
        }).join('')}
        <a href="#/scent-finder" data-close-overlay>${UI.esc(T('nav.scentFinder'))}</a>
        <a href="#/gift-builder" data-close-overlay>${UI.esc(T('nav.giftBuilder'))}</a>
        <a href="#/account" data-close-overlay>${UI.esc(T('nav.account'))}</a>
        <a href="#/admin" data-close-overlay>${UI.esc(T('nav.admin'))}</a>
      </nav>`;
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
    el.querySelector('#cookieAccept')?.addEventListener('click', () => { Store.state.cookieConsent = 'all'; Store.emit(); el.style.display = 'none'; });
    el.querySelector('#cookieDecline')?.addEventListener('click', () => { Store.state.cookieConsent = 'essential'; Store.emit(); el.style.display = 'none'; });
  }

  function renderRoute() {
    try {
      stopHeroSlider();
      window.DSI18n.applyDocumentDirection();
      const route = Router.parse();
      const first = route.segments[0] || '';
      const isHome = first === '';
      const hasFullBleedHero = isHome || first === 'shop';

      document.body.classList.toggle('is-home', isHome);
      document.body.classList.toggle('is-shop-hero', first === 'shop');
      document.body.classList.toggle('is-inner', !hasFullBleedHero);

      document.getElementById('headerHost').innerHTML = UI.renderHeader(route);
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

      const viewFn = window.DSViews?.[viewKey] || window.DSViews?.notFound;
      const mainEl = document.getElementById('appMain');
      if (mainEl) {
        mainEl.innerHTML = typeof viewFn === 'function' ? viewFn(route) : '<div class="container section"><h1>Mahdi Flourish Collection</h1></div>';
      }

      const b = Store.getBrand();
      document.title = isHome ? `${b.name} (${b.shortName}) — ${b.tagline}` : `${first.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} · ${b.name}`;

      if (typeof window.DSViewHooks?.[viewKey] === 'function') window.DSViewHooks[viewKey](route);

      const wa = document.getElementById('whatsappFab');
      if (wa) {
        wa.href = `https://wa.me/${b.whatsappNumber}`;
        wa.innerHTML = I.get('message', 22);
        wa.style.display = ['checkout', 'admin', 'gift-builder'].includes(first) ? 'none' : 'inline-flex';
      }

      renderBottomBar(route.path);
      renderCookieBanner();
      window.scrollTo({ top: 0, behavior: 'instant' });
      syncHeaderScroll();
      if (mainEl) {
        mainEl.classList.remove('route-enter');
        void mainEl.offsetWidth;
        mainEl.classList.add('route-enter');
      }
      observeReveals();
    } catch (err) {
      console.error('Route render recovered:', err);
      const main = document.getElementById('appMain');
      if (main && window.DSViews?.notFound) main.innerHTML = window.DSViews.notFound();
    }
  }

  function bindGlobal() {
    window.addEventListener('hashchange', () => { closeOverlays(); renderRoute(); });
    window.addEventListener('ds:route', () => { closeOverlays(); renderRoute(); });
    window.addEventListener('scroll', syncHeaderScroll, { passive: true });
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth >= 1080) {
          document.getElementById('mobileMenu')?.classList.remove('open');
          if (!hasOpenOverlay()) document.body.classList.remove('no-scroll');
        }
      }, 120);
    }, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeOverlays(); return; }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-nav][role="link"]')) {
        e.preventDefault();
        Router.go(e.target.dataset.nav);
      }
    });
    document.addEventListener('pointerdown', spawnRipple, { passive: true });
    document.addEventListener('error', (e) => {
      const img = e.target;
      if (img && img.tagName === 'IMG' && !img.dataset.errHandled) {
        img.dataset.errHandled = '1';
        img.style.opacity = '0';
      }
    }, true);

    document.addEventListener('click', (e) => {
      if (e.target.closest('#openCartBtn, #botCartBtn')) { openCart(); return; }
      if (e.target.closest('#openSearchBtn, #botSearchBtn')) { openSearch(); return; }
      if (e.target.closest('#openMobileMenuBtn')) {
        renderMobileMenu();
        document.getElementById('mobileMenu')?.classList.add('open');
        document.body.classList.add('no-scroll');
        return;
      }
      if (e.target.closest('[data-close-overlay]')) { closeOverlays(); return; }
      const wishBtn = e.target.closest('[data-wish]');
      if (wishBtn) {
        e.stopPropagation();
        const added = Store.toggleWishlist(wishBtn.dataset.wish);
        const iconSize = wishBtn.closest('.prod-card') ? 12 : 15;
        wishBtn.classList.toggle('active', added);
        wishBtn.innerHTML = I.get(added ? 'heart-filled' : 'heart', iconSize);
        wishBtn.classList.remove('heart-pop');
        void wishBtn.offsetWidth;
        wishBtn.classList.add('heart-pop');
        UI.toast(added ? 'Saved to wishlist' : 'Removed from wishlist');
        return;
      }
      const cardAddBtn = e.target.closest('[data-card-add]');
      if (cardAddBtn) {
        e.stopPropagation();
        if (Store.addToCart(cardAddBtn.dataset.cardAdd, cardAddBtn.dataset.var, 1)) {
          cardAddBtn.classList.add('is-added');
          const prevLabel = cardAddBtn.dataset.origLabel || cardAddBtn.textContent;
          cardAddBtn.dataset.origLabel = prevLabel;
          cardAddBtn.textContent = 'Added ✓';
          clearTimeout(cardAddBtn._addedTimer);
          cardAddBtn._addedTimer = setTimeout(() => {
            cardAddBtn.classList.remove('is-added');
            cardAddBtn.textContent = prevLabel;
          }, 1200);
          UI.toast('Added to My Cart');
        }
        return;
      }
      const buyNowBtn = e.target.closest('[data-buy-now]');
      if (buyNowBtn) {
        e.stopPropagation();
        if (Store.addToCart(buyNowBtn.dataset.buyNow, buyNowBtn.dataset.var, 1)) {
          UI.toast('Added to My Cart');
          Router.go('/checkout');
        }
        return;
      }
      const qaBtn = e.target.closest('[data-qadd]');
      if (qaBtn) {
        e.stopPropagation();
        if (Store.addToCart(qaBtn.dataset.qadd, qaBtn.dataset.var, 1)) { UI.toast('Added to My Cart'); openCart(); }
        return;
      }
      const navTarget = e.target.closest('[data-nav]');
      if (navTarget) { Router.go(navTarget.dataset.nav); }
    });

    document.getElementById('dsBackdrop')?.addEventListener('click', closeOverlays);
    document.getElementById('dsModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'dsModal') closeOverlays();
    });
    document.getElementById('cartCloseBtn')?.addEventListener('click', closeOverlays);
    document.getElementById('modalCloseBtn')?.addEventListener('click', closeOverlays);
    document.getElementById('searchCloseBtn')?.addEventListener('click', closeOverlays);
    document.getElementById('globalSearchInput')?.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => renderSearchResults(e.target.value), 150);
    });

    Store.subscribe(() => {
      updateHeaderBadges();
      if (document.getElementById('cartDrawer')?.classList.contains('open')) UI.renderCartDrawerBody();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindGlobal();
    renderRoute();
  });

  return { renderRoute, openCart, openSearch, closeOverlays, stopHeroSlider };
})();

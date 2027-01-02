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
  let searchModeOpen = false;
  let searchSelectedCat = 'all';
  let savedScrollBeforeSearch = 0;
  let searchCloseTimer = null;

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

  function stopCollectionsCarousel() {
    if (window.__mfcCollectionsTimer) {
      clearInterval(window.__mfcCollectionsTimer);
      window.__mfcCollectionsTimer = null;
    }
    if (window.__mfcCollectionsTouchTimer) {
      clearTimeout(window.__mfcCollectionsTouchTimer);
      window.__mfcCollectionsTouchTimer = null;
    }
    if (window.__mfcCollectionsVisHandler) {
      document.removeEventListener('visibilitychange', window.__mfcCollectionsVisHandler);
      window.__mfcCollectionsVisHandler = null;
    }
    window.__mfcRefreshCollectionsCarousel = null;
  }

  function stopDealTimer() {
    if (window.__mfcDealTimer) {
      clearInterval(window.__mfcDealTimer);
      window.__mfcDealTimer = null;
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
    openSearchMode();
    setTimeout(() => document.getElementById('mfcSearchInput')?.focus(), 40);
  }

  function openSearchMode() {
    const panel = document.getElementById('mfcSearchPanel');
    const clearBtn = document.getElementById('mfcSearchClear');
    const pill = document.getElementById('mfcSearchPill');
    if (!panel) return;
    clearTimeout(searchCloseTimer);
    panel.classList.remove('is-closing');
    if (!searchModeOpen) {
      savedScrollBeforeSearch = window.scrollY || 0;
      searchModeOpen = true;
      searchSelectedCat = 'all';
      document.body.classList.add('search-mode-open');
      panel.hidden = false;
      window.scrollTo({ top: 0, behavior: 'instant' });
      void panel.offsetWidth;
      panel.classList.add('is-visible');
    } else if (!panel.classList.contains('is-visible')) {
      panel.classList.add('is-visible');
    }
    if (clearBtn) clearBtn.hidden = false;
    pill?.classList.add('is-active');
    renderSearchResults(document.getElementById('mfcSearchInput')?.value || '');
  }

  function closeSearchMode(restoreScroll = true, immediate = false) {
    if (!searchModeOpen) return;
    searchModeOpen = false;
    searchSelectedCat = 'all';
    clearTimeout(searchTimer);
    clearTimeout(searchCloseTimer);
    const panel = document.getElementById('mfcSearchPanel');
    const input = document.getElementById('mfcSearchInput');
    const clearBtn = document.getElementById('mfcSearchClear');
    const pill = document.getElementById('mfcSearchPill');
    if (input) { input.value = ''; input.blur(); }
    if (clearBtn) clearBtn.hidden = true;
    pill?.classList.remove('is-active');

    const finishClose = () => {
      document.body.classList.remove('search-mode-open');
      if (panel) {
        panel.hidden = true;
        panel.classList.remove('is-visible', 'is-closing');
      }
      if (restoreScroll) {
        window.requestAnimationFrame(() => window.scrollTo({ top: savedScrollBeforeSearch, behavior: 'instant' }));
      }
      syncHeaderScroll();
    };

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (immediate || prefersReduced || !panel) {
      finishClose();
    } else {
      panel.classList.remove('is-visible');
      panel.classList.add('is-closing');
      searchCloseTimer = setTimeout(finishClose, 180);
    }
  }

  function renderSearchResults(q) {
    const out = document.getElementById('mfcSearchResults');
    const catsEl = document.getElementById('mfcSearchCats');
    const titleEl = document.getElementById('mfcSearchTitle');
    const eyebrowEl = document.getElementById('mfcSearchEyebrow');
    if (!out) return;

    const cats = window.DSConfig?.categories || [];
    if (catsEl) {
      const catButtons = [
        `<button type="button" class="mfc-search-cat-pill${searchSelectedCat === 'all' ? ' active' : ''}" data-search-cat="all" style="--sd:0ms">All Departments</button>`,
        ...cats.map((c, i) => `<button type="button" class="mfc-search-cat-pill${searchSelectedCat === c.id ? ' active' : ''}" data-search-cat="${UI.esc(c.id)}" style="--sd:${Math.min(i + 1, 9) * 22}ms">${UI.esc(c.name)}</button>`)
      ];
      catsEl.innerHTML = catButtons.join('');
    }

    const term = String(q || '').trim().toLowerCase();
    const allValid = Store.getProducts().filter((p) => p && Array.isArray(p.variants) && p.variants.length);
    let list = allValid.filter((p) => searchSelectedCat === 'all' || p.category === searchSelectedCat);

    if (term) {
      list = list.filter((p) =>
        (p.name || '').toLowerCase().includes(term) ||
        (p.brand || '').toLowerCase().includes(term) ||
        (p.category || '').toLowerCase().includes(term) ||
        (UI.getCat(p.category).name || '').toLowerCase().includes(term) ||
        (p.subtitle || '').toLowerCase().includes(term) ||
        (p.perfumeMeta?.family || '').toLowerCase().includes(term) ||
        (p.foodMeta?.origin || '').toLowerCase().includes(term)
      );
      if (eyebrowEl) eyebrowEl.textContent = 'Live Search Results';
      if (titleEl) titleEl.textContent = list.length ? `${list.length} match${list.length === 1 ? '' : 'es'} for “${q.trim()}”` : `No matches for “${q.trim()}”`;
    } else if (searchSelectedCat !== 'all') {
      const catName = UI.getCat(searchSelectedCat).name;
      if (eyebrowEl) eyebrowEl.textContent = 'Department Filter';
      if (titleEl) titleEl.textContent = `${catName} (${list.length} items)`;
    } else {
      const featured = list.filter((p) => p.isFeatured);
      list = (featured.length >= 6 ? featured : list).slice(0, 12);
      if (eyebrowEl) eyebrowEl.textContent = 'Quick Discovery';
      if (titleEl) titleEl.textContent = 'Popular Picks & Departments';
    }

    out.innerHTML = list.length
      ? list.map((p) => UI.renderProductCard(p, true)).join('')
      : `<div class="mfc-search-empty">
          <div class="mfc-search-empty-icon">${I.get('search', 26)}</div>
          <h3>No matching items found</h3>
          <p>Try searching a broader term like “Hijab”, “Oud”, “Honey”, “Abaya”, or pick a department above.</p>
          <button type="button" class="btn btn-outline btn-sm" id="mfcSearchResetBtn">Clear Filters</button>
        </div>`;
    out.querySelectorAll('.reveal').forEach((el) => el.classList.add('reveal-visible'));
    out.querySelectorAll('.prod-card').forEach((card, i) => {
      card.style.setProperty('--sd', `${Math.min(i, 9) * 22}ms`);
    });
    document.getElementById('mfcSearchResetBtn')?.addEventListener('click', () => {
      searchSelectedCat = 'all';
      const inp = document.getElementById('mfcSearchInput');
      if (inp) { inp.value = ''; inp.focus(); }
      renderSearchResults('');
    });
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

  function initScrollReveal() {
    if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
    clearTimeout(revealFallbackTimer);

    const els = [...document.querySelectorAll('.reveal')];
    if (!els.length) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('reveal-visible'));
      return;
    }

    const revealElement = (el, delayMs) => {
      if (el.classList.contains('reveal-visible')) return;
      if (delayMs > 0) el.style.transitionDelay = `${delayMs}ms`;
      el.classList.add('reveal-visible');
      // Clear inline delay after entrance completes so no hover/transition ever lags
      if (delayMs > 0) {
        setTimeout(() => { el.style.transitionDelay = ''; }, delayMs + 460);
      }
      revealObserver?.unobserve(el);
    };

    revealObserver = new IntersectionObserver((entries) => {
      let batchIdx = 0;
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const delayMs = Math.min(batchIdx * 30, 120);
        batchIdx++;
        revealElement(en.target, delayMs);
      });
    }, { threshold: 0.02, rootMargin: '0px 0px 40px 0px' });

    const vh = window.innerHeight || 900;
    let initIdx = 0;
    els.forEach((e) => {
      if (e.classList.contains('reveal-visible')) return;
      const rect = e.getBoundingClientRect();
      if (rect.top < vh * 1.04) {
        revealElement(e, rect.top >= 0 ? Math.min(initIdx * 25, 100) : 0);
        if (rect.top >= 0) initIdx++;
      } else {
        revealObserver.observe(e);
      }
    });

    // Anti-stuck failsafe: guarantee no visible element ever stays invisible
    revealFallbackTimer = setTimeout(() => {
      els.forEach((e) => {
        if (!e.classList.contains('reveal-visible')) {
          const rect = e.getBoundingClientRect();
          if (rect.top < (window.innerHeight || 900) * 1.2) {
            revealElement(e, 0);
          }
        }
      });
    }, 420);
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
      const y = window.scrollY || 0;
      document.getElementById('siteHeader')?.classList.toggle('scrolled', y > 18);

      // Discreet top reading progress indicator (GPU scaleX only)
      const prog = document.getElementById('mfcScrollProgress');
      if (prog) {
        if (searchModeOpen) {
          prog.classList.remove('active');
        } else {
          const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          const ratio = maxScroll > 40 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
          prog.style.transform = `scaleX(${ratio.toFixed(4)})`;
          prog.classList.toggle('active', y > 24 && maxScroll > 40);
        }
      }

      // Restrained desktop-only hero background parallax (<= 28px GPU shift)
      const slider = document.getElementById('heroSlider');
      if (slider) {
        const allowParallax = window.innerWidth >= 960 && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (allowParallax && y < 900) {
          slider.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`;
        } else if (slider.style.transform) {
          slider.style.transform = '';
        }
      }

      scrollTicking = false;
    });
  }

  function renderMobileMenu() {
    const brand = Store.getBrand();
    const T = (k, fb) => window.DSI18n.t(k, fb);
    const el = document.getElementById('mobileMenu');
    if (!el) return;
    const r = Router.parse();
    const s0 = r.segments?.[0] || '';
    const s1 = r.segments?.[1] || '';
    const navItems = window.MFCBackend?.getOrderedNavItems?.() || window.DSConfig.navItems || [];
    const moreItems = [
      { href: '#/scent-finder', label: T('nav.scentFinder', 'Scent Finder'), act: s0 === 'scent-finder' },
      { href: '#/gift-builder', label: T('nav.giftBuilder', 'Gift Builder'), act: s0 === 'gift-builder' },
      { href: '#/account', label: T('nav.account', 'Account'), act: s0 === 'account' },
      { href: '#/admin', label: T('nav.admin', 'Admin'), act: s0 === 'admin' }
    ];
    el.innerHTML = `
      <div class="mobile-menu-head">
        <a href="#/" class="mobile-menu-logo" data-close-overlay aria-label="${UI.esc(brand.name)}">
          <img src="${UI.esc(brand.logo)}" alt="${UI.esc(brand.name)}" />
        </a>
        <button type="button" class="icon-action mobile-menu-close" data-close-overlay aria-label="Close menu">${I.get('x', 20)}</button>
      </div>
      <nav class="mobile-menu-nav" aria-label="Mobile navigation">
        ${navItems.map((item, idx) => {
          const act = item.match === '' ? s0 === '' : (s0 === 'shop' && s1 === item.match);
          return `<a href="${item.href}" class="${act ? 'active' : ''}" style="--i:${idx}"${act ? ' aria-current="page"' : ''} data-close-overlay><span class="mobile-menu-label">${UI.esc(T(`nav.${item.key}`, item.label))}</span><span class="mobile-menu-chev" aria-hidden="true">›</span></a>`;
        }).join('')}
        <div class="mobile-menu-divider" role="presentation"><span>More</span></div>
        ${moreItems.map((m, j) => {
          const idx = navItems.length + j;
          return `<a href="${m.href}" class="is-secondary${m.act ? ' active' : ''}" style="--i:${idx}"${m.act ? ' aria-current="page"' : ''} data-close-overlay><span class="mobile-menu-label">${UI.esc(m.label)}</span><span class="mobile-menu-chev" aria-hidden="true">›</span></a>`;
        }).join('')}
      </nav>`;
  }

  function renderBottomBar(path) {
    const T = (k) => window.DSI18n.t(k);
    const bar = document.getElementById('mobileBottomBar');
    if (!bar) return;
    const count = Store.getCartSummary().count;
    bar.innerHTML = `
      <a href="#/" class="bottom-tab ${path === '/' ? 'active' : ''}">${I.get('home', 19)}<span>${UI.esc(T('bottom.home'))}</span></a>
      <button type="button" class="bottom-tab ${path.startsWith('/shop/') ? 'active' : ''}" id="botExploreBtn">${I.get('grid', 19)}<span>${UI.esc(T('bottom.shop'))}</span></button>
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
      stopCollectionsCarousel();
      stopDealTimer();
      closeSearchMode(false, true);
      window.DSI18n.applyDocumentDirection();
      Router.normalizePathname?.();
      const route = Router.parse();
      let first = route.segments[0] || '';

      // Bare #/shop ("All Collections" removed) — cleanly rewrite URL to #/
      if (route.redirectedFromShop) {
        try { window.history.replaceState(null, '', window.location.pathname + window.location.search + '#/'); } catch (_) {}
      }

      // Admin Auto-Open Rule: when Admin visits '/' or '#/', automatically open Admin Portal
      if (first === '' && window.MFCBackend?.isAdmin?.()) {
        window.location.hash = '#/admin';
        return;
      }

      const authResolved = Boolean(window.MFCBackend?.isAuthResolved?.());
      const isAdminUser = Boolean(window.MFCBackend?.isAdmin?.());
      const isAdminRoute = first === 'admin';
      const isAdminLoading = isAdminRoute && !authResolved;
      const isAdminPortal = isAdminRoute && (isAdminUser || isAdminLoading);

      // Redirect non-admin visitors away from #/admin cleanly ONLY after auth resolves (never 404, never race!)
      if (isAdminRoute && authResolved && !isAdminUser) {
        UI.toast?.('Please sign in with your Store Admin account');
        window.history.replaceState(null, '', window.location.pathname + window.location.search + '#/account?tab=signin');
        renderRoute();
        return;
      }

      const isHome = first === '';
      const hasFullBleedHero = isHome || first === 'shop' || isAdminPortal;

      document.body.classList.toggle('is-home', isHome);
      document.body.classList.toggle('is-shop-hero', first === 'shop');
      document.body.classList.toggle('is-product-page', first === 'product');
      document.body.classList.toggle('is-admin-portal', isAdminPortal);
      document.body.classList.toggle('is-inner', !hasFullBleedHero);

      document.getElementById('headerHost').innerHTML = isAdminPortal ? '' : UI.renderHeader(route);
      document.getElementById('footerHost').innerHTML = isAdminPortal ? '' : UI.renderFooter();

      let viewKey = 'home';
      if (first === 'shop') {
        const slug = route.segments[1] || '';
        const validCat = (window.DSConfig?.categories || []).some((c) => c.id === slug);
        if (!slug || !validCat) {
          try { window.history.replaceState(null, '', window.location.pathname + window.location.search + '#/'); } catch (_) {}
          first = '';
          viewKey = 'home';
          document.body.classList.add('is-home');
          document.body.classList.remove('is-shop-hero');
        } else {
          viewKey = 'shop';
        }
      } else if (first === 'product') viewKey = 'product';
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
        if (isAdminLoading) {
          const b = Store.getBrand();
          mainEl.innerHTML = `
            <div class="mfc-admin-loading" role="status" aria-live="polite">
              <div class="mfc-admin-loading-card">
                <img src="${UI.esc(b.logo)}" alt="${UI.esc(b.name)}" class="mfc-admin-loading-logo" />
                <div class="mfc-admin-spinner" aria-hidden="true"></div>
                <h2>Loading Admin Portal...</h2>
                <p>Verifying your secure session</p>
              </div>
            </div>`;
        } else {
          mainEl.innerHTML = typeof viewFn === 'function' ? viewFn(route) : '<div class="container section"><h1>Mahdi Flourish Collection</h1></div>';
        }
      }

      const b = Store.getBrand();
      document.title = isHome ? `${b.name} (${b.shortName}) — ${b.tagline}` : `${first.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} · ${b.name}`;

      if (!isAdminLoading && typeof window.DSViewHooks?.[viewKey] === 'function') {
        try { window.DSViewHooks[viewKey](route); } catch (hookErr) { console.error('View hook recovered:', hookErr); }
      }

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
      initScrollReveal();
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
      if (e.key === 'Escape') {
        if (searchModeOpen) { closeSearchMode(true); return; }
        closeOverlays();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-nav][role="link"]')) {
        e.preventDefault();
        closeSearchMode(false);
        Router.go(e.target.dataset.nav);
      }
    });
    document.addEventListener('focusin', (e) => {
      if (e.target && e.target.id === 'mfcSearchInput') openSearchMode();
    });
    document.addEventListener('input', (e) => {
      if (e.target && e.target.id === 'mfcSearchInput') {
        if (!searchModeOpen) openSearchMode();
        const clearBtn = document.getElementById('mfcSearchClear');
        if (clearBtn) clearBtn.hidden = false;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => renderSearchResults(e.target.value), 150);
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
      if (e.target.closest('#mfcSearchClear, #mfcSearchBackBtn')) { closeSearchMode(true); return; }
      const searchCatBtn = e.target.closest('[data-search-cat]');
      if (searchCatBtn) {
        searchSelectedCat = searchCatBtn.dataset.searchCat || 'all';
        renderSearchResults(document.getElementById('mfcSearchInput')?.value || '');
        return;
      }
      if (e.target.closest('#openCartBtn, #botCartBtn')) { openCart(); return; }
      if (e.target.closest('#botSearchBtn')) { openSearch(); return; }
      if (e.target.closest('#botExploreBtn')) {
        closeOverlays();
        if ((Router.parse().segments[0] || '') === '') {
          document.getElementById('explore-collections')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          Router.go('/');
          setTimeout(() => document.getElementById('explore-collections')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 220);
        }
        return;
      }
      if (e.target.closest('#openMobileMenuBtn')) {
        closeSearchMode(false);
        const menuEl = document.getElementById('mobileMenu');
        if (menuEl) {
          menuEl.classList.remove('open');
          renderMobileMenu();
          void menuEl.offsetWidth;
          menuEl.classList.add('open');
        }
        document.getElementById('dsBackdrop')?.classList.add('open');
        document.body.classList.add('no-scroll');
        return;
      }
      if (e.target.closest('[data-close-overlay]')) { closeOverlays(); return; }
      const adminEditBtn = e.target.closest('[data-admin-edit]');
      if (adminEditBtn) {
        e.stopPropagation();
        window.MFCAdmin?.openProductEditor?.(adminEditBtn.dataset.adminEdit);
        return;
      }
      const adminDelBtn = e.target.closest('[data-admin-del]');
      if (adminDelBtn) {
        e.stopPropagation();
        window.MFCAdmin?.openDeleteConfirm?.(adminDelBtn.dataset.adminDel);
        return;
      }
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
      if (navTarget) { closeSearchMode(false); Router.go(navTarget.dataset.nav); }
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
    Router.normalizePathname?.();
    bindGlobal();
    renderRoute();

    // Non-blocking Zero-Egress Supabase bootstrap (zero splash delay on paint)
    window.MFCBackend?.onAuthChange?.(() => {
      const first = Router.parse().segments[0] || '';
      if (window.MFCBackend?.isAdmin?.() && first === '') {
        Router.go('/admin');
        return;
      }
      if (window.MFCBackend?.isAdmin?.() && first === 'account' && !window.location.hash.includes('wishlist')) {
        Router.go('/admin');
        return;
      }
      const hdr = document.getElementById('headerHost');
      if (hdr && first !== 'admin' && !document.body.classList.contains('is-admin-portal')) {
        hdr.innerHTML = UI.renderHeader(Router.parse());
      }
      if (first === 'account' || first === 'checkout' || first === 'admin') renderRoute();
    });
    const initialOrderSig = (window.MFCBackend?.getCategoryOrder?.() || []).join(',');
    window.MFCBackend?.init?.().then((res) => {
      const curFirst = Router.parse().segments[0] || '';
      if (res?.isAdmin && curFirst === '') {
        Router.go('/admin');
        return;
      }
      if (curFirst === 'admin') {
        renderRoute();
        return;
      }
      const nextOrderSig = (res?.categoryOrder || []).join(',');
      if (res?.hasRemoteCatalog || nextOrderSig !== initialOrderSig || Boolean(window.MFCBackend?.getDealOfTheDay?.())) {
        if (curFirst === '' || curFirst === 'shop' || curFirst === 'product') renderRoute();
      }
    }).catch(() => {
      if ((Router.parse().segments[0] || '') === 'admin') renderRoute();
    });
  });

  return { renderRoute, openCart, openSearch, openSearchMode, closeSearchMode, closeOverlays, stopHeroSlider, stopCollectionsCarousel, stopDealTimer, initScrollReveal };
})();

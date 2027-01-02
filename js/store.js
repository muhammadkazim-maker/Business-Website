/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Crash-Proof Reactive State Store
   Key migrated to `mfc_store_v5` so returning browsers load the 108-product catalog.
   All localStorage reads/writes wrapped in try/catch with safe defaults.
   ========================================================================== */

(function () {
  const KEY = 'mfc_store_v5';
  const listeners = new Set();

  function loadRaw() {
    try {
      const raw = window.localStorage?.getItem(KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  const saved = loadRaw();

  const state = {
    lang: saved.lang && window.DSLocales?.[saved.lang] ? saved.lang : 'en',
    currency: saved.currency || 'PKR',
    country: saved.country || 'PK',
    cart: Array.isArray(saved.cart) ? saved.cart : [],
    wishlist: Array.isArray(saved.wishlist) ? saved.wishlist : [],
    recentlyViewed: Array.isArray(saved.recentlyViewed) ? saved.recentlyViewed : [],
    appliedCoupon: typeof saved.appliedCoupon === 'string' ? saved.appliedCoupon : null,
    orderNote: typeof saved.orderNote === 'string' ? saved.orderNote : '',
    cookieConsent: saved.cookieConsent || null,
    newsletter: Array.isArray(saved.newsletter) ? saved.newsletter : [],
    stockAlerts: Array.isArray(saved.stockAlerts) ? saved.stockAlerts : [],
    orders: Array.isArray(saved.orders) ? saved.orders : [],
    customers: Array.isArray(saved.customers) ? saved.customers : [],
    currentUser: saved.currentUser || null,
    brandOverrides: saved.brandOverrides && typeof saved.brandOverrides === 'object' ? saved.brandOverrides : {},
    currencyOverrides: saved.currencyOverrides || null,
    countryOverrides: saved.countryOverrides || null,
    couponOverrides: saved.couponOverrides || null,
    productOverrides: Array.isArray(saved.productOverrides) ? saved.productOverrides : null,
    announcementOverride: typeof saved.announcementOverride === 'string' ? saved.announcementOverride : '',
    heroTitleOverride: typeof saved.heroTitleOverride === 'string' ? saved.heroTitleOverride : '',
    heroSubtitleOverride: typeof saved.heroSubtitleOverride === 'string' ? saved.heroSubtitleOverride : ''
  };

  function persist() {
    try {
      window.localStorage?.setItem(KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function emit() {
    persist();
    listeners.forEach((fn) => {
      try { fn(state); } catch (_) {}
    });
  }

  function getProducts() {
    if (Array.isArray(state.productOverrides)) return state.productOverrides;
    const localList = Array.isArray(window.DSProducts) ? window.DSProducts : [];
    const remoteList = window.MFCBackend?.getRemoteProducts?.();
    if (!Array.isArray(remoteList) || remoteList.length === 0) return localList;

    // Smart Per-Category 1-for-1 Replacement Merge:
    // Real Supabase products (newest first) replace the first N dummy slots in their own category
    const cats = (window.DSConfig?.categories || []).map((c) => c.id);
    const merged = [];
    const handled = new Set();
    cats.forEach((catId) => {
      handled.add(catId);
      const reals = remoteList
        .filter((p) => p && p.category === catId)
        .sort((a, b) => {
          const ta = a.createdAt ? Date.parse(a.createdAt) || 0 : 0;
          const tb = b.createdAt ? Date.parse(b.createdAt) || 0 : 0;
          return tb - ta;
        });
      const dummies = localList.filter((p) => p && p.category === catId);
      const keepDummies = reals.length >= 50 ? [] : dummies.slice(reals.length);
      merged.push(...reals, ...keepDummies);
    });
    remoteList.forEach((p) => { if (p && !handled.has(p.category)) merged.push(p); });
    return merged;
  }

  function getCurrencies() {
    return state.currencyOverrides || window.DSConfig?.currencies || {};
  }

  function getCountries() {
    return state.countryOverrides || window.DSConfig?.countries || {};
  }

  function getCoupons() {
    return state.couponOverrides || window.DSConfig?.defaultCoupons || [];
  }

  function getBrand() {
    return { ...(window.DSConfig?.brand || {}), ...(state.brandOverrides || {}) };
  }

  function getProductById(id) {
    return getProducts().find((p) => p && p.id === id) || null;
  }

  function getProductBySlug(slug) {
    return getProducts().find((p) => p && (p.slug === slug || p.id === slug)) || null;
  }

  function getCartSummary() {
    const I = window.DSI18n;
    const countries = getCountries();
    const countryObj = countries[state.country] || countries.PK || { code: 'PK', name: 'Pakistan', shippingPKR: 350, freeOverPKR: 10000, taxRate: 0, codEnabled: true, dialCode: '+92', etaDays: '2–4 business days', regionLabel: 'Province', postalLabel: 'Postal Code', dutyNotice: '' };
    const curCode = state.currency || 'PKR';

    const B = window.MFCBackend;
    const isResellerOrder = Boolean(B?.isApprovedReseller?.());

    const items = state.cart
      .map((entry) => {
        if (!entry) return null;
        if (entry.customBox) {
          const unit = I.convertFromPKR(entry.pricePKR || 0, curCode);
          return {
            ...entry,
            unitDisplay: unit,
            unitPKR: Number(entry.pricePKR || 0),
            lineDisplay: Number((unit * (entry.qty || 1)).toFixed(curCode === 'PKR' ? 0 : 2)),
            linePKR: (entry.pricePKR || 0) * (entry.qty || 1),
            isResellerPriced: false,
            savingsPKR: 0,
            restricted: false
          };
        }
        const product = getProductById(entry.productId);
        if (!product || !Array.isArray(product.variants) || !product.variants.length) return null;
        const variant = product.variants.find((v) => v.id === entry.variantId) || product.variants[0];
        const retailPKR = Number(variant?.prices?.PKR || 0);
        const comparePKR = Number(variant?.comparePKR || 0);
        const effectivePKR = B?.getEffectivePrice ? B.getEffectivePrice(product, variant) : retailPKR;
        const isResellerPriced = isResellerOrder && effectivePKR > 0 && effectivePKR !== retailPKR;
        const unit = isResellerPriced ? I.convertFromPKR(effectivePKR, curCode) : I.getVariantPrice(variant);
        const unitPKR = isResellerPriced ? effectivePKR : retailPKR;
        const qtyVal = entry.qty || 1;
        const baseRefPKR = isResellerOrder ? Math.max(comparePKR, retailPKR) : comparePKR;
        const savingsPKR = baseRefPKR > unitPKR ? (baseRefPKR - unitPKR) * qtyVal : 0;
        const resellerOnlySavingsPKR = isResellerPriced && retailPKR > effectivePKR ? (retailPKR - effectivePKR) * qtyVal : 0;
        const restricted = Array.isArray(product.restrictedCountries) && product.restrictedCountries.includes(state.country);
        return {
          ...entry,
          product,
          variant,
          unitDisplay: unit,
          unitPKR,
          lineDisplay: Number((unit * qtyVal).toFixed(curCode === 'PKR' ? 0 : 2)),
          linePKR: unitPKR * qtyVal,
          isResellerPriced,
          savingsPKR,
          resellerOnlySavingsPKR,
          restricted
        };
      })
      .filter(Boolean);

    const count = items.reduce((s, i) => s + (i.qty || 0), 0);
    const subtotalPKR = items.reduce((s, i) => s + (i.linePKR || 0), 0);
    const subtotalDisplay = items.reduce((s, i) => s + (i.lineDisplay || 0), 0);
    const totalSavingsPKR = items.reduce((s, i) => s + (i.savingsPKR || 0), 0);
    const resellerSavingsPKR = items.reduce((s, i) => s + (i.resellerOnlySavingsPKR || i.savingsPKR || 0), 0);

    let discountPKR = 0;
    let couponError = null;
    if (state.appliedCoupon) {
      const c = getCoupons().find((x) => x.code.toUpperCase() === state.appliedCoupon.toUpperCase() && x.active);
      if (c && subtotalPKR >= c.minPKR) {
        discountPKR = c.type === 'percent' ? Math.round((subtotalPKR * c.value) / 100) : c.value;
      } else if (c) {
        couponError = `Minimum order ${I.formatPKR(c.minPKR)} required for ${c.code}`;
      }
    }
    const discountDisplay = I.convertFromPKR(discountPKR, curCode);
    const taxablePKR = Math.max(0, subtotalPKR - discountPKR);
    const freeShipping = subtotalPKR === 0 || taxablePKR >= countryObj.freeOverPKR;
    const shippingPKR = subtotalPKR === 0 ? 0 : freeShipping ? 0 : countryObj.shippingPKR;
    const shippingDisplay = I.convertFromPKR(shippingPKR, curCode);
    const taxPKR = Math.round(taxablePKR * (countryObj.taxRate || 0));
    const taxDisplay = I.convertFromPKR(taxPKR, curCode);
    const totalDisplay = Math.max(0, Number((subtotalDisplay - discountDisplay + shippingDisplay + taxDisplay).toFixed(curCode === 'PKR' ? 0 : 2)));
    const restrictedItems = items.filter((i) => i.restricted);

    return {
      items, count, subtotalPKR, subtotalDisplay, discountPKR, discountDisplay, couponError,
      shippingPKR, shippingDisplay, taxPKR, taxDisplay, totalDisplay, freeShipping,
      countryObj, restrictedItems, hasRestricted: restrictedItems.length > 0,
      isResellerOrder, resellerSavingsPKR, totalSavingsPKR
    };
  }

  window.DSStore = {
    state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    emit,
    getProducts,
    getCurrencies,
    getCountries,
    getCoupons,
    getBrand,
    getProductById,
    getProductBySlug,
    getCartSummary,
    setLang(lang) {
      if (!window.DSLocales?.[lang]) return;
      state.lang = lang;
      window.DSI18n.applyDocumentDirection();
      emit();
    },
    setCurrency(code) {
      if (!getCurrencies()[code]) return;
      state.currency = code;
      emit();
    },
    setCountry(code) {
      const c = getCountries()[code];
      if (!c) return;
      state.country = code;
      if (c.defaultCurrency && getCurrencies()[c.defaultCurrency]) state.currency = c.defaultCurrency;
      emit();
    },
    addToCart(productId, variantId, qty = 1) {
      const product = getProductById(productId);
      if (!product || !Array.isArray(product.variants) || !product.variants.length) return false;
      const variant = product.variants.find((v) => v.id === variantId) || product.variants[0];
      if (!variant || (variant.stock || 0) <= 0) return false;
      const existing = state.cart.find((i) => !i.customBox && i.productId === productId && i.variantId === variant.id);
      if (existing) existing.qty = Math.min(variant.stock, existing.qty + qty);
      else state.cart.push({ key: `${productId}__${variant.id}`, productId, variantId: variant.id, qty: Math.min(variant.stock, Math.max(1, qty)) });
      emit();
      return true;
    },
    addCustomGiftBox(box) {
      if (!box) return;
      state.cart.push({
        key: `giftbox_${Date.now()}`,
        customBox: true,
        name: box.name || 'Custom Gift Box',
        summary: box.summary || '',
        wrap: box.wrap || 'Standard',
        message: box.message || '',
        pricePKR: Number(box.pricePKR) || 0,
        qty: 1,
        image: 'assets/images/gift-box.jpg'
      });
      emit();
    },
    updateCartQty(key, delta) {
      const idx = state.cart.findIndex((i) => i.key === key);
      if (idx === -1) return;
      const next = (state.cart[idx].qty || 1) + delta;
      if (next <= 0) state.cart.splice(idx, 1);
      else state.cart[idx].qty = Math.min(20, next);
      emit();
    },
    removeCartItem(key) {
      state.cart = state.cart.filter((i) => i.key !== key);
      emit();
    },
    clearCart() {
      state.cart = [];
      state.appliedCoupon = null;
      state.orderNote = '';
      emit();
    },
    applyCoupon(code) {
      const normalized = String(code || '').trim().toUpperCase();
      const c = getCoupons().find((x) => x.code.toUpperCase() === normalized && x.active);
      if (!c) return { ok: false, message: 'Coupon code not found or inactive.' };
      state.appliedCoupon = c.code;
      emit();
      return { ok: true, message: `Coupon ${c.code} applied (${c.label}).` };
    },
    removeCoupon() {
      state.appliedCoupon = null;
      emit();
    },
    toggleWishlist(id) {
      const idx = state.wishlist.indexOf(id);
      if (idx === -1) state.wishlist.push(id);
      else state.wishlist.splice(idx, 1);
      emit();
      return idx === -1;
    },
    markViewed(id) {
      if (!id) return;
      state.recentlyViewed = [id, ...state.recentlyViewed.filter((x) => x !== id)].slice(0, 6);
      persist();
    },
    placeOrder(orderData) {
      const ref = `MFC-${Math.floor(10000 + Math.random() * 90000)}`;
      const record = { ref, date: new Date().toISOString(), status: 'Order Placed', timeline: ['Order Placed'], ...(orderData || {}) };
      state.orders.unshift(record);
      if (state.currentUser) {
        const u = state.customers.find((c) => c.email === state.currentUser.email);
        if (u && orderData?.customer) u.addresses = [orderData.customer, ...(u.addresses || []).slice(0, 3)];
      }
      this.clearCart();
      return record;
    },
    updateOrderStatus(ref, status) {
      const ord = state.orders.find((o) => o.ref === ref);
      if (!ord) return;
      ord.status = status;
      if (!Array.isArray(ord.timeline)) ord.timeline = [];
      if (!ord.timeline.includes(status)) ord.timeline.push(status);
      emit();
    },
    resetOverrides() {
      state.brandOverrides = {};
      state.currencyOverrides = null;
      state.countryOverrides = null;
      state.couponOverrides = null;
      state.productOverrides = null;
      state.announcementOverride = '';
      state.heroTitleOverride = '';
      state.heroSubtitleOverride = '';
      emit();
    }
  };
})();

/* ==========================================================================
   Dar & Saffron — Reactive Client-Side State Store (localStorage persisted)
   Honest note: Production requires a secure backend DB, server-side pricing,
   hashed passwords, rate limiting, and signed admin sessions.
   ========================================================================== */

(function () {
  const KEY = 'dar_saffron_store_v2';
  const listeners = new Set();

  function loadRaw() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  const saved = loadRaw();

  const state = {
    lang: saved.lang || 'en',
    currency: saved.currency || 'PKR',
    country: saved.country || 'PK',
    cart: Array.isArray(saved.cart) ? saved.cart : [],
    wishlist: Array.isArray(saved.wishlist) ? saved.wishlist : [],
    recentlyViewed: Array.isArray(saved.recentlyViewed) ? saved.recentlyViewed : [],
    appliedCoupon: saved.appliedCoupon || null,
    orderNote: saved.orderNote || '',
    cookieConsent: saved.cookieConsent || null,
    newsletter: Array.isArray(saved.newsletter) ? saved.newsletter : [],
    stockAlerts: Array.isArray(saved.stockAlerts) ? saved.stockAlerts : [],
    orders: Array.isArray(saved.orders) ? saved.orders : [],
    customers: Array.isArray(saved.customers) ? saved.customers : [],
    currentUser: saved.currentUser || null,
    /* Admin editable overrides */
    brandOverrides: saved.brandOverrides || {},
    currencyOverrides: saved.currencyOverrides || null,
    countryOverrides: saved.countryOverrides || null,
    couponOverrides: saved.couponOverrides || null,
    productOverrides: saved.productOverrides || null,
    announcementOverride: saved.announcementOverride || '',
    heroTitleOverride: saved.heroTitleOverride || '',
    heroSubtitleOverride: saved.heroSubtitleOverride || ''
  };

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function emit() {
    persist();
    listeners.forEach((fn) => fn(state));
  }

  function getProducts() {
    return state.productOverrides || window.DSProducts;
  }

  function getCurrencies() {
    return state.currencyOverrides || window.DSConfig.currencies;
  }

  function getCountries() {
    return state.countryOverrides || window.DSConfig.countries;
  }

  function getCoupons() {
    return state.couponOverrides || window.DSConfig.defaultCoupons;
  }

  function getBrand() {
    return { ...window.DSConfig.brand, ...(state.brandOverrides || {}) };
  }

  function getProductById(id) {
    return getProducts().find((p) => p.id === id) || null;
  }

  function getProductBySlug(slug) {
    return getProducts().find((p) => p.slug === slug || p.id === slug) || null;
  }

  function getCartSummary() {
    const I = window.DSI18n;
    const countryObj = getCountries()[state.country] || getCountries().PK;
    const curCode = state.currency;

    const items = state.cart
      .map((entry) => {
        if (entry.customBox) {
          const unit = I.convertFromPKR(entry.pricePKR, curCode);
          return {
            ...entry,
            unitDisplay: unit,
            lineDisplay: Number((unit * entry.qty).toFixed(curCode === 'PKR' ? 0 : 2)),
            linePKR: entry.pricePKR * entry.qty,
            restricted: false
          };
        }
        const product = getProductById(entry.productId);
        if (!product) return null;
        const variant = product.variants.find((v) => v.id === entry.variantId) || product.variants[0];
        const unit = I.getVariantPrice(variant);
        const unitPKR = Number(variant.prices.PKR || 0);
        const restricted = Array.isArray(product.restrictedCountries) && product.restrictedCountries.includes(state.country);
        return {
          ...entry,
          product,
          variant,
          unitDisplay: unit,
          lineDisplay: Number((unit * entry.qty).toFixed(curCode === 'PKR' ? 0 : 2)),
          linePKR: unitPKR * entry.qty,
          restricted
        };
      })
      .filter(Boolean);

    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotalPKR = items.reduce((s, i) => s + i.linePKR, 0);
    const subtotalDisplay = items.reduce((s, i) => s + i.lineDisplay, 0);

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
      items,
      count,
      subtotalPKR,
      subtotalDisplay,
      discountPKR,
      discountDisplay,
      couponError,
      shippingPKR,
      shippingDisplay,
      taxPKR,
      taxDisplay,
      totalDisplay,
      freeShipping,
      countryObj,
      restrictedItems,
      hasRestricted: restrictedItems.length > 0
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
      if (!window.DSLocales[lang]) return;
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
      if (c.defaultCurrency && getCurrencies()[c.defaultCurrency]) {
        state.currency = c.defaultCurrency;
      }
      emit();
    },
    addToCart(productId, variantId, qty = 1) {
      const product = getProductById(productId);
      if (!product) return false;
      const variant = product.variants.find((v) => v.id === variantId) || product.variants[0];
      if (!variant || variant.stock <= 0) return false;
      const existing = state.cart.find((i) => !i.customBox && i.productId === productId && i.variantId === variant.id);
      if (existing) existing.qty = Math.min(variant.stock, existing.qty + qty);
      else state.cart.push({ key: `${productId}__${variant.id}`, productId, variantId: variant.id, qty: Math.min(variant.stock, qty) });
      emit();
      return true;
    },
    addCustomGiftBox(box) {
      state.cart.push({
        key: `giftbox_${Date.now()}`,
        customBox: true,
        name: box.name,
        summary: box.summary,
        wrap: box.wrap,
        message: box.message,
        pricePKR: box.pricePKR,
        qty: 1,
        image: 'assets/images/gift-box.jpg'
      });
      emit();
    },
    updateCartQty(key, delta) {
      const idx = state.cart.findIndex((i) => i.key === key);
      if (idx === -1) return;
      const next = state.cart[idx].qty + delta;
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
      state.recentlyViewed = [id, ...state.recentlyViewed.filter((x) => x !== id)].slice(0, 6);
      persist();
    },
    placeOrder(orderData) {
      const ref = `DS-${Math.floor(10000 + Math.random() * 90000)}`;
      const record = {
        ref,
        date: new Date().toISOString(),
        status: 'Order Placed',
        timeline: ['Order Placed'],
        ...orderData
      };
      state.orders.unshift(record);
      if (state.currentUser) {
        const u = state.customers.find((c) => c.email === state.currentUser.email);
        if (u) u.addresses = orderData.customer ? [orderData.customer, ...(u.addresses || []).slice(0, 3)] : u.addresses;
      }
      this.clearCart();
      return record;
    },
    updateOrderStatus(ref, status) {
      const ord = state.orders.find((o) => o.ref === ref);
      if (!ord) return;
      ord.status = status;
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

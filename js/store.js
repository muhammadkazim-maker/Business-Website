/* ==========================================================================
   Meher Atelier — Cart State Store (with safe localStorage persistence)
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'meher_atelier_cart_v1';
  const listeners = new Set();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  let items = load();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_) {
      /* Storage unavailable — fail gracefully */
    }
  }

  function emit() {
    save();
    listeners.forEach((fn) => fn(getSnapshot()));
  }

  function getSnapshot() {
    const { products, config } = window.MeherData;
    const enriched = items
      .map((entry) => {
        const product = products.find((p) => p.id === entry.id);
        if (!product) return null;
        return {
          key: `${entry.id}__${entry.size}`,
          id: entry.id,
          size: entry.size,
          qty: entry.qty,
          product,
          lineTotal: product.price * entry.qty
        };
      })
      .filter(Boolean);

    const count = enriched.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = enriched.reduce((sum, item) => sum + item.lineTotal, 0);
    const qualifiesFreeShipping = subtotal >= config.freeShippingThreshold || subtotal === 0;
    const shipping = subtotal === 0 ? 0 : qualifiesFreeShipping ? 0 : config.shippingFee;
    const remainingForFree = Math.max(0, config.freeShippingThreshold - subtotal);
    const progressPct = Math.min(100, Math.round((subtotal / config.freeShippingThreshold) * 100));

    return {
      items: enriched,
      count,
      subtotal,
      shipping,
      total: subtotal + shipping,
      qualifiesFreeShipping,
      remainingForFree,
      progressPct
    };
  }

  window.MeherStore = {
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    getSnapshot,
    add(id, size, qty = 1) {
      const product = window.MeherData.products.find((p) => p.id === id);
      if (!product) return;
      const chosenSize = size || product.sizes[0];
      const existing = items.find((item) => item.id === id && item.size === chosenSize);
      if (existing) {
        existing.qty = Math.min(10, existing.qty + qty);
      } else {
        items.push({ id, size: chosenSize, qty: Math.min(10, Math.max(1, qty)) });
      }
      emit();
    },
    updateQty(id, size, delta) {
      const idx = items.findIndex((item) => item.id === id && item.size === size);
      if (idx === -1) return;
      const next = items[idx].qty + delta;
      if (next <= 0) {
        items.splice(idx, 1);
      } else {
        items[idx].qty = Math.min(10, next);
      }
      emit();
    },
    remove(id, size) {
      items = items.filter((item) => !(item.id === id && item.size === size));
      emit();
    },
    clear() {
      items = [];
      emit();
    }
  };
})();

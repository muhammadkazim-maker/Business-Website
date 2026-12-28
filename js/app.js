/* ==========================================================================
   Meher Atelier — Application Logic & Interactive UI Components
   Handles catalog filtering/search/sort, quick view modal, slide-over cart,
   checkout + WhatsApp order flow, contact validation, and mobile navigation.
   ========================================================================== */

(function () {
  const { config, categories, products, pillars, testimonials, trustPoints } = window.MeherData;
  const Icon = window.MeherIcons;
  const Store = window.MeherStore;

  const state = {
    category: 'all',
    query: '',
    sort: 'featured',
    quickViewId: null,
    quickViewSize: null,
    quickViewQty: 1,
    drawerMode: 'bag', // 'bag' | 'checkout' | 'success'
    lastOrder: null,
    contactSubmitted: false
  };

  let toastTimer = null;

  function formatPKR(amount) {
    return `${config.currencyPrefix} ${Number(amount).toLocaleString('en-PK')}`;
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildWhatsAppURL(message) {
    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerHTML = `${Icon.get('check-circle', 18)}<span>${escapeHTML(message)}</span>`;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2800);
  }

  function syncBodyLock() {
    const anyOpen =
      document.getElementById('cartDrawer')?.classList.contains('open') ||
      document.getElementById('mobileNav')?.classList.contains('open') ||
      document.getElementById('quickViewModal')?.classList.contains('open');
    document.body.classList.toggle('no-scroll', Boolean(anyOpen));
    document.getElementById('backdrop')?.classList.toggle('visible', Boolean(anyOpen));
  }

  function closeAllOverlays() {
    document.getElementById('cartDrawer')?.classList.remove('open');
    document.getElementById('mobileNav')?.classList.remove('open');
    document.getElementById('quickViewModal')?.classList.remove('open');
    state.quickViewId = null;
    syncBodyLock();
  }

  function openMobileNav() {
    closeAllOverlays();
    document.getElementById('mobileNav')?.classList.add('open');
    syncBodyLock();
  }

  function openCartDrawer(resetMode = false) {
    document.getElementById('mobileNav')?.classList.remove('open');
    document.getElementById('quickViewModal')?.classList.remove('open');
    if (resetMode && state.drawerMode === 'success') {
      state.drawerMode = 'bag';
    }
    document.getElementById('cartDrawer')?.classList.add('open');
    renderCartDrawer();
    syncBodyLock();
  }

  /* ------------------------------------------------------------------------
     Render Static Data-Driven Sections
     ------------------------------------------------------------------------ */
  function renderTrustStrip() {
    const el = document.getElementById('trustStripGrid');
    if (!el) return;
    el.innerHTML = trustPoints
      .map(
        (point) => `
        <div class="trust-item">
          <span class="trust-icon">${Icon.get(point.icon, 18, point.icon === 'star-filled' ? 'star-icon' : '')}</span>
          <span>${escapeHTML(point.label)}</span>
        </div>`
      )
      .join('');
  }

  function renderFilterTabs() {
    const el = document.getElementById('filterTabs');
    if (!el) return;
    el.innerHTML = categories
      .map(
        (cat) => `
        <button type="button"
                class="filter-tab${state.category === cat.id ? ' active' : ''}"
                data-category="${cat.id}"
                aria-pressed="${state.category === cat.id}">
          ${escapeHTML(cat.label)}
        </button>`
      )
      .join('');
  }

  function getFilteredProducts() {
    const q = state.query.trim().toLowerCase();
    let list = products.filter((p) => {
      const catMatch = state.category === 'all' || p.tags.includes(state.category);
      const queryMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sort === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    }
    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById('productGrid');
    const countEl = document.getElementById('catalogCount');
    if (!grid) return;

    const list = getFilteredProducts();
    if (countEl) {
      countEl.textContent = `Showing ${list.length} of ${products.length} pieces`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">${Icon.get('search', 22)}</div>
          <h3>No matching pieces found</h3>
          <p>Try searching for silk, lawn, dupatta, or reset your category filter to view our full collection.</p>
          <button type="button" class="btn btn-outline" id="resetFiltersBtn">Reset Filters</button>
        </div>`;
      document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
        state.category = 'all';
        state.query = '';
        state.sort = 'featured';
        const input = document.getElementById('catalogSearch');
        const select = document.getElementById('catalogSort');
        if (input) input.value = '';
        if (select) select.value = 'featured';
        renderFilterTabs();
        renderCatalog();
      });
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const badgeClass =
          p.badgeTone === 'ink' ? 'badge-ink' : p.badgeTone === 'gold' ? 'badge-gold' : 'badge-accent';
        return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-media" data-action="quick-view" data-id="${p.id}" role="button" tabindex="0" aria-label="Quick view ${escapeHTML(p.name)}">
            <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" />
            <span class="product-badge ${badgeClass}">${escapeHTML(p.badge)}</span>
            <button type="button" class="quick-view-overlay" data-action="quick-view" data-id="${p.id}">
              ${Icon.get('eye', 15)} Quick View
            </button>
          </div>
          <div class="product-body">
            <div class="product-meta-row">
              <span class="product-category">${escapeHTML(p.category)}</span>
              <span class="product-rating" aria-label="Rated ${p.rating} out of 5">
                ${Icon.get('star-filled', 13, 'star-icon')} ${p.rating.toFixed(1)}
              </span>
            </div>
            <h3 class="product-title" data-action="quick-view" data-id="${p.id}">${escapeHTML(p.name)}</h3>
            <p class="product-desc">${escapeHTML(p.shortDesc)}</p>
            <div class="product-footer">
              <div class="product-price-row">
                <span class="product-price">${formatPKR(p.price)}</span>
                ${p.compareAt ? `<span class="product-compare">${formatPKR(p.compareAt)}</span>` : ''}
              </div>
              <div class="product-actions">
                <button type="button" class="btn btn-outline btn-sm" data-action="quick-view" data-id="${p.id}" aria-label="Quick view ${escapeHTML(p.name)}">
                  ${Icon.get('eye', 15)} View
                </button>
                <button type="button" class="btn btn-primary btn-sm" data-action="quick-add" data-id="${p.id}">
                  ${Icon.get('plus', 15)} Add to Order
                </button>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  function renderPillars() {
    const el = document.getElementById('pillarsGrid');
    if (!el) return;
    el.innerHTML = pillars
      .map(
        (item) => `
        <article class="pillar-card">
          <div class="pillar-icon">${Icon.get(item.icon, 22)}</div>
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.desc)}</p>
        </article>`
      )
      .join('');
  }

  function renderTestimonials() {
    const el = document.getElementById('testimonialsGrid');
    if (!el) return;
    el.innerHTML = testimonials
      .map(
        (t) => `
        <article class="review-card">
          <div class="review-header">
            <div class="star-row" aria-label="${t.rating} out of 5 stars">${Icon.stars(t.rating, 15)}</div>
            <span class="review-quote-mark">${Icon.get('quote', 20)}</span>
          </div>
          <p class="review-text">“${escapeHTML(t.quote)}”</p>
          <div class="review-footer">
            <div>
              <div class="review-author">${escapeHTML(t.name)}</div>
              <div class="review-city">${escapeHTML(t.city)} · ${escapeHTML(t.product)}</div>
            </div>
            <span class="review-verified">${Icon.get('check', 12)} Verified</span>
          </div>
        </article>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     Quick View Modal
     ------------------------------------------------------------------------ */
  function openQuickView(id) {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    state.quickViewId = id;
    state.quickViewSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    state.quickViewQty = 1;
    renderQuickView();
    document.getElementById('quickViewModal')?.classList.add('open');
    syncBodyLock();
  }

  function renderQuickView() {
    const container = document.getElementById('quickViewContent');
    const product = products.find((p) => p.id === state.quickViewId);
    if (!container || !product) return;

    const waText = `Assalam-o-Alaikum! I would like to inquire about / order:\n• ${product.name} (${product.sku})\n• Size: ${state.quickViewSize}\n• Qty: ${state.quickViewQty}\n• Price: ${formatPKR(product.price * state.quickViewQty)}`;

    container.innerHTML = `
      <div class="modal-grid">
        <div class="modal-media">
          <img src="${product.image}" alt="${escapeHTML(product.name)}" />
        </div>
        <div class="modal-body">
          <div class="modal-eyebrow">
            <span>${escapeHTML(product.category)}</span>
            <span class="modal-sku">SKU: ${escapeHTML(product.sku)}</span>
          </div>
          <h2 class="modal-title">${escapeHTML(product.name)}</h2>
          <div class="modal-price-wrap">
            <span class="modal-price">${formatPKR(product.price)}</span>
            ${product.compareAt ? `<span class="product-compare">${formatPKR(product.compareAt)}</span>` : ''}
            <span class="product-rating" style="margin-left:auto;">
              ${Icon.stars(5, 13)} <span style="margin-left:4px;">${product.rating.toFixed(1)} (${product.reviews} reviews)</span>
            </span>
          </div>
          <p class="modal-desc">${escapeHTML(product.description)}</p>

          <div>
            <div class="size-label-row">
              <span>Select Size</span>
              <span style="text-transform:none;font-weight:500;color:var(--color-muted);">${escapeHTML(state.quickViewSize)}</span>
            </div>
            <div class="size-options">
              ${product.sizes
                .map(
                  (sz) => `
                <button type="button" class="size-pill${state.quickViewSize === sz ? ' active' : ''}" data-qv-size="${escapeHTML(sz)}">
                  ${escapeHTML(sz)}
                </button>`
                )
                .join('')}
            </div>
          </div>

          <div class="modal-spec-list">
            <div class="modal-spec-row">${Icon.get('sparkles', 15)}<span><strong>Fabric:</strong> ${escapeHTML(product.fabric)}</span></div>
            <div class="modal-spec-row">${Icon.get('shield-check', 15)}<span><strong>Care:</strong> ${escapeHTML(product.care)}</span></div>
            <div class="modal-spec-row">${Icon.get('truck', 15)}<span><strong>Delivery:</strong> ${escapeHTML(product.delivery)}</span></div>
          </div>

          <div class="modal-cta-row">
            <div class="modal-add-group">
              <div class="qty-stepper" aria-label="Quantity">
                <button type="button" class="qty-btn" id="qvQtyMinus" aria-label="Decrease quantity">${Icon.get('minus', 15)}</button>
                <span class="qty-value">${state.quickViewQty}</span>
                <button type="button" class="qty-btn" id="qvQtyPlus" aria-label="Increase quantity">${Icon.get('plus', 15)}</button>
              </div>
              <button type="button" class="btn btn-primary" id="qvAddBtn">
                ${Icon.get('shopping-bag', 16)} Add to Order · ${formatPKR(product.price * state.quickViewQty)}
              </button>
            </div>
            <a class="btn btn-whatsapp btn-block" href="${buildWhatsAppURL(waText)}" target="_blank" rel="noopener noreferrer">
              ${Icon.get('message-circle', 16)} Order Directly on WhatsApp
            </a>
          </div>
        </div>
      </div>`;

    container.querySelectorAll('[data-qv-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quickViewSize = btn.dataset.qvSize;
        renderQuickView();
      });
    });

    container.querySelector('#qvQtyMinus')?.addEventListener('click', () => {
      state.quickViewQty = Math.max(1, state.quickViewQty - 1);
      renderQuickView();
    });

    container.querySelector('#qvQtyPlus')?.addEventListener('click', () => {
      state.quickViewQty = Math.min(10, state.quickViewQty + 1);
      renderQuickView();
    });

    container.querySelector('#qvAddBtn')?.addEventListener('click', () => {
      Store.add(product.id, state.quickViewSize, state.quickViewQty);
      document.getElementById('quickViewModal')?.classList.remove('open');
      state.quickViewId = null;
      showToast(`Added ${product.name} (${state.quickViewSize}) to your order`);
      pulseCartBadge();
      openCartDrawer(true);
    });
  }

  /* ------------------------------------------------------------------------
     Cart Badge & Slide-over Order Drawer
     ------------------------------------------------------------------------ */
  function pulseCartBadge() {
    const badge = document.getElementById('headerCartCount');
    if (!badge) return;
    badge.classList.remove('pulse');
    void badge.offsetWidth;
    badge.classList.add('pulse');
    setTimeout(() => badge.classList.remove('pulse'), 280);
  }

  function updateCartBadge(snapshot) {
    const badge = document.getElementById('headerCartCount');
    if (badge) badge.textContent = snapshot.count;
  }

  function buildBagWhatsAppText(snapshot, customer) {
    const lines = ['Assalam-o-Alaikum Meher Atelier! I would like to place an order:', ''];
    snapshot.items.forEach((item, i) => {
      lines.push(`${i + 1}. ${item.product.name} — Size: ${item.size} × ${item.qty} (${formatPKR(item.lineTotal)})`);
    });
    lines.push('');
    lines.push(`Subtotal: ${formatPKR(snapshot.subtotal)}`);
    lines.push(`Delivery: ${snapshot.shipping === 0 ? 'Free' : formatPKR(snapshot.shipping)}`);
    lines.push(`Total: ${formatPKR(snapshot.total)}`);
    if (customer?.name) {
      lines.push('');
      lines.push(`Name: ${customer.name}`);
      lines.push(`Phone: ${customer.phone}`);
      lines.push(`City: ${customer.city}`);
      lines.push(`Address: ${customer.address}`);
      lines.push(`Payment: ${customer.payment}`);
      if (customer.note) lines.push(`Gift Note: ${customer.note}`);
    }
    return lines.join('\n');
  }

  function renderCartDrawer() {
    const snap = Store.getSnapshot();
    const titleEl = document.getElementById('drawerTitle');
    const subEl = document.getElementById('drawerSubtitle');
    const progressEl = document.getElementById('shippingProgress');
    const bodyEl = document.getElementById('drawerBody');
    const footerEl = document.getElementById('drawerFooter');
    if (!bodyEl || !footerEl) return;

    if (state.drawerMode === 'success' && state.lastOrder) {
      titleEl.textContent = 'Order Received';
      subEl.textContent = 'Thank you for shopping with us';
      progressEl.style.display = 'none';
      const ord = state.lastOrder;
      bodyEl.innerHTML = `
        <div class="form-success" style="padding-top:40px;">
          <div class="form-success-icon">${Icon.get('check-circle', 28)}</div>
          <span class="order-ref-pill">ORDER #${escapeHTML(ord.ref)}</span>
          <h4>Thank you, ${escapeHTML(ord.customer.name.split(' ')[0])}!</h4>
          <p>We have recorded your order for <strong>${formatPKR(ord.snapshot.total)}</strong> (${escapeHTML(ord.customer.payment)}). Our studio team will confirm dispatch via phone or WhatsApp shortly.</p>
          <a class="btn btn-whatsapp btn-block" style="margin-top:12px;" href="${buildWhatsAppURL(buildBagWhatsAppText(ord.snapshot, ord.customer))}" target="_blank" rel="noopener noreferrer">
            ${Icon.get('message-circle', 16)} Confirm Instantly on WhatsApp
          </a>
          <button type="button" class="btn btn-outline btn-block" id="continueShoppingBtn">Continue Browsing</button>
        </div>`;
      footerEl.innerHTML = '';
      footerEl.style.display = 'none';
      bodyEl.querySelector('#continueShoppingBtn')?.addEventListener('click', () => {
        state.drawerMode = 'bag';
        closeAllOverlays();
      });
      return;
    }

    if (snap.count === 0) {
      state.drawerMode = 'bag';
      titleEl.textContent = 'Your Order Bag';
      subEl.textContent = '0 items selected';
      progressEl.style.display = 'none';
      footerEl.style.display = 'none';
      bodyEl.innerHTML = `
        <div class="cart-empty">
          <div class="empty-state-icon">${Icon.get('shopping-bag', 24)}</div>
          <h3>Your order bag is empty</h3>
          <p style="font-size:var(--text-sm);color:var(--color-muted);max-width:260px;">Explore our hand-finished kurtas, silk ensembles, and curated heirloom gift boxes.</p>
          <button type="button" class="btn btn-primary" id="emptyBrowseBtn">Explore Collection</button>
        </div>`;
      bodyEl.querySelector('#emptyBrowseBtn')?.addEventListener('click', () => {
        closeAllOverlays();
        document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
      });
      return;
    }

    progressEl.style.display = 'block';
    footerEl.style.display = 'flex';
    progressEl.innerHTML = snap.qualifiesFreeShipping
      ? `<div class="shipping-progress-text"><strong>Complimentary delivery unlocked</strong> across Pakistan.</div><div class="progress-track"><div class="progress-fill" style="width:100%;"></div></div>`
      : `<div class="shipping-progress-text">Add <strong>${formatPKR(snap.remainingForFree)}</strong> more for free nationwide delivery.</div><div class="progress-track"><div class="progress-fill" style="width:${snap.progressPct}%;"></div></div>`;

    if (state.drawerMode === 'checkout') {
      titleEl.textContent = 'Complete Your Order';
      subEl.textContent = `${snap.count} item${snap.count === 1 ? '' : 's'} · ${formatPKR(snap.total)}`;
      bodyEl.innerHTML = `
        <button type="button" class="checkout-back" id="backToBagBtn">
          ${Icon.get('arrow-right', 14, 'flip-left')} Back to Order Bag
        </button>
        <form id="checkoutForm" class="form-grid" novalidate>
          <div class="field">
            <label for="coName">Full Name *</label>
            <input id="coName" class="input" type="text" placeholder="e.g., Zara Ahmed" required />
            <span class="field-error" id="err-coName"></span>
          </div>
          <div class="field">
            <label for="coPhone">Phone / WhatsApp Number *</label>
            <input id="coPhone" class="input" type="tel" placeholder="03XX XXXXXXX" required />
            <span class="field-error" id="err-coPhone"></span>
          </div>
          <div class="field">
            <label for="coCity">City *</label>
            <input id="coCity" class="input" type="text" placeholder="e.g., Lahore, Karachi, Islamabad" required />
            <span class="field-error" id="err-coCity"></span>
          </div>
          <div class="field">
            <label for="coAddress">Full Delivery Address *</label>
            <textarea id="coAddress" class="textarea" style="min-height:80px;" placeholder="House/Apartment, Street, Sector/Block, Landmark" required></textarea>
            <span class="field-error" id="err-coAddress"></span>
          </div>
          <div class="field">
            <label for="coPayment">Payment Method</label>
            <select id="coPayment" class="select">
              <option value="Cash on Delivery">Cash on Delivery (COD)</option>
              <option value="Bank Transfer (Details via WhatsApp)">Bank Transfer (Details via WhatsApp)</option>
            </select>
          </div>
          <div class="field">
            <label for="coNote">Gift Message / Tailoring Note (Optional)</label>
            <input id="coNote" class="input" type="text" placeholder="Optional note for card or sleeve adjustment" />
          </div>
        </form>`;

      footerEl.innerHTML = `
        <div class="summary-row"><span>Subtotal</span><span class="tabular-nums">${formatPKR(snap.subtotal)}</span></div>
        <div class="summary-row"><span>Nationwide Delivery</span><span class="tabular-nums">${snap.shipping === 0 ? 'Free' : formatPKR(snap.shipping)}</span></div>
        <div class="summary-row total"><span>Total Payable</span><span class="tabular-nums">${formatPKR(snap.total)}</span></div>
        <button type="submit" form="checkoutForm" class="btn btn-primary btn-block btn-lg">
          ${Icon.get('lock', 15)} Place Order — ${formatPKR(snap.total)}
        </button>
        <div class="drawer-note">No advance payment required for Cash on Delivery.</div>`;

      bodyEl.querySelector('#backToBagBtn')?.addEventListener('click', () => {
        state.drawerMode = 'bag';
        renderCartDrawer();
      });

      bodyEl.querySelector('#checkoutForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fields = {
          coName: { val: e.target.coName.value.trim(), msg: 'Please enter your full name.' },
          coPhone: { val: e.target.coPhone.value.trim(), msg: 'Please enter a valid phone number.' },
          coCity: { val: e.target.coCity.value.trim(), msg: 'Please enter your city.' },
          coAddress: { val: e.target.coAddress.value.trim(), msg: 'Please provide your delivery address.' }
        };
        let valid = true;
        Object.entries(fields).forEach(([key, f]) => {
          const input = document.getElementById(key);
          const err = document.getElementById(`err-${key}`);
          const ok = key === 'coPhone' ? f.val.replace(/\D/g, '').length >= 7 : f.val.length >= 2;
          input?.classList.toggle('error', !ok);
          if (err) err.textContent = ok ? '' : f.msg;
          if (!ok) valid = false;
        });
        if (!valid) return;

        const ref = `MA-${Math.floor(1000 + Math.random() * 9000)}`;
        state.lastOrder = {
          ref,
          snapshot: snap,
          customer: {
            name: fields.coName.val,
            phone: fields.coPhone.val,
            city: fields.coCity.val,
            address: fields.coAddress.val,
            payment: e.target.coPayment.value,
            note: e.target.coNote.value.trim()
          }
        };
        Store.clear();
        state.drawerMode = 'success';
        renderCartDrawer();
        showToast(`Order #${ref} placed successfully!`);
      });
      return;
    }

    // Default: Bag View
    titleEl.textContent = 'Your Order Bag';
    subEl.textContent = `${snap.count} item${snap.count === 1 ? '' : 's'} selected`;
    bodyEl.innerHTML = `
      <div class="cart-items">
        ${snap.items
          .map(
            (item) => `
          <div class="cart-item">
            <div class="cart-item-img">
              <img src="${item.product.image}" alt="${escapeHTML(item.product.name)}" />
            </div>
            <div class="cart-item-info">
              <div class="cart-item-top">
                <div>
                  <div class="cart-item-name">${escapeHTML(item.product.name)}</div>
                  <div class="cart-item-meta">Size: ${escapeHTML(item.size)} · ${formatPKR(item.product.price)}</div>
                </div>
                <button type="button" class="icon-btn" data-cart-remove="${item.id}" data-cart-size="${escapeHTML(item.size)}" aria-label="Remove item">
                  ${Icon.get('trash', 15)}
                </button>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-stepper compact">
                  <button type="button" class="qty-btn" data-cart-dec="${item.id}" data-cart-size="${escapeHTML(item.size)}" aria-label="Decrease quantity">${Icon.get('minus', 13)}</button>
                  <span class="qty-value">${item.qty}</span>
                  <button type="button" class="qty-btn" data-cart-inc="${item.id}" data-cart-size="${escapeHTML(item.size)}" aria-label="Increase quantity">${Icon.get('plus', 13)}</button>
                </div>
                <span class="cart-item-price">${formatPKR(item.lineTotal)}</span>
              </div>
            </div>
          </div>`
          )
          .join('')}
      </div>`;

    footerEl.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><span class="tabular-nums">${formatPKR(snap.subtotal)}</span></div>
      <div class="summary-row"><span>Delivery</span><span class="tabular-nums">${snap.shipping === 0 ? 'Free' : formatPKR(snap.shipping)}</span></div>
      <div class="summary-row total"><span>Estimated Total</span><span class="tabular-nums">${formatPKR(snap.total)}</span></div>
      <button type="button" class="btn btn-primary btn-block btn-lg" id="proceedCheckoutBtn">
        Proceed to Checkout ${Icon.get('arrow-right', 16)}
      </button>
      <a class="btn btn-whatsapp btn-block" href="${buildWhatsAppURL(buildBagWhatsAppText(snap))}" target="_blank" rel="noopener noreferrer">
        ${Icon.get('message-circle', 16)} Order via WhatsApp
      </a>`;

    bodyEl.querySelectorAll('[data-cart-inc]').forEach((btn) =>
      btn.addEventListener('click', () => Store.updateQty(btn.dataset.cartInc, btn.dataset.cartSize, 1))
    );
    bodyEl.querySelectorAll('[data-cart-dec]').forEach((btn) =>
      btn.addEventListener('click', () => Store.updateQty(btn.dataset.cartDec, btn.dataset.cartSize, -1))
    );
    bodyEl.querySelectorAll('[data-cart-remove]').forEach((btn) =>
      btn.addEventListener('click', () => Store.remove(btn.dataset.cartRemove, btn.dataset.cartSize))
    );
    footerEl.querySelector('#proceedCheckoutBtn')?.addEventListener('click', () => {
      state.drawerMode = 'checkout';
      renderCartDrawer();
    });
  }

  /* ------------------------------------------------------------------------
     Contact Inquiry Form
     ------------------------------------------------------------------------ */
  function bindContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('ctName');
      const phoneEl = document.getElementById('ctPhone');
      const emailEl = document.getElementById('ctEmail');
      const msgEl = document.getElementById('ctMessage');

      const checks = [
        { el: nameEl, errId: 'err-ctName', valid: nameEl.value.trim().length >= 2, msg: 'Please enter your name.' },
        { el: phoneEl, errId: 'err-ctPhone', valid: phoneEl.value.replace(/\D/g, '').length >= 7, msg: 'Please enter a reachable phone or WhatsApp number.' },
        { el: emailEl, errId: 'err-ctEmail', valid: !emailEl.value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim()), msg: 'Please enter a valid email address.' },
        { el: msgEl, errId: 'err-ctMessage', valid: msgEl.value.trim().length >= 10, msg: 'Please share a few details about your inquiry.' }
      ];

      let allValid = true;
      checks.forEach(({ el, errId, valid, msg }) => {
        el.classList.toggle('error', !valid);
        const err = document.getElementById(errId);
        if (err) err.textContent = valid ? '' : msg;
        if (!valid) allValid = false;
      });
      if (!allValid) return;

      const customerName = nameEl.value.trim().split(' ')[0];
      const topic = document.getElementById('ctTopic')?.value || 'General Inquiry';
      const card = document.getElementById('contactFormWrap');
      if (card) {
        card.innerHTML = `
          <div class="form-success">
            <div class="form-success-icon">${Icon.get('check-circle', 28)}</div>
            <h4>Message received, ${escapeHTML(customerName)}</h4>
            <p>Thank you for reaching out about <strong>${escapeHTML(topic)}</strong>. Our studio team typically replies within 2 business hours during working days.</p>
            <button type="button" class="btn btn-outline" id="sendAnotherBtn">Send Another Message</button>
          </div>`;
        card.querySelector('#sendAnotherBtn')?.addEventListener('click', () => window.location.reload());
      }
      showToast('Inquiry sent — we will reply shortly');
    });
  }

  /* ------------------------------------------------------------------------
     Global Event Wiring & Scroll Spy
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Sticky header elevation
    const header = document.getElementById('siteHeader');
    const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Active nav link observer
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
    const sections = document.querySelectorAll('main section[id]');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px' }
      );
      sections.forEach((s) => obs.observe(s));
    }

    // Filter tabs
    document.getElementById('filterTabs')?.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-category]');
      if (!tab) return;
      state.category = tab.dataset.category;
      renderFilterTabs();
      renderCatalog();
    });

    // Search & sort
    document.getElementById('catalogSearch')?.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderCatalog();
    });
    document.getElementById('catalogSort')?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    // Product grid delegation
    document.getElementById('productGrid')?.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-action="quick-add"]');
      if (addBtn) {
        const p = products.find((item) => item.id === addBtn.dataset.id);
        if (!p) return;
        const defaultSize = p.sizes.includes('M') ? 'M' : p.sizes[0];
        Store.add(p.id, defaultSize, 1);
        pulseCartBadge();
        showToast(`Added ${p.name} (${defaultSize}) to bag`);
        return;
      }
      const qvTarget = e.target.closest('[data-action="quick-view"]');
      if (qvTarget) {
        openQuickView(qvTarget.dataset.id);
      }
    });

    document.getElementById('productGrid')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const target = e.target.closest('.product-media[data-action="quick-view"]');
        if (target) {
          e.preventDefault();
          openQuickView(target.dataset.id);
        }
      }
    });

    // Cart, Mobile Menu & Overlays
    document.getElementById('cartOpenBtn')?.addEventListener('click', () => openCartDrawer(true));
    document.getElementById('cartCloseBtn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('mobileMenuBtn')?.addEventListener('click', openMobileNav);
    document.getElementById('mobileCloseBtn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('quickViewClose')?.addEventListener('click', closeAllOverlays);
    document.getElementById('backdrop')?.addEventListener('click', closeAllOverlays);

    document.querySelectorAll('#mobileNav a').forEach((a) => {
      a.addEventListener('click', closeAllOverlays);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    // Subscribe to cart updates
    Store.subscribe((snapshot) => {
      updateCartBadge(snapshot);
      if (document.getElementById('cartDrawer')?.classList.contains('open') && state.drawerMode !== 'success') {
        renderCartDrawer();
      }
    });
  }

  function hydrateIcons() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.dataset.icon;
      const size = Number(el.dataset.iconSize) || 18;
      el.innerHTML = Icon.get(name, size);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    hydrateIcons();
    renderTrustStrip();
    renderFilterTabs();
    renderCatalog();
    renderPillars();
    renderTestimonials();
    updateCartBadge(Store.getSnapshot());
    bindContactForm();
    bindEvents();
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });
})();

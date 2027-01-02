/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Customer & Reseller Account Portal
   Supabase Auth (Sign In / Customer Sign Up / Apply as Reseller)
   + Logged-In Profile Dashboard, Role Badges & Paginated Order History
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.account = function (route) {
  const { esc, renderProductCard } = window.DSUI;
  const I = window.DSIcons;
  const s = window.DSStore.state;
  const B = window.MFCBackend;
  const user = B?.user || null;
  const profile = B?.profile || null;
  const tab = route.query.get('tab') || (user ? 'orders' : 'signin');
  const wishlistProds = s.wishlist.map((id) => window.DSStore.getProductById(id)).filter(Boolean);

  if (!user) {
    const authTab = ['signin', 'signup', 'reseller', 'wishlist'].includes(tab) ? tab : 'signin';
    return `
      <div class="page-banner">
        <div class="container">
          <span class="eyebrow" style="color:var(--color-gold-light);">Mahdi Flourish Account</span>
          <h1>Sign In &amp; Join MFC</h1>
          <p>Access your persistent order history, wishlist, or apply for a Verified Reseller account.</p>
        </div>
      </div>
      <div class="container section">
        <div class="mfc-auth-shell">
          <div class="mfc-auth-tabs" role="tablist" aria-label="Account options">
            <a href="#/account?tab=signin" class="mfc-auth-tab${authTab === 'signin' ? ' active' : ''}" role="tab" aria-selected="${authTab === 'signin'}">Sign In</a>
            <a href="#/account?tab=signup" class="mfc-auth-tab${authTab === 'signup' ? ' active' : ''}" role="tab" aria-selected="${authTab === 'signup'}">Customer Sign Up</a>
            <a href="#/account?tab=reseller" class="mfc-auth-tab${authTab === 'reseller' ? ' active' : ''}" role="tab" aria-selected="${authTab === 'reseller'}">Apply as Reseller</a>
            <a href="#/account?tab=wishlist" class="mfc-auth-tab${authTab === 'wishlist' ? ' active' : ''}" role="tab" aria-selected="${authTab === 'wishlist'}">Wishlist (${wishlistProds.length})</a>
          </div>

          <div id="authFeedback" class="mfc-auth-feedback" hidden role="status" aria-live="polite"></div>

          ${authTab === 'signin' ? `
            <form class="mfc-auth-card panel-box" id="sbSignInForm" novalidate>
              <div class="mfc-auth-card-head">
                <h2>Welcome Back</h2>
                <p>Sign in with your email and password to view orders and saved details.</p>
              </div>
              <div class="field">
                <label for="liEmail">Email Address *</label>
                <input id="liEmail" class="input" type="email" autocomplete="email" required placeholder="you@example.com" />
              </div>
              <div class="field">
                <label for="liPass">Password *</label>
                <input id="liPass" class="input" type="password" autocomplete="current-password" required placeholder="Enter your password" />
              </div>
              <button type="submit" class="btn btn-primary btn-block" id="liSubmitBtn">Sign In</button>
              <div class="mfc-auth-switch">
                New to MFC? <a href="#/account?tab=signup">Create Customer Account</a> · <a href="#/account?tab=reseller">Apply as Reseller</a>
              </div>
            </form>` : ''}

          ${authTab === 'signup' ? `
            <form class="mfc-auth-card panel-box" id="sbSignUpForm" novalidate>
              <div class="mfc-auth-card-head">
                <h2>Customer Sign Up</h2>
                <p>Create your free account for faster checkout and persistent order tracking.</p>
              </div>
              <div class="form-2">
                <div class="field">
                  <label for="suName">Full Name *</label>
                  <input id="suName" class="input" type="text" autocomplete="name" required placeholder="e.g. Ayesha Khan" />
                </div>
                <div class="field">
                  <label for="suCity">City *</label>
                  <input id="suCity" class="input" type="text" autocomplete="address-level2" required placeholder="e.g. Lahore" />
                </div>
              </div>
              <div class="field">
                <label for="suPhone">WhatsApp / Phone *</label>
                <input id="suPhone" class="input" type="tel" autocomplete="tel" required placeholder="+92 300 1234567" />
              </div>
              <div class="field">
                <label for="suEmail">Email Address *</label>
                <input id="suEmail" class="input" type="email" autocomplete="email" required placeholder="you@example.com" />
              </div>
              <div class="field">
                <label for="suPass">Password * (min 6 characters)</label>
                <input id="suPass" class="input" type="password" autocomplete="new-password" required minlength="6" placeholder="Create a strong password" />
              </div>
              <button type="submit" class="btn btn-primary btn-block" id="suSubmitBtn">Create Account</button>
              <div class="mfc-auth-switch">
                Already have an account? <a href="#/account?tab=signin">Sign In</a>
              </div>
            </form>` : ''}

          ${authTab === 'reseller' ? `
            <form class="mfc-auth-card panel-box mfc-auth-card-reseller" id="sbResellerForm" novalidate>
              <div class="mfc-auth-card-head">
                <span class="badge badge-gold" style="margin-bottom:8px;">Partner Program</span>
                <h2>Apply as Reseller</h2>
                <p>Submit your shop or social page details. Our Admin reviews applications promptly before unlocking reseller status.</p>
              </div>
              <div class="form-2">
                <div class="field">
                  <label for="rsName">Full Name *</label>
                  <input id="rsName" class="input" type="text" required placeholder="Your full name" />
                </div>
                <div class="field">
                  <label for="rsBiz">Shop / Page Name *</label>
                  <input id="rsBiz" class="input" type="text" required placeholder="e.g. Noor Boutique" />
                </div>
              </div>
              <div class="form-2">
                <div class="field">
                  <label for="rsPhone">WhatsApp / Phone *</label>
                  <input id="rsPhone" class="input" type="tel" required placeholder="+92 300 1234567" />
                </div>
                <div class="field">
                  <label for="rsCity">City *</label>
                  <input id="rsCity" class="input" type="text" required placeholder="e.g. Karachi" />
                </div>
              </div>
              <div class="field">
                <label for="rsEmail">Email Address *</label>
                <input id="rsEmail" class="input" type="email" autocomplete="email" required placeholder="shop@example.com" />
              </div>
              <div class="field">
                <label for="rsPass">Password * (min 6 characters)</label>
                <input id="rsPass" class="input" type="password" autocomplete="new-password" required minlength="6" placeholder="Create a password" />
              </div>
              <button type="submit" class="btn btn-gold btn-block" id="rsSubmitBtn">Submit Reseller Application</button>
              <div class="mfc-auth-switch">
                Already registered? <a href="#/account?tab=signin">Sign In</a>
              </div>
            </form>` : ''}

          ${authTab === 'wishlist' ? `
            <div>
              ${wishlistProds.length
                ? `<div class="product-grid">${wishlistProds.map((p) => renderProductCard(p, true)).join('')}</div>`
                : `<div class="panel-box" style="text-align:center;padding:48px 24px;">
                    <div style="opacity:.4;margin-bottom:10px;">${I.get('heart', 32)}</div>
                    <h3>Your wishlist is empty</h3>
                    <p style="color:var(--color-muted);margin:8px 0 18px;">Tap the heart icon on any product to save it here.</p>
                    <a href="#/shop" class="btn btn-primary">Browse Collection</a>
                  </div>`}
            </div>` : ''}
        </div>
      </div>`;
  }

  // Logged-In Account Dashboard
  const roleInfo = B.getRoleInfo();
  const displayName = profile?.full_name || user.user_metadata?.full_name || (user.email || '').split('@')[0];
  const displayEmail = profile?.email || user.email || '';
  const resellerStatus = profile?.reseller_status || 'none';
  const isAdmin = profile?.role === 'admin';
  const dashTab = tab === 'wishlist' ? 'wishlist' : 'orders';

  return `
    <div class="page-banner">
      <div class="container">
        <span class="eyebrow" style="color:var(--color-gold-light);">My Account</span>
        <h1>Welcome, ${esc(displayName)}</h1>
        <p>${esc(displayEmail)}</p>
      </div>
    </div>
    <div class="container section">
      <div class="mfc-profile-card panel-box reveal">
        <div class="mfc-profile-main">
          <div class="mfc-profile-avatar" aria-hidden="true">${esc(displayName.slice(0, 1).toUpperCase())}</div>
          <div>
            <div class="mfc-profile-name-row">
              <h2>${esc(displayName)}</h2>
              <span class="mfc-role-badge ${esc(roleInfo.badgeClass)}">${esc(roleInfo.label)}</span>
            </div>
            <div class="mfc-profile-meta">
              <span>${I.get('mail', 13)} ${esc(displayEmail)}</span>
              ${profile?.phone ? `<span>${I.get('message', 13)} ${esc(profile.phone)}</span>` : ''}
              ${profile?.city ? `<span>${I.get('globe', 13)} ${esc(profile.city)}</span>` : ''}
              ${profile?.business_name ? `<span><strong>Shop:</strong> ${esc(profile.business_name)}</span>` : ''}
            </div>
          </div>
        </div>
        <div class="mfc-profile-actions">
          ${isAdmin ? `<a href="#/admin" class="btn btn-gold btn-sm">Open Admin Portal ${I.get('arrow-right', 14)}</a>` : ''}
          ${!isAdmin && resellerStatus === 'none' ? `<button type="button" class="btn btn-outline btn-sm" id="showResellerApplyBtn">Apply for Reseller Account</button>` : ''}
          <button type="button" class="btn btn-outline btn-sm" id="sbSignOutBtn">Sign Out</button>
        </div>
      </div>

      ${!isAdmin && resellerStatus === 'none' ? `
        <form class="panel-box mfc-reseller-inline" id="inlineResellerForm" hidden>
          <div class="mfc-reseller-inline-copy">
            <h3>Apply for Reseller Account</h3>
            <p>Enter your Shop or Social Page name to submit your application for Admin review.</p>
          </div>
          <div class="mfc-reseller-inline-controls">
            <input id="inlineBizName" class="input" type="text" required placeholder="Shop / Page Name" />
            <button type="submit" class="btn btn-gold btn-sm" id="inlineBizSubmitBtn">Submit Application</button>
            <button type="button" class="btn btn-outline btn-sm" id="inlineBizCancelBtn">Cancel</button>
          </div>
        </form>` : ''}

      <div id="dashFeedback" class="mfc-auth-feedback" hidden role="status" aria-live="polite" style="margin-top:16px;"></div>

      <div class="mfc-dash-tabs">
        <a href="#/account?tab=orders" class="btn ${dashTab === 'orders' ? 'btn-primary' : 'btn-outline'} btn-sm">My Order History</a>
        <a href="#/account?tab=wishlist" class="btn ${dashTab === 'wishlist' ? 'btn-primary' : 'btn-outline'} btn-sm">Wishlist (${wishlistProds.length})</a>
      </div>

      ${dashTab === 'orders' ? `
        <div id="ordersListHost" class="mfc-orders-host">
          <div class="panel-box" style="text-align:center;padding:36px;color:var(--color-muted);">Loading your orders...</div>
        </div>
        <div id="ordersLoadMoreWrap" style="text-align:center;margin-top:18px;" hidden>
          <button type="button" class="btn btn-outline" id="ordersLoadMoreBtn">Load More Orders</button>
        </div>` : ''}

      ${dashTab === 'wishlist' ? `
        ${wishlistProds.length
          ? `<div class="product-grid">${wishlistProds.map((p) => renderProductCard(p, true)).join('')}</div>`
          : `<div class="panel-box" style="text-align:center;padding:48px 24px;">
              <h3>Your wishlist is empty</h3>
              <p style="color:var(--color-muted);margin:8px 0 18px;">Tap the heart icon on any product to save it here.</p>
              <a href="#/shop" class="btn btn-primary">Browse Collection</a>
            </div>`}` : ''}
    </div>`;
};

window.DSViewHooks.account = function (route) {
  const { esc, toast } = window.DSUI;
  const B = window.MFCBackend;
  const Cur = window.DSI18n;
  const showFeedback = (elId, msg, isErr = false) => {
    const el = document.getElementById(elId);
    if (!el) return;
    el.hidden = false;
    el.className = `mfc-auth-feedback ${isErr ? 'is-error' : 'is-success'}`;
    el.textContent = msg;
  };
  const setLoading = (btn, loading, busyLabel) => {
    if (!btn) return;
    if (loading) {
      btn.dataset.origLabel = btn.textContent;
      btn.textContent = busyLabel || 'Please wait...';
      btn.disabled = true;
    } else {
      btn.textContent = btn.dataset.origLabel || btn.textContent;
      btn.disabled = false;
    }
  };

  // Sign In
  document.getElementById('sbSignInForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('liEmail')?.value.trim();
    const pass = document.getElementById('liPass')?.value || '';
    if (!email || !pass) { showFeedback('authFeedback', 'Please enter both your email and password.', true); return; }
    const btn = document.getElementById('liSubmitBtn');
    setLoading(btn, true, 'Signing in...');
    const res = await B.signIn(email, pass);
    setLoading(btn, false);
    if (!res.ok) { showFeedback('authFeedback', res.error, true); return; }
    toast('Welcome back to MFC');
    window.DSRouter.go(B.isAdmin() ? '/admin' : '/account?tab=orders');
  });

  // Customer Sign Up
  document.getElementById('sbSignUpForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const full_name = document.getElementById('suName')?.value.trim();
    const city = document.getElementById('suCity')?.value.trim();
    const phone = document.getElementById('suPhone')?.value.trim();
    const email = document.getElementById('suEmail')?.value.trim();
    const password = document.getElementById('suPass')?.value || '';
    if (!full_name || !city || !phone || !email || password.length < 6) {
      showFeedback('authFeedback', 'Please complete all fields (password minimum 6 characters).', true);
      return;
    }
    const btn = document.getElementById('suSubmitBtn');
    setLoading(btn, true, 'Creating account...');
    const res = await B.signUpCustomer({ full_name, email, password, phone, city });
    setLoading(btn, false);
    if (!res.ok) { showFeedback('authFeedback', res.error, true); return; }
    if (res.needsConfirmation) {
      showFeedback('authFeedback', 'Account created! Please check your email inbox to verify your account before signing in.', false);
      e.target.reset();
      return;
    }
    toast('Customer account created');
    window.DSRouter.go('/account?tab=orders');
  });

  // Reseller Sign Up
  document.getElementById('sbResellerForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const full_name = document.getElementById('rsName')?.value.trim();
    const business_name = document.getElementById('rsBiz')?.value.trim();
    const phone = document.getElementById('rsPhone')?.value.trim();
    const city = document.getElementById('rsCity')?.value.trim();
    const email = document.getElementById('rsEmail')?.value.trim();
    const password = document.getElementById('rsPass')?.value || '';
    if (!full_name || !business_name || !phone || !city || !email || password.length < 6) {
      showFeedback('authFeedback', 'Please fill in all fields including Shop/Page Name (password min 6 chars).', true);
      return;
    }
    const btn = document.getElementById('rsSubmitBtn');
    setLoading(btn, true, 'Submitting...');
    const res = await B.signUpReseller({ full_name, business_name, email, password, phone, city });
    setLoading(btn, false);
    if (!res.ok) { showFeedback('authFeedback', res.error, true); return; }
    if (res.needsConfirmation) {
      showFeedback('authFeedback', 'Application submitted! Please confirm your email. Admin will review your reseller status shortly.', false);
      e.target.reset();
      return;
    }
    toast('Reseller application submitted');
    window.DSRouter.go('/account?tab=orders');
  });

  // Logged-In: Sign Out
  document.getElementById('sbSignOutBtn')?.addEventListener('click', async () => {
    await B.signOut();
    toast('Signed out');
    window.DSRouter.go('/account?tab=signin');
  });

  // Logged-In: Inline Reseller Application
  document.getElementById('showResellerApplyBtn')?.addEventListener('click', () => {
    const f = document.getElementById('inlineResellerForm');
    if (f) { f.hidden = false; document.getElementById('inlineBizName')?.focus(); }
  });
  document.getElementById('inlineBizCancelBtn')?.addEventListener('click', () => {
    const f = document.getElementById('inlineResellerForm');
    if (f) f.hidden = true;
  });
  document.getElementById('inlineResellerForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const biz = document.getElementById('inlineBizName')?.value.trim();
    if (!biz) { showFeedback('dashFeedback', 'Please enter your Shop or Page name.', true); return; }
    const btn = document.getElementById('inlineBizSubmitBtn');
    setLoading(btn, true, 'Submitting...');
    const res = await B.applyForReseller(biz);
    setLoading(btn, false);
    if (!res.ok) { showFeedback('dashFeedback', res.error, true); return; }
    toast('Reseller application submitted for Admin review');
    window.DSApp.renderRoute();
  });

  // Logged-In: Paginated Order History (.limit(20) + Load More)
  const ordersHost = document.getElementById('ordersListHost');
  const loadMoreWrap = document.getElementById('ordersLoadMoreWrap');
  const loadMoreBtn = document.getElementById('ordersLoadMoreBtn');
  if (B?.user && ordersHost) {
    let loadedOrders = [];
    const PAGE_SIZE = 20;

    const statusBadgeClass = (st) => {
      const k = String(st || 'pending').toLowerCase();
      if (k === 'confirmed') return 'mfc-st-confirmed';
      if (k === 'shipped') return 'mfc-st-shipped';
      if (k === 'delivered') return 'mfc-st-delivered';
      if (k === 'cancelled') return 'mfc-st-cancelled';
      return 'mfc-st-pending';
    };

    const renderOrderList = (errMsg = null) => {
      if (errMsg && !loadedOrders.length) {
        ordersHost.innerHTML = `<div class="panel-box" style="text-align:center;padding:38px 20px;">
          <h3 style="margin-bottom:8px;">Could not load order history</h3>
          <p style="font-size:var(--text-sm);color:var(--color-muted);">${esc(errMsg)}</p>
        </div>`;
        return;
      }
      if (!loadedOrders.length) {
        ordersHost.innerHTML = `<div class="panel-box" style="text-align:center;padding:48px 20px;">
          <div style="opacity:.4;margin-bottom:10px;">${window.DSIcons.get('bag', 34)}</div>
          <h3>No orders yet</h3>
          <p style="color:var(--color-muted);margin:8px 0 18px;">Orders placed during checkout will appear here with live status updates.</p>
          <a href="#/shop" class="btn btn-primary">Start Shopping</a>
        </div>`;
        return;
      }
      ordersHost.innerHTML = loadedOrders.map((o) => {
        const items = Array.isArray(o.order_items) ? o.order_items : [];
        const addr = [o.shipping_address, o.shipping_city].filter(Boolean).join(', ');
        return `
          <article class="panel-box mfc-order-card reveal reveal-visible">
            <div class="mfc-order-head">
              <div>
                <strong class="mfc-order-num">${esc(o.order_number || o.id)}</strong>
                <span class="mfc-order-date">${esc(Cur.formatDate(o.created_at))}</span>
                ${o.order_type === 'reseller' ? `<span class="badge badge-gold" style="margin-inline-start:6px;">Reseller</span>` : ''}
              </div>
              <div class="mfc-order-head-right">
                <span class="mfc-status-pill ${statusBadgeClass(o.status)}">${esc(String(o.status || 'pending').replace(/\b\w/g, (c) => c.toUpperCase()))}</span>
                <strong class="tabular mfc-order-total">${esc(Cur.formatPKR(o.total_amount || 0))}</strong>
              </div>
            </div>
            ${items.length ? `
              <ul class="mfc-order-items">
                ${items.map((it) => `
                  <li>
                    <span class="mfc-order-item-left">
                      ${it.product_image ? `<img src="${esc(B.optimizeCloudinaryUrl(it.product_image, 120))}" alt="" class="mfc-order-item-thumb" loading="lazy" />` : ''}
                      <span>${esc(it.product_title || 'Item')}${it.category ? ` <small>(${esc(it.category)})</small>` : ''} × ${Number(it.quantity || 1)}</span>
                    </span>
                    <strong class="tabular">${esc(Cur.formatPKR(it.line_total || ((it.unit_price || 0) * (it.quantity || 1))))}</strong>
                  </li>`).join('')}
              </ul>` : ''}
            ${addr ? `<div class="mfc-order-addr"><strong>Ship to:</strong> ${esc(addr)}</div>` : ''}
          </article>`;
      }).join('');
    };

    const loadPage = async (offset = 0) => {
      if (loadMoreBtn) { loadMoreBtn.disabled = true; loadMoreBtn.textContent = 'Loading...'; }
      const res = await B.fetchOrders({ limit: PAGE_SIZE, offset });
      if (!res.ok) {
        if (loadMoreWrap) loadMoreWrap.hidden = true;
        renderOrderList(res.error);
        return;
      }
      loadedOrders = offset === 0 ? res.orders : [...loadedOrders, ...res.orders];
      renderOrderList();
      if (loadMoreWrap) loadMoreWrap.hidden = !res.hasMore;
      if (loadMoreBtn) { loadMoreBtn.disabled = false; loadMoreBtn.textContent = 'Load More Orders'; }
    };

    loadMoreBtn?.addEventListener('click', () => loadPage(loadedOrders.length));
    loadPage(0);
  }
};

/* ==========================================================================
   Dar & Saffron — Customer Account (Auth Demo, Orders, Tracking, Wishlist, Reorder)
   Honest notice: Passwords & sessions require server-side hashing in production.
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.account = function (route) {
  const { esc, renderProductCard } = window.DSUI;
  const s = window.DSStore.state;
  const tab = route.query.get('tab') || 'orders';

  const wishlistProds = s.wishlist.map((id) => window.DSStore.getProductById(id)).filter(Boolean);

  return `
    <div class="page-top-space">
      <div class="page-banner"><div class="container"><h1>Your Account</h1><p>Manage orders, tracking updates, saved addresses, and your wishlist.</p></div></div>
      <div class="container section">
        <div class="notice" style="margin-bottom:24px;font-size:0.78rem;"><strong>Security note:</strong> This preview uses browser storage only. Before launching publicly, connect real server-side authentication with hashed passwords (bcrypt/Argon2), rate limiting, and HTTPS cookies.</div>

        <div class="chip-row" style="margin-bottom:24px;">
          <a href="#/account?tab=orders" class="btn ${tab === 'orders' ? 'btn-primary' : 'btn-outline'} btn-sm">Orders (${s.orders.length})</a>
          <a href="#/account?tab=wishlist" class="btn ${tab === 'wishlist' ? 'btn-primary' : 'btn-outline'} btn-sm">Wishlist (${wishlistProds.length})</a>
          <a href="#/account?tab=profile" class="btn ${tab === 'profile' ? 'btn-primary' : 'btn-outline'} btn-sm">${s.currentUser ? 'Profile' : 'Sign In / Join'}</a>
        </div>

        ${tab === 'wishlist' ? `
          ${wishlistProds.length ? `<div class="product-grid">${wishlistProds.map(renderProductCard).join('')}</div>`
          : `<div class="panel-box" style="text-align:center;padding:48px;"><h3>Your wishlist is empty</h3><p style="color:var(--color-muted);margin:8px 0 18px;">Tap the heart icon on any food or perfume piece to save it here.</p><a href="#/shop" class="btn btn-primary">Browse Collection</a></div>`}` : ''}

        ${tab === 'orders' ? `
          ${s.orders.length ? `<div style="display:flex;flex-direction:column;gap:16px;">
            ${s.orders.map((o) => `
              <div class="panel-box">
                <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;border-bottom:1px solid var(--color-line);padding-bottom:12px;">
                  <div><strong>${esc(o.ref)}</strong> · <span style="font-size:0.8rem;color:var(--color-muted);">${esc(window.DSI18n.formatDate(o.date))}</span></div>
                  <div><span class="badge badge-gold">${esc(o.status)}</span> <strong class="tabular" style="margin-inline-start:10px;">${esc(o.totalFormatted)}</strong></div>
                </div>
                <div style="font-size:var(--text-sm);margin:12px 0;">${o.items.map((i) => `${esc(i.name)} × ${i.qty}`).join(', ')}</div>
                <div class="timeline">
                  ${['Order Placed', 'Packed', 'Shipped', 'Delivered'].map((st) => `<div class="tl-step ${(o.timeline || []).includes(st) ? 'done' : ''}">${st}</div>`).join('')}
                </div>
                <button type="button" class="btn btn-outline btn-sm" style="margin-top:14px;" data-reorder="${esc(o.ref)}">Reorder Items</button>
              </div>`).join('')}
          </div>`
          : `<div class="panel-box" style="text-align:center;padding:48px;"><h3>No orders yet</h3><p style="color:var(--color-muted);margin:8px 0 18px;">Orders placed during checkout will appear here with live tracking status updates from Admin.</p><a href="#/shop" class="btn btn-primary">Start Shopping</a></div>`}` : ''}

        ${tab === 'profile' ? `
          ${s.currentUser ? `
            <div class="panel-box" style="max-width:540px;">
              <h2 style="font-size:1.8rem;margin-bottom:8px;">Welcome, ${esc(s.currentUser.name)}</h2>
              <p style="color:var(--color-muted);margin-bottom:18px;">${esc(s.currentUser.email)}</p>
              <button type="button" class="btn btn-outline" id="logoutBtn">Sign Out</button>
            </div>` : `
            <div class="form-2">
              <form class="panel-box" id="signupForm" style="display:flex;flex-direction:column;gap:12px;">
                <h3 style="font-size:1.5rem;">Create Account</h3>
                <div class="field"><label>Full Name</label><input id="suName" class="input" required /></div>
                <div class="field"><label>Email</label><input id="suEmail" class="input" type="email" required /></div>
                <div class="field"><label>Password (local demo)</label><input id="suPass" class="input" type="password" required minlength="6" /></div>
                <button type="submit" class="btn btn-primary">Sign Up</button>
              </form>
              <form class="panel-box" id="loginForm" style="display:flex;flex-direction:column;gap:12px;">
                <h3 style="font-size:1.5rem;">Sign In &amp; Password Reset</h3>
                <div class="field"><label>Email</label><input id="liEmail" class="input" type="email" required /></div>
                <div class="field"><label>Password</label><input id="liPass" class="input" type="password" required /></div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  <button type="submit" class="btn btn-primary">Sign In</button>
                  <button type="button" class="btn btn-outline btn-sm" id="resetPwdBtn">Reset Password</button>
                </div>
              </form>
            </div>`}` : ''}
      </div>
    </div>`;
};

window.DSViewHooks.account = function () {
  const { toast } = window.DSUI;
  const Store = window.DSStore;
  document.querySelectorAll('[data-reorder]').forEach((b) => b.addEventListener('click', () => {
    const o = Store.state.orders.find((x) => x.ref === b.dataset.reorder);
    o?.items.forEach((i) => { if (i.productId) Store.addToCart(i.productId, i.variantId, i.qty); });
    toast('Items added back to bag');
    window.DSApp.openCart();
  }));
  document.getElementById('signupForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = { name: document.getElementById('suName').value.trim(), email: document.getElementById('suEmail').value.trim() };
    Store.state.customers.push({ ...user, joined: new Date().toISOString(), addresses: [] });
    Store.state.currentUser = user;
    Store.emit();
    toast('Account created');
    window.DSApp.renderRoute();
  });
  document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('liEmail').value.trim();
    const found = Store.state.customers.find((c) => c.email === email) || { name: email.split('@')[0], email };
    Store.state.currentUser = found;
    Store.emit();
    toast('Signed in');
    window.DSApp.renderRoute();
  });
  document.getElementById('resetPwdBtn')?.addEventListener('click', () => toast('In production, a password reset link is emailed securely.'));
  document.getElementById('logoutBtn')?.addEventListener('click', () => { Store.state.currentUser = null; Store.emit(); window.DSApp.renderRoute(); });
};

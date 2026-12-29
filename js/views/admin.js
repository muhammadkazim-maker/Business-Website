/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Full Client-Side Admin Console
   Dashboard · Products & CSV Import · Orders · Customers · Coupons ·
   Shipping Zones · Currencies · Payment Gateways · Staff · Live Content Editor
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.admin = function (route) {
  const { esc } = window.DSUI;
  const I = window.DSIcons;
  const Store = window.DSStore;
  const Cur = window.DSI18n;
  const tab = route.query.get('tab') || 'dashboard';

  const products = Store.getProducts();
  const orders = Store.state.orders;
  const lowStock = products.filter((p) => p.stock <= 5);
  const totalSalesPKR = orders.reduce((s, o) => s + (o.totalPKR || 0), 0);
  const tabs = [
    ['dashboard', 'bar-chart', 'Dashboard'],
    ['products', 'package', 'Products & CSV'],
    ['orders', 'truck', 'Orders'],
    ['customers', 'users', 'Customers'],
    ['coupons', 'tag', 'Coupons'],
    ['zones', 'globe', 'Shipping & Currencies'],
    ['gateways', 'credit-card', 'Payment Gateways'],
    ['content', 'edit', 'Banners & Brand']
  ];

  let body = '';
  if (tab === 'dashboard') {
    body = `
      <div class="kpi-grid">
        <div class="kpi-card"><small>Total Sales</small><strong class="tabular">${esc(Cur.formatPKR(totalSalesPKR))}</strong></div>
        <div class="kpi-card"><small>Orders</small><strong>${orders.length}</strong></div>
        <div class="kpi-card"><small>Products</small><strong>${products.length}</strong></div>
        <div class="kpi-card"><small>Low / Out of Stock</small><strong style="color:var(--color-danger);">${lowStock.length}</strong></div>
      </div>
      <div class="panel-box">
        <h3 style="font-size:1.4rem;margin-bottom:12px;">Low-Stock &amp; Restock Watchlist</h3>
        ${lowStock.length ? `<div class="table-scroll"><table class="data-table"><thead><tr><th>Product</th><th>World</th><th>Stock</th><th>Status</th></tr></thead><tbody>
          ${lowStock.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.category)}</td><td>${p.stock}</td><td><span class="badge ${p.stock <= 0 ? 'badge-danger' : 'badge-gold'}">${p.stock <= 0 ? 'Out of Stock' : 'Low'}</span></td></tr>`).join('')}
        </tbody></table></div>` : `<p style="color:var(--color-muted);">All products are well stocked.</p>`}
      </div>
      <div class="panel-box" style="margin-top:20px;">
        <h3 style="font-size:1.4rem;margin-bottom:8px;">Staff Roles</h3>
        <div class="table-scroll"><table class="data-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Access</th></tr></thead><tbody>
          ${window.DSConfig.staffRoles.map((r) => `<tr><td>${esc(r.name)}</td><td>${esc(r.email)}</td><td><span class="badge badge-outline">${esc(r.role)}</span></td><td>${esc(r.access)}</td></tr>`).join('')}
        </tbody></table></div>
      </div>`;
  }

  if (tab === 'products') {
    body = `
      <div class="panel-box" style="margin-bottom:20px;">
        <h3 style="font-size:1.4rem;margin-bottom:8px;">CSV Bulk Import</h3>
        <p style="font-size:var(--text-xs);color:var(--color-muted);margin-bottom:10px;">Paste rows: <code>Name,Brand,Category(hijab|books|cosmetics|perfumes|food-items|dresses|tabarrukat|bags|banners),PricePKR,Stock</code></p>
        <textarea id="csvInput" class="textarea" placeholder="Emerald Chiffon Stole,MFC Modesty,hijab,1850,15"></textarea>
        <button type="button" class="btn btn-primary btn-sm" style="margin-top:10px;" id="importCsvBtn">${I.get('upload', 14)} Import Rows</button>
      </div>
      <div class="panel-box">
        <h3 style="font-size:1.4rem;margin-bottom:12px;">Catalog (${products.length})</h3>
        <div class="table-scroll"><table class="data-table"><thead><tr><th>Name</th><th>Brand</th><th>PKR Base</th><th>Stock</th><th>Image</th></tr></thead><tbody>
          ${products.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.brand)}</td><td class="tabular">Rs. ${p.variants[0].prices.PKR}</td><td>${p.stock}</td><td>${p.photoPending ? '<span class="badge badge-gold">Placeholder</span>' : '<span class="badge badge-success">Uploaded</span>'}</td></tr>`).join('')}
        </tbody></table></div>
      </div>`;
  }

  if (tab === 'orders') {
    body = `
      <div class="panel-box">
        <h3 style="font-size:1.4rem;margin-bottom:12px;">Orders (${orders.length})</h3>
        ${orders.length ? `<div class="table-scroll"><table class="data-table"><thead><tr><th>Ref</th><th>Customer</th><th>Total</th><th>Status</th><th>Update</th></tr></thead><tbody>
          ${orders.map((o) => `<tr>
            <td><strong>${esc(o.ref)}</strong></td>
            <td>${esc(o.customer?.name || 'Guest')} (${esc(o.customer?.country || '')})</td>
            <td class="tabular">${esc(o.totalFormatted)}</td>
            <td><span class="badge badge-gold">${esc(o.status)}</span></td>
            <td><select class="select" style="min-height:34px;padding:4px 8px;" data-ord-status="${esc(o.ref)}">
              ${['Order Placed', 'Packed', 'Shipped', 'Delivered'].map((st) => `<option ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select></td>
          </tr>`).join('')}
        </tbody></table></div>` : `<p style="color:var(--color-muted);">No orders placed yet. Place a test order via Checkout to see live management here.</p>`}
      </div>`;
  }

  if (tab === 'customers') {
    body = `
      <div class="panel-box">
        <h3 style="font-size:1.4rem;margin-bottom:12px;">Customers &amp; Signups</h3>
        <p style="font-size:var(--text-sm);color:var(--color-muted);margin-bottom:10px;">Accounts: ${Store.state.customers.length} · Newsletter: ${Store.state.newsletter.length} · Restock alerts: ${Store.state.stockAlerts.length}</p>
        <div class="table-scroll"><table class="data-table"><thead><tr><th>Type</th><th>Contact</th><th>Detail</th></tr></thead><tbody>
          ${Store.state.customers.map((c) => `<tr><td>Account</td><td>${esc(c.email)}</td><td>${esc(c.name)}</td></tr>`).join('')}
          ${Store.state.newsletter.map((e) => `<tr><td>Newsletter</td><td>${esc(e)}</td><td>Subscribed</td></tr>`).join('')}
          ${Store.state.stockAlerts.map((a) => `<tr><td>Stock Alert</td><td>${esc(a.email)}</td><td>${esc(a.name)}</td></tr>`).join('')}
        </tbody></table></div>
      </div>`;
  }

  if (tab === 'coupons') {
    const coupons = Store.getCoupons();
    body = `
      <div class="panel-box">
        <h3 style="font-size:1.4rem;margin-bottom:12px;">Discount Coupons</h3>
        <div class="table-scroll"><table class="data-table"><thead><tr><th>Code</th><th>Offer</th><th>Min Order</th><th>Status</th></tr></thead><tbody>
          ${coupons.map((c) => `<tr><td><strong>${esc(c.code)}</strong></td><td>${esc(c.label)}</td><td class="tabular">Rs. ${c.minPKR}</td><td><span class="badge badge-success">Active</span></td></tr>`).join('')}
        </tbody></table></div>
      </div>`;
  }

  if (tab === 'zones') {
    const countries = Store.getCountries();
    const currencies = Store.getCurrencies();
    body = `
      <div class="panel-box" style="margin-bottom:20px;">
        <h3 style="font-size:1.4rem;margin-bottom:12px;">Shipping Zones &amp; COD Gating</h3>
        <div class="table-scroll"><table class="data-table"><thead><tr><th>Country</th><th>Shipping (PKR)</th><th>Free Over</th><th>Tax Rate</th><th>COD</th></tr></thead><tbody>
          ${Object.values(countries).map((c) => `<tr><td>${esc(c.name)} (${c.code})</td><td class="tabular">${c.shippingPKR}</td><td class="tabular">${c.freeOverPKR}</td><td>${Math.round(c.taxRate * 100)}%</td><td><button type="button" class="badge ${c.codEnabled ? 'badge-success' : 'badge-outline'}" style="cursor:pointer;" data-toggle-cod="${c.code}">${c.codEnabled ? 'Enabled' : 'Disabled'}</button></td></tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="panel-box">
        <h3 style="font-size:1.4rem;margin-bottom:12px;">Currencies (Editable Conversion Rates from PKR)</h3>
        <div class="table-scroll"><table class="data-table"><thead><tr><th>Code</th><th>Name</th><th>Symbol</th><th>Rate from PKR</th></tr></thead><tbody>
          ${Object.values(currencies).map((c) => `<tr><td><strong>${c.code}</strong></td><td>${esc(c.name)}</td><td>${esc(c.symbol)}</td><td>${c.rateFromPKR}</td></tr>`).join('')}
        </tbody></table></div>
      </div>`;
  }

  if (tab === 'gateways') {
    body = `
      <div class="panel-box">
        <h3 style="font-size:1.4rem;margin-bottom:8px;">Payment Gateways (Honest Status)</h3>
        <p style="font-size:var(--text-sm);color:var(--color-muted);margin-bottom:16px;">Unconnected gateways are strictly hidden from customers at checkout until real merchant accounts and server-side verification are connected.</p>
        <div class="table-scroll"><table class="data-table"><thead><tr><th>Gateway</th><th>Status</th><th>Eligible Countries</th><th>Implementation Note</th></tr></thead><tbody>
          ${window.DSConfig.paymentGateways.map((g) => `<tr><td><strong>${esc(g.name)}</strong></td><td><span class="badge ${g.connected ? 'badge-success' : 'badge-danger'}">${g.connected ? 'Active' : 'Hidden / Unconnected'}</span></td><td>${g.countries.join(', ')}</td><td style="font-size:0.78rem;">${esc(g.note)}</td></tr>`).join('')}
        </tbody></table></div>
      </div>`;
  }

  if (tab === 'content') {
    const b = Store.getBrand();
    body = `
      <form class="panel-box" id="brandEditForm" style="display:flex;flex-direction:column;gap:14px;">
        <h3 style="font-size:1.4rem;">Edit Brand, Announcement &amp; Hero Copy (No Code)</h3>
        <div class="form-2">
          <div class="field"><label>Brand Name</label><input id="edBrandName" class="input" value="${esc(b.name)}" /></div>
          <div class="field"><label>Tagline</label><input id="edTagline" class="input" value="${esc(b.tagline)}" /></div>
          <div class="field"><label>WhatsApp Number (intl digits)</label><input id="edWa" class="input" value="${esc(b.whatsappNumber)}" /></div>
          <div class="field"><label>Contact Email</label><input id="edEmail" class="input" value="${esc(b.email)}" /></div>
        </div>
        <div class="field"><label>Announcement Bar Text</label><input id="edAnn" class="input" value="${esc(Store.state.announcementOverride || window.DSI18n.t('announcement'))}" /></div>
        <div class="field"><label>Hero Headline</label><input id="edHeroTitle" class="input" value="${esc(Store.state.heroTitleOverride || window.DSI18n.t('hero.title'))}" /></div>
        <div class="field"><label>Hero Subtitle</label><textarea id="edHeroSub" class="textarea">${esc(Store.state.heroSubtitleOverride || window.DSI18n.t('hero.subtitle'))}</textarea></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary">Save Live Changes</button>
          <button type="button" class="btn btn-outline" id="resetBrandBtn">Reset Defaults</button>
        </div>
      </form>`;
  }

  return `
    <div class="page-banner"><div class="container"><h1>MFC Admin Console</h1><p>Client-side management preview — requires protected server-side authentication &amp; database in production.</p></div></div>
    <div class="container admin-layout">
        <nav class="admin-nav">
          ${tabs.map(([id, icon, label]) => `<a href="#/admin?tab=${id}" class="admin-tab ${tab === id ? 'active' : ''}">${I.get(icon, 15)} ${esc(label)}</a>`).join('')}
        </nav>
        <div>${body}</div>
      </div>`;
};

window.DSViewHooks.admin = function () {
  const { toast } = window.DSUI;
  const Store = window.DSStore;
  document.querySelectorAll('[data-ord-status]').forEach((sel) => sel.addEventListener('change', () => {
    Store.updateOrderStatus(sel.dataset.ordStatus, sel.value);
    toast(`Order ${sel.dataset.ordStatus} updated to ${sel.value}`);
    window.DSApp.renderRoute();
  }));
  document.querySelectorAll('[data-toggle-cod]').forEach((btn) => btn.addEventListener('click', () => {
    const copy = JSON.parse(JSON.stringify(Store.getCountries()));
    copy[btn.dataset.toggleCod].codEnabled = !copy[btn.dataset.toggleCod].codEnabled;
    Store.state.countryOverrides = copy;
    Store.emit();
    toast('COD setting updated');
    window.DSApp.renderRoute();
  }));
  document.getElementById('importCsvBtn')?.addEventListener('click', () => {
    const raw = document.getElementById('csvInput').value.trim();
    if (!raw) return toast('Paste at least one CSV row');
    const copy = JSON.parse(JSON.stringify(Store.getProducts()));
    raw.split(/\r?\n/).forEach((line) => {
      const [name, brand, world, price, stock] = line.split(',').map((s) => (s || '').trim());
      if (!name) return;
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      copy.push({
        id: slug, slug, world: world === 'perfume' ? 'perfume' : 'food',
        category: world === 'perfume' ? 'oud-amber' : 'pantry',
        brand: brand || 'Imported Brand', name, subtitle: 'Imported via Admin CSV.',
        isNew: true, isFeatured: false, onOffer: false,
        image: null, photoPending: true, placeholderTint: world === 'perfume' ? '#2E1A2B' : '#2F3E2C',
        stock: Number(stock) || 5, restrictedCountries: [],
        variants: [{ id: 'std', label: 'Standard', sku: 'CSV-' + Math.floor(Math.random() * 999), prices: { PKR: Number(price) || 1000 }, stock: Number(stock) || 5 }],
        foodMeta: world !== 'perfume' ? { ingredients: 'Add ingredients in product editor.', nutrition: [], allergens: 'TBD', netWeight: 'TBD', shelfLife: 'TBD', storage: 'Cool & dry', origin: 'TBD' } : undefined,
        perfumeMeta: world === 'perfume' ? { gender: 'Unisex', family: 'Oud & Amber', concentration: 'EDP', longevity: 'TBD', sillage: 'TBD', season: 'All', occasion: 'All', pyramid: { top: ['TBD'], heart: ['TBD'], base: ['TBD'] }, quizTags: [] } : undefined
      });
    });
    Store.state.productOverrides = copy;
    Store.emit();
    toast('CSV rows imported into catalog');
    window.DSApp.renderRoute();
  });
  document.getElementById('brandEditForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    Store.state.brandOverrides = {
      name: document.getElementById('edBrandName').value.trim(),
      tagline: document.getElementById('edTagline').value.trim(),
      whatsappNumber: document.getElementById('edWa').value.trim(),
      email: document.getElementById('edEmail').value.trim()
    };
    Store.state.announcementOverride = document.getElementById('edAnn').value.trim();
    Store.state.heroTitleOverride = document.getElementById('edHeroTitle').value.trim();
    Store.state.heroSubtitleOverride = document.getElementById('edHeroSub').value.trim();
    Store.emit();
    toast('Storefront copy saved live');
    window.DSApp.renderRoute();
  });
  document.getElementById('resetBrandBtn')?.addEventListener('click', () => { Store.resetOverrides(); toast('Reset to defaults'); window.DSApp.renderRoute(); });
};

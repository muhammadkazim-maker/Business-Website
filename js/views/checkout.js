/* ==========================================================================
   Dar & Saffron — 3-Step Country-Aware Guest Checkout
   - Dynamic address labels & dial code by country
   - Per-product country restriction blocking
   - COD shown ONLY in enabled countries
   - Unconnected gateways hidden from customers
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.checkout = function () {
  const sum = window.DSStore.getCartSummary();
  if (!sum.items.length) {
    return `
      <div class="page-top-space">
        <div class="container section" style="text-align:center;max-width:560px;">
          <h1 style="font-size:2.4rem;margin-bottom:10px;">Your bag is empty</h1>
          <p style="margin-bottom:24px;color:var(--color-muted);">Add a gourmet provision, perfume, or gift box before checking out.</p>
          <a href="#/shop" class="btn btn-primary">Explore Collection</a>
        </div>
      </div>`;
  }
  return `
    <div class="page-top-space">
      <div class="page-banner"><div class="container"><h1>Checkout</h1><p>3-step guest checkout with transparent shipping, tax &amp; country eligibility checks.</p></div></div>
      <div class="container section" id="checkoutRoot"></div>
    </div>`;
};

window.DSViewHooks.checkout = function () {
  const root = document.getElementById('checkoutRoot');
  if (!root) return;
  const { esc, toast } = window.DSUI;
  const Cur = window.DSI18n;
  const Store = window.DSStore;
  let step = 1;
  let formData = {
    email: Store.state.currentUser?.email || '',
    name: Store.state.currentUser?.name || '',
    country: Store.state.country,
    phone: '',
    address: '',
    city: '',
    region: '',
    postal: '',
    payment: 'cod'
  };

  function render() {
    const sum = Store.getCartSummary();
    const countries = Store.getCountries();
    const ctry = countries[formData.country] || countries.PK;
    const availableGateways = window.DSConfig.paymentGateways.filter((g) => g.connected && g.countries.includes(formData.country));
    if (!availableGateways.some((g) => g.id === formData.payment)) formData.payment = availableGateways[0]?.id || 'bank';

    const summaryHTML = `
      <aside class="panel-box" style="height:fit-content;">
        <h3 style="font-size:1.5rem;margin-bottom:14px;">Order Summary</h3>
        ${sum.items.map((i) => `
          <div style="display:flex;justify-content:space-between;gap:10px;font-size:0.84rem;padding:8px 0;border-bottom:1px solid var(--color-line);">
            <span>${esc(i.customBox ? i.name : i.product.name)} × ${i.qty}${i.restricted ? ' <strong style="color:var(--color-danger);">(Restricted)</strong>' : ''}</span>
            <strong class="tabular">${esc(Cur.formatAmount(i.lineDisplay))}</strong>
          </div>`).join('')}
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px;">
          <div class="sum-line"><span>Subtotal</span><span class="tabular">${esc(Cur.formatAmount(sum.subtotalDisplay))}</span></div>
          ${sum.discountDisplay > 0 ? `<div class="sum-line" style="color:var(--color-success);"><span>Discount</span><span class="tabular">− ${esc(Cur.formatAmount(sum.discountDisplay))}</span></div>` : ''}
          <div class="sum-line"><span>Shipping (${esc(ctry.name)})</span><span class="tabular">${sum.shippingDisplay === 0 ? 'Free' : esc(Cur.formatAmount(sum.shippingDisplay))}</span></div>
          <div class="sum-line"><span>Estimated Tax / VAT</span><span class="tabular">${esc(Cur.formatAmount(sum.taxDisplay))}</span></div>
          <div class="sum-line total"><span>Total</span><span class="tabular">${esc(Cur.formatAmount(sum.totalDisplay))}</span></div>
        </div>
        <div class="notice" style="margin-top:14px;font-size:0.76rem;">${esc(ctry.dutyNotice)}</div>
      </aside>`;

    if (step === 4 && window.__lastOrder) {
      const o = window.__lastOrder;
      root.innerHTML = `
        <div class="panel-box" style="max-width:680px;margin:0 auto;text-align:center;padding:48px 28px;">
          <div style="color:var(--color-success);margin-bottom:12px;">${window.DSIcons.get('check-circle', 44)}</div>
          <span class="badge badge-gold">Order Reference: ${esc(o.ref)}</span>
          <h2 style="font-size:2.4rem;margin:14px 0 8px;">Order Confirmed (Demo Mode)</h2>
          <p style="margin-bottom:20px;color:var(--color-charcoal-muted);">Saved to your Order History for <strong>${esc(o.totalFormatted)}</strong> via <strong>${esc(o.paymentLabel)}</strong>. In production, a confirmation email is dispatched automatically from the server.</p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <a href="#/account" class="btn btn-primary">Track Order in Account</a>
            <a href="#/" class="btn btn-outline">Return Home</a>
          </div>
        </div>`;
      return;
    }

    root.innerHTML = `
      <div class="steps-bar">
        <span class="step-item ${step === 1 ? 'active' : ''}"><span class="step-num">1</span> Contact &amp; Details</span>
        <span class="step-item ${step === 2 ? 'active' : ''}"><span class="step-num">2</span> Delivery &amp; Eligibility</span>
        <span class="step-item ${step === 3 ? 'active' : ''}"><span class="step-num">3</span> Payment &amp; Review</span>
      </div>
      ${sum.hasRestricted ? `<div class="notice warn" style="margin-bottom:20px;"><strong>Checkout blocked for ${esc(ctry.name)}:</strong> One or more items cannot ship to this destination due to import or air-freight rules. Please remove restricted items from your bag or choose another country.</div>` : ''}
      <div class="checkout-layout">
        <div class="panel-box">
          ${step === 1 ? `
            <h3 style="font-size:1.6rem;margin-bottom:18px;">Customer Details</h3>
            <form id="coStep1" class="form-2">
              <div class="field"><label for="coName">Full Name *</label><input id="coName" class="input" required value="${esc(formData.name)}" /></div>
              <div class="field"><label for="coEmail">Email Address *</label><input id="coEmail" class="input" type="email" required value="${esc(formData.email)}" /></div>
              <div class="field">
                <label for="coCountry">Country *</label>
                <select id="coCountry" class="select">
                  ${Object.values(countries).map((c) => `<option value="${c.code}" ${formData.country === c.code ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
                </select>
              </div>
              <div class="field"><label for="coPhone">Phone (${esc(ctry.dialCode)}) *</label><input id="coPhone" class="input" type="tel" required placeholder="${esc(ctry.dialCode)} ..." value="${esc(formData.phone)}" /></div>
              <div class="field" style="grid-column:1/-1;"><label for="coAddress">Street Address *</label><input id="coAddress" class="input" required value="${esc(formData.address)}" /></div>
              <div class="field"><label for="coCity">City *</label><input id="coCity" class="input" required value="${esc(formData.city)}" /></div>
              <div class="field"><label for="coRegion">${esc(ctry.regionLabel)}</label><input id="coRegion" class="input" value="${esc(formData.region)}" /></div>
              <div class="field"><label for="coPostal">${esc(ctry.postalLabel)}</label><input id="coPostal" class="input" value="${esc(formData.postal)}" /></div>
              <div style="grid-column:1/-1;margin-top:8px;"><button type="submit" class="btn btn-primary">Continue to Delivery</button></div>
            </form>` : ''}

          ${step === 2 ? `
            <h3 style="font-size:1.6rem;margin-bottom:14px;">Delivery Method</h3>
            <div class="notice" style="margin-bottom:16px;">
              <strong>Zone Courier — ${esc(ctry.name)}</strong><br />
              Estimated transit: ${esc(ctry.etaDays)} · Cost: <strong class="tabular">${sum.shippingDisplay === 0 ? 'Free' : esc(Cur.formatAmount(sum.shippingDisplay))}</strong>
            </div>
            <div style="font-size:var(--text-sm);color:var(--color-muted);margin-bottom:20px;">Shipping to: ${esc(formData.name)}, ${esc(formData.address)}, ${esc(formData.city)}, ${esc(ctry.name)}</div>
            <div style="display:flex;gap:10px;">
              <button type="button" class="btn btn-outline" id="coBack1">Back</button>
              <button type="button" class="btn btn-primary" id="coNext3" ${sum.hasRestricted ? 'disabled' : ''}>Continue to Payment</button>
            </div>` : ''}

          ${step === 3 ? `
            <h3 style="font-size:1.6rem;margin-bottom:14px;">Payment Method</h3>
            <p style="font-size:var(--text-xs);color:var(--color-muted);margin-bottom:14px;">Only configured payment methods eligible for ${esc(ctry.name)} are shown. Unconnected online gateways (Stripe, JazzCash, Easypaisa, PayFast) are hidden until merchant keys are provided.</p>
            <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
              ${availableGateways.map((g) => `
                <label class="quiz-opt" style="padding:14px;">
                  <input type="radio" name="coPay" value="${g.id}" ${formData.payment === g.id ? 'checked' : ''} style="margin-inline-end:8px;" />
                  <strong style="font-size:1.1rem;">${esc(g.name)}</strong>
                  <span>${esc(g.note)}</span>
                </label>`).join('')}
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline" id="coBack2">Back</button>
              <button type="button" class="btn btn-primary" id="coPlaceBtn" ${sum.hasRestricted ? 'disabled' : ''}>Place Order · ${esc(Cur.formatAmount(sum.totalDisplay))}</button>
            </div>` : ''}
        </div>
        ${summaryHTML}
      </div>`;

    document.getElementById('coCountry')?.addEventListener('change', (e) => {
      formData.country = e.target.value;
      Store.setCountry(e.target.value);
      const locBtn = document.getElementById('openLocaleBtn');
      if (locBtn) locBtn.innerHTML = `${window.DSIcons.get('globe', 14)} ${Store.state.country} · ${Store.state.lang.toUpperCase()} · ${Store.state.currency}`;
      render();
    });
    document.getElementById('coStep1')?.addEventListener('submit', (e) => {
      e.preventDefault();
      formData.name = document.getElementById('coName').value.trim();
      formData.email = document.getElementById('coEmail').value.trim();
      formData.phone = document.getElementById('coPhone').value.trim();
      formData.address = document.getElementById('coAddress').value.trim();
      formData.city = document.getElementById('coCity').value.trim();
      formData.region = document.getElementById('coRegion').value.trim();
      formData.postal = document.getElementById('coPostal').value.trim();
      step = 2; render();
    });
    document.getElementById('coBack1')?.addEventListener('click', () => { step = 1; render(); });
    document.getElementById('coNext3')?.addEventListener('click', () => { step = 3; render(); });
    document.getElementById('coBack2')?.addEventListener('click', () => { step = 2; render(); });
    document.querySelectorAll('input[name="coPay"]').forEach((r) => r.addEventListener('change', (e) => { formData.payment = e.target.value; }));
    document.getElementById('coPlaceBtn')?.addEventListener('click', () => {
      const gw = window.DSConfig.paymentGateways.find((g) => g.id === formData.payment);
      const ord = Store.placeOrder({
        customer: formData,
        items: sum.items.map((i) => ({ name: i.customBox ? i.name : i.product.name, qty: i.qty, productId: i.productId || null, variantId: i.variantId || null, lineDisplay: i.lineDisplay })),
        currency: Store.state.currency,
        totalPKR: Math.max(0, sum.subtotalPKR - sum.discountPKR + sum.shippingPKR + sum.taxPKR),
        totalFormatted: Cur.formatAmount(sum.totalDisplay),
        paymentLabel: gw?.name || formData.payment
      });
      window.__lastOrder = ord;
      step = 4;
      toast(`Order ${ord.ref} placed`);
      render();
    });
  }
  render();
};

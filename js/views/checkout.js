/* ==========================================================================
   Mahdi Flourish Collection (MFC) — 3-Step Country-Aware Checkout
   - Pre-fills Name, Email, Phone, City from Supabase currentProfile
   - Saves real orders to public.orders + public.order_items
   - Graceful fallback if DB permissions/offline prevent saving
   - Order Confirmed screen with View My Orders + 1-click WhatsApp confirmation
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.checkout = function () {
  const sum = window.DSStore.getCartSummary();
  if (!sum.items.length && !window.__lastOrder) {
    return `
      <div class="container section" style="text-align:center;max-width:560px;">
        <h1 style="font-size:2.3rem;margin-bottom:10px;">Your cart is empty</h1>
        <p style="margin-bottom:24px;color:var(--color-muted);">Add an item from Mahdi Flourish Collection before checking out.</p>
        <a href="#/" class="btn btn-primary">Explore Collection</a>
      </div>`;
  }
  return `
    <div class="page-banner"><div class="container"><h1>Checkout</h1><p>3-step checkout with transparent shipping, tax &amp; country eligibility checks.</p></div></div>
    <div class="container section" id="checkoutRoot"></div>`;
};

window.DSViewHooks.checkout = function () {
  const root = document.getElementById('checkoutRoot');
  if (!root) return;
  const { esc, toast } = window.DSUI;
  const Cur = window.DSI18n;
  const Store = window.DSStore;
  const B = window.MFCBackend;
  const prof = B?.profile || null;
  const authUser = B?.user || null;

  let step = 1;
  let placing = false;
  let formData = {
    email: prof?.email || authUser?.email || Store.state.currentUser?.email || '',
    name: prof?.full_name || Store.state.currentUser?.name || '',
    country: Store.state.country,
    phone: prof?.phone || '',
    address: '',
    city: prof?.city || '',
    region: '',
    postal: '',
    payment: 'cod'
  };

  function buildWhatsAppUrl(ord) {
    const brand = Store.getBrand();
    const num = String(brand.whatsappNumber || '923000000000').replace(/\D/g, '');
    const itemsText = (ord.items || []).map((i) => `- ${i.name} × ${i.qty} (${Cur.formatAmount(i.lineDisplay || 0, ord.currency)})`).join('\n');
    const addr = [ord.customer?.address, ord.customer?.city, ord.customer?.country].filter(Boolean).join(', ');
    const lines = [
      ord.orderType === 'reseller' ? `[RESELLER ORDER]` : null,
      `Assalam-o-Alaikum *Mahdi Flourish Collection*!`,
      `I would like to confirm my order:`,
      `*Order #:* ${ord.ref}`,
      `*Name:* ${ord.customer?.name || ''}`,
      `*Phone:* ${ord.customer?.phone || ''}`,
      `*Address:* ${addr}`,
      `*Payment:* ${ord.paymentLabel}`,
      `*Items:*\n${itemsText}`,
      `*Total:* ${ord.totalFormatted}`
    ].filter(Boolean);
    const msg = lines.join('\n');
    return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  }

  function render() {
    const sum = Store.getCartSummary();
    const countries = Store.getCountries();
    const ctry = countries[formData.country] || countries.PK;
    const availableGateways = window.DSConfig.paymentGateways.filter((g) => g.connected && g.countries.includes(formData.country));
    if (!availableGateways.some((g) => g.id === formData.payment)) formData.payment = availableGateways[0]?.id || 'bank';

    if (step === 4 && window.__lastOrder) {
      const o = window.__lastOrder;
      const waUrl = buildWhatsAppUrl(o);
      root.innerHTML = `
        <div class="panel-box mfc-confirmed-card">
          <div style="color:var(--color-success);margin-bottom:12px;">${window.DSIcons.get('check-circle', 46)}</div>
          <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">
            <span class="badge badge-gold">Order Number: ${esc(o.ref)}</span>
            ${o.orderType === 'reseller' ? `<span class="mfc-hdr-reseller-pill is-inline">Reseller Order</span>` : ''}
          </div>
          <h2 style="font-size:2.35rem;margin:14px 0 8px;">Order Confirmed</h2>
          <p style="margin-bottom:18px;color:var(--color-charcoal-muted);">
            Thank you${o.customer?.name ? `, <strong>${esc(o.customer.name)}</strong>` : ''}! Your order total is <strong>${esc(o.totalFormatted)}</strong> via <strong>${esc(o.paymentLabel)}</strong>.
          </p>
          ${o.savedRemote
            ? `<div class="notice" style="margin-bottom:18px;text-align:left;background:#ECF5F3;border-color:rgba(10,107,92,0.3);color:#064E43;"><strong>Saved to your account history:</strong> Our team will confirm your order shortly.</div>`
            : `<div class="notice warn" style="margin-bottom:18px;text-align:left;"><strong>Saved locally:</strong> Could not sync online right now (${esc(o.syncNote || 'database permissions pending')}). Please send your order on WhatsApp below so our team confirms it right away!</div>`}
          <div class="mfc-confirmed-summary">
            ${(o.items || []).map((i) => `<div class="sum-line"><span>${esc(i.name)} × ${i.qty}</span><strong class="tabular">${esc(Cur.formatAmount(i.lineDisplay || 0, o.currency))}</strong></div>`).join('')}
            ${Number(o.totalSavingsPKR || 0) > 0 ? `<div class="mfc-savings-pill is-checkout"><span>${window.DSIcons.get('check', 14)}</span><strong>Total Savings: ${esc(Cur.formatPKR(o.totalSavingsPKR))} saved on this order!</strong></div>` : ''}
            <div class="sum-line total"><span>Total</span><span class="tabular">${esc(o.totalFormatted)}</span></div>
          </div>
          <div class="mfc-confirmed-actions">
            <a href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">${window.DSIcons.get('message', 16)} Send Order on WhatsApp</a>
            <a href="#/account?tab=orders" class="btn btn-primary">View My Orders</a>
            <a href="#/" class="btn btn-outline">Continue Shopping</a>
          </div>
        </div>`;
      return;
    }

    if (!sum.items.length) {
      root.innerHTML = `<div class="panel-box" style="text-align:center;padding:48px;"><h3>Your cart is empty</h3><a href="#/" class="btn btn-primary" style="margin-top:16px;">Explore Collection</a></div>`;
      return;
    }

    const summaryHTML = `
      <aside class="panel-box" style="height:fit-content;">
        <h3 style="font-size:1.5rem;margin-bottom:14px;">Order Summary</h3>
        ${sum.isResellerOrder ? `<div class="mfc-reseller-banner"><strong>Verified Reseller Rates Applied</strong>${sum.totalSavingsPKR > 0 ? `<span class="tabular">Total Savings: ${esc(Cur.formatPKR(sum.totalSavingsPKR))}</span>` : ''}</div>` : ''}
        ${sum.items.map((i) => `
          <div style="display:flex;justify-content:space-between;gap:10px;font-size:0.84rem;padding:8px 0;border-bottom:1px solid var(--color-line);">
            <span>${esc(i.customBox ? i.name : i.product.name)} × ${i.qty}${i.isResellerPriced ? ' <span class="mfc-order-type-pill is-reseller">RESELLER</span>' : ''}${i.restricted ? ' <strong style="color:var(--color-danger);">(Restricted)</strong>' : ''}</span>
            <strong class="tabular">${esc(Cur.formatAmount(i.lineDisplay))}</strong>
          </div>`).join('')}
        ${sum.totalSavingsPKR > 0 ? `<div class="mfc-savings-pill is-checkout"><span>${window.DSIcons.get('check', 14)}</span><strong>Total Savings: ${esc(Cur.formatPKR(sum.totalSavingsPKR))} saved on this order!</strong></div>` : ''}
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px;">
          <div class="sum-line"><span>Subtotal</span><span class="tabular">${esc(Cur.formatAmount(sum.subtotalDisplay))}</span></div>
          ${sum.discountDisplay > 0 ? `<div class="sum-line" style="color:var(--color-success);"><span>Discount</span><span class="tabular">− ${esc(Cur.formatAmount(sum.discountDisplay))}</span></div>` : ''}
          <div class="sum-line"><span>Shipping (${esc(ctry.name)})</span><span class="tabular">${sum.shippingDisplay === 0 ? 'Free' : esc(Cur.formatAmount(sum.shippingDisplay))}</span></div>
          <div class="sum-line"><span>Estimated Tax / VAT</span><span class="tabular">${esc(Cur.formatAmount(sum.taxDisplay))}</span></div>
          <div class="sum-line total"><span>Total</span><span class="tabular">${esc(Cur.formatAmount(sum.totalDisplay))}</span></div>
        </div>
        <div class="notice" style="margin-top:14px;font-size:0.76rem;">${esc(ctry.dutyNotice)}</div>
      </aside>`;

    root.innerHTML = `
      <div class="steps-bar">
        <span class="step-item ${step === 1 ? 'active' : ''}"><span class="step-num">1</span> Contact &amp; Details</span>
        <span class="step-item ${step === 2 ? 'active' : ''}"><span class="step-num">2</span> Delivery &amp; Eligibility</span>
        <span class="step-item ${step === 3 ? 'active' : ''}"><span class="step-num">3</span> Payment &amp; Review</span>
      </div>
      ${sum.hasRestricted ? `<div class="notice warn" style="margin-bottom:20px;"><strong>Checkout blocked for ${esc(ctry.name)}:</strong> One or more items cannot ship to this destination due to import or air-freight rules. Please remove restricted items from your cart or choose another country.</div>` : ''}
      <div class="checkout-layout">
        <div class="panel-box">
          ${step === 1 ? `
            <h3 style="font-size:1.6rem;margin-bottom:18px;">Customer Details</h3>
            ${authUser ? `<div class="notice" style="margin-bottom:14px;font-size:0.78rem;background:#ECF5F3;border-color:rgba(10,107,92,0.28);color:#064E43;">Signed in as <strong>${esc(formData.email)}</strong> — details pre-filled from your profile.</div>` : ''}
            <form id="coStep1" class="form-2">
              <div class="field"><label for="coName">Full Name *</label><input id="coName" class="input" required value="${esc(formData.name)}" /></div>
              <div class="field"><label for="coEmail">Email Address *</label><input id="coEmail" class="input" type="email" required value="${esc(formData.email)}" /></div>
              <div class="field">
                <label for="coCountry">Country *</label>
                <select id="coCountry" class="select">
                  ${Object.values(countries).map((c) => `<option value="${c.code}" ${formData.country === c.code ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
                </select>
              </div>
              <div class="field"><label for="coPhone">Phone / WhatsApp (${esc(ctry.dialCode)}) *</label><input id="coPhone" class="input" type="tel" required placeholder="${esc(ctry.dialCode)} ..." value="${esc(formData.phone)}" /></div>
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
            <p style="font-size:var(--text-xs);color:var(--color-muted);margin-bottom:14px;">Only configured payment methods eligible for ${esc(ctry.name)} are shown.</p>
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
              <button type="button" class="btn btn-primary" id="coPlaceBtn" ${sum.hasRestricted || placing ? 'disabled' : ''}>${placing ? 'Placing Order...' : `Place Order · ${esc(Cur.formatAmount(sum.totalDisplay))}`}</button>
            </div>` : ''}
        </div>
        ${summaryHTML}
      </div>`;

    document.getElementById('coCountry')?.addEventListener('change', (e) => {
      formData.country = e.target.value;
      Store.setCountry(e.target.value);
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
    document.getElementById('coPlaceBtn')?.addEventListener('click', async () => {
      if (placing) return;
      placing = true;
      render();
      const gw = window.DSConfig.paymentGateways.find((g) => g.id === formData.payment);
      const orderNumber = B?.generateOrderNumber ? B.generateOrderNumber() : `MFC-${Math.floor(10000 + Math.random() * 90000)}`;
      const cartItems = sum.items.map((i) => ({
        name: i.customBox ? i.name : i.product.name,
        qty: i.qty,
        productId: i.productId || null,
        productImage: i.customBox ? (i.image || '') : (i.product?.image || ''),
        category: i.customBox ? 'gift-box' : (i.product?.category || ''),
        variantId: i.variantId || null,
        unitDisplay: i.unitDisplay || 0,
        lineDisplay: i.lineDisplay || 0,
        unitPKR: Number(i.unitPKR ?? (i.customBox ? i.pricePKR : i.variant?.prices?.PKR) ?? 0),
        linePKR: Number(i.linePKR || 0)
      }));

      let savedRemote = false;
      let syncNote = '';
      if (B?.createOrder) {
        const res = await B.createOrder({
          order: {
            order_number: orderNumber,
            customer_name: formData.name,
            customer_phone: formData.phone,
            customer_email: formData.email,
            shipping_city: formData.city,
            shipping_address: [formData.address, formData.region, formData.postal, formData.country].filter(Boolean).join(', '),
            payment_method: formData.payment,
            notes: Store.state.orderNote || '',
            subtotal: sum.subtotalPKR,
            shipping_fee: sum.shippingPKR,
            total_amount: Math.max(0, sum.subtotalPKR - sum.discountPKR + sum.shippingPKR + sum.taxPKR)
          },
          items: cartItems.map((ci) => ({
            product_id: ci.productId,
            product_title: ci.name,
            product_image: ci.productImage,
            category: ci.category,
            unit_price: ci.unitPKR,
            quantity: ci.qty,
            line_total: ci.linePKR
          }))
        });
        savedRemote = Boolean(res.ok);
        syncNote = res.ok ? '' : (res.error || '');
      }

      const localOrd = Store.placeOrder({
        ref: orderNumber,
        orderType: sum.isResellerOrder ? 'reseller' : 'retail',
        totalSavingsPKR: sum.totalSavingsPKR || 0,
        customer: formData,
        items: cartItems,
        currency: Store.state.currency,
        totalPKR: Math.max(0, sum.subtotalPKR - sum.discountPKR + sum.shippingPKR + sum.taxPKR),
        totalFormatted: Cur.formatAmount(sum.totalDisplay),
        paymentLabel: gw?.name || formData.payment,
        savedRemote,
        syncNote
      });
      localOrd.ref = orderNumber;
      window.__lastOrder = localOrd;
      placing = false;
      step = 4;
      toast(`Order ${orderNumber} placed`);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  render();
};

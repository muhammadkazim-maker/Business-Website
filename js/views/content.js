/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Content & Legal Pages + 404
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.about = function () {
  const b = window.DSStore.getBrand();
  return `
    <div class="page-banner"><div class="container"><span class="eyebrow" style="color:var(--color-gold-light);">Our Story</span><h1>${window.DSUI.esc(b.name)}</h1><p>${window.DSUI.esc(b.tagline)}</p></div></div>
    <div class="container section"><div class="prose">
      <h2>Faith, Elegance &amp; Everyday Quality</h2>
      <p>Mahdi Flourish Collection (MFC) brings together nine thoughtfully curated departments — Hijab, Books, Cosmetics, Perfumes, Food Items, Dresses, Tabarrukat, Bags, and Banners — under one trustworthy, easy-to-navigate storefront.</p>
      <h2>Honesty &amp; Transparency</h2>
      <p>Every item lists sincere descriptions, clear multi-currency pricing, and honest placeholders wherever real product photography is still being added. Verified customer reviews appear only after real post-purchase feedback is collected.</p>
      <div><a href="#/shop" class="btn btn-primary">Explore All Departments</a></div>
    </div></div>`;
};

window.DSViews.contact = function () {
  const { esc } = window.DSUI;
  const b = window.DSStore.getBrand();
  return `
    <div class="page-banner"><div class="container"><span class="eyebrow" style="color:var(--color-gold-light);">Support</span><h1>Contact Us</h1><p>Reach Mahdi Flourish Collection for sizing, bulk gifting, banners, or international shipping help.</p></div></div>
    <div class="container section">
      <div class="checkout-layout">
        <form class="panel-box" id="contactUsForm" style="display:flex;flex-direction:column;gap:14px;">
          <h3 style="font-size:1.55rem;">Send a Message</h3>
          <div class="form-2">
            <div class="field"><label>Name *</label><input class="input" required /></div>
            <div class="field"><label>Email or WhatsApp *</label><input class="input" required /></div>
          </div>
          <div class="field"><label>Message *</label><textarea class="textarea" required placeholder="How can we help?"></textarea></div>
          <button type="submit" class="btn btn-primary">Send Inquiry</button>
        </form>
        <div class="panel-box" style="display:flex;flex-direction:column;gap:12px;">
          <h3 style="font-size:1.5rem;">Direct Contact</h3>
          <div><strong>WhatsApp:</strong> ${esc(b.phoneDisplay)}</div>
          <div><strong>Email:</strong> ${esc(b.email)}</div>
          <div><strong>Location:</strong> ${esc(b.address)}</div>
          <div><strong>Hours:</strong> ${esc(b.hours)}</div>
          <a class="btn btn-whatsapp" href="https://wa.me/${esc(b.whatsappNumber)}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
      </div>
    </div>`;
};
window.DSViewHooks.contact = function () {
  document.getElementById('contactUsForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    window.DSUI.toast('Inquiry received (connect email/API backend for live delivery)');
    e.target.reset();
  });
};

window.DSViews.faq = function () {
  const items = [
    ['Which categories does Mahdi Flourish Collection carry?', 'We carry 9 curated departments: Hijab, Books, Cosmetics, Perfumes, Food Items, Dresses, Tabarrukat, Bags, and Banners.'],
    ['How do international shipping zones and duties work?', 'Select your country from the Region selector in the header. Zone shipping rates, transit times, and tax/duty notices are shown clearly before checkout.'],
    ['Why do some items show "Brand Photo Coming Soon"?', 'We never use fake or misleading stock imagery. Categories awaiting real product photography display clean branded MFC placeholders until official photos are uploaded.'],
    ['Which payment methods are active?', 'Cash on Delivery is active in Pakistan, alongside manual Bank Transfer. Card and wallet gateways remain hidden until merchant credentials are connected.']
  ];
  return `
    <div class="page-banner"><div class="container"><h1>Frequently Asked Questions</h1></div></div>
    <div class="container section"><div class="prose">${items.map(([q, a]) => `<details class="faq-item"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div>`;
};

window.DSViews.shipping = function () {
  const countries = Object.values(window.DSStore.getCountries());
  return `
    <div class="page-banner"><div class="container"><h1>Shipping &amp; Duties</h1><p>Clear destination zones shown before payment.</p></div></div>
    <div class="container section"><div class="table-scroll panel-box"><table class="data-table"><thead><tr><th>Destination</th><th>Est. Delivery</th><th>COD</th><th>Notice</th></tr></thead><tbody>
      ${countries.map((c) => `<tr><td><strong>${c.name}</strong></td><td>${c.etaDays}</td><td>${c.codEnabled ? 'Yes' : 'No'}</td><td>${c.dutyNotice}</td></tr>`).join('')}
    </tbody></table></div></div>`;
};

window.DSViews.returns = function () {
  return `
    <div class="page-banner"><div class="container"><h1>Returns &amp; Exchanges</h1></div></div>
    <div class="container section"><div class="prose">
      <div class="notice warn"><strong>Draft Policy — Review Required:</strong> Confirm exact return windows and hygiene rules before live launch.</div>
      <p>Unopened, sealed merchandise in original packaging may be requested for return or exchange within 7 days of delivery. For hygiene and safety, opened cosmetics, perfumes, and food items are non-returnable unless damaged in transit.</p>
    </div></div>`;
};

window.DSViews.privacy = function () {
  return `
    <div class="page-banner"><div class="container"><h1>Privacy Policy</h1></div></div>
    <div class="container section"><div class="prose">
      <div class="notice warn"><strong>Draft Legal Page — Review Required:</strong> Have legal counsel tailor this to your jurisdiction before live launch.</div>
      <p>Mahdi Flourish Collection uses essential browser storage in this preview for your cart, wishlist, language, and currency preferences.</p>
    </div></div>`;
};

window.DSViews.terms = function () {
  return `
    <div class="page-banner"><div class="container"><h1>Terms of Service</h1></div></div>
    <div class="container section"><div class="prose">
      <div class="notice warn"><strong>Draft Legal Page — Review Required:</strong> Confirm pricing, customs liability, and governing law before public launch.</div>
      <p>Prices and availability are displayed in your selected currency. International orders may be subject to destination customs clearance or taxes.</p>
    </div></div>`;
};

window.DSViews.notFound = function () {
  return `
    <div class="container section" style="text-align:center;max-width:560px;padding:96px 16px;">
      <span class="eyebrow">404</span>
      <h1 style="font-size:clamp(2.8rem,5vw,4.2rem);margin-bottom:10px;">Page Not Found</h1>
      <p style="color:var(--color-muted);margin-bottom:26px;">The page or product you requested could not be found.</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <a href="#/" class="btn btn-primary">Return Home</a>
        <a href="#/shop" class="btn btn-outline">Browse All Departments</a>
      </div>
    </div>`;
};

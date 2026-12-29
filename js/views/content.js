/* ==========================================================================
   Dar & Saffron — Content Pages: About, Contact, FAQ, Shipping, Returns,
   Privacy (Draft), Terms (Draft), and Beautiful 404
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.about = function () {
  const b = window.DSStore.getBrand();
  return `
    <div class="page-top-space">
      <div class="page-banner"><div class="container"><span class="eyebrow" style="color:var(--color-gold-light);">Our Story</span><h1>${window.DSUI.esc(b.name)}</h1><p>Uniting honest small-batch gourmet provisions and curated fine perfumery under one calm roof.</p></div></div>
      <div class="container section"><div class="prose">
        <h2>Two Worlds, One Standard</h2>
        <p>Food and fragrance share the same quiet purpose: hospitality, warmth, and memory. We designed this house so shoppers could discover thoughtfully sourced pantry staples alongside curated perfumes without clutter, exaggerated claims, or hidden shipping fees.</p>
        <h2>Commitment to Transparency</h2>
        <p>Every food listing includes clear ingredients, allergens, storage guidance, and nutrition details. Certification badges (such as Halal) are only displayed when official documentation is verified. Branded perfume listings display honest architectural placeholders until authorized brand photography is uploaded.</p>
        <p>Verified customer reviews will appear automatically once real post-purchase feedback is collected — we never display fabricated ratings, awards, or urgency timers.</p>
        <div><a href="#/shop" class="btn btn-primary">Explore Collection</a></div>
      </div></div>
    </div>`;
};

window.DSViews.contact = function () {
  const { esc } = window.DSUI;
  const b = window.DSStore.getBrand();
  return `
    <div class="page-top-space">
      <div class="page-banner"><div class="container"><span class="eyebrow" style="color:var(--color-gold-light);">Support</span><h1>Contact Us</h1><p>Reach our studio for product questions, bulk gifting, or international shipping help.</p></div></div>
      <div class="container section">
        <div class="checkout-layout">
          <form class="panel-box" id="contactUsForm" style="display:flex;flex-direction:column;gap:14px;">
            <h3 style="font-size:1.6rem;">Send a Message</h3>
            <div class="form-2">
              <div class="field"><label>Name *</label><input class="input" required /></div>
              <div class="field"><label>Email or WhatsApp *</label><input class="input" required /></div>
            </div>
            <div class="field"><label>Message *</label><textarea class="textarea" required placeholder="How can we help?"></textarea></div>
            <button type="submit" class="btn btn-primary">Send Inquiry</button>
          </form>
          <div class="panel-box" style="display:flex;flex-direction:column;gap:14px;">
            <h3 style="font-size:1.5rem;">Direct Details</h3>
            <div><strong>WhatsApp:</strong> ${esc(b.phoneDisplay)}</div>
            <div><strong>Email:</strong> ${esc(b.email)}</div>
            <div><strong>Location:</strong> ${esc(b.address)}</div>
            <div><strong>Hours:</strong> ${esc(b.hours)}</div>
            <a class="btn btn-whatsapp" href="https://wa.me/${esc(b.whatsappNumber)}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </div>`;
};
window.DSViewHooks.contact = function () {
  document.getElementById('contactUsForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    window.DSUI.toast('Message received (connect email/API backend for live delivery)');
    e.target.reset();
  });
};

window.DSViews.faq = function () {
  const items = [
    ['How do international shipping zones and customs work?', 'Select your destination from the Region selector in the header. Shipping rates, estimated transit times, and any applicable tax/duty notices are shown clearly before you complete payment.'],
    ['Why do some perfumes show labelled placeholders?', 'We never generate fake photos of real branded products. Until authorized brand photography is uploaded in Admin, those listings display clean labelled placeholders alongside full scent pyramid specs.'],
    ['Why can’t certain items ship to my country?', 'Alcohol-based perfumes and select agricultural food goods are subject to airline and import restrictions (for example FDA/customs rules). Restricted items are flagged clearly on product pages and blocked at checkout.'],
    ['Which payment methods are active?', 'Cash on Delivery is shown only in countries where we enable it (currently Pakistan), alongside manual Bank Transfer. Online card/wallet gateways remain hidden until merchant registration and server-side integration are complete.']
  ];
  return `
    <div class="page-top-space">
      <div class="page-banner"><div class="container"><h1>Frequently Asked Questions</h1></div></div>
      <div class="container section"><div class="prose">
        ${items.map(([q, a]) => `<details class="faq-item"><summary>${q}</summary><p>${a}</p></details>`).join('')}
      </div></div>
    </div>`;
};

window.DSViews.shipping = function () {
  const countries = Object.values(window.DSStore.getCountries());
  return `
    <div class="page-top-space">
      <div class="page-banner"><div class="container"><h1>Shipping &amp; Import Duties</h1><p>Transparent zone rates before checkout.</p></div></div>
      <div class="container section"><div class="table-scroll panel-box"><table class="data-table"><thead><tr><th>Destination</th><th>Est. Delivery</th><th>COD</th><th>Duty / Tax Note</th></tr></thead><tbody>
        ${countries.map((c) => `<tr><td><strong>${c.name}</strong></td><td>${c.etaDays}</td><td>${c.codEnabled ? 'Yes' : 'No'}</td><td>${c.dutyNotice}</td></tr>`).join('')}
      </tbody></table></div></div>
    </div>`;
};

window.DSViews.returns = function () {
  return `
    <div class="page-top-space">
      <div class="page-banner"><div class="container"><h1>Returns &amp; Exchanges</h1></div></div>
      <div class="container section"><div class="prose">
        <div class="notice warn"><strong>Draft Policy — For Merchant Review:</strong> Please review and customize return windows and hygiene rules before live launch.</div>
        <h2>Sealed &amp; Unused Returns</h2>
        <p>For food safety and fragrance hygiene, only unopened, factory-sealed items in original packaging are eligible for return within 7 days of delivery.</p>
        <h2>Damaged in Transit</h2>
        <p>If an item arrives damaged or leaking, contact us with unboxing photos within 48 hours of delivery for a replacement or refund assessment.</p>
      </div></div>
    </div>`;
};

window.DSViews.privacy = function () {
  return `
    <div class="page-top-space">
      <div class="page-banner"><div class="container"><h1>Privacy Policy</h1></div></div>
      <div class="container section"><div class="prose">
        <div class="notice warn"><strong>Draft Legal Page — Review Required:</strong> Have a qualified legal advisor adapt this document to your operating jurisdiction (e.g., Pakistan PECA / GDPR / UAE PDPL / UK GDPR).</div>
        <p>We collect only the information needed to process orders, respond to inquiries, save wishlist items, and honor your language and currency preferences. In this client-side preview, data stays in your browser's local storage and is never transmitted to third parties.</p>
      </div></div>
    </div>`;
};

window.DSViews.terms = function () {
  return `
    <div class="page-top-space">
      <div class="page-banner"><div class="container"><h1>Terms of Service</h1></div></div>
      <div class="container section"><div class="prose">
        <div class="notice warn"><strong>Draft Legal Page — Review Required:</strong> Confirm pricing, customs liability, restricted-item clauses, and governing law before public launch.</div>
        <p>Prices, product availability, and shipping rates are displayed in your selected currency. International shipments may be subject to destination customs clearance fees or import taxes assessed by local authorities.</p>
      </div></div>
    </div>`;
};

window.DSViews.notFound = function () {
  return `
    <div class="page-top-space">
      <div class="container section" style="text-align:center;max-width:580px;padding:96px 16px;">
        <span class="eyebrow">404</span>
        <h1 style="font-size:clamp(3rem,6vw,4.5rem);margin-bottom:10px;">Page Not Found</h1>
        <p style="color:var(--color-muted);margin-bottom:28px;">The page or product you requested may have moved or is no longer listed.</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <a href="#/" class="btn btn-primary">Return Home</a>
          <a href="#/shop" class="btn btn-outline">Browse Collection</a>
        </div>
      </div>
    </div>`;
};

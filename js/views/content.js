/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Content & Legal Pages + 404
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.about = function () {
  const { esc } = window.DSUI;
  const I = window.DSIcons;
  const b = window.DSStore.getBrand();
  const cats = window.DSConfig?.categories || [];
  const values = [
    { icon: 'crescent', title: 'Faith', text: 'Every collection honors Islamic heritage, modest living, and sincere everyday intention — curated with care for individuals and families.' },
    { icon: 'sparkles', title: 'Elegance', text: 'Timeless silhouettes, refined fragrance profiles, and thoughtful gift presentation designed to feel graceful without excess.' },
    { icon: 'shield', title: 'Quality', text: 'Every item is inspected before dispatch with transparent multi-currency pricing, honest descriptions, and dependable support.' }
  ];
  return `
    <div class="page-banner about-banner">
      <div class="container">
        <span class="eyebrow" style="color:var(--color-gold-light);">About Us</span>
        <h1>${esc(b.name)}</h1>
        <p>${esc(b.tagline)} — A curated destination for modest essentials, literature, fine fragrances, gourmet provisions, and keepsakes.</p>
        <div class="about-hero-ctas">
          <a href="#/" class="btn btn-outline-light">${I.get('home', 15)} Back to Home</a>
          <a href="#/shop" class="btn btn-gold">Explore Collections ${I.get('arrow-right', 15)}</a>
        </div>
      </div>
    </div>

    <div class="container section about-page">
      <div class="about-card about-intro reveal">
        <span class="eyebrow">Who We Are</span>
        <h2>About ${esc(b.name)}</h2>
        <p><strong>${esc(b.name)} (${esc(b.shortName)})</strong> was created to bring nine thoughtfully selected departments together under one trustworthy, easy-to-navigate storefront. Whether you are shopping for everyday modesty, enriching Islamic literature, thoughtful gifts, or pantry staples, our focus is sincerity, clarity, and warm personal service.</p>
        <p class="about-note"><em>Owner placeholder:</em> Customize this introduction with your founding story, family heritage, sourcing details, and studio milestones anytime in <code>js/views/content.js</code>.</p>
      </div>

      <div class="about-section-block">
        <div class="section-head center reveal">
          <span class="eyebrow">Our Mission &amp; Values</span>
          <h2 class="section-title">${esc(b.tagline)}</h2>
          <p class="section-desc">Three guiding principles shape every product we select, photograph, package, and deliver.</p>
        </div>
        <div class="about-values-grid">
          ${values.map((v) => `
            <div class="about-value-card reveal">
              <span class="about-value-icon">${I.get(v.icon, 22)}</span>
              <h3>${esc(v.title)}</h3>
              <p>${esc(v.text)}</p>
            </div>`).join('')}
        </div>
      </div>

      <div class="about-card reveal">
        <div class="about-card-head">
          <span class="eyebrow">Nine Curated Departments</span>
          <h2>Curated Categories Promise</h2>
          <p>Every department is organized for effortless browsing on mobile and desktop — explore our full range below.</p>
        </div>
        <div class="about-cats-grid">
          ${cats.map((c) => `
            <a href="#/shop/${esc(c.id)}" class="about-cat-chip">
              <span class="about-cat-icon">${I.get(c.icon || 'sparkles', 16)}</span>
              <span>${esc(c.name)}</span>
              ${I.get('arrow-right', 13)}
            </a>`).join('')}
        </div>
      </div>

      <div class="about-card about-contact-card reveal">
        <div>
          <span class="eyebrow">Get in Touch</span>
          <h2>We’re Here to Help</h2>
          <p>Reach out for sizing guidance, bulk gifting, custom banners, or nationwide and international shipping assistance.</p>
          <div class="about-contact-meta">
            <span><strong>WhatsApp:</strong> ${esc(b.phoneDisplay)}</span>
            <span><strong>Email:</strong> ${esc(b.email)}</span>
            <span><strong>Hours:</strong> ${esc(b.hours)}</span>
          </div>
        </div>
        <div class="about-contact-actions">
          <a class="btn btn-whatsapp" href="https://wa.me/${esc(b.whatsappNumber)}" target="_blank" rel="noopener noreferrer">${I.get('message', 16)} Chat on WhatsApp</a>
          <a class="btn btn-primary" href="#/contact">Contact Form ${I.get('arrow-right', 15)}</a>
          <a class="btn btn-outline" href="#/">Back to Home</a>
        </div>
      </div>
    </div>`;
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

/* ==========================================================================
   Dar & Saffron — Special Interactive Experiences:
   1. 5-Question Scent Finder Quiz
   2. Custom Gift Box Builder (Combine Food + Perfume + Wrap + Message Card)
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

/* 1. Scent Finder Quiz */
window.DSViews.scentFinder = function () {
  return `
    <div class="page-top-space">
      <div class="page-banner plum">
        <div class="container">
          <span class="eyebrow" style="color:var(--color-gold-light);">Interactive Consultation</span>
          <h1>The Scent Finder</h1>
          <p>Answer five brief questions about your mood, climate, and preferred accords to receive curated matches from our perfume catalog.</p>
        </div>
      </div>
      <div class="container section">
        <div class="quiz-card" id="quizContainer"></div>
      </div>
    </div>`;
};

window.DSViewHooks.scentFinder = function () {
  const { esc, renderProductCard } = window.DSUI;
  const container = document.getElementById('quizContainer');
  const questions = [
    { key: 'mood', q: '1. Which atmosphere feels most like you?', opts: [['warm', 'Amber & Fireside', 'Rich, comforting, resinous'], ['fresh', 'Sunlit Orchard', 'Bright, airy, citrus & green'], ['floral', 'Midnight Garden', 'Velvety petals & soft spice'], ['woody', 'Quiet Study', 'Dry cedar, vetiver & earth']] },
    { key: 'time', q: '2. When will you reach for this bottle most?', opts: [['daytime', 'Daytime & Office', 'Clean, composed, effortless'], ['evening', 'Evenings & Occasions', 'Memorable, layered presence']] },
    { key: 'climate', q: '3. What climate do you wear it in?', opts: [['warm', 'Warm & Sunny', 'Lighter lift & crisp openings'], ['mild', 'Mild / Transitional', 'Balanced woods & florals'], ['cool', 'Cool / Winter Air', 'Deeper resins, vanilla & oud']] },
    { key: 'intensity', q: '4. How close should your scent trail sit?', opts: [['clean', 'Intimate & Soft', 'Subtle skin-scent aura'], ['moderate', 'Balanced Trail', 'Noticed up close'], ['rich', 'Statement Presence', 'Long-lasting, unmistakable']] },
    { key: 'family', q: '5. Which heart note draws you in?', opts: [['oud', 'Smoked Oud & Saffron', 'Heritage depth'], ['citrus', 'Neroli & White Musk', 'Soap-clean radiance'], ['romantic', 'Damask Rose & Patchouli', 'Velvet contrast'], ['sweet', 'Vanilla & Honeyed Tonka', 'Warm gourmand']] }
  ];

  let step = 0;
  const answers = {};

  function draw() {
    if (step >= questions.length) {
      const picks = Object.values(answers);
      const scored = window.DSStore.getProducts()
        .filter((p) => p.world === 'perfume')
        .map((p) => {
          const tags = p.perfumeMeta?.quizTags || [];
          const score = picks.reduce((s, a) => s + (tags.includes(a) ? 1 : 0), 0);
          return { p, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

      container.innerHTML = `
        <span class="eyebrow">Your Consultation Results</span>
        <h2 style="font-size:2.25rem;margin-bottom:8px;">Curated Matches for Your Profile</h2>
        <p style="color:var(--color-muted);margin-bottom:28px;">Matched from your preferences across our current fragrance catalog. Consider starting with a 2ml sample vial where available.</p>
        <div class="product-grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));">
          ${scored.map((x) => renderProductCard(x.p)).join('')}
        </div>
        <div style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline" id="quizRestart">Retake Consultation</button>
          <a href="#/shop/perfumes" class="btn btn-plum">Browse All Perfumes</a>
        </div>`;
      document.getElementById('quizRestart')?.addEventListener('click', () => { step = 0; draw(); });
      return;
    }

    const q = questions[step];
    const pct = Math.round(((step + 1) / questions.length) * 100);
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:0.74rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--color-muted);">
        <span>Question ${step + 1} of ${questions.length}</span>
        <span>${pct}%</span>
      </div>
      <div style="height:3px;background:var(--color-line);margin-bottom:28px;"><div style="height:100%;width:${pct}%;background:var(--color-plum);transition:width 300ms ease;"></div></div>
      <h2 style="font-size:clamp(1.6rem,2.8vw,2.25rem);">${esc(q.q)}</h2>
      <div class="quiz-options">
        ${q.opts.map(([val, title, sub]) => `
          <button type="button" class="quiz-opt${answers[q.key] === val ? ' selected' : ''}" data-qval="${val}">
            <strong>${esc(title)}</strong>
            <span>${esc(sub)}</span>
          </button>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;">
        <button type="button" class="btn btn-outline btn-sm" id="quizBack" ${step === 0 ? 'disabled' : ''}>Back</button>
        <a href="#/shop/perfumes" class="btn-link">Skip to Perfumes</a>
      </div>`;

    container.querySelectorAll('[data-qval]').forEach((b) => b.addEventListener('click', () => {
      answers[q.key] = b.dataset.qval;
      step++;
      draw();
    }));
    document.getElementById('quizBack')?.addEventListener('click', () => { step = Math.max(0, step - 1); draw(); });
  }
  draw();
};

/* 2. Gift Box Builder (Food + Perfume + Wrapping + Message Card) */
window.DSViews.giftBuilder = function () {
  const { esc } = window.DSUI;
  const Cur = window.DSI18n;
  const food = window.DSStore.getProducts().filter((p) => p.world === 'food' && p.stock > 0);
  const perfumes = window.DSStore.getProducts().filter((p) => p.world === 'perfume' && p.stock > 0);

  return `
    <div class="page-top-space">
      <div class="page-banner">
        <div class="container">
          <span class="eyebrow" style="color:var(--color-gold-light);">Bespoke Gifting</span>
          <h1>Build Your Gift Box</h1>
          <p>Combine one gourmet pantry provision and one perfume (or 2ml discovery vial), select matte wrapping, and add a personal card.</p>
        </div>
      </div>

      <div class="container section">
        <div class="builder-layout">
          <div style="display:flex;flex-direction:column;gap:28px;">
            <div class="panel-box">
              <span class="eyebrow">Step 1 · From The Pantry</span>
              <h3 style="font-size:1.5rem;margin-bottom:14px;">Choose a Food or Beverage Item</h3>
              <div class="check-list" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;">
                ${food.map((p, i) => `
                  <label class="quiz-opt" style="padding:14px;">
                    <input type="radio" name="gbFood" value="${p.id}" ${i === 0 ? 'checked' : ''} style="margin-inline-end:6px;" />
                    <strong style="font-size:1.05rem;">${esc(p.name)}</strong>
                    <span class="tabular">${esc(Cur.formatVariantPrice(p.variants[0]))} · ${esc(p.variants[0].label)}</span>
                  </label>`).join('')}
              </div>
            </div>

            <div class="panel-box">
              <span class="eyebrow">Step 2 · From The Apothecary</span>
              <h3 style="font-size:1.5rem;margin-bottom:14px;">Choose a Perfume or Sample Vial</h3>
              <div class="check-list" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;">
                <label class="quiz-opt" style="padding:14px;">
                  <input type="radio" name="gbPerfume" value="none" style="margin-inline-end:6px;" />
                  <strong style="font-size:1.05rem;">Pantry Only</strong>
                  <span>No fragrance included</span>
                </label>
                ${perfumes.map((p, i) => `
                  <label class="quiz-opt" style="padding:14px;">
                    <input type="radio" name="gbPerfume" value="${p.id}" ${i === 0 ? 'checked' : ''} style="margin-inline-end:6px;" />
                    <strong style="font-size:1.05rem;">${esc(p.name)}</strong>
                    <span class="tabular">${esc(Cur.formatVariantPrice(p.variants[0]))} · ${esc(p.variants[0].label)}</span>
                  </label>`).join('')}
              </div>
            </div>

            <div class="panel-box">
              <span class="eyebrow">Step 3 · Presentation</span>
              <h3 style="font-size:1.5rem;margin-bottom:14px;">Wrapping &amp; Printed Message Card</h3>
              <div class="form-2">
                <div class="field">
                  <label for="gbWrap">Box Finish</label>
                  <select id="gbWrap" class="select">
                    <option value="Matte Charcoal & Gold Ribbon">Matte Charcoal &amp; Gold Ribbon (+ ${esc(Cur.formatPKR(450))})</option>
                    <option value="Warm Ivory Linen Box">Warm Ivory Linen Box (+ ${esc(Cur.formatPKR(450))})</option>
                    <option value="Deep Olive Ribbon Wrap">Deep Olive Ribbon Wrap (+ ${esc(Cur.formatPKR(350))})</option>
                  </select>
                </div>
                <div class="field">
                  <label for="gbTo">Recipient Name</label>
                  <input id="gbTo" class="input" placeholder="Optional" />
                </div>
              </div>
              <div class="field" style="margin-top:14px;">
                <label for="gbMsg">Card Message (Max 220 characters)</label>
                <textarea id="gbMsg" class="textarea" maxlength="220" placeholder="Write a warm note to be printed on our deckle-edge cream card..."></textarea>
              </div>
            </div>
          </div>

          <aside class="builder-summary" id="gbSummary"></aside>
        </div>
      </div>
    </div>`;
};

window.DSViewHooks.giftBuilder = function () {
  const { esc, toast } = window.DSUI;
  const Cur = window.DSI18n;
  const Store = window.DSStore;
  const sumEl = document.getElementById('gbSummary');

  function compute() {
    const fId = document.querySelector('input[name="gbFood"]:checked')?.value;
    const pId = document.querySelector('input[name="gbPerfume"]:checked')?.value;
    const wrap = document.getElementById('gbWrap').value;
    const msg = document.getElementById('gbMsg').value.trim();
    const to = document.getElementById('gbTo').value.trim();

    const fProd = Store.getProductById(fId);
    const pProd = pId !== 'none' ? Store.getProductById(pId) : null;
    const wrapFee = wrap.includes('Olive') ? 350 : 450;
    const fPKR = fProd ? fProd.variants[0].prices.PKR : 0;
    const pPKR = pProd ? pProd.variants[0].prices.PKR : 0;
    const totalPKR = fPKR + pPKR + wrapFee;

    sumEl.innerHTML = `
      <span class="eyebrow" style="color:var(--color-gold-light);">Box Summary</span>
      <h3>Custom Keepsake Box</h3>
      <div class="sum-line"><span>${esc(fProd?.name || '—')}</span><span class="tabular">${esc(Cur.formatPKR(fPKR))}</span></div>
      ${pProd ? `<div class="sum-line"><span>${esc(pProd.name)}</span><span class="tabular">${esc(Cur.formatPKR(pPKR))}</span></div>` : ''}
      <div class="sum-line"><span>${esc(wrap)}</span><span class="tabular">${esc(Cur.formatPKR(wrapFee))}</span></div>
      <div class="sum-line total"><span>Box Total</span><span class="tabular">${esc(Cur.formatPKR(totalPKR))}</span></div>
      <button type="button" class="btn btn-gold btn-block" style="margin-top:18px;" id="gbAddBtn">Add Gift Box to Bag</button>
      <p style="font-size:0.74rem;color:rgba(250,247,242,.62);margin-top:12px;">Message card printed free on cream cotton stock.</p>`;

    document.getElementById('gbAddBtn')?.addEventListener('click', () => {
      Store.addCustomGiftBox({
        name: to ? `Gift Box for ${to}` : 'Custom Keepsake Gift Box',
        summary: [fProd?.name, pProd?.name].filter(Boolean).join(' + '),
        wrap,
        message: msg,
        pricePKR: totalPKR
      });
      toast('Custom gift box added to bag');
      window.DSApp.openCart();
    });
  }

  document.querySelectorAll('input[name="gbFood"], input[name="gbPerfume"], #gbWrap, #gbMsg, #gbTo').forEach((el) => {
    el.addEventListener('change', compute);
    el.addEventListener('input', compute);
  });
  compute();
};

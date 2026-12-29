/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Scent Finder & Custom Gift Box Builder
   Updated to match `category === 'perfumes'` / `category === 'food-items'`
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.DSViews.scentFinder = function () {
  return `
    <div class="page-banner"><div class="container"><span class="eyebrow" style="color:var(--color-gold-light);">Interactive Consultation</span><h1>The Scent Finder</h1><p>Answer five brief questions to discover curated matches from our MFC Perfumes collection.</p></div></div>
    <div class="container section"><div class="quiz-card" id="quizContainer"></div></div>`;
};

window.DSViewHooks.scentFinder = function () {
  const { esc, renderProductCard } = window.DSUI;
  const container = document.getElementById('quizContainer');
  if (!container) return;
  const questions = [
    { key: 'mood', q: '1. Which atmosphere feels most like you?', opts: [['warm', 'Amber & Fireside', 'Rich, comforting, resinous'], ['fresh', 'Sunlit Orchard', 'Bright, airy, citrus'], ['floral', 'Midnight Garden', 'Velvety petals & spice'], ['woody', 'Quiet Study', 'Dry cedar & earth']] },
    { key: 'time', q: '2. When will you wear it most?', opts: [['daytime', 'Daytime & Office', 'Clean, composed'], ['evening', 'Evenings & Gatherings', 'Memorable presence']] },
    { key: 'climate', q: '3. What climate fits best?', opts: [['warm', 'Warm & Sunny', 'Crisp openings'], ['mild', 'Mild / All-Season', 'Balanced woods'], ['cool', 'Cool / Winter', 'Deeper resins & oud']] },
    { key: 'intensity', q: '4. Preferred scent trail?', opts: [['clean', 'Intimate & Soft', 'Close aura'], ['moderate', 'Balanced', 'Noticed up close'], ['rich', 'Statement', 'Long-lasting trail']] },
    { key: 'family', q: '5. Which heart note draws you in?', opts: [['oud', 'Smoked Oud & Saffron', 'Heritage depth'], ['citrus', 'Neroli & White Musk', 'Clean radiance'], ['romantic', 'Damask Rose', 'Velvet floral']] }
  ];
  let step = 0;
  const answers = {};

  function draw() {
    if (step >= questions.length) {
      const picks = Object.values(answers);
      const scored = window.DSStore.getProducts()
        .filter((p) => p.category === 'perfumes')
        .map((p) => ({ p, score: picks.reduce((s, a) => s + ((p.perfumeMeta?.quizTags || []).includes(a) ? 1 : 0), 0) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);
      container.innerHTML = `
        <span class="eyebrow">Consultation Results</span>
        <h2 style="font-size:2rem;margin-bottom:8px;">Recommended Perfumes</h2>
        <div class="product-grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));margin-top:20px;">${scored.map((x) => renderProductCard(x.p)).join('')}</div>
        <div style="margin-top:24px;display:flex;gap:12px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline" id="quizRestart">Retake Quiz</button>
          <a href="#/shop/perfumes" class="btn btn-primary">Browse All Perfumes</a>
        </div>`;
      document.getElementById('quizRestart')?.addEventListener('click', () => { step = 0; draw(); });
      return;
    }
    const q = questions[step];
    const pct = Math.round(((step + 1) / questions.length) * 100);
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:0.74rem;letter-spacing:0.08em;text-transform:uppercase;color:var(--color-muted);margin-bottom:8px;"><span>Question ${step + 1} of ${questions.length}</span><span>${pct}%</span></div>
      <div style="height:4px;background:var(--color-line);border-radius:4px;margin-bottom:24px;"><div style="height:100%;width:${pct}%;background:var(--color-emerald);border-radius:4px;"></div></div>
      <h2 style="font-size:clamp(1.5rem,2.6vw,2.1rem);">${esc(q.q)}</h2>
      <div class="quiz-options">${q.opts.map(([val, title, sub]) => `<button type="button" class="quiz-opt${answers[q.key] === val ? ' selected' : ''}" data-qval="${val}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></button>`).join('')}</div>
      <button type="button" class="btn btn-outline btn-sm" id="quizBack" ${step === 0 ? 'disabled' : ''}>Back</button>`;
    container.querySelectorAll('[data-qval]').forEach((b) => b.addEventListener('click', () => { answers[q.key] = b.dataset.qval; step++; draw(); }));
    document.getElementById('quizBack')?.addEventListener('click', () => { step = Math.max(0, step - 1); draw(); });
  }
  draw();
};

window.DSViews.giftBuilder = function () {
  const { esc } = window.DSUI;
  const Cur = window.DSI18n;
  const food = window.DSStore.getProducts().filter((p) => p.category === 'food-items' && (p.stock || 0) > 0);
  const perfumes = window.DSStore.getProducts().filter((p) => p.category === 'perfumes' && (p.stock || 0) > 0);
  return `
    <div class="page-banner"><div class="container"><span class="eyebrow" style="color:var(--color-gold-light);">Bespoke Gifting</span><h1>Build Your MFC Gift Box</h1><p>Combine a Food Item and a Perfume, choose ribbon presentation, and include a personal card.</p></div></div>
    <div class="container section">
      <div class="builder-layout">
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="panel-box"><span class="eyebrow">Step 1 · Food Item</span><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;">
            ${food.map((p, i) => `<label class="quiz-opt" style="padding:12px;"><input type="radio" name="gbFood" value="${p.id}" ${i === 0 ? 'checked' : ''} /> <strong style="font-size:1.05rem;">${esc(p.name)}</strong><span class="tabular">${esc(Cur.formatVariantPrice(p.variants[0]))}</span></label>`).join('')}
          </div></div>
          <div class="panel-box"><span class="eyebrow">Step 2 · Perfume</span><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;">
            <label class="quiz-opt" style="padding:12px;"><input type="radio" name="gbPerfume" value="none" /> <strong style="font-size:1.05rem;">Food Only</strong><span>No perfume added</span></label>
            ${perfumes.map((p, i) => `<label class="quiz-opt" style="padding:12px;"><input type="radio" name="gbPerfume" value="${p.id}" ${i === 0 ? 'checked' : ''} /> <strong style="font-size:1.05rem;">${esc(p.name)}</strong><span class="tabular">${esc(Cur.formatVariantPrice(p.variants[0]))}</span></label>`).join('')}
          </div></div>
          <div class="panel-box"><span class="eyebrow">Step 3 · Wrap &amp; Note</span>
            <div class="form-2">
              <div class="field"><label for="gbWrap">Box Finish</label><select id="gbWrap" class="select"><option value="Emerald & Gold Keepsake Box">Emerald &amp; Gold Keepsake Box (+ ${esc(Cur.formatPKR(450))})</option><option value="Warm Ivory Linen Box">Warm Ivory Linen Box (+ ${esc(Cur.formatPKR(450))})</option></select></div>
              <div class="field"><label for="gbTo">Recipient Name</label><input id="gbTo" class="input" placeholder="Optional" /></div>
            </div>
            <div class="field" style="margin-top:12px;"><label for="gbMsg">Card Message</label><textarea id="gbMsg" class="textarea" maxlength="220" placeholder="Add a personal greeting..."></textarea></div>
          </div>
        </div>
        <aside class="builder-summary" id="gbSummary"></aside>
      </div>
    </div>`;
};

window.DSViewHooks.giftBuilder = function () {
  const { esc, toast } = window.DSUI;
  const Cur = window.DSI18n;
  const Store = window.DSStore;
  const sumEl = document.getElementById('gbSummary');
  if (!sumEl) return;
  function compute() {
    const fProd = Store.getProductById(document.querySelector('input[name="gbFood"]:checked')?.value);
    const pVal = document.querySelector('input[name="gbPerfume"]:checked')?.value;
    const pProd = pVal && pVal !== 'none' ? Store.getProductById(pVal) : null;
    const wrap = document.getElementById('gbWrap')?.value || 'Emerald & Gold Keepsake Box';
    const msg = (document.getElementById('gbMsg')?.value || '').trim();
    const to = (document.getElementById('gbTo')?.value || '').trim();
    const fPKR = fProd?.variants?.[0]?.prices?.PKR || 0;
    const pPKR = pProd?.variants?.[0]?.prices?.PKR || 0;
    const wrapFee = 450;
    const totalPKR = fPKR + pPKR + wrapFee;
    sumEl.innerHTML = `
      <span class="eyebrow" style="color:var(--color-gold-light);">Box Summary</span>
      <h3>MFC Custom Gift Box</h3>
      <div class="sum-line"><span>${esc(fProd?.name || '—')}</span><span class="tabular">${esc(Cur.formatPKR(fPKR))}</span></div>
      ${pProd ? `<div class="sum-line"><span>${esc(pProd.name)}</span><span class="tabular">${esc(Cur.formatPKR(pPKR))}</span></div>` : ''}
      <div class="sum-line"><span>${esc(wrap)}</span><span class="tabular">${esc(Cur.formatPKR(wrapFee))}</span></div>
      <div class="sum-line total"><span>Total</span><span class="tabular">${esc(Cur.formatPKR(totalPKR))}</span></div>
      <button type="button" class="btn btn-gold btn-block" style="margin-top:16px;" id="gbAddBtn">Add Gift Box to Bag</button>`;
    document.getElementById('gbAddBtn')?.addEventListener('click', () => {
      Store.addCustomGiftBox({ name: to ? `MFC Gift Box for ${to}` : 'MFC Custom Gift Box', summary: [fProd?.name, pProd?.name].filter(Boolean).join(' + '), wrap, message: msg, pricePKR: totalPKR });
      toast('Gift box added to bag');
      window.DSApp.openCart();
    });
  }
  document.querySelectorAll('input[name="gbFood"], input[name="gbPerfume"], #gbWrap, #gbMsg, #gbTo').forEach((el) => { el.addEventListener('change', compute); el.addEventListener('input', compute); });
  compute();
};

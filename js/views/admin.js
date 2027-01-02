/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Luxury Visual Admin Portal (Phase 2)
   Protected strictly by profile.role === 'admin'
   - Left Fixed Sidebar (collapsible drawer on mobile)
   - Live Storefront (Default): FULL real MFC website + Drag-and-Drop Category
     Reordering (3x3 tiles + compact Order Bar + mobile Up/Down) + inline Edit/Delete
   - Products Tab: Searchable/filterable inventory + Starter Import Utility
   - Orders Tab: Paginated (limit 20) RETAIL/RESELLER orders + status + WhatsApp
   - Reseller Approvals Tab: Live pending count badge + Approve/Reject/Revoke
   - Multi-Image Cloudinary Product Editor Modal (zero Base64)
   ========================================================================== */

window.DSViews = window.DSViews || {};
window.DSViewHooks = window.DSViewHooks || {};

window.MFCAdmin = (function () {
  const esc = (s) => window.DSUI.esc(s);
  const I = () => window.DSIcons;
  const B = () => window.MFCBackend;
  const Toast = (m) => window.DSUI.toast(m);

  let editorGallery = [];
  let editorProduct = null;
  let pendingDeleteId = null;

  function ensureModalRoot() {
    let m = document.getElementById('mfcAdminModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'mfcAdminModal';
      m.className = 'mfc-admin-modal';
      m.hidden = true;
      m.setAttribute('role', 'dialog');
      m.setAttribute('aria-modal', 'true');
      m.innerHTML = `<div class="mfc-admin-modal-backdrop" data-adm-close></div><div class="mfc-admin-modal-box" id="mfcAdminModalBox"></div>`;
      document.body.appendChild(m);
      m.addEventListener('click', (e) => {
        if (e.target.closest('[data-adm-close]')) closeModal();
      });
    }
    return m;
  }

  function closeModal() {
    const m = document.getElementById('mfcAdminModal');
    if (m) { m.hidden = true; m.classList.remove('open'); }
    document.body.classList.remove('no-scroll');
  }

  let editorDisplayIdx = 0;

  function renderGalleryThumbs() {
    const grid = document.getElementById('admGalleryGrid');
    const addMore = document.getElementById('admAddMoreWrap');
    if (!grid) return;
    if (addMore) addMore.hidden = !editorGallery.length;
    if (!editorGallery.length) {
      grid.innerHTML = `<div class="mfc-adm-gallery-empty">No photos added yet. Upload as many photos as you want above (Cloudinary · fast WebP).</div>`;
      return;
    }
    if (editorDisplayIdx < 0 || editorDisplayIdx >= editorGallery.length) editorDisplayIdx = 0;
    grid.innerHTML = editorGallery.map((url, idx) => {
      const isDisplay = idx === editorDisplayIdx;
      return `
      <div class="mfc-adm-thumb${isDisplay ? ' is-cover' : ''}" data-g-idx="${idx}">
        <img src="${esc(B().optimizeCloudinaryUrl(url, 320))}" alt="" loading="lazy" decoding="async" />
        ${isDisplay
          ? `<span class="mfc-adm-cover-pill">★ Display Photo</span>`
          : `<button type="button" class="mfc-adm-thumb-cover" data-g-cover="${idx}">Set as Display</button>`}
        <button type="button" class="mfc-adm-thumb-rm" data-g-rm="${idx}" aria-label="Remove photo">×</button>
      </div>`;
    }).join('');

    grid.querySelectorAll('[data-g-cover]').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.gCover);
      if (i >= 0 && i < editorGallery.length) {
        editorDisplayIdx = i;
        renderGalleryThumbs();
      }
    }));
    grid.querySelectorAll('[data-g-rm]').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.gRm);
      editorGallery.splice(i, 1);
      if (editorDisplayIdx === i) editorDisplayIdx = 0;
      else if (editorDisplayIdx > i) editorDisplayIdx--;
      renderGalleryThumbs();
    }));
  }

  function updatePricePreview() {
    const pv = document.getElementById('admPricePreview');
    if (!pv) return;
    const retail = Number(document.getElementById('admRetail')?.value || 0);
    const compare = Number(document.getElementById('admCompare')?.value || 0);
    const reseller = Number(document.getElementById('admReseller')?.value || 0);
    const parts = [];
    if (retail > 0 && compare > retail) {
      const pct = Math.round(((compare - retail) / compare) * 100);
      const custSave = Math.round(compare - retail);
      parts.push(`<span class="mfc-pv-disc">Discount: -${pct}%</span>`);
      parts.push(`<span class="mfc-pv-save">Customer Saves: Rs. ${custSave.toLocaleString('en-US')}</span>`);
    }
    if (reseller > 0) {
      const baseRef = compare > retail ? compare : retail;
      if (baseRef > reseller) {
        const resSave = Math.round(baseRef - reseller);
        parts.push(`<span class="mfc-pv-res">Reseller Saves: Rs. ${resSave.toLocaleString('en-US')}</span>`);
      } else {
        parts.push(`<span class="mfc-pv-res">Reseller Price: Rs. ${reseller.toLocaleString('en-US')}</span>`);
      }
    }
    pv.innerHTML = parts.length
      ? parts.join(' <span class="mfc-pv-dot">·</span> ')
      : `<span class="mfc-pv-muted">Enter Original Selling Price (and optional Cut / Reseller prices) to preview savings live.</span>`;
  }

  async function openProductEditor(productId = null) {
    if (!B()?.isAdmin()) { Toast('Admin login required'); return; }
    const existing = productId ? window.DSStore.getProductById(productId) : null;
    editorProduct = existing;
    const isRemote = Boolean(existing?.isRemote);
    const cats = window.DSConfig?.categories || [];

    editorGallery = [];
    editorDisplayIdx = 0;
    if (existing) {
      if (Array.isArray(existing.gallery_images) && existing.gallery_images.length) {
        editorGallery = existing.gallery_images.filter((u) => typeof u === 'string' && !u.startsWith('data:'));
      } else if (existing.image && !String(existing.image).startsWith('data:')) {
        editorGallery = [existing.image];
      }
      const coverUrl = existing.image_url || existing.image || '';
      const foundIdx = coverUrl ? editorGallery.findIndex((u) => u === coverUrl) : 0;
      editorDisplayIdx = foundIdx >= 0 ? foundIdx : 0;
    }

    const v0 = existing?.variants?.[0];
    const existingDesc = String(existing?.description || '').trim();
    const modal = ensureModalRoot();
    const box = document.getElementById('mfcAdminModalBox');
    box.innerHTML = `
      <div class="mfc-adm-modal-head">
        <div>
          <span class="eyebrow" style="margin:0;">${existing ? 'Edit Product' : 'Upload Product'}</span>
          <h2>${existing ? esc(existing.name) : 'Upload New Product'}</h2>
        </div>
        <button type="button" class="icon-action" data-adm-close aria-label="Close editor">${I().get('x', 20)}</button>
      </div>
      <form id="admProductForm" class="mfc-adm-form" novalidate>
        <!-- 1. Category Selector (Required) -->
        <div class="field">
          <label for="admCat">1. Category *</label>
          <select id="admCat" class="select" required>
            ${cats.map((c) => `<option value="${esc(c.id)}" ${existing?.category === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          </select>
        </div>

        <!-- 2. Product Photos — Unlimited Upload + Choose Display Photo -->
        <div class="field">
          <label>2. Product Photos (Unlimited · Click ★ to Choose Display Photo)</label>
          <div class="mfc-adm-dropzone" id="admDropzone">
            <input type="file" id="admFileInput" accept="image/*" multiple hidden />
            <div>${I().get('upload', 22)}</div>
            <p><strong>Click to upload photos</strong> or drag &amp; drop (unlimited)</p>
            <small>Direct Cloudinary upload (${esc(B().CLOUDINARY_CLOUD_NAME)}). Default Display Photo is the 1st uploaded image.</small>
            <button type="button" class="btn btn-outline btn-sm" id="admPickFilesBtn" style="margin-top:8px;">+ Upload Photos</button>
          </div>
          <div id="admUploadStatus" class="mfc-adm-upload-status"></div>
          <div class="mfc-adm-gallery-grid" id="admGalleryGrid"></div>
          <div id="admAddMoreWrap" class="mfc-adm-addmore-wrap" hidden>
            <button type="button" class="btn btn-outline btn-sm" id="admAddMoreBtn">+ Add More Photos</button>
          </div>
        </div>

        <!-- 3. Product Title (Required) -->
        <div class="field">
          <label for="admTitle">3. Product Title *</label>
          <input id="admTitle" class="input mfc-adm-title-input" type="text" required value="${esc(existing?.name || '')}" placeholder="e.g. Emerald Georgette Hijab" />
        </div>

        <!-- 4. Description (Optional) -->
        <div class="field">
          <label for="admDesc">4. Description (Optional)</label>
          <textarea id="admDesc" class="textarea" rows="3" placeholder="Leave blank if not needed — hidden cleanly on product page when empty.">${esc(existingDesc)}</textarea>
        </div>

        <!-- 5. 3 Clear Pricing Fields + Live Preview -->
        <div class="field">
          <label>5. Pricing (PKR)</label>
          <div class="mfc-adm-price-row-3">
            <div class="field">
              <label for="admRetail">Original / Selling Price (PKR) *</label>
              <input id="admRetail" class="input tabular" type="number" min="0" step="1" required placeholder="e.g. 1650" value="${v0 ? Number(v0.prices?.PKR || 0) : ''}" />
            </div>
            <div class="field">
              <label for="admCompare">Cut / Compare Price (PKR)</label>
              <input id="admCompare" class="input tabular" type="number" min="0" step="1" placeholder="Optional e.g. 2000" value="${v0?.comparePKR ? Number(v0.comparePKR) : ''}" />
            </div>
            <div class="field">
              <label for="admReseller">Reseller Price (PKR)</label>
              <input id="admReseller" class="input tabular" type="number" min="0" step="1" placeholder="Optional e.g. 1250" />
            </div>
          </div>
          <div class="mfc-adm-price-preview" id="admPricePreview" aria-live="polite"></div>
        </div>

        <!-- Optional Inventory Meta -->
        <div class="mfc-adm-meta-row">
          <div class="field">
            <label for="admBrand">Brand</label>
            <input id="admBrand" class="input" type="text" value="${esc(existing?.brand || 'Mahdi Flourish')}" />
          </div>
          <div class="field">
            <label for="admStock">Stock *</label>
            <input id="admStock" class="input tabular" type="number" min="0" step="1" required value="${existing ? Number(existing.stock ?? v0?.stock ?? 10) : 10}" />
          </div>
          <div class="field">
            <label for="admResellerMinQty">Reseller Min Qty</label>
            <input id="admResellerMinQty" class="input tabular" type="number" min="1" step="1" value="1" />
          </div>
        </div>

        <div class="mfc-adm-checks">
          <label class="check-row"><input type="checkbox" id="admActive" ${existing?.isActive === false ? '' : 'checked'} /> <span>Active (visible to customers)</span></label>
          <label class="check-row"><input type="checkbox" id="admFeatured" ${existing?.isFeatured ? 'checked' : ''} /> <span>Featured in Search Popular Picks</span></label>
        </div>

        <div id="admFormErr" class="mfc-auth-feedback is-error" hidden></div>
        <div id="admSuccessState" class="mfc-adm-success-banner" hidden role="status" aria-live="polite">
          <span class="mfc-adm-success-tick" aria-hidden="true">${I().get('check', 18)}</span>
          <strong id="admSuccessText">Product Uploaded Successfully!</strong>
        </div>

        <!-- 6. Bottom Checkmark Submit Button -->
        <div class="mfc-adm-modal-foot">
          <button type="button" class="btn btn-outline" data-adm-close>Cancel</button>
          <button type="submit" class="btn mfc-adm-submit-btn" id="admSaveBtn">
            <span class="mfc-adm-btn-icon" aria-hidden="true">${I().get('check', 17)}</span>
            <span class="mfc-adm-btn-label">${existing ? 'Save Changes' : 'Upload Product'}</span>
          </button>
        </div>
      </form>`;

    renderGalleryThumbs();
    updatePricePreview();
    modal.hidden = false;
    modal.classList.add('open');
    document.body.classList.add('no-scroll');

    ['admRetail', 'admCompare', 'admReseller'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updatePricePreview);
    });

    if (isRemote && existing?.id) {
      B().fetchProductResellerPrice(existing.id).then((rp) => {
        const el = document.getElementById('admReseller');
        const mqEl = document.getElementById('admResellerMinQty');
        if (rp && typeof rp === 'object') {
          if (el && Number(rp.reseller_price) > 0) el.value = String(rp.reseller_price);
          if (mqEl && Number(rp.min_qty) >= 1) mqEl.value = String(rp.min_qty);
          updatePricePreview();
        }
      });
    }

    const handleFiles = async (fileList) => {
      const files = [...(fileList || [])].filter((f) => f && f.type.startsWith('image/'));
      if (!files.length) return;
      const st = document.getElementById('admUploadStatus');
      if (st) st.textContent = `Uploading ${files.length} photo(s) to Cloudinary...`;
      let okCount = 0;
      for (const f of files) {
        try {
          const res = await B().uploadToCloudinary(f);
          if (res.ok && res.url) {
            editorGallery.push(res.url);
            okCount++;
            renderGalleryThumbs();
          } else {
            Toast(`Upload failed: ${res.error}`);
          }
        } catch (upErr) {
          Toast(`Upload error: ${upErr?.message || 'Failed'}`);
        }
      }
      if (st) st.textContent = okCount ? `✓ ${okCount} photo(s) uploaded. Click "Set as Display" on any photo to change the Display Cover.` : 'Upload failed — check Cloudinary preset mfc_products.';
    };

    const fileInput = document.getElementById('admFileInput');
    const dz = document.getElementById('admDropzone');
    document.getElementById('admPickFilesBtn')?.addEventListener('click', (e) => { e.stopPropagation(); fileInput?.click(); });
    document.getElementById('admAddMoreBtn')?.addEventListener('click', (e) => { e.stopPropagation(); fileInput?.click(); });
    dz?.addEventListener('click', (e) => { if (e.target.id !== 'admPickFilesBtn') fileInput?.click(); });
    fileInput?.addEventListener('change', (e) => { handleFiles(e.target.files); e.target.value = ''; });
    dz?.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('drag-over'); });
    dz?.addEventListener('dragleave', () => dz.classList.remove('drag-over'));
    dz?.addEventListener('drop', (e) => {
      e.preventDefault();
      dz.classList.remove('drag-over');
      handleFiles(e.dataTransfer?.files);
    });

    document.getElementById('admProductForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('admFormErr');
      const okEl = document.getElementById('admSuccessState');
      const okTxt = document.getElementById('admSuccessText');
      const saveBtn = document.getElementById('admSaveBtn');
      const btnIcon = saveBtn?.querySelector('.mfc-adm-btn-icon');
      const btnLbl = saveBtn?.querySelector('.mfc-adm-btn-label');
      if (errEl) errEl.hidden = true;
      if (okEl) okEl.hidden = true;

      const title = document.getElementById('admTitle')?.value.trim();
      const retailRaw = document.getElementById('admRetail')?.value;
      const retailVal = Number(retailRaw);
      if (!title) { if (errEl) { errEl.textContent = 'Product title is required.'; errEl.hidden = false; } document.getElementById('admTitle')?.focus(); return; }
      if (retailRaw === '' || !Number.isFinite(retailVal) || retailVal < 0) {
        if (errEl) { errEl.textContent = 'Please enter a valid Original / Selling Price (PKR).'; errEl.hidden = false; }
        document.getElementById('admRetail')?.focus();
        return;
      }

      if (saveBtn) saveBtn.disabled = true;
      if (btnIcon) btnIcon.innerHTML = `<span class="mfc-btn-spinner" aria-hidden="true"></span>`;
      if (btnLbl) btnLbl.textContent = 'Uploading...';

      const descVal = String(document.getElementById('admDesc')?.value || '').trim();
      const rpRaw = document.getElementById('admReseller')?.value;
      const mqRaw = document.getElementById('admResellerMinQty')?.value;
      const chosenCover = editorGallery[editorDisplayIdx] || editorGallery[0] || '';
      const orderedGallery = chosenCover
        ? [chosenCover, ...editorGallery.filter((u) => u !== chosenCover)]
        : [...editorGallery];

      let res;
      try {
        res = await B().saveProduct({
          id: existing?.id || null,
          isExistingRemote: isRemote,
          category: document.getElementById('admCat').value,
          brand: document.getElementById('admBrand').value.trim() || 'Mahdi Flourish',
          title,
          subtitle: '',
          description: descVal,
          image_url: chosenCover,
          gallery_images: orderedGallery,
          retail_price: retailVal,
          compare_price: Number(document.getElementById('admCompare')?.value || 0),
          stock: Number(document.getElementById('admStock')?.value || 0),
          is_active: Boolean(document.getElementById('admActive')?.checked),
          is_featured: Boolean(document.getElementById('admFeatured')?.checked)
        }, rpRaw !== '' ? Number(rpRaw) : null, mqRaw !== '' ? Math.max(1, Number(mqRaw)) : 1);
      } catch (saveErr) {
        res = { ok: false, error: saveErr?.message || 'Unexpected error saving product.' };
      }

      if (!res.ok) {
        if (saveBtn) saveBtn.disabled = false;
        if (btnIcon) btnIcon.innerHTML = I().get('check', 17);
        if (btnLbl) btnLbl.textContent = existing ? 'Save Changes' : 'Upload Product';
        if (errEl) { errEl.textContent = res.error; errEl.hidden = false; }
        return;
      }

      if (btnIcon) btnIcon.innerHTML = I().get('check', 17);
      if (btnLbl) btnLbl.textContent = existing ? 'Saved!' : 'Uploaded!';
      saveBtn?.classList.add('is-success');
      if (okTxt) okTxt.textContent = existing ? '✓ Changes Saved Successfully!' : '✓ Product Uploaded Successfully!';
      if (okEl) okEl.hidden = false;
      Toast(existing ? '✓ Changes Saved Successfully!' : '✓ Product Uploaded Successfully!');

      setTimeout(() => {
        closeModal();
        window.DSApp.renderRoute();
      }, 900);
    });
  }

  function openDeleteConfirm(productId) {
    if (!B()?.isAdmin()) { Toast('Admin login required'); return; }
    const p = window.DSStore.getProductById(productId);
    pendingDeleteId = productId;
    const modal = ensureModalRoot();
    const box = document.getElementById('mfcAdminModalBox');
    box.innerHTML = `
      <div class="mfc-adm-modal-head">
        <div>
          <span class="eyebrow" style="margin:0;color:var(--color-danger);">Confirm Delete</span>
          <h2>Delete Product?</h2>
        </div>
        <button type="button" class="icon-action" data-adm-close aria-label="Close">${I().get('x', 20)}</button>
      </div>
      <p style="font-size:var(--text-sm);color:var(--color-charcoal-muted);margin:10px 0 22px;">
        Are you sure you want to permanently delete <strong>${esc(p?.name || productId)}</strong> from <code>public.products</code>? This action cannot be undone.
      </p>
      <div class="mfc-adm-modal-foot">
        <button type="button" class="btn btn-outline" data-adm-close>Cancel</button>
        <button type="button" class="btn" style="background:var(--color-danger);color:#FFFFFF;" id="admConfirmDelBtn">Delete Permanently</button>
      </div>`;
    modal.hidden = false;
    modal.classList.add('open');
    document.body.classList.add('no-scroll');

    document.getElementById('admConfirmDelBtn')?.addEventListener('click', async () => {
      const btn = document.getElementById('admConfirmDelBtn');
      btn.disabled = true;
      btn.textContent = 'Deleting...';
      const res = await B().deleteProduct(pendingDeleteId);
      if (!res.ok) {
        btn.disabled = false;
        btn.textContent = 'Delete Permanently';
        Toast(res.error);
        return;
      }
      closeModal();
      Toast('Product deleted');
      window.DSApp.renderRoute();
    });
  }

  function resolveAdminTab(route) {
    const valid = ['storefront', 'products', 'orders', 'resellers'];
    const seg1 = String(route?.segments?.[1] || '').toLowerCase();
    const qTab = String(route?.query?.get('tab') || '').toLowerCase();
    if (valid.includes(qTab)) return qTab;
    if (valid.includes(seg1)) return seg1;
    return 'storefront';
  }

  function renderAdminLoading(brand) {
    return `
      <div class="mfc-admin-loading" role="status" aria-live="polite">
        <div class="mfc-admin-loading-card">
          ${brand?.logo ? `<img src="${esc(brand.logo)}" alt="${esc(brand.name || 'MFC')}" class="mfc-admin-loading-logo" />` : ''}
          <div class="mfc-admin-spinner" aria-hidden="true"></div>
          <h2>Loading Admin Portal...</h2>
          <p>Verifying your secure session</p>
        </div>
      </div>`;
  }

  function renderAdminErrorCard(msg) {
    return `
      <div class="panel-box" style="text-align:center;padding:42px 20px;margin:20px;">
        <span class="eyebrow" style="color:var(--color-danger);">Admin Portal Notice</span>
        <h3 style="margin:8px 0;">Something went wrong while loading this section</h3>
        <p style="color:var(--color-muted);font-size:var(--text-sm);margin-bottom:18px;">${esc(msg || 'Unexpected error recovered cleanly.')}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" onclick="window.DSApp?.renderRoute?.()">Retry</button>
          <a href="#/admin" class="btn btn-outline btn-sm">Live Storefront</a>
        </div>
      </div>`;
  }

  return { openProductEditor, openDeleteConfirm, closeModal, resolveAdminTab, renderAdminLoading, renderAdminErrorCard };
})();

window.DSViews.admin = function (route) {
  const { esc } = window.DSUI;
  const I = window.DSIcons;
  const B = window.MFCBackend;
  const A = window.MFCAdmin;
  const brand = window.DSStore.getBrand();

  try {
    if (!B?.isAuthResolved?.()) {
      return A.renderAdminLoading(brand);
    }
    if (!B?.isAdmin?.()) {
      return `
        <div class="container section" style="max-width:560px;text-align:center;padding:96px 16px;">
          <span class="eyebrow">Restricted Area</span>
          <h1 style="font-size:2.3rem;margin-bottom:10px;">Admin Access Required</h1>
          <p style="color:var(--color-muted);margin-bottom:24px;">Please sign in with your Store Admin account to open the Visual Admin Portal.</p>
          <a href="#/account?tab=signin" class="btn btn-primary">Go to Sign In</a>
        </div>`;
    }

    const tab = A.resolveAdminTab(route);
    const adminEmail = B.profile?.email || B.user?.email || '';
    const navTabs = [
      ['storefront', 'globe', 'Live Storefront'],
      ['products', 'package', 'Products'],
      ['orders', 'truck', 'Orders'],
      ['resellers', 'users', 'Reseller Approvals']
    ];

    const orderBarHTML = tab === 'storefront' ? `
      <div class="mfc-adm-order-bar" id="admOrderBar">
        <div class="mfc-adm-order-head">
          <div>
            <strong>Category Display Order</strong>
            <span>Drag chips or 3×3 tiles below (use ↑/↓ on mobile) to reorder Navbar, 3×3 Grid &amp; Homepage Sections</span>
          </div>
          <div class="mfc-adm-order-actions">
            <button type="button" class="btn btn-gold btn-sm" id="admAddProductTopBtn">${I.get('plus', 14)} Add Product</button>
            <button type="button" class="btn btn-primary btn-sm" id="admSaveOrderBtn">Save Order</button>
          </div>
        </div>
        <div class="mfc-adm-order-chips" id="admOrderChips"></div>
      </div>` : '';

    let mainContent = '';
    if (tab === 'storefront') {
      try {
        mainContent = `${orderBarHTML}<div class="mfc-adm-live-frame">${window.DSViews.home()}</div>`;
      } catch (homeErr) {
        console.error('Admin Live Storefront render recovered:', homeErr);
        mainContent = `${orderBarHTML}${A.renderAdminErrorCard(homeErr?.message || 'Unable to render Live Storefront preview.')}`;
      }
    } else {
      mainContent = `<div class="mfc-adm-panel-pad" id="admTabBody"><div class="panel-box" style="text-align:center;padding:42px;color:var(--color-muted);">Loading...</div></div>`;
    }

    return `
      <div class="mfc-admin-shell" id="mfcAdminShell">
        <div class="mfc-adm-mobile-bar">
          <button type="button" class="btn btn-primary btn-sm" id="admSidebarToggle">${I.get('menu', 16)} Admin Menu</button>
          <span class="mfc-role-badge mfc-role-admin">Admin Portal</span>
          <button type="button" class="btn btn-gold btn-sm" id="admMobAddBtn">${I.get('plus', 14)} Add</button>
        </div>
        <div class="mfc-adm-sidebar-backdrop" id="admSidebarBackdrop"></div>
        <aside class="mfc-adm-sidebar" id="admSidebar" aria-label="Admin Portal navigation">
          <div class="mfc-adm-brand">
            <div class="mfc-adm-logo-box"><img src="${esc(brand.logo)}" alt="${esc(brand.name)}" loading="eager" fetchpriority="high" /></div>
            <div class="mfc-adm-brand-meta">
              <span class="mfc-role-badge mfc-role-admin">Admin Portal</span>
              <small>${esc(adminEmail)}</small>
            </div>
            <button type="button" class="icon-action mfc-adm-close-side" id="admSidebarClose" aria-label="Close sidebar">${I.get('x', 18)}</button>
          </div>
          <nav class="mfc-adm-nav">
            ${navTabs.map(([id, icon, label]) => `
              <a href="#/admin?tab=${id}" class="mfc-adm-nav-link${tab === id ? ' active' : ''}" data-adm-nav>
                ${I.get(icon, 17)}
                <span>${label}</span>
                ${id === 'resellers' ? `<span class="mfc-adm-pending-pill" id="admResellerBadge" hidden>0</span>` : ''}
              </a>`).join('')}
          </nav>
          <div class="mfc-adm-sidebar-foot">
            <button type="button" class="btn btn-gold btn-block btn-sm" id="admSideAddBtn">${I.get('plus', 14)} Add Product</button>
            <button type="button" class="btn btn-outline-light btn-block btn-sm" id="admSignOutBtn">Sign Out</button>
          </div>
        </aside>
        <div class="mfc-adm-main" id="admMainArea">
          ${mainContent}
        </div>
      </div>`;
  } catch (err) {
    console.error('Admin view recovered:', err);
    return A.renderAdminErrorCard(err?.message);
  }
};

window.DSViewHooks.admin = function (route) {
  const { esc, toast } = window.DSUI;
  const I = window.DSIcons;
  const B = window.MFCBackend;
  const Cur = window.DSI18n;
  const A = window.MFCAdmin;

  try {
    if (!B?.isAuthResolved?.()) return;
    if (!B?.isAdmin?.()) {
      toast?.('Please sign in with your Store Admin account');
      window.DSRouter.go('/account?tab=signin');
      return;
    }

    const tab = A.resolveAdminTab(route);

  // Mobile sidebar drawer controls
  const sidebar = document.getElementById('admSidebar');
  const sideBack = document.getElementById('admSidebarBackdrop');
  const closeSide = () => { sidebar?.classList.remove('open'); sideBack?.classList.remove('open'); };
  document.getElementById('admSidebarToggle')?.addEventListener('click', () => {
    sidebar?.classList.add('open'); sideBack?.classList.add('open');
  });
  document.getElementById('admSidebarClose')?.addEventListener('click', closeSide);
  sideBack?.addEventListener('click', closeSide);
  document.querySelectorAll('[data-adm-nav]').forEach((a) => a.addEventListener('click', closeSide));

  // Global add / sign out buttons
  ['admSideAddBtn', 'admMobAddBtn', 'admAddProductTopBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => window.MFCAdmin.openProductEditor(null));
  });
  document.getElementById('admSignOutBtn')?.addEventListener('click', async () => {
    await B.signOut();
    toast('Signed out');
    window.DSRouter.go('/account?tab=signin');
  });

  // Live pending reseller count badge in sidebar
  B.fetchResellerProfiles().then((res) => {
    const badge = document.getElementById('admResellerBadge');
    if (badge && res.ok && res.pendingCount > 0) {
      badge.textContent = String(res.pendingCount);
      badge.hidden = false;
    }
  }).catch(() => {});

  // ------------------------------------------------------------------
  // TAB 1: LIVE STOREFRONT (Real Home + Drag-and-Drop Category Order)
  // ------------------------------------------------------------------
  if (tab === 'storefront') {
    if (typeof window.DSViewHooks.home === 'function') window.DSViewHooks.home();

    const catsById = new Map((window.DSConfig?.categories || []).map((c) => [c.id, c]));
    let workingOrder = B.getCategoryOrder();
    let dragSlug = null;

    const moveItem = (fromSlug, toSlug) => {
      if (!fromSlug || !toSlug || fromSlug === toSlug) return;
      const fromIdx = workingOrder.indexOf(fromSlug);
      const toIdx = workingOrder.indexOf(toSlug);
      if (fromIdx === -1 || toIdx === -1) return;
      workingOrder.splice(fromIdx, 1);
      workingOrder.splice(toIdx, 0, fromSlug);
      renderOrderChips();
      syncDomOrder();
    };

    const syncDomOrder = () => {
      const grid = document.querySelector('.mfc-adm-live-frame .collections-grid');
      if (grid) {
        workingOrder.forEach((slug, i) => {
          const tile = grid.querySelector(`[data-cat-drag="${slug}"]`);
          if (tile) {
            grid.appendChild(tile);
            const b = tile.querySelector('.col-tile-drag-badge');
            if (b) b.textContent = `#${i + 1} · Drag`;
          }
        });
      }
      const sectionsHost = document.querySelector('.mfc-adm-live-frame #explore-collections')?.parentElement;
      if (sectionsHost) {
        const anchor = document.querySelector('.mfc-adm-live-frame #explore-collections');
        let cursor = anchor;
        workingOrder.forEach((slug) => {
          const sec = document.getElementById(`band-${slug}`);
          if (sec && cursor && cursor.parentElement === sec.parentElement) {
            cursor.insertAdjacentElement('afterend', sec);
            cursor = sec;
          }
        });
      }
    };

    const bindDrag = (el, slug) => {
      el.addEventListener('dragstart', (e) => {
        dragSlug = slug;
        el.classList.add('is-dragging');
        try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', slug); } catch (_) {}
      });
      el.addEventListener('dragend', () => { dragSlug = null; el.classList.remove('is-dragging'); });
      el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('is-drop-target'); });
      el.addEventListener('dragleave', () => el.classList.remove('is-drop-target'));
      el.addEventListener('drop', (e) => {
        e.preventDefault();
        el.classList.remove('is-drop-target');
        const src = dragSlug || e.dataTransfer?.getData('text/plain');
        moveItem(src, slug);
      });
    };

    const renderOrderChips = () => {
      const host = document.getElementById('admOrderChips');
      if (!host) return;
      host.innerHTML = workingOrder.map((slug, idx) => {
        const name = catsById.get(slug)?.name || slug;
        return `
          <div class="mfc-adm-order-chip" draggable="true" data-chip-drag="${esc(slug)}">
            <span class="mfc-adm-chip-idx">${idx + 1}</span>
            <span class="mfc-adm-chip-name">${esc(name)}</span>
            <div class="mfc-adm-chip-arrows">
              <button type="button" data-ord-up="${idx}" ${idx === 0 ? 'disabled' : ''} aria-label="Move ${esc(name)} up">↑</button>
              <button type="button" data-ord-dn="${idx}" ${idx === workingOrder.length - 1 ? 'disabled' : ''} aria-label="Move ${esc(name)} down">↓</button>
            </div>
          </div>`;
      }).join('');
      host.querySelectorAll('[data-chip-drag]').forEach((el) => bindDrag(el, el.dataset.chipDrag));
      host.querySelectorAll('[data-ord-up]').forEach((b) => b.addEventListener('click', () => {
        const i = Number(b.dataset.ordUp);
        if (i > 0) { [workingOrder[i - 1], workingOrder[i]] = [workingOrder[i], workingOrder[i - 1]]; renderOrderChips(); syncDomOrder(); }
      }));
      host.querySelectorAll('[data-ord-dn]').forEach((b) => b.addEventListener('click', () => {
        const i = Number(b.dataset.ordDn);
        if (i < workingOrder.length - 1) { [workingOrder[i + 1], workingOrder[i]] = [workingOrder[i], workingOrder[i + 1]]; renderOrderChips(); syncDomOrder(); }
      }));
    };

    renderOrderChips();
    document.querySelectorAll('.mfc-adm-live-frame [data-cat-drag]').forEach((tile) => {
      bindDrag(tile, tile.dataset.catDrag);
    });

    document.getElementById('admSaveOrderBtn')?.addEventListener('click', async () => {
      const btn = document.getElementById('admSaveOrderBtn');
      btn.disabled = true;
      btn.textContent = 'Saving...';
      const res = await B.saveCategoryOrder(workingOrder);
      btn.disabled = false;
      btn.textContent = 'Save Order';
      if (!res.ok) { toast(res.error); return; }
      toast('Category order saved live!');
      const hdr = document.getElementById('headerHost');
      if (hdr) hdr.innerHTML = window.DSUI.renderHeader(route);
    });
    return;
  }

  // ------------------------------------------------------------------
  // TAB 2: PRODUCTS INVENTORY MANAGER
  // ------------------------------------------------------------------
  if (tab === 'products') {
    const body = document.getElementById('admTabBody');
    let allProds = [];
    let rawRemoteCount = 0;

    const renderTable = (q = '', cat = 'all') => {
      const term = q.trim().toLowerCase();
      const filtered = allProds.filter((p) => {
        const matchCat = cat === 'all' || p.category === cat;
        const matchQ = !term || p.name.toLowerCase().includes(term) || (p.brand || '').toLowerCase().includes(term);
        return matchCat && matchQ;
      });
      const tbody = document.getElementById('admProdRows');
      if (!tbody) return;
      tbody.innerHTML = filtered.length ? filtered.map((p) => `
        <tr>
          <td>
            <div style="display:flex;align-items:center;gap:10px;">
              ${p.image ? `<img src="${esc(B.optimizeCloudinaryUrl(p.image, 100))}" alt="" style="width:40px;height:40px;border-radius:7px;object-fit:cover;flex-shrink:0;" />` : ''}
              <div><strong>${esc(p.name)}</strong><div style="font-size:0.72rem;color:var(--color-muted);">${esc(p.brand)}</div></div>
            </div>
          </td>
          <td>${esc(p.category)}</td>
          <td class="tabular">Rs. ${Number(p.variants?.[0]?.prices?.PKR || 0).toLocaleString('en-US')}</td>
          <td><span class="badge ${p.stock <= 0 ? 'badge-danger' : p.stock <= 5 ? 'badge-gold' : 'badge-success'}">${p.stock} in stock</span></td>
          <td>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-outline btn-sm" data-admin-edit="${esc(p.id)}">Edit</button>
              <button type="button" class="btn btn-sm" style="background:var(--color-danger-tint);color:var(--color-danger);" data-admin-del="${esc(p.id)}">Delete</button>
            </div>
          </td>
        </tr>`).join('') : `<tr><td colspan="5" style="text-align:center;color:var(--color-muted);padding:28px;">No matching products found.</td></tr>`;
    };

    (async () => {
      try {
      const res = await B.fetchAdminProducts();
      rawRemoteCount = res.ok ? res.rawCount : 0;
      allProds = res.ok && res.products.length ? res.products : window.DSStore.getProducts();
      const cats = window.DSConfig?.categories || [];
      body.innerHTML = `
        <div class="mfc-adm-tab-head">
          <div>
            <h2>Products Manager (${allProds.length})</h2>
            <p>${rawRemoteCount === 0 ? 'Showing local starter catalog until products are added or imported into Supabase.' : `Live Supabase catalog (${rawRemoteCount} rows).`}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${rawRemoteCount === 0 ? `<button type="button" class="btn btn-gold btn-sm" id="admImportStarterBtn">${I().get('upload', 14)} Import Local Starter Products</button>` : ''}
            <button type="button" class="btn btn-primary btn-sm" id="admProdAddBtn">${I().get('plus', 14)} Add Product</button>
          </div>
        </div>
        <div class="panel-box">
          <div class="mfc-adm-filter-bar">
            <input id="admProdSearch" class="input" type="search" placeholder="Search products by title or brand..." />
            <select id="admProdCat" class="select">
              <option value="all">All Categories</option>
              ${cats.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}
            </select>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Product</th><th>Category</th><th>Retail (PKR)</th><th>Stock</th><th>Actions</th></tr></thead>
              <tbody id="admProdRows"></tbody>
            </table>
          </div>
        </div>`;
      renderTable();
      document.getElementById('admProdAddBtn')?.addEventListener('click', () => window.MFCAdmin.openProductEditor(null));
      document.getElementById('admProdSearch')?.addEventListener('input', (e) => renderTable(e.target.value, document.getElementById('admProdCat').value));
      document.getElementById('admProdCat')?.addEventListener('change', (e) => renderTable(document.getElementById('admProdSearch').value, e.target.value));
      document.getElementById('admImportStarterBtn')?.addEventListener('click', async () => {
        const btn = document.getElementById('admImportStarterBtn');
        btn.disabled = true; btn.textContent = 'Importing...';
        const imp = await B.importStarterProducts(window.DSProducts || []);
        if (!imp.ok) { btn.disabled = false; btn.textContent = 'Import Local Starter Products'; toast(imp.error); return; }
        toast(`Imported ${imp.count} products to Supabase!`);
        window.DSApp.renderRoute();
      });
      } catch (prodErr) {
        console.error('Admin Products tab recovered:', prodErr);
        if (body) body.innerHTML = A.renderAdminErrorCard(prodErr?.message);
      }
    })();
    return;
  }

  // ------------------------------------------------------------------
  // TAB 3: ORDERS MANAGEMENT (Paginated limit 20 + Status + WhatsApp)
  // ------------------------------------------------------------------
  if (tab === 'orders') {
    const body = document.getElementById('admTabBody');
    let loaded = [];
    const PAGE = 20;

    const renderOrders = (errMsg = null) => {
      if (errMsg && !loaded.length) {
        body.innerHTML = `<div class="panel-box" style="text-align:center;padding:42px;"><h3>Could not load orders</h3><p style="color:var(--color-muted);">${esc(errMsg)}</p></div>`;
        return;
      }
      body.innerHTML = `
        <div class="mfc-adm-tab-head">
          <div><h2>Customer &amp; Reseller Orders</h2><p>Showing ${loaded.length} order(s), newest first.</p></div>
        </div>
        ${loaded.length ? `
          <div class="mfc-orders-host">
            ${loaded.map((o) => {
              const items = Array.isArray(o.order_items) ? o.order_items : [];
              const phoneDigits = String(o.customer_phone || '').replace(/\D/g, '');
              const waText = encodeURIComponent(`Assalam-o-Alaikum ${o.customer_name || ''}! Regarding your Mahdi Flourish Collection order *${o.order_number}* (Total: Rs. ${Number(o.total_amount || 0).toLocaleString('en-US')}) — status: *${String(o.status || 'pending').toUpperCase()}*.`);
              return `
                <article class="panel-box mfc-order-card">
                  <div class="mfc-order-head">
                    <div>
                      <strong class="mfc-order-num">${esc(o.order_number)}</strong>
                      <span class="mfc-order-type-pill ${o.order_type === 'reseller' ? 'is-reseller' : 'is-retail'}">${esc(String(o.order_type || 'retail').toUpperCase())}</span>
                      <span class="mfc-order-date">${esc(Cur.formatDate(o.created_at))}</span>
                    </div>
                    <div class="mfc-order-head-right">
                      <select class="select mfc-adm-status-sel" data-adm-ord-st="${esc(o.id)}">
                        ${['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((st) => `<option value="${st}" ${String(o.status).toLowerCase() === st ? 'selected' : ''}>${st.replace(/\b\w/g, (c) => c.toUpperCase())}</option>`).join('')}
                      </select>
                      <strong class="tabular mfc-order-total">Rs. ${Number(o.total_amount || 0).toLocaleString('en-US')}</strong>
                    </div>
                  </div>
                  <div style="font-size:0.84rem;color:var(--color-charcoal-muted);">
                    <strong>${esc(o.customer_name)}</strong> · ${esc(o.customer_phone)} · ${esc(o.customer_email || '')}<br />
                    ${esc([o.shipping_address, o.shipping_city].filter(Boolean).join(', '))}
                  </div>
                  ${items.length ? `<ul class="mfc-order-items">${items.map((it) => `<li><span>${esc(it.product_title)} × ${Number(it.quantity || 1)}</span><strong class="tabular">Rs. ${Number(it.line_total || 0).toLocaleString('en-US')}</strong></li>`).join('')}</ul>` : ''}
                  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
                    ${phoneDigits ? `<a href="https://wa.me/${esc(phoneDigits)}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">${I().get('message', 14)} WhatsApp Confirmation</a>` : ''}
                  </div>
                </article>`;
            }).join('')}
          </div>
          <div id="admOrdersMore" style="text-align:center;margin-top:18px;" hidden><button type="button" class="btn btn-outline" id="admOrdersMoreBtn">Load More Orders</button></div>`
          : `<div class="panel-box" style="text-align:center;padding:48px;"><h3>No orders yet</h3><p style="color:var(--color-muted);">Customer and reseller orders will appear here.</p></div>`}`;

      body.querySelectorAll('[data-adm-ord-st]').forEach((sel) => sel.addEventListener('change', async () => {
        const res = await B.updateOrderStatus(sel.dataset.admOrdSt, sel.value);
        toast(res.ok ? `Order updated to ${sel.value}` : res.error);
      }));
    };

    const loadOrders = async (offset = 0) => {
      const res = await B.fetchAllOrders({ limit: PAGE, offset });
      if (!res.ok) { renderOrders(res.error); return; }
      loaded = offset === 0 ? res.orders : [...loaded, ...res.orders];
      renderOrders();
      const moreWrap = document.getElementById('admOrdersMore');
      if (moreWrap) moreWrap.hidden = !res.hasMore;
      document.getElementById('admOrdersMoreBtn')?.addEventListener('click', () => loadOrders(loaded.length));
    };
    loadOrders(0);
    return;
  }

  // ------------------------------------------------------------------
  // TAB 4: RESELLER APPROVALS
  // ------------------------------------------------------------------
  if (tab === 'resellers') {
    const body = document.getElementById('admTabBody');
    const loadResellers = async () => {
      const res = await B.fetchResellerProfiles();
      if (!res.ok) {
        body.innerHTML = `<div class="panel-box" style="text-align:center;padding:42px;"><h3>Could not load reseller requests</h3><p style="color:var(--color-muted);">${esc(res.error)}</p></div>`;
        return;
      }
      const badge = document.getElementById('admResellerBadge');
      if (badge) { badge.textContent = String(res.pendingCount); badge.hidden = res.pendingCount <= 0; }
      body.innerHTML = `
        <div class="mfc-adm-tab-head">
          <div><h2>Reseller Approvals</h2><p>${res.pendingCount} pending · ${res.profiles.length} total application(s)</p></div>
        </div>
        ${res.profiles.length ? `
          <div class="mfc-orders-host">
            ${res.profiles.map((p) => `
              <article class="panel-box mfc-order-card">
                <div class="mfc-order-head">
                  <div>
                    <strong>${esc(p.full_name || 'Applicant')}</strong>
                    ${p.business_name ? ` · <span style="color:var(--color-emerald);font-weight:700;">${esc(p.business_name)}</span>` : ''}
                    <div class="mfc-order-date">${esc(p.email)} · ${esc(p.phone || '—')} · ${esc(p.city || '—')} · Applied ${esc(Cur.formatDate(p.created_at))}</div>
                  </div>
                  <span class="mfc-role-badge ${p.reseller_status === 'approved' ? 'mfc-role-reseller' : p.reseller_status === 'pending' ? 'mfc-role-pending' : 'badge-danger'}">${esc(String(p.reseller_status || 'pending').toUpperCase())}</span>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  ${p.reseller_status !== 'approved' ? `<button type="button" class="btn btn-primary btn-sm" data-rs-act="approve" data-rs-id="${esc(p.id)}">Approve</button>` : ''}
                  ${p.reseller_status === 'pending' ? `<button type="button" class="btn btn-sm" style="background:var(--color-danger-tint);color:var(--color-danger);" data-rs-act="reject" data-rs-id="${esc(p.id)}">Reject</button>` : ''}
                  ${p.reseller_status === 'approved' ? `<button type="button" class="btn btn-sm" style="background:var(--color-danger-tint);color:var(--color-danger);" data-rs-act="revoke" data-rs-id="${esc(p.id)}">Revoke</button>` : ''}
                </div>
              </article>`).join('')}
          </div>`
          : `<div class="panel-box" style="text-align:center;padding:48px;"><h3>No reseller applications yet</h3><p style="color:var(--color-muted);">Applications submitted via #/account?tab=reseller will appear here.</p></div>`}`;

      body.querySelectorAll('[data-rs-act]').forEach((btn) => btn.addEventListener('click', async () => {
        btn.disabled = true;
        const r = await B.updateResellerDecision(btn.dataset.rsId, btn.dataset.rsAct);
        toast(r.ok ? `Reseller ${btn.dataset.rsAct}d` : r.error);
        loadResellers();
      }));
    };
    loadResellers();
  }
  } catch (err) {
    console.error('Admin hook recovered:', err);
    const body = document.getElementById('admTabBody') || document.getElementById('admMainArea');
    if (body) body.innerHTML = A.renderAdminErrorCard(err?.message);
  }
};

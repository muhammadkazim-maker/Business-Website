/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Zero-Egress Supabase & Cloudinary Layer
   - Persistent auto-login (persistSession, autoRefreshToken, detectSessionInUrl)
   - Exposes window.mfcSupabase (singleton client) & window.MFCBackend
   - NO Realtime WebSockets, NO setInterval polling, NO Base64 in database
   - Single catalog_meta fetch (version + category_order) cached in localStorage
   ========================================================================== */

window.MFCBackend = (function () {
  const RAW_SUPABASE_URL = 'https://kgjcnjtpzaxqlwiycgvc.supabase.co/rest/v1/';
  const SUPABASE_URL = RAW_SUPABASE_URL.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_EyO8tVIeWncM0JVCeBAVGQ_yemYh-XR';
  const CLOUDINARY_CLOUD_NAME = 'xtwi2lcf';
  const CLOUDINARY_UPLOAD_PRESET = 'mfc_products';
  const CATALOG_CACHE_KEY = 'mfc_catalog_cache_v2';
  const DEFAULT_CAT_ORDER = ['hijab', 'books', 'cosmetics', 'perfumes', 'food-items', 'dresses', 'tabarrukat', 'bags', 'banners'];

  const PROFILE_COLS = 'id, email, full_name, phone, city, business_name, role, reseller_status, created_at';
  const PRODUCT_COLS = 'id, category, brand, title, subtitle, description, image_url, gallery_images, retail_price, compare_price, stock, is_active, is_featured, created_at';

  let client = null;
  let currentUser = null;
  let currentProfile = null;
  let remoteProducts = null;
  let resellerPriceMap = new Map();
  let categoryOrder = [...DEFAULT_CAT_ORDER];
  let dealOfTheDay = null;
  let catalogVersion = 1;
  let authInitialized = false;
  let authResolved = false;
  let catalogPromise = null;
  let resellerPromise = null;
  const RESELLER_CACHE_PREFIX = 'mfc_rp_cache_v1_';
  const authListeners = new Set();

  function getClient() {
    if (client) return client;
    if (!window.supabase?.createClient) return null;
    try {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storageKey: 'mfc_sb_auth_v1'
        }
      });
      window.mfcSupabase = client;
    } catch (err) {
      console.warn('MFCBackend init skipped:', err?.message || err);
      client = null;
    }
    return client;
  }

  function sanitizeOrder(arr) {
    const validSet = new Set(DEFAULT_CAT_ORDER);
    const out = [];
    if (Array.isArray(arr)) {
      arr.forEach((slug) => {
        const s = String(slug || '').trim();
        if (validSet.has(s) && !out.includes(s)) out.push(s);
      });
    }
    DEFAULT_CAT_ORDER.forEach((slug) => { if (!out.includes(slug)) out.push(slug); });
    return out;
  }

  function optimizeCloudinaryUrl(url, width = 500) {
    if (!url || typeof url !== 'string') return '';
    const trimmed = url.trim();
    if (!trimmed.includes('res.cloudinary.com') || !trimmed.includes('/image/upload/')) return trimmed;
    const afterUpload = trimmed.split('/image/upload/')[1] || '';
    const firstSeg = afterUpload.split('/')[0] || '';
    if (/(^|,)(f_|q_|w_|h_|c_|dpr_|ar_)/.test(firstSeg)) return trimmed;
    const safeW = Math.max(120, Math.min(1600, Math.round(Number(width) || 500)));
    return trimmed.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${safeW},c_limit/`);
  }

  function readCatalogCache() {
    try {
      const raw = window.localStorage?.getItem(CATALOG_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function writeCatalogCache(version, order, products, deal = dealOfTheDay) {
    try {
      window.localStorage?.setItem(
        CATALOG_CACHE_KEY,
        JSON.stringify({
          version,
          category_order: sanitizeOrder(order),
          deal_of_the_day: deal && typeof deal === 'object' ? deal : null,
          products: Array.isArray(products) ? products : [],
          cachedAt: Date.now()
        })
      );
    } catch (_) {}
  }

  function clearCatalogCache() {
    try { window.localStorage?.removeItem(CATALOG_CACHE_KEY); } catch (_) {}
  }

  // Hydrate cached category order & deal immediately (zero flicker before network check)
  (function hydrateOrder() {
    const c = readCatalogCache();
    if (c?.category_order) categoryOrder = sanitizeOrder(c.category_order);
    if (c?.deal_of_the_day && typeof c.deal_of_the_day === 'object') dealOfTheDay = c.deal_of_the_day;
    if (typeof c?.version === 'number') catalogVersion = c.version;
    if (Array.isArray(c?.products) && c.products.length > 0) remoteProducts = c.products;
  })();

  function normalizeGallery(row) {
    const raw = [];
    if (row.image_url) raw.push(String(row.image_url).trim());
    if (Array.isArray(row.gallery_images)) {
      row.gallery_images.forEach((u) => {
        if (typeof u === 'string' && u.trim() && !raw.includes(u.trim())) raw.push(u.trim());
      });
    }
    return raw.map((u) => optimizeCloudinaryUrl(u, 1000));
  }

  function normalizeProductRow(row) {
    if (!row || !row.id) return null;
    const retailPKR = Math.max(0, Number(row.retail_price || 0));
    const comparePKR = Number(row.compare_price || 0);
    const stock = Math.max(0, Number(row.stock || 0));
    const rates = window.DSConfig?.currencies || {};
    const usd = Number((retailPKR * (rates.USD?.rateFromPKR || 0.0036)).toFixed(2));
    const aed = Number((retailPKR * (rates.AED?.rateFromPKR || 0.0132)).toFixed(2));
    const gbp = Number((retailPKR * (rates.GBP?.rateFromPKR || 0.0028)).toFixed(2));
    const title = String(row.title || 'MFC Product').trim();
    const gallery = normalizeGallery(row);
    const rawGallery = [];
    if (row.image_url) rawGallery.push(String(row.image_url).trim());
    if (Array.isArray(row.gallery_images)) {
      row.gallery_images.forEach((u) => {
        if (typeof u === 'string' && u.trim() && !rawGallery.includes(u.trim())) rawGallery.push(u.trim());
      });
    }
    const image = gallery.length ? optimizeCloudinaryUrl(rawGallery[0] || gallery[0], 500) : '';
    const catObj = (window.DSConfig?.categories || []).find((c) => c.id === row.category);
    return {
      id: String(row.id),
      slug: String(row.id),
      category: String(row.category || 'hijab'),
      brand: String(row.brand || 'Mahdi Flourish'),
      name: title,
      subtitle: String(row.subtitle || '').trim(),
      description: String(row.description || '').trim(),
      image,
      image_url: rawGallery[0] || '',
      gallery,
      gallery_images: rawGallery,
      isFeatured: Boolean(row.is_featured),
      isActive: row.is_active !== false,
      isRemote: true,
      isDummy: false,
      createdAt: row.created_at || null,
      stock,
      placeholderIcon: catObj?.icon || 'sparkles',
      placeholderTint: catObj?.tint || '#064E43',
      variants: [
        {
          id: 'std',
          label: 'Standard',
          sku: String(row.id).toUpperCase().slice(0, 12),
          stock,
          comparePKR: comparePKR > retailPKR ? comparePKR : 0,
          prices: { PKR: retailPKR, USD: usd, AED: aed, GBP: gbp }
        }
      ]
    };
  }

  async function fetchCatalogZeroEgress(forceRefresh = false) {
    if (catalogPromise && !forceRefresh) return catalogPromise;
    catalogPromise = (async () => {
      const sb = getClient();
      const localFallback = () => (Array.isArray(window.DSProducts) ? window.DSProducts : []);
      if (!sb) return localFallback();

      const cache = readCatalogCache();
      try {
        const { data: meta, error: metaErr } = await sb
          .from('catalog_meta')
          .select('version, category_order, deal_of_the_day')
          .eq('id', 1)
          .single();

        if (metaErr || !meta) {
          if (cache?.products?.length) {
            remoteProducts = cache.products;
            return remoteProducts;
          }
          remoteProducts = null;
          return localFallback();
        }

        const liveVersion = Number(meta.version || 1);
        catalogVersion = liveVersion;
        if (Array.isArray(meta.category_order) && meta.category_order.length) {
          categoryOrder = sanitizeOrder(meta.category_order);
        }
        dealOfTheDay = meta.deal_of_the_day && typeof meta.deal_of_the_day === 'object' ? meta.deal_of_the_day : null;

        if (!forceRefresh && cache && cache.version === liveVersion && Array.isArray(cache.products) && cache.products.length > 0) {
          remoteProducts = cache.products;
          writeCatalogCache(liveVersion, categoryOrder, remoteProducts, dealOfTheDay);
          return remoteProducts;
        }

        const { data: rows, error: prodErr } = await sb
          .from('products')
          .select(PRODUCT_COLS)
          .eq('is_active', true)
          .order('created_at', { ascending: false });

        if (prodErr || !Array.isArray(rows) || rows.length === 0) {
          remoteProducts = null;
          writeCatalogCache(liveVersion, categoryOrder, []);
          return localFallback();
        }

        const normalized = rows.map(normalizeProductRow).filter(Boolean);
        if (!normalized.length) {
          remoteProducts = null;
          writeCatalogCache(liveVersion, categoryOrder, []);
          return localFallback();
        }

        writeCatalogCache(liveVersion, categoryOrder, normalized);
        remoteProducts = normalized;
        return normalized;
      } catch (err) {
        console.warn('Catalog fallback to local data:', err?.message || err);
        return localFallback();
      } finally {
        catalogPromise = null;
      }
    })();
    return catalogPromise;
  }

  function getRemoteProducts() {
    return Array.isArray(remoteProducts) && remoteProducts.length > 0 ? remoteProducts : null;
  }

  function getCategoryOrder() {
    return sanitizeOrder(categoryOrder);
  }

  function getOrderedCategories() {
    const order = getCategoryOrder();
    const cats = window.DSConfig?.categories || [];
    const byId = new Map(cats.map((c) => [c.id, c]));
    return order.map((id) => byId.get(id)).filter(Boolean);
  }

  function getOrderedNavItems() {
    const order = getCategoryOrder();
    const items = window.DSConfig?.navItems || [];
    const home = items.find((i) => i.match === '');
    const rest = new Map(items.filter((i) => i.match !== '').map((i) => [i.match, i]));
    const ordered = order.map((slug) => rest.get(slug)).filter(Boolean);
    return home ? [home, ...ordered] : ordered;
  }

  function emitAuth() {
    authListeners.forEach((fn) => {
      try { fn({ user: currentUser, profile: currentProfile }); } catch (_) {}
    });
  }

  function syncStoreUser() {
    const store = window.DSStore;
    if (!store) return;
    if (currentUser) {
      store.state.currentUser = {
        id: currentUser.id,
        email: currentProfile?.email || currentUser.email || '',
        name: currentProfile?.full_name || currentUser.user_metadata?.full_name || (currentUser.email || '').split('@')[0],
        phone: currentProfile?.phone || '',
        city: currentProfile?.city || '',
        business_name: currentProfile?.business_name || '',
        role: currentProfile?.role || 'customer',
        reseller_status: currentProfile?.reseller_status || 'none'
      };
    } else if (store.state.currentUser?.id) {
      store.state.currentUser = null;
    }
  }

  async function fetchProfile(userId) {
    const sb = getClient();
    if (!sb || !userId) return null;
    try {
      const { data, error } = await sb
        .from('profiles')
        .select(PROFILE_COLS)
        .eq('id', userId)
        .single();
      if (error || !data) return null;
      currentProfile = data;
      syncStoreUser();
      return data;
    } catch (_) {
      return null;
    }
  }

  async function refreshProfile() {
    if (!currentUser?.id) return null;
    const p = await fetchProfile(currentUser.id);
    emitAuth();
    return p;
  }

  function isApprovedReseller() {
    return Boolean(currentUser && currentProfile?.role === 'reseller' && currentProfile?.reseller_status === 'approved');
  }

  function clearResellerPrices() {
    resellerPriceMap.clear();
    resellerPromise = null;
    try {
      const ss = window.sessionStorage;
      if (!ss) return;
      const toRm = [];
      for (let i = 0; i < ss.length; i++) {
        const k = ss.key(i);
        if (k && k.startsWith(RESELLER_CACHE_PREFIX)) toRm.push(k);
      }
      toRm.forEach((k) => ss.removeItem(k));
    } catch (_) {}
  }

  function resellerCacheKey() {
    return `${RESELLER_CACHE_PREFIX}${currentUser?.id || 'anon'}_v${catalogVersion}`;
  }

  async function fetchResellerPricesZeroEgress(forceRefresh = false) {
    // STRICT SECURITY: Never query reseller prices for guests, normal customers, or pending/rejected resellers
    if (!isApprovedReseller() && !isAdmin()) {
      clearResellerPrices();
      return resellerPriceMap;
    }
    if (resellerPromise && !forceRefresh) return resellerPromise;
    resellerPromise = (async () => {
      const sb = getClient();
      if (!sb) return resellerPriceMap;
      const cacheKey = resellerCacheKey();
      if (!forceRefresh) {
        try {
          const raw = window.sessionStorage?.getItem(cacheKey);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
              resellerPriceMap = new Map(Object.entries(parsed));
              return resellerPriceMap;
            }
          }
        } catch (_) {}
      }
      try {
        const { data, error } = await sb
          .from('product_reseller_prices')
          .select('product_id, reseller_price, min_qty');
        if (error || !Array.isArray(data)) {
          return resellerPriceMap;
        }
        const nextMap = new Map();
        const plain = {};
        data.forEach((row) => {
          if (!row?.product_id) return;
          const rp = Number(row.reseller_price || 0);
          const mq = Math.max(1, Math.round(Number(row.min_qty || 1)));
          if (rp > 0) {
            const entry = { reseller_price: rp, min_qty: mq };
            nextMap.set(String(row.product_id), entry);
            plain[String(row.product_id)] = entry;
          }
        });
        resellerPriceMap = nextMap;
        try { window.sessionStorage?.setItem(cacheKey, JSON.stringify(plain)); } catch (_) {}
      } catch (_) {}
      finally { resellerPromise = null; }
      return resellerPriceMap;
    })();
    return resellerPromise;
  }

  function getResellerEntry(productId) {
    if (!productId || (!isApprovedReseller() && !isAdmin())) return null;
    const entry = resellerPriceMap.get(String(productId));
    if (!entry || !(Number(entry.reseller_price) > 0)) return null;
    return entry;
  }

  function getEffectivePrice(product, variant = null) {
    const retailRaw = Number(variant?.prices?.PKR ?? product?.variants?.[0]?.prices?.PKR ?? product?.retail_price ?? 0);
    const retailPKR = Number.isFinite(retailRaw) && retailRaw >= 0 ? retailRaw : 0;
    if (isApprovedReseller() && product?.id) {
      const entry = resellerPriceMap.get(String(product.id));
      const rp = Number(entry?.reseller_price || 0);
      if (Number.isFinite(rp) && rp > 0) return rp;
    }
    return retailPKR;
  }

  async function initAuth() {
    const sb = getClient();
    if (!sb || authInitialized) return { user: currentUser, profile: currentProfile };
    authInitialized = true;
    try {
      const { data } = await sb.auth.getSession();
      currentUser = data?.session?.user || null;
      if (currentUser?.id) {
        await fetchProfile(currentUser.id);
        if (isApprovedReseller() || isAdmin()) await fetchResellerPricesZeroEgress();
        else clearResellerPrices();
      } else {
        currentProfile = null;
        clearResellerPrices();
      }
      syncStoreUser();
      emitAuth();

      sb.auth.onAuthStateChange(async (event, session) => {
        const nextUser = session?.user || null;
        const changedId = nextUser?.id !== currentUser?.id;
        currentUser = nextUser;
        if (!currentUser) {
          currentProfile = null;
          clearResellerPrices();
          syncStoreUser();
          emitAuth();
        } else if (changedId || event === 'SIGNED_IN' || event === 'USER_UPDATED') {
          await fetchProfile(currentUser.id);
          if (isApprovedReseller() || isAdmin()) await fetchResellerPricesZeroEgress();
          else clearResellerPrices();
          emitAuth();
        }
      });
    } catch (err) {
      console.warn('Auth restore skipped:', err?.message || err);
    } finally {
      authResolved = true;
      emitAuth();
    }
    return { user: currentUser, profile: currentProfile };
  }

  function isAuthResolved() {
    return authResolved;
  }

  function isAdmin() {
    return Boolean(currentUser && currentProfile?.role === 'admin');
  }

  async function signIn(email, password) {
    const sb = getClient();
    if (!sb) return { ok: false, error: 'Supabase SDK failed to load. Please check your internet connection.' };
    const { data, error } = await sb.auth.signInWithPassword({
      email: String(email || '').trim(),
      password: String(password || '')
    });
    if (error) return { ok: false, error: error.message || 'Unable to sign in.' };
    currentUser = data?.user || null;
    if (currentUser?.id) {
      await fetchProfile(currentUser.id);
      if (isApprovedReseller() || isAdmin()) await fetchResellerPricesZeroEgress();
      else clearResellerPrices();
    }
    emitAuth();
    return { ok: true, user: currentUser, profile: currentProfile };
  }

  async function signUpCustomer({ full_name, email, password, phone, city }) {
    const sb = getClient();
    if (!sb) return { ok: false, error: 'Supabase SDK failed to load. Please check your internet connection.' };
    const { data, error } = await sb.auth.signUp({
      email: String(email || '').trim(),
      password: String(password || ''),
      options: {
        data: {
          full_name: String(full_name || '').trim(),
          phone: String(phone || '').trim(),
          city: String(city || '').trim(),
          apply_reseller: false
        }
      }
    });
    if (error) return { ok: false, error: error.message || 'Unable to create account.' };
    currentUser = data?.session?.user || null;
    if (currentUser?.id) await fetchProfile(currentUser.id);
    emitAuth();
    return { ok: true, needsConfirmation: !data?.session, user: data?.user || null, profile: currentProfile };
  }

  async function signUpReseller({ full_name, business_name, email, password, phone, city }) {
    const sb = getClient();
    if (!sb) return { ok: false, error: 'Supabase SDK failed to load. Please check your internet connection.' };
    const { data, error } = await sb.auth.signUp({
      email: String(email || '').trim(),
      password: String(password || ''),
      options: {
        data: {
          full_name: String(full_name || '').trim(),
          business_name: String(business_name || '').trim(),
          phone: String(phone || '').trim(),
          city: String(city || '').trim(),
          apply_reseller: true
        }
      }
    });
    if (error) return { ok: false, error: error.message || 'Unable to submit reseller application.' };
    currentUser = data?.session?.user || null;
    if (currentUser?.id) await fetchProfile(currentUser.id);
    emitAuth();
    return { ok: true, needsConfirmation: !data?.session, user: data?.user || null, profile: currentProfile };
  }

  async function signOut() {
    const sb = getClient();
    if (sb) {
      try { await sb.auth.signOut(); } catch (_) {}
    }
    currentUser = null;
    currentProfile = null;
    clearResellerPrices();
    syncStoreUser();
    emitAuth();
    return { ok: true };
  }

  async function applyForReseller(businessName) {
    const sb = getClient();
    if (!sb || !currentUser?.id) return { ok: false, error: 'Please sign in first.' };
    const cleanName = String(businessName || '').trim();
    if (!cleanName) return { ok: false, error: 'Please enter your Shop or Page name.' };
    const { data, error } = await sb
      .from('profiles')
      .update({ business_name: cleanName, reseller_status: 'pending' })
      .eq('id', currentUser.id)
      .select(PROFILE_COLS)
      .single();
    if (error) return { ok: false, error: error.message || 'Could not submit reseller application.' };
    currentProfile = data;
    syncStoreUser();
    emitAuth();
    return { ok: true, profile: data };
  }

  async function fetchOrders({ limit = 20, offset = 0 } = {}) {
    const sb = getClient();
    if (!sb || !currentUser?.id) return { ok: false, orders: [], hasMore: false, error: 'Not signed in' };
    try {
      const from = Math.max(0, Number(offset) || 0);
      const size = Math.max(1, Math.min(20, Number(limit) || 20));
      const { data, error } = await sb
        .from('orders')
        .select('id, order_number, order_type, customer_name, customer_phone, customer_email, shipping_city, shipping_address, payment_method, notes, subtotal, shipping_fee, total_amount, status, created_at, updated_at, order_items(id, order_id, product_id, product_title, product_image, category, unit_price, quantity, line_total)')
        .eq('user_id', currentUser.id)
        .order('created_at', { ascending: false })
        .range(from, from + size - 1);
      if (error) return { ok: false, orders: [], hasMore: false, error: error.message || 'Could not load orders.' };
      const list = Array.isArray(data) ? data : [];
      return { ok: true, orders: list, hasMore: list.length === size };
    } catch (err) {
      return { ok: false, orders: [], hasMore: false, error: err?.message || 'Could not load orders.' };
    }
  }

  function makeUuid() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (ch) => {
      const r = (Math.random() * 16) | 0;
      return (ch === 'x' ? r : ((r & 0x3) | 0x8)).toString(16);
    });
  }

  function generateOrderNumber() {
    const d = new Date();
    const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
    return `MFC-${ymd}-${String(Math.floor(1000 + Math.random() * 9000))}`;
  }

  async function createOrder({ order, items }) {
    const sb = getClient();
    const orderId = makeUuid();
    const orderNumber = order?.order_number || generateOrderNumber();
    if (!sb) return { ok: false, orderNumber, error: 'Backend client unavailable.' };

    const approvedReseller = isApprovedReseller();
    const orderPayload = {
      id: orderId,
      order_number: orderNumber,
      user_id: currentUser?.id || null,
      order_type: approvedReseller ? 'reseller' : 'retail',
      customer_name: String(order.customer_name || ''),
      customer_phone: String(order.customer_phone || ''),
      customer_email: String(order.customer_email || ''),
      shipping_city: String(order.shipping_city || ''),
      shipping_address: String(order.shipping_address || ''),
      payment_method: String(order.payment_method || 'cod'),
      notes: String(order.notes || ''),
      subtotal: Number(order.subtotal || 0),
      shipping_fee: Number(order.shipping_fee || 0),
      total_amount: Number(order.total_amount || 0),
      status: 'pending'
    };

    try {
      const { error: orderErr } = await sb.from('orders').insert(orderPayload);
      if (orderErr) return { ok: false, orderNumber, error: orderErr.message || 'Could not save order.' };

      if (Array.isArray(items) && items.length > 0) {
        const itemRows = items.map((it) => ({
          order_id: orderId,
          product_id: String(it.product_id || 'custom-item'),
          product_title: String(it.product_title || 'Item'),
          product_image: String(it.product_image || ''),
          category: String(it.category || ''),
          unit_price: Number(it.unit_price || 0),
          quantity: Math.max(1, Number(it.quantity || 1)),
          line_total: Number(it.line_total || 0)
        }));
        const { error: itemsErr } = await sb.from('order_items').insert(itemRows);
        if (itemsErr) return { ok: false, orderNumber, error: `Order created, but items failed: ${itemsErr.message}` };
      }

      return { ok: true, order: { id: orderId, order_number: orderNumber, status: 'pending', total_amount: orderPayload.total_amount }, orderNumber };
    } catch (err) {
      return { ok: false, orderNumber, error: err?.message || 'Network error while saving order.' };
    }
  }

  /* ======================================================================
     Cloudinary Direct Unsigned Multi-Image Upload (Zero Base64 in Supabase)
     ====================================================================== */
  async function uploadToCloudinary(file) {
    if (!file) return { ok: false, error: 'No file selected.' };
    const form = new FormData();
    form.append('file', file);
    form.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: form
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.secure_url) {
        const msg = json?.error?.message || `Cloudinary upload failed (HTTP ${res.status}).`;
        return { ok: false, error: msg };
      }
      return { ok: true, url: json.secure_url, optimizedUrl: optimizeCloudinaryUrl(json.secure_url, 800) };
    } catch (err) {
      return { ok: false, error: err?.message || 'Network error uploading to Cloudinary.' };
    }
  }

  /* ======================================================================
     Admin Portal APIs (Protected by Supabase RLS + role='admin')
     ====================================================================== */
  async function bumpCatalogVersion(nextOrder = null) {
    const sb = getClient();
    if (!sb || !isAdmin()) return { ok: false, error: 'Admin access required.' };
    const nextVersion = Number(catalogVersion || 1) + 1;
    const payload = { version: nextVersion };
    if (Array.isArray(nextOrder) && nextOrder.length) {
      payload.category_order = sanitizeOrder(nextOrder);
    }
    const { error } = await sb.from('catalog_meta').update(payload).eq('id', 1);
    if (error) return { ok: false, error: error.message || 'Could not update catalog version.' };
    catalogVersion = nextVersion;
    if (payload.category_order) categoryOrder = payload.category_order;
    writeCatalogCache(catalogVersion, categoryOrder, remoteProducts || []);
    return { ok: true, version: catalogVersion, category_order: categoryOrder };
  }

  function getDealOfTheDay() {
    return dealOfTheDay && typeof dealOfTheDay === 'object' ? dealOfTheDay : null;
  }

  async function saveDealOfTheDay(dealObj) {
    const sb = getClient();
    if (!sb || !isAdmin()) return { ok: false, error: 'Admin access required.' };
    const clean = dealObj && typeof dealObj === 'object' ? {
      active: Boolean(dealObj.active),
      product_id: dealObj.product_id ? String(dealObj.product_id) : '',
      category: String(dealObj.category || 'perfumes'),
      title: String(dealObj.title || '').trim(),
      offer_price: Math.max(0, Number(dealObj.offer_price || 0)),
      compare_price: Math.max(0, Number(dealObj.compare_price || 0)),
      image_url: String(dealObj.image_url || '').trim(),
      note: String(dealObj.note || '').trim(),
      ends_at: dealObj.ends_at ? String(dealObj.ends_at) : ''
    } : null;
    const nextVersion = Number(catalogVersion || 1) + 1;
    const { error } = await sb
      .from('catalog_meta')
      .update({ version: nextVersion, deal_of_the_day: clean })
      .eq('id', 1);
    if (error) return { ok: false, error: error.message || 'Could not save Deal of the Day.' };
    catalogVersion = nextVersion;
    dealOfTheDay = clean;
    writeCatalogCache(catalogVersion, categoryOrder, remoteProducts || [], dealOfTheDay);
    return { ok: true, deal: clean, version: catalogVersion };
  }

  async function saveCategoryOrder(nextOrder) {
    const sanitized = sanitizeOrder(nextOrder);
    const res = await bumpCatalogVersion(sanitized);
    if (res.ok) categoryOrder = sanitized;
    return res;
  }

  async function fetchAdminProducts() {
    const sb = getClient();
    if (!sb || !isAdmin()) return { ok: false, products: [], error: 'Admin access required.' };
    const { data, error } = await sb
      .from('products')
      .select(PRODUCT_COLS)
      .order('created_at', { ascending: false });
    if (error) return { ok: false, products: [], error: error.message };
    return { ok: true, products: (data || []).map(normalizeProductRow).filter(Boolean), rawCount: (data || []).length };
  }

  async function fetchProductResellerPrice(productId) {
    const sb = getClient();
    if (!sb || !isAdmin() || !productId) return null;
    try {
      const { data, error } = await sb
        .from('product_reseller_prices')
        .select('product_id, reseller_price, min_qty')
        .eq('product_id', productId)
        .single();
      if (error || !data) return null;
      return { reseller_price: Number(data.reseller_price || 0), min_qty: Math.max(1, Number(data.min_qty || 1)) };
    } catch (_) {
      return null;
    }
  }

  async function saveProduct(prod, resellerPricePKR = null, resellerMinQty = 1) {
    const sb = getClient();
    if (!sb || !isAdmin()) return { ok: false, error: 'Admin access required.' };
    const rawGallery = Array.isArray(prod.gallery_images)
      ? prod.gallery_images.filter((u) => typeof u === 'string' && u.trim() && !u.startsWith('data:'))
      : [];
    const cover = prod.image_url && !String(prod.image_url).startsWith('data:')
      ? String(prod.image_url).trim()
      : (rawGallery[0] || '');
    const orderedGallery = cover ? [cover, ...rawGallery.filter((u) => u !== cover)] : rawGallery;

    const payload = {
      category: String(prod.category || 'hijab'),
      brand: String(prod.brand || 'Mahdi Flourish').trim(),
      title: String(prod.title || '').trim(),
      subtitle: String(prod.subtitle || '').trim(),
      description: String(prod.description || '').trim(),
      image_url: cover,
      gallery_images: orderedGallery,
      retail_price: Math.max(0, Number(prod.retail_price || 0)),
      compare_price: Number(prod.compare_price || 0) > 0 ? Number(prod.compare_price) : null,
      stock: Math.max(0, Math.round(Number(prod.stock || 0))),
      is_active: prod.is_active !== false,
      is_featured: Boolean(prod.is_featured)
    };
    if (!payload.title) return { ok: false, error: 'Product title is required.' };

    try {
      let savedId = prod.id ? String(prod.id) : null;
      if (savedId && prod.isExistingRemote) {
        const { error } = await sb.from('products').update(payload).eq('id', savedId);
        if (error) return { ok: false, error: error.message || 'Could not update product.' };
      } else {
        const newId = savedId || makeUuid();
        const { error } = await sb.from('products').insert({ id: newId, ...payload });
        if (error) return { ok: false, error: error.message || 'Could not add product.' };
        savedId = newId;
      }

      if (resellerPricePKR !== null && resellerPricePKR !== '' && Number(resellerPricePKR) >= 0) {
        const minQtySafe = Math.max(1, Math.round(Number(resellerMinQty || 1)));
        const { error: rpErr } = await sb
          .from('product_reseller_prices')
          .upsert({ product_id: savedId, reseller_price: Number(resellerPricePKR), min_qty: minQtySafe }, { onConflict: 'product_id' });
        if (rpErr) console.warn('Reseller price upsert note:', rpErr.message);
        else clearResellerPrices();
      }

      await bumpCatalogVersion();
      clearCatalogCache();
      await fetchCatalogZeroEgress(true);
      if (isAdmin()) await fetchResellerPricesZeroEgress(true);
      return { ok: true, id: savedId };
    } catch (err) {
      return { ok: false, error: err?.message || 'Error saving product.' };
    }
  }

  async function deleteProduct(productId) {
    const sb = getClient();
    if (!sb || !isAdmin()) return { ok: false, error: 'Admin access required.' };
    const { error } = await sb.from('products').delete().eq('id', String(productId));
    if (error) return { ok: false, error: error.message || 'Could not delete product.' };
    await bumpCatalogVersion();
    clearCatalogCache();
    await fetchCatalogZeroEgress(true);
    return { ok: true };
  }

  async function importStarterProducts(localProducts) {
    const sb = getClient();
    if (!sb || !isAdmin()) return { ok: false, error: 'Admin access required.' };
    const rows = (localProducts || []).filter((p) => p && p.id && p.name).map((p) => {
      const v0 = p.variants?.[0];
      const img = p.image && !String(p.image).startsWith('data:') ? String(p.image) : '';
      return {
        id: String(p.id),
        category: String(p.category || 'hijab'),
        brand: String(p.brand || 'Mahdi Flourish'),
        title: String(p.name),
        subtitle: String(p.subtitle || ''),
        description: String(p.description || p.subtitle || ''),
        image_url: img,
        gallery_images: img ? [img] : [],
        retail_price: Math.max(0, Number(v0?.prices?.PKR || 0)),
        compare_price: Number(v0?.comparePKR || 0) > 0 ? Number(v0.comparePKR) : null,
        stock: Math.max(0, Math.round(Number(p.stock ?? v0?.stock ?? 10))),
        is_active: true,
        is_featured: Boolean(p.isFeatured)
      };
    });
    if (!rows.length) return { ok: false, error: 'No starter products found.' };
    const { error } = await sb.from('products').upsert(rows, { onConflict: 'id' });
    if (error) return { ok: false, error: error.message || 'Starter import failed.' };
    await bumpCatalogVersion();
    clearCatalogCache();
    await fetchCatalogZeroEgress(true);
    return { ok: true, count: rows.length };
  }

  async function fetchAllOrders({ limit = 20, offset = 0 } = {}) {
    const sb = getClient();
    if (!sb || !isAdmin()) return { ok: false, orders: [], hasMore: false, error: 'Admin access required.' };
    const from = Math.max(0, Number(offset) || 0);
    const size = Math.max(1, Math.min(20, Number(limit) || 20));
    const { data, error } = await sb
      .from('orders')
      .select('id, order_number, order_type, customer_name, customer_phone, customer_email, shipping_city, shipping_address, payment_method, notes, subtotal, shipping_fee, total_amount, status, created_at, order_items(id, order_id, product_id, product_title, product_image, category, unit_price, quantity, line_total)')
      .order('created_at', { ascending: false })
      .range(from, from + size - 1);
    if (error) return { ok: false, orders: [], hasMore: false, error: error.message };
    const list = Array.isArray(data) ? data : [];
    return { ok: true, orders: list, hasMore: list.length === size };
  }

  async function updateOrderStatus(orderId, status) {
    const sb = getClient();
    if (!sb || !isAdmin()) return { ok: false, error: 'Admin access required.' };
    const { error } = await sb.from('orders').update({ status: String(status) }).eq('id', orderId);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  async function fetchResellerProfiles() {
    const sb = getClient();
    if (!sb || !isAdmin()) return { ok: false, profiles: [], pendingCount: 0, error: 'Admin access required.' };
    const { data, error } = await sb
      .from('profiles')
      .select(PROFILE_COLS)
      .or('reseller_status.in.(pending,approved,rejected),role.eq.reseller')
      .order('created_at', { ascending: false });
    if (error) return { ok: false, profiles: [], pendingCount: 0, error: error.message };
    const list = Array.isArray(data) ? data : [];
    const pendingCount = list.filter((p) => p.reseller_status === 'pending').length;
    return { ok: true, profiles: list, pendingCount };
  }

  async function updateResellerDecision(profileId, action) {
    const sb = getClient();
    if (!sb || !isAdmin()) return { ok: false, error: 'Admin access required.' };
    let patch = null;
    if (action === 'approve') patch = { role: 'reseller', reseller_status: 'approved' };
    else if (action === 'reject') patch = { reseller_status: 'rejected' };
    else if (action === 'revoke') patch = { role: 'customer', reseller_status: 'rejected' };
    else return { ok: false, error: 'Unknown action.' };
    const { error } = await sb.from('profiles').update(patch).eq('id', profileId);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  function getRoleInfo() {
    const p = currentProfile;
    if (!currentUser) return { key: 'guest', label: 'Guest', badgeClass: 'badge-outline' };
    if (p?.role === 'admin') return { key: 'admin', label: 'Store Admin', badgeClass: 'mfc-role-admin' };
    if (p?.role === 'reseller' && p?.reseller_status === 'approved') {
      return { key: 'reseller', label: 'Verified Reseller', badgeClass: 'mfc-role-reseller' };
    }
    if (p?.reseller_status === 'pending') {
      return { key: 'pending', label: 'Reseller Approval Pending — Admin will review shortly', badgeClass: 'mfc-role-pending' };
    }
    return { key: 'customer', label: 'Customer Account', badgeClass: 'mfc-role-customer' };
  }

  async function init() {
    getClient();
    await Promise.allSettled([initAuth(), fetchCatalogZeroEgress()]);
    return {
      user: currentUser,
      profile: currentProfile,
      isAdmin: isAdmin(),
      hasRemoteCatalog: Boolean(getRemoteProducts()),
      categoryOrder: getCategoryOrder()
    };
  }

  return {
    SUPABASE_URL,
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_UPLOAD_PRESET,
    DEFAULT_CAT_ORDER,
    getClient,
    optimizeCloudinaryUrl,
    fetchCatalogZeroEgress,
    getRemoteProducts,
    getCategoryOrder,
    getOrderedCategories,
    getOrderedNavItems,
    init,
    initAuth,
    refreshProfile,
    onAuthChange(fn) {
      authListeners.add(fn);
      return () => authListeners.delete(fn);
    },
    get user() { return currentUser; },
    get profile() { return currentProfile; },
    isAuthResolved,
    isAdmin,
    isApprovedReseller,
    fetchResellerPricesZeroEgress,
    clearResellerPrices,
    getResellerEntry,
    getEffectivePrice,
    getRoleInfo,
    signIn,
    signUpCustomer,
    signUpReseller,
    signOut,
    applyForReseller,
    fetchOrders,
    generateOrderNumber,
    createOrder,
    uploadToCloudinary,
    saveCategoryOrder,
    getDealOfTheDay,
    saveDealOfTheDay,
    fetchAdminProducts,
    fetchProductResellerPrice,
    saveProduct,
    deleteProduct,
    importStarterProducts,
    fetchAllOrders,
    updateOrderStatus,
    fetchResellerProfiles,
    updateResellerDecision
  };
})();

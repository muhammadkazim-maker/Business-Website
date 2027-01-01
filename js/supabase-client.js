/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Zero-Egress Supabase & Cloudinary Layer
   - NO Realtime WebSockets (supabase.channel)
   - NO setInterval polling loops
   - NO Base64 images in database
   - Version-checked catalog caching via localStorage ('mfc_catalog_cache_v1')
   - Graceful fallback to local js/data/products.js if empty or unavailable
   ========================================================================== */

window.MFCBackend = (function () {
  const RAW_SUPABASE_URL = 'https://kgjcnjtpzaxqlwiycgvc.supabase.co/rest/v1/';
  const SUPABASE_URL = RAW_SUPABASE_URL.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_EyO8tVIeWncM0JVCeBAVGQ_yemYh-XR';
  const CLOUDINARY_CLOUD_NAME = 'xtwi2lcf';
  const CLOUDINARY_UPLOAD_PRESET = 'mfc_products';
  const CATALOG_CACHE_KEY = 'mfc_catalog_cache_v1';

  const PROFILE_COLS = 'id, email, full_name, phone, city, business_name, role, reseller_status';
  const PRODUCT_COLS = 'id, category, brand, title, subtitle, description, image_url, retail_price, compare_price, stock, is_featured';

  let client = null;
  let currentUser = null;
  let currentProfile = null;
  let remoteProducts = null;
  let authInitialized = false;
  let catalogPromise = null;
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
    } catch (err) {
      console.warn('MFCBackend init skipped:', err?.message || err);
      client = null;
    }
    return client;
  }

  function optimizeCloudinaryUrl(url, width = 500) {
    if (!url || typeof url !== 'string') return '';
    const trimmed = url.trim();
    if (!trimmed.includes('res.cloudinary.com') || !trimmed.includes('/image/upload/')) return trimmed;
    const afterUpload = trimmed.split('/image/upload/')[1] || '';
    const firstSeg = afterUpload.split('/')[0] || '';
    // Skip if already transformed (contains typical Cloudinary transform keys)
    if (/(^|,)(f_|q_|w_|h_|c_|dpr_|ar_)/.test(firstSeg)) return trimmed;
    const safeW = Math.max(120, Math.min(1600, Math.round(Number(width) || 500)));
    return trimmed.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${safeW},c_limit/`);
  }

  function readCatalogCache() {
    try {
      const raw = window.localStorage?.getItem(CATALOG_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.products)) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function writeCatalogCache(version, products) {
    try {
      window.localStorage?.setItem(
        CATALOG_CACHE_KEY,
        JSON.stringify({ version, products, cachedAt: Date.now() })
      );
    } catch (_) {}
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
    const slug = String(row.id);
    const image = optimizeCloudinaryUrl(row.image_url || '', 500);
    const catObj = (window.DSConfig?.categories || []).find((c) => c.id === row.category);
    return {
      id: String(row.id),
      slug,
      category: String(row.category || 'hijab'),
      brand: String(row.brand || 'Mahdi Flourish'),
      name: title,
      subtitle: String(row.subtitle || row.description || '').trim(),
      description: String(row.description || '').trim(),
      image,
      isFeatured: Boolean(row.is_featured),
      isRemote: true,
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

  async function fetchCatalogZeroEgress() {
    if (catalogPromise) return catalogPromise;
    catalogPromise = (async () => {
      const sb = getClient();
      const localFallback = () => (Array.isArray(window.DSProducts) ? window.DSProducts : []);
      if (!sb) return localFallback();

      const cache = readCatalogCache();
      try {
        const { data: meta, error: metaErr } = await sb
          .from('catalog_meta')
          .select('version')
          .eq('id', 1)
          .single();

        if (metaErr || !meta) {
          // Graceful fallback (e.g., table empty or RLS/GRANT not yet enabled)
          if (cache?.products?.length) {
            remoteProducts = cache.products;
            return remoteProducts;
          }
          remoteProducts = null;
          return localFallback();
        }

        const liveVersion = meta.version;
        if (cache && cache.version === liveVersion && cache.products.length > 0) {
          remoteProducts = cache.products;
          return remoteProducts;
        }

        const { data: rows, error: prodErr } = await sb
          .from('products')
          .select(PRODUCT_COLS)
          .eq('is_active', true);

        if (prodErr || !Array.isArray(rows) || rows.length === 0) {
          // Never leave the storefront empty before Admin adds products
          remoteProducts = null;
          return localFallback();
        }

        const normalized = rows.map(normalizeProductRow).filter(Boolean);
        if (!normalized.length) {
          remoteProducts = null;
          return localFallback();
        }

        writeCatalogCache(liveVersion, normalized);
        remoteProducts = normalized;
        return normalized;
      } catch (err) {
        console.warn('Catalog fallback to local data:', err?.message || err);
        remoteProducts = null;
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

  async function initAuth() {
    const sb = getClient();
    if (!sb || authInitialized) return { user: currentUser, profile: currentProfile };
    authInitialized = true;
    try {
      const { data } = await sb.auth.getSession();
      currentUser = data?.session?.user || null;
      if (currentUser?.id) {
        await fetchProfile(currentUser.id);
      } else {
        currentProfile = null;
      }
      syncStoreUser();
      emitAuth();

      sb.auth.onAuthStateChange(async (event, session) => {
        const nextUser = session?.user || null;
        const changedId = nextUser?.id !== currentUser?.id;
        currentUser = nextUser;
        if (!currentUser) {
          currentProfile = null;
          syncStoreUser();
          emitAuth();
        } else if (changedId || event === 'SIGNED_IN' || event === 'USER_UPDATED') {
          await fetchProfile(currentUser.id);
          emitAuth();
        }
      });
    } catch (err) {
      console.warn('Auth restore skipped:', err?.message || err);
    }
    return { user: currentUser, profile: currentProfile };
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
    if (currentUser?.id) await fetchProfile(currentUser.id);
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
    return {
      ok: true,
      needsConfirmation: !data?.session,
      user: data?.user || null,
      profile: currentProfile
    };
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
    return {
      ok: true,
      needsConfirmation: !data?.session,
      user: data?.user || null,
      profile: currentProfile
    };
  }

  async function signOut() {
    const sb = getClient();
    if (sb) {
      try { await sb.auth.signOut(); } catch (_) {}
    }
    currentUser = null;
    currentProfile = null;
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

  function generateOrderNumber() {
    const d = new Date();
    const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    return `MFC-${ymd}-${rand}`;
  }

  function makeUuid() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (ch) => {
      const r = (Math.random() * 16) | 0;
      return (ch === 'x' ? r : ((r & 0x3) | 0x8)).toString(16);
    });
  }

  async function createOrder({ order, items }) {
    const sb = getClient();
    const orderId = makeUuid();
    const orderNumber = order?.order_number || generateOrderNumber();
    if (!sb) return { ok: false, orderNumber, error: 'Backend client unavailable.' };

    const isApprovedReseller = currentProfile?.role === 'reseller' && currentProfile?.reseller_status === 'approved';
    const orderPayload = {
      id: orderId,
      order_number: orderNumber,
      user_id: currentUser?.id || null,
      order_type: isApprovedReseller ? 'reseller' : 'retail',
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
      // Zero-egress & guest-safe: omit .select() so anon INSERT never needs SELECT privilege
      const { error: orderErr } = await sb
        .from('orders')
        .insert(orderPayload);

      if (orderErr) {
        return { ok: false, orderNumber, error: orderErr.message || 'Could not save order.' };
      }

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
        if (itemsErr) {
          return { ok: false, orderNumber, error: `Order created, but items failed: ${itemsErr.message}` };
        }
      }

      return {
        ok: true,
        order: { id: orderId, order_number: orderNumber, status: 'pending', total_amount: orderPayload.total_amount },
        orderNumber
      };
    } catch (err) {
      return { ok: false, orderNumber, error: err?.message || 'Network error while saving order.' };
    }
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
    await Promise.allSettled([initAuth(), fetchCatalogZeroEgress()]);
    return { user: currentUser, profile: currentProfile, hasRemoteCatalog: Boolean(getRemoteProducts()) };
  }

  return {
    SUPABASE_URL,
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_UPLOAD_PRESET,
    getClient,
    optimizeCloudinaryUrl,
    fetchCatalogZeroEgress,
    getRemoteProducts,
    init,
    initAuth,
    refreshProfile,
    onAuthChange(fn) {
      authListeners.add(fn);
      return () => authListeners.delete(fn);
    },
    get user() { return currentUser; },
    get profile() { return currentProfile; },
    getRoleInfo,
    signIn,
    signUpCustomer,
    signUpReseller,
    signOut,
    applyForReseller,
    fetchOrders,
    generateOrderNumber,
    createOrder
  };
})();

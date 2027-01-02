/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Safe Hash Router
   Handles /admin pathname normalization, all #/admin/* variants, legacy aliases,
   and removes bare #/shop ("All Collections") by redirecting cleanly to #/.
   ========================================================================== */

(function () {
  const LEGACY_REDIRECTS = {
    'home': '/',
    'shop': '/',
    'collection': '/',
    'all-collections': '/',
    'food': '/shop/food-items',
    'shop/food': '/shop/food-items',
    'shop/gifts': '/',
    'about': '/about',
    'contact': '/contact',
    'reviews': '/about'
  };

  function normalizePathname() {
    try {
      const pn = String(window.location.pathname || '');
      const m = pn.match(/^(.*)\/admin(?:\/(storefront|products|orders|resellers|deal))?\/?$/i);
      if (m) {
        const basePath = (m[1] || '') + '/';
        const tab = (m[2] || '').toLowerCase();
        const hash = tab && tab !== 'storefront' ? `#/admin?tab=${tab}` : '#/admin';
        window.history.replaceState(null, '', basePath + (window.location.search || '') + hash);
        return true;
      }
    } catch (_) {}
    return false;
  }

  function parseHash() {
    try {
      const raw = (window.location.hash || '#/').replace(/^#/, '');
      const [pathPart, queryPart] = raw.split('?');
      const trimmed = (pathPart || '/').replace(/^\/+|\/+$/g, '');
      const lower = trimmed.toLowerCase();
      if (LEGACY_REDIRECTS[lower]) {
        const dest = LEGACY_REDIRECTS[lower];
        return { path: dest, segments: dest.split('/').filter(Boolean), query: new URLSearchParams(queryPart || ''), redirectedFromShop: lower === 'shop' || lower === 'collection' };
      }
      const clean = '/' + trimmed;
      return {
        path: clean,
        segments: clean.split('/').filter(Boolean),
        query: new URLSearchParams(queryPart || '')
      };
    } catch (_) {
      return { path: '/', segments: [], query: new URLSearchParams() };
    }
  }

  window.DSRouter = {
    normalizePathname,
    parse: parseHash,
    go(path) {
      try {
        const safe = String(path || '/');
        const target = safe.startsWith('#') ? safe : `#${safe.startsWith('/') ? safe : '/' + safe}`;
        if (window.location.hash === target) window.dispatchEvent(new Event('ds:route'));
        else window.location.hash = target;
      } catch (_) {}
    }
  };
})();

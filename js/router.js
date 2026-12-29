/* ==========================================================================
   Mahdi Flourish Collection (MFC) — Safe Hash Router
   Handles legacy aliases and prevents crashes on malformed URL hashes
   ========================================================================== */

(function () {
  const LEGACY_REDIRECTS = {
    'home': '/',
    'collection': '/shop',
    'food': '/shop/food-items',
    'shop/food': '/shop/food-items',
    'shop/gifts': '/shop',
    'about': '/about',
    'contact': '/contact',
    'reviews': '/about'
  };

  function parseHash() {
    try {
      const raw = (window.location.hash || '#/').replace(/^#/, '');
      const [pathPart, queryPart] = raw.split('?');
      const trimmed = (pathPart || '/').replace(/^\/+|\/+$/g, '');
      if (LEGACY_REDIRECTS[trimmed]) {
        const dest = LEGACY_REDIRECTS[trimmed];
        return { path: dest, segments: dest.split('/').filter(Boolean), query: new URLSearchParams(queryPart || '') };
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

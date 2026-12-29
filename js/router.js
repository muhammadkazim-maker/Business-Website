/* ==========================================================================
   Dar & Saffron — Clean Hash Router with Legacy Redirect Support
   ========================================================================== */

(function () {
  const LEGACY_REDIRECTS = {
    'home': '/',
    'collection': '/shop',
    'about': '/about',
    'contact': '/contact',
    'reviews': '/about'
  };

  function parseHash() {
    const raw = (window.location.hash || '#/').replace(/^#/, '');
    if (LEGACY_REDIRECTS[raw] && !raw.startsWith('/')) {
      return { path: LEGACY_REDIRECTS[raw], segments: LEGACY_REDIRECTS[raw].split('/').filter(Boolean), query: new URLSearchParams() };
    }
    const [pathPart, queryPart] = raw.split('?');
    const clean = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
    return {
      path: clean || '/',
      segments: clean.split('/').filter(Boolean),
      query: new URLSearchParams(queryPart || '')
    };
  }

  window.DSRouter = {
    parse: parseHash,
    go(path) {
      const target = path.startsWith('#') ? path : `#${path.startsWith('/') ? path : '/' + path}`;
      if (window.location.hash === target) {
        window.dispatchEvent(new Event('ds:route'));
      } else {
        window.location.hash = target;
      }
    }
  };
})();

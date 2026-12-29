/* ==========================================================================
   Dar & Saffron — i18n, Multi-Currency & Intl Formatting Helpers
   ========================================================================== */

window.DSI18n = {
  getLang() {
    return window.DSStore?.state.lang || 'en';
  },
  getDict() {
    const lang = this.getLang();
    return window.DSLocales[lang] || window.DSLocales.en;
  },
  t(path, fallback = '') {
    const parts = path.split('.');
    let cur = this.getDict();
    for (const p of parts) {
      if (cur && typeof cur === 'object' && p in cur) cur = cur[p];
      else {
        let en = window.DSLocales.en;
        for (const ep of parts) en = en && en[ep];
        return en !== undefined ? en : fallback;
      }
    }
    return cur;
  },
  applyDocumentDirection() {
    const dict = this.getDict();
    const lang = this.getLang();
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir || 'ltr';
  },
  getCurrency() {
    const code = window.DSStore?.state.currency || 'PKR';
    const currencies = window.DSStore?.getCurrencies() || window.DSConfig.currencies;
    return currencies[code] || currencies.PKR;
  },
  convertFromPKR(amountPKR, targetCode) {
    const currencies = window.DSStore?.getCurrencies() || window.DSConfig.currencies;
    const cur = currencies[targetCode || this.getCurrency().code] || currencies.PKR;
    const raw = Number(amountPKR || 0) * cur.rateFromPKR;
    return cur.decimals === 0 ? Math.round(raw) : Number(raw.toFixed(cur.decimals));
  },
  formatAmount(amount, code) {
    const currencies = window.DSStore?.getCurrencies() || window.DSConfig.currencies;
    const cur = currencies[code || this.getCurrency().code] || currencies.PKR;
    const locale = this.getLang() === 'ur' ? 'en-PK' : this.getLang() === 'ar' ? 'ar-AE' : 'en-US';
    const formatted = Number(amount || 0).toLocaleString(locale, {
      minimumFractionDigits: cur.decimals,
      maximumFractionDigits: cur.decimals
    });
    return `${cur.symbol} ${formatted}`;
  },
  formatPKR(amountPKR) {
    return this.formatAmount(this.convertFromPKR(amountPKR));
  },
  getVariantPrice(variant) {
    const code = this.getCurrency().code;
    if (variant?.prices && variant.prices[code] !== undefined && variant.prices[code] !== null && variant.prices[code] !== '') {
      return Number(variant.prices[code]);
    }
    return this.convertFromPKR(variant?.prices?.PKR || 0, code);
  },
  formatVariantPrice(variant) {
    return this.formatAmount(this.getVariantPrice(variant));
  },
  formatDate(iso) {
    try {
      const lang = this.getLang() === 'ur' ? 'ur-PK' : this.getLang() === 'ar' ? 'ar-AE' : 'en-GB';
      return new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(iso));
    } catch (_) {
      return String(iso || '').slice(0, 10);
    }
  }
};

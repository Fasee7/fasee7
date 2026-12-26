/* ============================================================
   جسرُ معجمِ فصيح المحلّيِّ (٦٫٠٠ · code 44)
   القاعدةُ تُفكُّ وتُقرأُ في الجانبِ الأصليِّ، والصفحةُ تطلبُ النتائجَ نصًّا (JSON).
   لا شبكةَ ولا مفتاح. وحدُّ التغطيةِ يُعلَنُ للمستخدمِ بصدق.
   ============================================================ */
(function () {
  'use strict';

  function br() {
    try {
      return window.AndroidBridge || null;
    } catch (e) {
      return null;
    }
  }
  function state() {
    var b = br();
    if (!b || typeof b.lexiconState !== 'function') return 'unavailable';
    try {
      return String(b.lexiconState() || '');
    } catch (e) {
      return 'error';
    }
  }
  function lookup(word) {
    var b = br();
    if (!b || typeof b.lexLookup !== 'function') return [];
    try {
      return JSON.parse(b.lexLookup(String(word || '')) || '[]') || [];
    } catch (e) {
      return [];
    }
  }
  function inflected(lemma, caseMark, st) {
    var b = br();
    if (!b || typeof b.lexInflected !== 'function') return '';
    try {
      return String(b.lexInflected(String(lemma || ''), caseMark || '', st || '') || '');
    } catch (e) {
      return '';
    }
  }
  function hasRoot(e) {
    return !!(e && e.root);
  }

  /* ٦٫٠٣/٥٣: المعجمُ صار يُنزَّلُ عند الطلبِ (لا شيءَ مضمَّن) — تنزيلٌ ومسحٌ وحجم */
  var BASE = function () {
    var b = typeof window !== 'undefined' && window.FASEEH_PACKS_BASE || '';
    if (b) return String(b).replace(/banks\/?$/, 'lexicon/');
    return 'https://fasee7.github.io/fasee7/lexicon/';
  }();
  function bytes() {
    var b = br();
    if (!b || typeof b.lexiconBytes !== 'function') return 0;
    try {
      return Number(b.lexiconBytes() || 0) || 0;
    } catch (e) {
      return 0;
    }
  }
  function clear() {
    var b = br();
    if (!b || typeof b.lexiconClear !== 'function') return false;
    try {
      return !!b.lexiconClear();
    } catch (e) {
      return false;
    }
  }
  function download(done) {
    var b = br();
    if (!b || typeof b.bankGet !== 'function') {
      if (done) done(false);
      return false;
    }
    var rid = 'lx' + Date.now();
    var prev = window.__onBankDone;
    window.__onBankDone = function (r, ok, info) {
      if (r !== rid) {
        if (prev) prev(r, ok, info);
        return;
      }
      window.__onBankDone = prev;
      if (done) done(!!ok);
    };
    try {
      b.bankGet(rid, BASE + 'faseeh-lexicon.db.gz', 'faseeh-lexicon.db.gz');
    } catch (e) {
      if (done) done(false);
      return false;
    }
    return true;
  }
  window.FaseehLex = {
    state: state,
    lookup: lookup,
    inflected: inflected,
    hasRoot: hasRoot,
    bytes: bytes,
    clear: clear,
    download: download,
    base: BASE
  };
})();
/* فصيح ٦٫٥ — ١٢٤/١٢٥: التركيزُ والحوار.
   العلّة: بعدَ فتحِ حوارٍ يبقى التركيزُ على BODY، وتبقى أزرارُ الرئيسيةِ في شجرةِ الوصولِ مع الحوار.
   هذه الوحدةُ تنقلُ التركيزَ إلى أوّلِ عنصرٍ في الحوار، وتعيدُه عندَ الإغلاق، وتعزلُ الخلفيةَ
   بـ inert و aria-hidden — وتدعمُ تراكبَ الحواراتِ بمكدَّسٍ (١٢٥): لا يُنزَعُ العزلُ إلّا عندَ إغلاقِ آخرِ حوار. */
(function () {
  'use strict';
  if (typeof MutationObserver === 'undefined') return;
  var stack = [];
  /* ١٣٢: هل يعرف هذا الـWebView خصّيصةَ inert؟ (Chrome/WebView 102+).
     إن لم يعرفها فلا عزلَ فعليًّا، فيُحبَسُ التركيزُ بمستمعِ focusin بدلَها. */
  var INERT_OK = false;
  try { INERT_OK = ('inert' in HTMLElement.prototype); } catch (e) { INERT_OK = false; }
  window.FASEEH_INERT_OK = INERT_OK;
  var SKIP = /^(SCRIPT|STYLE|LINK|META|TEMPLATE)$/;
  var lastClicked = null;
  try {
    document.addEventListener('pointerdown', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('button,[href],[tabindex]') : null;
      if (t) lastClicked = t;
    }, true);
  } catch (e) {}
  function isDialog(n) {
    return !!(n && n.nodeType === 1 && n.classList &&
      (n.classList.contains('v5-overlay') || n.classList.contains('st2-ov') ||
       n.classList.contains('onboard-overlay') || n.classList.contains('cert-sheet')));
  }
  /* ١٢٦: لا role="dialog" في التطبيقِ كلِّه — يُضافُ لكلِّ حوارٍ عندَ فتحِه */
  function markDialog(ov) {
    try {
      if (!ov.getAttribute('role')) ov.setAttribute('role', 'dialog');
      ov.setAttribute('aria-modal', 'true');
      if (!ov.hasAttribute('tabindex')) ov.setAttribute('tabindex', '-1');
      /* ٢٢٠: كلُّ حوارٍ له اسمٌ مرتبطٌ بعنوانِه */
      if (!ov.getAttribute('aria-labelledby') && !ov.getAttribute('aria-label')) {
        var _h = ov.querySelector('h1,h2,h3,h4,[role="heading"],.v5-title,.g-prompt-text');
        if (_h) {
          if (!_h.id) _h.id = 'dlgF_' + Math.random().toString(36).slice(2, 8);
          ov.setAttribute('aria-labelledby', _h.id);
        } else {
          var _t2 = String(ov.textContent || '').replace(/\s+/g, ' ').trim();
          ov.setAttribute('aria-label', _t2 ? _t2.slice(0, 40) : 'حوار');
        }
      }
    } catch (e) {}
  }
  function focusables(root) {
    var sel = 'button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])';
    return [].slice.call(root.querySelectorAll(sel)).filter(function (e) {
      if (e.disabled || e.getAttribute('aria-hidden') === 'true') return false;
      if (e.tabIndex < 0) return false;
      try { return e.getClientRects().length > 0; } catch (x) { return true; }
    });
  }
  function isolateNode(n) {
    if (!n.hasAttribute('data-faseeh-bg')) {
      n.setAttribute('data-faseeh-bg', '1');
      n.setAttribute('data-prev-aria', n.getAttribute('aria-hidden') || '');
    }
    try { n.inert = true; } catch (e) {}
    n.setAttribute('aria-hidden', 'true');
  }
  function unisolateNode(n) {
    if (n.getAttribute('data-faseeh-bg') !== '1') return;
    try { n.inert = false; } catch (e) {}
    var prev = n.getAttribute('data-prev-aria') || '';
    if (prev) n.setAttribute('aria-hidden', prev); else n.removeAttribute('aria-hidden');
    n.removeAttribute('data-faseeh-bg');
    n.removeAttribute('data-prev-aria');
  }
  /* ١٢٦: العزلُ بإخوةِ الحوارِ في كلِّ مستوى صعودًا إلى body — لا بأبناءِ body وحدَهم
     (شاشةُ الترحيب مثَلًا داخلَ حاويةِ التطبيقِ لا ابنتٌ مباشرةٌ لـbody) */
  function applyIsolation() {
    try {
      [].slice.call(document.querySelectorAll('[data-faseeh-bg="1"]')).forEach(unisolateNode);
    } catch (e) {}
    if (!stack.length) return;
    var node = stack[stack.length - 1].ov;
    while (node && node !== document.body) {
      var parent = node.parentNode;
      if (!parent) break;
      [].slice.call(parent.children).forEach(function (sib) {
        if (sib === node || SKIP.test(sib.tagName)) return;
        isolateNode(sib);
      });
      node = parent;
    }
  }
  /* ١٣٢: حبسُ التركيزِ حين لا يكونُ inert مدعومًا — لا يخرجُ التركيزُ من الحوار */
  try {
    document.addEventListener('focusin', function (e) {
      if (INERT_OK || !stack.length) return;
      var ov = stack[stack.length - 1].ov;
      if (!ov || !ov.isConnected || ov.contains(e.target)) return;
      var f = focusables(ov);
      try { if (f.length) f[0].focus(); else ov.focus(); } catch (x) {}
    }, true);
  } catch (e) {}
  function open(ov) {
    if (ov.getAttribute('data-faseeh-focus') === '1') return;
    ov.setAttribute('data-faseeh-focus', '1');
    var prev = null;
    try { prev = document.activeElement; } catch (e) { prev = null; }
    if (!prev || prev === document.body) prev = lastClicked;
    /* ١٢٦ (C-05): مرجعُ الرجوعِ هو الزرُّ الذي فُتِحَ منه الحوار، لا «✕» داخلَه */
    var opener = lastClicked;
    if (prev && ov.contains(prev)) prev = opener;
    markDialog(ov);
    stack.push({ ov: ov, prev: prev, opener: opener });
    applyIsolation();
    var f = focusables(ov);
    if (f.length) {
      try { f[0].focus(); } catch (e) {}
    } else {
      try { ov.setAttribute('tabindex', '-1'); ov.focus(); } catch (e) {}
    }
  }
  function close(ov) {
    var idx = -1;
    for (var i = stack.length - 1; i >= 0; i--) { if (stack[i].ov === ov) { idx = i; break; } }
    if (idx < 0) return;
    var entry = stack.splice(idx, 1)[0];
    ov.removeAttribute('data-faseeh-focus');
    applyIsolation(); /* العزلُ يبقى ما دامَ في المكدَّسِ حوارٌ آخر */
    var back = stack.length ? stack[stack.length - 1].ov : null;
    if (back) {
      var fb = focusables(back);
      if (fb.length) { try { fb[0].focus(); } catch (e) {} }
      return;
    }
    if (entry.prev && document.contains(entry.prev)) {
      try { entry.prev.focus(); } catch (e) {}
    }
  }
  var mo = new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      [].forEach.call(m.addedNodes, function (n) {
        if (isDialog(n)) open(n);
      });
      [].forEach.call(m.removedNodes, function (n) {
        if (isDialog(n)) close(n);
      });
    });
  });
  function start() {
    mo.observe(document.body, { childList: true });
    /* ١٢٦: حوارٌ موجودٌ قبلَ بدءِ المراقبِ (شاشةُ الترحيب) يُعالَجُ الآن */
    try {
      [].slice.call(document.body.children).forEach(function (n) {
        if (isDialog(n)) open(n);
      });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

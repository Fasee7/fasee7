function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* ============================================================
   فَصِيح — طَبَقَةُ الواجهةِ الإضافية (V5 UI Layer)
   تدمج: شاشة العمر • الحسابات • الموسيقى • القصص • الإملاء
   التحدي اليومي • الشهادات • لوحة الصدارة • الوضع الليلي
   ============================================================ */
(function () {
  'use strict';

  function arNumV5(v) {
    return String(v == null ? '' : v).replace(/[0-9]/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[+d];
    });
  }
  var A = window.FaseehAccounts,
    M = window.FaseehMusic,
    X = window.FaseehExtras,
    FQF = window.FaseehQuestionFactory;

  // ترحيلٌ لمرة واحدة (بند ٨): عند استبدال البنك النهائي (٤٨٢٦) يُصفَّر عدّادُ الأسئلةِ المُجابَةِ
  // مع الحفاظِ الكاملِ على الحساباتِ والنقاطِ والإعدادات.
  try {
    if (!localStorage.getItem('faseeh_bank_reset_4826_v1')) {
      // الكتابةُ في الملفاتِ الحقيقيةِ عبرَ A.get — نسخُ listِ المشتقَّةُ تُهْمَلُ (تدقيقُ #5)
      (A.list() || []).forEach(function (pr) {
        var real = A.get(pr.id);
        if (real) {
          real.seenQuestionIds = {};
          real.seenAt = {};
          real.srsQueue = [];
        }
      });
      A.update(function () {});
      localStorage.setItem('faseeh_bank_reset_4826_v1', '1');
    }
  } catch (e) {}

  /* ---------- أدوات ---------- */
  function el(html) {
    // تدقيقٌ حرج: firstChild كان يُسقِطُ كلَّ جذرٍ بعدَ الأوّل (قالبٌ ذو جذرين ⇒ زرٌّ مفقود ⇒ TypeError).
    // الآن: جذرٌ واحد ⇒ العنصرُ نفسُه (السلوكُ القديم)، وأكثرُ من جذرٍ ⇒ قطعةٌ تحملُ الأبناءَ كلَّهم.
    var t = document.createElement('template');
    t.innerHTML = String(html == null ? '' : html).trim();
    var kids = t.content.children;
    if (kids.length <= 1) return t.content.firstElementChild || t.content.firstChild;
    return t.content;
  }
  var OPT_LETTERS = ['أ', 'ب', 'ج', 'د', 'ه', 'و'];
  function stripBakedLetter(t) {
    return String(t || '').replace(/^\s*[\u0621-\u064A]\)\s*/, '');
  }
  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  /* تاريخٌ عربيٌّ هنديّ من ISO: «٢٠٢٦-١٢-١٧» ← «١٧ ديسمبر ٢٠٢٦» */
  var __AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function arDate(iso) {
    try {
      var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!m) return String(iso || '');
      var y = m[1].replace(/[0-9]/g, function (c) {
        return '٠١٢٣٤٥٦٧٨٩'[+c];
      });
      var d = String(+m[3]).replace(/[0-9]/g, function (c) {
        return '٠١٢٣٤٥٦٧٨٩'[+c];
      });
      return d + ' ' + __AR_MONTHS[+m[2] - 1] + ' ' + y;
    } catch (e) {
      return String(iso || '');
    }
  }
  window.FaseehArDate = arDate;

  /* ---------- الوضع الليلي ---------- */
  /* مصدرٌ واحدٌ للوضعِ الليليِّ: إعدادُ التطبيقِ (ليلي/فاتح/تلقائي)، ولوحةُ المفاتيحِ تتبعُهُ. */
  function systemPrefersNight() {
    try {
      return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e) {
      return false;
    }
  }
  function resolveNight(theme) {
    if (theme === 'night') return true;
    if (theme === 'light') return false;
    return systemPrefersNight(); /* 'auto' أو قيمةٌ غيرُ معروفة */
  }
  function applyTheme(theme) {
    var night = resolveNight(theme);
    window.FASEEH_NIGHT = night;
    document.documentElement.classList.toggle('night', night);
    /* لوحةُ المفاتيحِ (الويبُ والخدمةُ الأصليّةُ) تتبعُ إعدادَ التطبيقِ لا العكس */
    if (window.FaseehSetKbMode) {
      try {
        window.FaseehSetKbMode(theme === 'night' ? 'dark' : theme === 'light' ? 'light' : 'auto');
      } catch (e) {}
    }
    if (window.FaseehApplyKbTheme) try {
      window.FaseehApplyKbTheme();
    } catch (e) {}
    /* إعلامُ الأوراقِ المبنيّةِ بأنماطٍ مضمَّنةٍ (مثل ورقةِ المستويات) لتُعيدَ رسمَها فورًا */
    try {
      document.dispatchEvent(new CustomEvent('faseeh:theme', {
        detail: {
          night: night
        }
      }));
    } catch (e) {}
  }
  window.FaseehNightActive = function () {
    return !!window.FASEEH_NIGHT;
  };
  window.FaseehSetAppTheme = function (theme) {
    A.update(function (prof) {
      prof.theme = theme;
    });
    applyTheme(theme);
    var btn = document.getElementById('nightToggleBtn');
    if (btn) window.FaseehSetNightIcon(btn, resolveNight(theme));
  };
  /* مستمعٌ واحدٌ فقط لتغيُّرِ وضعِ النظامِ، ولا يُطبِّقُ شيئًا إلّا حينَ يكونُ إعدادُ التطبيقِ «تلقائي». */
  (function watchSystemTheme() {
    try {
      var mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
      if (!mq) return;
      var onChange = function onChange() {
        var t = 'auto';
        try {
          t = (A.active() || {}).theme || 'auto';
        } catch (e) {
          return;
        }
        if (t !== 'night' && t !== 'light') applyTheme('auto');
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);else if (mq.addListener) mq.addListener(onChange);
    } catch (e) {}
  })();
  function toggleNight() {
    var p = A.active();
    var next = resolveNight(p.theme) ? 'light' : 'night';
    A.update(function (prof) {
      prof.theme = next;
    });
    applyTheme(next);
    var btn = document.getElementById('nightToggleBtn');
    if (btn) window.FaseehSetNightIcon(btn, next === 'night');
    toast(next === 'night' ? '🌙 تم تفعيل الوضع الداكن' : '☀️ تم تفعيل الوضع النهاري');
  }

  /* ============================================================
     شاشة اختيار المرحلة العمرية (٩ فأكثر) — قبل البدء
     ============================================================ */
  /* أيقوناتُ المراحلِ العُمْرِيَّةِ: SVG مضمَّنٌ بدل الإيموجي — لا يعتمدُ على خطِّ إيموجي في الجهازِ
     (كانَ 🌱 U+1F331 و📚 U+1F4DA يظهرانِ مربّعًا فارغًا حينَ لا يغطّيهما خطُّ النظام). */
  var AGE_ICONS = {
    t13: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a10 10 0 1 0 20 0"/><path d="M12 19a10 10 0 0 1 10 -10"/><path d="M2 9a10 10 0 0 1 10 10"/><path d="M12 4a9.7 9.7 0 0 1 2.99 7.5"/><path d="M9.01 11.5a9.7 9.7 0 0 1 2.99 -7.5"/></svg>',
    t18: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 9l-10 -4l-10 4l10 4l10 -4v6"/><path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4"/></svg>',
    t25: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M9 4m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M5 8h4"/><path d="M9 16h4"/><path d="M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041z"/><path d="M14 9l4 -1"/><path d="M16 16l3.923 -.98"/></svg>',
    tpro: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6l4 6l5 -4l-2 10h-14l-2 -10l5 4z"/></svg>'
  };
  /* ١٢٥: أيقوناتُ الترويسةِ SVG داخليّةٌ بـcurrentColor بدلَ الرموزِ التعبيريّةِ
     (كانت تُعرَضُ مربّعاتٍ فارغةً على أجهزةٍ لا خطَّ إيموجي فيها). */
  /* ١٣٤: أيقونةُ الموسيقى تُعرَّضُ ليعيدَها شريطُ الموسيقى إن مُسِحَت من خارجِ وحدتِه */
  var HDR_ICONS = {
    acc: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    music: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-5"/><path d="M12 8h.01"/></svg>'
  };
  try { window.FASEEH_HDR_ICON_MUSIC = HDR_ICONS.music; } catch (e) {}
  window.FaseehSetNightIcon = function (btn, isNight) {
    if (!btn) return;
    btn.innerHTML = isNight ? HDR_ICONS.sun : HDR_ICONS.moon;
    btn.setAttribute('aria-label', isNight ? 'الوضعُ النهاريّ' : 'الوضعُ الداكن');
    btn.setAttribute('title', isNight ? 'الوضعُ النهاريّ' : 'الوضعُ الداكن');
  };
  function showOnboarding(prefill, onDone) {
    var ov = el("<div class=\"onboard-overlay\">\n      <span class=\"onboard-badge\">فَصِيح • لِمَنْ هُمْ فِي التَّاسِعَةِ فَأَكْثَر</span>\n      <h1>\u0623\u064E\u0647\u0652\u0644\u064B\u0627 \u0628\u0650\u0643\u064E \u0641\u0650\u064A \u062F\u064E\u0627\u0631\u0650 \u0627\u0644\u0641\u064E\u0635\u064E\u0627\u062D\u064E\u0629\u0650</h1>\n      <p class=\"onboard-sub\">اخْتَرْ فِئَتَكَ العُمْرِيَّةَ لِتُلَائِمَكَ النُّصُوصُ وَالمُسَابَقَاتُ وَتَجْرِبَةُ المُحَادَثَةِ. (لِمَنْ هُمْ فِي التَّاسِعَةِ فَأَكْثَر)</p>\n      <div class=\"age-grid\" id=\"ageGrid\"></div>\n      <button class=\"onboard-go\" id=\"ageGo\">ابْدَأْ رِحْلَتَكَ اللُّغَوِيَّةَ \u2190</button>\n      <p class=\"onboard-warn\" id=\"ageWarn\" style=\"display:none\" role=\"alert\">اخْتَرْ فِئَتَكَ العُمْرِيَّةَ أَوَّلًا.</p>\n    </div>");
    /* ١٣٩: لا اختيارَ مسبقًا — الشاشةُ تقولُ «اختر»، والاختيارُ المسبقُ يكذِّبُها.
       والقيمةُ المحفوظةُ عند من اختارَ سابقًا (أو prefill) تبقى كما هي. */
    var _chosen = false;
    try { _chosen = !!localStorage.getItem('faseeh_onboarded_v5'); } catch (e) {}
    var sel = prefill || (_chosen ? A.active().ageTier : '') || '';
    var grid = ov.querySelector('#ageGrid');
    grid.setAttribute('role', 'radiogroup');
    grid.setAttribute('aria-label', '\u0627\u0644\u0641\u0626\u0629 \u0627\u0644\u0639\u0645\u0631\u064a\u0629');
    var _ageCards = [];
    function _ageSelect(c, id) {
      sel = id;
      grid.querySelectorAll('.age-card').forEach(function (x) {
        x.classList.remove('sel');
        x.setAttribute('aria-checked', 'false');
      });
      c.classList.add('sel');
      c.setAttribute('aria-checked', 'true');
      var _w = ov.querySelector('#ageWarn');
      if (_w) _w.style.display = 'none';
    }
    A.AGE_TIERS.forEach(function (t) {
      var c = el("<div class=\"age-card ".concat(t.id === sel ? 'sel' : '', "\" data-id=\"").concat(t.id, "\">\n        <div class=\"ic\">").concat(AGE_ICONS[t.id] || AGE_ICONS.t13, "</div>\n        <div class=\"t\">").concat(t.label, "</div><div class=\"d\">").concat(t.desc, "</div></div>"));
      /* ١١٣: البطاقةُ آخرًا عنصرٌ مُختارٌ حقًّا: دورُ radio وتبويبٌ ولوحةُ مفاتيحٍ */
      c.setAttribute('role', 'radio');
      c.setAttribute('tabindex', '0');
      c.setAttribute('aria-checked', t.id === sel ? 'true' : 'false');
      c.addEventListener('click', function () {
        _ageSelect(c, t.id);
      });
      c.addEventListener('keydown', function (ev) {
        var k = ev.key;
        if (k === 'Enter' || k === ' ' || k === 'Spacebar') {
          ev.preventDefault();
          _ageSelect(c, t.id);
          return;
        }
        if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'ArrowLeft' || k === 'ArrowUp') {
          ev.preventDefault();
          var idx = _ageCards.indexOf(c);
          var dir = k === 'ArrowRight' || k === 'ArrowDown' ? 1 : -1;
          var nx = _ageCards[(idx + dir + _ageCards.length) % _ageCards.length];
          if (nx) {
            nx.focus();
            _ageSelect(nx, nx.getAttribute('data-id'));
          }
        }
      });
      grid.appendChild(c);
      _ageCards.push(c);
    });
    ov.querySelector('#ageGo').addEventListener('click', function () {
      /* ١٣٩: «ابدأ» بلا اختيارٍ: سطرٌ واحدٌ مكانَه، لا نافذةٌ ولا حديثُ اتصال */
      if (!sel) {
        var w = ov.querySelector('#ageWarn');
        if (w) w.style.display = 'block';
        return;
      }
      A.update(function (prof) {
        prof.ageTier = sel;
      });
      _onboardRelease();
      ov.remove();
      try {
        localStorage.setItem('faseeh_onboarded_v5', '1');
      } catch (e) {}
      /* ٦٫٠٠: يُنزَّلُ بنكُ المستوى المختارِ وحدَه — داخلَ التطبيقِ وبلا اتصالٍ بعدَها */
      try {
        if (window.FaseehBankRemote && window.FaseehBankRemote.ensureForTier) {
          window.FaseehBankRemote.ensureForTier(sel);
        }
      } catch (e) {}
      if (onDone) onDone(sel);
    });
    /* ١١٣: حبسُ التركيزِ داخلَ الحوارِ وإعادتُهُ عندَ الإغلاقِ */
    /* ١١٤: دلالةُ الحوارِ مكتوبةٌ في هذا الملفِ نفسِهِ، لا مُضافةً وقتَ العملِ
       (كانتْ تُضافُ وقتًا منْ طبقةِ الإتاحةِ في faseeh-103.js وحدها، فلم تكنْ في الملفِّ المبنيّ) */
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    /* ٢٢٠: العنوانُ صار h2 في ورقةِ الترحيب، فيُطلَبُ الاثنان */
    var _ovTitle = ov.querySelector('h1,h2,h3,[role="heading"]');
    if (_ovTitle) {
      if (!_ovTitle.id) _ovTitle.id = 'onboardTitle';
      ov.setAttribute('aria-labelledby', _ovTitle.id);
    }
    /* ما خلفَ الحوارِ محجوبٌ عنْ قارئِ الشاشةِ حتّى يُغلَق */
    var _ovHidden = [];
    [].slice.call(document.body.children).forEach(function (n) {
      if (n !== ov && n.getAttribute('aria-hidden') === null) {
        n.setAttribute('aria-hidden', 'true');
        _ovHidden.push(n);
      }
    });
    var _prevFocus = document.activeElement;
    function _onboardFocusables() {
      return [].slice.call(ov.querySelectorAll('button, [tabindex="0"], input, select, textarea, a[href]')).filter(function (x) {
        return !x.disabled && x.getAttribute('tabindex') !== '-1' && x.offsetParent !== null;
      });
    }
    function _onboardTrap(ev) {
      if (ev.key !== 'Tab') return;
      var f = _onboardFocusables();
      if (!f.length) return;
      var first = f[0],
        last = f[f.length - 1],
        inside = ov.contains(document.activeElement);
      if (!inside) {
        ev.preventDefault();
        (ev.shiftKey ? last : first).focus();
        return;
      }
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', _onboardTrap, true);
    function _onboardRelease() {
      try {
        document.removeEventListener('keydown', _onboardTrap, true);
      } catch (e) {}
      try {
        _ovHidden.forEach(function (n) {
          n.removeAttribute('aria-hidden');
        });
      } catch (e) {}
      try {
        if (_prevFocus && typeof _prevFocus.focus === 'function') _prevFocus.focus();
      } catch (e) {}
    }
    document.body.appendChild(ov);
    setTimeout(function () {
      try {
        /* ١٣٩: بلا اختيارٍ مسبقٍ لا نُلقي التركيزَ على بطاقةٍ فتُشبه المُختارةَ بحلقةِ تركيز؛
           التركيزُ يذهبُ إلى الشاشةِ نفسِها، والبطاقاتُ تُبلَغُ بـTab كما هي. */
        var _selCard = grid.querySelector('.age-card.sel');
        if (_selCard) { _selCard.focus(); }
        else { ov.setAttribute('tabindex', '-1'); ov.focus(); }
      } catch (e) {}
    }, 0);
  }

  /* ============================================================
     نافذة الحسابات المتعددة + النسخ الاحتياطي
     ============================================================ */
  function openAccounts() {
    var sheet = el("<div class=\"v5-overlay\"><div class=\"v5-sheet\">\n      <button class=\"v5-close\">\u2715</button>\n      <h2>\uD83D\uDC64 \u0627\u0644\u062D\u0650\u0633\u064E\u0627\u0628\u064E\u0627\u062A \u0648\u064E\u0627\u0644\u0646\u064E\u0651\u0633\u0652\u062E</h2>\n      <p class=\"sub\">\u062D\u0633\u0627\u0628\u0627\u062A \u0645\u0633\u062A\u0642\u0644\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 + \u0646\u0633\u062E\u0629 \u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629 \u0639\u0644\u0649 \u062C\u0648\u062C\u0644 \u062F\u0631\u0627\u064A\u0641 (\u0628\u0644\u0627 \u0623\u064A\u0650\u0651 \u0625\u0639\u062F\u0627\u062F).</p>\n      <div id=\"accList\"></div>\n      <div class=\"acc-row\" id=\"accStats\"></div>\n      <button class=\"v5-btn gold\" id=\"accNew\">\u2795 \u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F</button>\n      <div id=\"accCreate\" style=\"display:none;margin-top:10px;\">\n        <input class=\"v5-input\" id=\"accName\" placeholder=\"\u0627\u0633\u0645 \u0627\u0644\u062D\u0633\u0627\u0628\" />\n        <div class=\"avatar-grid\" id=\"accAvatars\"></div>\n        <div id=\"accAge\" style=\"margin:8px 0;font-size:12px;font-weight:800;color:var(--green-800);\"></div>\n        <button class=\"v5-btn green\" id=\"accCreateGo\">\u2705 \u0625\u0646\u0634\u0627\u0621</button>\n        <button class=\"v5-btn ghost\" id=\"accCreateCancel\">\u0625\u0644\u063A\u0627\u0621</button>\n      </div>\n      <div style=\"display:flex;gap:8px;margin-top:10px;\">\n        <button class=\"v5-btn ghost\" id=\"accBackup\" style=\"flex:1;\">\u2601\uFE0F \u0646\u0633\u062E \u0627\u062D\u062A\u064A\u0627\u0637\u064A</button>\n        <button class=\"v5-btn ghost\" id=\"accRestore\" style=\"flex:1;\">\uD83D\uDCE5 \u0627\u0633\u062A\u0639\u0627\u062F\u0629</button>\n      </div>\n      <input type=\"file\" id=\"accFile\" accept=\"application/json\" style=\"display:none;\" />\n      <button class=\"v5-btn ghost\" id=\"accFirebase\" style=\"margin-top:8px;\">\uD83D\uDD25 \u0625\u0639\u062F\u0627\u062F \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0633\u062D\u0627\u0628\u064A\u0629 (\u0641\u0627\u064A\u0631\u0628\u064A\u0633)</button>\n    </div></div>");
    document.body.appendChild(sheet);
    var close = function close() {
      return sheet.remove();
    };
    sheet.querySelector('.v5-close').addEventListener('click', close);
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) close();
    });
    function render() {
      var list = sheet.querySelector('#accList');
      clear(list);
      A.list().forEach(function (p) {
        var c = el("<div class=\"acc-card ".concat(p.id === A.activeId() ? 'active' : '', "\" data-id=\"").concat(p.id, "\">\n          <div class=\"acc-avatar\">").concat(p.avatar, "</div>\n          <div style=\"flex:1;\">\n            <div class=\"acc-name\">").concat(esc(p.name), "</div>\n            <div class=\"acc-meta\">").concat((A.AGE_TIERS.find(function (t) {
          return t.id === p.ageTier;
        }) || A.AGE_TIERS[0] || {
          label: '—'
        }).label.split('\u2022')[0].trim(), " \u2022 ").concat(p.id === A.activeId() ? 'نشط' : 'اضغط للتبديل', "</div>\n          </div></div>"));
        c.addEventListener('click', function () {
          A.switch(p.id);
          var t = A.active().theme;
          applyTheme(t);
          render();
        });
        list.appendChild(c);
      });
      var st = A.active().stats;
      sheet.querySelector('#accStats').innerHTML = "\n        <div class=\"acc-mini\"><b>".concat(st.xp, "</b><span>\u0646\u0642\u0627\u0637</span></div>\n        <div class=\"acc-mini\"><b>").concat(st.bestStreak, "</b><span>\u0623\u0637\u0648\u0644 \u0633\u0644\u0633\u0644\u0629</span></div>\n        <div class=\"acc-mini\"><b>").concat(A.active().certificates.length, "</b><span>\u0634\u0647\u0627\u062F\u0627\u062A</span></div>");
    }
    render();
    sheet.querySelector('#accNew').addEventListener('click', function () {
      sheet.querySelector('#accCreate').style.display = 'block';
      var ag = sheet.querySelector('#accAvatars');
      clear(ag);
      var av = A.AVATARS[0];
      A.AVATARS.forEach(function (a) {
        var b = el("<button class=\"avatar-pick ".concat(a === av ? 'sel' : '', "\">").concat(a, "</button>"));
        b.addEventListener('click', function () {
          av = a;
          ag.querySelectorAll('.avatar-pick').forEach(function (x) {
            return x.classList.remove('sel');
          });
          b.classList.add('sel');
        });
        ag.appendChild(b);
      });
      var ae = sheet.querySelector('#accAge');
      clear(ae);
      var at = 't13';
      A.AGE_TIERS.forEach(function (t) {
        var b = el("<button class=\"music-btns mb ".concat(t.id === at ? 'on' : '', "\" style=\"margin:3px;\">").concat(t.label.split('\u2022')[0].trim(), "</button>"));
        b.addEventListener('click', function () {
          at = t.id;
          ae.querySelectorAll('.mb').forEach(function (x) {
            return x.classList.remove('on');
          });
          b.classList.add('on');
        });
        ae.appendChild(b);
      });
      sheet.querySelector('#accCreateGo').onclick = function () {
        var n = sheet.querySelector('#accName').value.trim() || 'لاعب فصيح';
        A.create(n, av, at);
        applyTheme(A.active().theme);
        render();
        sheet.querySelector('#accCreate').style.display = 'none';
      };
      sheet.querySelector('#accCreateCancel').onclick = function () {
        return sheet.querySelector('#accCreate').style.display = 'none';
      };
    });
    sheet.querySelector('#accBackup').addEventListener('click', function () {
      var r = window.FaseehBackup.backup();
      if (r.method === 'file') toast('📥 تم تنزيل ملف النسخة الاحتياطية');else if (r.method === 'drive') toast('☁️ اختر مكانَ الحفظِ على درايف…');
      // نتيجة Drive تظهر عبر window.onDriveBackupDone
    });
    sheet.querySelector('#accRestore').addEventListener('click', function () {
      if (window.FaseehBackup.isAndroidBridge() && window.AndroidBridge.openDocument) {
        var r = window.FaseehBackup.restore();
        if (r.method === 'drive') toast('☁️ اختر ملفَّ النسخةِ من درايف…');
      } else {
        sheet.querySelector('#accFile').click();
      }
    });
    sheet.querySelector('#accFile').addEventListener('change', /*#__PURE__*/function () {
      var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(e) {
        var f, r, IMP, msg;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              f = e.target.files[0];
              if (f) {
                _context.n = 1;
                break;
              }
              return _context.a(2);
            case 1:
              _context.n = 2;
              return window.FaseehBackup.restoreFromFile(f);
            case 2:
              r = _context.v;
              if (r.ok) {
                applyTheme(A.active().theme);
                toast('✅ تم استيراد الحساب');
                render();
              } else {
                /* لا رمزَ إنجليزيًّا للمستخدم (تدقيقُ لغةٍ ١٧ ديسمبر): تُترجَمُ الأكوادُ، ويُطبعُ الأصلُ في الـconsole */
                IMP = {
                  pick: 'لم يُختَرْ ملفٌّ',
                  not_configured: 'خدمةُ النسخِ الاحتياطيِّ غيرُ مُهيَّأة',
                  bad_bridge_json: 'تعذّرَ قراءةُ ردِّ التطبيق'
                };
                msg = IMP[r.error] || r.error || 'تعذّر الاستيراد';
                if (IMP[r.error]) {
                  try {
                    console.warn('[import]', r.error);
                  } catch (e) {}
                }
                toast('❌ ' + msg);
              }
            case 3:
              return _context.a(2);
          }
        }, _callee);
      }));
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
    sheet.querySelector('#accFirebase').addEventListener('click', function () {
      return openFirebaseCfg(sheet);
    });
  }
  function openFirebaseCfg(parent) {
    var sheet = el("<div class=\"v5-overlay\"><div class=\"v5-sheet firebase-cfg\">\n      <button class=\"v5-close\">\u2715</button>\n      <h2>\uD83D\uDD25 \u0625\u0639\u062F\u0627\u062F \u0641\u0627\u064A\u0631\u0628\u064A\u0633</h2>\n      <p class=\"sub\">\u0623\u062F\u062E\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0634\u0631\u0648\u0639\u0643 (\u0645\u062C\u0627\u0646\u064B\u0627) \u0644\u062A\u0641\u0639\u064A\u0644 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0648\u0641\u0627\u064A\u0631\u0633\u062A\u0648\u0631 \u0648\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0635\u062F\u0627\u0631\u0629 \u0627\u0644\u0633\u062D\u0627\u0628\u064A\u0629. \u0628\u062F\u0648\u0646 \u0625\u0639\u062F\u0627\u062F \u064A\u0628\u0642\u0649 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0645\u062D\u0644\u064A\u064B\u0651\u0627 \u0628\u0627\u0644\u0643\u0627\u0645\u0644.</p>\n      <input class=\"v5-input\" id=\"fbKey\" placeholder=\"\u0645\u0641\u062A\u0627\u062D \u0641\u0627\u064A\u0631\u0628\u064A\u0633\" />\n      <input class=\"v5-input\" id=\"fbProj\" placeholder=\"\u0645\u0639\u0631\u0651\u0641 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 (\u0645\u062B\u0627\u0644: faseeh-app)\" />\n      <input class=\"v5-input\" id=\"fbAuth\" placeholder=\"\u0631\u0627\u0628\u0637 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)\" />\n      <button class=\"v5-btn green\" id=\"fbSave\">\uD83D\uDCBE \u062D\u0641\u0638 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A</button>\n      <p class=\"sub\" style=\"margin-top:10px;\">\uD83D\uDCD6 \u0623\u0646\u0634\u0626 \u0645\u0634\u0631\u0648\u0639\u064B\u0627 \u0645\u062C\u0627\u0646\u064A\u064B\u0651\u0627 \u0645\u0646 \u0644\u0648\u062D\u0629 \u0641\u0627\u064A\u0631\u0628\u064A\u0633\u060C \u062B\u0645 \u0627\u0646\u0633\u062E\u0652 \u0628\u064A\u0627\u0646\u0627\u062A\u0650\u0647 \u0648\u0636\u064E\u0639\u0652\u0647\u0627 \u0647\u0646\u0627.</p>\n    </div></div>");
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', function () {
      return sheet.remove();
    });
    var cfg = window.FaseehCloud.cfg || {};
    sheet.querySelector('#fbKey').value = cfg.apiKey || '';
    sheet.querySelector('#fbProj').value = cfg.projectId || '';
    sheet.querySelector('#fbAuth').value = cfg.authUrl || '';
    sheet.querySelector('#fbSave').addEventListener('click', function () {
      window.FaseehCloud.saveConfig({
        apiKey: sheet.querySelector('#fbKey').value.trim(),
        projectId: sheet.querySelector('#fbProj').value.trim(),
        authUrl: sheet.querySelector('#fbAuth').value.trim()
      });
      toast(window.FaseehCloud.isConfigured() ? '✅ تم حفظ إعدادات فايربيس' : '⚠️ أدخل المفتاح ومعرّف المشروع');
      setTimeout(function () {
        return sheet.remove();
      }, 900);
    });
  }

  /* ============================================================
     درج الموسيقى (٣ أنماط + موسيقتي)
     ============================================================ */
  function openMusic() {
    var sheet = el("<div class=\"v5-overlay\"><div class=\"v5-sheet\">\n      <button class=\"v5-close\">\u2715</button>\n      <h2>\uD83C\uDFB5 \u0645\u064E\u0634\u0652\u063A\u0650\u0651\u0644\u064F \u0627\u0644\u0645\u064F\u0648\u0633\u0650\u064A\u0642\u064E\u0649</h2>\n      <p class=\"sub\">\u0661\u0662 \u0645\u0642\u0637\u0648\u0639\u0629\u064B \u062D\u0642\u064A\u0642\u064A\u0629\u064B \u0645\u062E\u062A\u0627\u0631\u0629\u064B \u0628\u0639\u0646\u0627\u064A\u0629 (\u0645\u0646 \u062F\u0642\u064A\u0642\u0629 \u0648\u0664\u0665 \u062B\u0627\u0646\u064A\u0629 \u0625\u0644\u0649 \u0623\u0631\u0628\u0639 \u062F\u0642\u0627\u0626\u0642 \u0648\u0662\u0665 \u062B\u0627\u0646\u064A\u0629) \u2014 \u062D\u0645\u0627\u0633\u064A\u0629 \u2022 \u0647\u0627\u062F\u0626\u0629 \u2022 \u0637\u0631\u0628\u064A\u0629 \u2022 \u0635\u0648\u0641\u064A\u0629 \u2022 \u0623\u0646\u062F\u0644\u0633\u064A\u0629 \u2022 \u062E\u0644\u064A\u062C\u064A\u0629. \u0631\u062E\u0635\u0629 \u062D\u0631\u0629 \u0644\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u062A\u062C\u0627\u0631\u064A \u0628\u0644\u0627 \u0625\u0633\u0646\u0627\u062F (Mixkit).</p>\n      <div class=\"music-tabs\" id=\"musicTabs\"></div>\n      <p class=\"sub\" id=\"musicOffline\" style=\"display:none;margin:8px 0;\">🎧 المقطوعاتُ تُنزَّلُ مرَّةً واحدةً وتحتاجُ اتصالًا في أوَّلِ مرَّةٍ.</p><div class=\"track-list\" id=\"trackList\"></div>\n      <div class=\"music-status\" id=\"mStatus\" style=\"min-height:18px;font-size:12px;line-height:1.8;margin:6px 2px 0;\"></div>\n      <div class=\"music-ctrl\">\n        <button id=\"mPrev\">\u23EE</button>\n        <button id=\"mPlay\">\u23EF</button>\n        <button id=\"mNext\">\u23ED</button>\n        <input type=\"range\" min=\"0\" max=\"1\" step=\"0.01\" value=\"".concat(M.volume, "\" id=\"mVol\" />\n      </div>\n      <div class=\"music-btns\">\n        <button class=\"mb ").concat(M.loop ? 'on' : '', "\" id=\"mLoop\">\uD83D\uDD01 \u062A\u0643\u0631\u0627\u0631</button>\n        <button class=\"mb ").concat(M.shuffle ? 'on' : '', "\" id=\"mShuffle\">\uD83D\uDD00 \u0639\u0634\u0648\u0627\u0626\u064A</button>\n        <button class=\"mb\" id=\"mStop\">\u23F9 \u0625\u064A\u0642\u0627\u0641</button>\n      </div>\n      <div style=\"margin-top:14px;background:var(--paper2);border:1.5px solid var(--line);border-radius:14px;padding:12px;\">\n        <div style=\"font-weight:900;font-size:13px;margin-bottom:6px;\">\uD83D\uDCBE \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0627\u0644\u0645\u0646\u0632\u064E\u0651\u0644\u0629</div>\n        <p class=\"sub\" id=\"musicCacheSize\" style=\"margin:0 0 8px;\">\u062D\u062C\u0645 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0627\u0644\u0645\u0646\u0632\u064E\u0651\u0644\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643: \u0644\u0627 \u0634\u064A\u0621</p>\n        <button class=\"mb\" id=\"musicCacheClear\">\uD83D\uDDD1 \u0645\u0633\u062D\u064F \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0627\u0644\u0645\u0646\u0632\u064E\u0651\u0644\u0629</button>\n      </div>\n      <div style=\"margin-top:14px;background:var(--paper2);border:1.5px solid var(--line);border-radius:14px;padding:12px;\">\n        <div style=\"font-weight:900;font-size:13px;margin-bottom:6px;\">\uD83C\uDFA4 \u0645\u0648\u0633\u064A\u0642\u062A\u064A (\u0645\u0644\u0641\u0627\u062A\u0643 \u0627\u0644\u062E\u0627\u0635\u0629)</div>\n        <p class=\"sub\" style=\"margin:0 0 8px;\">\u0623\u0636\u0641 \u0623\u063A\u0627\u0646\u064A\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629 (\u0623\u0645 \u0643\u0644\u062B\u0648\u0645\u060C \u0641\u0636\u0644 \u0634\u0627\u0643\u0631...) \u0644\u062A\u0639\u0645\u0644 \u0641\u064A \u0627\u0644\u062E\u0644\u0641\u064A\u0629.</p>\n        <input type=\"file\" id=\"myMusic\" accept=\"audio/*\" multiple style=\"display:none;\" /><button class=\"v5-btn ghost\" id=\"myMusicPick\" type=\"button\" style=\"width:100%;\">\uD83C\uDFB5 \u0627\u062E\u062A\u0631\u0652 \u0645\u0644\u0641\u064E\u0651\u0627\u062A\u0650 \u0627\u0644\u0635\u0648\u062A\u0650 \u0645\u0650\u0646\u0652 \u062C\u0647\u0627\u0632\u0650\u0643</button>\n        <div id=\"myMusicList\" style=\"margin-top:8px;\"></div>\n      </div>\n      <div class=\"music-note\">\u0631\u0648\u0627\u0628\u0637 \u0631\u0633\u0645\u064A\u0629: <a href=\"").concat(M.officialLinks().youtube, "\" target=\"_blank\" rel=\"noopener\">YouTube</a> \u2022 <a href=\"").concat(M.officialLinks().anghami, "\" target=\"_blank\" rel=\"noopener\">Anghami</a></div>\n    </div></div>"));
    document.body.appendChild(sheet);
    /* ١٫١٣: أوّلُ استخدامٍ بلا شبكةٍ كانَ يصمتُ بلا كلمةٍ */
    try {
      var offEl = sheet.querySelector('#musicOffline');
      if (offEl && (typeof navigator !== 'undefined' && navigator.onLine === false)) offEl.style.display = '';
    } catch (e) {}
    sheet.querySelector('.v5-close').addEventListener('click', function () {
      return sheet.remove();
    });
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) sheet.remove();
    });

    /* بناء ٥٢: سطرُ حجمِ الموسيقى المنزَّلة + زرُّ المسح */
    (function musicCacheUi() {
      var sizeEl = sheet.querySelector('#musicCacheSize');
      var fmt = function fmt(b) {
        if (!b) return 'لا شيء';
        if (b >= 1048576) return arNumV5(Math.round(b / 104857.6) / 10) + ' م.ب';
        return arNumV5(Math.max(1, Math.round(b / 1024))) + ' ك.ب';
      };
      var paint = function paint() {
        var b = M.cachedBytes ? M.cachedBytes() : 0;
        var n = M.cachedCount ? M.cachedCount() : 0;
        if (sizeEl) sizeEl.textContent = 'حجم الموسيقى المنزَّلة على جهازك: ' + fmt(b) + (n ? ' (' + arNumV5(n) + ' مقطعًا)' : '');
      };
      paint();
      var btn = sheet.querySelector('#musicCacheClear');
      if (btn) btn.addEventListener('click', function () {
        try {
          M.clearCache();
        } catch (e) {}
        paint();
        try {
          if (typeof window.toast === 'function') window.toast('مُسحت الموسيقى المنزَّلة من جهازك');
        } catch (e) {}
      });
    })();
    var catKeys = Object.keys(M.CATS);
    var tabs = sheet.querySelector('#musicTabs');
    function drawTabs(active) {
      clear(tabs);
      catKeys.forEach(function (k) {
        var b = el("<button class=\"music-tab ".concat(k === active ? 'active' : '', "\" style=\"").concat(k === active ? 'background:' + M.CATS[k].color : '', "\">").concat(M.CATS[k].label, "</button>"));
        b.addEventListener('click', function () {
          drawTabs(k);
          drawTracks(k);
        });
        tabs.appendChild(b);
      });
    }
    function drawTracks(cat) {
      var list = sheet.querySelector('#trackList');
      clear(list);
      M.TRACKS.filter(function (t) {
        return t.cat === cat;
      }).forEach(function (t) {
        var cur = M.current && M.mode === 'builtin' && M.current.id === t.id;
        /* ١٫٢٠: مقطوعةٌ بلا ملفٍّ مشحونٍ ولا منزَّلٍ لا يُعرض لها زرُّ تشغيلٍ يُشغّلُ بديلًا باسمها.
           يُعرض بدلًا منه زرُّ تنزيلٍ صريح، ولا يُسمع شيءٌ حتى يصلَ الملفُّ. */
        var ready = !M.isReady || M.isReady(t.id);
        if (!ready) {
          var dlRow = el("<div class=\"track-item dl-only\">\n            <button class=\"track-dl\" type=\"button\">⬇ تُنزَّل عند الطلب</button>\n            <div class=\"track-info\"><b>".concat(esc(t.name), "</b></div></div>"));
          dlRow.querySelector('.track-dl').addEventListener('click', function () {
            var b = dlRow.querySelector('.track-dl');
            if (b) { b.disabled = true; b.textContent = '… تُنزَّل'; }
            M.download(t.id, function (ok) {
              drawTracks(cat);
              try { if (typeof window.toast === 'function') window.toast(ok ? 'نزلت المقطوعة — اضغطْ ▶ لتسمعَها' : 'تعذّر تنزيلُ المقطوعة'); } catch (e) {}
            });
          });
          list.appendChild(dlRow);
          return;
        }
        var st = M.status();
        var glyph = cur ? (st.error ? '▶' : (st.playing ? '⏸' : (st.loading ? '⏳' : '▶'))) : '▶';
        var row = el("<div class=\"track-item ".concat(cur ? 'playing' : '', "\">\n          <button class=\"track-play\">").concat(glyph, "</button>\n          <div class=\"track-info\"><b>").concat(t.name, "</b></div></div>"));
        row.querySelector('.track-play').addEventListener('click', function () {
          M.play(t.id);
          drawTracks(cat);
        });
        list.appendChild(row);
      });
    }
    drawTabs('hama');
    drawTracks('hama');
    sheet.querySelector('#mPrev').addEventListener('click', function () {
      return M.prev();
    });
    sheet.querySelector('#mNext').addEventListener('click', function () {
      return M.next();
    });
    sheet.querySelector('#mPlay').addEventListener('click', function () {
      return M.togglePlay();
    });
    sheet.querySelector('#mVol').addEventListener('input', function (e) {
      return M.setVolume(+e.target.value);
    });
    sheet.querySelector('#mLoop').addEventListener('click', function (e) {
      M.setLoop(!M.loop);
      e.target.classList.toggle('on', M.loop);
    });
    sheet.querySelector('#mShuffle').addEventListener('click', function (e) {
      M.setShuffle(!M.shuffle);
      e.target.classList.toggle('on', M.shuffle);
    });
    sheet.querySelector('#mStop').addEventListener('click', function () {
      return M.stop();
    });
    try {
      var pickBtn = sheet.querySelector('#myMusicPick');
      var fileIn = sheet.querySelector('#myMusic');
      if (pickBtn && fileIn) pickBtn.addEventListener('click', function () { fileIn.click(); });
    } catch (e) {}
    sheet.querySelector('#myMusic').addEventListener('change', function (e) {
      var n = M.addLocalFiles(e.target.files);
      var ml = sheet.querySelector('#myMusicList');
      /* كانَ يُضافُ إلى القائمةِ بلا تفريغٍ فتتراكمُ مع كلِّ إضافةٍ (عيبٌ من مراجعةِ ١٧ ديسمبر) */
      while (ml.firstChild) ml.removeChild(ml.firstChild);
      M.userTracks.forEach(function (t, i) {
        var r = el("<div class=\"track-item\"><button class=\"track-play\">\u25B6</button><div class=\"track-info\"><b>".concat(esc(t.name), "</b><span>\u0645\u0648\u0633\u064A\u0642\u062A\u064A</span></div></div>"));
        r.querySelector('.track-play').addEventListener('click', function () {
          return M.playUser(i);
        });
        ml.appendChild(r);
      });
      if (n) toast('🎤 تمت إضافة ' + n + ' من الملفات');
    });
    M.onState = function () {
      var cur = M.current && M.mode === 'builtin' ? M.TRACKS.find(function (t) {
        return t.id === M.current.id;
      }) : null;
      if (cur) drawTracks(cur.cat);
      var st = M.status();
      var line = sheet.querySelector('#mStatus');
      if (line) {
        if (st.error) { line.style.color = '#9C3B2E'; line.textContent = st.error; }
        else if (st.loading) { line.style.color = '#5A6A60'; line.textContent = 'جارٍ تحميل المقطع…'; }
        else { line.style.color = ''; line.textContent = ''; }
      }
    };
  }

  /* ============================================================
     القصص والمقامات المصوّرة
     ============================================================ */
  function renderStories() {
    var root = document.getElementById('screen-stories');
    if (!root) return;
    /* ٦٫٠٣ (قرارُ المالك): القارئُ القديمُ ذو الأسئلةِ أُزيلَ نهائيًّا — لا رجوعَ إليه تحتَ أيِّ حال.
       إن لم تصل stories.json فعرضُ حالةِ تحميلٍ صريحةٍ وإعادةِ محاولة، لا قارئًا بديلًا. */
    if (window.FaseehStoriesV2 && FaseehStoriesV2.takeover(root, renderStories._cat)) return;
    clear(root);
    var box = el("<div class=\"v5-sheet\" style=\"max-width:440px;margin:16px auto;text-align:center;\">\n      <h2 style=\"margin:0 0 8px;\">\uD83D\uDCD6 \u0627\u0644\u0642\u0635\u0635\u064F \u0648\u0627\u0644\u0645\u0642\u0627\u0645\u0627\u062A\u064F \u0627\u0644\u0623\u062F\u0628\u064A\u0629</h2>\n      <p class=\"sub\" id=\"stLoadMsg\" role=\"status\" aria-live=\"polite\">\u062C\u0627\u0631\u064D \u062C\u0644\u0628\u064F \u0627\u0644\u0642\u0635\u0635\u2026\u2026</p>\n      <button class=\"v5-btn green\" id=\"stRetry\">\u0625\u0639\u0627\u062F\u0629\u064F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629</button></div>");
    root.appendChild(box);
    var msg = box.querySelector('#stLoadMsg');
    box.querySelector('#stRetry').addEventListener('click', function () {
      msg.textContent = 'جارٍ جلبُ القصص……';
      try {
        if (window.FaseehStoriesV2 && FaseehStoriesV2.boot) FaseehStoriesV2.boot();
      } catch (e) {}
      setTimeout(function () {
        if (msg.isConnected && !document.querySelector('.st2-ov') && !document.querySelector('#screen-stories .st2-head')) msg.textContent = 'تعذّر فتحُ القصص. أعِدِ المحاولة.';
      }, 4000);
    });
  }
  window.FaseehRenderStories = renderStories;

  /* ============================================================
     الإملاء الصوتي
     ============================================================ */
  function openDictation() {
    var sheet = el("<div class=\"v5-overlay\"><div class=\"v5-sheet\">\n      <button class=\"v5-close\">\u2715</button><h2>\uD83C\uDFA7 \u0627\u0644\u0625\u0645\u0644\u0627\u0621 \u0627\u0644\u0635\u0648\u062A\u064A</h2>\n      <p class=\"sub\">\u0627\u0633\u062A\u0645\u0639 \u062B\u0645 \u0627\u0643\u062A\u0628 \u0627\u0644\u0643\u0644\u0645\u0629/\u0627\u0644\u062C\u0645\u0644\u0629 \u0628\u062F\u0642\u0651\u0629 (\u0627\u0644\u0647\u0645\u0632\u0629\u060C \u0627\u0644\u062A\u0627\u0621 \u0627\u0644\u0645\u0631\u0628\u0648\u0637\u0629\u060C \u0627\u0644\u062A\u0634\u0643\u064A\u0644).</p>\n      <div id=\"dictBody\"></div></div></div>");
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', function () {
      return sheet.remove();
    });
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) sheet.remove();
    });
    var idx = 0;
    var items = X.DICTATION_WORDS.concat(X.DICTATION_SENTENCES);
    function norm(s) {
      /* ١٢١: كانَ التطبيعُ يُسقِطُ الهمزةَ فيُقبَلُ «مومن» بدلَ «مؤمن». الإملاءُ اختبارُ رسمٍ:
         يُجرَّدُ التشكيلُ والفراغُ وحدَهما، ويبقى فرقُ الهمزةِ والتاءِ المربوطةِ والألفِ المقصورة. */
      return (s || '').replace(/[\u064B-\u0652\u0670\u0640\s]/g, '');
    }
    function draw() {
      var body = sheet.querySelector('#dictBody');
      clear(body);
      var it = items[idx % items.length];
      var isSentence = it.indexOf(' ') >= 0;
      var card = el("<div class=\"dict-card\">\n        <button class=\"track-play\" id=\"dListen\" style=\"width:100%;border-radius:11px;margin-bottom:8px;font-size:14px;\">\uD83D\uDD0A \u0627\u0633\u062A\u0645\u0639 (\u0639\u0627\u062F\u064A)</button>\n        <button class=\"track-play\" id=\"dSlow\" style=\"width:100%;border-radius:11px;margin-bottom:10px;font-size:13px;background:var(--green-700);\">\uD83D\uDC22 \u0627\u0633\u062A\u0645\u0639 \u0628\u0628\u0637\u0621</button>\n        ".concat(isSentence ? "<div class=\"dict-word\" style=\"font-size:20px;\">(\u062C\u0645\u0644\u0629)</div>" : "<div class=\"dict-word\">\u061F\u061F\u061F</div>", "\n        <input class=\"dict-input\" id=\"dInput\" placeholder=\"\u0627\u0643\u062A\u0628 \u0647\u0646\u0627...\" dir=\"rtl\" />\n        <button class=\"v5-btn gold\" id=\"dCheck\" style=\"margin-top:10px;\">\u2705 \u062A\u062D\u0642\u0651\u0642</button>\n        <div id=\"dGrade\" class=\"dict-grade\"></div>\n        <button class=\"v5-btn ghost\" id=\"dNext\" style=\"margin-top:6px;\">\u0627\u0644\u062A\u0627\u0644\u064A \u2190</button>\n      \n      </div>"));
      body.appendChild(card);
      card.querySelector('#dListen').addEventListener('click', function () {
        return X.speak(it, 0.95);
      });
      card.querySelector('#dSlow').addEventListener('click', function () {
        return X.speak(it, 0.55);
      });
      card.querySelector('#dCheck').addEventListener('click', function () {
        var v = card.querySelector('#dInput').value;
        var ok = norm(v) === norm(it);
        var grade = card.querySelector('#dGrade');
        if (ok) {
          A.update(function (p) {
            p.stats.xp += 15;
          });
          /* ١١٦: إملاءٌ صحيحٌ = إجابةٌ صحيحةٌ في عدّادِ المقام */
          try { if (window.FaseehGamesState && window.FaseehGamesState.bumpCorrect) window.FaseehGamesState.bumpCorrect(1); } catch (e) {}
          grade.style.color = 'var(--correct)';
          grade.textContent = '✅ إملاء صحيح! +١٥ نقطة';
          X.speak('أحسنت، إملاء صحيح');
        } else {
          grade.style.color = 'var(--red)';
          grade.innerHTML = '❌ الصواب: <b>' + esc(it) + '</b><br>انتبه للهمزة والتاء المربوطة والتشكيل.';
          A.recordResult('imla', 'dict_' + idx, false, null, it);
        }
      });
      card.querySelector('#dNext').addEventListener('click', function () {
        idx++;
        draw();
      });
    }
    draw();
  }

  /* ============================================================
     التحدي اليومي
     ============================================================ */
  function openDaily() {
    var chal = X.getDailyChallenge();
    /* ١٦٦: بطاقةٌ تعِدُ بثلاثةِ أسئلةٍ ثمّ تفشلُ أسوأُ من غيابِها — لا تُفتَحُ ورقةٌ بلا أسئلة */
    if (!chal || !Array.isArray(chal.questions) || !chal.questions.length) {
      try { toast('لا أسئلةَ متاحةً لتحدّي اليومِ في مستواك — جرّبْ لعبةً من الميدان'); } catch (e) {}
      return;
    }
    var sheet = el("<div class=\"v5-overlay\"><div class=\"v5-sheet\">\n      <button class=\"v5-close\">\u2715</button><h2>\uD83D\uDD25 \u0627\u0644\u062A\u062D\u062F\u064A \u0627\u0644\u064A\u0648\u0645\u064A</h2>\n      <p class=\"sub\">".concat(arDate(chal.date), " \u2014 \u0663 \u0623\u0633\u0626\u0644\u0629 \u0645\u0646 \u0639\u0644\u0648\u0645 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0645\u062E\u062A\u0644\u0641\u0629. \u0623\u0643\u0645\u0644\u0647\u0627 \u0644\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0633\u0644\u0633\u0644\u062A\u0643!</p>\n      <div id=\"dailyBody\"></div></div></div>"));
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', function () {
      return sheet.remove();
    });
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) sheet.remove();
    });
    // بوابةُ اليومِ المنتهي: التحديُ المُنجَزُ لا يُكرَّرُ ولا تُمنَحُ نقاطُهُ مرَّةً ثانيةً — تُعرَضُ النتيجةُ السابقةُ مع قصِّ النقاطِ إلى [0, الكلِّ]
    // (الاكتشافُ للمدقِّقِ المستقلِّ، وتنفيذُ الشاشةِ متبنًّى من شجرةِ التدقيقِ 5.19 — الجولةُ السادسةُ)
    if (chal.done) {
      var prev = A.active();
      var total = Array.isArray(chal.questions) ? chal.questions.length : 0;
      var prevScore = Math.max(0, Math.min(Number(chal.score) || 0, total));
      var streak = prev.daily && Number(prev.daily.streak) || 0;
      var done = el("<div class=\"cert-wrap\"><h2 style=\"color:var(--green-800)\">\u2705 \u0623\u0646\u062C\u0632\u062A\u064E \u062A\u062D\u062F\u064A \u0627\u0644\u064A\u0648\u0645</h2>\n        <p class=\"sub\">عُدْ غَدًا لِتَحَدٍّ جَدِيدٍ؛ إِعَادَةُ اللَّعِبِ \u0644\u0627 \u062A\u064F\u0636\u064A\u0641\u064F \u0646\u0642\u0627\u0637\u064B\u0627 \u0648\u0644\u0627 \u062A\u064F\u063A\u064A\u0651\u0631\u064F \u0633\u0644\u0633\u0644\u062A\u0643.</p>\n        <div class=\"acc-row\"><div class=\"acc-mini\"><b>".concat(arNumV5(prevScore), "/").concat(arNumV5(total), "</b><span>\u0635\u062D\u064A\u062D</span></div><div class=\"acc-mini\"><b dir=\"ltr\">").concat(streak, "</b><span>\u0633\u0644\u0633\u0644\u0629 \u0623\u064A\u0627\u0645</span></div></div>\n        <button class=\"v5-btn green\" id=\"dDone\">\u062A\u0645</button></div>"));
      sheet.querySelector('#dailyBody').appendChild(done);
      done.querySelector('#dDone').addEventListener('click', function () {
        return sheet.remove();
      });
      return;
    }
    var qi = 0,
      score = 0;
    // مجموعةٌ واحدةٌ تضمُّ المعرّفاتِ وبصماتِ النصوصِ معًا (seenPrompts) — كان getSeen يرى المعرّفاتِ فقط
    var seenD = A.getSeenSet ? A.getSeenSet() : new Set(A.getSeen('daily'));
    var qs = chal.questions.map(function (id, i) {
      var g = chal.gameIds[i];
      var pool = FQF.buildPool(g);
      // لا يُعرَضُ سؤالٌ عُرضَ من قبل — يُستبدَلُ بغيرِ معروضٍ من البركةِ نفسها
      var notSeen = function notSeen(q) {
        return !seenD.has(q.id) && !(A.promptKey && seenD.has(A.promptKey(q)));
      };
      return pool.find(function (q) {
        return q.id === id && notSeen(q);
      }) || pool.find(notSeen) || pool.find(function (q) {
        return q.id === id;
      }) || pool[0];
    }).filter(Boolean);
    if (!qs.length) {
      // حمايةٌ أخيرة: لا 0/0 ولا NaN أبدًا — رسالةٌ واضحةٌ (تدقيقُ #1 الحرج)
      sheet.querySelector('#dailyBody').innerHTML = '<div style="text-align:center;padding:26px 8px;font-size:14.5px;font-weight:800;color:var(--muted);">تعذَّرَ تحميلُ أسئلةِ اليوم — أعدْ فتحَ التحدي لاحقًا 🔄</div>';
      return;
    }
    function draw() {
      var body = sheet.querySelector('#dailyBody');
      clear(body);
      if (qi >= qs.length) {
        finish();
        return;
      }
      var q = qs[qi];
      var opts = q.options || [];
      var div = el("<div class=\"story-q\"><div class=\"pq\"><span>".concat(arNumV5(qi + 1), "/").concat(arNumV5(qs.length), "</span>: ").concat(esc(q.prompt), "</div>\n        <div style=\"margin:8px 0 10px;\"><button class=\"d-report\" title=\"أبلِغْ عن خطأ في السؤال\" style=\"border:1px solid var(--line,#E0E4E7);background:var(--paper2,#fff);color:var(--muted,#5A6A60);border-radius:10px;padding:5px 12px;font-family:inherit;font-size:12px;font-weight:800;cursor:pointer;\">\u2691 \u0623\u0628\u0644\u063A \u0639\u0646 \u062E\u0637\u0623</button></div>\n        ").concat(opts.map(function (o, i) {
        return "<button class=\"story-opt\" data-i=\"".concat(i, "\" aria-label=\"خيار ").concat(OPT_LETTERS[i] || '', ": ").concat(esc(stripBakedLetter(o)), "\"><b>").concat(OPT_LETTERS[i] || '', "</b> ").concat(esc(stripBakedLetter(o)), "</button>");
      }).join(''), "</div>"));
      body.appendChild(div);
      /* ٦٫٠٣٫٥ (بندُ المراجع ٥): زرُّ الإبلاغِ يُربط فورَ الرسمِ لا بعدَ الإجابة */
      (function bindReport() {
        var rep = div.querySelector('.d-report');
        if (!rep) return;
        if (window.FaseehReport && FaseehReport.alreadySent(q.id)) {
          rep.textContent = '✓ أُرسل';
          rep.disabled = true;
          return;
        }
        rep.addEventListener('click', function (ev) {
          ev.stopPropagation();
          if (!window.FaseehReport) return;
          FaseehReport.open({
            id: q.id,
            prompt: q.prompt,
            options: (opts || []).map(function (o) {
              return typeof o === 'string' ? o : o && (o.text || o.label) || '';
            }),
            onDone: function onDone() {
              rep.textContent = '✓ أُرسل';
              rep.disabled = true;
            }
          });
        });
      })();
      div.querySelectorAll('.story-opt').forEach(function (b) {
        return b.addEventListener('click', function () {
          if (div.querySelector('.story-opt.ok')) return;
          var i = +b.dataset.i;
          var ok = i === (typeof q.answer === 'number' ? q.answer : -1);
          if (ok) {
            b.classList.add('ok');
            score++;
          } else {
            b.classList.add('bad');
            if (opts[q.answer]) div.querySelector(".story-opt[data-i=\"".concat(q.answer, "\"]")).classList.add('ok');
          }
          A.markSeen('daily', q.id, A.promptKey ? A.promptKey(q) : null);
          /* ١١٨: كلُّ سؤالٍ يُجابُ في تحدّي اليومِ يُزادُ في عدّادِ المقامِ فورًا لا عندَ النهاية */
          try { if (window.FaseehLocalStats && typeof FaseehLocalStats.answer === 'function') FaseehLocalStats.answer('daily', !!ok); } catch (e) {}
          var fb = el("<div class=\"story-fb\" role=\"status\" aria-live=\"polite\" tabindex=\"-1\"><div style=\"font-size:12px;font-weight:800;padding:8px 11px;border-radius:10px;background:".concat(ok ? 'var(--correct-bg)' : 'var(--red-bg)', ";margin-top:8px;line-height:1.7;\">").concat(esc(q.explain || ''), "</div>\n          <button class=\"v5-btn gold\" style=\"margin-top:9px;\">").concat(qi + 1 < qs.length ? 'التالي ←' : 'عرض النتيجة 🏁', "</button></div>"));
          body.appendChild(fb);
          /* ٢٧٧: تغذيةُ التحدّي اليوميّ الراجعة تُعلَن لقارئِ الشاشة وتستقبلُ التركيز */
          try { fb.focus(); } catch (e) {}
          fb.querySelector('button').addEventListener('click', function () {
            qi++;
            draw();
          });
        });
      });
    }
    function finish() {
      var streak = X.recordDaily(score);
      var pct = qs.length ? Math.round(score / qs.length * 100) : 0; // لا NaN أبدًا (تدقيقُ #1)
      var div = el("<div class=\"cert-wrap\"><h2 style=\"color:var(--green-800)\">\uD83D\uDD25 \u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u062A\u062D\u062F\u064A</h2>\n        <div class=\"acc-row\"><div class=\"acc-mini\"><b>".concat(arNumV5(score), "/").concat(arNumV5(qs.length), "</b><span>\u0635\u062D\u064A\u062D</span></div><div class=\"acc-mini\"><b>").concat(streak, "</b><span>\u0633\u0644\u0633\u0644\u0629 \u0623\u064A\u0627\u0645</span></div></div>\n        <button class=\"v5-btn green\" id=\"dClose\">\u062A\u0645</button></div>"));
      sheet.querySelector('#dailyBody').appendChild(div);
      A.update(function (p) {
        p.stats.xp += score * 25;
      });
      /* ١١٦: كلُّ جوابٍ صحيحٍ في تحدّي اليومِ يُزادُ في عدّادِ المقام */
      try { if (window.FaseehGamesState && window.FaseehGamesState.bumpCorrect) window.FaseehGamesState.bumpCorrect(score); } catch (e) {}
      div.querySelector('#dClose').addEventListener('click', function () {
        return sheet.remove();
      });
    }
    draw();
  }

  /* ============================================================
     شهادات الإتمام
     ============================================================ */
  function openCertificates() {
    var p = A.active();
    var sheet = el("<div class=\"v5-overlay\"><div class=\"v5-sheet\">\n      <button class=\"v5-close\">\u2715</button><h2>\uD83C\uDFC6 \u0634\u0647\u0627\u062F\u0627\u062A \u0627\u0644\u0625\u062A\u0645\u0627\u0645</h2>\n      <p class=\"sub\">أنشِئْ شَهادَةً بِاسْمِكَ وَمَقامِكَ الحالِيِّ لِتَنْزِيلِها أَوْ مُشارَكَتِها.</p>\n      <button class=\"v5-btn gold\" id=\"genCert\">\uD83C\uDFA8 \u062A\u0648\u0644\u064A\u062F \u0634\u0647\u0627\u062F\u0629 \u0628\u0645\u0642\u0627\u0645\u064A \u0627\u0644\u062D\u0627\u0644\u064A</button>\n      <div id=\"certView\" class=\"cert-wrap\" style=\"margin-top:12px;\"></div>\n      <div class=\"section-title\" style=\"margin-top:14px;\"><span>\u0633\u062C\u0644\u064F\u0651 \u0634\u0647\u0627\u062F\u0627\u062A\u0643 (".concat(arNumV5(p.certificates.length), ")</span></div>\n      <div id=\"certLog\"></div>\n    </div></div>"));
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', function () {
      return sheet.remove();
    });
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) sheet.remove();
    });
    var rank = (window.FaseehGamesState && window.FaseehGamesState.rankTitle) ? window.FaseehGamesState.rankTitle() : X.rankFor(0);
    sheet.querySelector('#genCert').addEventListener('click', function () {
      /* ٦٫٠٣٫١٠: لا شهادةَ إتمامٍ لمن لم يُكملْ جولةً — وكانت أرضيةُ ٦٠٪ تُمنحُ بلا استحقاق */
      var done = Number(p.stats && p.stats.gamesPlayed || 0);
      if (done < 1) {
        toast('أكمِلْ جولةً واحدةً على الأقلِّ لتحصلَ على الشهادة');
        return;
      }
      /* ٦٫٠٣٫٩: الشهادةُ HTML/CSS (تشكيلٌ صحيح) — لا رسمَ بالـcanvas، ولا undefined، ولا إيموجي، ولا لاتينية */
      var roundPercent = p.stats.lastRoundPercent;
      var score = typeof roundPercent === 'number' && roundPercent >= 0 && roundPercent <= 100 && Math.floor(roundPercent) === roundPercent ? roundPercent : null;
      var data = {
        gameTitle: 'ميدان علوم العربية',
        rank: rank,
        score: score,
        date: new Date()
      };
      var view = sheet.querySelector('#certView');
      clear(view);
      var certEl = typeof X.renderCertificateHTML === 'function' ? X.renderCertificateHTML(p, data) : X.renderCertificateCanvas(p, data);
      view.appendChild(certEl);
      var acts = el("<div class=\"cert-actions\">\n        <button class=\"v5-btn green\" id=\"dlCert\">\u2B07\uFE0F \u062A\u0646\u0632\u064A\u0644 PNG</button>\n        <button class=\"v5-btn ghost\" id=\"shCert\">\uD83D\uDCE4 \u0645\u0634\u0627\u0631\u0643\u0629</button></div>");
      view.appendChild(acts);
      var certCanvas = function certCanvas(cb) {
        if (typeof X.certificateToCanvas === 'function') X.certificateToCanvas(certEl, cb);else cb(null);
      };
      acts.querySelector('#dlCert').addEventListener('click', function () {
        certCanvas(function (c) {
          if (!c) {
            /* ١٣٢: سطرٌ ثابتٌ وزرُّه في مكانِ الفشلِ نفسِه */
            if (window.FaseehRetryLine) window.FaseehRetryLine(acts, 'تعذّر تجهيزُ الصورةِ.', function () {
              var again = acts.querySelector('#dlCert');
              if (again) again.click();
            });
            else toast('تعذّر تجهيزُ الصورةِ.');
            return;
          }
          var dataUrl = c.toDataURL('image/png');
          var nm = 'faseeh-cert-' + String(p.name || 'student');
          try {
            if (window.AndroidBridge && typeof window.AndroidBridge.saveImage === 'function') {
              var path = window.AndroidBridge.saveImage(dataUrl.split(',')[1], nm);
              if (path) {
                toast('حُفِظتِ الشهادةُ في: ' + path);
                return;
              }
              toast('تعذّر حفظُ الصورةِ في الجهاز');
              return;
            }
          } catch (e) {}
          /* بلا جسرٍ أصليٍّ: a.download لا يعملُ في WebView — نقولُها بصدقٍ ونُرشدُ إلى المشاركة */
          try {
            var a = document.createElement('a');
            a.href = dataUrl;
            a.download = nm + '.png';
            a.click();
          } catch (e) {}
          toast('استخدمْ «مشاركة» لحفظِ الصورةِ');
        });
      });
      acts.querySelector('#shCert').addEventListener('click', function () {
        certCanvas(function (c) {
          if (!c) {
            toast('تعذّر تجهيزُ الصورةِ');
            return;
          }
          c.toBlob(function (b) {
            if (!b) {
              toast('تعذّر تجهيزُ الصورةِ');
              return;
            }
            if (navigator.share) navigator.share({
              files: [new File([b], 'faseeh-cert.png', {
                type: 'image/png'
              })]
            }).catch(function () {});else toast('المشاركة غير مدعومة هنا');
          });
        });
      });
      A.addCertificate({
        gameTitle: 'ميدان علوم العربية',
        rank: rank,
        score: score
      });
      renderLog();
    });
    function renderLog() {
      var log = sheet.querySelector('#certLog');
      clear(log);
      p.certificates.slice().reverse().forEach(function (c) {
        var r = el("<div class=\"lb-row\"><span class=\"av\">\uD83C\uDFC6</span><span class=\"nm\">".concat(esc(c.gameTitle), "</span><span class=\"sc\">").concat(esc(c.rank), "</span></div>"));
        log.appendChild(r);
      });
    }
    renderLog();
  }

  /* ============================================================
     لوحة الصدارة
     ============================================================ */
  function openLeaderboard() {
    /* ١٠٩: لوحةُ الصدارةِ الجديدةُ (مستخدمونَ على مستوى الجميع) إن كانت الوحدةُ محمَّلة */
    if (window.FaseehBoard) { try { window.FaseehBoard.open(); return; } catch (e) {} }
    var sheet = el("<div class=\"v5-overlay\"><div class=\"v5-sheet\">\n      <button class=\"v5-close\">\u2715</button><h2>\uD83C\uDFC5 \u0644\u0648\u062D\u0629 \u0627\u0644\u0635\u062F\u0627\u0631\u0629</h2>\n      <p class=\"sub\">\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643".concat(window.FaseehCloud.isConfigured() ? ' + السحابة (فايربيس)' : '', ".</p>\n      <div id=\"lbLocal\"></div>\n      <div id=\"lbCloud\" style=\"margin-top:10px;\"></div>\n    </div></div>"));
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', function () {
      return sheet.remove();
    });
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) sheet.remove();
    });
    var local = X.localLeaderboard();
    sheet.querySelector('#lbLocal').innerHTML = '<div class="section-title"><span>📱 الحسابات المحلية</span></div>' + local.map(function (r, i) {
      return "<div class=\"lb-row\"><span class=\"rk\">".concat(arNumV5(i + 1), "</span><span class=\"av\">").concat(r.avatar, "</span><span class=\"nm\">").concat(esc(r.name), "</span><span class=\"sc\">").concat(arNumV5(r.score), " \uD83E\uDE99</span></div>");
    }).join('');
    if (window.FaseehCloud.isConfigured()) {
      window.FaseehCloud.getLeaderboard().then(function (cloud) {
        sheet.querySelector('#lbCloud').innerHTML = '<div class="section-title"><span>☁️ السحابة</span></div>' + (cloud.length ? cloud.map(function (r, i) {
          return "<div class=\"lb-row\"><span class=\"rk\">".concat(arNumV5(i + 1), "</span><span class=\"av\">").concat(r.avatar, "</span><span class=\"nm\">").concat(esc(r.name), "</span><span class=\"sc\">").concat(arNumV5(r.score), "</span></div>");
        }).join('') : '<p class="sub">لا توجد نتائج سحابية بعد.</p>');
      });
    }
  }

  /* ============================================================
     لمحة عن التطبيق + بيانات صاحب التطبيق
     ============================================================ */
  function openAbout() {
    var sheet = el("<div class=\"v5-overlay\"><div class=\"v5-sheet about-sheet\">\n      <button class=\"v5-close\">\u2715</button>\n      <div class=\"about-hero\"><span class=\"ah-logo\">\u0641</span><div><b>\u0641\u0635\u064A\u062D</b><small id=\"aboutVer\">\u0627\u0644\u0625\u0635\u062F\u0627\u0631 <span data-app-ver></span></small></div></div>\n      <p class=\"sub\">\u0631\u0641\u064A\u0642\u0643 \u0627\u0644\u0630\u0643\u064A \u0644\u0625\u062A\u0642\u0627\u0646 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649: \u0645\u062D\u0627\u062F\u062B\u0629 \u062D\u064A\u0651\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A\u060C ".concat(window.FaseehCounts ? FaseehCounts.ar(FaseehCounts.games() || 0) : '', " \u0644\u0639\u0628\u0629\u064B \u062A\u0641\u0627\u0639\u0644\u064A\u0629").concat(window.FaseehCounts && FaseehCounts.questions() > 0 ? ' و' + FaseehCounts.ar(FaseehCounts.questions()) + ' سؤالًا في بنكِ مستواك' : '', "\u060C \u0642\u0631\u0627\u0621\u0629 \u0645\u0634\u0643\u0648\u0644\u0629 \u0628\u0646\u0637\u0642 \u0645\u0644\u0648\u064E\u0651\u0646\u060C \u0642\u0635\u0635 \u0648\u0623\u062F\u0628\u060C \u0625\u0645\u0644\u0627\u0621 \u0635\u0648\u062A\u064A\u060C \u062D\u0633\u0627\u0628\u0627\u062A \u0648\u0646\u0633\u062E \u0627\u062D\u062A\u064A\u0627\u0637\u064A\u060C \u0645\u0648\u0633\u064A\u0642\u0649 \u0645\u0642\u0627\u0645\u0627\u062A\u060C \u062A\u062D\u062F\u064D\u0651 \u064A\u0648\u0645\u064A \u0648\u0648\u0636\u0639 \u0644\u064A\u0644\u064A.</p>\n      <div class=\"section-title\"><span>\uD83D\uDC64 \u0635\u0627\u062d\u0628 \u0627\u0644\u062a\u0637\u0628\u064a\u0642</span></div>\n      <div class=\"dev-card\">\n        <div class=\"dev-name\">\u062D\u0645\u0627\u062F\u0647 \u0633\u0639\u062F</div>\n        <div class=\"dev-row\"><span>\uD83D\uDCDE \u0627\u0644\u0647\u0627\u062A\u0641</span><a href=\"tel:01068457205\">01068457205</a></div>\n        <div class=\"dev-row\"><span>\uD83C\uDF10 \u0641\u064A\u0633\u0628\u0648\u0643</span><a href=\"https://www.facebook.com/HaMaDaSaaDmedoo\" target=\"_blank\" rel=\"noopener\">HaMaDaSaaDmedoo</a></div>\n      </div>\n      <div class=\"section-title\"><span>\uD83D\uDD14 \u0627\u0644\u062A\u0630\u0643\u064A\u0631 \u0627\u0644\u064A\u0648\u0645\u064A</span></div>\n      <div class=\"dev-card\" id=\"dailyReminderCard\">\n        <div class=\"dev-row\" style=\"justify-content:space-between;align-items:center;\">\n          <span>\u062A\u0630\u0643\u064A\u0631\u064C \u064A\u0648\u0645\u064A\u064C\u0651 \u0628\u062A\u062D\u062F\u0651\u064A \u0627\u0644\u064A\u0648\u0645</span>\n          <label style=\"display:inline-flex;align-items:center;gap:8px;cursor:pointer;\">\n            <input type=\"checkbox\" id=\"dailyReminderToggle\" style=\"width:18px;height:18px;accent-color:#C9A227;\">\n            <span id=\"dailyReminderState\" style=\"font-size:12px;\">\u0645\u064F\u0641\u0639\u064E\u0651\u0644</span>\n          </label>\n        </div>\n        <div class=\"dev-row\"><span>\u062A\u0646\u0628\u064A\u0647</span><small style=\"font-size:12px;color:var(--muted,#5A6A60);\">\u0625\u0646 \u0644\u0645 \u064A\u0635\u0644 \u0627\u0644\u062A\u0630\u0643\u064A\u0631\u064F \u0639\u0644\u0649 \u0628\u0639\u0636\u0650 \u0627\u0644\u0623\u062C\u0647\u0632\u0629\u060C \u0641\u0627\u0633\u0645\u062D\u0652 \u0644\u0644\u062A\u0637\u0628\u064A\u0642\u0650 \u0628\u0627\u0644\u0639\u0645\u0644\u0650 \u0641\u064A \u0627\u0644\u062E\u0644\u0641\u064A\u0629\u0650 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A\u0650 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629.</small></div>\n      </div>\n      <div class=\"section-title\"><span>\uD83C\uDF9A\uFE0F \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0623\u0633\u0626\u0644\u0629</span></div>\n      <div class=\"dev-card\" id=\"levelCard\">\n        <div class=\"dev-row\" style=\"justify-content:space-between;align-items:center;\">\n          <span id=\"levelNow\">\u2014</span>\n          <button class=\"v5-btn gold\" id=\"levelChange\" style=\"padding:8px 12px;\">\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u0633\u062A\u0648\u0649</button>\n        </div>\n        <div class=\"dev-row\"><small style=\"font-size:12px;color:var(--muted,#5A6A60);\">\u0643\u0644\u064F\u0651 \u0645\u0633\u062A\u0648\u0649 \u062D\u0632\u0645\u0629\u064C \u0645\u0633\u062A\u0642\u0644\u0651\u0629\u064C \u062A\u064F\u0646\u0632\u064E\u0651\u0644\u064F \u0639\u0646\u062F\u064E \u0627\u0644\u0637\u0644\u0628\u0650 \u062F\u0627\u062E\u0644\u064E \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0650\u060C \u0648\u062A\u064F\u062D\u0641\u064E\u0638\u064F \u0644\u0644\u0639\u0645\u0644\u0650 \u0628\u0644\u0627 \u0625\u0646\u062A\u0631\u0646\u062A.</small></div>\n      </div>\n      <div class=\"section-title\"><span>\uD83D\uDD11 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A</span></div>\n      <div class=\"dev-card\" id=\"aiKeyCard\">\n        <div class=\"dev-row\" style=\"display:block;\">\n          <div style=\"margin-bottom:6px;\">\u0645\u0641\u062A\u0627\u062D \u062C\u064A\u0645\u064A\u0646\u0627\u064A (\u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0651)</div>\n          <div style=\"font-size:12px;color:var(--muted,#5A6A60);line-height:1.9;margin-bottom:8px;\"> \u064A\u0639\u0645\u0644\u064F\u0020\u0627\u0644\u062A\u0637\u0628\u064A\u0642\u064F\u0020\u0643\u0644\u064F\u0651\u0647\u0020\u0628\u0644\u0627\u0020\u0645\u0641\u062A\u0627\u062D\u061B\u0020\u0648\u0627\u0644\u062A\u062D\u0644\u064A\u0644\u064F\u0020\u0627\u0644\u0633\u062D\u0627\u0628\u064A\u064F\u0651\u0020\u064A\u062D\u062A\u0627\u062C\u064F\u0020\u0645\u0641\u062A\u0627\u062D\u064B\u0627\u0020\u0645\u0646\u0020\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A\u002E\u0020\u0648\u0627\u0644\u0645\u0641\u062A\u0627\u062D\u064F\u0020\u0627\u062E\u062A\u064A\u0627\u0631\u064A\u064C\u0651\u0020\u064A\u064F\u0636\u064A\u0641\u064F\u0020\u062F\u0642\u0651\u0629\u064B\u0020\u0648\u0633\u0631\u0639\u0629\u060C\u0020\u0648\u0647\u0648\u0020\u0634\u062E\u0635\u064A\u064C\u0651\u0020\u0644\u0643\u064E\u0020\u0648\u062D\u062F\u064E\u0643\u003A\u0020\u064A\u064F\u062D\u0641\u0638\u064F\u0020\u0639\u0644\u0649\u0020\u062C\u0647\u0627\u0632\u0650\u0643\u064E\u0020\u0648\u062D\u062F\u064E\u0647\u0020\u0645\u0634\u0641\u064E\u0651\u0631\u064B\u0627\u0020\u0628\u0645\u0641\u062A\u0627\u062D\u0650\u0020\u0627\u0644\u062C\u0647\u0627\u0632\u0650\u0020\u0028\u0648\u0644\u0627\u0020\u064A\u064F\u0642\u0631\u064E\u0623\u064F\u0020\u0645\u0646\u0020\u0627\u0644\u0635\u0641\u062D\u0629\u0650\u0020\u0628\u0639\u062F\u064E\u0020\u062D\u0641\u0638\u0650\u0647\u0029\u060C\u0020\u0648\u0644\u0627\u0020\u064A\u064F\u0631\u0633\u064E\u0644\u064F\u0020\u0625\u0644\u0651\u0627\u0020\u0625\u0644\u0649\u0020\u0627\u0644\u0645\u0632\u0648\u0651\u062F\u0650\u0020\u0627\u0644\u0630\u064A\u0020\u062A\u062E\u062A\u0627\u0631\u064F\u0647\u060C\u0020\u0648\u0644\u0627\u0020\u064A\u064F\u0634\u0627\u0631\u064E\u0643\u064F\u0020\u0645\u0639\u0020\u063A\u064A\u0631\u0650\u0647\u002E\u0020  </div>\n          <button class=\"v5-btn ghost\" id=\"aiKeyGuide\" style=\"width:100%;margin-bottom:8px;\">\uD83C\uDFAC \u0637\u0631\u064A\u0642\u0629\u064F \u0639\u0645\u0644\u0650 \u0627\u0644\u0645\u0641\u062A\u0627\u062D \u2014 \u062F\u0644\u064A\u0644\u064C \u0645\u0635\u0648\u064E\u0651\u0631</button>\n          <input type=\"password\" id=\"aiKeyInput\" autocomplete=\"off\" spellcheck=\"false\"\n                 placeholder=\"\u0623\u0644\u0635\u0650\u0642 \u0627\u0644\u0645\u0641\u062A\u0627\u062D \u0647\u0646\u0627\" dir=\"ltr\"\n                 style=\"width:100%;padding:10px;border-radius:10px;border:1px solid #D8DCDF;font-size:13px;\">\n          <div style=\"display:flex;gap:8px;margin-top:8px;\">\n            <button class=\"v5-btn green\" id=\"aiKeySave\" style=\"flex:1;\">\u062D\u0641\u0638</button>\n            <button class=\"v5-btn gold\" id=\"aiKeyClear\" style=\"flex:1;\">\u0645\u0633\u062D</button>\n          </div>\n          <div id=\"aiKeyState\" style=\"font-size:12px;color:var(--muted,#5A6A60);margin-top:6px;\">\u0644\u0645 \u064A\u064F\u062D\u0641\u0638 \u0645\u0641\u062A\u0627\u062D \u2014 \u0627\u0644\u062A\u062D\u0644\u064A\u0644\u064F \u0627\u0644\u0633\u062D\u0627\u0628\u064A\u064F\u0651 \u064A\u062D\u062A\u0627\u062C\u064F \u0645\u0641\u062A\u0627\u062D\u064B\u0627 \u0645\u0646 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A\u0650.</div>\n          <div style=\"font-size:12px;color:var(--muted,#5A6A60);margin-top:4px;\">\u064A\u064F\u062E\u0632\u064E\u0651\u0646\u064F \u0641\u064A \u062C\u0647\u0627\u0632\u0650\u0643 \u0648\u062D\u062F\u064E\u0647\u060C \u0648\u0644\u0627 \u064A\u062F\u062E\u0644\u064F \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u064E \u0648\u0644\u0627 \u064A\u064F\u0631\u0633\u064E\u0644\u064F \u0625\u0644\u0649 \u0623\u064A\u0650\u0651 \u062C\u0647\u0629\u064D \u063A\u064A\u0631\u0650 \u062E\u062F\u0645\u0629\u0650 \u062C\u064A\u0645\u064A\u0646\u0627\u064A.</div>\n        </div>\n      </div>\n      <div class=\"section-title\"><span>\uD83D\uDCCA \u0625\u062D\u0635\u0627\u0621\u064F \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0650 \u0648\u0627\u0644\u0631\u0633\u0627\u0626\u0644</span></div>\n      <div class=\"dev-card\" id=\"statsCard\">\n        <div class=\"dev-row\" style=\"justify-content:space-between;align-items:center;\">\n          <span>\u0625\u062D\u0635\u0627\u0621\u064F \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0650</span>\n          <label style=\"display:inline-flex;align-items:center;gap:8px;cursor:pointer;\">\n            <input type=\"checkbox\" id=\"statsToggle\" style=\"width:18px;height:18px;accent-color:#C9A227;\">\n            <span id=\"statsState\" style=\"font-size:12px;\">\u0645\u0648\u0642\u0648\u0641</span>\n          </label>\n        </div>\n        <div class=\"dev-row\"><small style=\"font-size:12px;color:var(--muted,#5A6A60);\">\u064A\u064F\u062C\u0645\u064E\u0639\u064F \u0627\u0641\u062A\u0631\u0627\u0636\u064B\u0649\u0651\u0627 \u0645\u0646\u0652 \u0623\u0648\u0651\u0644\u0650 \u062A\u0634\u063A\u064A\u0644: \u0623\u0639\u062F\u0627\u062F\u064F \u0627\u0644\u0641\u062A\u062D\u0627\u062A\u0650 \u0648\u0627\u0644\u0623\u0633\u0626\u0644\u0629\u0650 \u0648\u0627\u0644\u0635\u062D\u064A\u062D\u0650 \u0648\u0627\u0644\u0623\u062E\u0637\u0627\u0621\u0650 \u0648\u0627\u0633\u0645\u064F \u0627\u0644\u0644\u0639\u0628\u0629\u0650 \u0648\u0627\u0644\u0642\u0633\u0645\u0650 \u0648\u0627\u0644\u0645\u0633\u062A\u0648\u0649\u060C \u0648\u0625\u0635\u062F\u0627\u0631\u064F \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0650 \u0648\u0625\u0635\u062F\u0627\u0631\u064F \u0623\u0646\u062F\u0631\u0648\u064A\u062F\u060C \u0628\u0644\u0627 \u0646\u0635\u0651 \u0633\u0624\u0627\u0644 \u0648\u0644\u0627 \u0645\u062D\u0627\u062F\u062B\u0629 \u0648\u0644\u0627 \u0645\u064F\u0639\u0631\u0651\u0641\u064E \u062C\u0647\u0627\u0632\u064D \u062F\u0627\u0626\u0645. \u0648\u064A\u0645\u0643\u0646\u0643 \u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0641\u0648\u0631\u064B\u0627 \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u0645\u0641\u062A\u0627\u062D\u060C \u0641\u064A\u062A\u0648\u0642\u0651\u0641 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0641\u0639\u0644\u064B\u0627 \u0644\u0627 \u064A\u064F\u062E\u0641\u0649.</small></div>\n        <div class=\"dev-row\" style=\"justify-content:space-between;align-items:center;margin-top:8px;\">\n          <span>\u062D\u0633\u0627\u0628\u064F\u0643</span>\n          <span id=\"loginState\" style=\"font-size:12px;\">\u063A\u064A\u0631\u064F \u0645\u0633\u062C\u064E\u0651\u0644</span>\n        </div>\n        <button class=\"v5-btn gold\" id=\"loginBtn\" style=\"margin-top:6px;\">\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A</button>\n        <button class=\"v5-btn ghost\" id=\"msgBtn\" style=\"margin-top:8px;\">\u2709\uFE0F \u0631\u0633\u0627\u0626\u0644\u064F \u0635\u0627\u062d\u0628 \u0627\u0644\u062a\u0637\u0628\u064a\u0642</button>\n        <button class=\"v5-btn ghost\" id=\"deleteCloud603\" style=\"margin-top:8px;\">\u0637\u0644\u0628 \u062D\u0630\u0641 \u0627\u0644\u062D\u0633\u0627\u0628 \u0627\u0644\u0633\u062D\u0627\u0628\u064A</button>\n      </div>\n      <div class=\"section-title\"><span>\uD83D\uDD04 \u0627\u0644\u062A\u062D\u062F\u064A\u062B\u0627\u062A</span></div>\n      <div class=\"dev-links\" style=\"margin-top:8px;\">\n        <button class=\"v5-btn gold\" id=\"updCheck\">\uD83D\uDD04 \u062A\u062D\u0642\u0651\u0642\u0652 \u0645\u0646 \u0627\u0644\u062A\u062D\u062F\u064A\u062B\u0627\u062A \u0627\u0644\u0622\u0646</button>\n      </div>\n      <div class=\"dev-links\">\n        <a class=\"v5-btn green\" href=\"https://wa.me/201068457205?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D8%A3%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%D9%85%D8%B9%D9%83%D9%85%20%D9%85%D9%86%20%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%20%D9%81%D8%B5%D9%8A%D8%AD\" target=\"_blank\" rel=\"noopener\">\uD83D\uDCAC \u0631\u0627\u0633\u0644 \u0635\u0627\u062d\u0628 \u0627\u0644\u062a\u0637\u0628\u064a\u0642 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628</a>\n        <a class=\"v5-btn gold\" href=\"https://www.facebook.com/HaMaDaSaaDmedoo\" target=\"_blank\" rel=\"noopener\">\uD83C\uDF10 \u0635\u0641\u062D\u0629 \u0641\u064A\u0633\u0628\u0648\u0643</a>\n        <a class=\"v5-btn green\" href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">\uD83D\uDD12 \u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629</a>\n      </div>\n      <div class=\"section-title\"><span>\uD83D\uDCDA \u0627\u0644\u0645\u0639\u062C\u0645\u064F \u0648\u0627\u0644\u062A\u0631\u062E\u064A\u0635</span></div>\n      <div class=\"dev-card\">\n        <div class=\"dev-row\" style=\"display:block;font-size:12px;line-height:1.95;color:var(--muted,#5A6A60);\">\n          \u0627\u0644\u0645\u0639\u062C\u0645\u064F \u0627\u0644\u0644\u063A\u0648\u064A\u064F\u0651 \u0641\u064A \u0641\u0635\u064A\u062D \u0645\u0634\u062A\u0642\u064C\u0651 \u0645\u0646 \u0628\u064A\u0627\u0646\u0627\u062A\u0650 \u0648\u064A\u0643\u0627\u0645\u0648\u0633 (Wiktionary) \u0639\u0628\u0631 \u0645\u0633\u062A\u062E\u0644\u0635\u0650 kaikki.org\u060C \u0648\u0647\u0648 \u0645\u062A\u0627\u062D\u064C \u062A\u062D\u062A\u064E \u0631\u062E\u0635\u0629\u0650\n          <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--green-700);\">CC BY-SA 4.0</a>.\n          \u0623\u064F\u062C\u0631\u064A\u062A \u0639\u0644\u064A\u0647 \u062A\u0639\u062F\u064A\u0644\u0627\u062A: \u062D\u0630\u0641\u064F \u062D\u0642\u0648\u0644\u064D \u063A\u064A\u0631\u0650 \u0644\u0627\u0632\u0645\u0629\u060C \u0648\u062A\u0648\u062D\u064A\u062F\u064F \u0627\u0644\u0647\u0645\u0632\u0627\u062A\u0650 \u0648\u0627\u0644\u0623\u0644\u0641\u0627\u062A\u060C \u0648\u0627\u0633\u062A\u062E\u0631\u0627\u062C\u064F \u062C\u062F\u0627\u0648\u0644\u0650 \u0627\u0644\u0625\u0639\u0631\u0627\u0628\u0650 \u0648\u0627\u0644\u062A\u0635\u0631\u064A\u0641\u060C \u0648\u0627\u0633\u062A\u0646\u062A\u0627\u062C\u064F \u0627\u0644\u062C\u0630\u0631\u0650 \u0648\u0627\u0644\u0648\u0632\u0646\u0650 \u0644\u0628\u0639\u0636\u0650 \u0627\u0644\u0645\u062F\u0627\u062E\u0644.\n          \u0648\u0627\u0644\u0631\u062E\u0635\u0629\u064F \u062A\u0633\u0631\u064A \u0639\u0644\u0649 \u0645\u0644\u0641\u0650\u0651 \u0627\u0644\u0645\u0639\u062C\u0645\u0650 \u0648\u062D\u062F\u064E\u0647\u060C \u0644\u0627 \u0639\u0644\u0649 \u0634\u064A\u0641\u0631\u0629\u0650 \u0627\u0644\u062A\u0637\u0628\u064A\u0642.\n        </div>\n      </div>\n      <p class=\"sub\" style=\"text-align:center;margin-top:12px;\">صُنِعَ حُبًّا لِخِدْمَةِ لُغَةِ الضَّادِ \uD83C\uDF3F</p>\n    </div></div>"));
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', function () {
      return sheet.remove();
    });
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) sheet.remove();
    });
    try {
      /* ٢٧٦: مصدرٌ واحدٌ لرقمِ الإصدار — faseehVersionName() وحدَها.
         كانَ السطرُ يقرأُ FaseehUpdate.appVersion() أوّلًا، وهيَ تُعيدُ جوابَ الجسرِ كما هو؛
         فجسرٌ قديمٌ/كاشٌ يُجيبُ 6.03.11 كانَ يغلبُ رقمَ الحزمةِ الصحيحَ ويظهرُ في «لمحةٍ عن التطبيقِ». */
      var vName = typeof faseehVersionName === 'function' ? faseehVersionName() : '';
      var avEl = sheet.querySelector('#aboutVer');
      if (avEl && vName) avEl.textContent = 'الإصدار ' + (typeof arVersion === 'function' ? arVersion(vName) : arDigits(vName));
      /* ٦٫٠٠: مستوى الأسئلة — عرضُ الحاليِّ وتغييرُهُ بتنزيلِ حزمةِ المستوى */
      try {
        var lvNow = sheet.querySelector('#levelNow');
        var BR = window.FaseehBankRemote;
        function paintLevel() {
          if (!lvNow) return;
          var cur = BR && BR.currentLevel ? BR.currentLevel() : '';
          var lvl = cur && BR.LEVELS ? BR.LEVELS.filter(function (l) {
            return l.id === cur;
          })[0] : null;
          lvNow.textContent = lvl ? 'مستواك: ' + lvl.label : 'لم تُنزَّلْ أسئلةُ مستواك بعد';
        }
        paintLevel();
        var lvBtn = sheet.querySelector('#levelChange');
        if (lvBtn) lvBtn.addEventListener('click', function () {
          try {
            BR.openChooser();
          } catch (e) {}
        });
      } catch (e) {}

      /* ٦٫٠١: مفتاحُ الذكاءِ الاصطناعيِّ — يُخزَّنُ محليًّا فقط، ويُعرَضُ مقنَّعًا */
      try {
        var akIn = sheet.querySelector('#aiKeyInput');
        var akState = sheet.querySelector('#aiKeyState');
        var bridge = window.AndroidBridge;
        /* 6.4: the key is never read back into the page. The native layer keeps it
           encrypted and attaches it to the request; here we only ask whether one exists. */
        function nativeKeyStore() {
          try {
            return !!(bridge && typeof bridge.setAiKey === 'function');
          } catch (e) {
            return false;
          }
        }
        function readKey() {
          if (nativeKeyStore()) return '';
          try {
            return String(localStorage.getItem('faseeh_gemini_key') || '');
          } catch (e) {
            return '';
          }
        }
        function keyPresent() {
          /* ٢٨١u: الجسرُ وحدَه لا يكفي — مفتاحٌ مُرحَّلٌ إلى الخزنةِ (أو نصٌّ قديمٌ نُقِلَ
             عندَ الإقلاع) يعملُ فعلًا وkeyOf يرجعه، فلا يصحُّ أن تقولَ الشاشةُ «مفيش مفتاح» */
          if (nativeKeyStore()) {
            try {
              if (typeof bridge.hasAiKey === 'function' && bridge.hasAiKey()) return true;
            } catch (e) {}
            try {
              if (window.FaseehAIProviders && typeof window.FaseehAIProviders.keyOf === 'function' && window.FaseehAIProviders.keyOf('gemini')) return true;
            } catch (e) {}
            return false;
          }
          return !!readKey();
        }
        function paint() {
          var has = keyPresent();
          var embedded = false;
          try { embedded = has && !!window.FASEEH_PRIVATE_KEY; } catch (e) {}
          if (akState) akState.textContent = has ? (embedded ? 'مفتاحٌ مدمجٌ في هذهِ النسخة — يعملُ ✅' : 'محفوظٌ في هذا الجهازِ وحدَه (مشفَّرٌ بمفتاحِ الجهاز) · يُرسَلُ إلى المزوّدِ الذي تختارُه وحدَه') : 'لم يُحفظ مفتاح — التحليلُ السحابيُّ يحتاجُ مفتاحًا من الإعداداتِ.';
          if (akIn) { akIn.value = ''; akIn.style.display = has ? 'none' : ''; }
          var _sv = sheet.querySelector('#aiKeySave');
          if (_sv) _sv.style.display = has ? 'none' : '';
        }
        paint();
        var saveBtn = sheet.querySelector('#aiKeySave');
        if (saveBtn) saveBtn.addEventListener('click', function () {
          var v = (akIn && akIn.value || '').trim();
          if (!v) {
            if (typeof toast === 'function') toast('ألصِق المفتاحَ أولًا');
            return;
          }
          try { localStorage.removeItem('faseeh_key_user_cleared'); } catch (e) {}
          var storedNatively = false;
          try {
            if (bridge && typeof bridge.setAiKey === 'function') {
              bridge.setAiKey(v);
              storedNatively = true;
            }
          } catch (e) {}
          if (!storedNatively) {
            try {
              localStorage.setItem('faseeh_gemini_key', v);
            } catch (e) {}
          } else {
            try {
              localStorage.removeItem('faseeh_gemini_key');
            localStorage.setItem('faseeh_key_user_cleared', '1');
            } catch (e) {}
          }
          paint();
          if (typeof toast === 'function') toast('✅ حُفظ المفتاحُ في جهازِك وحدَه — والتطبيقُ لا يُرسِلُه إلى أيِّ مزوّدٍ آخَر');
        });
        var guideBtn = sheet.querySelector('#aiKeyGuide');
        if (guideBtn) guideBtn.addEventListener('click', function () {
          var url = 'https://fasee7.github.io/fasee7/gemini-guide/';
          try {
            if (window.AndroidBridge && typeof window.AndroidBridge.openExternal === 'function') {
              window.AndroidBridge.openExternal(url);
              return;
            }
          } catch (e) {}
          try {
            window.open(url, '_blank');
          } catch (e) {}
        });
        var clearBtn = sheet.querySelector('#aiKeyClear');
        if (clearBtn) clearBtn.addEventListener('click', function () {
          try {
            if (bridge && typeof bridge.clearAiKey === 'function') bridge.clearAiKey();
          } catch (e) {}
          try {
            localStorage.removeItem('faseeh_gemini_key');
          } catch (e) {}
          paint();
          if (typeof toast === 'function') toast('مُحِيَ المفتاح');
        });
      } catch (e) {}

      /* التذكيرُ اليوميُّ: مفتاحٌ حقيقيٌّ يقرأُ الحالةَ من التطبيقِ ويكتبُها فيه (٦٫٠٠) */
      var dr = sheet.querySelector('#dailyReminderToggle');
      var drState = sheet.querySelector('#dailyReminderState');
      if (dr && window.AndroidBridge && AndroidBridge.dailyReminderEnabled) {
        var on = String(AndroidBridge.dailyReminderEnabled()) === '1';
        dr.checked = on;
        if (drState) drState.textContent = on ? 'مُفعَّل' : 'مُعطَّل';
        dr.addEventListener('change', function () {
          if (drState) drState.textContent = dr.checked ? 'مُفعَّل' : 'مُعطَّل';
          try {
            AndroidBridge.setDailyReminder(dr.checked ? '1' : '0');
          } catch (e) {}
        });
      } else if (sheet.querySelector('#dailyReminderCard')) {
        /* ١٠٩: لا تُخفِ الوظيفةَ — يُعرضُ المفتاحُ معطَّلًا وحالتُه صريحة */
        var _rc = sheet.querySelector('#dailyReminderCard');
        _rc.style.display = '';
        if (dr) { dr.disabled = true; dr.checked = false; }
        if (drState) drState.textContent = 'غيرُ متاحٍ على هذا الجهاز';
      }
      /* ٦٫٠٠ (code 43): إحصاءُ الاستخدامِ الاختياريُّ ورسائلُ صاحب التطبيق */
      try {
        var _sheet$querySelector;
        var ST = window.FaseehStats;
        var stT = sheet.querySelector('#statsToggle');
        var stS = sheet.querySelector('#statsState');
        function paintStats() {
          var on = !!(ST && ST.enabled());
          if (stT) stT.checked = on;
          if (stS) stS.textContent = on ? 'مُفعَّل' : 'مُعطَّل';
        }
        paintStats();
        if (stT && ST) stT.addEventListener('change', function () {
          if (stT.checked && !ST.consentGranted()) {
            ST.consentSheet(function () {
              paintStats();
            });
            stT.checked = false;
            return;
          }
          ST.setEnabled(stT.checked);
          paintStats();
          if (typeof toast === 'function') toast(stT.checked ? '✅ فُعِّل إحصاءُ الاستخدام' : 'أُوقِف الإرسال ومسحت الأحداث المنتظرة');
        });
        var msgBtn = sheet.querySelector('#msgBtn');
        if (msgBtn && ST) msgBtn.addEventListener('click', function () {
          return ST.messagesSheet();
        });
        (_sheet$querySelector = sheet.querySelector('#deleteCloud603')) === null || _sheet$querySelector === void 0 || _sheet$querySelector.addEventListener('click', function () {
          var _window$FaseehAccount;
          return (_window$FaseehAccount = window.FaseehAccount603) === null || _window$FaseehAccount === void 0 ? void 0 : _window$FaseehAccount.deletionSheet();
        });
        var lgnS = sheet.querySelector('#loginState');
        var lgnB = sheet.querySelector('#loginBtn');
        function paintLogin() {
          var on = !!(ST && ST.signedIn());
          if (lgnS) lgnS.textContent = on ? 'مسجَّل' : 'غيرُ مسجَّل';
          if (lgnB) lgnB.textContent = on ? 'تسجيلُ الخروج' : 'تسجيل الدخول بالبريد الإلكتروني';
        }
        paintLogin();
        if (lgnB && ST) lgnB.addEventListener('click', function () {
          if (ST.signedIn()) {
            ST.signOut();
            paintLogin();
            if (typeof toast === 'function') toast('خُرجتَ من الحساب');
          } else ST.signIn();
        });
      } catch (e) {}
      sheet.querySelector('#updCheck').addEventListener('click', function () {
        FaseehUpdate.check(true);
      });
    } catch (e) {}
  }

  /* ============================================================
     دمج الواجهة مع الصفحة الرئيسية والتنقل
     ============================================================ */
  function injectHomeExtras() {
    var home = document.getElementById('screen-home');
    if (!home) return;
    var anchor = home.querySelector('.stats-strip');
    if (!anchor || home.querySelector('#v5HomeExtras')) return;
    var wrap = el("<div id=\"v5HomeExtras\">\n      <div class=\"daily-banner\" id=\"dailyBanner\">\n        <div><div class=\"db-t\">\uD83D\uDD25 \u0627\u0644\u062A\u062D\u062F\u064A \u0627\u0644\u064A\u0648\u0645\u064A</div><div class=\"db-s\" id=\"dailySub\">\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u0633\u0644\u0633\u0644\u062A\u0643 \u0627\u0644\u064A\u0648\u0645\u064A\u0629!</div></div>\n        <button class=\"db-btn\" id=\"dailyBtn\">\u0627\u0628\u062F\u0623</button>\n      </div>\n      <div class=\"home-extra-grid\">\n        <div class=\"home-extra\" data-act=\"dictation\"><div class=\"he-ic\">\uD83C\uDFA7</div><div class=\"he-t\">\u0627\u0644\u0625\u0645\u0644\u0627\u0621 \u0627\u0644\u0635\u0648\u062A\u064A</div><div class=\"he-d\">\u0627\u0633\u062A\u0645\u0639 \u0648\u0627\u0643\u062A\u0628 \u0628\u062F\u0642\u0651\u0629</div></div>\n        <div class=\"home-extra\" data-act=\"certificates\"><div class=\"he-ic\">\uD83C\uDFC6</div><div class=\"he-t\">\u0627\u0644\u0634\u0647\u0627\u062F\u0627\u062A</div><div class=\"he-d\">\u0648\u062B\u064A\u0642\u0629 \u0625\u0646\u062C\u0627\u0632\u0643</div></div>\n        <div class=\"home-extra\" data-act=\"leaderboard\"><div class=\"he-ic\">\uD83C\uDFC5</div><div class=\"he-t\">\u0644\u0648\u062D\u0629 \u0627\u0644\u0635\u062F\u0627\u0631\u0629</div><div class=\"he-d\">\u0627\u0644\u062A\u0646\u0627\u0641\u0633 \u0648\u0627\u0644\u0625\u0646\u062C\u0627\u0632</div></div>\n      </div>\n    </div>");
    home.insertBefore(wrap, anchor);
    wrap.querySelector('#dailyBtn').addEventListener('click', openDaily);
    wrap.querySelector('#dailyBanner').addEventListener('click', function (e) {
      if (e.target.id !== 'dailyBtn') openDaily();
    });
    wrap.querySelectorAll('.home-extra').forEach(function (c) {
      return c.addEventListener('click', function () {
        var act = c.dataset.act;
        if (act === 'dictation') openDictation();else if (act === 'certificates') openCertificates();else if (act === 'leaderboard') openLeaderboard();
      });
    });
    // تحديث نص التحدي اليومي
    var p = A.active();
    var sub = wrap.querySelector('#dailySub');
    if (p.daily.lastChallenge && p.daily.lastChallenge.done) sub.textContent = 'أحسنت! سلسلتك: ' + (p.daily.streak || 0) + ' يوم';else sub.textContent = 'سلسلتك: ' + (p.daily.streak || 0) + ' يوم — أكمل التحدي.';
  }
  function ensureScreen(name) {
    if (document.getElementById('screen-' + name)) return;
    var main = document.getElementById('mainScroll');
    var sec = el("<section class=\"screen\" id=\"screen-".concat(name, "\"></section>"));
    main.insertBefore(sec, main.querySelector('.bottom-nav') ? document.querySelector('.bottom-nav') : null);
    /* ٦٫٠٣٫٤: لا تُبنى شاشةُ القصصِ عندَ إنشاءِ الأقسامِ في الإقلاع — تُبنى عندَ الدخولِ إليها وحدَه */
  }
  function addNavAndHeader() {
    // شاشة القصص في التنقل
    var nav = document.querySelector('.bottom-nav');
    if (nav && !nav.querySelector('[data-screen="stories"]')) {
      var b = el("<button class=\"nav-item\" data-screen=\"stories\">\n        <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20\"/><path d=\"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z\"/></svg>\n        <span>\u0627\u0644\u0642\u0635\u0635</span></button>");
      nav.insertBefore(b, nav.lastElementChild);
      ensureScreen('stories');
    }
    // أزرار الترويسة
    var hdr = document.querySelector('.app-header > div:last-child');
    if (hdr && !document.getElementById('nightToggleBtn')) {
      var acc = el("<button class=\"hdr-btn\" id=\"accBtn\" title=\"\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A\" aria-label=\"\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A\">" + HDR_ICONS.acc + "</button>");
      var music = el("<button class=\"hdr-btn\" id=\"musicBtn\" title=\"\u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649\" aria-label=\"\u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649\">" + HDR_ICONS.music + "</button>");
      var night = el("<button class=\"hdr-btn\" id=\"nightToggleBtn\" title=\"\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646\" aria-label=\"\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646\">" + HDR_ICONS.moon + "</button>");
      var about = el("<button class=\"hdr-btn\" id=\"aboutBtn\" title=\"\u0644\u0645\u062D\u0629 \u0639\u0646 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u0635\u0627\u062d\u0628 \u0627\u0644\u062a\u0637\u0628\u064a\u0642\" aria-label=\"\u0644\u0645\u062D\u0629 \u0639\u0646 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u0635\u0627\u062d\u0628 \u0627\u0644\u062a\u0637\u0628\u064a\u0642\">" + HDR_ICONS.info + "</button>");
      hdr.insertBefore(acc, hdr.firstChild);
      hdr.insertBefore(music, hdr.firstChild);
      hdr.insertBefore(night, hdr.firstChild);
      hdr.insertBefore(about, hdr.firstChild);
      acc.addEventListener('click', openAccounts);
      /* نسخة خاصة: زر الموسيقى في الشريط الثابت صار تشغيل/إيقاف؛ والضغط المطوّل يفتح قائمة المقطوعات */
      var _mPress = null, _mLong = false;
      function toggleMusic() {
        var M = window.FaseehMusic;
        if (!M) { openMusic(); return; }
        var st = null;
        try { st = M.status(); } catch (e) {}
        if (!st || !st.current) {
          /* ١٠١: كان الزرُّ يفتحُ قائمةَ المقطوعاتِ بدلَ أن يُشغّل — صار يُشغّلُ أوّلَ مقطعٍ محزوم */
          try {
            if (M._muted && M.setMuted) M.setMuted(false);
            var _first = (M.TRACKS && M.TRACKS[0] && M.TRACKS[0].id) || null;
            if (_first) M.play(_first); else openMusic();
          } catch (e) { openMusic(); }
          setTimeout(function () {
            try {
              if (window.FaseehMusicBar) FaseehMusicBar.render();
              var a = window.FaseehMusic && window.FaseehMusic.audio;
              if (a && a.error) window.toast && window.toast('تعذّر تشغيل المقطع (رمز ' + a.error.code + ')');
            } catch (e) {}
          }, 900);
          return;
        }
        if (M._muted && M.setMuted) M.setMuted(false);
        M.togglePlay();
        setTimeout(function () { try { if (window.FaseehMusicBar) FaseehMusicBar.render(); } catch (e) {} }, 80);
      }
      music.addEventListener('pointerdown', function () {
        _mLong = false;
        _mPress = setTimeout(function () { _mLong = true; openMusic(); }, 550);
      });
      music.addEventListener('pointercancel', function () { if (_mPress) clearTimeout(_mPress); });

      /* ١١٥: كانَ الزرُّ يستجيبُ لحدثَيِ pointerdown/pointerup وحدهما، فلا يفعلُ شيئًا بنقرةِ click
         (كيبورد Enter/مسافة، أو قارئِ شاشة، أو نقرةٍ برمجيّة). صارَ الفعلُ على click، والضغطُ المطوّلُ يُبقى على pointerdown. */
      music.addEventListener('click', function () {
        if (_mPress) { clearTimeout(_mPress); _mPress = null; }
        if (_mLong) { _mLong = false; return; }
        /* ١٣٤: ضغطةُ الزرِّ تفتحُ مشغّلَ الموسيقى (المقاطعُ والأنماطُ وموسيقاك والحجمُ والتكرارُ
           والاعشوائيّة)، والتشغيلُ والإيقافُ يبقيانِ في المشغّلِ نفسِه وفي الشريط. */
        openMusic();
      });      night.addEventListener('click', toggleNight);
      /* ١٢٦ (D-02): أيقونةُ التنقّلِ زخرفةٌ — النصُّ العربيُّ هو الاسم */
      try {
        document.querySelectorAll('.bottom-nav svg').forEach(function (sv) {
          sv.setAttribute('aria-hidden', 'true');
          sv.setAttribute('focusable', 'false');
        });
      } catch (e) {}
      about.addEventListener('click', openAbout);
      /* ١٢٦: كانَ هذا السطرُ يمحو الـSVG ويعيدُ الإيموجي بلا تحديثِ الاسم — ارتدادٌ في إصلاحِ ١٢٥ */
      window.FaseehSetNightIcon(night, resolveNight(A.active().theme));
    }
  }

  /* ---------- التهيئة ---------- */
  function init() {
    applyTheme(A.active().theme);
    addNavAndHeader();
    injectHomeExtras();
    M.init(A.active().music.volume, A.active().music.loop, A.active().music.shuffle);
    // استدعاءات جسر Android (SAF) للنسخ الاحتياطي على Drive
    window.onDriveBackupDone = function (ok) {
      return toast(ok ? '☁️ تم حفظُ النسخةِ على درايف' : 'تعذّرَ الحفظُ على درايف');
    };
    window.onDriveRestore = function (json) {
      if (json && json.trim()) {
        var r = A.importSnapshot(json);
        if (r.ok) {
          applyTheme(A.active().theme);
          toast('✅ تم استيرادُ الحسابِ من درايف');
        } else toast('❌ ' + (r.error || 'ملف غير صالح'));
      } else {
        toast('❌ لم يُختر ملف صالح');
      }
    };
    // عند تبديل الحساب يُعاد رسم الرئيسية
    A.onChange(function () {
      injectHomeExtras();
      applyTheme(A.active().theme);
      var n = document.getElementById('nightToggleBtn');
      if (n) window.FaseehSetNightIcon(n, resolveNight(A.active().theme));
      if (window.FaseehGamesState) window.FaseehGamesState.reload();
    }); // عزلُ الحالةِ عندَ تبديلِ الحسابِ (تدقيقُ #4)
    if (window.FaseehUpdate) FaseehUpdate.autoCheckIfNeeded();
    if (window.FaseehAccount603) FaseehAccount603.start();
    if (window.FaseehMetrics603) FaseehMetrics603.start();
    if (!localStorage.getItem('faseeh_onboarded_v5')) {
      showOnboarding(null, function () {
        injectHomeExtras();
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);else init();
  window.FaseehV5 = {
    openAccounts: openAccounts,
    openMusic: openMusic,
    openAbout: openAbout,
    openDaily: openDaily,
    openDictation: openDictation,
    openCertificates: openCertificates,
    openLeaderboard: openLeaderboard,
    showOnboarding: showOnboarding
  };
})();
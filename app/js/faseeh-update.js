function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* ============================================================
   فَصِيح — نظام فحص التحديثات (Update Checker)
   يتحقق من رابط موقع صاحب التطبيق (version.json) ويخطر المستخدم
   بوجود نسخة أحدث مع زر تحميل مباشر.
   إعدادات الرابط: نافذة «لمحة عن التطبيق» داخل التطبيق، أو
   عدّل DEFAULT_UPDATE_URL هنا ثم أعد البناء.
   ============================================================ */
(function () {
  'use strict';

  var LS_KEY = 'faseeh_update_url';
  var LS_LAST = 'faseeh_update_last';
  // ⬇️ بعد رفع الموقع ضع رابطه هنا (مثال: https://username.github.io/faseeh/version.json)
  var DEFAULT_UPDATE_URL = 'https://fasee7.github.io/fasee7/version.json';
  /* ١٫١٠: هل قُرِئَ version.json في هذا الفحصِ فعلًا؟ لا نقولُ «محدَّث» بلا قراءة */
  var __freshOk = false;
  function getURL() {
    try {
      return (localStorage.getItem(LS_KEY) || DEFAULT_UPDATE_URL || '').trim();
    } catch (e) {
      return DEFAULT_UPDATE_URL || '';
    }
  }
  function appVersion() {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.appVersion === 'function') {
        return JSON.parse(window.AndroidBridge.appVersion() || '{}');
      }
    } catch (e) {}
    // لا رقمَ إصدارٍ مكتوبًا في الواجهة: البيانُ (AndroidManifest.xml) هو المصدرُ الوحيد،
    // والجسرُ الأصليُّ يقدّم نسخةَ APK الحقيقية. بلا جسرٍ (نسخةُ الويب) يبقى الرقمُ مجهولًا.
    return {
      code: 0,
      name: ''
    };
  }

  // جلب JSON عبر طبقةِ الشبكةِ الموحَّدة (الجسرُ الأصليُّ في التطبيق، بلا fetch)
  function fetchJSON(url) {
    if (!(window.FaseehNet && window.FaseehNet.request)) return Promise.reject(new Error('net_missing'));
    return window.FaseehNet.request('GET', url, {}, null).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function openURL(url) {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.openExternal === 'function') {
        window.AndroidBridge.openExternal(url);
        return;
      }
      window.open(url, '_blank');
    } catch (e) {}
  }
  function el(html) {
    // تدقيقٌ حرج: firstChild كان يُسقِطُ كلَّ جذرٍ بعدَ الأوّل (قالبٌ ذو جذرين ⇒ زرٌّ مفقود ⇒ TypeError).
    // الآن: جذرٌ واحد ⇒ العنصرُ نفسُه (السلوكُ القديم)، وأكثرُ من جذرٍ ⇒ قطعةٌ تحملُ الأبناءَ كلَّهم.
    var t = document.createElement('template');
    t.innerHTML = String(html == null ? '' : html).trim();
    var kids = t.content.children;
    if (kids.length <= 1) return t.content.firstElementChild || t.content.firstChild;
    return t.content;
  }

  /* ── تنظيفُ محتوى التحديثِ القادمِ من الاتصال (تدقيقٌ أمنيٌّ ٥.١٢) ──
     نصوصُ version.json تُهرَّبُ HTMLَ ثم تُحوَّلُ الروابطُ — ولا تُقبلُ إلا https — فلا يُمكنُ
     لأيِّ محتوىٍ خارجيٍّ حقنُ أكوادٍ أو فتحُ مخططاتٍ غيرِ آمنة. */
  // التحقُّقُ البنيويُّ لملفِّ التحديثِ الواردِ من رابطٍ يحدّدهُ المستخدمُ: أنواعٌ وحدودٌ صارمةٌ ثم تهريبٌ عندَ العرضِ
  function validManifest(m) {
    if (!m || _typeof(m) !== 'object' || Array.isArray(m)) return false;
    if (typeof m.versionCode !== 'number' || !Number.isInteger(m.versionCode) || m.versionCode < 0 || m.versionCode > 1000000) return false;
    if (typeof m.versionName !== 'string' || !/^[0-9.]{1,12}$/.test(m.versionName)) return false;
    if (m.notes !== undefined && m.notes !== null && typeof m.notes !== 'string') return false;
    if (m.notes && m.notes.length > 2000) return false;
    if (m.apkUrl !== undefined && m.apkUrl !== null && !/^https:\/\//i.test(String(m.apkUrl))) return false;
    if (m.minSupportedCode !== undefined && !Number.isInteger(Number(m.minSupportedCode))) return false;
    if (!/^https:\/\//i.test(m.apkUrl || '')) return false; // بندُ الخطرِ من مراجعةِ الجولةِ السادسةِ — رابطُ الـAPK https فقط
    return true;
  }
  function escHtml(x) {
    return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  }
  function safeNotes(t) {
    var s = escHtml(String(t == null ? '' : t).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' '));
    s = s.replace(/(https:\/\/[^\s<>"']+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;">$1</a>');
    return s.replace(/\n/g, '<br>');
  }
  function safeURL(u) {
    var s = String(u == null ? '' : u).trim();
    return /^https:\/\//i.test(s) ? s : '';
  }
  function openAppUrl(m) {
    var u = safeURL(m && m.apkUrl);
    if (u) openURL(u);
  }

  /* أرقامٌ عربية-هندية في نافذةِ التحديث، كما في بقيّةِ الواجهة (طلبُ صاحبِ المشروع ١٨ ديسمبر) */
  function arDigits(v) {
    return String(v == null ? '' : v).replace(/[0-9]/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[+d];
    });
  }
  function showUpdateSheet(manifest, current) {
    var sheet = el("<div class=\"v5-overlay\"><div class=\"v5-sheet update-sheet\">\n      <button class=\"v5-close\">\u2715</button>\n      <div class=\"upd-hero\"><span class=\"upd-ic\">\uD83D\uDE80</span>\n        <div><b>\u0646\u0633\u062E\u0629 \u0623\u062D\u062F\u062B \u0645\u062A\u0627\u062D\u0629!</b><small>\u0646\u0633\u062E\u062A\u0643: ".concat(arDigits(escHtml(current.name)) || '؟', " \u2014 \u0627\u0644\u0623\u062D\u062F\u062B: ").concat(arDigits(escHtml(manifest.versionName)) || '؟', "</small></div></div>\n      ").concat(manifest.notes ? "<p class=\"sub upd-notes\">".concat(safeNotes(manifest.notes), "</p>") : '', "\n      <div class=\"dev-links\">\n        <button class=\"v5-btn gold\" id=\"updGo\">\u2B07\uFE0F \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0623\u062D\u062F\u062B</button>\n        <button class=\"v5-btn green\" id=\"updLater\">\u0644\u0627\u062D\u0642\u064B\u0627</button>\n      </div>\n    </div></div>"));
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', function () {
      return sheet.remove();
    });
    sheet.querySelector('#updLater').addEventListener('click', function () {
      return sheet.remove();
    });
    sheet.querySelector('#updGo').addEventListener('click', function () {
      openAppUrl(manifest);
      sheet.remove();
    });
  }
  function showHomeBanner(manifest) {
    var home = document.getElementById('screen-home');
    if (!home || document.getElementById('updateBanner')) return;
    var anchor = home.querySelector('.stats-strip');
    if (!anchor) return;
    var b = el("<div id=\"updateBanner\" class=\"update-banner\">\n      <div><b>\uD83D\uDE80 \u062A\u062D\u062F\u064A\u062B \u062C\u062F\u064A\u062F \u0645\u062A\u0627\u062D: ".concat(escHtml(manifest.versionName) || '', "</b><small>").concat(manifest.notes ? escHtml(String(manifest.notes).slice(0, 70)) : 'حمّل النسخة الأحدث الآن', "</small></div>\n      <button class=\"db-btn\">\u062A\u062D\u062F\u064A\u062B</button></div>"));
    home.insertBefore(b, anchor);
    b.querySelector('button').addEventListener('click', function () {
      return openAppUrl(manifest);
    });
    b.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') openAppUrl(manifest);
    });
  }
  function check(_x) {
    return _check.apply(this, arguments);
  }
  function _check() {
    _check = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(manual) {
      var url, manifest, cur, curCode, newCode, shownKey, alreadyShown, stale, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            __freshOk = false;
            url = getURL();
            if (!(url && !/^https:\/\//i.test(url))) {
              _context.n = 1;
              break;
            }
            if (manual) window.toast && toast('⚠️ رابط التحديث يجب أن يكون https');
            return _context.a(2, null);
          case 1:
            if (!(manual && !url)) {
              _context.n = 2;
              break;
            }
            window.toast && toast('⚠️ أضف رابط موقع التحديثات في «لمحة عن التطبيق» أولًا');
            return _context.a(2, null);
          case 2:
            if (url) {
              _context.n = 3;
              break;
            }
            return _context.a(2, null);
          case 3:
            _context.p = 3;
            _context.n = 4;
            return fetchJSON(url);
          case 4:
            manifest = _context.v;
            if (!validManifest(manifest)) {
              manifest = null;
            } // محتوىٌ بنيتهُ فاسدةٌ يُرفضُ كليًّا (نقطةُ التدقيقِ السريعةِ ٢)
            if (manifest) {
              __freshOk = true;
              try {
                localStorage.setItem(LS_LAST, String(Date.now()));
              } catch (e) {}
            } // التوقيتُ بعدَ نجاحِ الجلبِ لا قبلَه (تدقيقُ #17)
            _context.n = 6;
            break;
          case 5:
            _context.p = 5;
            _t = _context.v;
            if (manual) window.toast && toast('⚠️ تعذّر التحقّق من التحديث — الزرُّ أمامَك يُعيدُه');
            return _context.a(2, null);
          case 6:
            if (manifest) {
              _context.n = 7;
              break;
            }
            if (manual) window.toast && toast('⚠️ ملف التحديث ببنية غير صالحة — راجع رابط التحديثات');
            return _context.a(2, null);
          case 7:
            cur = appVersion();
            curCode = parseInt(cur && cur.code, 10) || 0;
            newCode = parseInt(manifest && manifest.versionCode, 10) || 0; // لا «تحديث متاح» إلا لنسخةٍ أحدثَ فعلًا: versionCode الوارد > المثبَّت، وإلا فلا إشعار (تدقيقُ فحص النسخة)
            /* بندُ المالكِ ٥٫٢٧٫١-أ: مقارنةٌ رقميةٌ صارمةٌ — ما دونَ نسخةِ التطبيقِ يُتجاهَلُ تمامًا بلا أيِّ شريطٍ،
               وما كانتْ نسخةُ التطبيقِ فيها مجهولةً (كودٌ ٠ في الويبِ أو قبلَ جاهوزيةِ الجسرِ) فلا إشعارَ أصلًا فلا إنذارٌ زائف */
            if (!(curCode > 0 && newCode > curCode)) {
              _context.n = 8;
              break;
            }
            showHomeBanner(manifest);
            // النافذةُ تُعرَضُ مرّةً واحدةً لكلِّ إصدارٍ فلا حلقةَ إشعارٍ مع كلِّ فحص (تدقيقُ فحص النسخة)
            shownKey = 'faseeh_update_shown_' + newCode;
            alreadyShown = false;
            try {
              alreadyShown = localStorage.getItem(shownKey) === '1';
            } catch (e) {}
            if (!alreadyShown) {
              showUpdateSheet(manifest, cur);
              try {
                localStorage.setItem(shownKey, '1');
              } catch (e) {}
            }
            return _context.a(2, {
              update: true,
              manifest: manifest
            });
          case 8:
            // لا تحديثَ فعليًّا: أزل أيَّ لافتةٍ باقيةٍ من فحصٍ سابقٍ ولا تعِد الإشعار
            stale = document.getElementById('updateBanner');
            if (stale) stale.remove();
            if (manual) window.toast && toast(__freshOk ? '✅ التطبيق محدَّث لآخر نسخة (' + (manifest.versionName || cur.name) + ')' : '⚠️ تعذّر التحقّق من التحديث — الزرُّ أمامَك يُعيدُه');
            return _context.a(2, {
              update: false,
              manifest: manifest
            });
        }
      }, _callee, null, [[3, 5]]);
    }));
    return _check.apply(this, arguments);
  }
  function autoCheckIfNeeded() {
    var url = getURL();
    if (!url) return;
    var last = 0;
    try {
      last = parseInt(localStorage.getItem(LS_LAST) || '0', 10);
    } catch (e) {}
    var CHECK_EVERY_MS = 6 * 3600 * 1000; // كل ٦ ساعات كما هو موثَّق (تدقيقُ #17)
    if (Date.now() - last < CHECK_EVERY_MS) return;
    /* ٦٫٠٣٫٥ (بندُ المراجع ٤): صفرُ طلبٍ في الإقلاع — الفحصُ بعدَ أوّلِ تفاعلٍ ومرّةً في اليوم */
    (function armCheck() {
      var LS = 'faseeh_update_checked_v1';
      var last = 0;
      try {
        last = Number(localStorage.getItem(LS) || 0) || 0;
      } catch (e) {}
      if (last && Date.now() - last < 86400000) return;
      var done = false;
      var _fire = function fire() {
        if (done) return;
        done = true;
        try {
          localStorage.setItem(LS, String(Date.now()));
        } catch (e) {}
        ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach(function (t) {
          document.removeEventListener(t, _fire, true);
        });
        setTimeout(function () {
          try {
            check(false);
          } catch (e) {}
        }, 1200);
      };
      ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach(function (t) {
        document.addEventListener(t, _fire, true);
      });
    })();
  }
  window.FaseehUpdate = {
    check: check,
    getURL: getURL,
    setURL: function setURL(u) {
      try {
        localStorage.setItem(LS_KEY, (u || '').trim());
      } catch (e) {}
    },
    openURL: openURL,
    appVersion: appVersion,
    autoCheckIfNeeded: autoCheckIfNeeded,
    _gate: function _gate(cur, neu) {
      return parseInt(cur, 10) > 0 && parseInt(neu, 10) > parseInt(cur, 10);
    }
  };
})();
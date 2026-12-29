function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* الحساب والإحصاء الاختياري. لا تُرسل نصوص التدريبات أو المحادثة. */
(function () {
  'use strict';

  if (window.FaseehAccount603) return;
  var STORE = 'faseeh_auth603',
    COUNT = 'faseeh_open603',
    OPT = 'faseeh_usage_consent603',
    QUEUE = 'faseeh_usage_queue603';
  var DELETE = 'faseeh_deletion603';
  var LIMIT = 512,
    MAX_AGE = 7 * 86400000;
  var local = {
    get: function get(k) {
      try {
        return localStorage.getItem(k);
      } catch (_) {
        return null;
      }
    },
    set: function set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch (_) {}
    },
    del: function del(k) {
      try {
        localStorage.removeItem(k);
      } catch (_) {}
    }
  };
  var config = function config() {
    return window.FASEEH_FIREBASE;
  };
  var identity = 'https://identitytoolkit.googleapis.com/v1/';
  var tokenEndpoint = 'https://securetoken.googleapis.com/v1/token';
  var keyQuery = function keyQuery() {
    return '?key=' + encodeURIComponent(config().apiKey);
  };
  var request = function request(m, u, h, b) {
    return window.FaseehNet.request(m, u, h, b);
  };
  var json = {
    'Content-Type': 'application/json'
  };
  var online = function online() {
    return navigator.onLine !== false;
  };
  var showToast = function showToast(m) {
    if (typeof window.toast === 'function') window.toast(m);
  };
  var preview = window.FaseehPreview603 || null;
  var ready = function ready() {
    return (preview || window.FASEEH_603_BACKEND_READY === true) && config() && config().projectId === 'faseeh-app' && config().apiKey && window.FaseehNet;
  };
  var db = function db() {
    return 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(config().projectId) + '/databases/(default)/documents';
  };
  function getSession() {
    try {
      var _window$AndroidBridge;
      var c = local.get(STORE);
      if (!c || !((_window$AndroidBridge = window.AndroidBridge) !== null && _window$AndroidBridge !== void 0 && _window$AndroidBridge.keystoreDecrypt)) return null;
      var d = JSON.parse(AndroidBridge.keystoreDecrypt(c));
      return d.uid && d.refresh && d.token ? d : null;
    } catch (_) {
      return null;
    }
  }
  var user = getSession(),
    authEpoch = 0,
    flushTimer,
    flushing = false,
    refreshJob,
    retryAfter = 0;
  var count = 0,
    initialized = false,
    prompted = false,
    unavailable = false,
    activeDialog,
    gateJob;
  var deletionPending = function deletionPending() {
    return user && local.get(DELETE) === user.uid;
  };
  /* معرّفُ التثبيت: مفتاحُ الموافقة. (قرارُ المالك: الموافقةُ تُربَطُ بالتثبيتِ لا بالـuid،
     لأن الدخولَ المجهولَ قد يُرقّى إلى حسابِ جوجلَ فيتغيّرُ uid فتُضيعُ الموافقةُ بلا سبب.) */
  function installId() {
    try {
      if (window.FaseehMetrics603 && FaseehMetrics603.installId) return FaseehMetrics603.installId();
    } catch (_) {}
    try {
      var k = 'faseeh_install_id603';
      var v = local.get(k);
      if (v) return v;
      v = window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
      local.set(k, v);
      return v;
    } catch (_) {
      return '';
    }
  }
  /* تُقرأُ الموافقةُ من مفتاحِ التثبيتِ دائمًا — لا من uid */
  function consentAt() {
    try {
      var d = JSON.parse(local.get(OPT));
      if (!d || !Number.isFinite(d.at) || d.at <= 0) return 0;
      var iid = installId();
      if (!iid || d.install !== iid) return 0;
      return deletionPending() ? 0 : d.at;
    } catch (_) {
      return 0;
    }
  }
  var savedOpt = function savedOpt() {
    return !!consentAt();
  };
  function saveSession(v) {
    user = v;
    try {
      var _window$AndroidBridge2, _window$AndroidBridge3;
      var encrypted = (_window$AndroidBridge2 = window.AndroidBridge) === null || _window$AndroidBridge2 === void 0 || (_window$AndroidBridge3 = _window$AndroidBridge2.keystoreEncrypt) === null || _window$AndroidBridge3 === void 0 ? void 0 : _window$AndroidBridge3.call(_window$AndroidBridge2, JSON.stringify(v));
      if (encrypted) local.set(STORE, encrypted);else local.del(STORE);
    } catch (_) {
      local.del(STORE);
    }
  }
  function clearAccount() {
    authEpoch++;
    user = null;
    refreshJob = null;
    retryAfter = 0;
    local.del(STORE);
    local.del(QUEUE);
    local.del(OPT);
    local.del(DELETE);
    local.del('faseeh_stats_uid_v1');
    local.del('faseeh_stats_token_v1');
  }
  function limit(_x, _x2) {
    return _limit.apply(this, arguments);
  }
  function _limit() {
    _limit = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(p, ms) {
      var timer;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.p = _context6.n) {
          case 0:
            _context6.p = 0;
            _context6.n = 1;
            return Promise.race([p, new Promise(function (_, reject) {
              timer = setTimeout(function () {
                return reject(new Error('timeout'));
              }, ms);
            })]);
          case 1:
            return _context6.a(2, _context6.v);
          case 2:
            _context6.p = 2;
            clearTimeout(timer);
            return _context6.f(2);
          case 3:
            return _context6.a(2);
        }
      }, _callee6, null, [[0,, 2, 3]]);
    }));
    return _limit.apply(this, arguments);
  }
  /* ٦٫٠٣ — تصحيحُ عيبٍ كامن: كان الشرطُ يقارن `projectId` القادمِ من identitytoolkit
     باسمِ المشروعِ ('faseeh-app')، و**identitytoolkit يعيدُ projectId رقميًّا** (‏'327648392495')
     لا الاسمَ، فكانت المقارنةُ تفشلُ دائمًا فتُعلِنُ الخدمةَ «غيرَ متاحة» وهي متاحة.
     القاعدة: خدمةٌ متاحةٌ لا تُعلنُ نفسَها معطَّلة. فنقارنُ بـ`messagingSenderId` (الرقمُ نفسُه)
     وهو ثابتٌ في الإعداد، ويُقبَلُ أيُّ معرّفِ مشروعٍ غيرِ فارغٍ كبديل. لا تعُدْ إلى المقارنةِ بالاسم. */
  function serviceAvailable() {
    return _serviceAvailable.apply(this, arguments);
  }
  function _serviceAvailable() {
    _serviceAvailable = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
      var r, j, sender, expect, hosts, _t6;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.p = _context7.n) {
          case 0:
            if (!(!ready() || !online())) {
              _context7.n = 1;
              break;
            }
            return _context7.a(2, false);
          case 1:
            _context7.p = 1;
            _context7.n = 2;
            return limit(request('GET', identity + 'projects' + keyQuery()), 4500);
          case 2:
            r = _context7.v;
            if (r.ok) {
              _context7.n = 3;
              break;
            }
            return _context7.a(2, false);
          case 3:
            j = r.json() || {};
            if (!(j.allowPasswordUser === false)) {
              _context7.n = 4;
              break;
            }
            return _context7.a(2, false);
          case 4:
            /* ما يعيدُه identitytoolkit فعلًا: { projectId: '327648392495', authUri: …, authorizedDomains: [...] } */
            sender = String(j.messagingSenderId || j.projectId || '').trim();
            if (sender) {
              _context7.n = 5;
              break;
            }
            return _context7.a(2, false);
          case 5:
            expect = String(config().messagingSenderId || '').trim();
            if (!(expect && sender !== expect)) {
              _context7.n = 6;
              break;
            }
            hosts = Array.isArray(j.authorizedDomains) ? j.authorizedDomains : [];
            if (hosts.some(function (h) {
              return String(h).indexOf('faseeh-app') >= 0;
            })) {
              _context7.n = 6;
              break;
            }
            return _context7.a(2, false);
          case 6:
            return _context7.a(2, true);
          case 7:
            _context7.p = 7;
            _t6 = _context7.v;
            return _context7.a(2, false);
        }
      }, _callee7, null, [[1, 7]]);
    }));
    return _serviceAvailable.apply(this, arguments);
  }
  function refresh() {
    return _refresh.apply(this, arguments);
  }
  function _refresh() {
    _refresh = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
      var epoch, previous, task;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.p = _context9.n) {
          case 0:
            if (!(!user || !online() || !ready())) {
              _context9.n = 1;
              break;
            }
            return _context9.a(2, '');
          case 1:
            if (!(user.exp > Date.now() + 60000)) {
              _context9.n = 2;
              break;
            }
            return _context9.a(2, user.token);
          case 2:
            if (!refreshJob) {
              _context9.n = 3;
              break;
            }
            return _context9.a(2, refreshJob);
          case 3:
            epoch = authEpoch, previous = user;
            task = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
              var _d$error, r, d, _t7;
              return _regenerator().w(function (_context8) {
                while (1) switch (_context8.p = _context8.n) {
                  case 0:
                    _context8.p = 0;
                    _context8.n = 1;
                    return request('POST', tokenEndpoint + keyQuery(), {
                      'Content-Type': 'application/x-www-form-urlencoded'
                    }, 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(previous.refresh));
                  case 1:
                    r = _context8.v;
                    d = r.json();
                    if (!(epoch !== authEpoch)) {
                      _context8.n = 2;
                      break;
                    }
                    return _context8.a(2, '');
                  case 2:
                    if (!(r.ok && d.user_id === previous.uid && d.id_token && d.refresh_token)) {
                      _context8.n = 3;
                      break;
                    }
                    saveSession({
                      uid: d.user_id,
                      token: d.id_token,
                      refresh: d.refresh_token,
                      exp: Date.now() + (Number(d.expires_in) || 3600) * 1000
                    });
                    return _context8.a(2, d.id_token);
                  case 3:
                    if (/^(USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|TOKEN_EXPIRED)$/.test(((_d$error = d.error) === null || _d$error === void 0 ? void 0 : _d$error.message) || '')) {
                      clearAccount();
                      maybePrompt();
                    }
                    _context8.n = 5;
                    break;
                  case 4:
                    _context8.p = 4;
                    _t7 = _context8.v;
                  case 5:
                    return _context8.a(2, '');
                }
              }, _callee8, null, [[0, 4]]);
            }))();
            refreshJob = task;
            _context9.p = 4;
            _context9.n = 5;
            return task;
          case 5:
            return _context9.a(2, _context9.v);
          case 6:
            _context9.p = 6;
            if (refreshJob === task) refreshJob = null;
            return _context9.f(6);
          case 7:
            return _context9.a(2);
        }
      }, _callee9, null, [[4,, 6, 7]]);
    }));
    return _refresh.apply(this, arguments);
  }
  function readQueue() {
    try {
      var q = JSON.parse(local.get(QUEUE) || '[]');
      return Array.isArray(q) ? q.filter(function (e) {
        return e && e.uid === (user === null || user === void 0 ? void 0 : user.uid) && consentAt() > 0 && e.at >= consentAt() && Date.now() - e.at <= MAX_AGE;
      }).slice(-LIMIT) : [];
    } catch (_) {
      return [];
    }
  }
  var sections = new Set(['mix', 'all', 'usul', 'nahw', 'sarf', 'balagha', 'irab', 'quranirab', 'quran', 'masdar', 'qirab', 'derive', 'khata', 'tadqiq', 'sniper', 'blitz', 'adad', 'adhad', 'dakhil', 'dabt', 'gharib', 'imla', 'adab', 'shir', 'nathr', 'amthal', 'alfaz', 'furuq', 'rasm', 'arud', 'nazm', 'masadir', 'tahwil', 'diyajir', 'afsah', 'qul', 'tashwih', 'kutub', 'alghaz', 'reading']);
  var key = function key(v) {
    return typeof v === 'string' && /^[A-Za-z0-9_-]{1,96}$/.test(v) ? v : '';
  };
  var levels = new Set(['ناشئ', 'شباب', 'محب', 'متخصص']);
  var types = new Set(['unclear', 'all_wrong', 'answer_wrong', 'typo', 'other']);
  var randomId = function randomId() {
    return Array.from(window.crypto.getRandomValues(new Uint32Array(4)), function (n) {
      return n.toString(16).padStart(8, '0');
    }).join('');
  };
  /* =====================================================================
     ٦٫٠٣٫٦ (بندُ المراجعِ الأوّل): جسرُ «إحصائي».
     إحصائي يقرأُ users وevents فقط — لا usage603 ولا metrics. وهذا الجسرُ
     يكتبُ إليهما عندَ الموافقةِ والدخول، فيرى حماده في «إحصائي» ما يحدثُ فعلًا.
     لا يُرسَلُ شيءٌ بلا موافقةٍ ولا بلا دخول، وكلُّ فشلٍ صامتٌ لا يُعطّلُ اللعب.
     ===================================================================== */
  /* ٦٫٠٣٫٧ (بندُ المراجع ٣): لا active في events — كان يُكتبُ كلَّ دقيقةٍ فيُضخّمُ الإحصاءَ ويستهلكُ الحصة */
  var EV_TYPES = {
    open: 'open',
    session: 'open',
    game: 'game',
    error: 'error'
  };
  function appVer() {
    try {
      if (window.FaseehUpdate && FaseehUpdate.appVersion) {
        var a = FaseehUpdate.appVersion();
        return String(a && (a.name || a.versionName) || '');
      }
    } catch (e) {}
    try {
      var _document$querySelect;
      return String(((_document$querySelect = document.querySelector('[data-app-ver]')) === null || _document$querySelect === void 0 ? void 0 : _document$querySelect.textContent) || '').trim();
    } catch (e) { try { if (window.faseehLogError) window.faseehLogError('account-v603', 'sync', e); } catch (_) {}
      return '';
    }
  }
  function bridgeEvent(type, fields, eventId) {
    var t = EV_TYPES[type];
    if (!t || !savedOpt() || !ready() || !user || !online()) return;
    var u = user.uid,
      at = Date.now();
    /* 6.03.13: معرّفٌ واحدٌ للحدث. كان الجسرُ يولّد معرّفًا وقائمةُ الانتظارِ معرّفًا آخر،
       فصار الحدثُ الواحد يُكتب مرّتين بعد تحويلِ التفريغِ إلى events. الآن يتطابقان،
       وإعادةُ المحاولةِ تصطدمُ بـexists:false فتُحدِّث لا تُكرّر. */
    var id = eventId || randomId();
    var doc = 'projects/' + config().projectId + '/databases/(default)/documents/events/' + id;
    var f = {
      uid: {
        stringValue: u
      },
      type: {
        stringValue: t
      }
    };
    if (t === 'game') f.game = {
      stringValue: String(fields && fields.game || '')
    };
    if (t === 'error') f.kind = {
      stringValue: String(fields && (fields.kind || fields.section) || 'unknown')
    };
    _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var tk, body, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.p = 0;
            _context.n = 1;
            return refresh();
          case 1:
            tk = _context.v;
            if (tk) {
              _context.n = 2;
              break;
            }
            return _context.a(2);
          case 2:
            body = JSON.stringify({
              writes: [{
                update: {
                  name: doc,
                  fields: f
                },
                updateTransforms: [{
                  fieldPath: 'ts',
                  setToServerValue: 'REQUEST_TIME'
                }]
              }]
            });
            _context.n = 3;
            return request('POST', db() + ':commit', _objectSpread(_objectSpread({}, json), {}, {
              Authorization: 'Bearer ' + tk
            }), body);
          case 3:
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
          case 5:
            return _context.a(2);
        }
      }, _callee, null, [[0, 4]]);
    }))();
    if (t === 'open') bridgeUser(u);
  }
  function bridgeUser(u) {
    _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var tk, doc, f, nm, em, av, body, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            _context2.p = 0;
            _context2.n = 1;
            return refresh();
          case 1:
            tk = _context2.v;
            if (tk) {
              _context2.n = 2;
              break;
            }
            return _context2.a(2);
          case 2:
            doc = 'projects/' + config().projectId + '/databases/(default)/documents/users/' + u;
            f = {
              uid: {
                stringValue: u
              }
            };
            /* الجلسةُ في الذاكرةِ (user) صارت تحملُ email وname من saveSession */
            nm = String(user && (user.displayName || user.name) || '');
            if (nm) f.name = {
              stringValue: nm
            };
            em = String(user && user.email || '');
            if (em) f.email = {
              stringValue: em
            };
            av = appVer();
            if (av) f.appVersion = {
              stringValue: av
            };
            body = JSON.stringify({
              writes: [{
                update: {
                  name: doc,
                  fields: f
                },
                updateMask: {
                  fieldPaths: Object.keys(f)
                },
                updateTransforms: [{
                  fieldPath: 'lastOpen',
                  setToServerValue: 'REQUEST_TIME'
                }]
              }]
            });
            _context2.n = 3;
            return request('POST', db() + ':commit', _objectSpread(_objectSpread({}, json), {}, {
              Authorization: 'Bearer ' + tk
            }), body);
          case 3:
            _context2.n = 5;
            break;
          case 4:
            _context2.p = 4;
            _t2 = _context2.v;
          case 5:
            return _context2.a(2);
        }
      }, _callee2, null, [[0, 4]]);
    }))();
  }
  function record(type, e) {
    if (!savedOpt()) return Promise.resolve(false);
    /* 6.03.13: بلا مستخدمٍ لا شيءَ يُرسَل. كان يستعملُ user.uid فيرمي عند الزائر
       فيضيع الحدثُ صامتًا. وقواعدُ events تشترطُ uid == auth.uid، فلا كتابةَ لزائرٍ
       بلا فتحِ كتابةٍ مجهولةٍ في القواعد، والموافقةُ نفسُها لا تُؤخذ إلا بعد الدخول. */
    if (!user) return Promise.resolve(false);
    var fields = {};
    e = e || {};
    if (type === 'game') {
      if (!(fields.game = key(e.game))) return Promise.resolve(false);
    } else if (type === 'answer') {
      if (typeof e.correct !== 'boolean') return Promise.resolve(false);
      fields.section = sections.has(e.section) ? e.section : 'mix';
      fields.level = levels.has(e.level) ? e.level : 'غير محدد';
      fields.correct = e.correct;
    } else if (type === 'question_report') {
      if (!(fields.question = key(e.question)) || !types.has(e.category)) return Promise.resolve(false);
      fields.category = e.category;
    } else if (type === 'error') {
      fields.kind = key(e.kind) || 'unknown';
    } else if (!['open', 'session', 'contact_developer', 'active'].includes(type)) return Promise.resolve(false);
    var q = readQueue(),
      at = Date.now();
    var id = randomId();
    /* 6.03.13: لا يُدرَجُ في الانتظارِ إلا نوعٌ تقبلُه قواعدُ events (open/game/error).
       وما لا نوعَ له (مثل question_report) يذهب إلى مساره الخاص ولا يُزاحمُ الأحداث. */
    if (EV_TYPES[type]) {
      q.push({
        id: id,
        uid: user.uid,
        at: at,
        type: type,
        fields: fields
      });
      local.set(QUEUE, JSON.stringify(q.slice(-LIMIT)));
    }
    scheduleFlush(250);
    /* الجسرُ إلى «إحصائي» — لا يمنعُ اللعبَ ولا يرمي */
    try {
      bridgeEvent(type, fields, id);
    } catch (e) {}
    return Promise.resolve(true);
  }
  function scheduleFlush(ms) {
    if (!savedOpt() || !online() || !ready()) return;
    clearTimeout(flushTimer);
    flushTimer = setTimeout(flush, Math.max(ms || 0, retryAfter - Date.now()));
  }
  function payload(e) {
    var fields = {
      uid: {
        stringValue: e.uid
      },
      type: {
        stringValue: e.type
      },
      ts: {
        timestampValue: new Date(e.at).toISOString()
      }
    };
    Object.entries(e.fields).forEach(function (_ref3) {
      var _ref4 = _slicedToArray(_ref3, 2),
        k = _ref4[0],
        v = _ref4[1];
      fields[k] = typeof v === 'boolean' ? {
        booleanValue: v
      } : {
        stringValue: v
      };
    });
    return fields;
  }
  function flush() {
    return _flush.apply(this, arguments);
  }
  function _flush() {
    _flush = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
      var epoch, u, _loop, _ret, i, _t8;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.p = _context1.n) {
          case 0:
            if (!(flushing || !savedOpt() || !online() || !ready() || !user || !readQueue().length)) {
              _context1.n = 1;
              break;
            }
            return _context1.a(2);
          case 1:
            flushing = true;
            epoch = authEpoch, u = user.uid;
            _context1.p = 2;
            _loop = /*#__PURE__*/_regenerator().m(function _loop() {
              var item, t, route, headers, doc, r, done, _check$json$fields, check;
              return _regenerator().w(function (_context0) {
                while (1) switch (_context0.n) {
                  case 0:
                    item = readQueue()[0];
                    if (item) {
                      _context0.n = 1;
                      break;
                    }
                    return _context0.a(2, 0);
                  case 1:
                    _context0.n = 2;
                    return refresh();
                  case 2:
                    t = _context0.v;
                    if (!(!savedOpt() || authEpoch !== epoch || user.uid !== u)) {
                      _context0.n = 3;
                      break;
                    }
                    return _context0.a(2, 0);
                  case 3:
                    if (t) {
                      _context0.n = 4;
                      break;
                    }
                    retryAfter = Date.now() + 60000;
                    return _context0.a(2, 0);
                  case 4:
                    /* 6.03.13: مصدرٌ واحدٌ للحقيقة. كان يكتب نسخةً ثانيةً في
                       usage603/{uid}/event603Items ولا يقرأها إحصائي. صار يكتب events/{id}
                       بنفس معرّفِ الحدث، فإعادةُ المحاولةِ تُحدِّث الوثيقةَ نفسَها لا تُكرّرها. */
                    route = '/events/' + item.id;
                    headers = _objectSpread(_objectSpread({}, json), {}, {
                      Authorization: 'Bearer ' + t
                    });
                    doc = 'projects/' + config().projectId + '/databases/(default)/documents' + route;
                    _context0.n = 5;
                    return request('POST', db() + ':commit', headers, JSON.stringify({
                      writes: [{
                        update: {
                          name: doc,
                          fields: payload({
                            uid: item.uid,
                            type: EV_TYPES[item.type] || item.type,
                            at: item.at,
                            fields: item.fields
                          })
                        },
                        currentDocument: {
                          exists: false
                        }
                      }]
                    }));
                  case 5:
                    r = _context0.v;
                    if (!(!savedOpt() || authEpoch !== epoch || user.uid !== u)) {
                      _context0.n = 6;
                      break;
                    }
                    return _context0.a(2, 0);
                  case 6:
                    done = r.ok;
                    if (!(!done && (r.status === 409 || [400, 412].includes(r.status)))) {
                      _context0.n = 8;
                      break;
                    }
                    _context0.n = 7;
                    return request('GET', db() + route, headers);
                  case 7:
                    check = _context0.v;
                    done = check.ok && ((_check$json$fields = check.json().fields) === null || _check$json$fields === void 0 || (_check$json$fields = _check$json$fields.uid) === null || _check$json$fields === void 0 ? void 0 : _check$json$fields.stringValue) === u;
                  case 8:
                    if (!(!savedOpt() || authEpoch !== epoch || user.uid !== u)) {
                      _context0.n = 9;
                      break;
                    }
                    return _context0.a(2, 0);
                  case 9:
                    if (!done) {
                      _context0.n = 10;
                      break;
                    }
                    local.set(QUEUE, JSON.stringify(readQueue().filter(function (e) {
                      return e.id !== item.id;
                    })));
                    retryAfter = 0;
                    _context0.n = 11;
                    break;
                  case 10:
                    if (r.status === 401 && user) user.exp = 0;
                    retryAfter = Date.now() + (r.status === 403 ? 300000 : 60000);
                    return _context0.a(2, 0);
                  case 11:
                    return _context0.a(2);
                }
              }, _loop);
            });
            i = 0;
          case 3:
            if (!(i < 20 && savedOpt() && authEpoch === epoch && user.uid === u)) {
              _context1.n = 6;
              break;
            }
            return _context1.d(_regeneratorValues(_loop()), 4);
          case 4:
            _ret = _context1.v;
            if (!(_ret === 0)) {
              _context1.n = 5;
              break;
            }
            return _context1.a(3, 6);
          case 5:
            i++;
            _context1.n = 3;
            break;
          case 6:
            _context1.n = 8;
            break;
          case 7:
            _context1.p = 7;
            _t8 = _context1.v;
            retryAfter = Date.now() + 60000;
          case 8:
            _context1.p = 8;
            flushing = false;
            if (savedOpt() && readQueue().length) scheduleFlush(1000);
            return _context1.f(8);
          case 9:
            return _context1.a(2);
        }
      }, _callee0, null, [[2, 7, 8, 9]]);
    }));
    return _flush.apply(this, arguments);
  }
  function makeDialog(id, html) {
    var d = document.createElement('dialog');
    d.id = id;
    d.className = 'account603-dialog v5-sheet';
    d.dir = 'rtl';
    d.innerHTML = html;
    document.body.appendChild(d);
    if (typeof d.showModal === 'function') d.showModal();else {
      d.setAttribute('open', '');
      d.classList.add('account603-nonmodal');
    }
    d.addEventListener('close', function () {
      return d.remove();
    }, {
      once: true
    });
    return d;
  }
  function dismiss(d) {
    if (typeof d.close === 'function' && d.open) d.close();
    d.remove();
  }
  /* ١١٣: كانَ النداءُ إلى hideLoginUI وهي غيرُ معرَّفةٍ في أيِّ ملفٍّ،
     فيُبتلَعُ الخطأُ ويبقى الزرُّ ظاهرًا بلا وظيفةٍ. صارَ الإخفاءُ محلّيًّا
     معَ بيانٍ صريحٍ للمستخدمِ في #loginState. */
  function hideLoginUI() {
    try {
      var b = document.getElementById('loginBtn');
      if (b) {
        b.hidden = true;
        b.style.display = 'none';
      }
      var s = document.getElementById('loginState');
      if (s) s.textContent = '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d \u0627\u0644\u0622\u0646 \u2014 \u062a\u062d\u0642\u0651\u0642 \u0645\u0646 \u0627\u0644\u0627\u062a\u0635\u0627\u0644 \u062b\u0645\u0651 \u0623\u0639\u062f \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629';
    } catch (e) {}
  }
  /* ١٣١: كلُّ نصٍّ يقولُ «أعِدِ المحاولة» يُصرَفُ بزرِّ إعادةٍ حقيقيٍّ بجانبِه */
  function retryMsg(el, text, fn, label) {
    if (!el) return null;
    el.textContent = text;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'acct-retry';
    b.textContent = label || 'أعِدِ المحاولة';
    b.style.cssText = 'display:block;margin:7px 0 0;padding:8px 14px;border:0;border-radius:10px;background:var(--green-900,#0e4632);color:#fff;font-family:inherit;font-weight:900;font-size:12.5px;cursor:pointer;';
    b.addEventListener('click', function () {
      if (b.disabled) return;
      b.disabled = true;
      b.textContent = '…';
      try { fn(); } catch (e) {}
      /* ١٣٣: يُعادُ التفعيلُ عندَ انتهاءِ الطلبِ فعلًا (كتابةُ نتيجةٍ جديدةٍ في العنصر) لا بمؤقّتٍ فقط */
      var done = false;
      var restore = function () {
        if (done) return;
        done = true;
        try { if (mo) mo.disconnect(); } catch (e) {}
        if (b.isConnected) { b.disabled = false; b.textContent = label || 'أعِدِ المحاولة'; }
      };
      var mo = null;
      try {
        if (typeof MutationObserver !== 'undefined') {
          mo = new MutationObserver(function () { if (!b.disabled || b.textContent === '…') restore(); });
          mo.observe(el, { childList: true, characterData: true, subtree: true });
        }
      } catch (e) {}
      setTimeout(restore, 12000);
    });
    el.appendChild(b);
    return b;
  }
  function openAuth(required) {
    if (user || activeDialog !== null && activeDialog !== void 0 && activeDialog.isConnected) return;
    /* ٦٫٠٣٫٥: لا نُعرض عجزًا للمستخدم — الزرُّ يُخفى إن لم تكن الخدمةُ جاهزة (بندُ المراجع ٢) */
    if (!ready()) {
      try {
        hideLoginUI();
      } catch (e) {}
      return;
    }
    var d = makeDialog('account603', '<h2>حساب فصيح</h2><p id="a603intro" class="sub"></p>' + '<form><label>البريد الإلكتروني<input class="v5-input" name="email" type="email" autocomplete="email" required></label>' + '<label>كلمة المرور<input class="v5-input" name="password" type="password" autocomplete="current-password"></label>' + '<button class="v5-btn green" type="submit" value="signin">تسجيل الدخول</button>' + '<button class="v5-btn gold" type="submit" value="signup">إنشاء حساب</button>' + '<button class="v5-btn ghost" type="submit" value="reset">إعادة تعيين كلمة المرور</button></form>' + /* ٦٫٠٣٫٧ (بندُ المراجع ٦): زرُّ دخولِ جوجل — الجسرُ فيه firebaseGoogleSignIn ولم يكن له زرّ */
    function () {
      try {
        if (window.AndroidBridge && typeof window.AndroidBridge.firebaseGoogleSignIn === 'function') {
          return '<button id="a603google" class="v5-btn" type="button" style="width:100%;margin-top:8px;background:#fff;color:#1F2124;border:1.5px solid var(--line,#E0E4E7);">الدخولُ بحسابِ Google</button>';
        }
      } catch (e) {}
      return '';
    }() + '<p id="a603status" role="status" aria-live="polite"></p><a href="https://fasee7.github.io/fasee7/privacy-policy.html" target="_blank" rel="noopener">سياسة الخصوصية</a>' + '<button id="a603later" class="v5-btn ghost" type="button"></button>');
    activeDialog = d;
    try {
      var gb = d.querySelector('#a603google');
      if (gb) gb.addEventListener('click', function () {
        var started = false;
        try {
          window.AndroidBridge.firebaseGoogleSignIn('');
          started = true;
        } catch (e) {}
        if (started) {
          try {
            dismiss(d);
          } catch (e) {}
          return;
        }
        /* ١٣١: فشلُ البدءِ يبقى في الورقةِ ومعَه زرُّ إعادةٍ حقيقيّ */
        retryMsg(d.querySelector('#a603status'), 'تعذّر بدءُ الدخولِ بجوجل. أعِدِ المحاولة.', function () {
          if (gb.isConnected) gb.click();
        });
      });
    } catch (e) {}
    var form = d.querySelector('form'),
      status = d.querySelector('#a603status'),
      later = d.querySelector('#a603later');
    var locked = !!required && !d.classList.contains('account603-nonmodal');
    var paint = function paint() {
      d.querySelector('#a603intro').textContent = locked ? 'سجّل دخولك للمتابعة. مشاركة إحصاءات الاستخدام اختيارية.' : 'سجّل دخولك بالبريد الإلكتروني، أو تابع بلا حساب الآن.';
      /* ١٠٩: البوّابةُ لا تُقفَلُ بلا مخرج — «لاحقًا» تبقى وتُكملُ الاستخدامَ حتى في حالةِ الإلزام */
      later.textContent = 'لاحقًا — استخدم التطبيق بلا حساب';
    };
    paint();
    d.addEventListener('cancel', function (e) {
      if (locked) e.preventDefault();
    });
    later.onclick = function () {
      var _window$AndroidBridge4;
      if (!locked) dismiss(d);else if ((_window$AndroidBridge4 = window.AndroidBridge) !== null && _window$AndroidBridge4 !== void 0 && _window$AndroidBridge4.closeForAccountGate) { try { localStorage.setItem('faseeh_gate_later_v1', '1'); } catch (e) {} AndroidBridge.closeForAccountGate(); }else {
        try { localStorage.setItem('faseeh_gate_later_v1', '1'); } catch (e) {}
        try { dismiss(d); } catch (e) { status.textContent = 'أغلق هذه الصفحة للخروج.'; }
      }
    };
    var lost = function lost() {
      locked = false;
      unavailable = true;
      paint();
      status.textContent = 'خدمة التسجيل غير متاحة الآن. يمكنك المتابعة بلا حساب.';
    };
    window.addEventListener('offline', lost);
    d.addEventListener('close', function () {
      return window.removeEventListener('offline', lost);
    }, {
      once: true
    });
    form.onsubmit = /*#__PURE__*/function () {
      var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(e) {
        var _e$submitter;
        var action, email, pass, buttons, op, body, _v$error, r, v, code, _t3;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              e.preventDefault();
              action = ((_e$submitter = e.submitter) === null || _e$submitter === void 0 ? void 0 : _e$submitter.value) || 'signin';
              email = form.elements.email.value.trim().toLowerCase(), pass = form.elements.password;
              if (!(preview && email !== preview.email)) {
                _context3.n = 1;
                break;
              }
              status.textContent = preview.rejectEmail;
              return _context3.a(2);
            case 1:
              if (!(action !== 'reset' && !pass.value)) {
                _context3.n = 2;
                break;
              }
              status.textContent = 'أدخل كلمة المرور.';
              pass.focus();
              return _context3.a(2);
            case 2:
              if (!(!ready() || !online())) {
                _context3.n = 3;
                break;
              }
              lost();
              return _context3.a(2);
            case 3:
              buttons = Array.from(form.querySelectorAll('button'));
              buttons.forEach(function (b) {
                return b.disabled = true;
              });
              status.textContent = 'جارٍ الاتصال…';
              op = action === 'reset' ? 'sendOobCode' : action === 'signup' ? 'signUp' : 'signInWithPassword';
              body = action === 'reset' ? {
                requestType: 'PASSWORD_RESET',
                email: email
              } : {
                email: email,
                password: pass.value,
                returnSecureToken: true
              };
              pass.value = '';
              _context3.p = 4;
              _context3.n = 5;
              return request('POST', identity + 'accounts:' + op + keyQuery(), json, JSON.stringify(body));
            case 5:
              r = _context3.v;
              if (d.isConnected) {
                _context3.n = 6;
                break;
              }
              return _context3.a(2);
            case 6:
              v = r.json(), code = (((_v$error = v.error) === null || _v$error === void 0 ? void 0 : _v$error.message) || '').split(' : ')[0];
              if (!(!r.status || r.status >= 500 || /^(OPERATION_NOT_ALLOWED|PROJECT_NOT_FOUND|API_KEY_INVALID)$/.test(code))) {
                _context3.n = 7;
                break;
              }
              lost();
              return _context3.a(2);
            case 7:
              if (!(action === 'reset' && (r.ok || code === 'EMAIL_NOT_FOUND'))) {
                _context3.n = 8;
                break;
              }
              status.textContent = 'إن كان البريد مسجّلًا، فستصلك رسالة لإعادة تعيين كلمة المرور.';
              return _context3.a(2);
            case 8:
              if (!(!r.ok || !v.localId || !v.idToken || !v.refreshToken)) {
                _context3.n = 9;
                break;
              }
              var _authMsg = {
                EMAIL_EXISTS: 'هذا البريد مسجّل. اختر تسجيل الدخول.',
                WEAK_PASSWORD: 'اختر كلمة مرور أقوى.',
                INVALID_EMAIL: 'تحقّق من صيغة البريد الإلكتروني.'
              }[code];
              if (_authMsg) {
                status.textContent = _authMsg;
              } else {
                retryMsg(status, code === 'TOO_MANY_ATTEMPTS_TRY_LATER' ? 'محاولات كثيرة. أعِدِ المحاولة لاحقًا.' : 'تعذّر إتمام الطلب. أعِدِ المحاولة.', function () {
                  try {
                    if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
                  } catch (e) {}
                });
              }
              return _context3.a(2);
            case 9:
              authEpoch++;
              local.del(QUEUE);
              local.del(OPT);
              saveSession({
                uid: v.localId,
                token: v.idToken,
                refresh: v.refreshToken,
                exp: Date.now() + (Number(v.expiresIn) || 3600) * 1000,
                email: String(v.email || ''),
                name: String(v.displayName || '')
              });
              dismiss(d);
              hideBar();
              showToast((preview === null || preview === void 0 ? void 0 : preview.signedIn) || 'تم تسجيل الدخول.');
              consentSheet();
              _context3.n = 11;
              break;
            case 10:
              _context3.p = 10;
              _t3 = _context3.v;
              lost();
            case 11:
              _context3.p = 11;
              buttons.forEach(function (b) {
                return b.disabled = false;
              });
              return _context3.f(11);
            case 12:
              return _context3.a(2);
          }
        }, _callee3, null, [[4, 10, 11, 12]]);
      }));
      return function (_x3) {
        return _ref5.apply(this, arguments);
      };
    }();
  }
  /* ٦٫٠٣٫٧ (بندُ المراجع ١): الحشوةُ من ارتفاعِ الشريطِ الفعليّ، وتُطبَّقُ على كلِّ حاويةِ تمريرٍ —
     لا على #mainScroll وحدَها (شاشةُ اللوحةِ ليست فيه) */
  /* ١٥٤: الحجزُ من مستطيلِ الشريطِ الفعليِّ لا من offsetHeight (كانَ يُقرأُ قبلَ التخطيطِ فيبقى 50px)
     ولا من رقمٍ ثابتٍ يتجاهلُ bottom:76px. والحشوُ يُكتَبُ في متغيّرٍ لأنّ قاعدةَ .screen
     في faseeh-103.css تحملُ !important فتغلِبُ أيَّ paddingٍ سطريّ. */
  function barReserve() {
    var b = document.getElementById('reminder603');
    if (!b) return 0;
    var r = b.getBoundingClientRect();
    if (!r.height) return 0;
    return Math.max(0, Math.round(window.innerHeight - r.top) + 8);
  }
  function barSpace() {
    var b = document.getElementById('reminder603');
    /* موضعُ الشريطِ: ملتصقٌ بشريطِ التنقّلِ بفراغٍ 8px بدلَ bottom:76px المعلَّق */
    try {
      var nav = document.querySelector('.bottom-nav');
      var navH = nav ? Math.round(nav.getBoundingClientRect().height) : 57;
      if (b && getComputedStyle(b).position === 'fixed') b.style.bottom = (navH + 8) + 'px';
    } catch (e) {}
    var reserve = barReserve();
    try {
      if (reserve) document.documentElement.style.setProperty('--reminder-reserve', reserve + 'px');
      else document.documentElement.style.removeProperty('--reminder-reserve');
    } catch (e) {}
    var pad = reserve ? reserve + 'px' : '';
    try {
      document.body.style.paddingBottom = pad;
    } catch (e) {}
    var m = document.getElementById('mainScroll');
    if (m) m.style.paddingBottom = pad;
    try {
      document.querySelectorAll('.screen').forEach(function (el) {
        el.style.paddingBottom = pad;
      });
      if (b && window.requestAnimationFrame) window.requestAnimationFrame(function () {
        var p2 = barReserve();
        try {
          if (p2) document.documentElement.style.setProperty('--reminder-reserve', p2 + 'px');
          document.body.style.paddingBottom = p2 ? p2 + 'px' : '';
        } catch (e) {}
        var m2 = document.getElementById('mainScroll');
        if (m2) m2.style.paddingBottom = p2 ? p2 + 'px' : '';
        document.querySelectorAll('.screen').forEach(function (el) { el.style.paddingBottom = p2 ? p2 + 'px' : ''; });
      });
    } catch (e) {}
  }
  /* ٦٫٠٣٫٨: لا شريطَ على شاشة اللوحة — من فتح اللوحةَ فهو يعملُ، فلا تذكيرَ فوق مفاتيحه.
     ويُعادُ الشريطُ على بقيّة الشاشاتِ عند مغادرتها، بلا حشوةٍ باقية */
  var lastBarNote = '',
    barSuppressed = false;
  function isKb() {
    var k = document.getElementById('screen-keyboard');
    return !!(k && k.classList.contains('active'));
  }
  function syncBar() {
    if (isKb()) {
      if (document.getElementById('reminder603')) {
        document.getElementById('reminder603').remove();
        barSuppressed = true;
        barSpace();
      }
      return;
    }
    if (barSuppressed && !document.getElementById('reminder603') && !user) {
      barSuppressed = false;
      showBar(lastBarNote);
    }
  }
  function watchScreens() {
    try {
      document.querySelectorAll('.screen').forEach(function (el) {
        new MutationObserver(syncBar).observe(el, {
          attributes: true,
          attributeFilter: ['class']
        });
      });
      syncBar();
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchScreens);else watchScreens();
  function hideBar() {
    var _document$getElementB;
    /* «لاحقًا» تُلزِم: تُخزَّنُ النقرةُ فلا يعودُ الشريطُ كلَّ إقلاعٍ، ويعودُ بعدَ أسبوعين */
    try { localStorage.setItem('faseeh_signin_nudge_off', String(Date.now())); } catch (e) {}
    barSuppressed = false;
    lastBarNote = '';
    (_document$getElementB = document.getElementById('reminder603')) === null || _document$getElementB === void 0 || _document$getElementB.remove();
    barSpace();
  }
  function showBar(note) {
    lastBarNote = String(note || '');
    try {
      var off = parseInt(localStorage.getItem('faseeh_signin_nudge_off') || '0', 10) || 0;
      if (off && Date.now() - off < 14 * 24 * 60 * 60 * 1000) { barSuppressed = true; return; }
    } catch (e) {}
    if (isKb()) {
      barSuppressed = true;
      return;
    }
    if (document.getElementById('reminder603')) return;
    var b = document.createElement('div');
    b.id = 'reminder603';
    b.dir = 'rtl';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'تذكير بالتسجيل');
    /* ٢٨١: لا يُدمَجُ نصٌّ في innerHTML بلا هروب — span وحدَه بـtextContent، والأزرارُ تُبنى بعُقد */
    var _sp = document.createElement('span');
    _sp.textContent = note ? note : 'سجّل دخولك إلى فصيح.';
    b.innerHTML = '';
    b.appendChild(_sp);
    var _go = document.createElement('button'); _go.type = 'button'; _go.textContent = 'تسجيل الدخول';
    var _no = document.createElement('button'); _no.type = 'button'; _no.textContent = 'لاحقًا';
    b.appendChild(_go); b.appendChild(_no);
    var _b$querySelectorAll = b.querySelectorAll('button'),
      _b$querySelectorAll2 = _slicedToArray(_b$querySelectorAll, 2),
      go = _b$querySelectorAll2[0],
      no = _b$querySelectorAll2[1];
    go.onclick = function () {
      hideBar();
      openAuth(false);
    };
    no.onclick = hideBar;
    document.body.appendChild(b);
    /* ٦٫٠٣: الشريطُ ثابتٌ أسفلَ الشاشة، وكان يغطّي آخرَ ما في الصفحةِ (رأينا مرجعَ «درّة تراثية» مغطًّى).
       فتُضافُ مساحةٌ سفليةٌ للمحتوى ما دامَ الشريطُ ظاهرًا. */
    barSpace();
    try {
      window.addEventListener('resize', barSpace);
    } catch (e) {}
    try {
      setTimeout(barSpace, 60);
    } catch (e) {}
  }
  function gateDeferred() {
    try { return local.get('faseeh_gate_later_v1') === '1'; } catch (e) { return false; }
  }
  function maybePrompt() {
    return _maybePrompt.apply(this, arguments);
  }
  function _maybePrompt() {
    _maybePrompt = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
      var available;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.p = _context10.n) {
          case 0:
            if (!(!initialized || user || prompted || gateJob || !document.body || document.querySelector('.onboard-overlay'))) {
              _context10.n = 1;
              break;
            }
            return _context10.a(2);
          case 1:
            if (!(count < 10 || gateDeferred())) {
              _context10.n = 2;
              break;
            }
            prompted = true;
            showBar();
            return _context10.a(2);
          case 2:
            gateJob = true;
            _context10.p = 3;
            _context10.n = 4;
            return serviceAvailable();
          case 4:
            available = _context10.v;
            if (!(available && !user && !document.querySelector('.onboard-overlay'))) {
              _context10.n = 5;
              break;
            }
            prompted = true;
            hideBar();
            openAuth(true);
            return _context10.a(2);
          case 5:
            /* الخدمةُ غيرُ متاحةٍ الآن: يبقى التذكيرُ ظاهرًا بنصٍّ صريح، ولا يُقفَلُ التطبيقُ على المستخدم */
            prompted = true;
            showBar(available ? '' : 'خدمةُ الحسابِ غيرُ متاحةٍ الآن — سجّلْ دخولك حين تعود.');
          case 6:
            _context10.p = 6;
            gateJob = false;
            return _context10.f(6);
          case 7:
            return _context10.a(2);
        }
      }, _callee1, null, [[3,, 6, 7]]);
    }));
    return _maybePrompt.apply(this, arguments);
  }
  function consentSheet(done) {
    if (!user) {
      if (done) done(false);
      openAuth(false);
      return;
    }
    if (deletionPending()) {
      if (done) done(false);
      showToast('حسابك قيد الحذف.');
      return;
    }
    if (document.getElementById('consent603')) return;
    var d = makeDialog('consent603', '<h2>إحصاءات الاستخدام</h2><p>تعمل افتراضيًّا من أول تشغيل. وما نرسله بالضبط: <b>اسمك وبريدك الإلكتروني</b> من حساب جوجل، ووقت فتح التطبيق، ونوع الحدث (فتح أو لعبة أو خطأ)، واللعبة والقسم والمستوى، ونتيجة الإجابة، وإصدار التطبيق وإصدار أندرويد، وأعدادًا مجمَّعة. ولا نرسل نصوص ما تكتبه ولا محتوى محادثاتك ولا معرّف جهاز دائم.</p><p>يمكن إيقاف الإرسال من الإعدادات ← «إحصاء الاستخدام» في أي وقت، فيتوقف فعلًا.</p><button class="v5-btn green" type="button">حسنًا</button><button class="v5-btn ghost" type="button">أوقِف الإحصاء</button>');
    var accepted = false;
    d.addEventListener('close', function () {
      if (done) done(accepted);
    }, {
      once: true
    });
    var _d$querySelectorAll = d.querySelectorAll('button'),
      _d$querySelectorAll2 = _slicedToArray(_d$querySelectorAll, 2),
      yes = _d$querySelectorAll2[0],
      no = _d$querySelectorAll2[1];
    yes.onclick = function () {
      local.set(OPT, JSON.stringify({
        install: installId(),
        uid: user ? user.uid : '',
        at: Date.now()
      }));
      accepted = true;
      dismiss(d);
    };
    no.onclick = function () {
      return dismiss(d);
    };
  }
  function messagesSheet() {
    return _messagesSheet.apply(this, arguments);
  }
  function _messagesSheet() {
    _messagesSheet = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
      var d, out, _epoch, t, _u, paths, replies, docs, _t9;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.p = _context11.n) {
          case 0:
            if (user) {
              _context11.n = 1;
              break;
            }
            openAuth(false);
            return _context11.a(2);
          case 1:
            d = makeDialog('messages603', '<h2>رسائل صاحب التطبيق</h2><div role="status">جارٍ جلب الرسائل…</div><button class="v5-btn ghost" type="button">إغلاق</button>');
            out = d.querySelector('div');
            d.querySelector('button').onclick = function () {
              return dismiss(d);
            };
            if (!(!online() || !ready())) {
              _context11.n = 2;
              break;
            }
            out.textContent = 'تعذّر تحديثُ الرسائل الآن. أعِدْ فتحَها بعد قليل.';
            return _context11.a(2);
          case 2:
            _context11.p = 2;
            _epoch = authEpoch;
            _context11.n = 3;
            return refresh();
          case 3:
            t = _context11.v;
            if (!(!t || _epoch !== authEpoch)) {
              _context11.n = 4;
              break;
            }
            out.textContent = 'تعذّر جلب الرسائل الآن.';
            return _context11.a(2);
          case 4:
            _u = encodeURIComponent(user.uid);
            paths = ['/developerNotices', '/developerInbox/' + _u + '/messages603'];
            _context11.n = 5;
            return Promise.all(paths.map(function (p) {
              return request('GET', db() + p + '?pageSize=25&orderBy=ts%20desc', {
                Authorization: 'Bearer ' + t
              });
            }));
          case 5:
            replies = _context11.v;
            if (!(_epoch !== authEpoch || !d.isConnected)) {
              _context11.n = 6;
              break;
            }
            return _context11.a(2);
          case 6:
            if (replies.every(function (r) {
              return r.ok;
            })) {
              _context11.n = 7;
              break;
            }
            out.textContent = 'تعذّر جلب الرسائل الآن.';
            return _context11.a(2);
          case 7:
            docs = replies.flatMap(function (r) {
              return r.json().documents || [];
            }).sort(function (a, b) {
              var _b$fields, _a$fields;
              return (((_b$fields = b.fields) === null || _b$fields === void 0 || (_b$fields = _b$fields.ts) === null || _b$fields === void 0 ? void 0 : _b$fields.timestampValue) || '').localeCompare(((_a$fields = a.fields) === null || _a$fields === void 0 || (_a$fields = _a$fields.ts) === null || _a$fields === void 0 ? void 0 : _a$fields.timestampValue) || '');
            });
            out.textContent = docs.length ? '' : 'لا رسائل بعد.';
            docs.forEach(function (x) {
              var _x$fields;
              var p = document.createElement('p');
              p.textContent = ((_x$fields = x.fields) === null || _x$fields === void 0 || (_x$fields = _x$fields.text) === null || _x$fields === void 0 ? void 0 : _x$fields.stringValue) || '';
              out.appendChild(p);
            });
            _context11.n = 9;
            break;
          case 8:
            _context11.p = 8;
            _t9 = _context11.v;
            out.textContent = 'تعذّر جلب الرسائل الآن.';
          case 9:
            return _context11.a(2);
        }
      }, _callee10, null, [[2, 8]]);
    }));
    return _messagesSheet.apply(this, arguments);
  }
  function contactSheet() {
    if (!user) {
      openAuth(false);
      return;
    }
    if (deletionPending()) {
      deletionSheet();
      return;
    }
    if (document.getElementById('contact603')) return;
    var d = makeDialog('contact603', '<h2>تواصل مع صاحب التطبيق</h2><form><label>رسالتك<textarea name="message" class="v5-input" rows="5" maxlength="1000" required></textarea></label><p>يرى صاحب التطبيق النص الذي تختار إرساله هنا فقط. لا تكتب كلمة المرور أو معلومات حسّاسة.</p><button class="v5-btn green" type="submit">إرسال الرسالة</button></form><p role="status"></p><button class="v5-btn ghost" type="button" id="close603Contact">إغلاق</button>');
    var form = d.querySelector('form'),
      out = d.querySelector('[role=status]'),
      send = form.querySelector('button'),
      message = form.elements.message;
    d.querySelector('#close603Contact').onclick = function () {
      return dismiss(d);
    };
    var retry;
    form.onsubmit = /*#__PURE__*/function () {
      var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(ev) {
        var text, epoch, uid, _res$json$error, t, res, _t4;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              ev.preventDefault();
              text = message.value.trim();
              if (!(!text || text.length > 1000)) {
                _context4.n = 1;
                break;
              }
              out.textContent = 'اكتب رسالة من ١ إلى ١٠٠٠ حرف.';
              return _context4.a(2);
            case 1:
              if (!(!online() || !ready())) {
                _context4.n = 2;
                break;
              }
              retryMsg(out, 'لم تُرسل الرسالة. أعِدِ المحاولة.', function () { send.click(); });
              return _context4.a(2);
            case 2:
              epoch = authEpoch, uid = user.uid;
              if (!retry || retry.text !== text) {
                retry = {
                  text: text,
                  id: randomId(),
                  at: new Date().toISOString()
                };
              }
              send.disabled = true;
              message.readOnly = true;
              out.textContent = 'جارٍ الإرسال…';
              _context4.p = 3;
              _context4.n = 4;
              return refresh();
            case 4:
              t = _context4.v;
              if (!(!t || epoch !== authEpoch)) {
                _context4.n = 5;
                break;
              }
              throw Error('session');
            case 5:
              _context4.n = 6;
              return request('POST', db() + '/contacts603/' + encodeURIComponent(uid) + '/contact603Items?documentId=' + retry.id, _objectSpread(_objectSpread({}, json), {}, {
                Authorization: 'Bearer ' + t
              }), JSON.stringify({
                fields: {
                  uid: {
                    stringValue: uid
                  },
                  text: {
                    stringValue: text
                  },
                  ts: {
                    timestampValue: retry.at
                  }
                }
              }));
            case 6:
              res = _context4.v;
              if (!(!res.ok && !(res.status === 409 && ((_res$json$error = res.json().error) === null || _res$json$error === void 0 ? void 0 : _res$json$error.status) === 'ALREADY_EXISTS'))) {
                _context4.n = 7;
                break;
              }
              throw Error('send');
            case 7:
              if (!(!d.isConnected || epoch !== authEpoch)) {
                _context4.n = 8;
                break;
              }
              return _context4.a(2);
            case 8:
              message.value = '';
              retry = null;
              out.textContent = (preview === null || preview === void 0 ? void 0 : preview.contactAck) || 'وصلت رسالتك إلى صندوق صاحب التطبيق.';
              record('contact_developer');
              _context4.n = 10;
              break;
            case 9:
              _context4.p = 9;
              _t4 = _context4.v;
              retryMsg(out, 'لم يُؤكَّد إرسال الرسالة. أعِدِ المحاولة؛ ستبقى رسالتك هنا ما دامت النافذة مفتوحة.', function () { send.click(); });
            case 10:
              _context4.p = 10;
              send.disabled = false;
              message.readOnly = false;
              return _context4.f(10);
            case 11:
              return _context4.a(2);
          }
        }, _callee4, null, [[3, 9, 10, 11]]);
      }));
      return function (_x4) {
        return _ref6.apply(this, arguments);
      };
    }();
  }
  function deletionSheet() {
    if (!user) {
      openAuth(false);
      return;
    }
    if (document.getElementById('deletion603')) return;
    var d = makeDialog('deletion603', '<h2>طلب حذف الحساب</h2>' + (preview ? '<p class="preview603-note" id="deletionPreviewNotice"></p>' : '') + '<p>يشمل الطلب حسابك السحابي وإحصاءات الاستخدام ورسائلك وردود صاحب التطبيق المرتبطة به، ولا يمحو تقدّمك المحلي. إرسال الطلب لا يعني اكتمال الحذف. للاستفسار أثناء المعالجة، راجع قسم التواصل في <a href="https://fasee7.github.io/fasee7/privacy-policy.html" target="_blank" rel="noopener">سياسة الخصوصية</a>.</p><form><label>البريد الإلكتروني<input name="email" class="v5-input" type="email" autocomplete="email" required></label><label>كلمة المرور<input name="password" class="v5-input" type="password" autocomplete="current-password" required></label><button class="v5-btn green" type="submit">أرسل طلب الحذف</button></form><p role="status" aria-live="polite"></p><button type="button" class="v5-btn ghost">إغلاق</button>');
    if (preview) d.querySelector('#deletionPreviewNotice').textContent = preview.deleteNotice;
    var form = d.querySelector('form'),
      out = d.querySelector('[role=status]'),
      go = form.querySelector('button');
    d.querySelector('button[type=button]').onclick = function () {
      return dismiss(d);
    };
    var accepted = function accepted() {
      local.set(DELETE, user.uid);
      setEnabled(false);
      form.hidden = true;
      out.textContent = (preview === null || preview === void 0 ? void 0 : preview.deleteAck) || 'طلب حذف الحساب قيد المعالجة. لم يكتمل الحذف بعد.';
    };
    if (deletionPending()) {
      accepted();
      return;
    }
    form.onsubmit = /*#__PURE__*/function () {
      var _ref7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(e) {
        var u, start, pass, body, r, a, headers, doc, commit, check, _t5;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              e.preventDefault();
              if (!(!online() || !ready())) {
                _context5.n = 1;
                break;
              }
              retryMsg(out, 'لم يُرسل الطلب. أعِدِ المحاولة.', function () { go.click(); });
              return _context5.a(2);
            case 1:
              if (!(preview && form.elements.email.value.trim().toLowerCase() !== preview.email)) {
                _context5.n = 2;
                break;
              }
              out.textContent = preview.rejectEmail;
              return _context5.a(2);
            case 2:
              u = user.uid, start = authEpoch;
              go.disabled = true;
              out.textContent = 'جارٍ التحقق من الحساب…';
              pass = form.elements.password;
              body = JSON.stringify({
                email: form.elements.email.value.trim().toLowerCase(),
                password: pass.value,
                returnSecureToken: true
              });
              pass.value = '';
              _context5.p = 3;
              _context5.n = 4;
              return request('POST', identity + 'accounts:signInWithPassword' + keyQuery(), json, body);
            case 4:
              r = _context5.v;
              a = r.json();
              if (!(!d.isConnected || authEpoch !== start)) {
                _context5.n = 5;
                break;
              }
              return _context5.a(2);
            case 5:
              if (!(!r.ok || !a.idToken || a.localId !== u)) {
                _context5.n = 6;
                break;
              }
              out.textContent = 'تعذّر التحقق من الحساب. استخدم بيانات حسابك الحالي.';
              return _context5.a(2);
            case 6:
              headers = _objectSpread(_objectSpread({}, json), {}, {
                Authorization: 'Bearer ' + a.idToken
              });
              doc = 'projects/' + config().projectId + '/databases/(default)/documents/deletionRequests603/' + u;
              _context5.n = 7;
              return request('POST', db() + ':commit', headers, JSON.stringify({
                writes: [{
                  update: {
                    name: doc,
                    fields: {
                      state: {
                        stringValue: 'requested'
                      }
                    }
                  },
                  updateTransforms: [{
                    fieldPath: 'requestedAt',
                    setToServerValue: 'REQUEST_TIME'
                  }],
                  currentDocument: {
                    exists: false
                  }
                }]
              }));
            case 7:
              commit = _context5.v;
              if (!(authEpoch !== start)) {
                _context5.n = 8;
                break;
              }
              return _context5.a(2);
            case 8:
              if (!commit.ok) {
                _context5.n = 9;
                break;
              }
              accepted();
              return _context5.a(2);
            case 9:
              _context5.n = 10;
              return request('GET', db() + '/deletionRequests603/' + encodeURIComponent(u), headers);
            case 10:
              check = _context5.v;
              if (!(authEpoch === start && check.ok)) {
                _context5.n = 11;
                break;
              }
              accepted();
              return _context5.a(2);
            case 11:
              retryMsg(out, 'لم يُؤكَّد استلام الطلب. أعِدِ المحاولة.', function () { go.click(); });
              _context5.n = 13;
              break;
            case 12:
              _context5.p = 12;
              _t5 = _context5.v;
              retryMsg(out, 'تعذّر إرسال الطلب الآن. أعِدِ المحاولة لاحقًا.', function () { go.click(); });
            case 13:
              _context5.p = 13;
              go.disabled = false;
              return _context5.f(13);
            case 14:
              return _context5.a(2);
          }
        }, _callee5, null, [[3, 12, 13, 14]]);
      }));
      return function (_x5) {
        return _ref7.apply(this, arguments);
      };
    }();
  }
  function setEnabled(on) {
    if (on && !deletionPending()) local.set(OPT, JSON.stringify({
      install: installId(),
      uid: user ? user.uid : '',
      at: Date.now()
    }));else {
      authEpoch++;
      local.del(OPT);
      local.del(QUEUE);
      clearTimeout(flushTimer);
    }
  }
  function start() {
    if (initialized) return;
    initialized = true;
    count = Math.min(10, (Math.max(0, Number(local.get(COUNT))) || 0) + 1);
    local.set(COUNT, String(count));
    record('open');
    /* 6.03.13: كان record('session') يكتب حدثًا ثانيًا نوعُه open (EV_TYPES يحوّل session→open)،
       فكلُّ تشغيلٍ يُسجَّل مرّتين ويُضخّم «الأحداث» و«النشطون». أُزيل، والفتحةُ واحدة. */
    scheduleFlush(0);
    var tryPrompt = function tryPrompt() {
      if (!prompted && !unavailable) maybePrompt();
    };
    setTimeout(tryPrompt, 400);
    var observer = new MutationObserver(function () {
      if (prompted || unavailable) observer.disconnect();else tryPrompt();
    });
    observer.observe(document.body, {
      childList: true
    });
    var lastActivity = Date.now(),
      lastPresence = 0;
    ['pointerdown', 'keydown'].forEach(function (ev) {
      return document.addEventListener(ev, function () {
        lastActivity = Date.now();
      }, {
        passive: true
      });
    });
    /* ٢٨١r: نبضةُ الحضورِ تُوقَفُ صراحةً عندَ الإخفاءِ وتُعادُ عندَ الظهور */
    var presenceTimer = null;
    function presenceTick() {
      if (!savedOpt() || !online() || Date.now() - lastActivity > 5 * 60000 || Date.now() - lastPresence < 55000) return;
      lastPresence = Date.now();
      record('active');
    }
    function startPresence() {
      if (presenceTimer) return;
      presenceTimer = setInterval(presenceTick, 60000);
    }
    function stopPresence() {
      if (presenceTimer) { clearInterval(presenceTimer); presenceTimer = null; }
    }
    startPresence();
    window.addEventListener('pagehide', stopPresence);
    window.addEventListener('online', function () {
      scheduleFlush(0);
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stopPresence(); return; }
      startPresence();
      scheduleFlush(0);
    });
  }
  window.FaseehAccount603 = {
    start: start,
    record: record,
    maybePrompt: maybePrompt,
    contactSheet: contactSheet,
    deletionSheet: deletionSheet,
    openAuth: openAuth,
    flush: flush,
    consentSheet: consentSheet,
    authToken: function authToken() {
      return refresh();
    },
    consent: function consent() {
      return !!savedOpt();
    },
    enabled: function enabled() {
      return !!savedOpt();
    },
    setEnabled: setEnabled,
    messagesSheet: messagesSheet,
    uid: function uid() {
      return user ? user.uid : '';
    },
    installId: installId
  };
  if (window.FaseehStats) Object.assign(window.FaseehStats, {
    signedIn: function signedIn() {
      return !!user;
    },
    canSignIn: ready,
    signIn: function signIn() {
      return openAuth(false);
    },
    signOut: function signOut() {
      clearAccount();
      prompted = false;
      maybePrompt();
    },
    enabled: function enabled() {
      return !!savedOpt();
    },
    consentGranted: function consentGranted() {
      return !!savedOpt();
    },
    canSend: function canSend() {
      return !!savedOpt() && !!ready();
    },
    isOptional: function isOptional() {
      return false;
    },
    maybeLoginPrompt: maybePrompt,
    hideLoginBar: hideBar,
    setEnabled: setEnabled,
    revokeAll: function revokeAll() {
      return setEnabled(false);
    },
    consentSheet: consentSheet,
    record: record,
    messagesSheet: messagesSheet
  });
})();
/* ٢٨١: حلقةُ آخرِ ٢٠ خطأً في الوحدةِ الحرجةِ هذه — تُعرَضُ في شاشةِ التشخيصِ وتُرسَلُ مع بلاغِ الخطأ.
   لا تُخزَّنُ على القرصِ ولا تُرسَلُ وحدَها، ولا تُغيّرُ سلوكَ أيِّ catch. */
(function () {
  try {
    window.FASEEH_ERRORS = window.FASEEH_ERRORS || [];
    if (!window.faseehLogError) window.faseehLogError = function (mod, at, e) {
      try {
        window.FASEEH_ERRORS.push({ t: Date.now(), mod: mod, at: at, msg: String((e && e.message) || e).slice(0, 200) });
        if (window.FASEEH_ERRORS.length > 20) window.FASEEH_ERRORS.shift();
      } catch (_) {}
    };
  } catch (e) {}
})();

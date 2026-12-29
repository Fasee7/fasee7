function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* ============================================================
   فَصِيح — نِظَامُ الحِسَابَاتِ وَالنَّسْخِ السَّحَابِيّ
   (Faseeh Accounts • Drive Backup • Firebase Cloud Sync)
   ============================================================ */
(function () {
  'use strict';

  var ACCOUNTS_KEY = 'faseeh_accounts_v5';
  var FIREBASE_CFG_KEY = 'faseeh_firebase_cfg_v5';
  var AVATARS = ['🦁', '🦅', '🦊', '🐯', '🦉', '🐼', '🦌', '🐺', '🌟', '📜', '🪶', '👑'];
  var AGE_TIERS = [{
    /* ١٣٨: بابُ الأطفالِ في الترحيبِ نفسِه — كانَ طفلُ العاشرةِ لا يجدُ مدخلًا إلّا من الإعدادات */
    id: 'tkids',
    label: 'مِنْ ٩ إِلَى ١٢ • الأَطْفَال',
    desc: 'قَواعِدٌ أَساسِيَّةٌ وَقِراءَةٌ قَصِيرَةٌ وَمُفْرَداتٌ مُيَسَّرَةٌ، بِلُطْفٍ وَتَشْجِيع.'
  }, {
    id: 't13',
    label: 'مِنْ ١٣ إِلَى ١٧ • النَّاشِئَة',
    desc: 'نُصُوصٌ وَمُسابَقاتٌ لِما بَعْدَ المَدْرَسَةِ، بِلُطْفٍ وَتَشْجِيع.'
  }, {
    id: 't18',
    label: 'مِنْ ١٨ إِلَى ٢٤ • الشَّبَاب',
    desc: 'تَحَدِّياتٌ أَعْمَقُ وَمُحْتَوىً أَدَبِيٌّ رَفِيع.'
  }, {
    id: 't25',
    label: '٢٥ فَأَكْثَر • مُحِبُّو اللُّغَة',
    desc: 'نُصُوصٌ رَفِيعَةٌ وَمُسابَقاتٌ مُتَقَدِّمَة.'
  }, {
    id: 'tpro',
    label: 'المُتَخَصِّصُون',
    desc: 'أَعْلَى طَبَقاتِ الصُّعُوبَةِ وَالشَّواهِدِ التُّراثِيَّة.'
  }];

  /* ---------- أدوات ---------- */
  function uid() {
    return 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }
  function readStore() {
    var s;
    try {
      s = JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || {
        activeId: null,
        profiles: {}
      };
    } catch (e) {
      s = {
        activeId: null,
        profiles: {}
      };
    }
    /* ٦٫٠٣: كلُّ ملفٍّ يُطبَّعُ عند التحميل — لا حقلَ ناقصًا يُسقِطُ قراءةً لاحقة */
    try {
      s.profiles = s.profiles && _typeof(s.profiles) === 'object' ? s.profiles : {};
      for (var k in s.profiles) s.profiles[k] = normalizeProfile(s.profiles[k]);
    } catch (e) {}
    return s;
  }
  function _obj(v) {
    return v && _typeof(v) === 'object' && !Array.isArray(v) ? v : {};
  }
  function _arr(v) {
    return Array.isArray(v) ? v : [];
  }
  /* يُكمِلُ الحقولَ الناقصةَ ويُصلِحُ نوعَها. كلُّ قراءةٍ لحقلٍ بعدَ هذا آمنةٌ،
     وهذا صنفُ العيبِ الذي جمّدَ اللعبةَ بعدَ أوّلِ إجابةٍ (seenQuestionIds غائبٌ). */
  function normalizeProfile(p) {
    if (!p || _typeof(p) !== 'object') p = defaultProfile();
    var d = defaultProfile();
    if (!p.id) p.id = d.id;
    if (typeof p.name !== 'string' || !p.name) p.name = d.name;
    if (typeof p.avatar !== 'string' || !p.avatar) p.avatar = d.avatar;
    if (typeof p.ageTier !== 'string' || !p.ageTier) p.ageTier = d.ageTier;
    if (typeof p.createdAt !== 'number') p.createdAt = Date.now();
    if (p.theme !== 'night' && p.theme !== 'light') p.theme = 'light';
    p.music = Object.assign({}, d.music, _obj(p.music));
    p.stats = Object.assign({}, d.stats, _obj(p.stats));
    p.mastery = Object.assign({}, d.mastery, _obj(p.mastery));
    p.orientation = Object.assign({}, d.orientation, _obj(p.orientation));
    p.orientation.weights = Object.assign({}, d.orientation.weights, _obj(p.orientation.weights));
    p.daily = Object.assign({}, d.daily, _obj(p.daily));
    p.seenQuestionIds = _obj(p.seenQuestionIds);
    p.seenAt = _obj(p.seenAt);
    p.seenPrompts = _obj(p.seenPrompts);
    p.weakLetters = _obj(p.weakLetters);
    p.weakWords = _obj(p.weakWords);
    p.gameXP = _obj(p.gameXP);
    p.progress = _obj(p.progress);
    p.progress.bySection = _obj(p.progress.bySection);
    p.progress.daily = _obj(p.progress.daily);
    p.srsQueue = _arr(p.srsQueue);
    p.certificates = _arr(p.certificates);
    p.customQuestions = _arr(p.customQuestions);
    if (typeof p.muted !== 'boolean') p.muted = false;
    return p;
  }
  function writeStore(s) {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(s));
    } catch (e) {}
  }
  function defaultProfile(name, avatar, ageTier) {
    return {
      id: uid(),
      name: name || 'لاعب فصيح',
      avatar: avatar || AVATARS[0],
      ageTier: ageTier || 't13',
      createdAt: Date.now(),
      theme: 'light',
      music: {
        track: 'off',
        volume: 0.5,
        loop: true,
        shuffle: false
      },
      muted: false,
      stats: {
        xp: 0,
        dirhams: 80,
        streak: 0,
        bestStreak: 0,
        blitzBest: 0,
        gamesPlayed: 0,
        perfectRounds: 0
      },
      mastery: {
        usul: {
          ok: 0,
          total: 0
        },
        nahw: {
          ok: 0,
          total: 0
        },
        sarf: {
          ok: 0,
          total: 0
        },
        balagha: {
          ok: 0,
          total: 0
        }
      },
      weakLetters: {},
      // letter -> miss count
      weakWords: {},
      // word -> miss count
      gameXP: {},
      // gameId -> xp
      seenQuestionIds: {},
      // gameId -> [ids]
      seenAt: {},
      // qid -> آخرُ زمنِ عرضٍ (للمراجعةِ الدوريَّةِ «تذكَّر يا فصيح»)
      seenPrompts: {},
      // gameId -> [بصماتُ نصوصِ الأسئلةِ المعروضة] لمنعِ تكرارِ النصِّ نفسِه
      orientation: {
        weights: {
          quran_turath: 1,
          adab_shir: 1,
          lugha: 1,
          balagha: 1,
          mantiq: 1
        }
      },
      daily: {
        lastDate: null,
        streak: 0,
        lastChallenge: null
      },
      srsQueue: [],
      // {game, qid, due, box}
      certificates: [],
      // {id, game, rank, date, score}
      customQuestions: []
    };
  }
  var store = readStore();
  if (!store.activeId || !store.profiles[store.activeId]) {
    var p = defaultProfile('الحساب الأول', AVATARS[0], 't13');
    store.profiles[p.id] = p;
    store.activeId = p.id;
    writeStore(store);
  }

  /* ---------- الواجهة العامة للحسابات ---------- */
  var FaseehAccounts = {
    AVATARS: AVATARS,
    AGE_TIERS: AGE_TIERS,
    list: function list() {
      return Object.values(store.profiles).map(function (p) {
        return {
          id: p.id,
          name: p.name,
          avatar: p.avatar,
          ageTier: p.ageTier
        };
      });
    },
    active: function active() {
      var p = store.profiles[store.activeId];
      if (!p) return defaultProfile();
      store.profiles[store.activeId] = normalizeProfile(p);
      return store.profiles[store.activeId];
    },
    get: function get(id) {
      return store.profiles[id];
    },
    activeId: function activeId() {
      return store.activeId;
    },
    create: function create(name, avatar, ageTier) {
      var p = defaultProfile(name, avatar, ageTier);
      store.profiles[p.id] = p;
      store.activeId = p.id;
      writeStore(store);
      try { if (window.FaseehSeen && FaseehSeen.onAccountChange) FaseehSeen.onAccountChange(); } catch (e) {}
      this._emit('change');
      return p.id;
    },
    switch: function _switch(id) {
      if (store.profiles[id]) {
        store.activeId = id;
        writeStore(store);
        try { if (window.FaseehSeen && FaseehSeen.onAccountChange) FaseehSeen.onAccountChange(); } catch (e) {}
        this._emit('change');
        return true;
      }
      return false;
    },
    remove: function remove(id) {
      if (Object.keys(store.profiles).length <= 1) return false;
      delete store.profiles[id];
      if (store.activeId === id) store.activeId = Object.keys(store.profiles)[0];
      writeStore(store);
      this._emit('change');
      return true;
    },
    rename: function rename(id, name) {
      if (store.profiles[id]) {
        store.profiles[id].name = name;
        writeStore(store);
        this._emit('change');
      }
    },
    setAgeTier: function setAgeTier(id, t) {
      if (store.profiles[id]) {
        store.profiles[id].ageTier = t;
        writeStore(store);
        this._emit('change');
      }
    },
    setAvatar: function setAvatar(id, a) {
      if (store.profiles[id]) {
        store.profiles[id].avatar = a;
        writeStore(store);
        this._emit('change');
      }
    },
    update: function update(fn) {
      fn(store.profiles[store.activeId]);
      writeStore(store);
    },
    setTheme: function setTheme(theme) {
      var p = this.active();
      p.theme = theme;
      writeStore(store);
      this._emit('theme', theme);
    },
    exportSnapshot: function exportSnapshot() {
      var p = this.active();
      return JSON.stringify({
        app: 'faseeh',
        version: 5,
        exportedAt: Date.now(),
        profile: p
      }, null, 0);
    },
    // مرشِّحُ حقولٍ للملفاتِ المستوردة: أنواعٌ محقَّقةٌ وسقوفُ أطوالٍ — والمجهولُ يُهْمَلُ
    _sanitizeImpl: function _sanitizeImpl(src) {
      var out = {};
      var num = function num(v) {
        return typeof v === 'number' && isFinite(v) && v >= 0 && v <= 1e9 ? Math.floor(v) : undefined;
      };
      var str = function str(v, cap) {
        return typeof v === 'string' ? v.slice(0, cap) : undefined;
      };
      var strs = function strs(arr) {
        return Array.isArray(arr) ? arr.filter(function (x) {
          return typeof x === 'string';
        }).slice(0, 8000) : undefined;
      };
      out.name = typeof src.name === 'string' ? src.name.replace(/[<>]/g, '').slice(0, 60) : undefined;
      out.avatar = str(src.avatar, 8);
      out.ageTier = ['tkids', 't13', 't18', 't25', 'tpro'].includes(src.ageTier) ? src.ageTier : undefined; // المراحلُ المعرَّفةُ في التطبيق (تدقيقُ #8)
      var stats = {};
      var hasStats = false;
      if (src.stats && _typeof(src.stats) === 'object') {
        for (var _i = 0, _arr2 = ['xp', 'dirhams', 'streak', 'wordsRead', 'mistakes', 'sessions']; _i < _arr2.length; _i++) {
          var k = _arr2[_i];
          var v = num(src.stats[k]);
          if (v !== undefined) {
            stats[k] = v;
            hasStats = true;
          }
        }
      }
      if (hasStats) out.stats = stats;
      if (src.mastery && _typeof(src.mastery) === 'object') {
        var m = {};
        var ok = false;
        for (var _k in src.mastery) {
          var _v = num(src.mastery[_k]);
          if (_v !== undefined && _k.length <= 24) {
            m[_k] = _v;
            ok = true;
          }
        }
        if (ok) out.mastery = m;
      }
      if (src.seenQuestionIds && _typeof(src.seenQuestionIds) === 'object') {
        var sq = {};
        var _ok = false;
        for (var g in src.seenQuestionIds) {
          var a = strs(src.seenQuestionIds[g]);
          if (a && g.length <= 24) {
            sq[g] = a;
            _ok = true;
          }
        }
        if (_ok) out.seenQuestionIds = sq;
      }
      if (['night', 'day', 'auto', 'light'].includes(src.theme)) out.theme = src.theme;
      // استعادةُ بقيةِ تقدُّمِ المستخدمِ بأنواعٍ وسقوفٍ محقَّقة (تدقيقُ #3: النسخةُ الاحتياطيةُ لا تُسقط شيئًا)
      var numMap = function numMap(o) {
        var m = {};
        var ok = false;
        for (var _k2 in o || {}) {
          var _v2 = num(o[_k2]);
          if (_v2 !== undefined && _k2.length <= 40) {
            m[_k2] = _v2;
            ok = true;
          }
        }
        return ok ? m : undefined;
      };
      out.seenAt = numMap(src.seenAt);
      out.gameXP = numMap(src.gameXP);
      out.weakWords = numMap(src.weakWords);
      out.weakLetters = numMap(src.weakLetters);
      if (src.seenPrompts && _typeof(src.seenPrompts) === 'object') {
        var sp = {};
        var _ok2 = false;
        for (var _g in src.seenPrompts) {
          var _a = strs(src.seenPrompts[_g]);
          if (_a && _g.length <= 24) {
            sp[_g] = _a;
            _ok2 = true;
          }
        }
        if (_ok2) out.seenPrompts = sp;
      }
      if (src.stats && _typeof(src.stats) === 'object') {
        var s2 = {};
        for (var _i2 = 0, _arr3 = ['bestStreak', 'blitzBest', 'gamesPlayed', 'perfectRounds']; _i2 < _arr3.length; _i2++) {
          var _k3 = _arr3[_i2];
          var _v3 = num(src.stats[_k3]);
          if (_v3 !== undefined) s2[_k3] = _v3;
        }
        out.stats2 = s2;
      }
      if (src.daily && _typeof(src.daily) === 'object') {
        out.daily = {
          lastDate: str(src.daily.lastDate, 10) || null,
          streak: num(src.daily.streak) || 0,
          lastChallenge: null
        };
      }
      if (Array.isArray(src.certificates)) {
        out.certificates = src.certificates.slice(0, 200).filter(function (c) {
          return c && _typeof(c) === 'object';
        }).map(function (c) {
          return {
            id: str(c.id, 40),
            game: str(c.game, 24),
            rank: str(c.rank, 60),
            date: num(c.date),
            score: num(c.score)
          };
        });
      }
      if (Array.isArray(src.srsQueue)) {
        out.srsQueue = src.srsQueue.slice(0, 2000).filter(function (x) {
          return x && typeof x.qid === 'string';
        }).map(function (x) {
          return {
            game: str(x.game, 24),
            qid: str(x.qid, 60),
            due: num(x.due),
            box: num(x.box)
          };
        });
      }
      if (Array.isArray(src.customQuestions)) out.customQuestions = src.customQuestions.slice(0, 500).filter(function (x) {
        return x && _typeof(x) === 'object';
      });
      if (src.music && _typeof(src.music) === 'object') {
        out.music = {
          track: str(src.music.track, 40) || 'off',
          volume: typeof src.music.volume === 'number' && src.music.volume >= 0 && src.music.volume <= 1 ? src.music.volume : 0.5,
          loop: !!src.music.loop,
          shuffle: !!src.music.shuffle
        };
      }
      if (typeof src.muted === 'boolean') out.muted = src.muted;
      return out;
    },
    importSnapshot: function importSnapshot(jsonStr) {
      try {
        var obj = JSON.parse(jsonStr);
        if (!obj || !obj.profile || obj.app !== 'faseeh') return {
          ok: false,
          error: 'ملف غير صالح'
        };
        // استيراد كحساب جديد للحفاظ على الحسابات الحالية
        var src = obj.profile;
        // تحقُّقُ أنواعِ الحقولِ من ملفٍ خارجيٍّ (نقطةُ سريعةُ التدقيق): لا ثقةَ بلا مرشِّح
        if (_typeof(src) !== 'object' || src === null) return {
          ok: false,
          error: 'ملف غير صالح'
        };
        if (typeof src.name !== 'string' || src.name.length > 60) return {
          ok: false,
          error: 'اسم غير صالح في الملف'
        };
        var clean = this._sanitizeImpl(src);
        var np = defaultProfile((clean.name || 'لاعب فصيح') + ' (مستورد)', clean.avatar, clean.ageTier);
        // دمجٌ مشروط: القيمةُ undefined لا تطمسُ الافتراضيَّ (تدقيقُ #3 و#8)
        Object.keys(clean).forEach(function (k) {
          if (k === 'stats2') return;
          if (clean[k] !== undefined) np[k] = clean[k];
        });
        if (clean.stats2) Object.keys(clean.stats2).forEach(function (k) {
          if (clean.stats2[k] !== undefined) np.stats[k] = clean.stats2[k];
        });
        np.id = uid();
        store.profiles[np.id] = np;
        store.activeId = np.id;
        writeStore(store);
        this._emit('change');
        return {
          ok: true,
          id: np.id
        };
      } catch (e) {
        return {
          ok: false,
          error: 'الملفُ غيرُ مقروءٍ أو تالف',
          detail: e && e.message
        };
      }
    },
    // تسجيل الأسئلة المُحَلولة لمنع التكرار
    // بصمةُ نصِّ السؤال: تمنعُ عودةَ النصِّ نفسِه بمعرّفٍ آخر (تدقيقُ #11)
    promptKey: function promptKey(q) {
      var s = String(q && q.prompt ? q.prompt : '').replace(/[\u064B-\u0652\u0640\s«»؟?.,:،؛]/g, '');
      var h = 5381;
      for (var i = 0; i < s.length; i++) h = (h << 5) + h + s.charCodeAt(i) | 0;
      return 'p' + (h >>> 0).toString(36);
    },
    markSeen: function markSeen(gameId, qid, promptHash) {
      var _this = this;
      var p = this.active();
      if (!p.seenAt || _typeof(p.seenAt) !== 'object') p.seenAt = {};
      p.seenAt[qid] = Date.now(); // كلُّ سؤالٍ عُرضَ يُوقَّتُ — ولا يُعرَضُ مرَّةً أخرى في أيِّ لعبة
      if (!p.seenQuestionIds || _typeof(p.seenQuestionIds) !== 'object') p.seenQuestionIds = {};
      if (!Array.isArray(p.seenQuestionIds[gameId])) p.seenQuestionIds[gameId] = [];
      var arr = p.seenQuestionIds[gameId];
      if (!arr.includes(qid)) {
        arr.push(qid);
        if (arr.length > 4000) arr.splice(0, arr.length - 4000);
      }
      if (promptHash) {
        if (!p.seenPrompts || _typeof(p.seenPrompts) !== 'object') p.seenPrompts = {};
        if (!Array.isArray(p.seenPrompts[gameId])) p.seenPrompts[gameId] = [];
        var pr = p.seenPrompts[gameId];
        if (!pr.includes(promptHash)) {
          pr.push(promptHash);
          if (pr.length > 6000) pr.splice(0, pr.length - 6000);
        }
      }
      // كتابةٌ مؤجَّلةٌ (تدقيقُ #13): لا JSON.stringify للمتجرِ كله عند كل سؤال — دفعةٌ واحدةٌ بعد انتهاء النشاط
      /* ١١٨: كتابةٌ فوريّةٌ — الكتابةُ المؤجَّلةُ كانت تُقطَعُ عندَ الخروجِ بـ«✕» فيضيعُ ما عُرِض
         ولا تجدُه «تذكَّر يا فصيح». لا شيءَ يُؤجَّلُ هنا بعدَ الآن. */
      this._dirty = false;
      if (this._flushTimer) { clearTimeout(this._flushTimer); this._flushTimer = null; }
      writeStore(store);
    },
    // القائمةُ العامَّة: اتحادُ ما عُرضَ في كلِّ الألعاب — منعُ التكرارِ عبرَ الألعابِ كلِّها
    getSeen: function getSeen(gameId) {
      var s = this.active().seenQuestionIds || {};
      var out = [];
      for (var k in s) {
        var a = s[k] || [];
        for (var i = 0; i < a.length; i++) {
          var id = a[i];
          if (out.indexOf(id) < 0) out.push(id);
        }
      }
      return out;
    },
    // مجموعةٌ سريعةٌ (Set) للاستثناءِ في بناءِ البركاتِ — تَحلُّ محلَّ بحثٍ خطّيٍّ على كلِّ سؤالٍ (تدقيقُ #13)
    getSeenSet: function getSeenSet() {
      var p = this.active();
      var s = p.seenQuestionIds || {};
      var set = new Set();
      for (var k in s) {
        var a = s[k] || [];
        for (var i = 0; i < a.length; i++) set.add(a[i]);
      }
      var pr = p.seenPrompts || {};
      for (var g in pr) {
        var _a2 = pr[g] || [];
        for (var _i3 = 0; _i3 < _a2.length; _i3++) set.add(_a2[_i3]);
      }
      return set;
    },
    touchSeen: function touchSeen(qid) {
      var p = this.active();
      if (!p.seenAt) p.seenAt = {};
      p.seenAt[qid] = Date.now();
      writeStore(store);
    },
    getSeenAt: function getSeenAt() {
      return this.active().seenAt || {};
    },
    // المراجعةُ نجحت: يُرفَعُ السؤالُ من قائمةِ الضعفِ مهما كانت اللعبةُ التي خطئَ فيها
    resolveWrong: function resolveWrong(qid) {
      var p = this.active();
      if (!Array.isArray(p.srsQueue) || !p.srsQueue.length) return;
      var before = p.srsQueue.length;
      p.srsQueue = p.srsQueue.filter(function (x) {
        return x.qid !== qid;
      });
      if (p.srsQueue.length !== before) writeStore(store);
    },
    // المراجعة الذكية (SM-2 مبسّط)
    /* سجلُّ التقدّمِ المحلّيِّ (٦٫٠٠ · code 44): لكلِّ بابٍ ولكلِّ يوم — للشاشةِ «مراجعة وتطوير».
       لا يُرسَلُ إلى أيِّ جهة؛ ويُقصَرُ على ٣٠ يومًا كي لا يتضخّم. */
    _bumpProgress: function _bumpProgress(p, gameId, correct) {
      try {
        if (!p.progress) p.progress = {
          bySection: {},
          daily: {}
        };
        var g = String(gameId || 'other');
        var sec = p.progress.bySection[g] || (p.progress.bySection[g] = {
          a: 0,
          w: 0
        });
        sec.a += 1;
        if (!correct) sec.w += 1;
        var d = new Date();
        var key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        var day = p.progress.daily[key] || (p.progress.daily[key] = {
          a: 0,
          w: 0
        });
        day.a += 1;
        if (!correct) day.w += 1;
        var keys = Object.keys(p.progress.daily).sort();
        while (keys.length > 30) {
          delete p.progress.daily[keys.shift()];
        }
      } catch (e) {}
    },
    recordResult: function recordResult(gameId, qid, correct, letter, word) {
      var p = this.active();
      this._bumpProgress(p, gameId, correct);
      if (correct) {
        var i = p.srsQueue.findIndex(function (x) {
          return x.qid === qid && x.game === gameId;
        });
        if (i >= 0) p.srsQueue.splice(i, 1);
      } else {
        if (!p.weakLetters || _typeof(p.weakLetters) !== 'object') p.weakLetters = {};
        if (!p.weakWords || _typeof(p.weakWords) !== 'object') p.weakWords = {};
        if (!Array.isArray(p.srsQueue)) p.srsQueue = [];
        if (letter) {
          p.weakLetters[letter] = (p.weakLetters[letter] || 0) + 1;
        }
        if (word) {
          p.weakWords[word] = (p.weakWords[word] || 0) + 1;
        }
        var existing = p.srsQueue.find(function (x) {
          return x.qid === qid && x.game === gameId;
        });
        if (existing) {
          existing.box = Math.max(0, existing.box - 1);
          existing.due = Date.now() + 60e3 * Math.pow(2, existing.box);
        } else p.srsQueue.push({
          game: gameId,
          qid: qid,
          box: 0,
          due: Date.now() + 60e3
        });
      }
      writeStore(store);
    },
    addCertificate: function addCertificate(cert) {
      var p = this.active();
      if (!Array.isArray(p.certificates)) p.certificates = [];
      // لا شهادةَ مكرَّرةً لنفسِ اللعبةِ والرتبةِ في اليومِ نفسِه (تدقيقٌ متوسط: تكرارٌ عندَ إعادةِ الرسم)
      var day = todayStr();
      var dup = p.certificates.filter(function (c) {
        return c && c.gameTitle === cert.gameTitle && c.rank === cert.rank && c.date === day;
      }).pop();
      if (dup) {
        dup.score = cert.score;
        dup.at = Date.now();
        writeStore(store);
        this._emit('cert');
        return dup;
      }
      cert.id = 'c' + Date.now().toString(36);
      cert.date = day;
      p.certificates.push(cert);
      writeStore(store);
      this._emit('cert');
      return cert;
    },
    addCustomQuestion: function addCustomQuestion(q) {
      var p = this.active();
      if (!Array.isArray(p.customQuestions)) p.customQuestions = [];
      p.customQuestions.push(q);
      writeStore(store);
    },
    getCustomQuestions: function getCustomQuestions() {
      var p = this.active();
      return Array.isArray(p.customQuestions) ? p.customQuestions : [];
    },
    // الاستماع للأحداث
    _subs: [],
    onChange: function onChange(fn) {
      this._subs.push(fn);
    },
    _emit: function _emit(ev, data) {
      this._subs.forEach(function (fn) {
        try {
          fn(ev, data);
        } catch (e) {}
      });
    }
  };

  /* ============================================================
     النَّسْخُ الاحْتِيَاطِيّ عَنْ طَرِيقِ Google Drive (صِفْرُ إعْدَادَات)
     عبر جسر Android SAF + fallback لتنزيل/رفع ملف JSON
     ============================================================ */
  var FaseehBackup = {
    isAndroidBridge: function isAndroidBridge() {
      return typeof window.AndroidBridge !== 'undefined';
    },
    // كلُّ رابطٍ يأتي من الإعداداتِ أو يُبنى منها يُفحصُ قبلَ الاستخدام: https وحدَها، وما عداها يُرفَض (تدقيقُ فحص الروابط)
    safeHttps: function safeHttps(u, fallback) {
      var s = String(u == null ? '' : u).trim();
      if (/^https:\/\//i.test(s)) return s;
      var f = String(fallback == null ? '' : fallback);
      return /^https:\/\//i.test(f) ? f : '';
    },
    // تصدير JSON وتنزيله / أو حفظه عبر SAF على أندرويد
    // على أندرويد: الحفظ عبر منتقي SAF يكون غير متزامن؛ تظهر نتيجته عبر window.onDriveBackupDone
    backup: function backup() {
      var json = FaseehAccounts.exportSnapshot();
      if (this.isAndroidBridge() && window.AndroidBridge.createDocument) {
        try {
          window.AndroidBridge.createDocument('faseeh-backup-' + todayStr() + '.json', json);
          return {
            ok: true,
            method: 'drive',
            pending: true
          };
        } catch (e) {}
      }
      // fallback: تنزيل ملف
      try {
        var blob = new Blob([json], {
          type: 'application/json'
        });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'faseeh-backup-' + todayStr() + '.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
      } catch (e) {}
      return {
        ok: true,
        method: 'file'
      };
    },
    // استيراد JSON من ملف / أو عبر SAF على أندرويد (غير متزامن عبر window.onDriveRestore)
    restoreFromFile: function restoreFromFile(file) {
      return new Promise(function (resolve) {
        var r = new FileReader();
        r.onload = function () {
          return resolve(FaseehAccounts.importSnapshot(r.result));
        };
        r.onerror = function () {
          return resolve({
            ok: false,
            error: 'تعذّر القراءة'
          });
        };
        r.readAsText(file);
      });
    },
    restore: function restore() {
      if (this.isAndroidBridge() && window.AndroidBridge.openDocument) {
        try {
          window.AndroidBridge.openDocument();
          return {
            ok: true,
            method: 'drive',
            pending: true
          };
        } catch (e) {}
      }
      return {
        ok: false,
        error: 'pick'
      }; // يحتاج اختيار ملف
    }
  };

  /* ============================================================
     مُزَامَنَةُ Firebase (جاهزة للتفعيل عند إضافة الإعدادات)
     Google Sign-In + Firestore عبر REST API
     ============================================================ */
  /* شبكةٌ موحَّدة: الجسرُ الأصليُّ أوّلًا (الصفحةُ من file:// فلا fetch) */
  function net(method, url, headers, body) {
    if (window.FaseehNet && window.FaseehNet.request) return window.FaseehNet.request(method, url, headers, body);
    return Promise.resolve({
      ok: false,
      status: 0,
      json: function json() {
        return {};
      }
    });
  }
  var FaseehCloud = {
    cfg: function () {
      try {
        return JSON.parse(localStorage.getItem(FIREBASE_CFG_KEY)) || null;
      } catch (e) {
        return null;
      }
    }(),
    isConfigured: function isConfigured() {
      return !!(this.cfg && this.cfg.apiKey && this.cfg.projectId);
    },
    saveConfig: function saveConfig(c) {
      this.cfg = c;
      try {
        localStorage.setItem(FIREBASE_CFG_KEY, JSON.stringify(c));
      } catch (e) {
        window.faseehSaveFailed && window.faseehSaveFailed();
      }
    },
    // تسجيل الدخول عبر Google (في الويب عبر Popup؛ على أندرويد عبر الجسر الأصلي)
    signInWithGoogle: function signInWithGoogle() {
      var _this2 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var url;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              if (_this2.isConfigured()) {
                _context.n = 1;
                break;
              }
              return _context.a(2, {
                ok: false,
                error: 'not_configured'
              });
            case 1:
              if (!(FaseehBackup.isAndroidBridge() && window.AndroidBridge.firebaseGoogleSignIn)) {
                _context.n = 2;
                break;
              }
              return _context.a(2, new Promise(function (res) {
                return window.AndroidBridge.firebaseGoogleSignIn(function (json) {
                  // ردُّ الجسرِ نصٌّ خارجيٌّ قد يكونَ مشوّهًا — لا يُترَكُ JSON.parse بلا حماية
                  var out = {};
                  try {
                    out = JSON.parse(json || '{}') || {};
                  } catch (e) {
                    out = {
                      ok: false,
                      error: 'bad_bridge_json'
                    };
                  }
                  res(out);
                });
              }));
            case 2:
              // الويب: فتح رابط تسجيل الدخول (يتولاه المستخدم في مشروعه)
              url = _this2.safeHttps(_this2.cfg.authUrl, 'https://faseeh-app.firebaseapp.com/__/auth/handler');
              if (url) {
                _context.n = 3;
                break;
              }
              return _context.a(2, {
                ok: false,
                error: 'bad_url'
              });
            case 3:
              window.open(url, '_blank');
              return _context.a(2, {
                ok: true,
                method: 'web_popup'
              });
          }
        }, _callee);
      }))();
    },
    // رفع لقطة الحساب إلى Firestore
    pushProfile: function pushProfile(token) {
      var _this3 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var p, url, body, r, _t;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              if (_this3.isConfigured()) {
                _context2.n = 1;
                break;
              }
              return _context2.a(2, {
                ok: false
              });
            case 1:
              p = FaseehAccounts.active();
              url = _this3.safeHttps("https://firestore.googleapis.com/v1/projects/".concat(encodeURIComponent(_this3.cfg.projectId), "/databases/(default)/documents/profiles/").concat(encodeURIComponent(p.id), "?key=").concat(encodeURIComponent(_this3.cfg.apiKey)));
              if (url) {
                _context2.n = 2;
                break;
              }
              return _context2.a(2, {
                ok: false,
                error: 'bad_url'
              });
            case 2:
              body = {
                fields: {
                  snapshot: {
                    stringValue: FaseehAccounts.exportSnapshot()
                  },
                  name: {
                    stringValue: p.name
                  },
                  updatedAt: {
                    integerValue: Date.now()
                  }
                }
              };
              _context2.p = 3;
              _context2.n = 4;
              return net('PATCH', url, {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + (token || '')
              }, JSON.stringify(body));
            case 4:
              r = _context2.v;
              return _context2.a(2, {
                ok: r.ok
              });
            case 5:
              _context2.p = 5;
              _t = _context2.v;
              return _context2.a(2, {
                ok: false,
                error: _t.message
              });
          }
        }, _callee2, null, [[3, 5]]);
      }))();
    },
    pullProfiles: function pullProfiles(token) {
      var _this4 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        var url, r, j, _t2;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              if (_this4.isConfigured()) {
                _context3.n = 1;
                break;
              }
              return _context3.a(2, []);
            case 1:
              url = _this4.safeHttps("https://firestore.googleapis.com/v1/projects/".concat(encodeURIComponent(_this4.cfg.projectId), "/databases/(default)/documents/profiles?key=").concat(encodeURIComponent(_this4.cfg.apiKey)));
              if (url) {
                _context3.n = 2;
                break;
              }
              return _context3.a(2, []);
            case 2:
              _context3.p = 2;
              _context3.n = 3;
              return net('GET', url, {
                Authorization: 'Bearer ' + (token || '')
              });
            case 3:
              r = _context3.v;
              j = r.json();
              return _context3.a(2, (j.documents || []).map(function (d) {
                return {
                  id: d.name.split('/').pop(),
                  name: d.fields && d.fields.name && d.fields.name.stringValue || 'مستخدم'
                };
              }));
            case 4:
              _context3.p = 4;
              _t2 = _context3.v;
              return _context3.a(2, []);
          }
        }, _callee3, null, [[2, 4]]);
      }))();
    },
    // لوحة الصدارة السحابية
    submitScore: function submitScore(token, score, rank) {
      var _this5 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
        var p, url, body, r, _t3;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              if (_this5.isConfigured()) {
                _context4.n = 1;
                break;
              }
              return _context4.a(2, {
                ok: false
              });
            case 1:
              p = FaseehAccounts.active();
              url = _this5.safeHttps("https://firestore.googleapis.com/v1/projects/".concat(encodeURIComponent(_this5.cfg.projectId), "/databases/(default)/documents/leaderboard?key=").concat(encodeURIComponent(_this5.cfg.apiKey)));
              if (url) {
                _context4.n = 2;
                break;
              }
              return _context4.a(2, {
                ok: false,
                error: 'bad_url'
              });
            case 2:
              body = {
                fields: {
                  name: {
                    stringValue: p.name
                  },
                  avatar: {
                    stringValue: p.avatar
                  },
                  score: {
                    integerValue: score
                  },
                  rank: {
                    stringValue: rank || ''
                  },
                  updatedAt: {
                    integerValue: Date.now()
                  }
                }
              };
              _context4.p = 3;
              _context4.n = 4;
              return net('POST', url, {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + (token || '')
              }, JSON.stringify(body));
            case 4:
              r = _context4.v;
              return _context4.a(2, {
                ok: r.ok
              });
            case 5:
              _context4.p = 5;
              _t3 = _context4.v;
              return _context4.a(2, {
                ok: false
              });
          }
        }, _callee4, null, [[3, 5]]);
      }))();
    },
    getLeaderboard: function getLeaderboard(token) {
      var _this6 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
        var url, r, j, _t4;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              if (_this6.isConfigured()) {
                _context5.n = 1;
                break;
              }
              return _context5.a(2, []);
            case 1:
              url = _this6.safeHttps("https://firestore.googleapis.com/v1/projects/".concat(encodeURIComponent(_this6.cfg.projectId), "/databases/(default)/documents/leaderboard?orderBy=score%20desc&pageSize=50&key=").concat(encodeURIComponent(_this6.cfg.apiKey)));
              if (url) {
                _context5.n = 2;
                break;
              }
              return _context5.a(2, []);
            case 2:
              _context5.p = 2;
              _context5.n = 3;
              return net('GET', url, {
                Authorization: 'Bearer ' + (token || '')
              });
            case 3:
              r = _context5.v;
              j = r.json();
              return _context5.a(2, (j.documents || []).map(function (d) {
                var f = d && d.fields || {};
                var sv = function sv(k) {
                  return f[k] && typeof f[k].stringValue === 'string' ? f[k].stringValue : '';
                };
                var iv = function iv(k) {
                  var n = parseInt(f[k] && f[k].integerValue || '0', 10);
                  return isFinite(n) ? n : 0;
                };
                return {
                  name: sv('name') || 'مستخدم',
                  avatar: sv('avatar') || '🧑',
                  score: iv('score'),
                  rank: sv('rank')
                };
              }));
            case 4:
              _context5.p = 4;
              _t4 = _context5.v;
              return _context5.a(2, []);
          }
        }, _callee5, null, [[2, 4]]);
      }))();
    }
  };
  window.FaseehAccounts = FaseehAccounts;
  window.FaseehBackup = FaseehBackup;
  window.FaseehCloud = FaseehCloud;
})();
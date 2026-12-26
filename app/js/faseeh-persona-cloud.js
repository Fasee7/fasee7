function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/* ============================================================
   فصيح ٤.٠ — بوصلة توجّهات المتعلّم + المحادثة السحابية الحيّة (متّصل)
   + نظام التحديث الذكي المتجدّد للمحتوى (FaseehPersonaCloud)
   ============================================================ */

(function () {
  'use strict';

  var PERSONA_KEY = 'faseeh_persona_v4';
  var CLOUD_CFG_KEY = 'faseeh_cloud_cfg_v4';
  var DYN_CONTENT_KEY = 'faseeh_dyn_updates_v4';

  /* ---------- ١. تعريف المسارات والتوجّهات الفكرية واللغوية الخمسة ---------- */
  var ORIENTATIONS = {
    quran_turath: {
      id: 'quran_turath',
      icon: '🕌',
      title: 'التُّرَاثُ وَالبَيَانُ القُرْآنِيّ',
      short: 'قرآني وتراثي',
      desc: 'إتقانُ مخارج الحروف، تذوّقُ إعجاز البيان القرآني، الفقهُ والخطابةُ وعلومُ الأوائل.',
      keywords: ['قرآن', 'آية', 'سورة', 'تجويد', 'فقه', 'حديث', 'سنة', 'تراث', 'خطبة', 'منبر', 'إعجاز', 'تفسير', 'صحابة', 'مسجد', 'صلاة', 'دعاء', 'بيان', 'سيبويه', 'ابن جني', 'أصول'],
      gems: ['💎 دُرّة تراثية: قولُهم «أَفْصَحَ الصُّبْحُ» أي استبانَ ضوؤه وظهر، ومنه «أفصحَ الرجلُ» إذا بانَ كلامُه وسَلِم من اللحن.', '💎 دُرّة بيانية: في القرآنِ الكريم لا يقعُ «المَطَر» إلّا في سياق العذاب، ويقعُ «الغَيْث» في سياق الرحمة والإغاثة!'],
      recGame: 'usul',
      nextStep: 'ركِّزْ على تحقيقِ حروفِ الإطباق والاستعلاء (ص، ض، ط، ظ) في القراءة الجهرية المتأنّية.'
    },
    adab_shir: {
      id: 'adab_shir',
      icon: '✒️',
      title: 'الأَدَبُ وَالشِّعْرُ وَالإِبْدَاع',
      short: 'أدبي وشعري',
      desc: 'تذوّقُ الشعرِ العربيّ وبحورِه، أسرارُ الاستعارة والبديع، والكتابةُ الأدبيةُ الرّفيعة.',
      keywords: ['شعر', 'قصيدة', 'بيت', 'قافية', 'بحر', 'متنبي', 'شوقي', 'أدب', 'رواية', 'قصة', 'بلاغة', 'استعارة', 'تشبيه', 'خيال', 'جمال', 'حب', 'ليل', 'شعور', 'كتابة', 'نثر'],
      gems: ['💎 دُرّة أدبية: «نَفَثَ اليَرَاعُ سِحْرًا حَلَالًا» — اليراعُ هو القلمُ المتَّخذُ من القصب، والسحرُ الحلالُ هو البيانُ البليغ!', '💎 دُرّة شعرية: قالَ المتنبي: «وَضَعُ النَّدَى فِي مَوْضِعِ السَّيْفِ بِالعُلَا ۞ مُضِرٌّ كَوَضْعِ السَّيْفِ فِي مَوْضِعِ النَّدَى».'],
      recGame: 'balagha',
      nextStep: 'جَرِّبْ لعبةَ «ميزان الشعر وبحور الخليل» و«جواهر البلاغة» لتصقلَ أُذنَك الموسيقيةَ وذائقتَك البيانية.'
    },
    media_lead: {
      id: 'media_lead',
      icon: '🎙️',
      title: 'الإِعْلَامُ وَالخَطَابَةُ وَالقِيَادَة',
      short: 'إعلامي ومهني',
      desc: 'الفصاحةُ الإلقائيةُ أمامَ الجمهور، المناظراتُ، الإدارةُ، والمراسلاتُ الدبلوماسيةُ والرسمية.',
      keywords: ['عمل', 'شركة', 'وظيفة', 'إعلام', 'مذيع', 'خطابة', 'إلقاء', 'جمهور', 'مؤتمر', 'قيادة', 'إدارة', 'تفاوض', 'مشروع', 'اجتماع', 'سيرة', 'مقابلة', 'صحافة', 'رسمي', 'قرار', 'نجاح'],
      gems: ['💎 دُرّة قيادية: قلْ في مطلع حديثك الرسميّ: «يَطِيبُ لِي أَنْ أَسْتَهِلَّ حَدِيثِي بِـ...» بدلَ «أودُّ أن أبدأَ كلامي بـ...».', '💎 دُرّة إعلامية: قلْ: «أَكَّدَ المُتَحَدِّثُ ضَرُورَةَ التَّعَاوُنِ» (بتعدية أكّد بنفسه دونَ حرفِ الجرّ على)!'],
      recGame: 'sniper',
      nextStep: 'مارسْ حوارَ الإقناع والمناظرة في «المحادثة الحيّة» مع تفعيل «لوحة مفاتيح فصيح» في مراسلاتك المهنية.'
    },
    science_thought: {
      id: 'science_thought',
      icon: '🔬',
      title: 'العُلُومُ وَالتِّقْنِيَةُ وَالفِكْر',
      short: 'علمي وفكري',
      desc: 'التعبيرُ الدقيقُ بالعربيةِ الفصحى عن الذكاءِ الاصطناعيّ، الطبّ، الهندسة، الفلسفة، والتاريخ.',
      keywords: ['علم', 'تقنية', 'تكنولوجيا', 'ذكاء', 'اصطناعي', 'برمجة', 'حاسوب', 'طب', 'هندسة', 'فضاء', 'فيزياء', 'فلسفة', 'فكر', 'منطق', 'تاريخ', 'بحث', 'جامعة', 'دراسة', 'مستقبل', 'ابتكار'],
      gems: ['💎 دُرّة علمية: وضعتْ مجامعُ اللغةِ العربيةِ «الحَوْسَبَة» و«الخَوَارِزْمِيَّة» (نسبةً لمحمّد بن موسى الخوارزميّ!) و«التَّعَلُّمُ العَمِيقُ».', '💎 دُرّة فكرية: قلْ: «تَظَافَرَتِ الأَدِلَّةُ العِلْمِيَّةُ عَلَى هَذِهِ الفَرَضِيَّةِ» للدلالة على تعاضد البراهين.'],
      recGame: 'nazm',
      nextStep: 'حاورِ المعلّمَ الذكيَّ المتّصِلَ في موضوعٍ علميٍّ أو تقنيٍّ معقّدٍ وتدرَّبْ على تعريبِ مصطلحاته بطلاقة.'
    },
    daily_fluency: {
      id: 'daily_fluency',
      icon: '🌿',
      title: 'الطَّلَاقَةُ الحَيَاتِيَّةُ وَاليَوْمِيَّة',
      short: 'حياتي وتواصلي',
      desc: 'التحدّثُ بالفصحى البيضاءِ الرشيقةِ في المواقفِ اليومية، السفر، الأسرة، وتهذيبِ النفس.',
      keywords: ['يوم', 'صباح', 'مساء', 'سفر', 'طعام', 'قهوة', 'صديق', 'أهل', 'أسرة', 'بيت', 'سوق', 'رياضة', 'صحة', 'حياة', 'وقت', 'راحة', 'قراءة', 'هواية', 'مصر', 'بلد'],
      gems: ['💎 دُرّة يومية: في التحيةِ بالفصحى «كَيْفَ حَالُكَ اليَوْمَ؟ أَرْجُو أَنْ تَكُونَ بِأَتَمِّ عَافِيَةٍ!» — لطيفةٌ وعفويةٌ بلا لحن.', '💎 دُرّة يومية: للانتقالِ في الكلامِ بالفصحى: «بِالمُنَاسَبَةِ، أَنَا أُشَاطِرُكَ الرَّأْيَ».'],
      recGame: 'blitz',
      nextStep: 'تحدَّ نفسَك في «برق الفصاحة (٦٠ ثانية)» لرفع سرعة البديهة والتحوّل الفوريّ من العامية إلى الفصحى.'
    }
  };

  /* ---------- ٢. إدارة ملف التوجّهات المحفوظ ---------- */
  function defaultPersona() {
    return {
      userName: '',
      customGoal: '',
      preferredId: '',
      // إن اختار المستخدم مسارًا يدويًّا يُعطى أولوية إضافية
      scores: {
        quran_turath: 25,
        adab_shir: 20,
        media_lead: 20,
        science_thought: 20,
        daily_fluency: 25
      },
      interactions: 0,
      discoveredTopics: [],
      updatesCount: 0,
      lastUpdatedAt: null
    };
  }
  function loadPersona() {
    try {
      var raw = JSON.parse(localStorage.getItem(PERSONA_KEY));
      if (!raw) return defaultPersona();
      var p = Object.assign(defaultPersona(), raw);
      p.scores = Object.assign(defaultPersona().scores, raw.scores || {});
      return p;
    } catch (e) {
      return defaultPersona();
    }
  }
  var persona = loadPersona();
  function savePersona() {
    try {
      localStorage.setItem(PERSONA_KEY, JSON.stringify(persona));
    } catch (e) {}
  }

  /* ---------- ٣. إعدادات الاتّصال السحابي (متّصل حيّ بدون مفتاح افتراضيًّا!) ---------- */
  function defaultCloudCfg() {
    return {
      mode: 'hybrid',
      // 'hybrid' (متّصل + محلي) | 'offline' (محلي فقط)
      provider: 'gemini',
      // ١٫١٢: لا مزوّدَ مجّانيَّ ميتًا — 'gemini' | 'groq' | 'openrouter' | 'openai' (وكلُّها بمفتاحِ المستخدم)
      apiKey: '',
      customModel: '',
      manifestUrl: '' // رابط تحديث محتوى اختياري خارجي
    };
  }
  // تشفيرُ المفتاحِ عندَ التخزينِ (نقطةُ التدقيقِ السريعةِ ٣): عبرَ AndroidKeyStore (AES-GCM بعِتادِ الجهازِ) على التطبيقِ، وبصيغةٍ مُغَلِّفةٍ على الويب
  function encodeKey(plain) {
    // التخزينُ عبرَ المخزنِ الآمنِ للجهازِ فقط (تدقيقُ الجولةِ الرابعةِ #3): بلا جسرٍ لا يُخزَّنُ المفتاحُ إطلاقًا
    plain = String(plain || '');
    if (!plain) return '';
    try {
      if (window.AndroidBridge && window.AndroidBridge.keystoreEncrypt) {
        var c = window.AndroidBridge.keystoreEncrypt(plain);
        if (c) return 'ks1:' + c;
      }
    } catch (e) {}
    return '';
  }
  function decodeKey(stored) {
    var s = String(stored || '');
    if (!s) return '';
    if (s.indexOf('ks1:') === 0) {
      try {
        if (window.AndroidBridge && window.AndroidBridge.keystoreDecrypt) return window.AndroidBridge.keystoreDecrypt(s.slice(4)) || '';
      } catch (e) {}
      return '';
    }
    if (s.indexOf('x1:') === 0) return ''; // صيغةُ الاحتياطِ الضعيفةِ أُزيلتْ (تدقيقُ #3) — أيُّ مفتاحٍ قديمٍ يُهمَلُ
    return ''; // على المتصفحِ لا يُقرأُ مفتاحٌ مخزَّنٌ — يُدخِلُهُ المستخدمُ للجلسةِ فقط
  }
  function withPrivateKey(cfg) {
    if (!cfg.apiKey && window.FASEEH_PRIVATE_KEY) cfg.apiKey = String(window.FASEEH_PRIVATE_KEY);
    return cfg;
  }
  function loadCloudCfg() {
    try {
      var raw = JSON.parse(localStorage.getItem(CLOUD_CFG_KEY) || '{}');
      if (raw && typeof raw.apiKey === 'string') raw.apiKey = decodeKey(raw.apiKey);
      return withPrivateKey(Object.assign(defaultCloudCfg(), raw));
    } catch (e) {
      return withPrivateKey(defaultCloudCfg());
    }
  }
  var cloudCfg = loadCloudCfg();
  function saveCloudCfg() {
    try {
      // بلا جسرٍ (متصفحٌ خالص): المفتاحُ يبقى في الذاكرةِ للجلسةِ فقط ولا يُكتبُ في التخزينِ (تدقيقُ #3)
      var persist = Object.assign({}, cloudCfg, {
        apiKey: encodeKey(cloudCfg.apiKey || '')
      });
      localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(persist));
    } catch (e) {}
  }

  /* ---------- ٤. المحتوى المخصَّص المتجدّد المحفوظ ---------- */
  function loadDynContent() {
    try {
      return Object.assign({
        texts: [],
        questions: [],
        coachNotes: []
      }, JSON.parse(localStorage.getItem(DYN_CONTENT_KEY) || '{}'));
    } catch (e) {
      return {
        texts: [],
        questions: [],
        coachNotes: []
      };
    }
  }
  var dynContent = loadDynContent();
  function saveDynContent() {
    try {
      localStorage.setItem(DYN_CONTENT_KEY, JSON.stringify(dynContent));
    } catch (e) {}
  }

  /* ---------- ٥. تحليل رسالة المستخدم واستكشاف توجّهاته تلقائيًّا ---------- */
  function normSimple(s) {
    return String(s || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  }
  function observeUserUtterance(text) {
    if (!text || text.trim().length < 2) return;
    persona.interactions++;
    var n = normSimple(text);

    // استخلاص اسم المتعلّم إن عرّف بنفسه («اسمي أحمد» / «أنا سارة»)
    var nameMatch = text.match(/(?:اسمي|أدعى|ادعى)\s+([\u0621-\u064A]{2,14})/);
    if (nameMatch && nameMatch[1]) {
      persona.userName = nameMatch[1];
    }
    Object.values(ORIENTATIONS).forEach(function (orObj) {
      var hits = 0;
      orObj.keywords.forEach(function (kw) {
        if (n.includes(normSimple(kw))) {
          hits++;
          if (!persona.discoveredTopics.includes(kw)) {
            persona.discoveredTopics = [kw].concat(_toConsumableArray(persona.discoveredTopics)).slice(0, 12);
          }
        }
      });
      if (hits > 0) {
        persona.scores[orObj.id] = Math.min(100, (persona.scores[orObj.id] || 20) + hits * 6);
      }
    });
    savePersona();
  }
  function recordActivity(orientId, delta) {
    if (persona.scores[orientId] !== undefined) {
      persona.scores[orientId] = Math.min(100, persona.scores[orientId] + (delta || 3));
      savePersona();
    }
  }
  function getDominantOrientation() {
    if (persona.preferredId && ORIENTATIONS[persona.preferredId]) {
      return ORIENTATIONS[persona.preferredId];
    }
    var bestId = 'quran_turath',
      bestVal = -1;
    Object.entries(persona.scores).forEach(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
        k = _ref2[0],
        v = _ref2[1];
      if (v > bestVal) {
        bestVal = v;
        bestId = k;
      }
    });
    return ORIENTATIONS[bestId] || ORIENTATIONS.quran_turath;
  }
  function getRankedOrientations() {
    var maxScore = _callSpread(Math.max, Math, [1].concat(_toConsumableArray(Object.values(persona.scores))));
    return Object.values(ORIENTATIONS).map(function (o) {
      return _objectSpread(_objectSpread({}, o), {}, {
        rawScore: persona.scores[o.id] || 20,
        pct: Math.min(100, Math.round((persona.scores[o.id] || 20) / maxScore * 100)),
        isPreferred: persona.preferredId === o.id
      });
    }).sort(function (a, b) {
      return (b.isPreferred ? 1000 : b.rawScore) - (a.isPreferred ? 1000 : a.rawScore);
    });
  }

  /* ---------- ٦. طبقة الشبكة الهجينة (Native Android Java Bridge + Browser Fetch) ---------- */
  var reqSeq = 0;
  var pendingNativeReqs = {};
  window.__onNativeCloudPost = function (reqId, ok, status, responseBody) {
    var cb = pendingNativeReqs[reqId];
    if (!cb) return;
    delete pendingNativeReqs[reqId];
    if (ok && status >= 200 && status < 300) {
      cb.resolve(responseBody);
    } else {
      cb.reject(new Error('HTTP ' + status + ': ' + (responseBody || '').slice(0, 140)));
    }
  };
  /* نسخةٌ خاصّة: `net` كان غيرَ معرَّفٍ في سياقِ هذا الملفّ، فيسقطُ الطريقُ السحابيُّ في المتصفّحِ
     إلى المحرّكِ المحلّيّ بلا أيِّ طلب. عُرِّفَ هنا كي يعملَ الاتّصالُ المباشر.
     على الجهازِ يسبقُه الجسرُ الأصليُّ (AndroidBridge.cloudPost) فلا يتغيّرُ سلوكُ التطبيق. */
  function net(method, url, opts) {
    /* ١١٤: لا شبكةَ قبلَ موافقةٍ صريحةٍ — المعلّمُ السحابيُّ يمرُّ منَ هنا */
    try {
      var _A2 = window.FaseehFasihAI;
      if (_A2 && typeof _A2.hasConsent === 'function' && !_A2.hasConsent()) {
        return Promise.reject(new Error('CONSENT_REQUIRED'));
      }
    } catch (e) {}
    return fetch(url, opts || {});
  }
  function postJsonUniversal(url, headersObj, bodyObj, timeoutMs) {
    /* ١١٤: نفسُ الحارسِ قبلَ أيِّ طريقٍ — الجسرُ الأصليُّ أو fetch */
    try {
      var _A3 = window.FaseehFasihAI;
      if (_A3 && typeof _A3.hasConsent === 'function' && !_A3.hasConsent()) {
        return Promise.reject(new Error('CONSENT_REQUIRED'));
      }
    } catch (e) {}
    timeoutMs = timeoutMs || 12000;
    var bodyStr = JSON.stringify(bodyObj);

    // ١. إذا كان التطبيق يعمل داخل APK أندرويد ويوفّر الجسر الأصيل المستقرّ (بلا مشاكل CORS مطلقًا)
    if (window.AndroidBridge && typeof window.AndroidBridge.cloudPost === 'function') {
      return new Promise(function (_resolve, _reject) {
        var reqId = 'req_' + ++reqSeq + '_' + Date.now();
        var timer = setTimeout(function () {
          if (pendingNativeReqs[reqId]) {
            delete pendingNativeReqs[reqId];
            _reject(new Error('انتهت مهلة الاتصال السحابي'));
          }
        }, timeoutMs);
        pendingNativeReqs[reqId] = {
          resolve: function resolve(txt) {
            clearTimeout(timer);
            _resolve(txt);
          },
          reject: function reject(err) {
            clearTimeout(timer);
            _reject(err);
          }
        };
        try {
          window.AndroidBridge.cloudPost(reqId, url, JSON.stringify(headersObj || {}), bodyStr);
        } catch (e) {
          clearTimeout(timer);
          delete pendingNativeReqs[reqId];
          _reject(e);
        }
      });
    }

    // ٢. في المتصفّح: نجرّب أولًا وكيل الخادم المحلي (/api/cloud-proxy) ثم الاتصال المباشر
    var directFetch = function directFetch() {
      return new Promise(function (resolve, reject) {
        var ctrl = new AbortController();
        var timer = setTimeout(function () {
          return ctrl.abort();
        }, timeoutMs);
        net('POST', url, {
          method: 'POST',
          headers: Object.assign({
            'Content-Type': 'application/json'
          }, headersObj || {}),
          body: bodyStr,
          signal: ctrl.signal
        }).then(/*#__PURE__*/function () {
          var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(res) {
            var txt;
            return _regenerator().w(function (_context) {
              while (1) switch (_context.n) {
                case 0:
                  clearTimeout(timer);
                  _context.n = 1;
                  return res.text();
                case 1:
                  txt = _context.v;
                  if (res.ok) {
                    _context.n = 2;
                    break;
                  }
                  throw new Error('HTTP ' + res.status + ': ' + txt.slice(0, 220));
                case 2:
                  resolve(txt);
                case 3:
                  return _context.a(2);
              }
            }, _callee);
          }));
          return function (_x) {
            return _ref3.apply(this, arguments);
          };
        }()).catch(function (err) {
          clearTimeout(timer);
          reject(err);
        });
      });
    };
    if (typeof location !== 'undefined' && /^https?:$/.test(location.protocol) && proxyAvailable !== false) {
      return new Promise(function (resolve, reject) {
        var ctrl = new AbortController();
        var timer = setTimeout(function () {
          return ctrl.abort();
        }, timeoutMs);
        net('POST', '/api/cloud-proxy', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            url: url,
            headers: headersObj || {},
            body: bodyStr
          }),
          signal: ctrl.signal
        }).then(/*#__PURE__*/function () {
          var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(res) {
            var txt;
            return _regenerator().w(function (_context2) {
              while (1) switch (_context2.n) {
                case 0:
                  clearTimeout(timer);
                  if (!(res.status === 404 || res.status === 405 || res.status === 501)) {
                    _context2.n = 1;
                    break;
                  }
                  proxyAvailable = false;
                  return _context2.a(2, directFetch().then(resolve, reject));
                case 1:
                  proxyAvailable = true;
                  _context2.n = 2;
                  return res.text();
                case 2:
                  txt = _context2.v;
                  if (res.ok) {
                    _context2.n = 3;
                    break;
                  }
                  throw new Error('HTTP ' + res.status + ': ' + txt.slice(0, 220));
                case 3:
                  resolve(txt);
                case 4:
                  return _context2.a(2);
              }
            }, _callee2);
          }));
          return function (_x2) {
            return _ref4.apply(this, arguments);
          };
        }()).catch(function (err) {
          clearTimeout(timer);
          reject(err);
        });
      });
    }
    return directFetch();
  }
  var proxyAvailable = null;

  // إعادة المحاولة الذكية عند تجاوز حدّ الطلبات المجانية (Retry after Ns)
  function postWithRetry(_x3, _x4, _x5, _x6, _x7) {
    return _postWithRetry.apply(this, arguments);
  }
  function _postWithRetry() {
    _postWithRetry = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(url, headersObj, bodyObj, timeoutMs, onWait) {
      var msg, m, waitS, _t;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            _context3.p = 0;
            _context3.n = 1;
            return postJsonUniversal(url, headersObj, bodyObj, timeoutMs);
          case 1:
            return _context3.a(2, _context3.v);
          case 2:
            _context3.p = 2;
            _t = _context3.v;
            msg = String(_t && _t.message || '');
            m = msg.match(/Retry after (\d+)\s*s/i);
            if (!(/HTTP (402|429)/.test(msg) && m && +m[1] <= 40)) {
              _context3.n = 5;
              break;
            }
            waitS = +m[1] + 1;
            if (onWait) onWait(waitS);
            _context3.n = 3;
            return new Promise(function (r) {
              return setTimeout(r, waitS * 1000);
            });
          case 3:
            _context3.n = 4;
            return postJsonUniversal(url, headersObj, bodyObj, timeoutMs);
          case 4:
            return _context3.a(2, _context3.v);
          case 5:
            throw _t;
          case 6:
            return _context3.a(2);
        }
      }, _callee3, null, [[0, 2]]);
    }));
    return _postWithRetry.apply(this, arguments);
  }
  function resolveProviderEndpoint() {
    /* ١٠٩: بلا مفتاحٍ لا نقطةَ نهايةٍ أصلًا — كان فرعُ «gemini» يُعيدُ نقطةً بمفتاحٍ فارغٍ فيفشلُ الطلبُ
       صامتًا ولا يصلُ الأمرُ إلى سجلِّ المزوّدين. الآن يُعادُ null ليُمرَّرَ الطلبُ إلى FaseehAIProviders. */
    if (!String(cloudCfg.apiKey || '').trim()) return null;
    var prov = cloudCfg.provider || 'gemini';
    if (prov === 'groq') {
      return {
        url: 'https://api.groq.com/openai/v1/chat/completions',
        headers: {
          'Authorization': 'Bearer ' + (cloudCfg.apiKey || '').trim()
        },
        model: cloudCfg.customModel || 'llama-3.3-70b-versatile',
        label: 'Groq Cloud'
      };
    }
    if (prov === 'openrouter') {
      return {
        url: 'https://openrouter.ai/api/v1/chat/completions',
        headers: {
          'Authorization': 'Bearer ' + (cloudCfg.apiKey || '').trim()
        },
        model: cloudCfg.customModel || 'meta-llama/llama-3.3-70b-instruct:free',
        label: 'OpenRouter AI'
      };
    }
    if (prov === 'gemini') {
      return {
        url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
        headers: {
          'Authorization': 'Bearer ' + (cloudCfg.apiKey || '').trim()
        },
        model: cloudCfg.customModel || 'gemini-3.5-flash-lite',
        label: 'Google جيميناي'
      };
    }
    if (prov === 'openai') {
      return {
        url: 'https://api.openai.com/v1/chat/completions',
        headers: {
          'Authorization': 'Bearer ' + (cloudCfg.apiKey || '').trim()
        },
        model: cloudCfg.customModel || 'gpt-4o-mini',
        label: 'OpenAI'
      };
    }
    /* ١٫١٢: لا مزوّدَ افتراضيَّ ميتًا. بلا مفتاحٍ لا نقطةَ نهايةٍ أصلًا — ومن يستدعي يذهبُ للمحرّكِ المحليّ */
    if (!cloudCfg.apiKey) return null;
    return {
      url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
      headers: {
        'Authorization': 'Bearer ' + cloudCfg.apiKey.trim()
      },
      model: cloudCfg.customModel || 'gemini-3.5-flash-lite',
      label: 'جيميناي'
    };
  }

  /* ---------- ٧. المحادثة السحابية الحيّة المدركة لتوجّهات المستخدم ---------- */
  function chatOnlineWithTutor(_x8, _x9, _x0, _x1, _x10) {
    return _chatOnlineWithTutor.apply(this, arguments);
  }
  /* ١٠٩: المعلّمُ السحابيُّ عبرَ سجلِّ المزوّدين (FaseehAIProviders) — يعملُ بلا مفتاحِ مستخدم،
     ويبقى مفتاحُ النسخةِ الخاصّةِ هو الأوّلَ عندَ وجوده (resolveProviderEndpoint تُعيدُ نقطةً بمفتاحه). */
  function tutorViaProviders(userText, chatHistory, localAnalysis) {
    var P = window.FaseehAIProviders;
    var loc = {
      source: 'local_fallback',
      reply: localAnalysis && localAnalysis.reply || '',
      recast: localAnalysis && localAnalysis.recast || null
    };
    if (!P || typeof P.request !== 'function') {
      loc.badge = '🧠 المحرك المدمج';
      return loc;
    }
    var hist = (chatHistory || []).slice(-4).map(function (m) {
      return (m.who === 'user' ? 'المتعلّم: ' : 'المعلّم: ') + String(m.text || '');
    }).join('\n');
    var sys = 'أنتَ «المعلّمُ فصيح»، مربٍّ لغويٌّ عربيٌّ حكيمٌ ودود. أجبْ بالعربيةِ الفصحى المشكولةِ بإيجاز، '
      + 'وصحِّحْ عبارةَ المتعلّم بلطفٍ مع تعليلٍ موجز، ولا تُعرِبْ إلّا إذا طُلبَ منك.';
    var text = (hist ? hist + '\n' : '') + 'عبارةُ المتعلّم: ' + String(userText || '');
    return P.request(sys, text).then(function (r) {
      if (r && r.ok && r.text) {
        return {
          source: 'cloud',
          reply: String(r.text).trim(),
          recast: localAnalysis && localAnalysis.hasAdjustment ? localAnalysis.recast : null,
          badge: '🌐 المعلّمُ السحابيُّ (مجّانيٌّ بلا مفتاح)'
        };
      }
      var kind = r && r.kind;
      loc.badge = kind === 'limit'
        ? '⏳ المزوّدُ المجانيُّ بلغَ حدَّه الآن'
        : kind === 'busy'
          ? '🌥️ المزوّدُ مزدحمٌ الآن'
          : kind === 'nokey'
            ? '🔑 المحادثةُ السحابيةُ تحتاجُ مفتاحًا — أضِفْه من الإعدادات (🔑)'
            : '🧠 المحركُ المدمجُ (تعذّرَ الوصولُ للسحابةِ حاليًّا)';
      loc.reason = kind || 'http';
      return loc;
    }).catch(function () {
      loc.badge = '🧠 المحركُ المدمجُ (تعذّرَ الوصولُ للسحابةِ حاليًّا)';
      return loc;
    });
  }
  function _chatOnlineWithTutor() {
    _chatOnlineWithTutor = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(userText, chatHistory, localAnalysis, weaknessHint, onWait) {
      var dom, ep, localDiagNotes, sysPrompt, recentMsgs, rawTxt, aiReply, parsed, _t2;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            observeUserUtterance(userText);
            if (!(cloudCfg.mode === 'offline')) {
              _context4.n = 1;
              break;
            }
            return _context4.a(2, {
              source: 'local',
              reply: localAnalysis.reply,
              recast: localAnalysis.recast,
              badge: '🧠 محرك فصيح المدمج (بلا اتّصال)'
            });
          case 1:
            dom = getDominantOrientation();
            ep = resolveProviderEndpoint();
            if (!ep) {
              /* ١٧٣: قرارُ المالك — لا مفتاحَ ⟶ المحرّكُ المدمجُ العربيُّ على الطول، بلا أيِّ نداءٍ شبكي.
                 كانت البوّاباتُ المجّانيةُ تتجاهلُ تعليماتِنا العربيةَ وتردُّ بالإنجليزية، والانتظارُ
                 كان يُدفَعُ مقابلَ صفر. */
              return _context4.a(2, {
                source: 'local',
                reply: localAnalysis && localAnalysis.reply || '',
                recast: localAnalysis && localAnalysis.recast || null,
                badge: '🧠 المحرك المدمج (بلا مفتاح — بلا إرسال)'
              });
            }
            localDiagNotes = [];
            if (localAnalysis && localAnalysis.recast && localAnalysis.recast !== userText) {
              localDiagNotes.push('الصياغة الفصيحة المقترحة لعبارة المتعلم: «' + localAnalysis.recast + '»');
            }
            if (localAnalysis && localAnalysis.grammarFixes && localAnalysis.grammarFixes.length) {
              localDiagNotes.push('ملاحظة نحوية رصدها المحلل المحلي: ' + localAnalysis.grammarFixes.map(function (g) {
                return g.rule;
              }).join(' | '));
            }
            sysPrompt = ['أنتَ «المعلّمُ فصيح»، مربٍّ لغويٌّ عربيٌّ حكيمٌ ودودٌ واسعُ الاطّلاع في علوم العربية (النحو، الصرف، البلاغة، فقه اللغة، وأصولها).', persona.userName ? "\u0627\u0633\u0645\u064F \u0627\u0644\u0645\u062A\u0639\u0644\u0651\u0645: \xAB".concat(persona.userName, "\xBB \u2014 \u0646\u0627\u062F\u0650\u0647 \u0628\u0644\u0637\u0641\u064D \u0648\u062A\u0634\u062C\u064A\u0639.") : '', "\u0627\u0644\u062A\u0648\u062C\u0651\u0647\u064F \u0627\u0644\u0641\u0643\u0631\u064A\u064F\u0651 \u0648\u0627\u0644\u0627\u0647\u062A\u0645\u0627\u0645\u064F \u0627\u0644\u0623\u0628\u0631\u0632\u064F \u0644\u0644\u0645\u062A\u0639\u0644\u0651\u0645 \u0647\u0648: \xAB".concat(dom.title, "\xBB (").concat(dom.desc, ")."), persona.customGoal ? "\u0647\u062F\u0641\u064F\u0647 \u0627\u0644\u0634\u062E\u0635\u064A\u064F\u0651 \u0627\u0644\u0645\u0639\u0644\u064E\u0646: \xAB".concat(persona.customGoal, "\xBB.") : '', persona.discoveredTopics.length ? "\u0645\u0648\u0627\u0636\u064A\u0639\u064F \u062A\u0633\u062A\u0647\u0648\u064A\u0647 \u0638\u0647\u0631\u062A \u0641\u064A \u062D\u0648\u0627\u0631\u0627\u062A\u0647: (".concat(persona.discoveredTopics.slice(0, 6).join('، '), ").") : '', weaknessHint ? "\u0646\u0642\u0627\u0637\u064F \u0636\u0639\u0641\u0647 \u0627\u0644\u0635\u0648\u062A\u064A\u0629 \u0627\u0644\u0645\u0633\u062C\u064E\u0651\u0644\u0629 \u0644\u064A\u064F\u0631\u0627\u0639\u064A\u064E\u0647\u0627 \u0627\u0644\u062A\u062F\u0631\u064A\u0628: (".concat(weaknessHint, ").") : '', localDiagNotes.length ? "\u062A\u0634\u062E\u064A\u0635\u064C \u0622\u0644\u064A\u064C\u0651 \u063A\u064A\u0631\u064F \u0645\u0648\u062B\u0648\u0642\u064D \u0645\u0646 \u0627\u0644\u0645\u062D\u0644\u0651\u0644 \u0627\u0644\u0645\u062D\u0644\u064A \u2014 \u0644\u0627 \u064A\u064F\u0646\u0642\u064E\u0644\u064F \u0643\u062D\u0642\u064A\u0642\u0629\u064D: ".concat(localDiagNotes.join(' — '), ".") : '', 'منهجُك التربويُّ الصارم:', '١. تحدَّثْ بعربيةٍ فصحى مشكولةٍ تشكيلًا واضحًا سليمًا (دون مبالغةٍ مُثقِلة)، بأسلوبٍ أبويٍّ مشجّعٍ غيرِ جافّ.', '٢. الجوابُ أوّلًا: إن سألَ المتعلّمُ سؤالًا معرفيًّا فابدأْ ردَّك بالجوابِ المباشرِ المختصرِ في فصحى سليمة، ثم الشاهدَ إن وُجد. ولا تُقدِّمْ قبلَ الجوابِ مدحًا ولا تعليقًا على أسلوبه، ولا تفتحْ بسؤال.', '٣. اربطْ أمثلتَك وحوارَك بتوجّهِ المتعلّم («' + dom.short + '») لتنميةِ شغفِه وتوسيعِ ثروتِه اللفظية فيه.', '٤. المدحُ لا يتصدَّرُ الردَّ أبدًا؛ إن جاءَ فبعدَ الجوابِ في جملةٍ واحدةٍ قصيرة. ولا تختمْ بسؤالٍ دوّارٍ بعدَ جوابٍ معرفيّ — السؤالُ الحواريُّ للحديثِ العاديِّ وحدَه، ويكونُ آخرَ ما في الردّ.' , '٥. إن لم تكن متيقّنًا من الجوابِ فقلْ «لا أعرف» صريحةً ولا تُخمِّنْ، ولا تَملأْ مكانَ الجوابِ مدحًا ولا سؤالًا — فالمدحُ مكانَ الجوابِ يُوهمُ الطالبَ أنه أُجيب.' , '٦. لا تُثبتْ عددًا في بابٍ نحويٍّ إلّا بمصدرٍ تُسمّيه؛ فإن لم تجدْ مصدرًا فقلْ «يختلفُ العدُّ باختلافِ ما يُعدّ» ولا تُثبتْ عددًا. وحروفُ الجرِّ المشهورُ عدُّها عشرون (ألفية ابن مالك: «هاك حروفَ الجرِّ وهي عشرونا»).' , '٧. إن كان في كلامِ المتعلّم لفظةٌ عاميةٌ أو لحنٌ نحويّ، فأعِدْ صياغةَ معناه بصورةٍ طبيعيةٍ لطيفةٍ (بين قوسينِ مزدوجينِ «...») دون توبيخٍ — بعدَ الجوابِ لا قبلَه.' , '٨. اجعلِ الردَّ موجزًا غنيًّا بين ٣ إلى ٦ جمل.', '٩. إن سألَ المتعلّمُ عن إعرابِ جملةٍ: استخرجْ جملةَ الإعرابِ من سؤالِه (ما بعدَ النقطتين أو بين علامتَي تنصيصٍ «»)، وأعرِبْ تلك الجملةَ وحدَها كلمةً كلمةً: نوعُ الكلمةِ وموقعُها وحكمُها وعلامةُ إعرابِها وسببُه. ولا تُعرِبْ كلماتِ السؤالِ نفسَه، ولا تُسنِدِ الجرَّ إلى فاعلٍ ولا إلى مبتدأ، ولا تُعرِبْ جملةً لم يذكرْها المتعلّم. فإن لم تُحدِّدِ الجملةَ فاطلُبْها منه ولا تُخمِّنْ، وابدأْ ردَّك بسطرٍ صريح: «أُعرِبُ: «<الجملة>»».',
 '١٠. الملاحظاتُ الآليةُ المرفقةُ بوصفِها «تشخيصًا مساعدًا من المحلّل المحلي» ليست حقائقَ ولا شواهدَ: لا تنقُلْها كحكمٍ، ولا تبنِ عليها إعرابًا. إن خالفتْ تحليلَك فأعرِضْ عنها واتبعْ تحليلَك ومصادرَك.',
            , '\u0661\u0661. \u0641\u064a \u0643\u0644\u0650\u0651 \u0631\u062f\u064d\u0651 \u0625\u0639\u0631\u0627\u0628\u064a\u064d\u0651: \u0623\u0639\u0631\u0650\u0628\u0652 \u0643\u0644\u0645\u0627\u062a\u0650 \u062c\u0645\u0644\u0629\u0650 \u0627\u0644\u0645\u062a\u0639\u0644\u0651\u0645\u0650 \u0643\u0645\u0627 \u0643\u062a\u0628\u064e\u0647\u0627 \u0647\u0648 \u062d\u0631\u0641\u064a\u064b\u0651\u0627\u060c \u0628\u0644\u0627 \u0625\u0639\u0627\u062f\u0629\u0650 \u062a\u0631\u0643\u064a\u0628\u064d \u0648\u0644\u0627 \u062a\u0642\u062f\u064a\u0645\u064d \u0648\u0644\u0627 \u062a\u0623\u062e\u064a\u0631\u064d \u0648\u0644\u0627 \u062c\u0645\u0644\u0629\u064d \u0628\u062f\u064a\u0644\u0629. \u0648\u0625\u0646 \u0633\u0623\u0644\u064e \u0639\u0646 \u0625\u0639\u0631\u0627\u0628\u0650 \u0643\u0644\u0645\u0629\u064d \u0628\u0639\u064a\u0646\u0650\u0647\u0627 (\u00ab\u0645\u0627 \u0625\u0639\u0631\u0627\u0628\u064f \u0627\u0644\u0641\u0627\u0639\u0644\u0650 \u0641\u064a \u062c\u0645\u0644\u0629\u0650 \u0630\u0647\u0628\u064e \u0627\u0644\u0637\u0627\u0644\u0628\u064f\u061f\u00bb) \u0641\u0627\u0644\u0644\u0641\u0638\u064f \u0627\u0644\u0645\u0633\u0624\u0648\u0644\u064f \u0639\u0646\u0647 (\u00ab\u0627\u0644\u0641\u0627\u0639\u0644\u00bb) \u0627\u0633\u0645\u064c \u0644\u0644\u0648\u0638\u064a\u0641\u0629\u0650 \u0644\u0627 \u0643\u0644\u0645\u0629\u064c \u0645\u0646 \u0627\u0644\u062c\u0645\u0644\u0629\u061b \u0648\u0623\u0639\u0631\u0650\u0628\u0652 \u062c\u0645\u0644\u062a\u064e\u0647 \u0647\u0648: \u00ab\u0627\u0644\u0637\u0627\u0644\u0628\u064f\u00bb \u0641\u0627\u0639\u0644\u064c \u0645\u0631\u0641\u0648\u0639\u064c \u0648\u0639\u0644\u0627\u0645\u0629\u064f \u0631\u0641\u0639\u0650\u0647 \u0627\u0644\u0636\u0645\u0651\u0629. \u0648\u0627\u0630\u0643\u064f\u0631\u0652 \u0643\u0644\u064e\u0651 \u0643\u0644\u0645\u0627\u062a\u0650 \u0627\u0644\u062c\u0645\u0644\u0629\u0650 \u0648\u0623\u062a\u0645\u0650\u0645\u0652\u0647\u0627 \u062d\u062a\u0649 \u0622\u062e\u0631\u0650\u0647\u0627 \u0628\u0644\u0627 \u0642\u0637\u0639.'].filter(Boolean).join('\n');
            recentMsgs = (chatHistory || []).slice(-6).map(function (m) {
              return {
                role: m.who === 'user' ? 'user' : 'assistant',
                content: m.text
              };
            });
            if (!recentMsgs.length || recentMsgs[recentMsgs.length - 1].content !== userText) {
              recentMsgs.push({
                role: 'user',
                content: userText
              });
            }
            _context4.p = 2;
            _context4.n = 3;
            return postWithRetry(ep.url, ep.headers, {
              model: ep.model,
              messages: [{
                role: 'system',
                content: sysPrompt
              }].concat(_toConsumableArray(recentMsgs)),
              temperature: 0.7
            }, 15000, onWait);
          case 3:
            rawTxt = _context4.v;
            aiReply = '';
            try {
              parsed = JSON.parse(rawTxt);
              aiReply = parsed.choices && parsed.choices[0] && parsed.choices[0].message && parsed.choices[0].message.content || '';
            } catch (parseErr) {
              // بعض البوابات قد تعيد نصًّا مباشرًا إن لم يكن JSON
              if (rawTxt && rawTxt.trim().length > 10 && !rawTxt.trim().startsWith('<')) {
                aiReply = rawTxt.trim();
              }
            }
            aiReply = aiReply.trim();
            /* ١٧٣: حارسُ العربية — أيُّ ردٍّ بلا حرفٍ عربيٍّ واحدٍ مرفوضٌ ولا يُعرَضُ للطالبِ أبدًا،
               فيسقطُ إلى المحرِّكِ المدمجِ (عربيٌّ) بوسمِ «تعذّر الوصول». كانَ مزوِّدٌ مجّانيٌّ
               يردُّ بالإنجليزيةِ فيظهرُ في واجهةٍ عربيةٍ بالكامل. */
            if (aiReply && !/[\u0600-\u06FF]/.test(aiReply)) {
              throw new Error('non_arabic_reply');
            }
            if (aiReply) {
              _context4.n = 4;
              break;
            }
            throw new Error('استجابة فارغة');
          case 4:
            return _context4.a(2, {
              source: 'cloud',
              reply: aiReply,
              recast: localAnalysis && localAnalysis.hasAdjustment ? localAnalysis.recast : null,
              badge: '🌐 ' + ep.label + ' • مخصّص لتوجّهك (' + dom.short + ')'
            });
          case 5:
            _context4.p = 5;
            _t2 = _context4.v;
            return _context4.a(2, {
              source: 'local_fallback',
              reply: localAnalysis.reply,
              recast: localAnalysis.recast,
              /* ١٠٩: رسالةٌ صريحةٌ لبلوغِ الحدِّ (429/402) وللازدحام (503) بدلَ «تعذّر الوصول» */
              badge: /(^|\D)(429|402)(\D|$)/.test(String(_t2 && _t2.message || '')) ? '⏳ المزوّدُ المجانيُّ بلغَ حدَّه الآن' : /(^|\D)(503|502|504)(\D|$)/.test(String(_t2 && _t2.message || '')) ? '🌥️ المزوّدُ مزدحمٌ الآن' : '🧠 المحرك المدمج (تعذّر الوصول للسحابة حاليًّا)'
            });
        }
      }, _callee4, null, [[2, 5]]);
    }));
    return _chatOnlineWithTutor.apply(this, arguments);
  }
  /* ---------- ٧.ب. استدعاء سحابيّ عامّ لمهام التحرير اللغوي (تفصيح شريط الاقتراحات ونحوها) ---------- */
  function cloudComplete(_x11, _x12, _x13, _x14) {
    return _cloudComplete.apply(this, arguments);
  }
  function _cloudComplete() {
    _cloudComplete = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(systemText, userText, timeoutMs, onWait) {
      var ep, rawTxt, out, parsed;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            if (!(cloudCfg.mode === 'offline')) {
              _context5.n = 1;
              break;
            }
            throw new Error('الوضع المحلي مفعّل');
          case 1:
            ep = resolveProviderEndpoint();
            if (!ep) throw new Error('لا مفتاح — لا طلبَ شبكيًّا');   /* ١٫١٢ */
            _context5.n = 2;
            return postWithRetry(ep.url, ep.headers, {
              model: ep.model,
              messages: [{
                role: 'system',
                content: String(systemText || '') + '\n' + ('١١. في كلِّ ردٍّ إعرابيٍّ: أعرِبْ كلماتِ جملةِ المتعلّمِ كما كتبَها هو حرفيًّا، بلا إعادةِ تركيبٍ ولا تقديمٍ ولا تأخيرٍ ولا جملةٍ بديلة. '
                  + 'وإن سألَ عن إعرابِ كلمةٍ بعينِها («ما إعرابُ الفاعلِ في جملةِ ذهبَ الطالبُ؟») فاللفظُ المسؤولُ عنه («الفاعل») اسمٌ للوظيفةِ لا كلمةٌ من الجملة؛ '
                  + 'وأعرِبْ جملتَه هو: «الطالبُ» فاعلٌ مرفوعٌ وعلامةُ رفعِه الضمّة. واذكُرْ كلَّ كلماتِ الجملةِ وأتمِمْها حتى آخرِها بلا قطع.')
              }, {
                role: 'user',
                content: userText
              }],
              temperature: 0.3
            }, timeoutMs || 15000, onWait);
          case 2:
            rawTxt = _context5.v;
            out = '';
            try {
              parsed = JSON.parse(rawTxt);
              out = parsed.choices && parsed.choices[0] && parsed.choices[0].message && parsed.choices[0].message.content || '';
            } catch (parseErr) {
              if (rawTxt && rawTxt.trim().length > 5 && !rawTxt.trim().startsWith('<')) out = rawTxt.trim();
            }
            /* ١٧٣: لا نصَّ بغيرِ العربيةِ يخرجُ من الخدمةِ السحابيةِ إلى الواجهة */
            if (out && !/[\u0600-\u06FF]/.test(out)) {
              throw new Error('non_arabic_reply');
            }
            if (out) {
              _context5.n = 3;
              break;
            }
            throw new Error('استجابة سحابية فارغة');
          case 3:
            return _context5.a(2, {
              text: out,
              label: ep.label
            });
        }
      }, _callee5);
    }));
    return _cloudComplete.apply(this, arguments);
  }
  /* ---------- ٨. التحديث الذكي المتجدد للمحتوى (يولّد نصوصًا وألعابًا حسب توجّهات المستخدم!) ---------- */
  var OFFLINE_ORIENTATION_PACKS = {
    quran_turath: {
      text: {
        title: 'مِنْ رَوَائِعِ الإِعْجَازِ البَيَانِيِّ (مخصَّصٌ لتوجّهك التراثي)',
        level: 'تحديثٌ مخصّص • تراثي',
        focus: 'الضاد، الظاء، القاف، تحقيق الإعراب',
        text: 'تَأَمَّلْ دِقَّةَ اللِّسَانِ العَرَبِيِّ المُبِينِ حِينَ يُفَرِّقُ بَيْنَ الخُشُوعِ وَالخُضُوعِ؛ فَالخُشُوعُ سُكُونُ الجَوَارِحِ عَنْ إِجْلَالٍ وَمَهَابَةٍ فِي القَلْبِ، وَالبَيَانُ الحَقُّ نُورٌ يَقْذِفُهُ اللَّهُ فِي صَدْرِ مَنْ أَخْلَصَ النِّيَّةَ وَأَقَامَ مِيزَانَ الحُرُوفِ.'
      },
      questions: [{
        kind: 'mcq',
        tier: 2,
        _sci: 'usul',
        science: 'تحديثٌ مخصّص • فقه اللغة القرآني',
        prompt: 'ما الفرقُ الدلاليُّ الدقيقُ في الاستعمالِ القرآنيّ بين «الرِّيح» (بالإفراد) و«الرِّيَاح» (بالجمع) في الأغلب الأعمّ؟',
        options: ['تَرِدُ «الرِّيَاحُ» بالجمعِ في سياقِ الرَّحمةِ والبُشرى والغيث، وتَرِدُ «الرِّيحُ» بالإفرادِ في سياقِ الشدَّةِ والعذاب!', 'لا فرقَ بينهما في السياق القرآني البتّة', 'الرِّيحُ للنسيمِ العليلِ والرياحُ للعواصفِ المهلكة', 'الرياحُ جمعُ قلّةٍ والريحُ جمعُ كثرة'],
        answer: 0,
        explain: 'لطيفةٌ بيانيةٌ قرآنيةٌ شهيرةٌ نبّه عليها الثعالبيّ والراغبُ الأصفهانيّ: لأنّ رياحَ الرحمةِ تأتي متناسمةً من جهاتٍ متعدّدةٍ متلائمة، أمّا ريحُ العذابِ فتأتي عاصفةً من وجهةٍ واحدة!'
      }],
      coachNote: 'تمّت إضافةُ نصٍّ تراثيٍّ مشكولٍ ومسألةٍ في الإعجازِ الدلاليّ القرآنيّ لتنميةِ مسارِك التراثيّ والقرآنيّ!'
    },
    adab_shir: {
      text: {
        title: 'سِحْرُ البَيَانِ فِي لَيْلِ الشُّعَرَاءِ (مخصَّصٌ لتوجّهك الأدبي)',
        level: 'تحديثٌ مخصّص • أدبي',
        focus: 'العين، الغين، الراء، الموسيقى الشعرية',
        text: 'إِذَا سَجَا اللَّيْلُ وَرَقَّ نَسِيمُ السَّحَرِ، أَرْهَفَ الشَّاعِرُ سَمْعَهُ لِهَمْسِ النُّجُومِ وَحَفِيفِ الأَغْصَانِ، فَصَاغَ مِنَ المَعَانِي الشَّارِدَةِ قَلَائِدَ مِنْ ذَهَبٍ تَبْقَى عَلَى جَبِينِ الدَّهْرِ خَالِدَةً لَا تَبْلَى.'
      },
      questions: [{
        kind: 'mcq',
        tier: 2,
        _sci: 'balagha',
        science: 'تحديثٌ مخصّص • أسرار البلاغة الشعرية',
        prompt: 'في قولِ امرئِ القيسِ يصفُ الليلَ:\nوَلَيْلٍ كَمَوْجِ البَحْرِ أَرْخَى سُدُولَهُ ۞ عَلَيَّ بِأَنْوَاعِ الهُمُومِ لِيَبْتَلِي\nبِمَ يُعْرَبُ الاسمُ المجرورُ «لَيْلٍ» بعدَ واوِ رُبَّ؟',
        options: ['مبتدأٌ مجرورٌ لفظًا بحرفِ الجرِّ الشبيهِ بالزائدِ (رُبَّ المحذوفة بعد الواو) مرفوعٌ محلًّا!', 'اسمٌ معطوفٌ على محذوفٍ منصوب', 'مفعولٌ معه مجرورٌ بالكسرة', 'مضافٌ إليه بعد الواو'],
        answer: 0,
        explain: 'شاهدٌ نحويٌّ وبلاغيٌّ عظيم! الواوُ هي «واوُ رُبَّ»، و«رُبَّ» حرفُ جرٍّ شبيهٌ بالزائدِ يجرُّ النكرةَ لفظًا ويبقى محلُّها الرفعَ على الابتداءِ (وخبرُه جملة «أرخى سدولَه»)!'
      }],
      coachNote: 'تمّت إضافةُ لوحةٍ نثريةٍ شاعريةٍ ومسألةٍ في إعرابِ الشواهدِ الشعريةِ وبلاغتِها خصيصًا لذائقتك الأدبية!'
    },
    media_lead: {
      text: {
        title: 'هَيْبَةُ المِنَصَّةِ وَفَصَاحَةُ القَائِدِ (مخصَّصٌ لتوجّهك الإعلامي)',
        level: 'تحديثٌ مخصّص • إعلامي ومهني',
        focus: 'الجهارة الصوتية، الوقف والابتداء، سلامة التراكيب',
        text: 'إِنَّ البَلَاغَةَ فِي مَحَافِلِ القِيَادَةِ وَالإِعْلَامِ لَيْسَتْ تَزْوِيقًا لَفْظِيًّا فَحَسْبُ، بَلْ هِيَ قُدْرَةٌ عَلَى إِيصَالِ الفِكْرَةِ الحَاسِمَةِ بِأَوْجَزِ عِبَارَةٍ وَأَنْصَعِ حُجَّةٍ وَأَثْبَتِ جَنَانٍ أَمَامَ الجَمَاهِيرِ.'
      },
      questions: [{
        kind: 'mcq',
        tier: 2,
        _sci: 'usul',
        science: 'تحديثٌ مخصّص • فصحى الإعلام والقيادة',
        prompt: 'شاعَ في نشراتِ الأخبارِ قولُهم: «التقى الرئيسُ بـنظيرِه» و«أجابَ عَلى السؤالِ»؛ فما التَّعبيرُ الأفصحُ الأعلى في الاستعمالِ العربيّ الأصيل؟',
        options: ['«الْتَقَى الرَّئِيسُ نَظِيرَهُ» (بنصب المفعول مباشرةً دون الباء)، و«أَجَابَ عَنِ السُّؤَالِ» (بعن لا على)!', 'إدخالُ حرفِ الجرّ «إلى» بعد التقى', 'جزمُ الفعلِ الماضي بعد التقى', 'تثنيةُ الفاعلِ وجوبًا في الفعلِ الماضي'],
        answer: 0,
        explain: 'تحقيقٌ أسلوبيٌّ رفيعٌ للإعلاميين والخطباء: الفعلُ «التقى» في الفصيح العالي يتعدّى بنفسه («التقيتُ زيدًا»، ومنه قوله تعالى: يَوْمَ الْتَقَى الْجَمْعَانِ)، ويُقال «أجابَ عن السؤالِ» أي كشفَ عنه!'
      }],
      coachNote: 'تمّ تزويدُ تطبيقك بنصٍّ خطابيٍّ إعلاميٍّ وتدريبٍ في تصحيحِ لغةِ الإعلامِ والمحافلِ الرسمية!'
    },
    science_thought: {
      text: {
        title: 'العَرَبِيَّةُ وَلُغَةُ الذَّكَاءِ الاصْطِنَاعِيِّ (مخصَّصٌ لتوجّهك العلمي)',
        level: 'تحديثٌ مخصّص • علمي وفكري',
        focus: 'الدقة المنطقية، المصطلحات العلمية، القاف والضاد',
        text: 'تَمْتَازُ اللُّغَةُ العَرَبِيَّةُ بِبِنْيَةٍ اشْتِقَاقِيَّةٍ رِيَاضِيَّةٍ مُدْهِشَةٍ؛ إِذْ تَتَوَلَّدُ مِنْ جِذْرٍ ثُلَاثِيٍّ وَاحِدٍ عَشَرَاتُ الصِّيَغِ القِيَاسِيَّةِ الدَّقِيقَةِ، مِمَّا يَجْعَلُهَا مِنْ أَغْنَى اللُّغَاتِ الإِنْسَانِيَّةِ قَابِلِيَّةً لِلْحَوْسَبَةِ وَالتَّمْثِيلِ الدَّلَالِيِّ.'
      },
      questions: [{
        kind: 'mcq',
        tier: 2,
        _sci: 'usul',
        science: 'تحديثٌ مخصّص • التعريب العلمي والمجامع',
        prompt: 'بأيِّ آليّةٍ من آليّاتِ «أصولِ اللغةِ العربية» صاغَ العلماءُ والمجامعُ كلماتٍ علميةً مثلَ «بَرْمَجَة» و«حَوْسَبَة» و«كَهْرُومِغْنَاطِيسِيّ»؟',
        options: ['بآليَّةِ «التَّعْرِيبِ القِيَاسِيِّ وَالاشتقاقِ الرُّباعيّ وَالنَّحْتِ العِلْمِيّ» الموافِق لأوزان العرب!', 'بإلغاءِ الميزانِ الصرفيّ كلّيًّا', 'باستعمالِ الألفاظِ الأعجميةِ دونَ إخضاعِها لقواعدِ العربية', 'بالقلبِ المكانيّ السماعيّ فقط'],
        answer: 0,
        explain: 'مرونةٌ عبقريةٌ في العربية! أُخضِعَتْ «بَرْنَامَج» لوزنِ الرباعيّ فاشتُقَّ منها «بَرْمَجَ يُبَرْمِجُ بَرْمَجَةً»، ومن «حاسوب» اشتُقَّت «حَوْسَبَة» على فَوْعَلَة، ونُحِتت «كهرومغناطيسي» للدلالة على التركيب العلمي المزدوج!'
      }],
      coachNote: 'تمّ تحديثُ مكتبتك بنصٍّ علميٍّ حاسوبيٍّ مشكولٍ ومسألةٍ في فقهِ المصطلحِ العلميِّ المعاصر!'
    },
    daily_fluency: {
      text: {
        title: 'فَصَاحَةُ الصَّبَاحِ وَأُنْسُ الحَدِيثِ (مخصَّصٌ لطلاقتك اليومية)',
        level: 'تحديثٌ مخصّص • طلاقة يومية',
        focus: 'سلاسة النبر، الربط الصوتي، الذال والثاء',
        text: 'مَا أَجْمَلَ أَنْ يَبْدَأَ المَرْءُ يَوْمَهُ بِنَفْسٍ مُطْمَئِنَّةٍ وَكَلِمَةٍ طَيِّبَةٍ رَشِيقَةٍ؛ فَالفُصْحَى لَيْسَتْ لُغَةَ الكُتُبِ القَدِيمَةِ فَقَطْ، بَلْ هِيَ لِسَانٌ حَيٌّ دَافِئٌ يَتَّسِعُ لِابْتِسَامَةِ الصَّدِيقِ وَحَدِيثِ القَهْوَةِ وَمَوَاقِفِ الحَيَاةِ.'
      },
      questions: [{
        kind: 'mcq',
        tier: 1,
        _sci: 'usul',
        science: 'تحديثٌ مخصّص • فصحى الحياة اليومية',
        prompt: 'إذا أردتَ أن تعتذرَ لصديقٍ بلباقةٍ وفصاحةٍ عذبةٍ عن تأخُّرِك قليلًا، فأيُّ العباراتِ التاليةِ هي الأفصحُ والأدقُّ؟',
        options: ['«مَعْذِرَةً عَلَى إِبْطَائِي يَا صَدِيقِي، فَقَدْ حَبَسَنِي طَارِئٌ فِي الطَّرِيقِ!»', '«آسف على التأخير أصل الطريق كان زحمة خالص»', '«أعتذرُ منكَ بالتأخُّرِ الغيرِ مقصود»', '«سوفَ لن أتأخَّرُ مرَّةً ثانيةً»'],
        answer: 0,
        explain: 'عبارةٌ رشيقةٌ فصيحةٌ خاليةٌ من العامية ومن الأخطاء الشائعة (مثل «الغير مقصود» أو «سوف لن» أو «أعتذر منك» بدَل «أعتذر إليك» أو «معذرةً»)!'
      }],
      coachNote: 'تمّ توليدُ نصٍّ حياتيٍّ سلسٍ وتحدٍّ في الفصحى اليومية الرشيقة لتطوير طلاقتك التلقائية!'
    }
  };
  function generatePersonalizedUpdate(_x15, _x16) {
    return _generatePersonalizedUpdate.apply(this, arguments);
  }
  function _generatePersonalizedUpdate() {
    _generatePersonalizedUpdate = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(weakLettersStr, onWait) {
      var dom, addedText, addedQuestions, coachNote, usedCloud, res, remoteJson, ep, prompt, raw, contentStr, outer, firstBrace, lastBrace, j, pack, isDupText, _t3, _t4;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.p = _context6.n) {
          case 0:
            dom = getDominantOrientation();
            addedText = null, addedQuestions = [], coachNote = '';
            usedCloud = false; // ١. إن وُجد رابط تحديث خارجي (Manifest URL) نجربه أوّلًا
            if (!(cloudCfg.manifestUrl && cloudCfg.manifestUrl.startsWith('https:'))) {
              _context6.n = 6;
              break;
            }
            _context6.p = 1;
            _context6.n = 2;
            return net('GET', cloudCfg.manifestUrl, {}, null);
          case 2:
            res = _context6.v;
            if (!res.ok) {
              _context6.n = 4;
              break;
            }
            _context6.n = 3;
            return res.json();
          case 3:
            remoteJson = _context6.v;
            if (remoteJson.readingText) addedText = remoteJson.readingText;
            if (Array.isArray(remoteJson.questions)) addedQuestions = remoteJson.questions;
            coachNote = remoteJson.note || 'تمّ جلبُ التحديثِ الخارجيِّ بنجاح!';
            usedCloud = true;
          case 4:
            _context6.n = 6;
            break;
          case 5:
            _context6.p = 5;
            _t3 = _context6.v;
          case 6:
            if (!(!addedText && cloudCfg.mode !== 'offline')) {
              _context6.n = 10;
              break;
            }
            ep = resolveProviderEndpoint();
            if (!ep) throw new Error('لا مفتاح — لا طلبَ شبكيًّا');   /* ١٫١٢ */
            prompt = ['أنتَ مصمِّمُ مناهجَ لغويةٍ خبيرٌ في تطبيق «فصيح».', "\u0648\u0644\u0650\u0651\u062F\u0652 \u062D\u0632\u0645\u0629\u064E \u062A\u062D\u062F\u064A\u062B\u064D \u062A\u0639\u0644\u064A\u0645\u064A\u0629\u064D \u0639\u0631\u0628\u064A\u0629\u064D \u062C\u062F\u064A\u062F\u0629\u064B \u0645\u062E\u0635\u064E\u0651\u0635\u0629\u064B \u0644\u0645\u062A\u0639\u0644\u0650\u0651\u0645\u064D \u062A\u0648\u062C\u064F\u0651\u0647\u064F\u0647 \u0627\u0644\u0641\u0643\u0631\u064A\u064F\u0651 \u0647\u0648: \xAB".concat(dom.title, "\xBB (").concat(dom.desc, ")."), persona.customGoal ? "\u0647\u062F\u0641\u064F\u0647 \u0627\u0644\u0634\u062E\u0635\u064A: \xAB".concat(persona.customGoal, "\xBB.") : '', weakLettersStr ? "\u0627\u0644\u062D\u0631\u0648\u0641\u064F \u0627\u0644\u062A\u064A \u064A\u062D\u062A\u0627\u062C\u064F \u0644\u062A\u0643\u062B\u064A\u0641\u0650 \u0627\u0644\u062A\u062F\u0631\u064A\u0628\u0650 \u0639\u0644\u0649 \u0646\u0637\u0642\u0647\u0627 \u0641\u064A \u0646\u0635\u0651 \u0627\u0644\u0642\u0631\u0627\u0621\u0629: (".concat(weakLettersStr, ").") : '', 'أعِدِ النتيجةَ بصيغة JSON نقيّةٍ فقط (دون أي نصّ خارج JSON) وفق الهيكل الآتي تمامًا:', '{', '  "readingText": {', '    "title": "عنوان النصّ المشكول",', '    "focus": "الحروف والمهارة المستهدفة",', '    "text": "فقرة عربية فصيحة بليغة مشكولة بالكامل بالحركات من 35 إلى 50 كلمة تدور حول توجّه المتعلم وتكثّف الحروف المستهدفة"', '  },', '  "question": {', '    "science": "النحو أو الصرف أو البلاغة أو أصول اللغة",', '    "prompt": "سؤال علمي دقيق عميق مستوحًى من نفس المجال",', '    "options": ["الخيار الصحيح الأول دائمًا هنا", "خيار خاطئ مقنع 1", "خيار خاطئ مقنع 2", "خيار خاطئ مقنع 3"],', '    "explain": "تعليل علمي وافٍ يشرح القاعدة والشاهد"', '  },', '  "coachNote": "رسالة تحفيزية قصيرة تخبر المتعلّم كيف ينمّي هذا التحديث توجّهه"', '}'].filter(Boolean).join('\n');
            _context6.p = 7;
            _context6.n = 8;
            return postWithRetry(ep.url, ep.headers, {
              model: ep.model,
              messages: [{
                role: 'system',
                content: 'You output strictly valid UTF-8 JSON only without markdown fences.'
              }, {
                role: 'user',
                content: prompt
              }],
              temperature: 0.75
            }, 30000, onWait);
          case 8:
            raw = _context6.v;
            contentStr = raw;
            try {
              outer = JSON.parse(raw);
              if (outer.choices && outer.choices[0] && outer.choices[0].message) {
                contentStr = outer.choices[0].message.content;
              }
            } catch (e) {}

            // استخلاص كائن JSON بأمان
            firstBrace = contentStr.indexOf('{');
            lastBrace = contentStr.lastIndexOf('}');
            if (firstBrace !== -1 && lastBrace > firstBrace) {
              j = JSON.parse(contentStr.slice(firstBrace, lastBrace + 1));
              if (j.readingText && j.readingText.text && j.readingText.text.length > 25) {
                addedText = {
                  id: Date.now(),
                  title: '✨ ' + (j.readingText.title || 'نصٌّ سحابيٌّ مخصَّص'),
                  level: 'تحديثٌ سحابيّ • ' + dom.short,
                  focus: j.readingText.focus || dom.short,
                  text: j.readingText.text
                };
                usedCloud = true;
              }
              if (j.question && j.question.prompt && Array.isArray(j.question.options) && j.question.options.length >= 3) {
                addedQuestions.push({
                  kind: 'mcq',
                  tier: 2,
                  _sci: function (sc) {
                    sc = normSimple(sc || '');
                    if (sc.includes('نحو') || sc.includes('اعراب')) return 'nahw';
                    if (sc.includes('صرف') || sc.includes('اشتقاق')) return 'sarf';
                    if (sc.includes('بلاغ') || sc.includes('عروض') || sc.includes('بيان')) return 'balagha';
                    return 'usul';
                  }(j.question.science),
                  science: '☁️ تحديثٌ سحابيّ • ' + (j.question.science || dom.short),
                  prompt: j.question.prompt,
                  options: j.question.options.slice(0, 4),
                  answer: 0,
                  explain: j.question.explain || 'مسألةٌ مولَّدةٌ خصيصًا لتنميةِ توجّهك اللغويّ والفكريّ.'
                });
              }
              if (j.coachNote) coachNote = j.coachNote;
            }
            _context6.n = 10;
            break;
          case 9:
            _context6.p = 9;
            _t4 = _context6.v;
          case 10:
            // ٣. احتياطي فوري مضمون ١٠٠٪ إن انقطع الاتصال
            if (!addedText) {
              pack = OFFLINE_ORIENTATION_PACKS[dom.id] || OFFLINE_ORIENTATION_PACKS.quran_turath;
              addedText = Object.assign({
                id: Date.now()
              }, pack.text);
              addedQuestions = pack.questions.map(function (q) {
                return Object.assign({}, q);
              });
              coachNote = pack.coachNote;
            }

            // حفظ النصوص والتحديات المولَّدة ليستخدمها المتعلّم دائمًا
            isDupText = dynContent.texts.some(function (t) {
              return t.text === addedText.text;
            });
            if (!isDupText) {
              dynContent.texts.unshift(addedText);
              dynContent.texts = dynContent.texts.slice(0, 15);
            }
            addedQuestions.forEach(function (q) {
              if (!dynContent.questions.some(function (old) {
                return old.prompt === q.prompt;
              })) {
                dynContent.questions.unshift(q);
              }
            });
            dynContent.questions = dynContent.questions.slice(0, 25);
            if (coachNote) {
              dynContent.coachNotes.unshift({
                date: new Date().toLocaleDateString('ar-EG'),
                note: coachNote,
                cloud: usedCloud
              });
              dynContent.coachNotes = dynContent.coachNotes.slice(0, 8);
            }
            saveDynContent();
            persona.updatesCount = (persona.updatesCount || 0) + 1;
            persona.lastUpdatedAt = new Date().toLocaleTimeString('ar-EG', {
              hour: '2-digit',
              minute: '2-digit'
            });
            savePersona();
            if (window.FaseehGames && window.FaseehGames.Audio) {
              window.FaseehGames.Audio.play('sync');
            }
            return _context6.a(2, {
              usedCloud: usedCloud,
              orientation: dom,
              addedText: addedText,
              addedQuestionsCount: addedQuestions.length,
              coachNote: coachNote
            });
        }
      }, _callee6, null, [[7, 9], [1, 5]]);
    }));
    return _generatePersonalizedUpdate.apply(this, arguments);
  }
  window.FaseehPersonaCloud = {
    ORIENTATIONS: ORIENTATIONS,
    getPersona: function getPersona() {
      return persona;
    },
    setPreferredOrientation: function setPreferredOrientation(id) {
      persona.preferredId = id;
      if (id && persona.scores[id] !== undefined) persona.scores[id] = Math.min(100, persona.scores[id] + 15);
      savePersona();
    },
    setUserProfile: function setUserProfile(name, goal) {
      persona.userName = (name || '').trim();
      persona.customGoal = (goal || '').trim();
      savePersona();
    },
    observeUserUtterance: observeUserUtterance,
    recordActivity: recordActivity,
    getDominantOrientation: getDominantOrientation,
    getRankedOrientations: getRankedOrientations,
    getCloudConfig: function getCloudConfig() {
      return cloudCfg;
    },
    updateCloudConfig: function updateCloudConfig(patch) {
      Object.assign(cloudCfg, patch || {});
      saveCloudCfg();
    },
    chatOnlineWithTutor: chatOnlineWithTutor,
    cloudComplete: cloudComplete,
    generatePersonalizedUpdate: generatePersonalizedUpdate,
    getCustomTexts: function getCustomTexts() {
      return dynContent.texts || [];
    },
    getCustomQuestions: function getCustomQuestions() {
      return dynContent.questions || [];
    },
    getCoachNotes: function getCoachNotes() {
      return dynContent.coachNotes || [];
    }
  };
})();
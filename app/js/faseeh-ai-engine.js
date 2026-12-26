/* =====================================================================
   ٢٥٠ (٢٥ ديسمبر ٢٠٢٦): هذا المحرّكُ **موقوفٌ عن مساراتِ المستخدم** بقرارِ المالك.
   السببُ المُعلَن: جودةٌ غيرُ كافية. الكودُ باقٍ كاملًا في المصدرِ ولم يُحذَف،
   ولا يُنادَى من «فصِّحْ وارتقِ» ولا «إعرابُ الجملة» ولا «الميزانُ والجذر».
   التحويلُ والصرفُ والنحوُ صاروا سحابيًّا فقط (FaseehCloudLab).
   إعادةُ وصلِه = حذفُ هذا التعليقِ وإرجاعُ النداءِ في مسارٍ واحدٍ فقط.
   ===================================================================== */
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/* ============================================================
   محرك «فصيح» للذكاء الاصطناعي اللغوي المدمج (Faseeh On-Device AI v3.0)
   يعمل محليًّا بالكامل داخل التطبيق دون حاجة للاتصال:
   1. الشبكة العصبية اللغوية (Neural Register & Intent MLP)
   2. المحلل الصرفي ومستخرج الجذور والأوزان والإعلال (SarfEngine)
   3. المحرك النحوي والمعرب الآلي وكاشف اللحن (NahwEngine)
   4. محوّل اللهجات التركيبي والصرفي (DialectTransformer)
   5. محرك المحاذاة الصوتية ومخارج الحروف (PhoneticsEngine)
   6. المعلم الذكي المحاور ذو الذاكرة التكيفية (HiwarTutor)
   ============================================================ */

(function () {
  'use strict';

  var CORPUS = window.FASEEH_CORPUS || {};
  /* النموذجُ العصبيُّ يُحمَّلُ بعدَ أولِ رسمٍ (5.16): نقرأُه وقتَ الاستخدامِ لا وقتَ التحميل،
     فإن لم يصلْ بعدُ سلكنا المسارَ البديلَ كما كان يفعلُ لو غابَ النموذجُ أصلًا */
  function neural() {
    return typeof window !== 'undefined' && window.FASEEH_NEURAL || null;
  }
  /* ١٫٢٠: هل الطلبُ معرفيٌّ؟ سؤالٌ بأداةِ استفهام، أو أمرٌ معرفيٌّ (اكتب/اذكر/عرّف…)، أو علامةُ استفهام */
  /* ١٫٢٠: لا تبديلةَ تُعرَضُ إلا إن حفظت الصنفَ والشخصَ وما حولَها.
     - واوُ العطفِ لا تُبتلَع.
     - فعلٌ لا يُبدَّلُ باسم.
     - صيغةُ متكلّمٍ («أريد») لا تُنسَبُ إلى غائبٍ («هو»). */
  /* ١٫٢٠: تصريفُ التبديلةِ بحسبِ فاعلِ الجملة — «عايز» مع غائبٍ «يريد»، ومع متكلّمٍ «أريد».
     عشرُ مداخلَ في المعجمِ تحتاج هذا التصريف، لا مئة. وما لا يُصرَّفُ يُرفَضُ كما كان. */
  var PERSON_FORMS = {
    'اريد': { ana: 'أُرِيدُ', nahnu: 'نُرِيدُ', anta: 'تُرِيدُ', antum: 'تُرِيدُونَ', huwa: 'يُرِيدُ', hiya: 'تُرِيدُ', hum: 'يُرِيدُونَ' },
    'نريد': { ana: 'أُرِيدُ', nahnu: 'نُرِيدُ', anta: 'تُرِيدُ', antum: 'تُرِيدُونَ', huwa: 'يُرِيدُ', hiya: 'تُرِيدُ', hum: 'يُرِيدُونَ' },
    'نحتاج': { ana: 'أَحْتَاجُ', nahnu: 'نَحْتَاجُ', anta: 'تَحْتَاجُ', antum: 'تَحْتَاجُونَ', huwa: 'يَحْتَاجُ', hiya: 'تَحْتَاجُ', hum: 'يَحْتَاجُونَ' },
    'احتاج': { ana: 'أَحْتَاجُ', nahnu: 'نَحْتَاجُ', anta: 'تَحْتَاجُ', antum: 'تَحْتَاجُونَ', huwa: 'يَحْتَاجُ', hiya: 'تَحْتَاجُ', hum: 'يَحْتَاجُونَ' },
    'ابتغي': { ana: 'أَبْتَغِي', nahnu: 'نَبْتَغِي', anta: 'تَبْتَغِي', antum: 'تَبْتَغُونَ', huwa: 'يَبْتَغِي', hiya: 'تَبْتَغِي', hum: 'يَبْتَغُونَ' },
    'اردت': { ana: 'أَرَدْتُ', nahnu: 'أَرَدْنَا', anta: 'أَرَدْتَ', antum: 'أَرَدْتُمْ', huwa: 'أَرَادَ', hiya: 'أَرَادَتْ', hum: 'أَرَادُوا' },
    'اذهب': { ana: 'أَذْهَبُ', nahnu: 'نَذْهَبُ', anta: 'تَذْهَبُ', antum: 'تَذْهَبُونَ', huwa: 'يَذْهَبُ', hiya: 'تَذْهَبُ', hum: 'يَذْهَبُونَ' }
  };
  function subjectOf(sentNorm) {
    if (/(^|\s)(هو)(\s|$)/.test(sentNorm)) return 'huwa';
    if (/(^|\s)(هي)(\s|$)/.test(sentNorm)) return 'hiya';
    if (/(^|\s)(هم|هما|هن)(\s|$)/.test(sentNorm)) return 'hum';
    if (/(^|\s)(انت)(\s|$)/.test(sentNorm)) return 'anta';
    if (/(^|\s)(انتم|انتن)(\s|$)/.test(sentNorm)) return 'antum';
    if (/(^|\s)(احنا|نحن)(\s|$)/.test(sentNorm)) return 'nahnu';
    if (/(^|\s)(انا)(\s|$)/.test(sentNorm)) return 'ana';
    return null;
  }
  function safeCorrections(sentence, corrections) {
    var sent = normAr(sentence);
    var third = /(^|\s)(هو|هي|هما|هم|هن)(\s|$)/.test(sent);
    var first = /(^|\s)(انا|احنا)(\s|$)/.test(sent);
    return (corrections || []).filter(function (c) {
      var said = normAr(c.said), f = normAr(c.fusha);
      if (!said || !f) return false;
      if (/^و/.test(said) && !/^و/.test(f)) return false;
      if (/^و/.test(said) && /^و/.test(f)) { c.said = String(c.said).replace(/^و/, ''); c.fusha = String(c.fusha).replace(/^وَ?/, ''); }
      var saidVerb = /^(ا|ي|ت|ن)/.test(said) && said.length >= 3;
      var fushaVerb = /^(ا|ي|ت|ن)/.test(f);
      if (saidVerb && !fushaVerb) return false;
      /* تصريفٌ بحسبِ الفاعلِ إن أمكن */
      var subj = subjectOf(sent);
      var fw = String(c.fusha).trim().split(/\s+/);
      var base = normAr(fw[0]);
      if (subj && PERSON_FORMS[base]) {
        var form = PERSON_FORMS[base][subj];
        if (form) {
          c.fusha = [form].concat(fw.slice(1)).join(' ');
          /* ١٫٢٠: التعليلُ يُولَّدُ من التبديلةِ نفسِها لا من قالبٍ منسوخ */
          c.why = '«' + c.said + '» عاميّةٌ، والفصيحُ في هذا السياقِ «' + form + '».';
          return true;
        }
      }
      /* آخرُ فعلٍ في التبديلةِ يُصرَّفُ بحسبِ الفاعل: «أنْ أذهب» مع «أنت» ⟶ «أنْ تذهب» */
      if (subj) {
        var last = fw[fw.length - 1];
        var lbase = normAr(last);
        if (PERSON_FORMS[lbase]) {
          var lform = PERSON_FORMS[lbase][subj];
          if (lform) {
            lform = lform.replace(/[\u064F\u0650\u064E]$/, '');
            fw[fw.length - 1] = lform;
            c.fusha = fw.join(' ');
            c.why = '«' + c.said + '» عاميّةٌ، والفصيحُ في هذا السياقِ «' + c.fusha + '».';
            return true;
          }
        }
      }
      if (third && !first && /^ا/.test(f)) return false;
      if (third && !first && /^ن/.test(f)) return false;
      return true;
    })
    /* ٢٤٤ (M196): تصحيحٌ ناتجُه هو مدخلُه («أَنَا ← أنا») ليس تصحيحًا — يُسقَط */
    .filter(function (c) { return normAr(c.said) !== normAr(c.fusha); });
  }
  /* تطبيقُ التبديلاتِ على نصِّ الطالب: كلُّ كلمةٍ تُبدَّلُ بمقابلِها، وإن بقيت كلمةٌ عاميّةٌ بلا مقابل فلا سطر */
  function buildRecast(text, corrections) {
    var toks = String(text || '').split(/\s+/).filter(Boolean);
    if (!toks.length || !corrections || !corrections.length) return null;
    /* ١٫٢٠: ثلاثةُ شروطٍ مجتمعة، وإلّا فلا سطرَ ختاميّ:
       (١) تبديلةٌ واحدةٌ لا أكثر — فجملةٌ فيها تبديلتانِ تحتاج صوغًا لا استبدالًا؛
       (٢) لا استفهامَ ولا نفيًا مركّبًا؛
       (٣) لا فعلًا ناقصًا («ما زال») ولا فعلَ إرادةٍ يتبعه فعل. */
    /* يُعدُّ تبديلًا كلُّ ما ليس أداةَ نفي: «مش ⟵ لا» نفيٌ لا استبدالُ كلمةٍ بكلمة */
    var _subs = corrections.filter(function (c) {
      return ['لا', 'ليس', 'لستُ', 'لستَ', 'لستِ', 'ليست', 'لسنا', 'ليسوا', 'ليسا', 'لن', 'لم'].indexOf(String(c.fusha).trim()) < 0;
    }).length;
    if (_subs > 2) return null;
    /* ١٫٢٣: مدخلٌ مقابلُه اسمٌ ناقصٌ يحتاج متعلَّقًا («خاصّة» · «خاصّ بـ» · «لي») فلا يُبنى له سطرٌ ختاميّ؛
       يُعرَضُ التصحيحُ تعليلًا فقط. */
    var _LEX0 = (window.FASEEH_CORPUS && window.FASEEH_CORPUS.DIALECT_LEXICON) || {};
    for (var _n0 = 0; _n0 < corrections.length; _n0++) {
      var _e0 = _LEX0[normAr(corrections[_n0].said)];
      if (_e0 && _e0.note_only) return null;
    }
    var nt0 = normAr(text);
    if (/(^|\s)(فين|وين|اين|أين|كيف|متى|امتى|ليه|لماذا|ايش|شو|ماذا|هل|كم|قديش|منين|ازاي)(\s|$)/.test(nt0)) return null;
    if (/(^|\s)\S{2,}ش(\s|$)/.test(String(text))) return null;
    if (/(^|\s)(لسه|لسة|مازال|ما زال)(\s|$)/.test(nt0)) return null;
    var VOL = /(^|\s)(عايز|عاوز|بدي|ابي|ابغى|داير|اريد|أريد|محتاج)(\s|$)/;
    if (VOL.test(nt0)) {
      var _vt = nt0.split(/\s+/).filter(Boolean);
      for (var _k = 0; _k < _vt.length - 1; _k++) {
        if (!/^(عايز|عاوز|بدي|ابي|ابغى|داير|اريد|محتاج)$/.test(_vt[_k])) continue;
        if (!/^(اروح|اذهب|يروح|يجي|اجي|ياكل|اكل|اشرب|اكتب|اقرا)$/.test(_vt[_k + 1])) continue;
        /* فعلُ إرادةٍ يتبعه فعلٌ مبنيٌّ: لا سطر. ويُستثنى ما صار «أنْ + فعل» فهو صوابٌ («لا أُرِيدُ أنْ أذهب»). */
        var _rep2 = '';
        for (var _c2 = 0; _c2 < corrections.length; _c2++) if (normAr(corrections[_c2].said) === _vt[_k + 1]) _rep2 = normAr(corrections[_c2].fusha);
        if (!/^ان\s/.test(_rep2)) return null;
      }
    }
    var map = {};
    corrections.forEach(function (c) {
      map[normAr(c.said)] = c.fusha;
      String(c.fusha).split(/\s+/).forEach(function (w) { if (w) map[normAr(w)] = c.fusha; });
    });
    var out = [], changed = 0, unknown = 0;
    var FN = ['من', 'في', 'علي', 'الي', 'إلى', 'عن', 'مع', 'هذا', 'هذه', 'ذلك', 'التي', 'الذي', 'ان', 'أن', 'أنْ', 'لا', 'ما', 'لم', 'لن', 'هو', 'هي', 'هم', 'هما', 'هؤلاء', 'انا', 'أنا', 'نحن', 'انت', 'أنت', 'انتم', 'انتن', 'و', 'ثم', 'قد', 'كل', 'بعد', 'قبل', 'عند', 'بين', 'الى'];
    for (var i = 0; i < toks.length; i++) {
      var n = normAr(toks[i]);
      var f = map[n];
      if (!f) {
        var m = n.match(/^و(.+)$/);
        if (m && map[m[1]]) f = 'وَ' + map[m[1]];
      }
      if (f) { out.push(f); changed++; }
      else {
        out.push(toks[i]);
        var known = /^ال/.test(toks[i]) || FN.indexOf(n) >= 0 || toks[i] === 'إلى';
        if (!known) unknown++;
      }
    }
    if (changed === 0 || unknown > 0) return null;
    var PL = ['البيت', 'المكان', 'السوق', 'الجامعة', 'المدرسة', 'المستشفى', 'المكتب', 'النادي', 'المسجد', 'العمل', 'المصنع', 'المزرعة', 'الشغل'];
    var MOT = /^(ذاهب|ذاهبون|ذاهبين|قادم|قادمون|قادمين|يذهب|أذهب|نذهب|تذهب|اذهب|ذهب|ذهبت|ذهبوا|ذهبن|ذهبا|راح|راحت)$/;
    for (var j = 0; j < out.length - 1; j++) {
      var w = String(out[j]).replace(/[\u064B-\u0652]/g, '');
      if (MOT.test(w) && PL.indexOf(out[j + 1]) >= 0) { out.splice(j + 1, 0, 'إلى'); j++; }
    }
    var res = out.join(' ');
    /* ١٫٢٧: السطرُ الختاميُّ يمرُّ بالمسارِ الواحدِ نفسِه — فلا «أنا حسنًا السوق» في المحادثةِ واللوحةُ تقولُ «سَائِرٌ» */
    var _polRes = polishSentence(res);
    if (!_polRes) return null;
    res = _polRes;
    if (/(^|\s)\S{2,}ش(\s|$)/.test(res)) return null;
    /* ١٫٢١: «لا» لا تدخل على اسمٍ مفردٍ («أنا لا ذَاهِبٌ»)، فحيثُ وقعت لا سطرَ ختاميّ */
    if (/(^|\s)لا\s+\S*\u064C(\s|$)/.test(res)) return null;
    /* ١٫٥٢: لا سطرَ فيه لفظٌ مكرَّرٌ من الإضافة («الاولاد أولادُ المدرسة») — جملةٌ مكسورة */
    var _rt = normAr(res).split(' ').filter(Boolean).map(function (w) { return w.replace(/^ال/, ''); });
    for (var _ri = 0; _ri < _rt.length; _ri++) {
      for (var _rj = _ri + 1; _rj < _rt.length; _rj++) {
        if (_rt[_ri] && _rt[_ri] === _rt[_rj]) return null;
      }
    }
    /* ١٫٤٧: لا يُعرَضُ على الطالبِ في حقلِ التصحيحِ لفظٌ عامّيٌّ أصلًا —
       إن لم يوجدْ مقابلٌ فصيحٌ آمنٌ فالصوابُ الصمتُ لا العرض. */
    var _LEXD = (window.FASEEH_CORPUS && window.FASEEH_CORPUS.DIALECT_LEXICON) || {};
    var _resToks = normAr(res).split(' ').filter(Boolean);
    for (var _dt = 0; _dt < _resToks.length; _dt++) {
      var _db = _resToks[_dt];
      var _de = _LEXD[_db] || _LEXD[_db.replace(/^ال/, '')];
      if (_de && !_de.note_only) return null;
    }
    if (/(^|\s)(لسه|لسة|كده|كدا|بتاع|بتاعة|اوي|خالص|دلوقتي|هسه|دابا|شو|شنو|واش|بزاف|مزيان|ديال|رايح|رايحين|عايز|عاوز|احنا|آكل)(\s|$)/.test(res)) return null;
    return res;
  }

  /* ١٫٢٠: هل النصُّ هُراءٌ لا جملة؟ (حرفٌ مكرَّرٌ · أرقامٌ · ترقيمٌ · قصيرٌ جدًّا) */
  function isGibberish(text) {
    var t = String(text || '').trim();
    if (!t) return true;
    var toks = normAr(t).split(/\s+/).filter(Boolean);
    if (!toks.length) return true;
    var letters = normAr(t).replace(/\s/g, '').length;
    if (letters < 3) return true;
    var bad = 0;
    for (var i = 0; i < toks.length; i++) {
      if (/^(.)\1+$/.test(toks[i]) || !/[\u0621-\u064A]/.test(toks[i])) bad++;
    }
    return bad === toks.length;
  }
  /* ١٫٢١: BANK_TOKENS — مجموعةُ ألفاظِ البنكِ نفسِه، تُبنى مرّةً واحدةً عند أوّلِ استعمال.
     البنكُ هو المرجعُ الذي نملكه: لفظٌ ليس فيه ليس فصيحًا مُثبَتًا، فلا يُثنى عليه. */
  var _bankTokens = null;
  /* ١٫٤٨: شاهدُ الحضورِ — ألفاظُ البنكِ المحمَّلِ أيًّا كان حجمُه. «لم يُفحَصْ» ليس «شُهِدَ»:
     الحضورُ يُثبِتُ اللفظَ، والغيابُ لا يُثبِتُ خطأً إلّا ببنكٍ كامل. */
  var _bankTokensAny = null;
  function bankTokensAny() {
    if (_bankTokensAny) return _bankTokensAny;
    var src = window.FaseehImportedBank || (window.FASEEH_CORPUS && window.FASEEH_CORPUS.BANK) || null;
    if (!src) return null;
    var set = new Set();
    var add = function (txt) { var n = normAr(txt); if (!n) return; n.split(' ').forEach(function (w) { if (w) set.add(w); }); };
    Object.keys(src).forEach(function (k) {
      var a = src[k];
      if (!Array.isArray(a)) return;
      for (var i = 0; i < a.length; i++) {
        var r = a[i]; if (!r) continue;
        add(r.prompt); add(r.ct); add(r.explain); add(r.hint); add(r.hint2);
        if (Array.isArray(r.options)) r.options.forEach(add);
      }
    });
    if (!set.size) return null;
    _bankTokensAny = set;
    return set;
  }
  function bankTokens() {
    if (_bankTokens) return _bankTokens;
    var src = window.FaseehImportedBank || (window.FASEEH_CORPUS && window.FASEEH_CORPUS.BANK) || null;
    if (!src) return null;
    var set = new Set();
    var add = function (txt) {
      var n = normAr(txt);
      if (!n) return;
      var ws = n.split(' ');
      for (var i = 0; i < ws.length; i++) if (ws[i]) set.add(ws[i]);
    };
    var addRow = function (r) {
      if (!r) return;
      add(r.prompt); add(r.ct); add(r.explain); add(r.hint); add(r.hint2);
      if (Array.isArray(r.options)) for (var i = 0; i < r.options.length; i++) add(r.options[i]);
    };
    Object.keys(src).forEach(function (k) {
      var a = src[k];
      if (Array.isArray(a)) { for (var i = 0; i < a.length; i++) addRow(a[i]); }
    });
    if (set.size < 10000) return null;   /* بنكٌ صغيرٌ (مدمجٌ أو جزئيّ) لا يصلحُ شاهدًا */
    _bankTokens = set;
    return set;
  }
  /* ١٫٢٠: «جملتُك فصيحة» لا تُقالُ إلا إذا كان كلُّ لفظٍ معروفًا فصيحًا.
     أيُّ لفظٍ فيه سمةُ عاميّةٍ (بـ التقدُّمِ · نفيُ «…ش» · لفظٌ في المعجم) يُخرِجُ الجملةَ من الثناء. */
  function unknownWord(text) {
    var rawToks = String(text || '').trim().split(/\s+/);
    var toks = rawToks.map(function (w) { return normAr(w); });
    var LEX = (window.FASEEH_CORPUS && window.FASEEH_CORPUS.DIALECT_LEXICON) || {};
    var BANK = bankTokens();
    /* ١٫٥٨: «ماشٍ» اسمُ فاعلٍ فصيحٌ («ماشٍ إلى العمل») — وليس «ماشي» العاميّة */
    var _fushaOk = { 'ماش': 1, 'ماشيا': 1, 'ماشيه': 0 };
    /* ١٫٢١: فعلُ ذهابٍ يليه اسمٌ معرَّفٌ بلا «إلى» تركيبٌ عامّيّ («راحت المدرسة» · «راحوا السوق») */
    for (var m0 = 0; m0 < toks.length - 1; m0++) {
      if (/^(راح|راحت|راحوا|رايح|رايحه|رايحين|ماشي|ماشيه|ماشيين|ذهب|ذهبت|ذهبوا)$/.test(toks[m0]) &&
          /^ال/.test(toks[m0 + 1]) && toks[m0 + 1] !== 'الي') return rawToks[m0];
    }
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i];
      if (!t) continue;
      if (_fushaOk[t] === 1) continue;
      /* ١٫٥٩: لفظٌ في المعجمِ لكنّه مُعلَّمٌ «لا بأس به» (note_only) ليس عامّيًّا يُتَّهم */
      var _le = LEX[t] || LEX[t.replace(/^ال/, '')];
      if (_le && _le.note_only) continue;
      /* ١٫٢١: شهادةُ البنك: اللفظُ لا يُعَدُّ فصيحًا حتى يظهر في نصوصِ البنك */
      /* ١٫٢٢: البنكُ شهادةٌ للثناءِ لا دليلٌ على العاميّة — فاللفظُ الذي لا يشهدُ له البنكُ
         لا يُتَّهمُ ولا يُنطَقُ به حكم؛ يترك الحكمَ للمعجمِ ولقاعدةِ «بـ» ولنفيِ «…ش». */
      if (BANK) { /* اطّلاعٌ فقط: يُستعملُ في مواضعَ أخرى، ولا يُنطِقُ اتهامًا هنا */ }
      /* بـ التقدُّمِ المصريّ: بـ + حرفِ مضارعةٍ + حرفينِ صحيحينِ على الأقلّ — لا «بيضاءُ» ولا «بناتُنا» ولا «بارد» */
      var _part0 = /^[\u0621-\u064A]{1,2}\u0627[\u0621-\u064A]{1,3}$/.test(t);
      if (!_part0 && /^ب[\u064A\u062A\u0646\u0627][^\u0627\u0648\u064A][^\u0627\u0648\u064A\u0627][\u0621-\u064A]{0,3}$/.test(t)) return rawToks[i];
      if (/\S{2,}ش$/.test(t)) return rawToks[i];                    /* نفيٌ مصريّ */
      if (LEX[t] || LEX[t.replace(/^و/, '')]) return rawToks[i];     /* لفظٌ في معجمِ العاميّة */
    }
    return null;
  }
  function isSmallTalk(text) {
    var t = normAr(text);
    if (!t) return false;
    var st = ['كيف حالك', 'كيف حالكم', 'كيف الحال', 'كيفك', 'اخبارك', 'ما اخبارك', 'السلام عليكم',
      'صباح الخير', 'مساء الخير', 'شكرا', 'من انت', 'ما اسمك', 'اهلا', 'مرحبا', 'تحيه طيبه'];
    for (var i = 0; i < st.length; i++) if (t.indexOf(st[i]) === 0) return true;
    return false;
  }
  /* ١٫٢٠: ردودُ المجاملةِ تُطابَقُ بالكلمةِ لا بالنموذجِ الغائب — فلا يُصنَّفُ كلامُ الطالبِ زورًا */
  function smallTalkReply(text) {
    var t = normAr(text);
    if (t.indexOf('السلام عليكم') === 0 || t.indexOf('سلام عليكم') === 0) return 'وعليكم السلامُ ورحمةُ اللهِ وبركاته.';
    if (t.indexOf('صباح') === 0) return 'صباحُ الخيرِ والنورِ.';
    if (t.indexOf('مساء') === 0) return 'مساءُ الخيرِ.';
    if (t.indexOf('شكرا') === 0) return 'على الرُّحبِ والسَّعة.';
    if (t.indexOf('من انت') === 0 || t.indexOf('ما اسمك') === 0) return 'أنا المعلّمُ فصيح؛ أُعينُك على الفصحى: نحوًا وصرفًا وفروقًا ومخارجَ حروف.';
    if (t.indexOf('كيف حالك') === 0 || t.indexOf('كيف الحال') === 0 || t.indexOf('كيفك') === 0 || t.indexOf('اخبارك') === 0 || t.indexOf('ما اخبارك') === 0) return 'بخيرٍ والحمدُ لله. كيف حالُك أنت؟';
    return 'أهلًا بك. كيف أُعينُك؟';
  }
  function isKnowledgeAsk(text) {
    var t = normAr(text);
    if (!t) return false;
    if (isSmallTalk(text)) return false;
    if (/[\u061F?]/.test(String(text))) return true;
    var q = ['كم', 'من', 'ما', 'ماذا', 'لماذا', 'لم', 'كيف', 'متى', 'اين', 'هل', 'اي', 'انى', 'علام', 'عمن', 'فيم'];
    var first = t.split(' ')[0];
    /* ١٫٢٧: «ما» نافيةٌ لا استفهاميةٌ إن تلاها فعلٌ ناقص: «ما زال الجو حرًّا» */
    if (first === 'ما') {
      var second = (t.split(' ')[1] || '');
      if (/^(زال|زالت|زالوا|فتئ|فتئت|برح|برحت|انفك|انفكت|دام|دامت)$/.test(second)) return false;
    }
    if (q.indexOf(first) >= 0) return true;
    var imp = ['اكتب', 'اذكر', 'اعرب', 'اعربلي', 'عرف', 'هات', 'مثل', 'اضرب', 'اذكرلي', 'بين', 'اشرح', 'عدد', 'عد'];
    if (imp.indexOf(first) >= 0) return true;
    return false;
  }
  var _curTokens = [];
  function _nextWordAfter(rawW) {
    for (var q = 0; q < _curTokens.length - 1; q++) {
      if (normAr(_curTokens[q]) === normAr(rawW)) return String(_curTokens[q + 1] || '').replace(/[\u064B-\u0652]/g, '');
    }
    return '';
  }
  function normAr(t) {
    return String(t || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[^\u0621-\u064A\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  /* ١٫٢٥: فاحصُ التركيبِ للسطرِ المُعادِ بناؤه — لا تُعرَضُ جملةٌ على أنها فصيحةٌ إلّا بعدَه.
     يعيدُ النصَّ مصحَّحًا، أو null إن بقي فيه ما لا يُصلَح (فلا جملةَ بل كلمةٌ بكلمة). */
  /* ١٫٤٥: صيغُ الحركةِ كلُّها — «راحوا السوق» تركيبٌ ناقصُ حرفِ جرٍّ، فلا تُشهَدُ سلامتُه */
  var _MOTION = ['ذاهب', 'ذاهبٌ', 'ذاهبون', 'ذاهبين', 'ذاهبة', 'ماشي', 'ماشية', 'ماشيين',
                 'ذهب', 'ذهبت', 'ذهبوا', 'ذهبن', 'ذهبا', 'سار', 'سارت', 'مضى', 'مضت',
                 'راح', 'راحت', 'راحوا', 'رحت', 'روح', 'رايح', 'رايحة', 'رايحين',
                 'قاصد', 'قاصدة', 'متوجه', 'متوجهة', 'سائر', 'سائرة'];
  /* ١٫٣٠: «نازل/طالع» في الفصحى هبوطٌ وصعودٌ لا ذهابٌ إلى مكان — فلا تُضافُ لها «إلى» */
  var _MOTION_AMBIG = ['نازل', 'نازلة', 'طالع', 'طالعة', 'صاعد', 'صاعدة', 'هابط', 'هابطة'];
  var _STATE = ['ساكن', 'ساكنة', 'مقيم', 'مقيمة', 'قاطن', 'قاطنة'];
  var _HAMZA = { 'انا': 'أنا', 'انت': 'أنت', 'انتي': 'أنتِ', 'انتم': 'أنتم', 'الى': 'إلى', 'الي': 'إلى', 'اكتب': 'اكتبْ' };
  /* ١٫٣٩: ثلاثةٌ لا رابعَ لها. التطبيقُ لا يستطيعُ أن يعرفَ هل «كاتبت» فعلٌ أم اسمُ فاعلٍ خطأ،
     فليقُلْ لا يعرف ولا يقُلْ خطأ. والثلاثةُ الباقيةُ عاميّةٌ صريحةٌ لا تُلتبِس. ولا تُوسَّعُ بعدَ اليوم. */
  var _BAD_T = ['ذاهبت', 'رايحت', 'ماكلت'].map(function (w) { return normAr(w); });
  var _MOTION_N = _MOTION.map(function (w) { return normAr(w); });
  /* ٦٫٠٣٫٤١: صيغُ الحركةِ المشكولةِ عندَ إدخالِ «إلى» قبلَ مكانٍ معرَّف */
  var _MOTION_VOCAL = { 'ذاهب': 'ذَاهِبٌ', 'ذاهبون': 'ذَاهِبُونَ', 'ذاهبين': 'ذَاهِبِينَ', 'ذاهبه': 'ذَاهِبَةٌ',
                        'رايح': 'ذَاهِبٌ', 'رايحه': 'ذَاهِبَةٌ', 'رايحين': 'ذَاهِبُونَ',
                        'قاصد': 'قَاصِدٌ', 'قاصده': 'قَاصِدَةٌ', 'متوجه': 'مُتَّجِهٌ', 'متوجهه': 'مُتَّجِهَةٌ',
                        'سائر': 'سَائِرٌ', 'سائره': 'سَائِرَةٌ' };
  var _MOTION_AMBIG_N = _MOTION_AMBIG.map(function (w) { return normAr(w); });
  var _STATE_N = _STATE.map(function (w) { return normAr(w); });
  /* ١٫٢٧: المسارُ الواحدُ لكلِّ نصٍّ يُقدَّمُ فصيحًا. الوسمُ يُصدَرُ من هنا لا من الواجهة. */
  function applyPolishSubs(corr) {
    (corr || []).forEach(function (c) {
      for (var i = 0; i < _polishSubs.length; i++) {
        if (normAr(_polishSubs[i].from) === normAr(c.fusha)) {
          c.fusha = _polishSubs[i].to;
          if (_polishSubs[i].why) c.why = _polishSubs[i].why;
          break;
        }
      }
    });
    return corr;
  }
  /* ١٫٢٩: فحصُ نصٍّ جاءَ من خارجِ المحرِّك (مزوِّدٌ سحابيٌّ) — لا استبدالَ بل حكمٌ: هل يصلحُ أن يُوسَمَ فصيحًا؟ */
  /* ١٫٣٧: الهمزةُ فرقٌ لا يُطوى: «انا» و«انتم» ليستا «أنا» و«أنتم»، فالمقارنةُ تحفظُ الهمزة */
  function normStrict(t) {
    return String(t || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/\u0649/g, '\u064A').replace(/\s+/g, ' ').trim();
  }
  /* ١١١: «لا عارف» و«ليس عارف» — نفيٌ بـ«لا/ليس» وخبرُه اسمُ فاعلٍ عامّيٌّ بلا تنوين.
     تركيبٌ مكسورٌ يُرَدّ، ولا يُوسَمُ «عامّيّةً» ولا يُقدَّمُ له بديلٌ من عندِنا. */
  var _NEG_WORDS = { 'لا': 1, 'ليس': 1, 'ليست': 1, 'لست': 1, 'لسنا': 1, 'ليسوا': 1, 'لستم': 1, 'لستن': 1, 'لستما': 1 };
  var _COLLOQ_PART = { 'عارف': 1, 'فاهم': 1, 'قادر': 1, 'داري': 1, 'شايف': 1, 'رايح': 1, 'عاملة': 1, 'عامل': 1, 'طايق': 1, 'محتاج': 1, 'لايق': 1 };
  function badParticipleNegation(text) {
    var raw = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (raw.length < 2 || raw.length > 3) return false;
    if (!_NEG_WORDS[normAr(raw[0])]) return false;
    if (/[\u064B\u064C]/.test(raw[1])) return false; /* منوَّن: «لستُ عارفًا» سليم */
    var w = normAr(raw[1]).replace(/[^\u0621-\u064A]/g, '');
    return !!_COLLOQ_PART[w];
  }
  function checkFusha(text) {
    var raw = String(text || '').trim();
    if (!raw) return { ok: false, reason: 'empty' };
    /* ١١١: حكمانِ لا يُخلَطان — «النصُّ عامّيّ» و«المحرِّكُ لم يُنتِجْ بديلًا».
       كان رجوعُ polishSentence فارغًا يُقرأُ «عامّيّ»، فيُمرَّرُ «لا عارف» ويُرفَضُ «لا أعرفُ ماذا أفعَلُ». */
    if (badParticipleNegation(raw)) return { ok: false, reason: 'unverified' };
    var p = polishSentence(raw);
    if (!p) {
      var _ev = false;
      try { _ev = !!unknownWord(raw); } catch (e) { _ev = false; }
      return { ok: false, reason: _ev ? 'dialect' : 'unverified' };
    }
    if (normStrict(p) !== normStrict(raw)) return { ok: false, reason: 'needs-fix', text: p, witnessed: _witnessRan, allWitnessed: _allWitnessed };
    /* ١٫٤٨: الشهادةُ بالإثباتِ لا بنفيِ النفي: كلُّ لفظٍ مشهودٌ إن كان في القائمةِ المشهودةِ
       أو في بنكٍ محمَّل (حضورًا). و«unknownWord لم تجدْ» تعني «لم أفحصْ» لا «شَهِدْت». */
    var _uw0 = null;
    try { _uw0 = unknownWord(raw); } catch (e) { _uw0 = null; }
    var _aw0 = false;
    try { _aw0 = allWordsWitnessed(p) && !_uw0; } catch (e) { _aw0 = false; }
    return { ok: true, witnessed: _witnessRan, allWitnessed: _aw0, unknownWord: _uw0 };
  }
  /* ١٫٣٧: الملاحظةُ فرقٌ محسوبٌ بين نصِّ الطالبِ وناتجِ المحرِّك — كلمةً بكلمة، لا جدولًا ولا مدخلَ معجم.
     فإن لم يتغيّرْ شيءٌ فلا ملاحظةَ أصلًا. */
  function diffNotes(src, out) {
    var sa = String(src || '').split(/\s+/).filter(Boolean);
    var sb = String(out || '').split(/\s+/).filter(Boolean);
    var a = sa.map(function (w) { return normAr(w); });
    var b = sb.map(function (w) { return normAr(w); });
    if (!a.length || !b.length) return [];
    var n = a.length, m = b.length, i, j;
    var dp = [];
    for (i = 0; i <= n; i++) { dp.push(new Array(m + 1).fill(0)); }
    for (i = n - 1; i >= 0; i--) {
      for (j = m - 1; j >= 0; j--) {
        dp[i][j] = (a[i] === b[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    var notes = [], pendA = [], pendB = [];
    function flush() {
      var k = Math.min(pendA.length, pendB.length);
      for (var q = 0; q < k; q++) notes.push({ said: pendA[q], fusha: pendB[q] });
      pendA = []; pendB = [];
    }
    i = 0; j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { flush(); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { pendA.push(sa[i]); i++; }
      else { pendB.push(sb[j]); j++; }
    }
    while (i < n) { pendA.push(sa[i]); i++; }
    while (j < m) { pendB.push(sb[j]); j++; }
    flush();
    return notes;
  }
  /* ١٫٤٥: حكمٌ واحدٌ تُصدِرُه الواجهتانِ كلتاهما — لا شريطٌ يقرأُ حكمًا والمحادثةُ حكمًا أشدَّ منه.
     الترتيب: تصحيحٌ صريحٌ ⟶ عاميّةٌ ⟶ لفظٌ لم أتبيَّنْه ⟶ ثناء. */
  /* ١٫٤٩: ألفاظُ التطبيقِ نفسِه شاهدُ حضور — نصوصُه وقصصُه وألعابُه وبنكُه.
     فما كتبَه التطبيقُ بفصاحةٍ يُعرَفُ، وما لم يُعرَفْ يُقالُ فيه «لم أتبيَّنْ». */
  var _corpusToks = null;
  function corpusTokens() {
    if (_corpusToks) return _corpusToks;
    var set = new Set();
    var addText = function (txt) {
      if (typeof txt !== 'string' || txt.length < 2) return;
      var n = normAr(txt);
      if (!n) return;
      var ws = n.split(' ');
      for (var i = 0; i < ws.length; i++) if (ws[i] && ws[i].length > 1) set.add(ws[i]);
    };
    var seen = 0;
    var walk = function (o, depth) {
      if (!o || depth > 6 || seen > 400000) return;
      if (typeof o === 'string') { addText(o); seen++; return; }
      if (typeof o !== 'object') return;
      var keys = Object.keys(o);
      for (var i = 0; i < keys.length && i < 4000; i++) walk(o[keys[i]], depth + 1);
    };
    try { walk(window.FASEEH_CORPUS, 0); } catch (e) {}
    try { walk(window.FASEEH_GAMES_DATA, 0); } catch (e) {}
    try { walk(window.FASEEH_PEARLS, 0); } catch (e) {}
    _corpusToks = set;
    return set;
  }
  /* ١٫٤٨: كلُّ لفظٍ مشهود؟ — إثباتٌ لا نفيُ نفي */
  function allWordsWitnessed(text) {
    if (!_witnessLexDone) { try { _witnessLexicon(); } catch (e) {} _witnessLexDone = true; }
    var toks = normAr(String(text || '')).split(' ').filter(Boolean);
    if (!toks.length) return false;
    var bankAny = null;
    try { bankAny = bankTokensAny(); } catch (e) { bankAny = null; }
    var corp = null;
    try { corp = corpusTokens(); } catch (e) { corp = null; }
    for (var i = 0; i < toks.length; i++) {
      var b = toks[i].replace(/[^\u0621-\u064A]/g, '');
      if (!b) continue;
      var bNoAl = b.replace(/^ال/, '');
      var seen = (_WITNESS_N.indexOf(b) >= 0) || (_WITNESS_N.indexOf(bNoAl) >= 0) ||
                 (BANK0 && (BANK0.has(b) || BANK0.has(bNoAl))) ||
                 (bankAny && (bankAny.has(b) || bankAny.has(bNoAl))) ||
                 (corp && (corp.has(b) || corp.has(bNoAl)));
      if (!seen) return false;
    }
    return true;
  }
  /* ١٢١: فحصُ مطابقةِ الإشارةِ والمبتدأِ والخبرِ والضميرِ قبلَ أيِّ شهادةٍ بالسلامة.
     يعودُ بوصفِ الخللِ إن وُجد، وبالسلسلةِ الفارغةِ إن لم يجد. */
  var _FEM_NOUN = /^(البنت|المرأة|المراة|الأم|الأخت|الطالبة|المعلمة|الصديقة|الفتاة|الست)$/;
  var _PLUR_PRON = /^(هم|هن|أنتم|أنتن|نحن|إحنا|إنتو|انتوا|هما)$/;
  var _DEM_M = /^(هذا|ذلك)$/, _DEM_F = /^(هذه|تلك)$/;
  function agreementIssue(text) {
    var toks = normAr(text).split(' ').filter(Boolean);
    if (toks.length < 2) return '';
    var i, w, nx;
    for (i = 0; i < toks.length - 1; i++) {
      w = toks[i]; nx = toks[i + 1];
      if (_DEM_M.test(w) && /ة$/.test(nx)) return 'إشارةُ المذكّرِ إلى مؤنّث';
      if (_DEM_F.test(w) && !/ة$/.test(nx) && !_FEM_NOUN.test(nx) && !/^(هؤلاء|الذين|اللاتي)$/.test(nx) && !/ون$/.test(nx)) return 'إشارةُ المؤنّثِ إلى مذكّر';
      if ((_FEM_NOUN.test(w) || /ة$/.test(w)) && !/^(هو|هي|هم|هن)$/.test(nx) &&
          !/^(ي|ت|ن|أ)[\u0621-\u064A]{2,}$/.test(nx) && !/ة$/.test(nx) && !/^(في|من|على|إلى|عن|مع|إذ|قد|لقد|ما|لا|لم|لن|أن|إن|كان|كانت|ليس|ليست)$/.test(nx) &&
          /^[\u0621-\u064A]{2,}$/.test(nx) && !/(ون|ين|ات|وا)$/.test(nx) && !/^(جميل|ذكي|كبير|صغير|طيب|سعيد|مجتهد)$/.test(nx)) return '';
      if ((_FEM_NOUN.test(w) || /ة$/.test(w)) && /^(جميل|ذكي|كبير|صغير|طيب|سعيد|مجتهد|نشيط|ماهر)$/.test(nx)) return 'مبتدأٌ مؤنّثٌ وخبرٌ مذكّر';
      if (_PLUR_PRON.test(w) && /^(ذهب|جاء|قال|كان|عمل|كتب|قرأ|درس|لعب|رجع|سافر|وصل|أكل|شرب|سمع|فهم|عرف)$/.test(nx)) return 'ضميرُ جمعٍ وفعلٌ مفرد';
    }
    return '';
  }
  function judgeSentence(text) {
    var raw = String(text || '').trim();
    if (!raw) return { verdict: 'empty' };
    /* ١٨٧: «لهجة» لا تُقالُ إلّا بدليلٍ من المعجم، والترقيمُ لا يُسقِطُ الحكم */
    try {
      var _DDB = window.FASEEH_DIALECT_DB;
      var _toks = normAr(raw).split(' ').filter(Boolean);
      var _dial = false;
      if (_DDB && typeof _DDB.suggest === 'function') {
        for (var _ti = 0; _ti < _toks.length; _ti++) {
          var _tk = _toks[_ti];
          /* ٢١١: «أنْ» الناصبة + مضارعٌ منصوب = فصحى، والهمزةُ في الأول دليلُ فصحى */
          var _rawToks = raw.split(/\s+/).filter(Boolean);
          var _rawPrev = (_rawToks[_ti - 1] || '').replace(/[\u064B-\u0652]/g, '');
          var _rawCur = (_rawToks[_ti] || '').replace(/[\u064B-\u0652]/g, '');
          if (_ti > 0 && /^(أن|لن|لم|كي|حتى|إن)$/.test(_rawPrev)) continue;
          if (/^[أآإ]/.test(_rawCur)) continue;
          if (_DDB.suggest(_tk)) { _dial = true; break; }
        }
      }
      if (!_dial) {
        var _unk = null;
        try { _unk = unknownWord(raw); } catch (_e) { _unk = null; }
        if (!_unk) return { verdict: 'praise' };
        /* ٢١١: بلا دليلٍ من معجمِ العاميّةِ لا تُقالُ «لهجة» */
        return { verdict: 'unknown', word: _unk };
      }
    } catch (_e2) {}
    var v = checkFusha(raw);
    if (!v.ok) {
      if (v.reason === 'needs-fix' && v.text) return { verdict: 'fix', text: v.text };
      return { verdict: 'dialect' };
    }
    var uw = null;
    try { uw = unknownWord(raw); } catch (e) { uw = null; }
    if (uw) return { verdict: 'unknown', word: uw };
    /* ١٫٥٥: لفظٌ يتكرَّرُ بنفسِه («الاولاد أولادُ المدرسة») تركيبٌ مكسورٌ — لا شهادةَ عليه */
    var _jt = normAr(raw).split(' ').filter(Boolean).map(function (w) { return w.replace(/^ال/, ''); });
    for (var _ji = 0; _ji < _jt.length; _ji++) {
      for (var _jj = _ji + 1; _jj < _jt.length; _jj++) {
        if (_jt[_ji] && _jt[_ji] === _jt[_jj]) return { verdict: 'unknown', word: null };
      }
    }
    if (!v.allWitnessed) return { verdict: 'unknown', word: null };
    /* ١٢١: لا شهادةَ بالسلامةِ قبلَ فحصِ التركيب */
    var _ag = agreementIssue(raw);
    if (_ag) return { verdict: 'unchecked', why: _ag };
    return { verdict: 'praise' };
  }
  /* ١١١: العبارةُ الأطولُ أوّلًا — مدخلُ المعجمِ («مش عارف» ⟶ «لا أعلم») يسبقُ قاعدةَ الكلمةِ
     التي كانت تُنتِجُ «لا عارف». تُطبَّقُ على النصِّ قبلَ التحويلِ كلمةً كلمة. */
  function applyPhrasesFirst(text) {
    var DB = window.FASEEH_DIALECT_DB;
    /* ١٨٢: الترقيمُ لا يمنعُ مطابقةَ العبارة («يعني إيه؟») */
    var out = String(text || '').replace(/[؟?!.:،؛"«»]/g, ' ').replace(/\s+/g, ' ').trim();
    var hits = [];
    if (!DB || !DB.entries) return { text: out, hits: hits };
    var ph = DB.entries.filter(function (e) { return e && e.conf === 'high' && e.w && e.w.indexOf(' ') > 0 && e.f; })
      .sort(function (a, b) { return String(b.w).length - String(a.w).length; });
    for (var i = 0; i < ph.length; i++) {
      var w = normAr(ph[i].w).trim();
      if (!w) continue;
      var esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      var re = new RegExp('(^|\\s)' + esc + '(?=\\s|$)');
      if (re.test(normAr(out))) {
        var re2 = new RegExp('(^|\\s)' + esc + '(?=\\s|$)', 'g');
        out = out.replace(re2, '$1' + ph[i].f);
        hits.push({ said: ph[i].w, fusha: ph[i].f, why: ph[i].why || 'عبارةٌ عامّيّةٌ تُقابِلُها فصيحة.' });
      }
    }
    return { text: out, hits: hits };
  }
  /* ١١١: «لا أعلم/لا أعرف + فعل + ماذا» ⟶ جملةٌ تامّةٌ: «لا أعلمُ ماذا أعمَلُ» */
  function repairKnowWhat(line) {
    var m = String(line || '').trim().match(/^(لا\s+(?:أعلم|أعرف|اعلم|اعرف))\s+([\u0621-\u064A]{3,})\s+(?:مَا|ماذا)$/);
    if (!m) return null;
    var head = m[1].replace(/^(لا)\s+(أ|ا)/, '$1 $2');
    var headFixed = head.replace(/(أعلم|أعرف|اعلم|اعرف)$/, function (w) { return w.replace(/^ا/, 'أ') + 'ُ'; });
    var v = m[2].replace(/^ا/, 'أ');
    if (!/[َُِْ]$/.test(v)) v = v + 'ُ';
    return headFixed + ' ماذا ' + v;
  }
  function recastSentence(text, style) {
    var raw = String(text || '').trim();
    if (!raw) return { ok: false, text: null };
    var _pf = applyPhrasesFirst(raw);
    var tr = DialectTransformer.transformText(_pf.text);
    if (_pf.hits.length) tr.corrections = (_pf.hits || []).concat(tr.corrections || []);
    /* ١١١: جملةُ «لا أعلمُ ماذا أعمَلُ» تُصلَحُ قبلَ بناءِ السطر، فإن قَبِلها الفاحصُ فهي الجواب */
    var _rp = tr.modern ? repairKnowWhat(tr.modern) : null;
    if (_rp) tr.modern = _rp;
    if (_rp && style !== 'literary') {
      var _okRp = false;
      try { _okRp = !!(checkFusha(_rp) || {}).ok; } catch (e) { _okRp = false; }
      if (_okRp) return { ok: true, text: _rp, corrections: (tr.corrections || []).slice(), witnessed: _witnessRan, allWitnessed: false };
    }
    /* ١٨٣: جملةٌ مكسورةٌ لا تخرج — «أريد تعلم» ليست فصحى */
    var _broken = /(أ|ن|ت|ي)ر[يِ]دُ?\s+(تعل|تعرف|تذهب|تفعل|تقرأ|تكتب|تشرب)/.test(String(tr.modern || ''));
    if (_broken) tr.modern = null;
    if (style === 'literary' && tr.literary) { var _rp2 = repairKnowWhat(tr.literary); if (_rp2) tr.literary = _rp2; }
    if (style === 'literary') {
      /* ١٫٢٨: الشريحةُ الأدبيةُ تمرُّ بالمسارِ نفسِه */
      var lit = tr.literary ? polishSentence(tr.literary) : null;
      if (!lit) return { ok: false, text: null };
      return { ok: true, text: lit };
    }
    /* ١٫٢٧: نفسُ بوّاباتِ السطرِ الختاميِّ (buildRecast) — فالشاشتانِ لا تختلفانِ أبدًا */
    var safe = safeCorrections(raw, tr.corrections || []);
    var line = buildRecast(raw, safe);
    if (!line) return { ok: false, text: null, corrections: applyPolishSubs(safe), witnessed: _witnessRan };
    var _aw1 = false;
    try { _aw1 = allWordsWitnessed(line) && !unknownWord(line); } catch (e) { _aw1 = false; }
    return { ok: true, text: line, corrections: applyPolishSubs(safe), witnessed: _witnessRan, allWitnessed: _aw1 };
  }
  var _polishSubs = [];
  /* ١٫٤٠: هل اشتغلَ شاهدُ البنكِ فعلًا؟ فإن لم يشتغلْ فلا تُوسَمْ جملةٌ «بالفصحى» */
  var _witnessRan = false;
  var _allWitnessed = false;
  /* ١٫٤٣: قائمةٌ صغيرةٌ مشهودةٌ صريحة — ألفاظٌ وظيفيّةٌ وأساسيّةٌ يعرِفُها التطبيقُ بيقين.
     البنكُ الصغيرُ يشهدُ بالحضورِ لا بالغياب، فلا يُبنى عليه ثناء؛ ومن خرجَ عن هذه القائمةِ والبنكِ الكاملِ
     يُقالُ فيه «لم أتبيَّنْ» لا «فصيحة». */
  var _WITNESS_BASIC = ['من', 'في', 'على', 'الى', 'عن', 'مع', 'هذا', 'هذه', 'ذلك', 'تلك', 'التي', 'الذي',
    'ان', 'لا', 'ما', 'لم', 'لن', 'هو', 'هي', 'هم', 'هما', 'انا', 'نحن', 'انت', 'انتم', 'و', 'ثم', 'قد', 'كل',
    'بعد', 'قبل', 'عند', 'بين', 'كان', 'كانت', 'يكون', 'ليس', 'قال', 'قالت', 'جاء', 'جاءت', 'ذهب', 'ذهبت',
    'كتاب', 'الكتاب', 'علم', 'العلم', 'نور', 'مفيد', 'جيد', 'شيء', 'قريب', 'قريبة', 'مدرسة', 'المدرسة',
    'بيت', 'البيت', 'سوق', 'السوق', 'فتاة', 'الفتاة', 'معلمة', 'المعلمة', 'ساكن', 'ساكنة', 'قاهرة', 'القاهرة',
    'صديق', 'صديقي', 'خصم', 'خصمي', 'كرة', 'الكرة', 'خير', 'الخير', 'اكل', 'الاكل', 'طعام', 'عمل', 'رجل',
    'امراة', 'طفل', 'يوم', 'ليل', 'صباح', 'مساء', 'ماء', 'خبز', 'لحم', 'سعيد', 'حزين', 'كبير', 'صغير',
    'جميل', 'سريع', 'بطيء', 'سهل', 'صعب', 'صحيح', 'درس', 'الدرس', 'قراءة', 'يعمل', 'تعمل', 'يعيش', 'تعيش',
    'عاتب', 'عاتبت', 'قاضي', 'قاضيت', 'ماشي', 'ماشيت', 'كاتب', 'كاتبت', 'ساعي', 'ساعيت', 'رامي', 'راميت',
    'بات', 'باتت', 'ضرب', 'ولد', 'الولد', 'كلب', 'الكلب',
    /* ١٫٤٦: ألفاظٌ يُخرِجُها المحرِّكُ نفسُه — لا يجوزُ أن يُخرِجَ جملةً ثم لا يشهدَ لها */
    'ذاهب', 'ذاهبة', 'ذاهبون', 'ذاهبين', 'سائر', 'سائرة', 'هكذا', 'رجل', 'الرجل', 'قلت',
    /* ١٫٥١: ألفاظٌ يوميّةٌ شائعةٌ يعرِفُها التطبيقُ بيقين — تُوسَّعُ بالحاجةِ لا بالتخمين */
    'جو', 'جميل', 'اليوم', 'طالب', 'مجتهد', 'بعيد', 'بعيدة', 'قهوة', 'ساخن', 'ساخنة', 'يلعب',
    'حديقة', 'سماء', 'صافي', 'صافية', 'طعام', 'لذيذ', 'واسع', 'واسعة', 'جديد', 'جديدة', 'وقت',
    'ثمين', 'صبر', 'مفتاح', 'فرج', 'ماء', 'بارد', 'باردة', 'شمس', 'مشرق', 'مشرقة', 'طريق', 'طويل',
    'امتحان', 'سهل', 'امل', 'كبير', 'كبيرة', 'صديق', 'اصدقاء', 'وفي', 'اوفياء', 'كلام', 'حسن', 'ذكي',
    'ذكية', 'جدا', 'كثير', 'قليل', 'هنا', 'هناك', 'امس', 'غدا', 'الان', 'ساعة', 'سنة', 'شهر',
    'اسبوع', 'مدينة', 'قرية', 'شارع', 'سيارة', 'طائرة', 'مطار', 'مال', 'فقير', 'غني', 'قوي', 'ضعيف',
    'قديم', 'نظيف', 'سريع', 'بطيء', 'سهلة', 'صحيحة', 'خطا', 'سؤال', 'جواب', 'درس', 'معلم', 'تلميذ',
    'اب', 'ام', 'اخ', 'اخت', 'ابن', 'ابنة', 'اسرة', 'بيت', 'غرفة', 'باب', 'نافذة', 'كرسي', 'طاولة',
    'قلم', 'ورقة', 'كتاب', 'حبر', 'لوح', 'حاسوب', 'هاتف', 'رسالة', 'كلمة', 'جملة', 'لغة', 'عربية',
    'فصحى', 'نحو', 'صرف', 'بلاغة', 'ادب', 'شعر', 'نثر', 'قصة', 'عبرة', 'حكمة', 'علم', 'عمل',
    'جميلة', 'مقيم', 'الرياض', 'قادم', 'قادمة', 'سفر', 'السفر', 'سائرون', 'مسجد', 'المسجد',
    /* ١٫٥٨: ألفاظٌ يوميّةٌ من قائمةِ المراجعينَ — بالقياسِ لا بالتخمين */
    'ماش', 'ابي', 'رحيم', 'رحيمة', 'تفاحة', 'اكلت', 'قرات', 'تكتب', 'نتعلم', 'عربية',
    'كريم', 'كريمة', 'شجاع', 'صادق', 'امين', 'طيب', 'حنون', 'مهذب', 'خلوق', 'نشيط', 'هادئ',
    'امي', 'اخي', 'اختي', 'ابني', 'ابنتي', 'زوجي', 'زوجتي', 'جدي', 'جدتي', 'عمي', 'خالي', 'خالتي', 'عمتي',
    'صبور', 'حكيم', 'عالم', 'فاضل', 'بار', 'مخلص', 'ودود', 'لطيف', 'رقيق', 'عطوف',
    'يقرا', 'يقرا', 'ياكل', 'يشرب', 'يذهب', 'يجلس', 'يقف', 'يفتح', 'يغلق', 'يفهم', 'يحفظ',
    'يدرس', 'يتعلم', 'يسمع', 'يرى', 'يحب', 'يكره', 'يريد', 'يستطيع', 'ينظر', 'يمشي', 'يجري',
    'يرجع', 'يخرج', 'يدخل', 'ينام', 'يستيقظ', 'ياخذ', 'يعطي', 'يشتري', 'يبيع', 'نكتب', 'نقرا',
    'نذهب', 'نعمل', 'تذهب', 'تقرا', 'تكتب', 'يقراون', 'مسلم', 'مسلمة', 'مهندس', 'طبيب',
    'يقول', 'تقول', 'قالوا', 'نور', 'النور', 'قلم', 'القلم', 'باب', 'الباب', 'ولد', 'بنت',
    'امراة', 'الامراة', 'طالب', 'الطالب', 'معلم', 'المعلم', 'شمس', 'الشمس', 'قمر', 'القمر'];
  /* ١١١: ألفاظٌ يُخرِجُها إصلاحُ «لا أعلمُ ماذا أعمَلُ» — لا يجوزُ أن يولِّدَها المحرِّكُ ثمّ لا يشهدَ لها */
  ['أعمل', 'أعلم', 'أعرف', 'أقول', 'أفعل', 'أفهم', 'أدري', 'ماذا'].forEach(function (w) { _WITNESS_BASIC.push(w); });
  /* ٢١٢: ألفاظٌ يولِّدُها المحرِّكُ بنفسِه فلا يجوزُ أن يولِّدَها ثمّ لا يشهدَ لها («حلو» فصيحةٌ) */
  ['حلو', 'حلوة', 'قادمًا', 'قادمةً', 'قادمون', 'قادمين', 'لستُ', 'لستَ', 'لستِ', 'لستم',
   'تعالَ', 'تعالوا', 'تعالي', 'اجلس', 'اجلسوا', 'اجلسي',
   'كتابان', 'قلمان', 'ولدان', 'بابان', 'بيتان', 'يومان', 'ساعتان', 'أسبوعان', 'شهران', 'صديقان', 'كرسيان', 'كوبان',
   'أناس', 'كثيرون', 'قرأته', 'قرأتها', 'لكنني', 'لكنه', 'لكنها', 'لكنهم', 'لكنك', 'لكننا',
   'هناك', 'مشكلة', 'شيئًا', 'مال', 'معي', 'آخر', 'الحقيبة', 'ذهبن', 'يعمل', 'اجلسوا',
   'أغلق', 'أُغلِقَ', 'فُتِحَ', 'كُسِرَ', 'بِيعَ', 'كُتِبَ', 'غُسِلَ', 'نُظِّفَ', 'عُمِلَ', 'تُرِكَ',
   'جئت', 'جئتُ', 'جئتَ', 'جئتم', 'جاءت', 'تجدني', 'سأنتظرك', 'أنتظرك', 'فرغت', 'فرغ', 'فرغنا', 'فرغوا',
   'لأساعدك', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة', 'التاسعة', 'العاشرة',
   'الأولى', 'الثانية', 'مبكرًا', 'الساعةَ',
   'ساعتين', 'كتابه', 'بيتهم', 'شغلنا', 'عملنا', 'يجئ', 'تجئ', 'شرحوا', 'شرح', 'ثلاثة', 'ثلاث',
   'المعلمون', 'المهندسون', 'ماهرون', 'جديد', 'صعب', 'كبير', 'وقت', 'هناك', 'لماذا', 'بقى', 'يبقَ'].forEach(function (w) { _WITNESS_BASIC.push(w); });
  var _WITNESS_N = _WITNESS_BASIC.map(function (w) { return normAr(w); });
  /* ١٫٥٤: ومقابلاتُ المعجمِ الفصيحةُ شاهدُ حضورٍ أيضًا — فهى ألفاظُ التطبيقِ نفسِه،
     ولا يجوزُ أن يولِّدَ سطرًا ثم ترفُضَه بوّابتُه. */
  function _witnessLexicon() {
    var L = (window.FASEEH_CORPUS && window.FASEEH_CORPUS.DIALECT_LEXICON) || {};
    Object.keys(L).forEach(function (k) {
      var e = L[k];
      if (!e) return;
      ['fusha', 'high'].forEach(function (f) {
        if (!e[f]) return;
        var n = normAr(e[f]);
        n.split(' ').forEach(function (w) { if (w) _WITNESS_N.push(w); });
      });
    });
  }
  var _witnessLexDone = false;
  function polishSentence(text) {
    _polishSubs = [];
    var raw = String(text || '').trim();
    if (!raw) return null;
    var toks = raw.split(/\s+/);
    var out = [];
    /* ١٫٢٦: «ماشي» للحركةِ لا للموافقة — يُبتُّ قبلَ إدراجِ حرفِ الجرّ */
    /* ١٫٣٠: «حَسَنًا» لا تُقالُ إلّا جوابًا: «ماشي» وحدَها أو بعدَ «خلاص»؛ وإلّا فلا جملة */
    var _mashiIsAnswer = (toks.length === 1) || (toks.length === 2 && normAr(toks[0]).replace(/[^\u0621-\u064A]/g, '') === 'خلاص');
    if (!_mashiIsAnswer) {
      for (var qm = 0; qm < toks.length; qm++) {
        var wm = normAr(toks[qm]).replace(/[^\u0621-\u064A]/g, '');
        var nm = (qm + 1 < toks.length) ? normAr(toks[qm + 1]).replace(/[^\u0621-\u064A]/g, '') : '';
        if (wm === 'حسنا' || wm === 'موافق') {
          var isPrep2 = (nm === 'في' || nm === 'الي' || nm === 'علي' || nm === 'من');
          var _answerPos = (toks.length === 1) || (qm === toks.length - 1 && normAr(toks.join(' ')).indexOf('انتهي') >= 0);
          if (!_answerPos && !/^ال/.test(nm) && !isPrep2) return null;
        }
      }
    }
    for (var q0 = 0; q0 < toks.length; q0++) {
      var w0 = normAr(toks[q0]).replace(/[^\u0621-\u064A]/g, '');
      var nx0 = (q0 + 1 < toks.length) ? normAr(toks[q0 + 1]).replace(/[^\u0621-\u064A]/g, '') : '';
      if ((w0 === 'حسنا' || w0 === 'موافق') && (/^ال/.test(nx0) || nx0 === 'في' || nx0 === 'الي' || nx0 === 'علي' || nx0 === 'من')) {
        _polishSubs.push({ from: toks[q0], to: 'سَائِرٌ', why: '«ماشي» قبلَ اسمٍ معرَّفٍ أو حرفِ جرٍّ اسمُ فاعلٍ للحركةِ لا كلمةَ موافقة: «سَائِرٌ إلى …».' });
        toks[q0] = 'سَائِرٌ';
      }
    }
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i];
      var bare = normAr(t).replace(/[^\u0621-\u064A]/g, '');
      if (_BAD_T.indexOf(bare) >= 0) return null;
      var fixed = _HAMZA[normAr(t)] || t;
      out.push(fixed);
      var nx = (i + 1 < toks.length) ? normAr(toks[i + 1]) : '';
      var nxb = nx.replace(/[^\u0621-\u064A]/g, '');
      var alreadyPrep = (nxb === 'الي' || nxb === 'في' || nxb === 'علي' || nxb === 'من' || nxb === 'عن');
      /* ١٨٨: لا تُضافُ «إلى» قبلَ ظرفِ زمانٍ ولا مصدر؛ و«الليل» بعدَ الحركةِ ⟹ «هذه الليلة» */
      var _TIME_N = ['الان', 'الليل', 'النهار', 'الصبح', 'الصباح', 'المساء', 'اليوم', 'الاسبوع', 'الشهر', 'السنه', 'الوقت', 'امبارح'];
      if (_MOTION_N.indexOf(bare) >= 0 && nxb === 'الليل') { toks[i + 1] = 'هذه الليلة'; nx = 'هذه الليلة'; nxb = 'هذه'; }
      var _timeNext = _TIME_N.indexOf(nxb) >= 0;
      /* ١٫٣١: «ماشي» لم تُحَلَّ سياقيًّا (لا اسمَ معرَّفًا ولا حرفَ جرٍّ ولا جواب) ⟶ لا حكمَ ولا جملة */
      if ((bare === 'ماشي' || bare === 'ماشيه') && !/^ال/.test(nx) && !alreadyPrep && !(i === toks.length - 1 && (toks.length === 1 || normAr(toks.join(' ')).indexOf('انتهي') >= 0))) return null;
      if (_MOTION_AMBIG_N.indexOf(bare) >= 0 && /^ال/.test(nx) && !alreadyPrep) return null;
      /* ١٠٩: لا تُدرَجْ «إلى» إن كان في الجملةِ حرفُ جرٍّ بعدَها — «ذهب الطالب الى المدرسه»
         كانت تصيرُ «ذهب إلى الطالب إلى المدرسه». الإدراجُ للجملةِ التي لا جرَّ فيها («ذهب البيت»). */
      var _prepLater = false;
      for (var _pl = i + 1; _pl < toks.length; _pl++) {
        var _pb = normAr(toks[_pl]).replace(/[^\u0621-\u064A]/g, '');
        if (_pb === 'الي' || _pb === 'في' || _pb === 'علي' || _pb === 'من' || _pb === 'عن') { _prepLater = true; break; }
      }
      if (/^ال/.test(nx) && !alreadyPrep && !_prepLater && !_timeNext) {
        if (_MOTION_N.indexOf(bare) >= 0) {
          /* ٦٫٠٣٫٤١: اسمُ الفاعلِ الدالُّ على الذهابِ يُشكَّلُ في موضعِه كما تُشكَّلُ «رايح»:
             «انا ذاهب البيت» ⟶ «أنا ذَاهِبٌ إلى البيت» لا «أنا ذاهب إلى البيت» وحدَها. */
          var _voc = _MOTION_VOCAL[bare];
          if (_voc) {
            out.pop();
            out.push(_voc);
            try { _polishSubs.push({ from: t, to: _voc, why: 'اسمُ الفاعلِ الدالُّ على الذهابِ يُشكَّلُ في موضعِه.' }); } catch (e) {}
          }
          out.push('إلى');
        }
        else if (_STATE_N.indexOf(bare) >= 0) out.push('في');
      }
    }
    /* إن بقي لفظٌ عاميٌّ معروفٌ بلا مقابلٍ فلا جملة */
    var LEX = (window.FASEEH_CORPUS && window.FASEEH_CORPUS.DIALECT_LEXICON) || {};
    /* البنكُ الكاملُ وحدَه يشهد؛ والبنكُ المدمجُ الصغيرُ لا يصلحُ شاهدًا */
    var BANK0 = null;
    if (window.FaseehImportedBank) {
      var _rows = 0;
      Object.keys(window.FaseehImportedBank).forEach(function (k) {
        var a = window.FaseehImportedBank[k];
        if (Array.isArray(a)) _rows += a.length;
      });
      /* ١٫٤٢: شاهدُ الغيابِ لا يشهدُ إلّا ببنكٍ كامل؛ وأمّا أنّ الفاحصَ نفسَه اشتغلَ فذلك يقعُ دائمًا */
      if (_rows >= 10000) BANK0 = bankTokens();
    }
    /* ١٫٤٢: الشرطُ الذي لا يتحقَّقُ أبدًا تعطيلٌ لا احتياط. الشاهدُ يُشغَّلُ على ما حُمِّل:
       فاحصُ التركيبِ يعملُ بما نملك (معجمٌ + بوّاباتُ الجملة + الهمزة)، والبنكُ الكاملُ شاهدُ غيابٍ إضافيٌّ حين يوجد. */
    _witnessRan = true;
    var FN0 = ['من', 'في', 'علي', 'الي', 'عن', 'مع', 'هذا', 'هذه', 'ذلك', 'التي', 'الذي', 'ان', 'لا', 'ما', 'لم', 'لن', 'هو', 'هي', 'هم', 'هما', 'انا', 'نحن', 'انت', 'انتم', 'و', 'ثم', 'قد', 'كل', 'بعد', 'قبل', 'عند', 'بين'];
    for (var j = 0; j < out.length; j++) {
      var b = normAr(out[j]).replace(/[^\u0621-\u064A]/g, '');
      if (!b) continue;
      var _bNoAl = b.replace(/^ال/, '');
      var _lexHit = LEX[b] || LEX[_bNoAl];
      var _noteOnly = (LEX[b] && LEX[b].note_only) || (LEX[_bNoAl] && LEX[_bNoAl].note_only);
      if (_lexHit && !_noteOnly) return null;
      /* ١٫٢٥: ولا تُعرَضُ جملةٌ فيها لفظٌ لا يشهدُ له البنك — يُعرَضُ البديلُ كلمةً بكلمة */
      if (BANK0 && FN0.indexOf(b) < 0 && !/^ال/.test(b) && !BANK0.has(b) && !BANK0.has(b.replace(/^ال/, ''))) return null;
    }
    /* ١٫٤٣: هل كلُّ لفظٍ مشهود؟ البنكُ الكاملُ أو القائمةُ الصريحة — وإلّا فلا ثناء */
    _allWitnessed = true;
    for (var jw = 0; jw < out.length; jw++) {
      var bw = normAr(out[jw]).replace(/[^\u0621-\u064A]/g, '');
      if (!bw) continue;
      var bwNoAl = bw.replace(/^ال/, '');
      var _seen = (BANK0 && (BANK0.has(bw) || BANK0.has(bwNoAl))) || _WITNESS_N.indexOf(bw) >= 0 || _WITNESS_N.indexOf(bwNoAl) >= 0;
      if (!_seen) { _allWitnessed = false; break; }
    }
    /* ١٫٢٦: «ما …ش» المركّبةُ وحدةً واحدة — فلا تبقى «ما» شاردةً («مَا زَالَ ما لم ينتهِ») */
    for (var q = 0; q < out.length; q++) {
      var wq = normAr(out[q]).replace(/[^\u0621-\u064A]/g, '');
      if (wq === 'ما' && q + 1 < out.length && /^لم/.test(normAr(out[q + 1]).replace(/[^\u0621-\u064A]/g, ''))) {
        out.splice(q, 1); q--;
      }
    }
    /* «آكل» فعلًا بعد «أنْ» لا اسمًا */
    for (var q3 = 1; q3 < out.length; q3++) {
      var wq3 = normAr(out[q3]).replace(/[^\u0621-\u064A]/g, '');
      var pv = normAr(out[q3 - 1]).replace(/[^\u0621-\u064A]/g, '').replace(/^و/, '');
      if (pv === 'ان' && wq3 === 'اكل') out[q3] = 'آكُلَ';
      /* «عايز اكل» عاميّةٌ فعلُها «آكل» لا اسمُه «طعام» */
      if ((pv === 'اريد' || pv === 'نريد' || pv === 'يريد' || pv === 'تريد') && (wq3 === 'طعام' || wq3 === 'اكل')) {
        out[q3] = 'أَنْ آكُلَ';
      }
    }
    /* «هكذا» ظرفٌ لا خبرًا: «كده كويس» ⟶ «هذا جيّد» (يُطبَّقُ في المسارَين) */
    if (out.length >= 2 && normAr(out[0]) === 'هكذا') {
      /* «هكذا» قبلَ فعلٍ مفعولٌ مطلقٌ فصيح («هكذا قال») — لا تُبدَّل */
      var _nxt = normAr(out[1]).replace(/[^\u0621-\u064A]/g, '');
      var _isVerb = /^(قال|قالت|قالوا|فعل|فعلت|يفعل|تفعل|كتب|يكتب|تكتب|كان|يكون)$/.test(_nxt);
      if (!_isVerb) { _polishSubs.push({ from: out[0], to: 'هذا', why: '«هكذا» ظرفٌ لا يصلحُ خبرًا؛ والأفصحُ «هذا» في الابتداء.' }); out[0] = 'هذا'; }
    }
    /* «حر» خبرًا عن الجوّ ⟶ «حارّ» (وفي الفصحى «حُرّ» بمعنى آخر) */
    for (var qh = 1; qh < out.length; qh++) {
      var wh = normAr(out[qh]).replace(/[^\u0621-\u064A]/g, '');
      var ph = normAr(out[qh - 1]).replace(/[^\u0621-\u064A]/g, '');
      if (wh === 'حر' && (ph === 'الجو' || ph === 'الطقس' || ph === 'الشمس' || ph === 'جو')) {
        _polishSubs.push({ from: out[qh], to: 'حَارٌّ', why: '«حر» في وصفِ الجوّ عاميّةٌ، والفصيحُ «حارٌّ».' });
        out[qh] = 'حَارٌّ';
      }
    }
    /* جمعُ المذكّرِ السالم: «نحن مستعجلين» ⟶ «مستعجلون» */
    for (var qp = 1; qp < out.length; qp++) {
      var wp = normAr(out[qp]).replace(/[^\u0621-\u064A]/g, '');
      var pp = normAr(out[qp - 1]).replace(/[^\u0621-\u064A]/g, '');
      /* ١٫٣٣: المثنّى: «هما مشغولين» ⟶ «مشغولان» */
      if (/^(هما)$/.test(pp) && /ين$/.test(wp) && wp.length > 4) {
        var _d = String(out[qp]).replace(/ين$/, 'ان');
        _polishSubs.push({ from: out[qp], to: _d, why: 'المثنّى يُرفَعُ بالألف: «مشغولان» لا «مشغولين».' });
        out[qp] = _d;
        continue;
      }
      if (/^(نحن|هم|انتم|انتن)$/.test(pp) && /ين$/.test(wp) && wp.length > 4) {
        var _f = String(out[qp]).replace(/ين$/, 'ون');
        _polishSubs.push({ from: out[qp], to: _f, why: 'جمعُ المذكّرِ السالمُ يُرفَعُ بالواو: «مستعجلون» لا «مستعجلين».' });
        out[qp] = _f;
      }
    }
    /* «ما زال» مع نفيٍ آخر («مَا زَالَ لم ينتهِ») تركيبٌ لا يُعرَض؛ و«لم يزل» كذلك */
    var _hasZal = false, _hasLam = false;
    for (var q4 = 0; q4 < out.length; q4++) {
      var wq4 = normAr(out[q4]).replace(/[^\u0621-\u064A]/g, '');
      if (wq4 === 'مازال' || wq4 === 'يزال' || wq4 === 'يزل') return null;
      if (wq4 === 'زال' && q4 > 0 && normAr(out[q4 - 1]).replace(/[^\u0621-\u064A]/g, '') === 'ما') _hasZal = true;
      if (/^لم/.test(wq4)) _hasLam = true;
    }
    if (_hasZal && _hasLam) return null;
    /* استفهامٌ في غيرِ موضعِه («أنت سوف تذاكر متى») ⟶ لا جملة */
    /* ١١١: «ماذا/ما» بعد فعلِ معرفةٍ («لا أعرفُ ماذا أفعَلُ») مفعولٌ لا استفهامٌ شارد */
    var _KNOW = { 'اعرف': 1, 'اعلم': 1, 'ادري': 1, 'افهم': 1, 'اتذكر': 1, 'انس': 1 };
    for (var qq = 1; qq < out.length; qq++) {
      var wq = normAr(out[qq]).replace(/[^\u0621-\u064A]/g, '');
      if (!/^(متي|اين|كيف|ماذا|لماذا|هل|ايهم)$/.test(wq)) continue;
      var _pv = normAr(out[qq - 1]).replace(/[^\u0621-\u064A]/g, '');
      if (_KNOW[_pv]) continue;
      return null;
    }
    /* ١٫٢٥: مطابقةُ الضميرِ للفعل — «هو أُرِيدُ» خطأٌ في الشخص، فلا جملة */
    var _PRO = { 'هو': 'يت', 'هي': 'ت', 'هم': 'ي', 'هما': 'يت', 'انت': 'ت', 'انتي': 'ت', 'انتم': 'ت', 'انا': 'ا', 'نحن': 'ن' };
    for (var k2 = 0; k2 < out.length; k2++) {
      var pk = normAr(out[k2]).replace(/[^\u0621-\u064A]/g, '');
      if (!_PRO[pk]) continue;
      var vk = (k2 + 1 < out.length) ? normAr(out[k2 + 1]).replace(/[^\u0621-\u064A]/g, '') : '';
      var isPrep = (vk === 'الي' || vk === 'في' || vk === 'علي' || vk === 'من' || vk === 'عن' || vk === 'مع');
      var isPart = (_MOTION_N.indexOf(vk) >= 0) || (_STATE_N.indexOf(vk) >= 0);
      if (!isPrep && !isPart && /^(ا|ي|ت|ن)/.test(vk) && vk.length >= 3) {
        if (_PRO[pk].indexOf(vk.charAt(0)) < 0) return null;
      }
    }
    return out.join(' ');
  }

  /* ١٫٢٤: صيغةُ النصبِ لاسمِ الفاعلِ وأخيه، لخبرِ «ليس»: «ذَاهِبٌ ⟶ ذَاهِبًا» · «ذَاهِبَةٌ ⟶ ذَاهِبَةً» · «ذَاهِبُونَ ⟶ ذَاهِبِينَ» */
  function nasbForm(w) {
    var s = String(w || '');
    if (/ُونَ$/.test(s)) return s.replace(/ُونَ$/, 'ِينَ');
    if (/َةٌ$/.test(s)) return s.replace(/َةٌ$/, 'َةً');
    if (/ٌ$/.test(s)) return s.replace(/[\u064B-\u0652]+$/, '') + 'ًا';
    return null;
  }
  function stripHarakatKeepLetters(t) {
    return String(t || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[^\u0621-\u064A\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  // FNV-1a 32-bit مطابق تمامًا لتدريب بايثون
  function fnv1a(str, mod) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h % mod;
  }

  /* ==========================================================
     1. الشبكة العصبية المحلية (Sparse MLP Forward Pass < 0.2ms)
     ========================================================== */
  var NeuralCore = {
    predict: function predict(text) {
      var NEURAL = neural();
      if (!NEURAL || !NEURAL.W1) {
        return {
          fushaProb: 0.75,
          intent: 'daily_life',
          confidence: 0.5
        };
      }
      var dim = NEURAL.dim;
      var hidden = NEURAL.hidden;
      var clean = normAr(text);
      if (!clean) return {
        fushaProb: 0.5,
        intent: 'greeting',
        confidence: 0.5
      };

      // استخراج متناثر (Sparse Map) لسرعة فائقة
      var feats = new Map();
      var addFeat = function addFeat(key, val) {
        var idx = fnv1a(key, dim);
        feats.set(idx, (feats.get(idx) || 0) + val);
      };
      var s = '^' + clean + '$';
      for (var _i = 0, _arr = [2, 3, 4]; _i < _arr.length; _i++) {
        var n = _arr[_i];
        for (var i = 0; i <= s.length - n; i++) {
          addFeat('c:' + s.slice(i, i + n), 1.0);
        }
      }
      var words = clean.split(' ').filter(Boolean);
      var _iterator = _createForOfIteratorHelper(words),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var w = _step.value;
          addFeat('w:' + w, 1.8);
          if (w.length >= 3) {
            addFeat('p:' + w.slice(0, 2), 0.9);
            addFeat('s:' + w.slice(-2), 0.9);
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      var normSq = 0;
      feats.forEach(function (v) {
        normSq += v * v;
      });
      var invNorm = normSq > 0 ? 1.0 / Math.sqrt(normSq) : 1.0;

      // الطبقة الخفية H1 = ReLU(X * W1 + b1)
      var H1 = new Float32Array(hidden);
      for (var j = 0; j < hidden; j++) H1[j] = NEURAL.b1[j];
      feats.forEach(function (rawVal, idx) {
        var val = rawVal * invNorm;
        var row = NEURAL.W1[idx];
        for (var _j = 0; _j < hidden; _j++) {
          H1[_j] += val * row[_j];
        }
      });
      for (var _j2 = 0; _j2 < hidden; _j2++) {
        if (H1[_j2] < 0) H1[_j2] = 0;
      }

      // مخرج الفصاحة (Register Sigmoid)
      var regLogit = NEURAL.b_reg;
      for (var _j3 = 0; _j3 < hidden; _j3++) regLogit += H1[_j3] * NEURAL.W_reg[_j3];
      var fushaProb = 1.0 / (1.0 + Math.exp(-regLogit));

      // مخرج القصد الدلالي (Intent Softmax)
      var numIntents = NEURAL.intents.length;
      var logits = new Float32Array(numIntents);
      var maxL = -1e9;
      for (var k = 0; k < numIntents; k++) {
        var sum = NEURAL.b_int[k];
        for (var _j4 = 0; _j4 < hidden; _j4++) sum += H1[_j4] * NEURAL.W_int[_j4][k];
        logits[k] = sum;
        if (sum > maxL) maxL = sum;
      }
      var expSum = 0;
      var bestK = 0,
        bestP = -1;
      for (var _k = 0; _k < numIntents; _k++) {
        logits[_k] = Math.exp(logits[_k] - maxL);
        expSum += logits[_k];
      }
      for (var _k2 = 0; _k2 < numIntents; _k2++) {
        var p = logits[_k2] / (expSum || 1);
        if (p > bestP) {
          bestP = p;
          bestK = _k2;
        }
      }
      return {
        fushaProb: fushaProb,
        intent: NEURAL.intents[bestK],
        confidence: bestP
      };
    }
  };

  /* ==========================================================
     2. المحلل الصرفي ومستخرج الجذور والأوزان والإعلال (SarfEngine)
     ========================================================== */
  var SPECIAL_SARF = {
    'ق': {
      word: 'قِ',
      root: 'و - ق - ي',
      wazn: 'عِ',
      type: 'فعل أمر مبني على حذف حرف العلّة',
      ilal: 'حُذفت فاؤه (الواو) كحذفها في المضارع «يَقِي»، وحُذفت لامه (الياء) للبناء على حذف حرف العلّة، فبقي حرفٌ واحدٌ هو عين الكلمة!'
    },
    'ع': {
      word: 'عِ',
      root: 'و - ع - ي',
      wazn: 'عِ',
      type: 'فعل أمر من اللفيف المفروق (وعى)',
      ilal: 'حُذفت الواو والياء فبقيت العين مكسورةً على وزن «عِ».'
    },
    'ف': {
      word: 'فِ',
      root: 'و - ف - ي',
      wazn: 'عِ',
      type: 'فعل أمر من اللفيف المفروق (وفى)',
      ilal: 'حُذفت فاء الكلمة ولامها فوزنُه الصرفي «عِ».'
    },
    'صله': {
      word: 'صِلَةٌ',
      root: 'و - ص - ل',
      wazn: 'عِلَةٌ',
      type: 'مصدر قياسي للمثال الواوي',
      ilal: 'أصلها «وِصْلٌ»، حُذفت فاء الكلمة (الواو) وعُوِّضت عنها تاء التأنيث في آخره فوزنها «عِلَة».'
    },
    'سمه': {
      word: 'سِمَةٌ',
      root: 'و - س - م',
      wazn: 'عِلَةٌ',
      type: 'مصدر محذوف الفاء معوَّض التاء',
      ilal: 'حُذفت الواو الأولى من (وسم) وعُوِّضت بالتاء المربوطة، فوزنها «عِلَة».'
    },
    'هبه': {
      word: 'هِبَةٌ',
      root: 'و - ه - ب',
      wazn: 'عِلَةٌ',
      type: 'مصدر محذوف الفاء',
      ilal: 'حُذفت الواو من أوله وعُوِّض عنها بالتاء في آخره.'
    },
    'ثقه': {
      word: 'ثِقَةٌ',
      root: 'و - ث - ق',
      wazn: 'عِلَةٌ',
      type: 'مصدر محذوف الفاء',
      ilal: 'أصلها (وِثْق)، حُذفت الواو وعُوِّضت التاء فصارت على وزن «عِلَة».'
    },
    'اتصل': {
      word: 'اتَّصَلَ',
      root: 'و - ص - ل',
      wazn: 'افْتَعَلَ',
      type: 'فعل ماضٍ خماسي مزيد بالهمزة والتاء',
      ilal: 'إبدالٌ صرفي: أصلها «اوْتَصَلَ»، أُبدلت الواو تاءً ثم أُدغمت في تاء الافتعال فصارت «اتَّصَلَ»!'
    },
    'اتصال': {
      word: 'اتِّصَالٌ',
      root: 'و - ص - ل',
      wazn: 'افْتِعَالٌ',
      type: 'مصدر قياسي للخماسي',
      ilal: 'أصلها «اوْتِصَال»، أُبدلت الواو تاءً وأُدغمت في تاء الافتعال.'
    },
    'اتحد': {
      word: 'اتَّحَدَ',
      root: 'و - ح - د',
      wazn: 'افْتَعَلَ',
      type: 'فعل خماسي مزيد',
      ilal: 'أصلها «اوْتَحَدَ»، أُبدلت الواو تاءً وأُدغمت في تاء الافتعال.'
    },
    'اتحاد': {
      word: 'اتِّحَادٌ',
      root: 'و - ح - د',
      wazn: 'افْتِعَالٌ',
      type: 'مصدر خماسي',
      ilal: 'أُبدلت فاء الكلمة (الواو) تاءً وأُدغمت في تاء الافتعال.'
    },
    'اتفق': {
      word: 'اتَّفَقَ',
      root: 'و - ف - ق',
      wazn: 'افْتَعَلَ',
      type: 'فعل خماسي مزيد',
      ilal: 'أصلها «اوْتَفَقَ» من الوفاق، أُبدلت الواو تاءً وأُدغمت.'
    },
    'اتقي': {
      word: 'اتَّقَى',
      root: 'و - ق - ي',
      wazn: 'افْتَعَلَ',
      type: 'فعل خماسي من اللفيف المفروق',
      ilal: 'أصلها «اوْتَقَيَ»؛ أُبدلت الواو تاءً وأُدغمت، وقُلبت الياء ألفًا لتحرّكها وانفتاح ما قبلها.'
    },
    'اضطرب': {
      word: 'اضْطَرَبَ',
      root: 'ض - ر - ب',
      wazn: 'افْتَعَلَ',
      type: 'فعل خماسي مزيد',
      ilal: 'إبدال تاء الافتعال طاءً! أصلها «اضْتَرَبَ»، ولَمّا وقعت التاء بعد حرف إطباق (الضاد) أُبدلت طاءً لتجانس التفخيم.'
    },
    'اضطراب': {
      word: 'اضْطِرَابٌ',
      root: 'ض - ر - ب',
      wazn: 'افْتِعَالٌ',
      type: 'مصدر خماسي',
      ilal: 'أُبدلت تاء الافتعال طاءً لوقوعها إثر الضاد المطبقة، ويبقى الميزان الصرفي «افْتِعَال» على الأصل!'
    },
    'اصطبر': {
      word: 'اصْطَبَرَ',
      root: 'ص - ب - ر',
      wazn: 'افْتَعَلَ',
      type: 'فعل خماسي مزيد',
      ilal: 'أُبدلت تاء الافتعال طاءً بعد الصاد المطبقة، ووزنه «افْتَعَلَ».'
    },
    'اصطفي': {
      word: 'اصْطَفَى',
      root: 'ص - ف - و',
      wazn: 'افْتَعَلَ',
      type: 'فعل خماسي ناقص',
      ilal: 'أُبدلت تاء الافتعال طاءً بعد الصاد، وقُلبت الواو المتطرفة ألفًا.'
    },
    'مصطفي': {
      word: 'مُصْطَفًى',
      root: 'ص - ف - و',
      wazn: 'مُفْتَعَلٌ',
      type: 'اسم مفعول من الخماسي',
      ilal: 'فيه إبدال التاء طاءً بعد الصاد، وإعلال بالقلب في آخره.'
    },
    'ازدهر': {
      word: 'ازْدَهَرَ',
      root: 'ز - ه - ر',
      wazn: 'افْتَعَلَ',
      type: 'فعل خماسي مزيد',
      ilal: 'إبدال تاء الافتعال دالًا مجهورة لوقوعها بعد الزاي المجهورة (أصلها ازْتَهَرَ)، ووزنها «افْتَعَلَ»!'
    },
    'ازدحم': {
      word: 'ازْدَحَمَ',
      root: 'ز - ح - م',
      wazn: 'افْتَعَلَ',
      type: 'فعل خماسي مزيد',
      ilal: 'أُبدلت تاء الافتعال دالًا بعد الزاي، والميزان «افْتَعَلَ».'
    },
    'استقام': {
      word: 'اسْتَقَامَ',
      root: 'ق - و - م',
      wazn: 'اسْتَفْعَلَ',
      type: 'فعل سداسي أجوف',
      ilal: 'إعلال بالنقل والقلب: أصلها «اسْتَقْوَمَ»، نُقلت فتحة الواو إلى القاف الساكنة ثم قُلبت الواو ألفًا.'
    },
    'استقامه': {
      word: 'اسْتِقَامَةٌ',
      root: 'ق - و - م',
      wazn: 'اسْتِفْعَالَةٌ',
      type: 'مصدر السداسي الأجوف',
      ilal: 'حُذفت إحدى الألفين لالتقاء الساكنين وعُوِّض عنها بتاء التأنيث في آخره.'
    },
    'استطاع': {
      word: 'اسْتَطَاعَ',
      root: 'ط - و - ع',
      wazn: 'اسْتَفْعَلَ',
      type: 'فعل سداسي أجوف',
      ilal: 'أصلها «اسْتَطْوَعَ»، نُقلت حركة الواو إلى الطاء فقُلبت ألفًا.'
    },
    'قال': {
      word: 'قَالَ',
      root: 'ق - و - ل',
      wazn: 'فَعَلَ',
      type: 'فعل ماضٍ ثلاثي أجوف واوي',
      ilal: 'إعلال بالقلب: أصلها «قَوَلَ»، تحرّكت الواو وانفتح ما قبلها فقُلبت ألفًا.'
    },
    'باع': {
      word: 'بَاعَ',
      root: 'ب - ي - ع',
      wazn: 'فَعَلَ',
      type: 'فعل ماضٍ ثلاثي أجوف يائي',
      ilal: 'أصلها «بَيَعَ»، تحرّكت الياء وانفتح ما قبلها فقُلبت ألفًا.'
    },
    'قل': {
      word: 'قُلْ',
      root: 'ق - و - ل',
      wazn: 'فُلْ',
      type: 'فعل أمر من الأجوف',
      ilal: 'إعلال بالحذف: حُذفت عين الكلمة (الواو) لالتقاء الساكنين فصار وزنها «فُلْ»!'
    },
    'بع': {
      word: 'بِعْ',
      root: 'ب - ي - ع',
      wazn: 'فِلْ',
      type: 'فعل أمر من الأجوف اليائي',
      ilal: 'حُذفت عين الكلمة لالتقاء الساكنين فوزنها «فِلْ».'
    },
    'مبيع': {
      word: 'مَبِيعٌ',
      root: 'ب - ي - ع',
      wazn: 'مَفِيعٌ (أصلُها مَفْعُولٌ)',
      type: 'اسم مفعول من الثلاثي الأجوف',
      ilal: 'أصلها «مَبْيُوع»، نُقلت حركة الياء إلى الباء الساكنة وحُذفت واو مفعول (عند سيبويه) لالتقاء الساكنين!'
    },
    'مقول': {
      word: 'مَقُولٌ',
      root: 'ق - و - ل',
      wazn: 'مَفْعُولٌ',
      type: 'اسم مفعول من قال',
      ilal: 'أصلها «مَقْوُول»، نُقلت ضمّة الواو إلى القاف وحُذفت إحدى الواوين لالتقاء الساكنين.'
    },
    'مصون': {
      word: 'مَصُونٌ',
      root: 'ص - و - ن',
      wazn: 'مَفُولٌ',
      type: 'اسم مفعول من صان',
      ilal: 'أصلها «مَصْوُون»، جرى فيها إعلالٌ بالنقل والحذف، ولا يُقال مَصْيُون ولا مُصان!'
    },
    'مدين': {
      word: 'مَدِينٌ',
      root: 'د - ي - ن',
      wazn: 'مَفِيلٌ',
      type: 'اسم مفعول من دان يدين',
      ilal: 'أصلها «مَدْيُون»، أُعلّت بالنقل والحذف فصارت «مَدِين».'
    },
    'ميزان': {
      word: 'مِيزَانٌ',
      root: 'و - ز - ن',
      wazn: 'مِفْعَالٌ',
      type: 'اسم آلة قياسي',
      ilal: 'إعلال بالقلب: أصلها «مِوْزَان»، سكنت الواو وانكسر ما قبلها فقُلبت ياءً!'
    },
    'ميعاد': {
      word: 'مِيعَادٌ',
      root: 'و - ع - د',
      wazn: 'مِفْعَالٌ',
      type: 'اسم زمان / صيغة مفعال',
      ilal: 'أصلها «مِوْعَاد»، قُلبت الواو الساكنة ياءً لانكسار الميم قبلها.'
    },
    'تراث': {
      word: 'تُرَاثٌ',
      root: 'و - ر - ث',
      wazn: 'فُعَالٌ',
      type: 'اسم بمعنى الموروث',
      ilal: 'إبدالٌ بديع: أصلها «وُرَاث» بالواو المضمومة، فأُبدلت فاء الكلمة (الواو) تاءً!'
    },
    'تقوي': {
      word: 'تَقْوَى',
      root: 'و - ق - ي',
      wazn: 'فَعْلَى',
      type: 'اسم مصدر',
      ilal: 'أصلها «وَقْوَى»، أُبدلت الواو الأولى تاءً تمييزًا بين الاسم والصفة (كزيارة وتُخَمة).'
    },
    'تخمه': {
      word: 'تُخَمَةٌ',
      root: 'و - خ - م',
      wazn: 'فُعَلَةٌ',
      type: 'اسم من الوَخامة',
      ilal: 'أصلها «وُخَمَة»، أُبدلت الواو تاءً.'
    },
    'اشياء': {
      word: 'أَشْيَاءُ',
      root: 'ش - ي - أ',
      wazn: 'لَفْعَاءُ',
      type: 'اسم جمع ممنوع من الصرف',
      ilal: 'عند الخليل وسيبويه: أصلها «شَيْئَاء» على فَعْلاء، فتقدّمت لام الكلمة (الهمزة) على الفاء (قلب مكاني) فصارت «أَشْيَاء» على وزن «لَفْعَاء» ولذلك مُنعت من الصرف!'
    },
    'جاه': {
      word: 'جَاهٌ',
      root: 'و - ج - ه',
      wazn: 'عَفْلٌ',
      type: 'اسم ذو قلب مكاني',
      ilal: 'من روائع القلب المكاني: أصلها «وَجْه»، تقدّمت العين (الجيم) على الفاء (الواو) فصارت «جَوَه» ثم قُلبت الواو ألفًا فصارت «جَاه» على وزن «عَفْل»!'
    },
    'حادي': {
      word: 'حَادٍ (الحَادِي)',
      root: 'و - ح - د',
      wazn: 'عَالِفٌ',
      type: 'اسم فاعل ذو قلب مكاني',
      ilal: 'مقلوبٌ من «وَاحِد»! تقدّمت الحاء (العين) على الواو (الفاء) وتأخّرت الدال إلى موضع الواو وقُلبت الواو المتطرفة ياءً، فوزنُه «عَالِف»!'
    },
    'اراء': {
      word: 'آرَاءٌ',
      root: 'ر - أ - ي',
      wazn: 'أَعْفَالٌ',
      type: 'جمع تكسير ذو قلب مكاني',
      ilal: 'جمع رأي؛ أصلها «أَرْآي»، حدث فيها قلبٌ مكاني بتقديم الهمزة (العين) على الراء (الفاء) فوزنها «أَعْفَال».'
    },
    'ماء': {
      word: 'مَاءٌ',
      root: 'م - و - ه',
      wazn: 'فَعَلٌ',
      type: 'اسم ثلاثي أُعلّ وأُبدل',
      ilal: 'أصلها «مَوَهٌ» (بدليل جمعها على أَمْواه ومِياه وتصغيرها مُوَيْه)، قُلبت الواو ألفًا ثم أُبدلت الهاء المتطرفة همزة!'
    },
    'سماء': {
      word: 'سَمَاءٌ',
      root: 'س - م - و',
      wazn: 'فَعَالٌ',
      type: 'اسم ممدود منقلب الهمزة',
      ilal: 'أصلها «سَمَاوٌ» من السُّمُوّ، تطرّفت الواو بعد ألفٍ زائدة فقُلبت همزة.'
    },
    'بناء': {
      word: 'بِنَاءٌ',
      root: 'ب - ن - ي',
      wazn: 'فِعَالٌ',
      type: 'مصدر / اسم ممدود منقلب الهمزة',
      ilal: 'أصلها «بِنَايٌ» من بنى يبني، تطرّفت الياء إثر ألفٍ زائدة فقُلبت همزة.'
    },
    'صحراء': {
      word: 'صَحْرَاءُ',
      root: 'ص - ح - ر',
      wazn: 'فَعْلَاءُ',
      type: 'اسم مختوم بألف التأنيث الممدودة (ممنوع من الصرف)',
      ilal: 'همزتُه زائدة للتأنيث؛ ولذا تُقلب واوًا عند التثنية والنسب فنقول: «صَحْرَاوَان، صَحْرَاوِيّ»!'
    },
    'مستشفي': {
      word: 'مُسْتَشْفًى',
      root: 'ش - ف - ي',
      wazn: 'مُسْتَفْعَلٌ',
      type: 'اسم مكان من السداسي (استشفى)',
      ilal: 'قُلبت الياء المتطرفة ألفًا لتحرّكها وانفتاح ما قبلها، ويُنوَّن بتنوين التمكين.'
    }
  };

  // قوالب الميزان الصرفي القياسية (مرتبة من الأطول إلى الأقصر)
  /* ٦٫٠٣٫٣٣: المصادرُ المؤنثةُ تُقرَأُ من آخرِها: التاءُ علامةُ مصدرٍ، وقوالبُها تُطلَبُ قبلَ كلِّ قالبِ فعلٍ أو اسمِ فاعل */
  var MASDAR_SAFE = {
    'ترجمة': ['ر - ج - م', 'فَعْلَلَةٌ'],
    'تجربة': ['ج - ر - ب', 'تَفْعِلَةٌ'],
    'مساعدة': ['س - ع - د', 'مُفَاعَلَةٌ'],
    'مقارنة': ['ق - ر - ن', 'مُفَاعَلَةٌ'],
    'ملاحظة': ['ل - ح - ظ', 'مُفَاعَلَةٌ'],
    'حماية': ['ح - م - ي', 'فِعَالَةٌ'],
    'قراءة': ['ق - ر - ء', 'فِعَالَةٌ'],
    'كتابة': ['ك - ت - ب', 'فِعَالَةٌ'],
    'زراعة': ['ز - ر - ع', 'فِعَالَةٌ'],
    'رسالة': ['ر - س - ل', 'فِعَالَةٌ'],
    'دراسة': ['د - ر - س', 'فِعَالَةٌ'],
    'إدارة': ['د - و - ر', 'إِفْعَالَةٌ'],
    'إجابة': ['ج - و - ب', 'إِفْعَالَةٌ'],
    'إعادة': ['ع - و - د', 'إِفْعَالَةٌ'],
    'إقامة': ['ق - و - م', 'إِفْعَالَةٌ'],
    'إنابة': ['ن - و - ب', 'إِفْعَالَةٌ'],
    'مناقشة': ['ن - ق - ش', 'مُفَاعَلَةٌ'],
    'مقاومة': ['ق - و - م', 'مُفَاعَلَةٌ'],
    'محاضرة': ['ح - ض - ر', 'مُفَاعَلَةٌ'],
    'مطالعة': ['ط - ل - ع', 'مُفَاعَلَةٌ'],
    'مراجعة': ['ر - ج - ع', 'مُفَاعَلَةٌ'],
    'استشارة': ['ش - و - ر', 'اسْتِفْعَالَةٌ'],
    'استمارة': ['م - و - ر', 'اسْتِفْعَالَةٌ'],
    'سعادة': ['س - ع - د', 'فَعَالَةٌ'],
    'أمانة': ['أ - م - ن', 'فَعَالَةٌ']
  };
  var MORPH_PATTERNS = [{
    re: /^ا(.)(.)(ان)$/,
    wazn: 'فِعْلَانٌ',
    type: 'اسمٌ على فِعْلَان، وهمزتُه أصلٌ لا زائدة'
  }, {
    re: /^م(.)ا(.)(.)ه$/,
    wazn: 'مُفَاعَلَةٌ',
    type: 'مصدرٌ رباعيٌّ مؤنثٌ بالتاء (فاعلَ يُفاعِلُ)',
    masdar: true
  }, {
    re: /^است(.)ا(.)ه$/,
    wazn: 'اسْتِفْعَالَةٌ',
    type: 'مصدرٌ سداسيٌّ مؤنثٌ بالتاء، لا فعل'
  }, {
    re: /^است(.)(.)(.)ه$/,
    wazn: 'اسْتِفْعَالَةٌ',
    type: 'مصدرٌ سداسيٌّ مؤنثٌ بالتاء، لا فعل'
  }, {
    re: /^است(.)(.)(.)ت?$/,
    wazn: 'اسْتَفْعَلَ',
    type: 'فعل ماضٍ سداسي مزيد بـ (ا، س، ت)'
  }, {
    re: /^است(.)(.)ا(.)$/,
    wazn: 'اسْتِفْعَالٌ',
    type: 'مصدر قياسي للفعل السداسي'
  }, {
    re: /^مست(.)(.)(.)$/,
    wazn: 'مُسْتَفْعِلٌ',
    type: 'اسم فاعل أو مفعول من السداسي'
  }, {
    re: /^م(.)(.)ا(.)$/,
    wazn: 'مِفْعَالٌ',
    type: 'اسم آلة أو صيغة مبالغة على مِفْعَال'
  }, {
    re: /^م(.)(.)و(.)ه$/,
    wazn: 'مَفْعُولَةٌ',
    type: 'اسم مفعول مؤنث من الثلاثي'
  }, {
    re: /^م(.)(.)و(.)$/,
    wazn: 'مَفْعُولٌ',
    type: 'اسم مفعول قياسي من الفعل الثلاثي'
  }, {
    re: /^ا(.)ا(.)ه$/,
    wazn: 'إِفْعَالَةٌ',
    type: 'مصدرٌ أو اسمُ معنى أوّلُه همزة'
  }, {
    re: /^ا(.)ت(.)(.)ت?$/,
    wazn: 'افْتَعَلَ',
    type: 'فعل ماضٍ خماسي مزيد بالهمزة والتاء'
  }, {
    re: /^ا(.)ت(.)ا(.)$/,
    wazn: 'افْتِعَالٌ',
    type: 'مصدر قياسي للخماسي (افتعل)'
  }, {
    re: /^م(.)ت(.)(.)$/,
    wazn: 'مُفْتَعِلٌ',
    type: 'مشتق (اسم فاعل/مفعول) من الخماسي'
  }, {
    re: /^ان(.)(.)(.)$/,
    wazn: 'انْفَعَلَ',
    type: 'فعل ماضٍ خماسي يفيد المطاوعة'
  }, {
    re: /^ان(.)(.)ا(.)$/,
    wazn: 'انْفِعَالٌ',
    type: 'مصدر خماسي قياسي'
  }, {
    re: /^من(.)(.)(.)$/,
    wazn: 'مُنْفَعِلٌ',
    type: 'اسم فاعل من (انفعل)'
  }, {
    re: /^ت(.)ا(.)(.)$/,
    wazn: 'تَفَاعَلَ',
    type: 'فعل أو مصدر خماسي يفيد المشاركة أو التدرّج'
  }, {
    re: /^مت(.)ا(.)(.)$/,
    wazn: 'مُتَفَاعِلٌ',
    type: 'اسم فاعل من (تفاعل)'
  }, {
    re: /^م(.)ا(.)له$/,
    wazn: 'مُفَاعَلَةٌ',
    type: 'مصدر قياسي للرباعي (فاعل)'
  }, {
    re: /^ت(.)(.)ي(.)$/,
    wazn: 'تَفْعِيلٌ',
    type: 'مصدر قياسي للرباعي المضعّف العين (فعَّل)'
  }, {
    re: /^ا(.)(.)ا(.)$/,
    wazn: 'إِفْعَالٌ',
    type: 'مصدر رباعي (إفعال) أو جمع تكسير قِلّة (أفعال)'
  }, {
    re: /^م(.)ا(.)ي(.)$/,
    wazn: 'مَفَاعِيلُ',
    type: 'صيغة منتهى الجموع (ممنوع من الصرف)'
  }, {
    re: /^م(.)ا(.)(.)$/,
    wazn: 'مُفَاعِلٌ',
    type: 'اسمُ فاعلٍ من الرباعيِّ (فاعلَ) على مُفَاعِل؛ ولو كانَ جمعًا على مَفَاعِل لكانَ في بابِ الجموع'
  }, {
    re: /^(.)وا(.)(.)$/,
    wazn: 'فَوَاعِلُ',
    type: 'صيغة منتهى الجموع (ممنوع من الصرف)'
  }, {
    re: /^(.)(.)ا[يئ](.)$/,
    wazn: 'فَعَائِلُ',
    type: 'صيغة منتهى الجموع (ممنوع من الصرف)'
  }, {
    re: /^م(.)(.)ول$/,
    wazn: 'مَفْعُولٌ',
    type: 'اسم مفعول قياسي من الفعل الثلاثي'
  }, {
    re: /^م(.)(.)ال$/,
    wazn: 'مِفْعَالٌ',
    type: 'صيغة مبالغة أو اسم آلة قياسي'
  }, {
    re: /^(.)ا(.)(.)$/,
    wazn: 'فَاعِلٌ',
    type: 'اسم فاعل من الثلاثي (أو فعل رباعي مشاركة)'
  }, {
    re: /^(.)(.)ا(.)ه$/,
    wazn: 'فَعَالَةٌ',
    type: 'اسمٌ على فَعَالَة (مصدرٌ أو اسمُ معنى)'
  }, {
    re: /^(.)(.)ي(.)ه$/,
    wazn: 'فَعِيلَةٌ',
    type: 'صفة مشبّهة مؤنثة أو اسم'
  }, {
    re: /^(.)(.)(.)ه$/,
    wazn: 'فَعْلَةٌ',
    type: 'اسم ثلاثي مؤنث بالتاء المربوطة'
  }, {
    re: /^(.)(.)ي(.)$/,
    wazn: 'فَعِيلٌ',
    type: 'صفة مشبّهة أو صيغة مبالغة'
  }, {
    re: /^(.)(.)ول$/,
    wazn: 'فَعُولٌ',
    type: 'صيغة مبالغة (بفتح الفاء) أو جمع تكسير/مصدر (بضمّها)'
  }, {
    re: /^م(.)(.)له$/,
    wazn: 'مَفْعَلَةٌ',
    type: 'اسم مكان ذو كثرة أو اسم آلة'
  }, {
    re: /^ت(.)(.)(.)ه$/,
    wazn: 'فَعْلَلَةٌ',
    type: 'مصدرٌ مؤنثٌ بالتاء، والتاءُ فيه زائدة',
    masdar: true
  }, {
    re: /^(.)(.)ا(.)ه$/,
    wazn: 'فِعَالَةٌ',
    type: 'مصدرٌ مؤنثٌ بالتاء على فِعَالَة',
    masdar: true
  }, {
    re: /^م(.)(.)(.)ه$/,
    wazn: 'مَفْعَلَةٌ',
    type: 'اسمُ مكانٍ أو مصدرٌ ميميّ مؤنث بالهاء'
  }, {
    re: /^م(.)(.)(.)$/,
    wazn: 'مَفْعَلٌ',
    type: 'اسم زمان/مكان، أو اسم آلة، أو اسم فاعل رباعي'
  }, {
    re: /^ا(.)(.)(.)$/,
    wazn: 'أَفْعَلَ',
    type: 'اسم تفضيل/صفة (ممنوع من الصرف) أو فعل رباعي متعدٍّ بالهمزة'
  }, {
    re: /^يست(.)(.)(.)$/,
    wazn: 'يَسْتَفْعِلُ',
    type: 'فعل مضارع سداسي'
  }, {
    re: /^ي(.)ت(.)(.)$/,
    wazn: 'يَفْتَعِلُ',
    type: 'فعل مضارع خماسي'
  }, {
    re: /^يت(.)ا(.)(.)$/,
    wazn: 'يَتَفَاعَلُ',
    type: 'فعل مضارع خماسي للمشاركة'
  }, {
    re: /^[يتنأ](.)(.)(.)$/,
    wazn: 'يَفْعَلُ',
    type: 'فعل مضارع ثلاثي'
  }, {
    re: /^(.)(.)ا(.)$/,
    wazn: 'فِعَالٌ',
    type: 'مصدر، أو جمع تكسير، أو صيغة مبالغة (فعّال)'
  }, {
    re: /^(.)(.)و(.)$/,
    wazn: 'فُعُولٌ',
    type: 'جمعُ تكسيرٍ أو صيغةُ مبالغةٍ على فُعُول'
  }, {
    re: /^(.)(.)(.)$/,
    wazn: 'فَعْلٌ',
    type: 'ثلاثيٌّ مجرّد: اسمٌ على فَعْلٌ أو فِعْلٌ، وفعلٌ على فَعَلَ — ولا يُقطَعُ بغيرِ قرينةٍ من الجملة'
  }];
  var SarfEngine = {
    lookupRootInfo: function lookupRootInfo(r3) {
      if (!r3) return null;
      var cleanR = r3.replace(/[\s\-]/g, '');
      var variants = [cleanR, cleanR.replace(/ا/g, 'أ'), cleanR.replace(/ا/g, 'و'), cleanR.replace(/ا/g, 'ي')];
      var NEURAL = neural(); // وقتَ الاستخدامِ لأنّ النموذجَ يصلُ متأخّرًا (5.16)
      for (var _i2 = 0, _variants = variants; _i2 < _variants.length; _i2++) {
        var v = _variants[_i2];
        if (CORPUS.ROOTS_DB && CORPUS.ROOTS_DB[v]) return CORPUS.ROOTS_DB[v];
        if (NEURAL && NEURAL.EXTENDED_ROOTS && NEURAL.EXTENDED_ROOTS[v]) {
          return {
            root: v.split('').join(' - '),
            origin: NEURAL.EXTENDED_ROOTS[v],
            bab: 'ثلاثي أصيل في معاجم العربية'
          };
        }
      }
      return null;
    },
    stripAffixes: function stripAffixes(rawWord) {
      var w = normAr(rawWord).split(' ')[0] || '';
      var orig = w;
      var prefix = '',
        suffix = '';
      var prefixes = ['وال', 'فال', 'بال', 'كال', 'لل', 'ال', 'وس', 'فس', 'س'];
      for (var _i3 = 0, _prefixes = prefixes; _i3 < _prefixes.length; _i3++) {
        var p = _prefixes[_i3];
        if (w.startsWith(p) && w.length - p.length >= 3) {
          prefix = p;
          w = w.slice(p.length);
          break;
        }
      }
      if (!prefix && (w.startsWith('و') || w.startsWith('ف') || w.startsWith('ب') || w.startsWith('ل')) && w.length >= 5) {
        prefix = w[0];
        w = w.slice(1);
      }
      var suffixes = ['كموها', 'هما', 'كم', 'هم', 'هن', 'ها', 'نا', 'ني', 'ون', 'ين', 'ات', 'ان', 'تان', 'تين'];
      for (var _i4 = 0, _suffixes = suffixes; _i4 < _suffixes.length; _i4++) {
        var s = _suffixes[_i4];
        if (w.endsWith(s) && w.length - s.length >= 3) {
          suffix = s;
          w = w.slice(0, -s.length);
          break;
        }
      }
      if (!suffix && (w.endsWith('ه') || w.endsWith('ك') || w.endsWith('ي')) && w.length >= 4) {
        // لا نحذف التاء المربوطة إن كانت جزءًا من صيغة مثل مفعلة/استقامة إلا بعد الفحص
        if (!SPECIAL_SARF[w]) {
          suffix = w.slice(-1);
          w = w.slice(0, -1);
        }
      }
      return {
        stem: w,
        prefix: prefix,
        suffix: suffix,
        orig: orig
      };
    },
    /* ٦٫٠٣٫٣٢: الوزنُ من حركاتِ الكلمةِ لا من الحروفِ وحدَها:
       «كِتَابٌ» فِعَالٌ لا فَعَال، و«سَلَامٌ» فَعَالٌ لا فِعَال — والفرقُ حركةُ العين. */
    waznFromVowels: function waznFromVowels(vocal, rootPlain, rawWord) {
      var HARA = /[\u064B-\u0650\u0670]/;
      if (!vocal || !HARA.test(vocal)) return '';
      var bases = [],
        cur = '';
      for (var i = 0; i < vocal.length; i++) {
        var ch = vocal.charAt(i);
        if (/[\u064B-\u0652\u0670]/.test(ch)) {
          if (cur) bases[bases.length - 1].marks += ch;
          continue;
        }
        if (!/[\u0621-\u064A]/.test(ch)) continue;
        cur = ch;
        bases.push({
          base: ch,
          marks: ''
        });
      }
      var root = String(rootPlain || '').replace(/[\s\-]/g, '');
      if (bases.length < 3 || root.length !== 3) return '';
      /* ١٧٦: الشدّةُ في الكلمةِ المكتوبةِ نفسِها لا في صورةٍ منسوبةٍ إليها */
      if (/\u0651/.test(vocal) && !/[\u0651]/.test(String(rawWord == null ? vocal : rawWord))) {
        /* صورةٌ فيها شدّةٌ والكلمةُ بلا شدّة: ليست صورةَ هذه الكلمة */
        return '';
      }
      var ROOT_CH = {
        'ف': 'ف',
        'ع': 'ع',
        'ل': 'ل'
      };
      var marks = ['ف', 'ع', 'ل'];
      var ri = 0,
        out = '',
        mapped = 0;
      for (var b = 0; b < bases.length; b++) {
        var bs = bases[b].base;
        var want = root.charAt(ri);
        var same = bs === want || want === 'ء' && /[اأإآؤئ]/.test(bs) || bs === 'ا' && want === 'ء' || bs === 'ا' && (want === 'و' || want === 'ي') || bs === 'ى' && want === 'ي' || bs === 'ي' && want === 'ى';
        if (ri < 3 && same) {
          var _mk = bases[b].marks;
          if (!_mk) {
            /* ٦٫٠٣٫٣٢: الألفُ الطويلةُ في الأجوف: فتحةٌ إن كانَ فعلًا (نَامَ ⟶ فَعَلَ)، وسكونٌ إن كانَ اسمًا (بَابٌ ⟶ فَعْلٌ) */
            var _isNoun = /[\u064B-\u064D]/.test(vocal);
            /* ١٧٦: حرفٌ بلا حركةٍ في الوسط يُقدَّرُ مفتوحًا لا ساكنًا — والسكونُ لا يُختلَق */
            _mk = b === bases.length - 1 ? '' : bs === 'ا' || bs === 'ى' ? _isNoun ? '\u0652' : '\u064E' : '\u064E';
          }
          out += marks[ri] + _mk;
          ri++;
          mapped++;
        } else {
          out += bs + bases[b].marks;
        }
      }
      if (mapped < 3 || ri < 3) return '';
      var vowelled = 0;
      for (var q = 0; q < bases.length; q++) {
        if (/[\u064B-\u0650]/.test(bases[q].marks)) vowelled++;
      }
      /* ١٧٦: الشدّةُ تُغني عن حركةٍ ثانيةٍ — حرفٌ مشدَّدٌ بحركةٍ يكفي لضبطِ الوزن */
      if (vowelled < 2 && !/\u0651/.test(vocal)) return '';
      if (/\u0652$/.test(out)) out = out.slice(0, -1) + '\u064C';
      else if (!/[\u064B-\u0650\u0652]/.test(out.charAt(out.length - 1))) out += '\u064C';
      return out;
      return out;
    },
    /* ٦٫٠٣٫٣٢: صورةُ الكلمةِ مشكولةً من موسوعةِ فصيح — لضبطِ الوزنِ حينَ يكتبُها الطالبُ بلا تشكيل */
    vocalOf: function vocalOf(bare) {
      try {
        if (!this._vmap) {
          var m = {};
          var txt = JSON.stringify(window.FASEEH_CORPUS || {});
          var toks = txt.match(/[\u0621-\u064A\u064B-\u0652\u0670]{2,}/g) || [];
          for (var i = 0; i < toks.length; i++) {
            var t = toks[i];
            if (!/[\u064B-\u0650]/.test(t)) continue;
            var k = t.replace(/[\u064B-\u0652\u0670]/g, '');
            if (!m[k]) m[k] = t;
          }
          this._vmap = m;
        }
        return this._vmap[bare] || '';
      } catch (e) {
        return '';
      }
    },
    stripLight: function stripLight(word) {
      /* ٦٫٠٣٫٢٧: لا تُجرَّدِ اللواحقُ قبلَ عرضِ الكلمةِ كاملةً على القوالب؛
         تجريدُ «ان» من «استعان» جعلَها «استع» ففسدَ الوزنُ والجذر. */
      var w = normAr(word);
      if (w.startsWith('ال') && w.length > 3) w = w.slice(2);
      else if (w.length > 3 && 'وفبكل'.indexOf(w.charAt(0)) >= 0 && SPECIAL_SARF[w.slice(1)]) w = w.slice(1);
      return w;
    },
    /* ٦٫٠٣٫٢٧: الأجوفُ والناقصُ: الألفُ في الوسطِ أو الآخرِ ليست أصلًا في الجذر */
    fixHollowDefective: function fixHollowDefective(r1, r2, r3) {
      var self = this,
        note = '';
      if (r2 === 'ا' || r2 === 'ى' || r2 === 'و' || r2 === 'ي') {
        if (r2 !== 'و' && r2 !== 'ي') {
          var w = self.lookupRootInfo(r1 + 'و' + r3),
            y = self.lookupRootInfo(r1 + 'ي' + r3);
          r2 = w ? 'و' : y ? 'ي' : 'و';
          note = 'إعلالٌ بالقلبِ: أصلُ الألفِ ' + (w ? 'واوٌ' : y ? 'ياءٌ' : 'واوٌ أو ياءٌ') + ' تحرّكتْ وانفتحَ ما قبلَها فقُلبتْ ألفًا.';
        }
      }
      if (r3 === 'ا' || r3 === 'ى' || r3 === 'ي') {
        /* ٦٫٠٣٫٢٧: الألفُ الممدودةُ أصلُها واوٌ في الأكثرِ، والمقصورةُ أصلُها ياءٌ؛
           ويُقدَّمُ ما يُعرَفُ في المعجمِ على الترجيح. */
        var w2 = self.lookupRootInfo(r1 + r2 + 'و'),
          y2 = self.lookupRootInfo(r1 + r2 + 'ي');
        if (w2) {
          r3 = 'و';
          note = (note ? note + ' ' : '') + 'إعلالٌ بالقلبِ في لامِ الكلمةِ: أصلُها واوٌ.';
        } else if (y2) {
          r3 = 'ي';
          note = (note ? note + ' ' : '') + 'إعلالٌ بالقلبِ في لامِ الكلمةِ: أصلُها ياءٌ.';
        } else if (r3 === 'ا') {
          r3 = 'و';
          note = (note ? note + ' ' : '') + 'لامُ الكلمةِ مُرجَّحةٌ واوًا (الألفُ الممدودةُ أصلُها واوٌ في الأكثر).';
        } else if (r3 === 'ى') {
          r3 = 'ي';
          note = (note ? note + ' ' : '') + 'لامُ الكلمةِ مُرجَّحةٌ ياءً (المقصورةُ أصلُها ياءٌ في الأكثر).';
        }
      }
      return {
        r1: r1,
        r2: r2,
        r3: r3,
        note: note,
        likely: note.indexOf('مُرجَّحة') >= 0
      };
    },
    analyzeWord: function analyzeWord(rawWord) {
      var displayWord = String(rawWord || '').trim().replace(/[،؛؟.!«»"()]/g, '');
      var fullNorm = normAr(displayWord);
      if (!fullNorm) return null;

      // فحص الكلمات الخاصة ذات الإعلال والإبدال والقلب أولًا (سواء مع أل أو بدونها)
      var bareNoAl = fullNorm.startsWith('ال') && fullNorm.length > 3 ? fullNorm.slice(2) : fullNorm;
      if (SPECIAL_SARF[fullNorm] || SPECIAL_SARF[bareNoAl]) {
        var sp = SPECIAL_SARF[fullNorm] || SPECIAL_SARF[bareNoAl];
        var rootKey = sp.root.replace(/[\s\-]/g, '');
        var rootInfo = this.lookupRootInfo(rootKey);
        return {
          word: displayWord,
          stem: sp.word,
          conf: 'lexicon',
          root: sp.root,
          wazn: sp.wazn,
          type: sp.type,
          ilal: sp.ilal,
          originMeaning: rootInfo ? rootInfo.origin : 'أصلٌ عربيّ فصيح يدور معناه حول دلالة مادّته المعجمية.',
          derivatives: rootInfo && rootInfo.derivatives ? rootInfo.derivatives : null
        };
      }
      /* ٦٫٠٣٫٣٣: المصدرُ المؤنثُ من جدولِ المصادرِ المضبوطةِ — قبلَ كلِّ قالب */
      var _femWord = /[\u0629\u0647]$/.test(displayWord) && displayWord.length > 3;
      var _safe = MASDAR_SAFE[displayWord] || MASDAR_SAFE[normAr(displayWord)];
      if (_safe) {
        return {
          word: displayWord,
          stem: displayWord,
          conf: 'lexicon',
          root: _safe[0],
          wazn: _safe[1],
          type: 'مصدرٌ مؤنثٌ بالتاء — وزنُه مضبوطٌ في جدولِ المصادر',
          ilal: 'التاءُ المربوطةُ علامةُ تأنيثٍ في المصدر، لا حرفٌ من الجذر.',
          originMeaning: '',
          affixes: 'لا سوابقَ ولا لواحقَ إعرابيةً في هذا التحليل'
        };
      }
      /* 6.03.40: «إنس» و«إثم» و«إبل»: ثلاثيٌّ مبدوءٌ بهمزةِ كسرٍ ⟶ فِعْلٌ لا فَعْل */
      if (/^\u0625/.test(displayWord) && displayWord.length === 3) {
        var _im = normAr(displayWord);
        return {
          word: displayWord,
          stem: displayWord,
          conf: 'lexicon',
          root: '\u0623 - ' + _im.charAt(1) + ' - ' + _im.charAt(2),
          wazn: '\u0641\u0650\u0639\u0652\u0644\u064c',
          type: '\u0627\u0633\u0645 \u062b\u0644\u0627\u062b\u064a \u0645\u0628\u062f\u0648\u0621 \u0628\u0647\u0645\u0632\u0629 \u0643\u0633\u0631 \u0639\u0644\u0649 \u0641\u0639\u0644',
          ilal: '',
          originMeaning: '',
          affixes: ''
        };
      }
      if (/^\u0622/.test(displayWord) && displayWord.length === 3) {
        var _am = normAr(displayWord);
        return {
          word: displayWord,
          stem: displayWord,
          conf: 'lexicon',
          root: '\u0623 - ' + _am.charAt(1) + ' - ' + _am.charAt(2),
          wazn: '\u0641\u064e\u0627\u0639\u0650\u0644\u064c',
          type: '\u0627\u0633\u0645\u064f \u0641\u0627\u0639\u0644\u064d \u0645\u0646 \u00ab\u0623\u064e\u0646\u0650\u0633\u064e\u00bb\u060c \u0648\u0623\u0644\u0641\u064f\u0647 \u0645\u0645\u062f\u0648\u062f\u0629\u064c \u0632\u0627\u0626\u062f\u0629\u064c \u0639\u0644\u0649 \u0641\u064e\u0627\u0639\u0650\u0644',
          ilal: '',
          originMeaning: '',
          affixes: ''
        };
      }
      var _this$stripAffixes = this.stripAffixes(displayWord),
        stem = _this$stripAffixes.stem,
        prefix = _this$stripAffixes.prefix,
        suffix = _this$stripAffixes.suffix;
      if (SPECIAL_SARF[stem]) {
        var _sp = SPECIAL_SARF[stem];
        var _rootKey = _sp.root.replace(/[\s\-]/g, '');
        var _rootInfo = this.lookupRootInfo(_rootKey);
        return {
          word: displayWord,
          stem: _sp.word,
          conf: 'lexicon',
          affixes: (prefix ? "\u0633\u0627\u0628\u0642\u0629 (".concat(prefix, ") ") : '') + (suffix ? "\u0644\u0627\u062D\u0642\u0629 (".concat(suffix, ")") : ''),
          root: _sp.root,
          wazn: _sp.wazn,
          type: _sp.type,
          ilal: _sp.ilal,
          originMeaning: _rootInfo ? _rootInfo.origin : ''
        };
      }
      /* ٦٫٠٣٫٢٧: المضعَّفُ: «شدّ» و«تعلّم» تُطبَّعانِ بلا شدّةٍ فتصيرانِ «شد» و«تعلم» فتفسدُ القوالب */
      var shaddaAt = String(rawWord || '').indexOf('\u0651');
      var gWord = shaddaAt > 0 ? normAr(String(rawWord).replace(/\u0651/g, '')) : '';
      if (gWord) {
        var gPre = normAr(String(rawWord).slice(0, shaddaAt)).slice(-1);
        if (gWord.length === 2 && gWord.charAt(1) === gPre) {
          return {
            word: displayWord,
            stem: gWord,
            root: "".concat(gWord.charAt(0), " - ").concat(gPre, " - ").concat(gPre),
            wazn: 'فَعَلَ (مُدغَمُ العين)',
            type: 'ثلاثيٌّ مضعَّفُ العينِ أو اللامِ (أُدغِمتْ عينُه في لامِه)',
            ilal: 'أصلُه ' + gWord.charAt(0) + gPre + gPre + ' فأُدغِمتِ المِثلانِ فصارتِ الشدّةُ.',
            originMeaning: 'جذرٌ ثلاثيٌّ مضعَّفٌ تتفرّعُ منه المشتقّاتُ على القياس.',
            conf: 'pattern'
          };
        }
        if (gWord.length === 4 && gWord.charAt(0) === 'ت') {
          return {
            word: displayWord,
            stem: gWord,
            root: "".concat(gWord.charAt(1), " - ").concat(gWord.charAt(2), " - ").concat(gWord.charAt(3)),
            wazn: 'تَفَعَّلَ',
            type: 'فعلٌ ماضٍ خماسيٌّ مزيدٌ بالتاءِ والتضعيف، أو مصدرُه',
            ilal: 'التاءُ زائدةٌ، والعينُ مضعَّفةٌ أُدغِمتْ فيها اللامُ.',
            originMeaning: 'جذرٌ ثلاثيٌّ مضعَّفٌ على وزنِ تَفَعَّلَ.',
            conf: 'pattern'
          };
        }
      }
      /* ٦٫٠٣٫٢٧: تُعرَضُ الكلمةُ كاملةً على القوالبِ أوّلًا، ثم المقطوعُ سوابقُه ولواحقُه */
      var cands = [this.stripLight(displayWord)];
      if (stem && cands.indexOf(stem) < 0) cands.push(stem);
      for (var _i5 = 0, _MORPH_PATTERNS = MORPH_PATTERNS; _i5 < _MORPH_PATTERNS.length; _i5++) {
        var pat = _MORPH_PATTERNS[_i5];
        var m = null,
          usedStem = '';
        for (var _ci = 0; _ci < cands.length; _ci++) {
          m = cands[_ci].match(pat.re);
          if (m && m.length >= 4) {
            /* ٦٫٠٣٫٣٠: التجريدُ الذي يُنتِجُ جذرًا مُرجَّحًا تجريدٌ خاطئ — «سعادة» ⟶ «عادة» ⟶ ع-و-د
               و«س» أصلٌ لا سابقة. فإن لم يبقَ بعدَ التجريدِ جذرٌ صحيحٌ يُعرَفُ، رُدَّ الحرفُ أصلًا. */
            if (_ci > 0) {
              var _pre = this.fixHollowDefective(m[1], m[2], m[3]);
              if (_pre.likely && !this.lookupRootInfo(_pre.r1 + _pre.r2 + _pre.r3)) {
                m = null;
                continue;
              }
            }
            usedStem = cands[_ci];
            break;
          }
          m = null;
        }
        if (m && m.length >= 4) {
          var r1 = m[1],
            r2 = m[2],
            r3 = m[3];
          // معالجة الأجوف والناقص المحتمل
          var ilalNote = 'كلمة سالمة الأصول جارية على القياس الصرفي المطّرد.';
          if (r2 === 'ا') {
            var tryW = this.lookupRootInfo(r1 + 'و' + r3);
            var tryY = this.lookupRootInfo(r1 + 'ي' + r3);
            if (tryW) {
              r2 = 'و';
              ilalNote = 'إعلال بالقلب: أصل الألف واوٌ تحرّكت وانفتح ما قبلها فقُلبت ألفًا.';
            } else if (tryY) {
              r2 = 'ي';
              ilalNote = 'إعلال بالقلب: أصل الألف ياءٌ تحرّكت وانفتح ما قبلها فقُلبت ألفًا.';
            }
          }
          if (pat.wazn === 'فِعْلَانٌ') {
            r1 = '\u0623';
            r3 = m[2];
            r2 = m[1];
          }
          var _usedFull = usedStem === cands[0];
          var _hd = this.fixHollowDefective(r1, r2, r3);

          r1 = _hd.r1;
          r2 = _hd.r2;
          r3 = _hd.r3;
          if (_hd.note) ilalNote = _hd.note;
          /* ٦٫٠٣٫٣٠: الهمزةُ على الكرسيِّ حرفٌ من الجذر، لا الكرسيُّ: «سؤال» جذرُها س-أ-ل لا س-و-ل */
          var _rawW = String(rawWord || '');
          if (_rawW.indexOf('ؤ') >= 0) {
            if (r1 === 'و') r1 = 'ء'; else if (r2 === 'و') r2 = 'ء'; else if (r3 === 'و') r3 = 'ء';
          }
          if (_rawW.indexOf('ئ') >= 0) {
            if (r1 === 'ي') r1 = 'ء'; else if (r2 === 'ي') r2 = 'ء'; else if (r3 === 'ي') r3 = 'ء';
          }
          var _conf = _hd.likely ? 'likely' : 'pattern';
          /* ٦٫٠٣٫٣٠: قاعدةُ الشكّ: لا جذرَ قاطعًا لا يصحُّ في العربية — والتضعيفُ أو حرفُ العلّةِ غيرُ المعروفِ يُلزِمُ الوسم */
          var _rk3 = r1 + r2 + r3;
          /* ٦٫٠٣٫٣٦: بوّابةُ الجذر: لا يُعرَضُ جذرٌ لا يصحُّ في العربيةِ ولا وزنٌ لا يوافقُ نوعَ الكلمة */
          var _w0 = String(displayWord);
          var _rFirst = _rk3.charAt(0);
          var _badStart = _rFirst === 'ا' && !/^[\u0627\u0623\u0625\u0622]/.test(_w0) || _rFirst === 'و' && _w0.charAt(0) !== 'و' || _rFirst === 'ي' && _w0.charAt(0) !== 'ي';
          var _verbWazn = /^(يَفْعَلُ|اسْتَفْعَلَ|انْفَعَلَ|افْتَعَلَ|تَفَاعَلَ|تَفَعَّلَ|أَفْعَلَ|فَعَلَ)/.test(pat.wazn);
          var _nounish = /[\u0629\u0647]$/.test(_w0) || /^\u0645/.test(_w0);
          if (_badStart || _verbWazn && _nounish) {
            return {
              word: displayWord,
              stem: usedStem,
              conf: 'guess',
              root: 'لم أتبيَّنْ جذرَها بيقين',
              wazn: 'لم أتبيَّنْ وزنَها بيقين',
              type: 'لم يجتَزْ هذا التحليلُ بوّابةَ التحقّق (جذرٌ لا يصحُّ، أو وزنُ فعلٍ على اسم)',
              ilal: '',
              originMeaning: '',
              affixes: ''
            };
          }
          if (_rFirst === 'ا') _rk3 = '\u0623' + _rk3.slice(1);
          /* ٦٫٠٣٫٣٤: جذرٌ يبدأُ بألفٍ والكلمةُ لا تبدأُ بهمزةٍ = تجريدٌ خاطئ («مناقشة» ⟶ ا-ق-ش) */
          var _rootBlind = r1 === 'ا' && !/^[\u0627\u0623\u0625\u0622]/.test(displayWord);
          var _hasShadda = String(rawWord || '').indexOf('\u0651') >= 0;
          var _known = !!this.lookupRootInfo(_rk3);
          if (_rootBlind) _conf = 'guess';
          if (!_hasShadda && !/[وي]/.test(_rk3) && (r1 === r2 || r2 === r3 || r1 === r3)) _conf = 'guess';
          else if (/[وي]/.test(_rk3) && !_known && _conf !== 'guess') _conf = 'likely';
          /* ٦٫٠٣٫٣١: وزنٌ واحدٌ مُرجَّحٌ مع سببِه — لا قائمةُ أوزانٍ تُربِكُ الطالب */
          var _wazn = pat.wazn,
            _type = pat.type;
          if (pat.wazn === 'مَفْعَلٌ' && _hasShadda) {
            /* ١٧٦: الشدّةُ على العينِ = بابُ فَعَّلَ ⟶ مُفَعِّل، لا بابُ أَفْعَلَ ⟶ مُفْعِل */
            _wazn = 'مُفَعِّلٌ';
            _type = 'اسمُ فاعلٍ أو مفعولٍ من الثلاثيِّ المضعَّفِ (فَعَّلَ) على «مُفَعِّل» — والشدّةُ في عينِه تُثبِتُ ذلك؛ ولو كانَ اسمَ زمانٍ أو مكانٍ لكانَ «مَفْعَل»';
          } else if (pat.wazn === 'مَفْعَلٌ') {
            _type = 'اسمُ زمانٍ أو مكانٍ أو مصدرٌ ميميّ؛ ولو كانَ اسمَ فاعلٍ من الرباعيِّ لكانَ «مُفْعِلٌ»';
          } else if (pat.wazn === 'فَعْلٌ' && (_hd.note || r3 === 'و' || r3 === 'ي')) {
            _wazn = 'فَعَلَ';
            _type = 'فعلٌ ماضٍ أجوفُ أو ناقصٌ (حرفُ العلّةِ في الجذر)؛ وإن كانَ اسمًا فوزنُه «فَعْلٌ»';
          } else if (pat.wazn === 'فَعْلٌ') {
            _type = 'ثلاثيٌّ مجرّد: اسمٌ على «فَعْلٌ» أو «فِعْلٌ»، وفعلٌ على «فَعَلَ» — ولا يُقطَعُ بغيرِ قرينةٍ من الجملة';
          } else if (_femWord && pat.wazn.indexOf('\u0629') < 0) {
            /* ٦٫٠٣٫٣٣: لا يُعرَضُ على مصدرٍ مؤنثٍ وزنُ فعلٍ ولا وزنُ اسمِ فاعل */
            _wazn = 'لم أتبيَّنْ وزنَها بيقين';
            _conf = 'guess';
            _type = 'الكلمةُ مؤنثةٌ بالتاء، فوزنُها وزنُ مصدرٍ لا وزنُ فعلٍ ولا اسمِ فاعل — ولم أتبيَّنْه';
          } else if (pat.wazn === 'أَفْعَلَ') {
            _type = 'فعلٌ رباعيٌّ مزيدٌ بالهمزة (أَفْعَلَ يُفْعِلُ)؛ وقد يكونُ اسمَ تفضيلٍ على «أَفْعَل» في سياقِ المقارنة';
          }
          /* ٦٫٠٣٫٣٢: الوزنُ من حركاتِ الكلمةِ إن أمكنَ (منها أو من صورةِ الموسوعة) */
          try {
            var _bare = normAr(displayWord);
            var _vocal = /[\u064B-\u0650]/.test(String(rawWord || '')) ? String(rawWord) : this.vocalOf(displayWord) || this.vocalOf(_bare);
            var _cnt = function (t) {
              return String(t || '').replace(/[^\u0621-\u064A]/g, '').length;
            };
            var _shaddaRule = false; /* ١٧٦: لم تبقَ قاعدةٌ تمنعُ ضبطَ الوزنِ على الحركاتِ */
            var _wz = !_shaddaRule && _cnt(_vocal) === _cnt(displayWord) ? this.waznFromVowels(_vocal, _rk3, String(rawWord || '')) : '';
            /* ١٧٦: وزنُ الفعلِ يُختمُ بالفتحِ لا بتنوينِ الاسم */
            if (_wz && /^(فَعَلَ|فَعَّلَ|أَفْعَلَ|تَفَعَّلَ|تَفَاعَلَ|افْتَعَلَ|انْفَعَلَ|اسْتَفْعَلَ)/.test(String(pat.wazn || '')) && /\u064C$/.test(_wz)) {
              _wz = _wz.slice(0, -1) + '\u064E';
            }
            if (_wz) {
              _wazn = _wz;
              _type = (pat.type || '') + ' — والوزنُ مضبوطٌ على حركاتِ الكلمة';
            } else if (['فِعَالٌ', 'فَعَالٌ', 'فَعْلٌ', 'فَعَلَ', 'مَفْعَلٌ'].indexOf(_wazn) >= 0) {
              if (_conf !== 'guess') _conf = 'likely';
              _type = (pat.type || '') + ' · الحركةُ مُرجَّحةٌ لعدمِ التشكيل؛ ولو شكّلتَ الكلمةَ ضبطتُ الوزنَ على حركتِها';
            }
          } catch (e) {}
          var rKey = r1 + r2 + r3;
          var _rInfo = this.lookupRootInfo(rKey);
          return {
            word: displayWord,
            stem: usedStem,
            conf: _conf,
            affixes: _usedFull ? 'عُرِضتِ الكلمةُ كاملةً على قالبِها، فلا سوابقَ ولا لواحقَ إعرابيةً في هذا التحليل' : prefix || suffix ? [prefix && "\u0633\u0627\u0628\u0642\u0629: \xAB".concat(prefix, "\xBB"), suffix && "\u0644\u0627\u062D\u0642\u0629: \xAB".concat(suffix, "\xBB")].filter(Boolean).join(' • ') : 'مجرّدة من السوابق واللواحق الإعرابية',
            root: _rootBlind ? 'لم أتبيَّنْ جذرَها بيقين' : _rk3.split('').join(' - '),
            wazn: _wazn,
            type: _type,
            ilal: ilalNote,
            originMeaning: _rInfo ? _rInfo.origin : 'جذرٌ عربيّ ثلاثيّ تتفرّع منه المشتقات القياسية على سَنَن العرب.',
            derivatives: _rInfo && _rInfo.derivatives ? _rInfo.derivatives : null
          };
        }
      }

      // احتياطي للرباعي والأسماء المبنية والحروف
      var particles = {
        'في': 'حرف جرّ مبني على السكون يفيد الظرفية المكانية أو الزمانية.',
        'من': 'حرف جرّ مبني على السكون يفيد ابتداء الغاية أو التبعيض أو البيان.',
        'الي': 'حرف جرّ مبني على السكون يفيد انتهاء الغاية.',
        'علي': 'حرف جرّ مبني على السكون يفيد الاستعلاء الحقيقي أو المجازي.',
        'عن': 'حرف جرّ مبني على السكون يفيد المجاوزة والبدلية.',
        'ان': 'حرفٌ ناسخ مشبّه بالفعل (إنّ/أنّ) أو حرف مصدري ونصب (أنْ) أو حرف شرط جازم (إنْ) بحسب ضبطه وسياقه.',
        'كان': 'فعلٌ ماضٍ ناقص ناسخ من الجذر (ك - و - ن)، يرفع المبتدأ اسمًا له وينصب الخبر.',
        'لم': 'حرفُ نفيٍ وجزمٍ وقلبٍ يختصّ بالفعل المضارع فيقلب زمنه إلى الماضي.',
        'لن': 'حرفُ نفيٍ ونصبٍ واستقبالٍ يختصّ بالفعل المضارع.',
        'قد': 'حرف تحقيقٍ مع الماضي، وتقليلٍ أو توقّعٍ مع المضارع.',
        'لا': 'ترد نافيةً للجنس، أو ناهيةً جازمة، أو عاطفة، أو نافيةً للفعل بحسب السياق.',
        'ما': 'ترد استفهاميةً، أو موصولةً، أو شرطيةً جازمة، أو تعجبيةً، أو نافيةً حجازية عاملة عمل ليس!'
      };
      if (particles[fullNorm]) {
        return {
          word: displayWord,
          stem: displayWord,
          root: 'حرف / أداة معنًى (لا يدخله التصريف)',
          wazn: 'مبنيّ على حركته السماعية',
          type: 'من حروف المعاني وأدوات الربط والإسناد',
          ilal: particles[fullNorm],
          originMeaning: 'حروف المعاني وأسماء الإشارة والموصولات مبنيّةٌ لا يدخلها الميزان الصرفي عند جمهور الصرفيين.'
        };
      }
      var rGuess = stem.slice(0, 4).split('').join(' - ');
      var rInfo = this.lookupRootInfo(stem.slice(0, 4));
      return {
        word: displayWord,
        stem: stem,
        conf: 'guess',
        root: rGuess,
        wazn: stem.length === 4 ? 'فَعْلَلَ / فَعْلَلٌ (رباعي)' : 'صيغة اسمية معرَبة',
        type: stem.length === 4 ? 'مجرّد رباعي أو ملحق به' : 'اسم معرَب متصرّف',
        ilal: 'تُردّ حروف الزيادة (سألتمونيها) لمعرفة موضعه في المعجم.',
        originMeaning: rInfo ? rInfo.origin : 'لفظٌ يجري على أقيسة العربية في الإعراب والاشتقاق.'
      };
    }
  };

  /* ==========================================================
     3. المحرك النحوي والمعرب الآلي وكاشف اللحن (NahwEngine)
     ========================================================== */
  /* ١٫٢٠: هل تردُ العبارةُ كلماتٍ كاملةً في النصِّ المطبَّع؟ (لا داخلَ كلمةٍ أخرى) */
  function hasPhrase(normText, pattern) {
    var p = String(pattern || '').trim();
    if (!p) return false;
    var hay = ' ' + String(normText || '').trim() + ' ';
    return hay.indexOf(' ' + p + ' ') >= 0;
  }
  var INNA_SISTERS = new Set(['ان', 'كأن', 'كانما', 'لكن', 'ليت', 'لعل']);
  var KANA_SISTERS = new Set(['كان', 'اصبح', 'اضحي', 'امسي', 'ظل', 'بات', 'صار', 'ليس', 'مازال', 'مابرح']);
  var HARF_JARR = new Set(['من', 'الي', 'عن', 'علي', 'في', 'رب', 'حتي', 'منذ', 'مذ']);
  var JAWZIM = new Set(['لم', 'لما']);
  var NAWASIB = new Set(['لن', 'كي', 'لكي']);
  var NahwEngine = {
    // كشف الأخطاء النحوية والصرفية والأسلوبية في جملة المستخدم
    detectSyntaxAndStyleErrors: function detectSyntaxAndStyleErrors(text) {
      var clean = ' ' + normAr(text) + ' ';
      var findings = [];

      // 1. فحص موسوعة اللحن النحوي والأسلوبي
      if (CORPUS.LAHN_RULES) {
        var _iterator2 = _createForOfIteratorHelper(CORPUS.LAHN_RULES),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var rule = _step2.value;
            /* ١٫٢٠: مطابقةُ الكلماتِ الكاملة، لا الاحتواءُ داخلَ الكلمة.
               كان «سوا» يُطابِقُ داخلَ «سؤال» («سوال» بعد التطبيع) و«سواء»،
               فيُلصِقُ المحلّلُ تقويمًا لعبارةٍ لم يكتبها المستخدم. */
            if (hasPhrase(clean, normAr(rule.pattern))) {
              findings.push({
                said: rule.bad,
                fusha: rule.good,
                science: rule.science,
                why: rule.why
              });
            }
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }

      // 2. فحص علامات الإعراب الفرعية بالتحليل التركيبي الحيّ (جمع المذكر السالم، الأسماء الخمسة، الأفعال الخمسة)
      var tokens = normAr(text).split(' ').filter(Boolean);
      for (var i = 0; i < tokens.length - 1; i++) {
        var cur = tokens[i],
          nxt = tokens[i + 1];
        // أداةُ النسخِ الأصليةُ تُحفظُ في التصحيحِ — لا تُستبدَلُ بـ«إنَّ» دائمًا (تدقيقُ #9)
        var SISTER_LABEL = {
          'ان': 'إنَّ',
          'لكن': 'لكنَّ',
          'ليت': 'ليتَ',
          'لعل': 'لعلَّ'
        };
        var sisterOut = SISTER_LABEL[cur] || 'إنَّ';

        // إنّ + جمع مذكر سالم بالواو أو اسم من الأسماء الخمسة بالواو
        if ((cur === 'ان' || cur === 'لكن' || cur === 'ليت' || cur === 'لعل') && nxt.length >= 5) {
          if (nxt.endsWith('ون') && !['عيون', 'فنون', 'ظنون', 'سنون', 'قرون', 'شؤون', 'كون', 'لون', 'عون'].includes(nxt)) {
            var fixed = nxt.slice(0, -2) + 'ين';
            findings.push({
              said: cur + ' ' + nxt,
              fusha: sisterOut + ' ' + fixed,
              science: 'النحو (نصب اسم إنّ بالياء)',
              why: "\u0627\u0633\u0645 \xAB".concat(cur, "\xBB \u0645\u0646\u0635\u0648\u0628\u060C \u0648\u062C\u0645\u0639 \u0627\u0644\u0645\u0630\u0643\u0631 \u0627\u0644\u0633\u0627\u0644\u0645 \u064A\u064F\u0646\u0635\u0628 \u0628\u0627\u0644\u064A\u0627\u0621 \u0646\u064A\u0627\u0628\u0629\u064B \u0639\u0646 \u0627\u0644\u0641\u062A\u062D\u0629 \u0641\u0646\u0642\u0648\u0644: \xAB").concat(fixed, "\xBB!")
            });
          }
          if (['ابوك', 'اخوك', 'حموك', 'ذو'].includes(nxt)) {
            var _fixed = nxt === 'ذو' ? 'ذا' : nxt.replace('و', 'ا');
            findings.push({
              said: cur + ' ' + nxt,
              fusha: sisterOut + ' ' + _fixed,
              science: 'النحو (الأسماء الخمسة)',
              why: 'الأسماء الخمسة تُنصب بالألف نيابةً عن الفتحة (وتُرفع بالواو وتُجرّ بالياء)؛ واسم «إنّ» منصوب!'
            });
          }
        }

        // كان + جمع مذكر سالم بالياء في موضع الاسم المباشر
        if (KANA_SISTERS.has(cur) && nxt.length >= 5 && nxt.startsWith('ال') && nxt.endsWith('ين') && !['المساكين', 'الشياطين', 'البساتين', 'القوانين', 'الميادين', 'الرياحين'].includes(nxt)) {
          var _fixed2 = nxt.slice(0, -2) + 'ون';
          findings.push({
            said: cur + ' ' + nxt,
            fusha: cur + ' ' + _fixed2,
            science: 'النحو (رفع اسم كان بالواو)',
            why: "\u0627\u0633\u0645 \xAB".concat(cur, "\xBB \u0645\u0631\u0641\u0648\u0639\u060C \u0648\u062C\u0645\u0639 \u0627\u0644\u0645\u0630\u0643\u0631 \u0627\u0644\u0633\u0627\u0644\u0645 \u064A\u064F\u0631\u0641\u0639 \u0628\u0627\u0644\u0648\u0627\u0648 \u0641\u0646\u0642\u0648\u0644: \xAB").concat(_fixed2, "\xBB!")
          });
        }

        // حرف جر + جمع مذكر سالم بالواو أو اسم من الأسماء الخمسة بالواو/الألف
        if (HARF_JARR.has(cur)) {
          if (nxt.length >= 5 && nxt.endsWith('ون') && !['عيون', 'فنون', 'ظنون', 'قرون', 'شؤون', 'كون', 'لون'].includes(nxt)) {
            var _fixed3 = nxt.slice(0, -2) + 'ين';
            findings.push({
              said: cur + ' ' + nxt,
              fusha: cur + ' ' + _fixed3,
              science: 'النحو (الجرّ بالياء)',
              why: 'الاسم المجرور إذا كان جمع مذكر سالمًا يُجرّ بالياء نيابةً عن الكسرة!'
            });
          }
          if (['ابوك', 'اباك', 'اخوك', 'اخاك', 'ذو', 'ذا'].includes(nxt)) {
            var _fixed4 = nxt.startsWith('ذ') ? 'ذي' : nxt.replace(/[وا]/, 'ي');
            findings.push({
              said: cur + ' ' + nxt,
              fusha: cur + ' ' + _fixed4,
              science: 'النحو (جرّ الأسماء الخمسة)',
              why: "\u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u062E\u0645\u0633\u0629 \u062A\u064F\u062C\u0631\u0651 \u0628\u0627\u0644\u064A\u0627\u0621 \u0628\u0639\u062F \u062D\u0631\u0641 \u0627\u0644\u062C\u0631\u0651 \u0641\u0646\u0642\u0648\u0644: \xAB".concat(cur, " ").concat(_fixed4, "\xBB.")
            });
          }
        }

        // لم / لن + الأفعال الخمسة بثبوت النون (لم يذهبون ❌ -> لم يذهبوا ✅)
        if ((JAWZIM.has(cur) || NAWASIB.has(cur)) && /^[يت][^\s]{2,}ون$/.test(nxt)) {
          var stemV = nxt.slice(0, -2) + 'وا';
          var mode = JAWZIM.has(cur) ? 'مجزوم' : 'منصوب';
          findings.push({
            said: cur + ' ' + nxt,
            fusha: cur + ' ' + stemV,
            science: 'النحو (الأفعال الخمسة)',
            why: "\u0627\u0644\u0641\u0639\u0644 \u0627\u0644\u0645\u0636\u0627\u0631\u0639 \xAB".concat(nxt, "\xBB \u0645\u0646 \u0627\u0644\u0623\u0641\u0639\u0627\u0644 \u0627\u0644\u062E\u0645\u0633\u0629\u060C \u0648\u0647\u0648 \u0647\u0646\u0627 ").concat(mode, " \u0628\u0640 \xAB").concat(cur, "\xBB \u0648\u0639\u0644\u0627\u0645\u062A\u0647 \u062D\u0630\u0641 \u0627\u0644\u0646\u0648\u0646 \u0645\u0639 \u0648\u0636\u0639 \u0623\u0644\u0641 \u0627\u0644\u062A\u0641\u0631\u064A\u0642: \xAB").concat(stemV, "\xBB!")
          });
        }

        // لم + مضارع معتل الآخر دون حذف حرف العلة (لم يدعو / لم يرمي / لم يسعى)
        if (JAWZIM.has(cur) && ['يدعو', 'يرجو', 'يسمو', 'ينمو', 'يرمي', 'يمشي', 'يقضي', 'يبني', 'يسعي', 'يرضي', 'يخشي'].includes(nxt)) {
          var shortV = nxt.slice(0, -1);
          findings.push({
            said: cur + ' ' + nxt,
            fusha: cur + ' ' + shortV,
            science: 'النحو (جزم المعتلّ الآخر)',
            why: "\u0627\u0644\u0645\u0636\u0627\u0631\u0639 \u0627\u0644\u0645\u0639\u062A\u0644\u0651 \u0627\u0644\u0622\u062E\u0631 \u064A\u064F\u062C\u0632\u0645 \u0628\u062D\u0630\u0641 \u062D\u0631\u0641 \u0627\u0644\u0639\u0644\u0651\u0629 \u0645\u0646 \u0622\u062E\u0631\u0647 \u0641\u0646\u0642\u0648\u0644: \xAB".concat(cur, " ").concat(shortV, "\xBB!")
          });
        }
      }

      // تكرار كلما ... كلما
      var kullamaCount = (clean.match(/ كلما /g) || []).length;
      if (kullamaCount >= 2) {
        findings.push({
          said: 'كلّما ... كلّما ...',
          fusha: 'كلّما فعلتَ كذا، حَدَثَ كذا (دون تكرار كلّما)',
          science: 'النحو وأصول التراكيب',
          why: '«كُلَّمَا» أداة شرط غير جازمة تفيد التكرار، ولا تتكرّر في جواب الشرط في فصيح العرب (قال تعالى: كلّما دخل عليها زكريا المحراب وجد عندها رزقًا).'
        });
      }
      return findings;
    },
    // إعراب آلي تفصيلي للجمل العربية
    _irabLegacy: function _irabLegacy(rawSentence) {
      var words = String(rawSentence || '').trim().replace(/[،؛؟.!«»"]/g, '').split(/\s+/).filter(Boolean);
      if (!words.length) return [];
      var norms = words.map(normAr);
      var result = [];
      var state = 'START'; // START | AFTER_INNA | INNA_ISM_DONE | AFTER_KANA | KANA_ISM_DONE | AFTER_VERB | AFTER_SUBJ | AFTER_JARR | AFTER_JAZM | AFTER_NASB

      var isLikelyVerb = function isLikelyVerb(nw, idx) {
        if (HARF_JARR.has(nw) || INNA_SISTERS.has(nw) || KANA_SISTERS.has(nw) || JAWZIM.has(nw) || NAWASIB.has(nw)) return false;
        if (nw.startsWith('ال')) return false;
        if (idx === 0 && /^(است|ان|اجت|انت|ات|ت|ي|ن|اكتب|اقر|اصبر|اعلم|ذهب|قال|خرج|جاء|فاز|كتب|قرا|سافر|نهض|اشترك|تحدث)/.test(nw) && !['العلم', 'الكتاب', 'اللغه', 'الصدق', 'الانسان', 'انا', 'انت', 'نحن', 'هو', 'هي'].includes(nw)) return true;
        if (/^(يست|تست|ين|يت|تت|نست)/.test(nw)) return true;
        return false;
      };
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        var nw = norms[i];
        if (HARF_JARR.has(nw)) {
          result.push({
            word: w,
            irab: 'حرفُ جرٍّ مبنيٌّ لا محلَّ له من الإعراب.'
          });
          state = 'AFTER_JARR';
          continue;
        }
        if (state === 'AFTER_JARR') {
          var mamnu = /^(مساجد|مصابيح|مفاتيح|مدارس|قواعد|صحراء|علماء|فضلاء)$/.test(nw);
          result.push({
            word: w,
            irab: mamnu ? 'اسمٌ مجرورٌ بحرف الجرّ، وعلامة جرّه الفتحةُ نيابةً عن الكسرة لأنّه ممنوعٌ من الصرف (مجرد من أل والإضافة).' : 'اسمٌ مجرورٌ بحرف الجرّ، وعلامة جرّه الكسرة الظاهرة (أو الياء إن كان مثنًّى أو جمع مذكر سالمًا أو من الأسماء الخمسة).'
          });
          state = 'IDLE';
          continue;
        }
        if (JAWZIM.has(nw)) {
          result.push({
            word: w,
            irab: 'حرفُ نفيٍ وجزمٍ وقلبٍ مبنيٌّ على السكون لا محلَّ له من الإعراب.'
          });
          state = 'AFTER_JAZM';
          continue;
        }
        if (state === 'AFTER_JAZM') {
          result.push({
            word: w,
            irab: nw.endsWith('وا') ? 'فعلٌ مضارعٌ مجزوم، وعلامة جزمه حذفُ النون لأنّه من الأفعال الخمسة، وواو الجماعة ضميرٌ متّصل في محلّ رفع فاعل.' : 'فعلٌ مضارعٌ مجزوم، وعلامة جزمه السكون الظاهر (أو حذف حرف العلّة إن كان معتلّ الآخر).'
          });
          state = 'AFTER_VERB';
          continue;
        }
        if (NAWASIB.has(nw)) {
          result.push({
            word: w,
            irab: 'حرفُ نصبٍ واستقبالٍ مبنيٌّ على السكون لا محلَّ له من الإعراب.'
          });
          state = 'AFTER_NASB';
          continue;
        }
        if (state === 'AFTER_NASB') {
          result.push({
            word: w,
            irab: 'فعلٌ مضارعٌ منصوب، وعلامة نصبه الفتحة الظاهرة (أو حذف النون في الأفعال الخمسة).'
          });
          state = 'AFTER_VERB';
          continue;
        }
        if (INNA_SISTERS.has(nw)) {
          result.push({
            word: w,
            irab: 'حرفٌ ناسخٌ مشبّهٌ بالفعل، ينصب المبتدأ ويرفع الخبر، مبنيٌّ على الفتح.'
          });
          state = 'AFTER_INNA';
          continue;
        }
        if (state === 'AFTER_INNA') {
          result.push({
            word: w,
            irab: 'اسمُ الحرفِ الناسخِ منصوبٌ، وعلامة نصبه الفتحة الظاهرة (أو الياء/الألف في المعرَب بالحروف).'
          });
          state = 'INNA_ISM_DONE';
          continue;
        }
        if (state === 'INNA_ISM_DONE') {
          if (isLikelyVerb(nw, i)) {
            result.push({
              word: w,
              irab: 'فعلٌ مضارعٌ مرفوعٌ بالضمّة، والفاعل ضميرٌ مستتر، والجملة الفعلية في محلّ رفع خبر الحرف الناسخ!'
            });
            state = 'AFTER_SUBJ';
          } else {
            result.push({
              word: w,
              irab: 'خبرُ الحرفِ الناسخِ مرفوعٌ، وعلامة رفعه الضمّة الظاهرة.'
            });
            state = 'IDLE';
          }
          continue;
        }
        if (KANA_SISTERS.has(nw)) {
          result.push({
            word: w,
            irab: 'فعلٌ ماضٍ ناقصٌ ناسخٌ يرفع الاسم وينصب الخبر، مبنيٌّ على الفتح.'
          });
          state = 'AFTER_KANA';
          continue;
        }
        if (state === 'AFTER_KANA') {
          result.push({
            word: w,
            irab: 'اسمُ الفعلِ الناسخِ مرفوعٌ، وعلامة رفعه الضمّة الظاهرة (أو الواو في جمع المذكر السالم والأسماء الخمسة).'
          });
          state = 'KANA_ISM_DONE';
          continue;
        }
        if (state === 'KANA_ISM_DONE') {
          result.push({
            word: w,
            irab: 'خبرُ الفعلِ الناسخِ منصوبٌ، وعلامة نصبه الفتحة الظاهرة.'
          });
          state = 'IDLE';
          continue;
        }
        if (state === 'START') {
          if (isLikelyVerb(nw, i)) {
            result.push({
              word: w,
              irab: /^(ي|ت|ن)/.test(nw) ? 'فعلٌ مضارعٌ مرفوعٌ لتجرّده من الناصب والجازم، وعلامة رفعه الضمّة.' : 'فعلٌ ماضٍ (أو أمر) مبنيٌّ في صدارة الجملة الفعلية.'
            });
            state = 'AFTER_VERB';
          } else {
            result.push({
              word: w,
              irab: ['انا', 'انت', 'نحن', 'هو', 'هي', 'هذا', 'هذه', 'هؤلاء', 'من'].includes(nw) ? 'اسمٌ مبنيٌّ في محلِّ رفعٍ مبتدأ.' : 'مبتدأٌ مرفوعٌ بالابتداء، وعلامة رفعه الضمّة الظاهرة.'
            });
            state = 'AFTER_MUBTADA';
          }
          continue;
        }
        if (state === 'AFTER_MUBTADA') {
          if (isLikelyVerb(nw, i)) {
            result.push({
              word: w,
              irab: 'فعلٌ والفاعل مستتر، والجملة الفعلية في محلِّ رفعٍ خبرُ المبتدأ.'
            });
            state = 'AFTER_SUBJ';
          } else if (nw.startsWith('ال') && norms[i - 1] && norms[i - 1].startsWith('ال')) {
            result.push({
              word: w,
              irab: 'نعتٌ (صفةٌ) للمبتدأ مرفوعٌ مثله، وعلامة رفعه الضمّة.'
            });
          } else if (!nw.startsWith('ال') && norms[i - 1] && !norms[i - 1].startsWith('ال') && i === 1) {
            result.push({
              word: w,
              irab: 'خبرُ المبتدأ مرفوعٌ وعلامة رفعه الضمّة الظاهرة.'
            });
            state = 'IDLE';
          } else {
            result.push({
              word: w,
              irab: nw.startsWith('ال') ? 'مضافٌ إليه مجرورٌ بالكسرة (إن لم يتمّ المعنى) أو خبرٌ معرَّفٌ لإفادة القصر.' : 'خبرُ المبتدأ مرفوعٌ وعلامة رفعه الضمّة الظاهرة.'
            });
            if (!nw.startsWith('ال')) state = 'IDLE';
          }
          continue;
        }
        if (state === 'AFTER_VERB') {
          result.push({
            word: w,
            irab: 'فاعلٌ مرفوعٌ وعلامة رفعه الضمّة الظاهرة (أو مفعولٌ به منصوب إن كان الفاعل ضميرًا مستترًا في الفعل).'
          });
          state = 'AFTER_SUBJ';
          continue;
        }
        if (state === 'AFTER_SUBJ') {
          result.push({
            word: w,
            irab: nw.startsWith('ال') && norms[i - 1] && !norms[i - 1].startsWith('ال') ? 'مضافٌ إليه مجرورٌ بالكسرة الظاهرة (أو مفعولٌ به منصوب بالفتحة بحسب التعدّي).' : 'مفعولٌ به منصوبٌ (أو حالٌ/ظرفٌ منصوبٌ متمِّمٌ لمعنى الجملة الفعلية).'
          });
          state = 'IDLE';
          continue;
        }

        // بقية التوابع والمكملات
        if (nw === 'و' || w === 'وَ') {
          result.push({
            word: w,
            irab: 'واو العطف (أو الاستئناف) حرفٌ مبنيٌّ على الفتح.'
          });
        } else if (nw.startsWith('ال') && norms[i - 1] && !norms[i - 1].startsWith('ال')) {
          result.push({
            word: w,
            irab: 'مضافٌ إليه مجرورٌ وعلامة جرّه الكسرة الظاهرة.'
          });
        } else if (nw.startsWith('ال') && norms[i - 1] && norms[i - 1].startsWith('ال')) {
          result.push({
            word: w,
            irab: 'نعتٌ (صفة) تابعٌ لما قبله في إعرابه رفعًا أو نصبًا أو جرًّا.'
          });
        } else {
          result.push({
            word: w,
            irab: 'فضلةٌ متمِّمةٌ للمعنى (حالٌ، أو تمييزٌ، أو نعتٌ نكرةٌ تابعٌ لمنعوته).'
          });
        }
      }
      return result;
    },
    /* ==========================================================
       ١٧٦: مُعرِبٌ يعرفُ الجملةَ لا الكلمةَ وحدَها.
       كانَ المُعرِبُ القديمُ يُعرِبُ كلَّ كلمةٍ بمعزلٍ عن سياقِها، فيُخرِجُ «رأيتُ» مبتدأً
       و«يا» فعلًا مضارعًا و«رجلٌ» فضلةً. هذا يبني الجملةَ أوّلًا (اسميّةٌ/فعليّةٌ، ناسخٌ،
       شرطٌ، استفهامٌ، نداءٌ، شبهُ جملةٍ) ثمّ يُسنِدُ لكلِّ كلمةٍ وظيفتَها فيها.
       ========================================================== */
    parseSentenceIrab: function parseSentenceIrab(rawSentence) {
      try {
        return this._irabSentence(rawSentence);
      } catch (e) {
        try { return this._irabLegacy(rawSentence); } catch (e2) { return []; }
      }
    },
    _irabSentence: function _irabSentence(rawSentence) {
      var words = String(rawSentence || '').trim().replace(/[،؛؟!?.«»"':]/g, ' ').split(/\s+/).filter(Boolean);
      if (!words.length) return [];
      var n = words.length;
      var lowConf = false, _noMarks = 0;
      var b = [], nm = [], i;
      for (i = 0; i < n; i++) {
        b[i] = words[i].replace(/[\u064B-\u0652\u0670\u0640]/g, '');
        nm[i] = normAr(words[i]);
      }
      /* ---------- أدواتٌ مغلقةٌ: لا تُخفِيها القواعدُ ---------- */
      var JARR = { 'من': 1, 'إلى': 1, 'الى': 1, 'عن': 1, 'على': 1, 'علي': 1, 'في': 1, 'رب': 1, 'حتى': 1, 'حتي': 1, 'منذ': 1, 'مذ': 1, 'خلا': 1, 'عدا': 1 };
      var INNA = { 'إن': 1, 'أن': 1, 'كأن': 1, 'لكن': 1, 'ليت': 1, 'لعل': 1 };
      var KANA = { 'كان': 1, 'أصبح': 1, 'اضحى': 1, 'أضحى': 1, 'أمسى': 1, 'ظل': 1, 'بات': 1, 'صار': 1, 'ليس': 1 };
      var SHART_HARF = { 'إن': 1, 'لو': 1, 'لولا': 1, 'إذا': 1 };
      var SHART_ISM = { 'من': 1, 'ما': 1, 'مهما': 1, 'متى': 1, 'أينما': 1, 'حيثما': 1 };
      var IST_HARF = { 'هل': 1, 'أ': 1, 'ألا': 1 };
      var IST_ISM = { 'أين': 1, 'متى': 1, 'كيف': 1, 'ما': 1, 'ماذا': 1, 'من': 1, 'كم': 1, 'أي': 1 };
      var NIDA = { 'يا': 1, 'أيا': 1, 'هيا': 1 };
      var NAWASIB = { 'لن': 1, 'كي': 1, 'لكي': 1, 'إذن': 1 };
      var JAWZIM = { 'لم': 1, 'لما': 1 };
      var ZARF = { 'عند': 1, 'تحت': 1, 'فوق': 1, 'أمام': 1, 'خلف': 1, 'بين': 1, 'قبل': 1, 'بعد': 1, 'مع': 1, 'حول': 1, 'دون': 1, 'لدى': 1, 'وسط': 1 };
      var INTRANS = { 'جاء': 1, 'ذهب': 1, 'خرج': 1, 'عاد': 1, 'رجع': 1, 'سار': 1, 'حضر': 1, 'جلس': 1, 'قام': 1, 'انطلق': 1, 'سافر': 1, 'نهض': 1, 'برد': 1, 'وقف': 1, 'نام': 1, 'بقي': 1, 'اقبل': 1 };
      var TAMIYZ_VERB = { 'امتلا': 1, 'فاض': 1, 'ازداد': 1, 'طاب': 1, 'كفى': 1, 'زاد': 1, 'فاق': 1 };
      var MIQDAR = { 'رطل': 1, 'كيلو': 1, 'لتر': 1, 'متر': 1, 'ذراع': 1, 'صاع': 1, 'مد': 1, 'أوقية': 1, 'جرام': 1, 'طن': 1 };
      var ZAMAN = { 'يوم': 1, 'ليله': 1, 'ساعه': 1, 'اسبوع': 1, 'شهر': 1, 'سنه': 1, 'عام': 1, 'صباحا': 1, 'مساء': 1, 'ليلا': 1, 'ظهرا': 1, 'عصرا': 1, 'سحرا': 1, 'غدا': 1, 'اليوم': 1, 'امس': 1, 'الان': 1, 'حينا': 1, 'وقتا': 1, 'ابدا': 1, 'دائما': 1, 'قط': 1, 'عوضا': 1, 'فجرا': 1, 'ضحى': 1, 'بعدا': 1 };
      var DITRANS = { 'كسا': 1, 'منح': 1, 'ألبس': 1, 'ظن': 1, 'حسب': 1, 'جعل': 1, 'اتخذ': 1, 'أعطى': 1, 'اعطى': 1, 'اعطي': 1, 'أعطي': 1, 'منح': 1, 'كسا': 1, 'ألبس': 1, 'ظن': 1, 'حسب': 1, 'جعل': 1, 'اتخذ': 1, 'علم': 1, 'وجد': 1, 'رأى': 1 };
      var ADAD = { 'عشرون': 1, 'عشرين': 1, 'ثلاثون': 1, 'أربعون': 1, 'خمسون': 1, 'ستون': 1, 'سبعون': 1, 'ثمانون': 1, 'تسعون': 1, 'مئة': 1, 'مائة': 1, 'ألف': 1, 'مليون': 1, 'أحد': 1, 'ثلاثة': 1, 'أربعة': 1, 'خمسة': 1, 'ستة': 1, 'سبعة': 1, 'ثمانية': 1, 'تسعة': 1, 'عشرة': 1 };
      var NOUNISH = { 'هنا': 1, 'هناك': 1, 'كذا': 1, 'أنا': 1, 'اذا': 1, 'إذا': 1, 'نفس': 1, 'نوع': 1, 'نهر': 1, 'بيت': 1, 'تلميذ': 1, 'تراب': 1, 'نور': 1, 'نار': 1, 'ناس': 1, 'يد': 1, 'يوم': 1, 'نوم': 1, 'أب': 1, 'أخ': 1, 'اسم': 1, 'ابن': 1, 'امرؤ': 1, 'تاج': 1, 'تاب': 1, 'ناب': 1, 'ياء': 1, 'ناد': 1 };

      var PAST_LEX = { 'أكرم': 1, 'أكل': 1, 'أخذ': 1, 'أعطى': 1, 'نجح': 1, 'جلس': 1, 'سمع': 1, 'فهم': 1, 'فتح': 1, 'حفظ': 1, 'سافر': 1, 'لعب': 1, 'شرب': 1, 'ذهب': 1, 'خرج': 1, 'عاد': 1, 'جاء': 1, 'قال': 1, 'نام': 1, 'باع': 1, 'سار': 1, 'عاد': 1, 'رجع': 1, 'خرج': 1, 'ذهب': 1, 'كان': 1, 'ظل': 1, 'بات': 1, 'صار': 1, 'ليس': 1, 'أتى': 1, 'رأى': 1, 'مشى': 1, 'دعا': 1, 'نما': 1, 'فاز': 1, 'راع': 1, 'دام': 1, 'قام': 1, 'نام': 1, 'طاب': 1, 'فاض': 1, 'زاد': 1, 'كفى': 1, 'أخذ': 1, 'وجد': 1, 'حفظ': 1, 'فهم': 1, 'علم': 1, 'شرب': 1, 'أكل': 1, 'قرأ': 1, 'كتب': 1, 'سأل': 1 };
      var DEF_ART = function (w) { return /^ال/.test(w); };
      var hasTanwin = function (w) { return /[\u064B-\u064D]/.test(w); };
      var lastCh = function (w) { return w.charAt(w.length - 1); };
      var markOf = function (w) {
        var m = w.match(/[\u064B-\u0652]$/);
        return m ? m[0] : '';
      };
      var isMajhul = function (i) { return !!(b[i] && JARR[b[i]] && i > 0); };

      /* ---------- ١. تصنيفٌ أوّليّ ---------- */
      var kind = [], verbInfo = [];
      for (i = 0; i < n; i++) {
        var w = words[i], bb = b[i], nn = nm[i], k = 'noun';
        if (NIDA[bb]) k = 'nida';
        else if (JARR[bb]) k = 'jarr';
        else if (INNA[bb]) k = 'inna';
        else if (KANA[bb]) k = 'kana';
        else if (IST_HARF[bb]) k = 'istharf';
        else if (NAWASIB[bb]) k = 'nasib';
        else if (JAWZIM[bb]) k = 'jazim';
        else if (SHART_HARF[bb]) k = 'shart';
        else if (SHART_ISM[bb]) k = 'shartism';
        else if (IST_ISM[bb]) k = 'istism';
        else if (ZARF[bb] || /^(عند|تحت|فوق|أمام|خلف|بين|قبل|بعد|حول|دون|لدى|وسط|مع)(ي|ك|ه|ها|نا|كم|هم)$/.test(bb)) k = 'zarf';
        else if (/^(قد|لقد|س|سوف|الام|ألا|اما)$/.test(bb)) k = 'harf';
        kind[i] = k;
      }
      /* «إنْ» شرطٌ و«إنَّ» ناسخة — الشدّةُ تفصلُ بينهما، ومتى جُرِّدت فالفعلُ بعدَها يفصل */
      for (i = 0; i < n; i++) {
        if (b[i] === 'إن' || b[i] === 'أن') {
          if (/\u0651/.test(words[i])) kind[i] = 'inna';
          else if (/\u0652/.test(words[i])) kind[i] = 'shart';
          else kind[i] = (i + 1 < n && isVerbAt(i + 1)) ? 'shart' : 'inna';
        }
      }
      /* «من/ما» في أوّلِ الجملةِ قبلَ فعلٍ شرطٌ، وبعدَ اسمٍ حرفُ جرٍّ أو استفهام */
      for (i = 0; i < n; i++) {
        if ((b[i] === 'من' || b[i] === 'ما') && i === 0) {
          if (i + 1 < n && isVerbAt(i + 1)) kind[i] = 'shartism';
          else if (b[i] === 'ما') kind[i] = 'istism';
          else kind[i] = 'jarr';
        } else if (b[i] === 'من' && i > 0) {
          kind[i] = 'jarr';
        } else if (i === 0 && (b[i] === 'متى' || b[i] === 'أين' || b[i] === 'كيف')) {
          kind[i] = 'istism';
        }
      }
      /* «لن/لم» قبلَ الفعلِ، و«لا» الناهيةُ كذلك */
      function isVerbAt(idx) {
        if (idx >= n) return false;
        var w2 = words[idx], bb2 = b[idx];
        if (JARR[bb2] || INNA[bb2] || KANA[bb2] || NIDA[bb2] || IST_HARF[bb2] || SHART_HARF[bb2] || IST_ISM[bb2] || SHART_ISM[bb2] || NAWASIB[bb2] || JAWZIM[bb2]) return false;
        if (/^(قد|لقد|س|سوف|الام)$/.test(bb2)) return false;
        if (ADAD[bb2] || ADAD[String(bb2 || '').replace(/[هة]$/, '')]) return false;   /* الأعدادُ أسماءٌ */
        if (/^(الذي|التي|الذين|اللذان|اللتان|اللاتي|اللواتي)$/.test(bb2)) return false;  /* أسماءٌ موصولة */
        if (/^ال/.test(bb2)) return false;
        if (NOUNISH[bb2]) return false;
        if (hasTanwin(w2)) return false;                        /* التنوينُ علامةُ اسمٍ لا فعل */
        if (pronTail(idx)) return false;                        /* «أَخِي» و«كِتَابُهُ» أسماءٌ لا أفعال */
        if (/^[ويفتن]?ال/.test(bb2)) return false;
        if (/(ون|ين|ان)$/.test(bb2)) return false;              /* جمعٌ ومثنًّى */
        if (/(ك|ه|ها|هم|كم|نا)[\u064B-\u0652]?$/.test(w2) && bb2.length >= 3) return false; /* ضميرٌ متّصل */
        var prevBlock = false;
        if (idx > 0) {
          var pb = b[idx - 1];
          if (JARR[pb] || NIDA[pb] || INNA[pb] || KANA[pb] || ZARF[pb]) prevBlock = true;
        }
        if (PAST_LEX[bb2] && !prevBlock) return true;                 /* «ذهب» بلا حركاتٍ فعلٌ ماضٍ */
        if (/ا$/.test(bb2) && bb2.length === 3 && !prevBlock && !NOUNISH[bb2]) return true;  /* كسا · رمى · دعا */
        if (/ت$/.test(bb2) && idx === 0 && bb2.length >= 3 && !prevBlock) return true; /* «قرأت/رأيت» بلا حركات */
        if (/(تُ|تَ|تِ|تْ)$/.test(w2) && bb2.length >= 3) return true;
        if (/^(ي|ت|ن|أ)/.test(bb2) && bb2.length >= 3) {
          if (/^[\u064A\u062A\u0646\u0623][\u0621-\u064A]?\u0627[\u0621-\u064A]/.test(bb2) && !/[\u064B-\u0652]/.test(w2)) return false; /* ناجح/كاتب */
          return true;
        }
        /* ١٨٠: «لِأَفْهَمَ» — لامُ التعليلِ + مضارع */
        if (/^ل[يتنأ]/.test(bb2) && bb2.length >= 4 && !/[واى]$/.test(bb2) && !/(تُ|تَ|تِ)$/.test(w2) && !prevBlock) return true;
        if (/[\u064E]$/.test(w2) && bb2.length >= 3 && !prevBlock) return true;
        if (/ى$/.test(bb2) && bb2.length >= 3) return true;
        if (/[\u0652]$/.test(w2) && bb2.length >= 3) return true;
        return false;
      }
      function verbKindAt(idx) {
        if (!isVerbAt(idx)) return null;
        var w2 = words[idx], bb2 = b[idx], pron = null;
        if (/(تُ|تَ|تِ|تْ)$/.test(w2) && bb2.length >= 3) pron = 'ت';
        else if (/ت$/.test(bb2) && bb2.length >= 3 && !NOUNISH[bb2]) pron = 'ت';   /* «قرأت» بلا حركات */
        else if (/نا$/.test(bb2) && bb2.length >= 4 && /[\u064E\u0652]$/.test(w2)) pron = 'نا';
        else if (/وا$/.test(bb2) && bb2.length >= 4) pron = 'وا';
        var kd;
        var _prevNasib = idx > 0 && (kind[idx - 1] === 'nasib' || kind[idx - 1] === 'jazim');
        if (/^ل[يتنأ]/.test(bb2) && bb2.length >= 4 && !/(تُ|تَ|تِ)$/.test(w2)) return { kind: 'present', pron: null };  /* لِأَفْهَمَ */
        if (_prevNasib) kd = 'present';                                /* لن/لم تُغيِّر نوعَه */
        else if (pron) kd = 'past';                                        /* تاءُ الفاعلِ لا تلحقُ المضارع */
        else if (/[\u064E]$/.test(w2) && !hasTanwin(w2)) kd = 'past';  /* «نجحَ» ماضٍ لا مضارع */
        else if (/ى$/.test(bb2) && bb2.length >= 3) kd = 'past';
        else if (/^(ي|ت|ن|أ)/.test(bb2) && bb2.length >= 3) kd = 'present';
        else if (/^ل[يتنأ]/.test(bb2) && bb2.length >= 4 && !/(تُ|تَ|تِ)$/.test(w2)) kd = 'present';
        else if (/[\u0652]$/.test(w2)) kd = 'imperative';
        else kd = 'past';
        return { kind: kd, pron: pron };
      }
      /* ---------- ٢. أدواتُ النصبِ والجزمِ تُحدِّدُ حالةَ الفعلِ التالي ---------- */
      var verbState = [];
      for (i = 0; i < n; i++) {
        if (isVerbAt(i)) {
          verbInfo[i] = verbKindAt(i);
          verbState[i] = '';
          var pv = i - 1;
          while (pv >= 0 && (kind[pv] === 'istharf' || kind[pv] === 'nida')) pv--;
          if (/^ل[يتنأ]/.test(b[i]) && b[i].length >= 4) verbState[i] = 'منصوب';
          else if (pv >= 0 && kind[pv] === 'nasib') verbState[i] = 'منصوب';
          else if (pv >= 0 && kind[pv] === 'jazim') verbState[i] = 'مجزوم';
        }
      }
      /* جوابُ الشرطِ وجزاؤه: بعدَ فعلِ الشرطِ فعلٌ آخرُ مجزومٌ أو مرفوع */
      var shartStart = -1;
      for (i = 0; i < n; i++) { if (kind[i] === 'shart' || kind[i] === 'shartism') { shartStart = i; break; } }
      if (shartStart >= 0) {
        var firstVerb = -1, secondVerb = -1;
        for (i = shartStart + 1; i < n; i++) {
          if (isVerbAt(i)) { if (firstVerb < 0) firstVerb = i; else if (secondVerb < 0) secondVerb = i; }
        }
        if (firstVerb >= 0 && verbInfo[firstVerb] && verbInfo[firstVerb].kind === 'present') verbState[firstVerb] = 'مجزوم';
        if (secondVerb >= 0 && verbInfo[secondVerb] && verbInfo[secondVerb].kind === 'present') verbState[secondVerb] = 'مجزوم';
      }

      /* ---------- ٢ب. بوّابةُ الثقة: لا يُعرَضُ إعرابٌ لتركيبٍ لم يعدُ مجموعةَ القياس ---------- */
      var _lowWhy = [];
      for (i = 0; i < n; i++) {
        if (/^(الذي|التي|الذين|اللذان|اللتان|اللاتي|اللواتي)$/.test(b[i])) _lowWhy.push('اسم موصول');
        if (/^(ثلاثة|أربعة|خمسة|ستة|سبعة|ثمانية|تسعة|عشرة)$/.test(b[i])) _lowWhy.push('عدد');
        if (/^(لولا|إلا|كم|أيها|أيتها|حيث|إذ)$/.test(b[i])) _lowWhy.push('أداة خارج الأنماط');
      }
      if (b[0] === 'ما' && /^أ(جمل|حسن|كبر|عظم|كرم|روع)/.test(b[1] || '')) _lowWhy.push('أسلوب تعجّب');
      var _nVerbs = 0, _mansub = [];
      for (i = 0; i < n; i++) { if (isVerbAt(i)) _nVerbs++; if (caseGuess(i) === 'منصوب' && !ZAMAN[nm[i]] && !ZAMAN[b[i]]) _mansub.push(i); }
      var _ditr = false;
      for (i = 0; i < n; i++) if (DITRANS[nm[i]] || DITRANS[String(nm[i] || '').replace(/(ت|نا|وا)$/, '')]) _ditr = true;
      if (_nVerbs === 1 && _mansub.length >= 2 && !_ditr) {
        var _stateful = _mansub.filter(function (q) { return /^(مُ|م|ال)?(فاعل|مفتعل|مفعول|فعيل)/.test(b[q]); });
        if (_mansub.length - _stateful.length >= 2) _lowWhy.push('مفعولان لفعلٍ واحد');
      }
      for (i = 0; i < n; i++) {
        if (!/[\u064B-\u0652]/.test(words[i])) _noMarks++;
        if (/^[\u0621-\u064A]\u064F/.test(words[i]) && /[\u064E]$/.test(words[i])) _lowWhy.push('صيغةُ مبنيٍّ للمجهول');  /* كُتِبَ */
      }
      if (b[0] === 'لا' && n > 1 && !isVerbAt(1)) _lowWhy.push('لا النافية للجنس');

      if (_noMarks > 0) _lowWhy.push('نصٌّ بلا تشكيل: الحركةُ لا تُقرأ، والحكمُ بالتخمين');
      if (_lowWhy.length) lowConf = true;

      /* ---------- ٣. بناءُ الجملة ---------- */
      var role = [], txt = [], used = [];
      var innaWord = 'إن', kanaWord = 'كان';
      function put(idx, r, t) { role[idx] = r; txt[idx] = t; used[idx] = 1; }
      var CASE_MARK = { 'مرفوع': 'الضمّةُ', 'منصوب': 'الفتحةُ', 'مجرور': 'الكسرةُ', 'مجزوم': 'السكونُ' };
      function caseEnding(idx, cs) {
        var bb = b[idx];
        var twn = hasTanwin(words[idx]);
        if (!twn && /ون$/.test(bb)) return 'وعلامةُ رفعِه الواوُ لأنه جمعُ مذكرٍ سالم.';
        if (twn) return 'وعلامةُ ' + (cs === 'مرفوع' ? 'رفعِه الضمّةُ' : cs === 'منصوب' ? 'نصبِه الفتحةُ' : cs === 'مجرور' ? 'جرِّه الكسرةُ' : 'جزمِه السكونُ') + '.';
        if (/ين$/.test(bb) && cs === 'مجرور') return 'وعلامةُ جرِّه الياءُ لأنه جمعُ مذكرٍ سالم.';
        if (/ين$/.test(bb) && cs === 'منصوب') return 'وعلامةُ نصبِه الياءُ لأنه جمعُ مذكرٍ سالم.';
        if (/ان$/.test(bb)) return 'وعلامةُ رفعِه الألفُ لأنه مثنًّى.';
        if (/ين$/.test(bb)) return 'وعلامةُ جرِّه الياءُ لأنه مثنًّى.';
        if (cs === 'مرفوع' && /[\u064C]$/.test(words[idx])) return 'وعلامةُ رفعِه الضمّةُ.';
        if (cs === 'منصوب' && /[\u064B]$/.test(words[idx])) return 'وعلامةُ نصبِه الفتحةُ.';
        if (cs === 'مجرور' && /[\u064D]$/.test(words[idx])) return 'وعلامةُ جرِّه الكسرةُ.';
        return 'وعلامةُ ' + (cs === 'مرفوع' ? 'رفعِه الضمّةُ' : cs === 'منصوب' ? 'نصبِه الفتحةُ' : cs === 'مجرور' ? 'جرِّه الكسرةُ' : 'جزمِه السكونُ') + '.';
      }
      function verbText(idx) {
        var v = verbInfo[idx], st = verbState[idx];
        if (!v) return 'فعلٌ.';
        if (v.kind === 'past') {
          var t = 'فعلٌ ماضٍ مبنيٌّ على الفتحِ لا محلَّ له من الإعراب.';
          if (v.pron === 'ت') t = 'فعلٌ ماضٍ مبنيٌّ على السكونِ لاتّصالِه بتاءِ الفاعل، والتاءُ ضميرٌ متّصلٌ في محلِّ رفعِ فاعل.';
          else if (v.pron === 'نا') t = 'فعلٌ ماضٍ مبنيٌّ على السكونِ لاتّصالِه بنا الفاعلين، و«نا» ضميرٌ متّصلٌ في محلِّ رفعِ فاعل.';
          else if (v.pron === 'وا') t = 'فعلٌ ماضٍ مبنيٌّ على الضمِّ لاتّصالِه بواوِ الجماعة، والواوُ ضميرٌ متّصلٌ في محلِّ رفعِ فاعل.';
          return t;
        }
        if (v.kind === 'imperative') return 'فعلُ أمرٍ مبنيٌّ على السكونِ لا محلَّ له من الإعراب.';
        if (st === 'مجزوم') return 'فعلٌ مضارعٌ مجزومٌ وعلامةُ جزمِه السكونُ.';
        if (st === 'منصوب') return 'فعلٌ مضارعٌ منصوبٌ وعلامةُ نصبِه الفتحةُ.';
        return 'فعلٌ مضارعٌ مرفوعٌ وعلامةُ رفعِه الضمّةُ.';
      }
      function nounText(idx, r, cs) {
        switch (r) {
          case 'مبتدأ': return 'مبتدأٌ مرفوعٌ ' + caseEnding(idx, 'مرفوع');
          case 'خبر': return 'خبرٌ مرفوعٌ ' + caseEnding(idx, 'مرفوع');
          case 'فاعل': return 'فاعلٌ مرفوعٌ ' + (/^(الذي|التي|الذين|اللذان|اللتان)$/.test(b[idx]) ? 'مبنيٌّ على ما فيه من حركةٍ في محلِّ رفع.' : caseEnding(idx, 'مرفوع'));
          case 'مفعول': return 'مفعولٌ به منصوبٌ ' + caseEnding(idx, 'منصوب');
          case 'مجرور': return 'اسمٌ مجرورٌ ' + caseEnding(idx, 'مجرور');
          case 'حال': return 'حالٌ منصوبٌ ' + caseEnding(idx, 'منصوب');
          case 'تمييز': return 'تمييزٌ منصوبٌ ' + caseEnding(idx, 'منصوب');
          case 'نعت': return 'نعتٌ ' + (cs || 'مرفوع') + 'ٌ تابعٌ لما قبلَه في إعرابِه ' + caseEnding(idx, cs || 'مرفوع');
          case 'مضاف': return 'مضافٌ إليه مجرورٌ ' + caseEnding(idx, 'مجرور');
          case 'منادى': return 'منادى منصوبٌ ' + caseEnding(idx, 'منصوب') + ' وهو مضاف.';
          case 'ظرف': return 'ظرفُ مكانٍ منصوبٌ ' + caseEnding(idx, 'منصوب');
          case 'اسم إن': return 'اسمُ «' + innaWord + '» منصوبٌ ' + caseEnding(idx, 'منصوب');
          case 'خبر إن': return 'خبرُ «' + innaWord + '» مرفوعٌ ' + caseEnding(idx, 'مرفوع');
          case 'اسم كان': return 'اسمُ «' + kanaWord + '» مرفوعٌ ' + caseEnding(idx, 'مرفوع');
          case 'خبر كان': return 'خبرُ «' + kanaWord + '» منصوبٌ ' + caseEnding(idx, 'منصوب');
          default: return 'اسمٌ ' + (cs || 'مرفوع') + '.';
        }
      }
      function mergedPrep(idx) {
        var bb = b[idx];
        if (!/^(بال|كال|لل|فال|وال|ولل|بالل)/.test(bb)) return null;
        if (bb.replace(/[^\u0621-\u064A]/g, '').length < 4) return null;
        return bb.charAt(0);
      }
      function pronTail(idx) {
        var w2 = String(words[idx] || '').replace(/[\u064B-\u0652\u0670]/g, '');
        if (/^[لفوكب]?[يتنأ][\u0621-\u064A]{2,}$/.test(w2)) return null;   /* صورةُ فعلٍ مضارع */
        var m = w2.match(/(ها|هم|هن|كما|كم|نا|ه|ك|ي)$/);
        if (!m) return null;
        var stem = w2.slice(0, w2.length - m[1].length).replace(/[\u064B-\u0652\u0670]/g, '');
        if (stem.replace(/[^\u0621-\u064A]/g, '').length < 2) return null;
        if (/^(الذي|التي|الذين|الي|في|علي|الي|هي|هو|ما|لا|ان|من|قد|قد)$/.test(stem)) return null;
        return m[1];
      }
      function caseGuess(idx) {
        var w2 = words[idx], bb = b[idx];
        if (/ون$/.test(bb)) return 'مرفوع';
        if (/ين$/.test(bb)) return 'منصوب';
        if (/ان$/.test(bb)) return 'مرفوع';
        if (/[\u064C]/.test(w2)) return 'مرفوع';
        if (/[\u064B]/.test(w2)) return 'منصوب';
        if (/[\u064D]/.test(w2)) return 'مجرور';
        var m = markOf(w2);
        if (m === '\u064C') return 'مرفوع';
        if (m === '\u064B') return 'منصوب';
        if (m === '\u064D') return 'مجرور';
        if (m === '\u064F') return 'مرفوع';
        if (m === '\u064E') return 'منصوب';
        if (m === '\u0650') return 'مجرور';
        return '';
      }
      function isAdjectiveLike(idx) {
        var bb = b[idx];
        return /^(مُ|م|ال)?(فاعل|مفتعل|مفعل|فعيل|فعلان)/.test(bb) || /^(كريم|جميل|كبير|صغير|واسع|نشيط|مجتهد|فاضل|مفيد|مسرور|منتصر|واقف|مسرع|بارد|عائد|صابر|حاضر|جديد|قديم|طويل|قصير|سعيد|حزين)/.test(bb);
      }

      /* --- أ. الشرط --- */
      if (shartStart >= 0) {
        put(shartStart, 'شرط', kind[shartStart] === 'shartism' ? 'اسمُ شرطٍ مبنيٌّ في محلِّ رفعِ مبتدأ.' : 'حرفُ شرطٍ مبنيٌّ لا محلَّ له من الإعراب.');
        var clauseNeedSubject = [];
        var lastVerb = -1;
        for (i = shartStart + 1; i < n; i++) {
          if (used[i]) continue;
          if (isVerbAt(i)) {
            put(i, 'فعل', verbText(i));
            lastVerb = i;
            clauseNeedSubject[i] = !(verbInfo[i] && verbInfo[i].pron);
          } else if (lastVerb >= 0 && clauseNeedSubject[lastVerb] && !used[i] && kind[i] !== 'jarr' && kind[i] !== 'zarf') {
            if (caseGuess(i) === 'منصوب') { put(i, 'مفعول', nounText(i, 'مفعول')); }
            else { put(i, 'فاعل', nounText(i, 'فاعل')); clauseNeedSubject[lastVerb] = false; }
          } else if (kind[i] === 'jarr') {
            put(i, 'حرف جر', 'حرفُ جرٍّ مبنيٌّ لا محلَّ له من الإعراب.');
          } else if (kind[i] === 'zarf') {
            put(i, 'ظرف', nounText(i, 'ظرف'));
          } else {
            var cg = caseGuess(i);
            put(i, cg === 'منصوب' ? 'مفعول' : 'فاعل', nounText(i, cg === 'منصوب' ? 'مفعول' : 'فاعل'));
          }
        }
        for (i = 0; i < n; i++) if (!used[i]) put(i, 'مفعول', nounText(i, 'مفعول'));
        return result(words, role, txt);
      }

      /* --- ب. النداء --- */
      if (kind[0] === 'nida') {
        put(0, 'نداء', 'حرفُ نداءٍ مبنيٌّ لا محلَّ له من الإعراب.');
        if (n > 1 && !isVerbAt(1)) {
          var _mudaf = (n > 2 && !isVerbAt(2) && kind[2] !== 'jarr');
          if (_mudaf) { put(1, 'منادى', nounText(1, 'منادى')); put(2, 'مضاف', nounText(2, 'مضاف')); }
          else put(1, 'منادى مرفوع', 'منادى مبنيٌّ على الضمِّ في محلِّ نصبٍ لأنه علمٌ مفرد.');
        }
        for (i = 1; i < n; i++) {
          if (used[i]) continue;
          if (isVerbAt(i)) put(i, 'فعل', verbText(i));
          else if (kind[i] === 'jarr') put(i, 'حرف جر', 'حرفُ جرٍّ مبنيٌّ لا محلَّ له من الإعراب.');
          else put(i, 'فاعل', nounText(i, 'فاعل'));
        }
        return result(words, role, txt);
      }

      /* --- ج. الاستفهام --- */
      var istIdx = -1;
      for (i = 0; i < n; i++) { if (kind[i] === 'istharf' || kind[i] === 'istism') { istIdx = i; break; } }
      if (istIdx === 0) {
        if (kind[0] === 'istharf') {
          put(0, 'استفهام', 'حرفُ استفهامٍ مبنيٌّ لا محلَّ له من الإعراب.');
        } else {
          put(0, 'استفهام', 'اسمُ استفهامٍ مبنيٌّ' + (b[0] === 'ما' ? ' في محلِّ رفعِ مبتدأ.' : ' في محلِّ نصبِ ظرفٍ أو خبرٍ مقدَّم.'));
        }
        var rest = n - 1;
        if (rest > 0) {
          if (isVerbAt(1)) {
            /* جملةٌ فعليّةٌ بعدَ الاستفهام */
            var lv = -1, needSub = false;
            for (i = 1; i < n; i++) {
              if (used[i]) continue;
              if (isVerbAt(i)) { put(i, 'فعل', verbText(i)); lv = i; needSub = !(verbInfo[i] && verbInfo[i].pron); }
              else if (kind[i] === 'jarr') put(i, 'حرف جر', 'حرفُ جرٍّ مبنيٌّ لا محلَّ له من الإعراب.');
              else if (needSub) { put(i, 'فاعل', nounText(i, 'فاعل')); needSub = false; }
              else {
                var cg2 = caseGuess(i);
                put(i, cg2 === 'منصوب' ? 'مفعول' : 'فاعل', nounText(i, cg2 === 'منصوب' ? 'مفعول' : 'فاعل'));
              }
            }
          } else if (b[0] === 'ما') {
            put(1, 'خبر', nounText(1, 'خبر'));
            for (i = 2; i < n; i++) if (!used[i]) put(i, 'مضاف', nounText(i, 'مضاف'));
          } else {
            put(1, 'مبتدأ', nounText(1, 'مبتدأ'));
            for (i = 2; i < n; i++) if (!used[i]) put(i, 'خبر', nounText(i, 'خبر'));
          }
        }
        return result(words, role, txt);
      }

      /* --- د. الناسخُ الحرفيُّ في أوّلِ الجملة --- */
      if (kind[0] === 'inna') {
        innaWord = b[0];
        put(0, 'ناسخ', 'حرفٌ ناسخٌ مبنيٌّ لا محلَّ له من الإعراب.');
        var ismIdx = -1, khabarIdx = -1;
        for (i = 1; i < n; i++) { if (!used[i] && kind[i] !== 'jarr' && !isVerbAt(i)) { ismIdx = i; break; } }
        if (ismIdx >= 0) {
          put(ismIdx, 'اسم إن', nounText(ismIdx, 'اسم إن'));
          for (i = ismIdx + 1; i < n; i++) { if (!used[i] && kind[i] !== 'jarr') { khabarIdx = i; break; } }
          if (khabarIdx >= 0) put(khabarIdx, 'خبر إن', nounText(khabarIdx, 'خبر إن'));
        }
        for (i = 1; i < n; i++) {
          if (used[i]) continue;
          if (kind[i] === 'jarr') put(i, 'حرف جر', 'حرفُ جرٍّ مبنيٌّ لا محلَّ له من الإعراب.');
          else if (isVerbAt(i)) put(i, 'فعل', verbText(i));
          else put(i, 'خبر إن', nounText(i, 'خبر إن'));
        }
        return result(words, role, txt);
      }

      /* --- هـ. كان وأخواتها --- */
      if (kind[0] === 'kana') {
        kanaWord = b[0];
        put(0, 'ناسخ', 'فعلٌ ناسخٌ ناقصٌ يرفعُ الاسمَ وينصبُ الخبر.');
        var kIsm = -1, kKhab = -1;
        for (i = 1; i < n; i++) { if (!used[i] && kind[i] !== 'jarr' && !isVerbAt(i)) { kIsm = i; break; } }
        if (kIsm >= 0) {
          put(kIsm, 'اسم كان', nounText(kIsm, 'اسم كان'));
          for (i = kIsm + 1; i < n; i++) { if (!used[i] && kind[i] !== 'jarr') { kKhab = i; break; } }
          if (kKhab >= 0) put(kKhab, 'خبر كان', nounText(kKhab, 'خبر كان'));
        }
        for (i = 1; i < n; i++) {
          if (used[i]) continue;
          if (kind[i] === 'jarr') put(i, 'حرف جر', 'حرفُ جرٍّ مبنيٌّ لا محلَّ له من الإعراب.');
          else if (isVerbAt(i)) put(i, 'فعل', verbText(i));
          else put(i, 'خبر كان', nounText(i, 'خبر كان'));
        }
        return result(words, role, txt);
      }

      /* --- و. شبهُ الجملةِ في الأوّل (جارٌ ومجرورٌ أو ظرف) --- */
      var startsWithShibh = (kind[0] === 'jarr') || (kind[0] === 'zarf');
      if (startsWithShibh) {
        var nominal = -1;
        for (i = 0; i < n; i++) {
          if (kind[i] === 'jarr') { put(i, 'حرف جر', 'حرفُ جرٍّ مبنيٌّ لا محلَّ له من الإعراب.'); continue; }
          if (kind[i] === 'zarf') { put(i, 'ظرف', nounText(i, 'ظرف')); continue; }
          if (i > 0 && used[i - 1] && (role[i - 1] === 'حرف جر')) { put(i, 'مجرور', nounText(i, 'مجرور')); continue; }
          if (i > 1 && role[i - 1] === 'مجرور' && DEF_ART(b[i]) && DEF_ART(b[i - 1])) { put(i, 'نعت', nounText(i, 'نعت', 'مجرور')); continue; }
          if (i > 1 && role[i - 1] === 'نعت' && DEF_ART(b[i]) && DEF_ART(b[i - 1])) { put(i, 'نعت', nounText(i, 'نعت', 'مجرور')); continue; }
          if (i > 0 && role[i - 1] === 'ظرف' && !isVerbAt(i) && !/(ك|ه|ها|هم|كم|نا|ي)[\u064B-\u0652]?$/.test(words[i - 1])) { put(i, 'مضاف', nounText(i, 'مضاف')); continue; }
          if (isVerbAt(i)) { put(i, 'فعل', verbText(i)); continue; }
          if (nominal < 0) { put(i, 'مبتدأ', nounText(i, 'مبتدأ') + ' مؤخَّرٌ، والخبرُ شبهُ الجملةِ المتقدِّم.'); nominal = i; }
          else {
            var cg3 = caseGuess(i);
            if (ADAD[b[i - 1]] || MIQDAR[b[i - 1]] || MIQDAR[String(b[i - 1] || '').replace(/ا$/, '')]) put(i, 'تمييز', nounText(i, 'تمييز'));
            else if (cg3 === caseGuess(nominal) && cg3) put(i, 'نعت', nounText(i, 'نعت', cg3));
            else put(i, 'خبر', nounText(i, 'خبر'));
          }
        }
        for (i = 0; i < n; i++) if (!used[i]) put(i, 'خبر', nounText(i, 'خبر'));
        return result(words, role, txt);
      }

      /* --- ز. الجملةُ الفعليّةُ (فعلٌ قبلَ اسمٍ) --- */
      var v0 = -1;
      for (i = 0; i < n; i++) { if (isVerbAt(i)) { v0 = i; break; } }
      var nounBefore = -1;
      for (i = 0; i < n && v0 >= 0; i++) { if (i < v0 && kind[i] !== 'jarr' && kind[i] !== 'zarf' && !isVerbAt(i)) { nounBefore = i; break; } }
      if (v0 >= 0 && nounBefore < 0) {
        var needSubject = false, lastVerb2 = -1, lastRole = '', objDone = false;
        for (i = 0; i < n; i++) {
          if (used[i]) continue;
          if (kind[i] === 'jarr') { put(i, 'حرف جر', 'حرفُ جرٍّ مبنيٌّ لا محلَّ له من الإعراب.'); continue; }
          if (kind[i] === 'harf') { put(i, 'حرف', 'حرفٌ مبنيٌّ لا محلَّ له من الإعراب.'); continue; }
          if (kind[i] === 'zarf') { put(i, 'ظرف', nounText(i, 'ظرف')); continue; }
          if (isVerbAt(i)) {
            put(i, 'فعل', verbText(i));
            lastVerb2 = i; lastRole = 'فعل'; objDone = false;
            needSubject = !(verbInfo[i] && verbInfo[i].pron);
            continue;
          }
          if (role[i - 1] === 'حرف جر') { put(i, 'مجرور', nounText(i, 'مجرور')); lastRole = 'مجرور'; continue; }
          if (mergedPrep(i)) {
            /* ١٧٦: حرفُ الجرِّ ملتصقٌ بالكلمةِ: «بالقلم» = ب + القلم */
            put(i, 'مجرور', 'اسمٌ مجرورٌ بحرفِ جرٍّ ملتصقٍ به (الباء/الكاف/اللام)، وعلامةُ جرِّه الكسرةُ.');
            lastRole = 'مجرور'; continue;
          }
          if (ZAMAN[nm[i]] || ZAMAN[b[i]]) { put(i, 'ظرف', 'ظرفُ زمانٍ منصوبٌ وعلامةُ نصبِه الفتحةُ.'); lastRole = 'ظرف'; continue; }
          if (role[i - 1] === 'ظرف') { put(i, 'مضاف', nounText(i, 'مضاف')); lastRole = 'مضاف'; continue; }
          if (needSubject) { put(i, 'فاعل', nounText(i, 'فاعل')); needSubject = false; lastRole = 'فاعل'; continue; }
          if (caseGuess(i) === 'مجرور' && role[i - 1] !== 'حرف جر') { put(i, 'مضاف', nounText(i, 'مضاف')); lastRole = 'مضاف'; continue; }
          var cg4 = caseGuess(i);
          var vk = lastVerb2 >= 0 ? String(nm[lastVerb2] || '').replace(/(ت|نا|وا)$/, '') : '';
          if (TAMIYZ_VERB[vk] && cg4 === 'منصوب') { put(i, 'تمييز', nounText(i, 'تمييز')); lastRole = 'تمييز'; continue; }
          if (ADAD[b[i - 1]] || MIQDAR[b[i - 1]] || MIQDAR[String(b[i - 1] || '').replace(/ا$/, '')] ||
              MIQDAR[String(b[i - 2] || '').replace(/ا$/, '')] || ADAD[b[i - 2]]) { put(i, 'تمييز', nounText(i, 'تمييز')); lastRole = 'تمييز'; continue; }
          if (pronTail(i) && (lastRole === 'فاعل' || lastRole === 'فعل' || lastRole === 'مبتدأ')) {
            put(i, 'مفعول', 'مفعولٌ به منصوبٌ، والضميرُ المتّصلُ في آخرِه في محلِّ جرٍّ بالإضافةِ. ' + caseEnding(i, 'منصوب'));
            lastRole = 'مفعول'; objDone = true; continue;
          }
          if (cg4 === '' && (lastRole === 'فاعل' || lastRole === 'فعل')) {
            /* ١٧٦: الكلمةُ بلا تشكيلٍ — والسياقُ يقول: بعدَ الفاعلِ مفعولٌ به */
            put(i, 'مفعول', nounText(i, 'مفعول')); lastRole = 'مفعول'; objDone = true; continue;
          }
          if (cg4 === 'منصوب') {
            if (objDone && DITRANS[vk]) {
              /* ١٧٧: الفعلُ المتعدّي لمفعولَين — الثاني مفعولٌ به ثانٍ لا حال */
              put(i, 'مفعول', 'مفعولٌ به ثانٍ منصوبٌ وعلامةُ نصبِه الفتحةُ.'); lastRole = 'مفعول'; continue;
            }
            if (lastRole === 'مفعول' || lastRole === 'حال' || lastRole === 'تمييز') {
              /* بعدَ تمامِ المعنى: نعتٌ إن وافقَ نكرةً نكرةً، وإلّا حالٌ */
              if (lastRole === 'مفعول' && (DEF_ART(b[i]) === DEF_ART(b[i - 1]))) put(i, 'نعت', nounText(i, 'نعت', 'منصوب'));
              else if (/^(مُ|ال)?(فاعل|مفتعل|مفعول|فعيل)/.test(b[i]) || /^(مسرع|واقف|بارد|منتصر|مسرور|عائد|ضاحك|باكي|قائم|جالس)/.test(b[i])) put(i, 'حال', nounText(i, 'حال'));
              else { put(i, 'غير محدد', 'منصوبٌ لم أتبيَّنْ وظيفتَه في هذا التركيب.'); lowConf = true; _lowWhy.push('منصوبٌ مجهولُ الوظيفة'); }
            } else if (INTRANS[vk] && !objDone) {
              put(i, 'حال', nounText(i, 'حال'));
            } else if (objDone && DITRANS[vk]) {
              put(i, 'مفعول', 'مفعولٌ به ثانٍ منصوبٌ وعلامةُ نصبِه الفتحةُ.'); lastRole = 'مفعول';
            } else {
              put(i, 'مفعول', nounText(i, 'مفعول')); objDone = true;
            }
            lastRole = role[i];
            continue;
          }
          if (role[i - 1] === 'فاعل' && cg4 === 'مرفوع' && (DEF_ART(b[i]) === DEF_ART(b[i - 1]) || isAdjectiveLike(i))) {
            put(i, 'نعت', nounText(i, 'نعت', 'مرفوع')); lastRole = 'نعت'; continue;
          }
          put(i, 'فاعل', nounText(i, 'فاعل'));
          lastRole = 'فاعل';
        }
        for (i = 0; i < n; i++) if (!used[i]) put(i, 'مفعول', nounText(i, 'مفعول'));
        return result(words, role, txt);
      }

      /* --- ح. الجملةُ الاسميّة --- */
      var mubtada = -1, khabarDone = false;
      for (i = 0; i < n; i++) {
        if (used[i]) continue;
        if (kind[i] === 'jarr') { put(i, 'حرف جر', 'حرفُ جرٍّ مبنيٌّ لا محلَّ له من الإعراب.'); continue; }
        if (kind[i] === 'zarf') { put(i, 'ظرف', nounText(i, 'ظرف')); continue; }
        if (kind[i] === 'nasib' || kind[i] === 'jazim' || kind[i] === 'harf') { put(i, 'حرف', 'حرفٌ مبنيٌّ لا محلَّ له من الإعراب.'); continue; }
        if (role[i - 1] === 'حرف جر') { put(i, 'مجرور', nounText(i, 'مجرور')); continue; }
        if (role[i - 1] === 'ظرف') { put(i, 'مضاف', nounText(i, 'مضاف')); continue; }
        if (isVerbAt(i)) {
          put(i, 'فعل', verbText(i));
          if (i + 1 < n && !used[i + 1] && !(verbInfo[i] && verbInfo[i].pron)) {
            /* ١٧٦: بعدَ مبتدأٍ، فاعلُ الفعلِ ضميرٌ مستترٌ يعودُ عليه، وما بعدَه مفعولٌ به */
            if (mubtada >= 0 || pronTail(i + 1)) put(i + 1, 'مفعول', nounText(i + 1, 'مفعول'));
            else put(i + 1, 'فاعل', nounText(i + 1, 'فاعل'));
          }
          continue;
        }
        if (i > 0 && !used[i - 1] === false && caseGuess(i) === 'مجرور' && role[i - 1] !== 'حرف جر') {
          /* ١٨٠: الإضافةُ — «بَابُ البَيْتِ» */
          put(i, 'مضاف', nounText(i, 'مضاف')); continue;
        }
        if (mubtada < 0) { put(i, 'مبتدأ', nounText(i, 'مبتدأ')); mubtada = i; continue; }
        if (!khabarDone && i === n - 1) { put(i, 'خبر', nounText(i, 'خبر')); khabarDone = true; continue; }
        if (DEF_ART(b[i]) && DEF_ART(b[mubtada]) && !khabarDone) { put(i, 'نعت', nounText(i, 'نعت', caseGuess(i) || 'مرفوع')); continue; }
        if (!khabarDone) { put(i, 'خبر', nounText(i, 'خبر')); khabarDone = true; continue; }
        put(i, 'نعت', nounText(i, 'نعت', caseGuess(i) || 'مرفوع'));
      }
      for (i = 0; i < n; i++) if (!used[i]) put(i, 'خبر', nounText(i, 'خبر'));
      return result(words, role, txt);

      function result(ws, rl, tx) {
        var out = [];
        for (var q = 0; q < ws.length; q++) {
          if (!tx[q]) lowConf = true;
          out.push({ word: ws[q], irab: tx[q] || 'لم أتبيَّنْ إعرابَها في هذا التركيب.' });
        }
        /* ١٧٩: تناقضٌ شكليٌّ في النتيجةِ = ثقةٌ منخفضة (يُفحَصُ بعدَ بناءِ الأدوار) */
        try {
          for (var z = 0; z < ws.length; z++) {
            if (rl[z] === 'فعل' && (/^ال/.test(b[z]) || pronTail(z))) { lowConf = true; _lowWhy.push('فعلٌ على صورةِ اسم'); }
          }
          if (rl[0] === 'مبتدأ' && (/[اوى]$/.test(b[0]) || PAST_LEX[b[0]] || /^(ي|ت|ن|أ)/.test(b[0]))) { lowConf = true; _lowWhy.push('مبتدأٌ على صورةِ فعل'); }
        } catch (_e5) {}
        try { out.confidence = lowConf ? 'low' : 'high'; out.reasons = _lowWhy; out.needsVowels = (_noMarks > 0); } catch (_e4) {}
        return out;
      }
    },
  };

  /* ==========================================================
     4. محوّل اللهجات الصرفي والتركيبي (DialectTransformer)
     ========================================================== */
  var VERB_STEM_MAP = {
    'روح': 'ذَهَبَ',
    'يروح': 'يَذْهَبُ',
    'اروح': 'أَذْهَبُ',
    'نروح': 'نَذْهَبُ',
    'تروح': 'تَذْهَبُ',
    'شوف': 'رَأَى',
    'يشوف': 'يَرَى',
    'اشوف': 'أَرَى',
    'نشوف': 'نَرَى',
    'تشوف': 'تَرَى',
    'اعرف': 'أَعْلَمُ',
    'يعرف': 'يَعْلَمُ',
    'نعرف': 'نَعْلَمُ',
    'تعرف': 'تَعْلَمُ',
    'احب': 'أُحِبُّ',
    'يحب': 'يُحِبُّ',
    'نحب': 'نُحِبُّ',
    'تحب': 'تُحِبُّ',
    'اقول': 'أَقُولُ',
    'يقول': 'يَقُولُ',
    'نقول': 'نَقُولُ',
    'تقول': 'تَقُولُ',
    'اعمل': 'أَفْعَلُ',
    'يعمل': 'يَفْعَلُ',
    'نعمل': 'نَفْعَلُ',
    'تعمل': 'تَفْعَلُ',
    'اشتغل': 'أَعْمَلُ',
    'يشتغل': 'يَعْمَلُ',
    'نشتغل': 'نَعْمَلُ',
    'تشتغل': 'تَعْمَلُ',
    'اتكلم': 'أَتَحَدَّثُ',
    'يتكلم': 'يَتَحَدَّثُ',
    'نتكلم': 'نَتَحَدَّثُ',
    'تتكلم': 'تَتَحَدَّثُ',
    'اتعلم': 'أَتَعَلَّمُ',
    'يتعلم': 'يَتَعَلَّمُ',
    'نتعلم': 'نَتَعَلَّمُ',
    'تتعلم': 'تَتَعَلَّمُ',
    'افهم': 'أَفْهَمُ',
    'يفهم': 'يَفْهَمُ',
    'نفهم': 'نَفْهَمُ',
    'تفهم': 'تَفْهَمُ',
    'اكتب': 'أَكْتُبُ',
    'يكتب': 'يَكْتُبُ',
    'نكتب': 'نَكْتُبُ',
    'تكتب': 'تَكْتُبُ',
    'اقرا': 'أَقْرَأُ',
    'يقرا': 'يَقْرَأُ',
    'نقرا': 'نَقْرَأُ',
    'تقرا': 'تَقْرَأُ',
    'اذاكر': 'أُذَاكِرُ',
    'يذاكر': 'يُذَاكِرُ',
    'نذاكر': 'نُذَاكِرُ',
    'تذاكر': 'تُذَاكِرُ',
    'احاول': 'أُحَاوِلُ',
    'يحاول': 'يُحَاوِلُ',
    'نحاول': 'نُحَاوِلُ',
    'تحاول': 'تُحَاوِلُ'
  };
  var DialectTransformer = {
    // تفكيك الأفعال العامية المركّبة صرفيًّا (مثل: مابفهمش، هنروح، بتكلم، مارحتش)
    decomposeDialectWord: function decomposeDialectWord(rawW) {
      var nw = normAr(rawW);
      if (!nw || nw.length < 2) return null;

      // 0) قاعدة بيانات اللهجات المنظّمة: المداخلُ عاليةُ الثقةِ وحدَها تُقترَحُ افتراضيًّا،
      //    والمتوسطةُ لا تُفرَضُ على المستخدم. وهي المرجعُ الأوّلُ قبل المعجم القديم.
      var DDB = typeof window !== 'undefined' ? window.FASEEH_DIALECT_DB : null;
      if (DDB && typeof DDB.suggest === 'function') {
        var dbSug = DDB.suggest(nw);
        // مدخلٌ لا يُغيّر النصَّ (فصيحٌ بذاتِه) لا يُعدّ تصحيحًا فلا يُعرض
        if (/^[أإآ]/.test(String(rawW)) && /^ا/.test(nw)) return null;   /* ١٨٣: الهمزةُ فرق */
        if (dbSug && dbSug.fusha !== String(rawW).trim()) {
          /* ١٫٢٠: قاعدةُ اللهجاتِ تُرجعُ مقابلًا غيرَ مشكول؛ فإن كان في المعجمِ مقابلٌ مشكولٌ
             نُقدِّمُه — التشكيلُ شرطٌ في نصٍّ يُعلِّمُ الفصحى. */
          var _lex = (window.FASEEH_CORPUS && window.FASEEH_CORPUS.DIALECT_LEXICON) || {};
          var _lx = _lex[nw];
          if (_lx && _lx.fusha && /[\u064B-\u0652]/.test(String(_lx.fusha)) && !/[\u064B-\u0652]/.test(String(dbSug.fusha))) {
            dbSug = { fusha: String(_lx.fusha).split(' / ')[0], high: dbSug.high || _lx.high, why: dbSug.why || _lx.why, conf: dbSug.conf, reg: dbSug.reg };
          }
          return {
            said: rawW,
            fusha: dbSug.fusha,
            high: dbSug.high,
            why: dbSug.why,
            conf: dbSug.conf,
            reg: dbSug.reg
          };
        }
        // للكلمة مدخلٌ في القاعدة لكنه متوسطُ الثقة: لا يُفرَضُ افتراضيًّا،
        // ولا نعودُ إلى المعجمِ القديمِ فيها (القاعدةُ هي المرجعُ، والثقةُ تُحترَم).
        if (typeof DDB.lookupAll === 'function' && DDB.lookupAll(nw).length) return null;
      }

      /* ١٨٢: الهمزةُ فرقٌ لا يُهمَل: «أتعلم» فصحى، و«اتعلم» عاميّة */
      if (/^[أإآ]/.test(String(rawW)) && /^ا/.test(nw)) return null;
      /* ١٨٣: «مش فاهم» ⟹ «لا أفهم» لا «لا فاهم» */
      if (nw === 'مش') {
        var _after = (typeof _nextWordAfter === 'function') ? _nextWordAfter(rawW) : '';
        var _part = { 'فاهم': 'أفهم', 'عارف': 'أعرف', 'قادر': 'أستطيع', 'راضي': 'أرضى', 'ناوي': 'أنوي', 'داخل': 'أدخل', 'خارج': 'أخرج', 'رايح': 'أذهب', 'جاي': 'أجيء' };
        if (_part[String(_after)]) return { said: rawW, fusha: 'لا ' + _part[String(_after)], high: 'لا ' + _part[String(_after)], why: 'أداةُ نفيٍ عاميّةٌ قبلَ اسمِ فاعلٍ ⟹ «لا» + مضارعٌ متكلِّم.', conf: 'high', reg: 'eg' };
        if (/^[يتنأ]/.test(String(_after)) && String(_after).length > 2) return { said: rawW, fusha: 'لا', high: 'لا', why: 'أداةُ نفيٍ عاميّةٌ قبلَ فعلٍ ⟹ «لا» النافية.', conf: 'high', reg: 'eg' };
      }
      // 1) البحث المباشر في معجم اللهجات (مع دعم واو العطف السابقة مثل: وعايز، ومش، ودلوقتي)
      /* ٢١٢: مدخلٌ مُعلَّمٌ «لا بأس به» (note_only) ليس لفظًا يُبدَّلُ ولا يُتَّهم («حلو») */
      if (CORPUS.DIALECT_LEXICON && CORPUS.DIALECT_LEXICON[nw] && CORPUS.DIALECT_LEXICON[nw].note_only) return null;
      if (CORPUS.DIALECT_LEXICON && CORPUS.DIALECT_LEXICON[nw]) {
        return {
          said: rawW,
          fusha: CORPUS.DIALECT_LEXICON[nw].fusha.split('/')[0].trim(),
          high: (CORPUS.DIALECT_LEXICON[nw].high || CORPUS.DIALECT_LEXICON[nw].fusha).split('/')[0].trim(),
          why: CORPUS.DIALECT_LEXICON[nw].why
        };
      }
      if (nw.startsWith('و') && nw.length >= 3) {
        // واوُ العطفِ مع قاعدةِ البياناتِ الجديدةِ أولًا (وعايز ← وأريد)
        if (DDB && typeof DDB.suggest === 'function') {
          var wSug = DDB.suggest(nw.slice(1));
          if (wSug) {
            return {
              said: rawW,
              fusha: 'وَ' + wSug.fusha,
              high: 'وَ' + wSug.high,
              why: wSug.why,
              conf: wSug.conf,
              reg: wSug.reg
            };
          }
        }
        if (CORPUS.DIALECT_LEXICON && CORPUS.DIALECT_LEXICON[nw.slice(1)]) {
          var sub = CORPUS.DIALECT_LEXICON[nw.slice(1)];
          return {
            said: rawW,
            fusha: 'وَ' + sub.fusha.split('/')[0].trim(),
            high: 'وَ' + (sub.high || sub.fusha).split('/')[0].trim(),
            why: sub.why
          };
        }
      }

      // 2) نفي المضارع المركب: ما + بـ + مضارع + ش (مابحبش، مابفهمش، مابعرفش)
      var m = nw.match(/^م[ا]?ب([ايتن][^\s]{2,})ش$/);
      if (m) {
        var core = m[1];
        var mapped = VERB_STEM_MAP[core] || core;
        return {
          said: rawW,
          fusha: 'لَا ' + mapped,
          high: 'لَسْتُ مِمَّنْ ' + mapped,
          why: 'فكّكَ المحركُ البنيةَ العامية (ما + بـ + الفعل + ش) وحوّلها إلى نفي المضارع الفصيح بـ «لا».'
        };
      }

      // 3) نفي الماضي أو المضارع بـ (ما ... ش): ماعرفتش، ماقلتش، مارحتش، مفهمتش
      m = nw.match(/^م[ا]?([^\s]{2,})ش$/);
      if (m) {
        var _core = m[1];
        if (_core === 'رحت') return {
          said: rawW,
          fusha: 'لَمْ أَذْهَبْ',
          high: 'مَا مَضَيْتُ',
          why: 'حُوِّل النفي الدارج (ما...ش) إلى «لَمْ» الجازمة مع الفعل الفصيح.'
        };
        if (_core === 'قلتش' || _core === 'قلت') return {
          said: rawW,
          fusha: 'لَمْ أَقُلْ',
          high: 'مَا تَفَوَّهْتُ',
          why: 'نفي الماضي القريب بـ «لم أقلْ» مع جزم الأجوف بالسكون وحذف الواو.'
        };
        if (_core === 'عرفت') return {
          said: rawW,
          fusha: 'لَمْ أَعْلَمْ',
          high: 'عَزَبَ عَنْ عِلْمِي',
          why: 'استبدال النفي العامي بـ «لم أعلمْ».'
        };
        if (_core === 'فهمت') return {
          said: rawW,
          fusha: 'لَمْ أَفْهَمْ',
          high: 'لَمْ أَسْتَوْعِبْ بَعْدُ',
          why: 'نفيٌ فصيح بـ «لم أفهمْ».'
        };
        if (_core === 'شفت') return {
          said: rawW,
          fusha: 'لَمْ أَرَ',
          high: 'مَا أَبْصَرْتُ',
          why: 'جُزم المضارع المعتلّ بحذف حرف العلّة: «لم أَرَ»!'
        };
        if (VERB_STEM_MAP[_core]) {
          return {
            said: rawW,
            fusha: 'لَا ' + VERB_STEM_MAP[_core],
            high: 'لَا ' + VERB_STEM_MAP[_core],
            why: 'تخليص الفعل من شين النفي العامية.'
          };
        }
      }

      // 4) سابقة الاستقبال العامية (هـ / حـ + مضارع): هروح، هنعمل، حكتب، هحاول
      m = nw.match(/^[هح]([ايتن][^\s]{2,})$/);
      if (m && !['هذا', 'هذه', 'هناك', 'هنالك', 'هكذا'].includes(nw)) {
        var _core2 = m[1];
        if (VERB_STEM_MAP[_core2]) {
          return {
            said: rawW,
            fusha: 'سَـ' + VERB_STEM_MAP[_core2],
            high: 'سَوْفَ ' + VERB_STEM_MAP[_core2],
            why: 'أُبدلت هاء/حاء الاستقبال العامية بسين الاستقبال الفصيحة «سَـ»!'
          };
        }
      }

      // 5) باء المضارعة المستمرّة في العامية المصرية والشامية: بكتب، بتكلم، بنحاول، بيشتغل
      /* ١٢١: لا تُحذَفُ الباءُ إلّا إذا تلاها حرفُ مضارعةٍ (ي/ت/ن/أ) وكانَ الباقي فعلًا معروفًا؛
         فكانتِ القاعدةُ تمسخُ «بعد» و«بلد» و«بعيد» و«بسرعة» و«بدر». */
      if (/^ب[يتنأ]/.test(nw) && nw.length >= 4 && !['بعض', 'بين', 'بلد', 'بحر', 'بيت', 'باب', 'بدايه', 'بالطبع', 'بصراحه', 'بالفعل', 'بسرعه', 'بقوه'].includes(nw)) {
        var _core3 = nw.slice(1);
        // في المصرية: "بكتب" أصلها "بـ + أكتب" حُذفت الهمزة!
        var tryAlef = 'ا' + _core3;
        if (VERB_STEM_MAP[_core3]) {
          return {
            said: rawW,
            fusha: VERB_STEM_MAP[_core3],
            high: VERB_STEM_MAP[_core3],
            why: 'حُذفت باء الاستمرار العامية من صدر الفعل المضارع ليعود إلى الفصحى النقية.'
          };
        }
        if (VERB_STEM_MAP[tryAlef]) {
          return {
            said: rawW,
            fusha: VERB_STEM_MAP[tryAlef],
            high: VERB_STEM_MAP[tryAlef],
            why: 'حُذفت باء المضارعة العامية وأُعيدت همزة المتكلّم المحذوفة إلى أول المضارع!'
          };
        }
      }
      return null;
    },
    transformText: function transformText(rawText) {
      if (!rawText || !rawText.trim()) return {
        modern: '',
        literary: '',
        corrections: [],
        lahn: []
      };
      var text = rawText.trim();
      var normFull = normAr(text);
      var corrections = [];

      // 1. فحص العبارات الكاملة أولًا
      if (CORPUS.DIALECT_PHRASES) {
        var sortedP = _toConsumableArray(CORPUS.DIALECT_PHRASES).sort(function (a, b) {
          return b.from.length - a.from.length;
        });
        var _iterator3 = _createForOfIteratorHelper(sortedP),
          _step3;
        try {
          for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
            var p = _step3.value;
            if (normFull === normAr(p.from)) {
              return {
                modern: p.to,
                literary: p.high || p.to,
                corrections: [{
                  said: rawText,
                  fusha: p.to,
                  why: 'تحويل العبارة الدارجة المتكاملة إلى مقابلها العربي الفصيح.'
                }],
                lahn: []
              };
            }
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
      }

      // 2. إعادة الترتيب النحوي لاسم الإشارة المؤخَّر في العامية: (الكتاب ده -> هذا الكتاب، القاعدة دي -> هذه القاعدة)
      var tokens = text.split(/\s+/).filter(Boolean);
      _curTokens = tokens;   /* ١٨٣: سياقُ الكلمةِ التاليةِ لقاعدةِ «مش» */
      var reordered = [];
      for (var i = 0; i < tokens.length; i++) {
        var curN = normAr(tokens[i]);
        var nxtN = i + 1 < tokens.length ? normAr(tokens[i + 1]) : '';
        if (curN.startsWith('ال') && ['ده', 'دا', 'دي', 'دول'].includes(nxtN)) {
          var dem = nxtN === 'دي' ? 'هَذِهِ' : nxtN === 'دول' ? 'هَؤُلَاءِ' : 'هَذَا';
          reordered.push(dem, tokens[i]);
          corrections.push({
            said: tokens[i] + ' ' + tokens[i + 1],
            fusha: dem + ' ' + tokens[i],
            why: 'قاعدة نحوية تركيبية: اسم الإشارة في العربية الفصيحة يتقدّم على المشار إليه المعرّف بأل (يُعرب المشار إليه بدلًا مطابقًا) ولا يتأخّر عنه كما في العامية!'
          });
          i++; // تجاوز اسم الإشارة المؤخر
        } else {
          reordered.push(tokens[i]);
        }
      }

      // ٢٫٥ (٥٫٢٧ — قرارُ المالكِ): قاعدةُ الإرادةِ والمكانِ: «أريد + أنْ + الفعلُ المضارعُ المنصوب»
      // و«إلى» صريحةٌ قبلَ المكانِ بعدَ أفعالِ الذهابِ — من أعمالِ المصحِّحِ المحليِّ الحتميِّ
      {
        var WANT = ['اريد', 'نريد', 'ابغي', 'بدي', 'نود', 'عايز', 'عاوز'];
        var VERB_FIX = {
          'اروح': 'أذهب',
          'اذهب': 'أذهب',
          'اسوي': 'أنفذ',
          'اشوف': 'أرى',
          'العب': 'ألعب',
          'اكتب': 'أكتب',
          'اقرا': 'أقرأ',
          'اتكلم': 'أتكلّم',
          'اجرب': 'أجرّب',
          'اشتري': 'أشتري',
          'اسمع': 'أسمع',
          'ارجع': 'أعود',
          'اضيف': 'أضيف',
          'اساعد': 'أساعد',
          'اسافر': 'أسافر',
          'اتغدى': 'أتغدّى',
          'اتعشى': 'أتتعشّى',
          'انام': 'أنام',
          'اقابل': 'أقابل',
          'اتفرج': 'أتفرّج',
          'اشتغل': 'أشتغل',
          'ادرس': 'أدرس'
        };
        var MOTION = new Set(['اذهب', 'أذهبُ', 'اذهبَ', 'روح', 'اروح', 'سافر', 'أسافر', 'اسافر', 'عاد', 'أعود', 'ارجع', 'خرج', 'اتجه']);
        var PLACE = new Set(['الشغل', 'البيت', 'المكان', 'السوق', 'الجامعة', 'المدرسة', 'المستشفى', 'المكتب', 'النادي', 'المسجد', 'العمل', 'المصنع', 'المزرعة', 'النزهة']);
        var PLACE_FIX = {
          'الشغل': 'العمل'
        };
        var isW = function isW(w) {
          return WANT.indexOf(normAr(w)) >= 0;
        };
        /* همزةُ القطعِ أولَ الكلمةِ: انت→أنت، اين→أين، اريد→أريد (قرارُ المالكِ ٥٫٢٧) */
        var HAMZA_FIX = {
          'انا': 'أنا',
          'اريد': 'أريد',
          'انت': 'أنت',
          'انتن': 'أنتنّ',
          'انتما': 'أنتما',
          'انتم': 'أنتم',
          'اين': 'أين'
        };
        for (var _i6 = 0; _i6 < reordered.length; _i6++) {
          var hf = HAMZA_FIX[normAr(reordered[_i6])];
          if (hf) {
            /* ١٫٢٠: علامةُ الترقيمِ تُحفَظُ ولا تُعَدُّ تصحيحًا — «أنت؟» ⟵ «أنت» ليست خطأً */
            var _tail2 = '';
            var _mt2 = String(reordered[_i6]).match(/[\u061F?!.,،؛:]+$/);
            if (_mt2) _tail2 = _mt2[0];
            var _cur2 = String(reordered[_i6]).replace(/[\u061F?!.,،؛:]+$/, '');
            if (_cur2 !== hf) {
              corrections.push({
                said: reordered[_i6],
                fusha: hf,
                why: 'همزةُ القطعِ أولَ الكلمةِ.'
              });
            }
            reordered[_i6] = hf + _tail2;
          }
          if (!isW(reordered[_i6])) continue;
          var nx = normAr(reordered[_i6 + 1] || '');
          var fixed = VERB_FIX[nx];
          if (!fixed) continue;
          var saidVerb = reordered[_i6 + 1];
          if (normAr(reordered[_i6 + 2] || '') !== 'ان') reordered.splice(_i6 + 1, 0, 'أن');
          reordered[_i6 + 2] = fixed;
          corrections.push({
            said: saidVerb,
            fusha: 'أنْ ' + fixed,
            why: 'بعدَ فعلِ الإرادةِ يأتي «أنْ» ثُمَّ الفعلُ المضارعُ المنصوبُ (إرادةُ المستقبلِ).'
          });
          _i6 += 2;
        }
        for (var _i7 = 1; _i7 < reordered.length; _i7++) {
          var w = normAr(reordered[_i7]);
          if (!PLACE.has(w)) continue;
          var prev = normAr(reordered[_i7 - 1]);
          if (['في', 'من', 'الى', 'إلى', 'عن'].indexOf(prev) >= 0) continue;
          var afterVerb = MOTION.has(prev) || VERB_FIX[prev] !== undefined && _i7 >= 3 && isW(reordered[_i7 - 4] || reordered[_i7 - 3] || '');
          if (!afterVerb) continue;
          var _fixed5 = PLACE_FIX[w] || w;
          reordered.splice(_i7, 0, 'إلى');
          reordered[_i7 + 1] = _fixed5;
          corrections.push({
            said: String(w),
            fusha: 'إلى ' + _fixed5,
            why: 'تُصَرَّحُ «إلى» قبلَ ظرفِ المكانِ بعدَ فعلِ الذهابِ.'
          });
          _i7++;
        }
      }

      /* ١٫٢٠: مداخلُ من كلمتينِ تُطابَقُ وحدةً («ما خلصتش») قبلَ التقطيعِ كلمةً كلمة */
      try {
        var _LEX2 = CORPUS.DIALECT_LEXICON || {};
        var _multi = Object.keys(_LEX2).filter(function (k) { return k.indexOf(' ') > 0; });
        if (_multi.length) {
          var _joined = reordered.join(' ');
          for (var _mi = 0; _mi < _multi.length; _mi++) {
            var _k = _multi[_mi];
            var _re = new RegExp('(^|\\s)' + _k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\s|$)');
            if (_re.test(_joined)) {
              var _fc = _LEX2[_k];
              corrections.push({ said: _k, fusha: _fc.fusha, why: _fc.why });
              _joined = _joined.replace(_re, '$1' + '\u0001' + _k + '\u0001' + '$2');
            }
          }
          if (_joined.indexOf('\u0001') >= 0) {
            var _parts = _joined.split(/\s+/), _nr = [];
            for (var _pi = 0; _pi < _parts.length; _pi++) {
              var _pt = _parts[_pi];
              if (_pt.indexOf('\u0001') >= 0) {
                var _nm = _pt.replace(/\u0001/g, '');
                _nr.push((CORPUS.DIALECT_LEXICON[_nm] || {}).fusha || _nm);
              } else _nr.push(_pt);
            }
            reordered = _nr;
          }
        }
      } catch (e2) {}

      // 3. التحويل الصرفي والمعجمي كلمةً بكلمة
      var modernWords = [];
      var literaryWords = [];
      var seen = new Set();
      for (var _i8 = 0, _reordered = reordered; _i8 < _reordered.length; _i8++) {
        var tok = _reordered[_i8];
        /* ١٫٣١: «ماشي» تُبتُّ في موضعٍ واحدٍ فقط: هنا. أُخرِجت من الجدولِ الثابتِ نهائيًّا
           حتى لا يكونَ لها مصدرانِ يتناقضان (السطرُ من قاعدةٍ والملاحظةُ من جدول). */
        if (normAr(tok) === 'ماشي' || normAr(tok) === 'ماشيه') {
          var _nx3 = normAr(_reordered[_i8 + 1] || '');
          var _isPrep3 = (_nx3 === 'في' || _nx3 === 'الي' || _nx3 === 'علي' || _nx3 === 'من');
          var _prev3 = normAr(_reordered[_i8 - 1] || '');
          var _isAnswer = (_reordered.length === 1) || (_prev3 === 'خلاص');
          var _fem = (normAr(tok) === 'ماشيه');
          if (/^ال/.test(_nx3) || _isPrep3) {
            var _sair = _fem ? 'سَائِرَةٌ' : 'سَائِرٌ';
            modernWords.push(_sair); literaryWords.push('مَاضٍ');
            var _k3 = normAr(tok);
            if (!seen.has(_k3)) {
              seen.add(_k3);
              corrections.push({ said: tok, fusha: _sair, why: '«ماشي» قبلَ اسمٍ معرَّفٍ أو حرفِ جرٍّ اسمُ فاعلٍ للحركةِ لا كلمةَ موافقة: «سَائِرٌ إلى …».' });
            }
            continue;
          }
          if (_isAnswer) {
            modernWords.push('حَسَنًا'); literaryWords.push('عَلَى الرُّحْبِ');
            var _k4 = normAr(tok);
            if (!seen.has(_k4)) {
              seen.add(_k4);
              corrections.push({ said: tok, fusha: 'حَسَنًا', why: '«ماشي» جوابًا بمعنى الموافقة، والفصيحُ «حسنًا».' });
            }
            continue;
          }
          modernWords.push(tok); literaryWords.push(tok);
          continue;
        }
        /* ١٫٣٢: «كده/كدا» تُبتُّ هنا وحدَها (أُخرِجت من المعجمِ): قبلَ فعلٍ ⟶ «هكذا» مفعولٌ مطلق، وقبلَ خبرٍ ⟶ «هذا» */
        if (normAr(tok) === 'كده' || normAr(tok) === 'كدا') {
          var _nxk = normAr(_reordered[_i8 + 1] || '');
          var _isV = /^(قال|قالت|قالوا|فعل|فعلت|يفعل|تفعل|كتب|يكتب|تكتب|كان|يكون|اعمل|تعمل|يعمل)$/.test(_nxk);
          var _rep = _isV ? 'هكذا' : 'هذا';
          modernWords.push(_rep);
          literaryWords.push(_rep === 'هذا' ? 'هَذَا' : 'عَلَى هَذَا النَّحْوِ');
          var _kk = normAr(tok);
          if (!seen.has(_kk)) {
            seen.add(_kk);
            corrections.push({ said: tok, fusha: _rep, why: _rep === 'هذا' ? '«كده» عاميّةٌ، والأفصحُ «هذا» إشارةً إلى ما يُذكرُ بعدَه.' : '«كده» قبلَ الفعلِ مفعولٌ مطلقٌ، والأفصحُ «هكذا».' });
          }
          continue;
        }
        var dec = this.decomposeDialectWord(tok);
        /* ١٫٢٠: «مش» تُنفي الجملةَ الفعليةَ بـ«لا» والاسميةَ بـ«ليس»، والمستقبلَ بـ«لن».
           كان «مش عايز اروح» ⟶ «ليس أريد» و«مش هروح» ⟶ «ليس سأذهب». */
        if (dec && normAr(tok) === 'مش') {
          var _nx2 = normAr(_reordered[_i8 + 1] || '');
          var _nxDec = _nx2 ? this.decomposeDialectWord(_reordered[_i8 + 1]) : null;
          var _nxF = _nxDec ? String(_nxDec.fusha) : _nx2;
          /* اسمية ⟶ ليس/ليست · فعلية ⟶ لا · مستقبل ⟶ لن.
             والاسميةُ تُعرَفُ بتعريفِ «ال» أو باسمِ إشارةٍ أو ضميرٍ أو ظرفِ مكانٍ أو اسمٍ مجرَّد. */
          var _PLACE = /^(هنا|هناك|هنالك|فوق|تحت|جوه|بره|برا|دام|قدام|ورا|عند|مع|في|على|جنب|امام|خلف|قريب|بعيد)$/;
          /* اسمُ الفاعلِ («عارف» على وزنِ فاعل) خبرٌ لفعلٍ محذوفٍ في العاميّة، فيُنفى بـ«لا». */
          var _participle = /^[\u0621-\u064A]{1,2}\u0627[\u0621-\u064A]{1,3}$/.test(_nx2);
          var _verbal = !_PLACE.test(_nx2) && !/^ال/.test(_nx2) &&
                        ((!!_nxDec) || _participle || /^(أ|ا|ي|ت|ن)/.test(_nxF));
          /* ١٫٢٢: اسمُ الفاعلِ بعد «مش» («رايح ⟶ ذَاهِبٌ») خبرٌ اسميٌّ ⟶ ليس/لستُ، لا «لا» */
          if (_nxDec && /\u064C$/.test(String(_nxDec.fusha || ''))) _verbal = false;
          /* ١٫٢٢: عائلةُ اسمِ الفاعلِ العامّيّة («رايحة» · «رايحين» · «ماشيين») خبرٌ اسميٌّ كذلك */
          if (/^(رايح|ماشي|قاعد|نايم|صاحي|فاهم|عامل|طالع|نازل|راجع|جالس)(ه|ين|ات)$/.test(_nx2)) _verbal = false;
          var _nominal = !_verbal && (/^(ال|هذا|هذه|ذلك|تلك|هؤلاء|هو|هي|هم|هما|انت|انتم|انا|احنا|نحن)/.test(_nx2) || _PLACE.test(_nx2) || !/^(أ|ا|ي|ت|ن)/.test(_nxF));
          var _prev = normAr(_reordered[_i8 - 1] || '');
          var _notMap = { 'انا': 'لستُ', 'انت': 'لستَ', 'انتي': 'لستِ', 'هو': 'ليس', 'هي': 'ليست', 'نحن': 'لسنا', 'احنا': 'لسنا', 'هم': 'ليسوا', 'هما': 'ليسا' };
          var _not = _notMap[_prev] || 'ليس';
          var _futLike = /^ه/.test(_nx2) && _nx2.length >= 4 && !/^(هنا|هناك|هذه|هذا|هؤلاء|هو|هي|هم|هما|هذان)/.test(_nx2);
          if (_futLike) {
            /* «مش هروح» ⟶ «لن أذهب»: تُطرحُ السينُ من صورةِ المضارعِ بعدَ «لن» */
            if (_nxDec && _nxDec.fusha && /^س/.test(String(_nxDec.fusha))) _reordered[_i8 + 1] = String(_nxDec.fusha).slice(1);
            dec = { said: dec.said, fusha: 'لن', high: 'لن', why: '«مش» + مستقبل ⟶ «لن» + مضارع منصوب.' };
          }
          else if (_nominal) dec = { said: dec.said, fusha: _not, high: _not, why: '«مش» في الجملةِ الاسميةِ تنفي بـ«ليس/ليست».' };
          else dec = { said: dec.said, fusha: 'لا', high: 'لا', why: '«مش» في الجملةِ الفعليةِ تنفي بـ«لا».' };
        }
        if (dec) {
          /* ١٫٢٠: لا تصحيحَ إذا كان الفرقُ علامةَ ترقيمٍ أو حركةً فقط — «أنت؟» ⟵ «أنت» ليست تصحيحًا،
             وعلامةُ الاستفهامِ تُحفَظُ في الناتج. */
          var _tail = '';
          var _mTail = String(tok).match(/[\u061F?!.,،؛:]+$/);
          if (_mTail) _tail = _mTail[0];
          var _sameBare = normAr(tok) === normAr(dec.fusha);
          modernWords.push(dec.fusha + _tail);
          literaryWords.push((dec.high || dec.fusha) + _tail);
          var k = normAr(tok);
          if (!_sameBare && !seen.has(k)) {
            seen.add(k);
            corrections.push({
              said: tok,
              fusha: dec.fusha + _tail,
              why: dec.why
            });
          }
        } else {
          modernWords.push(tok);
          literaryWords.push(tok);
        }
      }
      /* ١٫٢٤: خبرُ «ليس» منصوبٌ: «هو مش رايح» ⟶ «هو ليس ذاهبًا»، ويُوحَّدُ المسارُ لكلِّ الضمائر. */
      for (var _nc = 0; _nc < corrections.length - 1; _nc++) {
        if (!/^(ليس|ليست|ليسوا|ليسا|لستُ|لستَ|لستِ|لسنا)$/.test(String(corrections[_nc].fusha))) continue;
        var _nf = nasbForm(corrections[_nc + 1].fusha);
        if (_nf) { corrections[_nc + 1].fusha = _nf; corrections[_nc + 1].high = _nf; }
      }
      for (var _nm = 0; _nm < modernWords.length - 1; _nm++) {
        if (!/^(ليس|ليست|ليسوا|ليسا|لستُ|لستَ|لستِ|لسنا)$/.test(String(modernWords[_nm]))) continue;
        var _nf2 = nasbForm(modernWords[_nm + 1]);
        if (_nf2) modernWords[_nm + 1] = _nf2;
      }
      /* ١٫٢٠: اسمُ الفاعلِ الدالُّ على الذهابِ يليه ظرفُ مكانٍ معرف ⟶ تُصرَّحُ «إلى».
         كان «رايح البيت» ⟶ «ذاهب البيت» بنقصِ حرفِ الجرّ. والملتبسُ («مستني») لا يُولَّدُ له تركيب. */
      {
        var _PL = ['البيت', 'المكان', 'السوق', 'الجامعة', 'المدرسة', 'المستشفى', 'المكتب', 'النادي', 'المسجد', 'العمل', 'المصنع', 'المزرعة', 'الشغل'];
        var _MOT = ['ذاهب', 'ذاهبٌ', 'قادم', 'قادمٌ'];
        for (var _p = 0; _p < modernWords.length - 1; _p++) {
          var _w = String(modernWords[_p]).replace(/[\u064B-\u0652]/g, '');
          var _nx = String(modernWords[_p + 1]);
          if (_MOT.indexOf(_w) >= 0 && _PL.indexOf(_nx) >= 0) {
            modernWords.splice(_p + 1, 0, 'إلى');
            literaryWords.splice(_p + 1, 0, 'إلى');
            _p++;
          }
        }
      }
      /* ١٫٢٠: هل يمكنُ عرضُ الجملةِ الجامعة؟ شرطُه أن لا تبقى كلمةٌ عاميّةٌ بلا مقابل:
         نرفضُ إن بقي في الناتجِ لفظٌ ينتهي بـ«ش» (نفيٌ مصريّ) أو لفظٌ عاميٌّ معروف. */
      var _residue = /(^|\s)\S{2,}ش(\s|$)/;
      var _marks = /(^|\s)(لسه|لسة|كده|كدا|بتاع|بتاعة|اوي|خالص|دلوقتي|هسه|دابا|شو|شنو|واش|بزاف|مزيان|ديال)(\s|$)/;
      var _modernRaw = modernWords.join(' ');
      /* النفيُ المصريُّ («خلصتش» · «عملتش») ليس كلمةً تُستبدَلُ بكلمة، بل تركيبٌ: «ما … ش».
         فوجودُه في المدخلِ يُسقِطُ السطرَ الختاميَّ كلَّه، وإلّا خرجَ «ما زال ما لم ينتهِ». */
      var _negIn = /(^|\s)\S{2,}ش(\s|$)/;
      var recastSafe = !_negIn.test(String(text)) && !_residue.test(_modernRaw) && !_marks.test(_modernRaw);
      var modern = _modernRaw;
      var literary = literaryWords.join(' ');

      // تصحيح «أريد + مضارع» بإدخال «أن» المصدريّة الناصبة (مثل: أريد اقرا / أريد أتعلّم -> أريد أن أقرأ / أريد أن أتعلّم)
      modern = modern.replace(/(وَ?أُرِيدُ|وَ?نُرِيدُ)\s+([اأإيتنتَ][^\s]+)/g, function (m, v1, v2) {
        var nv2 = normAr(v2);
        if (nv2 === 'ان' || v2.startsWith('ال')) return m;
        var mappedV2 = VERB_STEM_MAP[nv2] || v2;
        return v1 + ' أَنْ ' + mappedV2;
      });
      literary = literary.replace(/(وَ?أَرُومُ|وَ?أَوَدُّ|وَ?أَبْتَغِي|وَ?نَبْتَغِي)\s+([اأإيتنتَ][^\s]+)/g, function (m, v1, v2) {
        var nv2 = normAr(v2);
        if (nv2 === 'ان' || v2.startsWith('ال')) return m;
        var mappedV2 = VERB_STEM_MAP[nv2] || v2;
        return v1 + ' أَنْ ' + mappedV2;
      });
      var lahn = NahwEngine.detectSyntaxAndStyleErrors(text);
      /* ١٫٢٥: الجملةُ المُعادُ بناؤها لا تُعرَضُ إلّا بعدَ فحصِ التركيب؛ وإن لم يُصلَح بقيَ الكلمةُ بكلمة */
      var _pm = polishSentence(modern);
      var _pl2 = polishSentence(literary);
      modern = _pm || null;      /* لا جملةَ بلا فحصِ تركيب؛ وإن سقطَ الفحصُ فالبديلُ كلمةً بكلمة */
      literary = _pl2 || null;
      /* ١٨٨: الاتّفاقُ مع محرِّكِ الإعادة: إن أعطى FaseehRecast116 ناتجًا مقبولًا فهو المرجعُ في «modern» */
      try {
        var _RC = window.FaseehRecast116;
        if (_RC && typeof _RC.apply === 'function') {
          var _ro = _RC.apply(text);
          /* ١٩١: ناتجُ recast هو المرجعُ دائمًا حين يُخرِجُ نصًّا — فالشاشتانِ لا تختلفان */
          if (_ro && _ro.text) modern = _ro.text;
        }
      } catch (e) {}
      return {
        modern: modern,
        literary: literary,
        recastSafe: recastSafe,
        corrections: corrections,
        lahn: lahn
      };
    }
  };

  /* ==========================================================
     5. محرك المحاذاة الصوتية ومخارج الحروف (PhoneticsEngine)
     ========================================================== */
  // أزواج الإبدال الصوتي الشائع لتشخيص انحراف المخرج بدقة
  var PHONETIC_PAIRS = {
    'ث:س': 'إبدال الثاء اللثوية سينًا صفيرية — أخرج طرف اللسان قليلًا بين الأسنان العليا والسفلى.',
    'ث:ت': 'إبدال الثاء تاءً شديدة — دع النفَس يجري برخاوة بين طرف اللسان وأطراف الثنايا.',
    'ذ:ز': 'إبدال الذال اللثوية زايًا صفيرية — أخرج طرف اللسان برفق مع جهر الصوت.',
    'ذ:د': 'إبدال الذال دالًا شديدة — الذال حرفٌ رخو لثويّ يخرج فيه طرف اللسان.',
    'ظ:ض': 'خلطٌ بين الظاء والضاد — الظاء يخرج فيها طرف اللسان، أمّا الضاد فمن حافة اللسان مع الأضراس العليا!',
    'ض:ظ': 'خلطٌ بين الضاد والظاء — لا تُخرج طرف لسانك في الضاد أبدًا، بل اعتمد بحافة اللسان على الأضراس!',
    'ظ:ز': 'إبدال الظاء المطبقة زايًا مرقّقة — أخرج طرف اللسان مع رفع أقصى اللسان للتفخيم.',
    'ض:د': 'ترقيق الضاد حتّى صارت دالًا — فخِّم الضاد وأطبق وسط اللسان مع الاستطالة.',
    'ط:ت': 'ترقيق الطاء حتّى أشبهت التاء — اجمع الاستعلاء والإطباق والجهر في الطاء.',
    'ت:ط': 'تفخيم التاء المرقّقة حتّى صارت طاءً — رقِّق التاء واهمسها بلطف.',
    'ص:س': 'ترقيق الصاد حتّى صارت سينًا — ارفع أقصى اللسان لتفخيم صفير الصاد.',
    'س:ص': 'تفخيم السين المرقّقة لمجاورتها حرفًا مفخّمًا — حافظ على ترقيق السين دائمًا.',
    'ق:ا': 'نطق القاف همزةً على الطريقة الدارجة — حقِّق القاف من أقصى اللسان مع الحنك الرخو!',
    'ق:ك': 'ترقيق القاف وتقديم مخرجها إلى الكاف — ارجع بأقصى اللسان قليلًا مع الاستعلاء والجهر.',
    'ع:ا': 'تسهيل العين حتّى أشبهت الهمزة — اضبط مخرج العين من وسط الحلق بصفاء.',
    'ح:ه': 'إضعاف الحاء حتّى صارت هاءً — الحاء تخرج من وسط الحلق بحفيفٍ واضح.',
    'غ:خ': 'همس الغين المجهورة حتّى صارت خاءً — الغين مجهورةٌ يهتزّ معها الوتران الصوتيان.'
  };
  var PhoneticsEngine = {
    phoneticDistance: function phoneticDistance(targetNorm, spokenNorm) {
      if (targetNorm === spokenNorm) return {
        dist: 0,
        diagnosis: null
      };
      var m = targetNorm.length,
        n = spokenNorm.length;
      if (!m || !n) return {
        dist: Math.max(m, n),
        diagnosis: null
      };

      // فحص تطابق الطول أو تقاربه لتشخيص إبدال المخرج الحرفي المباشر
      if (m === n) {
        var diffs = 0;
        var diag = null;
        for (var i = 0; i < m; i++) {
          if (targetNorm[i] !== spokenNorm[i]) {
            diffs++;
            var pairKey = targetNorm[i] + ':' + spokenNorm[i];
            if (PHONETIC_PAIRS[pairKey]) {
              diag = {
                targetLetter: targetNorm[i],
                spokenLetter: spokenNorm[i],
                note: PHONETIC_PAIRS[pairKey]
              };
            }
          }
        }
        if (diffs === 1 && diag) {
          return {
            dist: 0.45,
            diagnosis: diag
          };
        }
      }

      // مسافة ليفنشتاين الموزونة صوتيًّا
      var dp = Array.from({
        length: m + 1
      }, function () {
        return new Float32Array(n + 1);
      });
      for (var _i9 = 0; _i9 <= m; _i9++) dp[_i9][0] = _i9;
      for (var j = 0; j <= n; j++) dp[0][j] = j;
      var bestDiag = null;
      for (var _i0 = 1; _i0 <= m; _i0++) {
        for (var _j5 = 1; _j5 <= n; _j5++) {
          if (targetNorm[_i0 - 1] === spokenNorm[_j5 - 1]) {
            dp[_i0][_j5] = dp[_i0 - 1][_j5 - 1];
          } else {
            var pk = targetNorm[_i0 - 1] + ':' + spokenNorm[_j5 - 1];
            var subCost = PHONETIC_PAIRS[pk] ? 0.45 : 1.0;
            if (PHONETIC_PAIRS[pk] && !bestDiag) {
              bestDiag = {
                targetLetter: targetNorm[_i0 - 1],
                spokenLetter: spokenNorm[_j5 - 1],
                note: PHONETIC_PAIRS[pk]
              };
            }
            dp[_i0][_j5] = Math.min(dp[_i0 - 1][_j5] + 1.0, dp[_i0][_j5 - 1] + 1.0, dp[_i0 - 1][_j5 - 1] + subCost);
          }
        }
      }
      return {
        dist: dp[m][n],
        diagnosis: bestDiag
      };
    },
    // مقارنة النص المستهدف بجميع بدائل التعرف الصوتي (N-best Hypotheses)
    alignReading: function alignReading(targetWordsObjs, primaryTranscript, alternativesList) {
      /* ٦٫٠٣ — إصلاحُ عيبِ القراءة (بلاغُ المالك ١:٥٢):
         ١) كلُّ كلمةٍ تُقاس على موضعِها في النصِّ الأصليّ، وما لم يُقرأ يُحسَبُ خطأً
            (لا يبقى null فيُغفَل).
         ٢) الفرضيّاتُ البديلةُ لا تُنقذ إلا الموضعَ نفسَه وبعددِ كلماتٍ مطابق؛ كان
            الفهرسُ ri يُقارَن بفهرسٍ في فرضيةٍ أخرى مختلفةِ الطول، فتُطابق كلمةٌ
            خاطئةٌ موضعَ كلمةٍ صحيحةٍ فتُلوَّن خضراء.
         ٣) لا «مخرج» بتعديلٍ واحدٍ على أيِّ كلمةٍ رباعيّة: كان dist<=1.0 يمنح
            البرتقاليَّ لكلمةٍ مختلفةٍ تمامًا، فيقلّ الخطأُ الظاهر.
         ٤) العائدُ attempted = طولُ النصِّ كاملًا، لا عددَ الكلماتِ الملموسة. */
      var hyps = [primaryTranscript].concat(alternativesList || []).filter(Boolean);
      var normHypsTokens = hyps.map(function (h) {
        return normAr(h).split(' ').filter(Boolean);
      });
      var recWords = normHypsTokens[0] || [];
      /* فرضيةٌ بديلةٌ تُقبَل للمقارنةِ الموضعيّةِ فقط إذا كان عددُ كلماتِها كعددِ
         كلماتِ الفرضيةِ الأولى (±٠)، وإلا فالفهارسُ مُزاحةٌ والمقارنةُ باطلة. */
      var altAt = function altAt(ri) {
        for (var a = 1; a < normHypsTokens.length; a++) {
          var arr = normHypsTokens[a];
          if (arr.length === recWords.length && arr[ri]) return arr[ri];
        }
        return null;
      };
      var nTarget = targetWordsObjs.length;
      var statuses = new Array(nTarget).fill(null); // 'correct' | 'makhraj' | 'wrong'
      var diagnostics = new Array(nTarget).fill(null);
      var ti = 0,
        correct = 0,
        makhrajWarn = 0,
        wrong = 0;
      for (var ri = 0; ri < recWords.length && ti < nTarget; ri++) {
        var rw = recWords[ri];
        var altW = altAt(ri);
        var matchedIdx = -1,
          matchType = null,
          matchDiag = null;

        /* نافذةٌ أماميّةٌ صغيرة (كلمتان) للتعافي من كلمةٍ سقطت من التعرّف */
        for (var k = ti; k < Math.min(ti + 3, nTarget); k++) {
          var tw = targetWordsObjs[k].norm;
          if (tw === rw || altW && altW === tw) {
            matchedIdx = k;
            matchType = 'correct';
            break;
          }
          var _this$phoneticDistanc = this.phoneticDistance(tw, rw),
            dist = _this$phoneticDistanc.dist,
            diagnosis = _this$phoneticDistanc.diagnosis;
          if (dist > 0 && dist <= 0.55 && tw.length >= 2) {
            matchedIdx = k;
            matchType = 'makhraj';
            matchDiag = diagnosis || {
              targetLetter: tw[0],
              spokenLetter: rw[0],
              note: "\u0633\u0645\u0639\u062A\u064F\u0647\u0627 \xAB".concat(rw, "\xBB \u0628\u062F\u0644 \xAB").concat(targetWordsObjs[k].raw, "\xBB \u2014 \u062F\u0642\u0650\u0651\u0642 \u0641\u064A \u0645\u062E\u0627\u0631\u062C \u062D\u0631\u0648\u0641\u0647\u0627.")
            };
            break;
          }
        }
        if (matchedIdx >= 0) {
          for (var _k3 = ti; _k3 < matchedIdx; _k3++) {
            statuses[_k3] = 'wrong';
            wrong++;
            diagnostics[_k3] = {
              said: '',
              target: targetWordsObjs[_k3].raw,
              note: "\u0644\u0645 \u0623\u0633\u0645\u0639 \xAB".concat(targetWordsObjs[_k3].raw, "\xBB.")
            };
          }
          statuses[matchedIdx] = matchType;
          if (matchType === 'correct') correct++;else {
            makhrajWarn++;
            diagnostics[matchedIdx] = Object.assign({
              said: rw,
              target: targetWordsObjs[matchedIdx].raw
            }, matchDiag);
          }
          ti = matchedIdx + 1;
        } else {
          statuses[ti] = 'wrong';
          wrong++;
          diagnostics[ti] = {
            said: rw,
            target: targetWordsObjs[ti].raw,
            note: "\u0646\u064F\u0637\u0642\u062A \xAB".concat(rw, "\xBB \u0648\u0627\u0644\u0635\u0648\u0627\u0628 \xAB").concat(targetWordsObjs[ti].raw, "\xBB.")
          };
          ti++;
        }
      }

      /* ما بقي بعد آخرِ كلمةٍ مسموعةٍ لم يُقرأ: خطأٌ صريحٌ لا فراغٌ يُغفَل */
      for (var _k4 = ti; _k4 < nTarget; _k4++) {
        if (statuses[_k4]) continue;
        statuses[_k4] = 'wrong';
        wrong++;
        diagnostics[_k4] = {
          said: '',
          target: targetWordsObjs[_k4].raw,
          note: "\u0644\u0645 \u0623\u0633\u0645\u0639 \xAB".concat(targetWordsObjs[_k4].raw, "\xBB.")
        };
      }
      return {
        statuses: statuses,
        diagnostics: diagnostics,
        correct: correct,
        makhrajWarn: makhrajWarn,
        wrong: wrong,
        total: nTarget,
        heard: recWords.length
      };
    }
  };

  /* ==========================================================
     6. المعلم الذكي المحاور المدمج (HiwarTutor — 100% On-Device AI)
     ========================================================== */
  var MEMORY_KEY = 'faseeh_learner_memory_v3';
  function loadMemory() {
    try {
      return Object.assign({
        name: '',
        city: '',
        hobby: '',
        turns: 0,
        topicIdx: 0
      }, JSON.parse(localStorage.getItem(MEMORY_KEY)) || {});
    } catch (e) {
      return {
        name: '',
        city: '',
        hobby: '',
        turns: 0,
        topicIdx: 0
      };
    }
  }
  function saveMemory(mem) {
    try {
      localStorage.setItem(MEMORY_KEY, JSON.stringify(mem));
    } catch (e) {}
  }
  var SOCRATIC_QUESTIONS = [{
    q: 'لو سألتُكَ عن كتابٍ أو موقفٍ ترك في نفسك أثرًا عميقًا، فبِمَ تصفُه بلغةٍ مشرقة؟',
    hint: 'جرّب استعمال الفعل «أَثَّرَ فِي...» لا «أثّر على»!'
  }, {
    q: 'صِفْ لي مدينتَك أو قريتَك وقتَ الصباح الباكر كأنّك ترسم لوحةً أدبية.',
    hint: 'استعن بأوصاف مثل: نَسيمٌ عَليل، إشراقةٌ بَهيّة، سَكينة.'
  }, {
    q: 'ما المهارةُ أو العِلمُ الذي تطمحُ إلى إتقانه هذا العام؟ ولماذا اخترتَه؟',
    hint: 'اربط الجملة بـ «لِأَنَّ» أو «حِرْصًا عَلَى».'
  }, {
    q: 'في رأيك، كيف نحافظُ على جمال العربية الفصيحة في عصر التقنية والرسائل السريعة؟',
    hint: 'ابدأ بقولك: «أَرَى أَنَّ السبيلَ إلى ذلك...».'
  }, {
    q: 'حدِّثني عن فضيلةٍ تُكبِرُها في الناس، كالصدق أو الوفاء أو الحِلم عند الغضب.',
    hint: 'استشهد بموقفٍ أو حكمةٍ موجزة.'
  }, {
    q: 'لو أردتَ أن تنصحَ صديقًا يتعلّم العربية حديثًا، فما الوصيّةُ الذهبية التي تهديها إليه؟',
    hint: 'استعمل أسلوب الأمر اللطيف: «عَلَيْكَ بِـ...» أو «أُوصِيكَ أَنْ...».'
  }, {
    q: 'أيُّ فنون العربية أقربُ إلى قلبك: سِحْرُ الشعر، أم دقّةُ النحو، أم أسرارُ الصرف والاشتقاق؟',
    hint: 'علِّل اختيارك بجملةٍ متماسكة.'
  }];
  var HiwarTutor = {
    extractProfileFacts: function extractProfileFacts(text, mem) {
      var n = normAr(text);
      var m = n.match(/اسمي\s+([^\s]+)/);
      if (m && m[1].length >= 2 && !['هو', 'في', 'من'].includes(m[1])) mem.name = m[1];
      m = n.match(/من\s+(مدينه\s+|محافظه\s+)?(القاهره|الاسكندريه|كفر الشيخ|فوه|دمشق|الرياض|بغداد|عمان|الرباط|تونس|الخرطوم|مصر|الشام|المغرب|العراق|اليمن|السعوديه)/);
      if (m) mem.city = m[2];
    },
    tryAnswerLinguisticQuestion: function tryAnswerLinguisticQuestion(userText) {
      var clean = normAr(userText);

      // أ) سؤال عن الفرق اللغوي بين كلمتين (علم أصول اللغة وفقهها)
      if ((clean.includes('الفرق بين') || clean.includes('فرق بين')) && CORPUS.FURUQ_DB) {
        var _iterator4 = _createForOfIteratorHelper(CORPUS.FURUQ_DB),
          _step4;
        try {
          for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
            var f = _step4.value;
            var hitCount = f.keys.filter(function (k) {
              return clean.includes(normAr(k));
            }).length;
            if (hitCount >= 1) {
              return {
                type: 'scholarly_answer',
                badge: '📜 تحقيق في فقه اللغة والفروق اللغوية',
                body: "\u0633\u0624\u0627\u0644\u064C \u0631\u0641\u064A\u0639\u064C \u064A\u062F\u0644\u0651 \u0639\u0644\u0649 \u0630\u0648\u0642\u064D \u0644\u063A\u0648\u064A\u0651 \u0646\u0628\u064A\u0644! \u0625\u0644\u064A\u0643 \u0627\u0644\u0641\u0631\u0642 \u0627\u0644\u062F\u0642\u064A\u0642 \u0628\u064A\u0646 **\xAB".concat(f.pair[0], "\xBB** \u0648**\xAB").concat(f.pair[1], "\xBB**:\n\n").concat(f.rule, "\n\n\uD83D\uDCA1 \u062C\u0631\u0651\u0628 \u0627\u0644\u0622\u0646 \u0623\u0646 \u062A\u0636\u0639 \u0625\u062D\u062F\u0649 \u0627\u0644\u0643\u0644\u0645\u062A\u064A\u0646 \u0641\u064A \u062C\u0645\u0644\u0629\u064D \u0645\u0646 \u0625\u0646\u0634\u0627\u0626\u0643 \u062D\u062A\u0651\u0649 \u062A\u0631\u0633\u062E \u0641\u064A \u0645\u064E\u0644\u064E\u0643\u062A\u0643!")
              };
            }
          }
        } catch (err) {
          _iterator4.e(err);
        } finally {
          _iterator4.f();
        }
      }

      // ب) سؤال عن إعراب جملة — المحرّكُ المدمجُ مُعطَّلٌ (قرارُ المالك ١٧ ديسمبر):
      // كان يُعرِب كلماتِ السؤالِ نفسِه ويُجيب بثقةٍ زائفةٍ، فيُعلِّمُ الخطأ.
      if (clean.startsWith('اعرب') || clean.includes('ما اعراب') || clean.includes('اعراب جمله')) {
        return {
          type: 'scholarly_answer',
          badge: '⚖️ الإعرابُ الآليُّ مُعطَّلٌ مؤقّتًا',
          body: 'المحرّكُ الآليُّ للإعرابِ متوقّفٌ الآن: راجعْناه فوجدناه يُخطئ في تحديدِ الجملةِ المسؤولِ عنها، ولا يصحُّ أن نُعلِّمَك إعرابًا غيرَ موثوق.\n\n' + 'وإلى أن يُضبَطَ ويُتحقَّقَ منهُ سؤالًا سؤالًا: قسمُ «الإعراب» في الألعابِ مبنيٌّ على أسئلةٍ مُدقَّقةٍ من البنكِ، فاسألْ نفسَك فيها، أو أرسِلْ جملتَك للمختبرِ اللغويِّ ليُحلِّلها بمزوّدٍ خارجيٍّ حين يعمل.'
        };
      }

      // ج) سؤال عن الوزن الصرفي أو الجذر أو التحليل الصرفي لكلمة
      if (clean.includes('وزن ') || clean.includes('الميزان الصرفي') || clean.includes('جذر ') || clean.includes('حلل كلمه') || clean.includes('اصل كلمه')) {
        var stop = new Set(['ما', 'هو', 'هي', 'ايه', 'وزن', 'الميزان', 'الصرفي', 'لكلمه', 'كلمه', 'جذر', 'الجذر', 'الثلاثي', 'اللغوي', 'حلل', 'اصل', 'صرفيا', 'في', 'الصرف', 'اللغه', 'العربيه', 'وما', 'جذرها', 'وزنها']);
        var candidates = userText.replace(/[؟?!.:،"«»]/g, ' ').split(/\s+/).filter(function (w) {
          var nw = normAr(w);
          return nw && !stop.has(nw);
        });
        var targetWord = candidates[candidates.length - 1];
        if (targetWord) {
          var sarf = SarfEngine.analyzeWord(targetWord);
          if (sarf) {
            return {
              type: 'scholarly_answer',
              badge: '⚒️ الميزان الصرفي ومقاييس الجذور',
              body: "\u062A\u062D\u0644\u064A\u0644 \u0643\u0644\u0645\u0629 **\xAB".concat(sarf.word, "\xBB** \u0641\u064A \u0645\u064A\u0632\u0627\u0646 \u0627\u0644\u0635\u0631\u0641 \u0627\u0644\u0639\u0631\u0628\u064A:\n") + "\u2022 **\u0627\u0644\u062C\u0630\u0631 \u0627\u0644\u0644\u063A\u0648\u064A**: (".concat(sarf.root, ")\n") + "\u2022 **\u0627\u0644\u0645\u064A\u0632\u0627\u0646 \u0627\u0644\u0635\u0631\u0641\u064A**: **".concat(sarf.wazn, "**\n") + "\u2022 **\u0627\u0644\u0628\u0627\u0628 \u0648\u0627\u0644\u0635\u064A\u063A\u0629**: ".concat(sarf.type, "\n") + "\u2022 **\u0627\u0644\u0625\u0639\u0644\u0627\u0644 / \u0627\u0644\u0625\u0628\u062F\u0627\u0644 / \u0627\u0644\u0632\u0648\u0627\u0626\u062F**: ".concat(sarf.ilal, "\n") + "\u2022 **\u0623\u0635\u0644 \u0627\u0644\u0645\u0639\u0646\u0649 \u0641\u064A \u0645\u0642\u0627\u064A\u064A\u0633 \u0627\u0644\u0644\u063A\u0629**: ".concat(sarf.originMeaning)
            };
          }
        }
      }

      // د) سؤال عن مخرج حرف معين أو طريقة نطقه
      if (clean.includes('مخرج') || clean.includes('كيف انطق حرف') || clean.includes('نطق حرف')) {
        if (CORPUS.MAKHARIJ_DB) {
          for (var _i1 = 0, _Object$entries = Object.entries(CORPUS.MAKHARIJ_DB); _i1 < _Object$entries.length; _i1++) {
            var _Object$entries$_i = _slicedToArray(_Object$entries[_i1], 2),
              letter = _Object$entries$_i[0],
              info = _Object$entries$_i[1];
            if (clean.includes('حرف ال' + normAr(info.name.replace(/^ال/, ''))) || clean.includes(' ' + letter + ' ')) {
              return {
                type: 'scholarly_answer',
                badge: '🎙️ مختبر الأصوات ومخارج الحروف',
                body: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0646\u0637\u0642 \u0627\u0644\u0641\u0635\u064A\u062D \u0644\u062D\u0631\u0641 **".concat(info.name, " (").concat(letter, ")**:\n") + "\u2022 **\u0627\u0644\u0645\u062E\u0631\u062C \u0627\u0644\u062F\u0642\u064A\u0642**: ".concat(info.makhraj, " (").concat(info.zone, ").\n") + "\u2022 **\u0635\u0641\u0627\u062A\u0647 \u0627\u0644\u0635\u0648\u062A\u064A\u0629**: ".concat(info.sifat.join(' • '), ".\n") + "\u2022 **\u0648\u0635\u064A\u0651\u0629 \u0627\u0644\u0625\u062A\u0642\u0627\u0646**: ".concat(info.tip, "\n") + "\u2022 **\u0643\u0644\u0645\u0627\u062A \u0644\u0644\u062A\u0645\u0631\u064A\u0646 \u0628\u0635\u0648\u062A\u064D \u0639\u0627\u0644\u064D**: ".concat(info.drill.slice(0, 5).join(' — '), ".")
              };
            }
          }
        }
      }
      return null;
    },
    generateReply: function generateReply(userText, userWeakLetters) {
      var mem = loadMemory();
      mem.turns = (mem.turns || 0) + 1;
      this.extractProfileFacts(userText, mem);

      // 1. التحليل العصبي والصرفي والنحوي المتكامل للنص
      /* ١٫٢٠: النموذجُ العصبيُّ غيرُ مضبوطٍ في الحزمةِ أصلًا (FASEEH_NEURAL لا يُضبَطُ في أيِّ موضع)،
         فتصنيفُ القصدِ ثابتٌ كاذبٌ (daily_life). فحين يغيبُ النموذجُ لا تصنيفَ ولا مدحَ ولا درسَ:
         مجاملةٌ صريحةٌ إن كانت مجاملة، وإلّا اعترافٌ بأن القصدَ لم يُفهَم. */
      var modelAbsent = !(typeof window !== 'undefined' && window.FASEEH_NEURAL && window.FASEEH_NEURAL.W1);
      var neural = NeuralCore.predict(userText);
      var trans = DialectTransformer.transformText(userText);
      var directQ = this.tryAnswerLinguisticQuestion(userText);

      // حساب درجة الفصاحة المركّبة (تجمع الشبكة العصبية + خلوّ الكلام من العامية واللحن)
      var wordCount = Math.max(1, normAr(userText).split(' ').filter(Boolean).length);
      var errorPenalty = trans.corrections.length * 0.18 + trans.lahn.length * 0.20;
      var rawScore = neural.fushaProb * 0.55 + Math.max(0, 1 - errorPenalty) * 0.45;
      var fushaPercent = Math.max(12, Math.min(100, Math.round(rawScore * 100)));
      saveMemory(mem);

      // إذا كان سؤالًا علميًّا مباشرًا في النحو أو الصرف أو الفروق أو المخارج
      if (directQ) {
        return {
          fushaPercent: fushaPercent,
          intent: neural.intent,
          corrections: trans.corrections,
          lahn: trans.lahn,
          recastModern: trans.corrections.length ? trans.modern : null,
          recastLiterary: trans.corrections.length ? trans.literary : null,
          scholarlyCard: directQ,
          mainReply: null,
          followUp: null
        };
      }

      /* ١٫٢٠: السؤالُ لا يُفتَحُ بمدحٍ ولا يُقابَلُ بسؤالٍ دوّار.
         إن كان في البنكِ جوابٌ فقد أُجيبَ فوقُ؛ وإلّا فالصوابُ «لا أعرف» صريحةً —
         فالمدحُ مكانَ الجوابِ يُوهم الطالبَ أنه أُجيب، وهو أسوأُ من الاعتراف. */
      if (isKnowledgeAsk(userText)) {
        return {
          fushaPercent: fushaPercent,
          intent: neural.intent,
          corrections: trans.corrections,
          lahn: trans.lahn,
          recastModern: trans.corrections.length || trans.lahn.length ? trans.modern : null,
          recastLiterary: trans.corrections.length || trans.lahn.length ? trans.literary : null,
          scholarlyCard: null,
          mainReply: 'لا أعرفُ جوابَ هذا السؤال. الذي أُحسِنُه النحوُ والصرفُ والفروقُ اللغويةُ ومخارجُ الحروف؛ فاسألني في واحدٍ منها.',
          followUp: null
        };
      }

      if (modelAbsent) {
        var _safeC = safeCorrections(userText, trans.corrections);
        var _recastLine = buildRecast(userText, _safeC);
        var _hasCard = _safeC.length > 0 || trans.lahn.length > 0;
        return {
          fushaPercent: fushaPercent,
          intent: neural.intent,
          corrections: _safeC,
          lahn: trans.lahn,
          recastModern: null,
          recastLiterary: null,
          scholarlyCard: null,
          /* سطرٌ ختاميٌّ يُبنى بتطبيقِ التبديلاتِ الآمنةِ على نصِّ الطالبِ نفسِه — لا بصياغةٍ منفصلة */
          recastLine: _recastLine,
          /* ١٫٢٠: التصحيحُ إن وُجد، ثم الجوابُ، ثم «لم أفهم» — لا العكس.
             وإن رُفِضت التبديلاتُ كلُّها فلا بطاقةَ فارغة: «لم أفهم» أو تحيّة. */
          mainReply: _hasCard ? '' : (isSmallTalk(userText) ? smallTalkReply(userText) : (isGibberish(userText) ? 'لم أفهمْ قصدَك من هذه الجملة. اكتبْ سؤالًا في النحوِ أو الصرفِ أو الفروقِ، أو جملةً لتصوغَها لك بالفصحى.' : (function () {
            /* ١٫٢٦: الثناءُ يمرُّ على فاحصِ التركيبِ نفسِه؛ فإن أعادَ نصًّا مختلفًا فلا ثناء */
            /* ١٫٣٧: الثناءُ يُبنى من داخلِ checkFusha — لا بجوارِها. لا ثناءَ على نصٍّ رفضَته الدالّة. */
            /* ١٫٤٥: الحكمُ من judgeSentence وحدَها — نفسُ ما يقرأُه الشريط */
            var _jv = judgeSentence(userText);
            if (_jv.verdict === 'praise') return 'جملتُك فصيحةٌ، لم أجدْ فيها ما يُقوَّم.';
            if (_jv.verdict === 'fix') return 'الصياغةُ الأقربُ إلى الفصحى: «' + _jv.text + '».';
            if (_jv.verdict === 'unknown' && _jv.word) return 'لم أجدْ في جملتِك ما أُقوِّمُه، ولم أتبيَّنْ لفظَ «' + _jv.word + '».';
            if (_jv.verdict === 'unchecked') return 'لم أفحصِ التركيبَ فحصًا كافيًا، فلا أُوسِمُها بالفصحى.';
            if (_jv.verdict === 'unknown') return 'لم أتبيَّنْ كلَّ ألفاظِ جملتِك، فلا أُوسِمُها بالفصحى.';
            return 'لم أتبيَّنْ في جملتِك ما أُقوِّمُه بيقين؛ فأعِدْ صياغتَها أو اسألْني عن لفظٍ فيها.';
          })())),
          followUp: null
        };
      }

      // 2. بناء ردّ المعلم الأبوي الودود بحسب قصد المتحدث (Intent) وسجلّه الشخصي
      var addr = mem.name ? "\u064A\u0627 ".concat(mem.name) : 'يا صديقي النبيه';
      var opening = '';
      /* ١٫٣٧: لا مدحَ لأسلوبٍ إلّا إذا شهدَ فاحصُ التركيبِ نفسُه بأنّ الجملةَ فصيحة */
      var _verdictMain = checkFusha(userText);
      if (_verdictMain.ok && _verdictMain.allWitnessed && fushaPercent >= 88 && !trans.corrections.length && !trans.lahn.length) {
        var highPraises = ["\u0645\u0627 \u0623\u0628\u0647\u0649 \u0628\u064A\u0627\u0646\u064E\u0643 ".concat(addr, "! \u0639\u0628\u0627\u0631\u062A\u0643 \u0631\u0635\u064A\u0646\u0629\u064C \u062A\u062C\u0631\u064A \u0639\u0644\u0649 \u0633\u064E\u0646\u064E\u0646 \u0627\u0644\u0639\u0631\u0628 \u0627\u0644\u0641\u0635\u062D\u0627\u0621."), "\u0623\u062D\u0633\u0646\u062A\u064E \u0648\u0623\u062C\u062F\u062A\u064E ".concat(addr, "! \u0623\u0644\u0641\u0627\u0638\u0643 \u0646\u0642\u064A\u0651\u0629\u064C \u0648\u062A\u0631\u0627\u0643\u064A\u0628\u0643 \u0633\u0644\u064A\u0645\u0629\u064F \u0627\u0644\u0633\u0628\u0643."), "\u0644\u0644\u0647 \u062F\u0631\u064F\u0651\u0643 ".concat(addr, "! \u0647\u0643\u0630\u0627 \u064A\u0643\u0648\u0646 \u0627\u0644\u0645\u0646\u0637\u0642\u064F \u0627\u0644\u0641\u0635\u064A\u062D \u0627\u0644\u0645\u0634\u0631\u0642.")];
        opening = highPraises[mem.turns % highPraises.length];
      } else if (trans.corrections.length || trans.lahn.length) {
        opening = "\u0623\u062D\u0633\u0646\u062A\u064E \u0627\u0644\u062A\u0639\u0628\u064A\u0631 \u0639\u0646 \u0641\u0643\u0631\u062A\u0643 ".concat(addr, "! \u0648\u0643\u0645\u0627 \u064A\u064F\u0631\u0634\u0650\u062F \u0627\u0644\u0648\u0627\u0644\u062F\u064F \u0648\u0644\u062F\u064E\u0647 \u0628\u062D\u0628\u064D\u0651 \u0644\u064A\u0634\u062A\u062F\u064E\u0651 \u0639\u0648\u062F\u064F \u0628\u064A\u0627\u0646\u0647\u060C \u062F\u0639\u0646\u064A \u0623\u064F\u0647\u062F\u064A\u0643 \u0627\u0644\u0635\u064A\u0627\u063A\u0629 \u0627\u0644\u0623\u0641\u0635\u062D \u0644\u0645\u0627 \u0642\u0644\u062A\u064E:");
      } else {
        opening = (_verdictMain.ok && _verdictMain.allWitnessed)
          ? "\u062C\u0645\u064A\u0644\u064C \u0645\u0627 \u0630\u0643\u0631\u062A\u064E\u0647 ".concat(addr, "! \u0623\u0633\u0644\u0648\u0628\u0643 \u0648\u0627\u0636\u062D\u060C \u0648\u064A\u0632\u062F\u0627\u062F \u0625\u0634\u0631\u0627\u0642\u064B\u0627 \u0643\u0644\u0651\u0645\u0627 \u0623\u0637\u0644\u062A\u064E \u0627\u0644\u0646\u064E\u0651\u0641\u064E\u0633 \u0641\u064A \u0627\u0644\u062C\u0645\u0644 \u0627\u0644\u0645\u0631\u0643\u0651\u0628\u0629.")
          : "\u0633\u0623\u0642\u0631\u0623\u064F \u062C\u0645\u0644\u062A\u064E\u0643 \u0639\u0644\u0649 \u0645\u0647\u0644\u064D\u061B \u0648\u0641\u064A\u0647\u0627 \u0645\u0627 \u064A\u062D\u062A\u0627\u062C\u064F \u0646\u0638\u0631\u064B\u0627 \u0642\u0628\u0644\u064E \u0623\u0646 \u062A\u064F\u0648\u0633\u064E\u0645\u064E \u0628\u0627\u0644\u0641\u0635\u0627\u062D\u0629.";
      }

      // استجابة تفاعلية سياقية بحسب نيّة الكلام التي اكتشفتها الشبكة العصبية
      var intentReplies = {
        greeting: "\u0648\u0639\u0644\u064A\u0643 \u0627\u0644\u0633\u0644\u0627\u0645\u064F \u0648\u0627\u0644\u0631\u062D\u0645\u0629\u064F \u0648\u0627\u0644\u0625\u0643\u0631\u0627\u0645 ".concat(addr, "! \u064A\u0633\u0631\u0651\u0646\u064A \u063A\u0627\u064A\u0629\u064E \u0627\u0644\u0633\u0631\u0648\u0631 \u0623\u0646 \u0646\u062A\u062D\u0627\u0648\u0631 \u0628\u0627\u0644\u0641\u0635\u062D\u0649 \u0627\u0644\u0639\u0630\u0628\u0629.").concat(mem.city ? ' وتحيةٌ طيّبةٌ لأهل ' + mem.city + ' الكرام!' : ''),
        self_intro: "\u062A\u0634\u0631\u0651\u0641\u062A\u064F \u0628\u0645\u0639\u0631\u0641\u062A\u0643 ".concat(addr).concat(mem.city ? ' وبأهل ' + mem.city : '', "! \u062D\u0628\u064F\u0651\u0643 \u0644\u0644\u0639\u0631\u0628\u064A\u0629 \u062E\u0637\u0648\u0629\u064C \u0645\u0628\u0627\u0631\u0643\u0629 \u0646\u062D\u0648 \u0625\u062A\u0642\u0627\u0646 \u0623\u0641\u0635\u062D \u0627\u0644\u0644\u063A\u0627\u062A \u0648\u0623\u063A\u0646\u0627\u0647\u0627 \u0627\u0634\u062A\u0642\u0627\u0642\u064B\u0627."),
        work_study: "\u0628\u0627\u0631\u0643 \u0627\u0644\u0644\u0647 \u0641\u064A \u0633\u0639\u064A\u0643 \u0648\u0627\u062C\u062A\u0647\u0627\u062F\u0643! \u0625\u0646\u0651 \u0627\u0644\u062C\u0645\u0639\u064E \u0628\u064A\u0646 \u0625\u062A\u0642\u0627\u0646 \u0627\u0644\u0639\u0645\u0644 \u0623\u0648 \u0627\u0644\u062F\u0631\u0627\u0633\u0629 \u0648\u0628\u064A\u0646 \u0641\u0635\u0627\u062D\u0629 \u0627\u0644\u0644\u0633\u0627\u0646 \u064A\u0645\u0646\u062D \u0627\u0644\u0645\u0631\u0621\u064E \u0647\u064A\u0628\u0629\u064B \u0648\u062D\u0636\u0648\u0631\u064B\u0627 \u0648\u0625\u0642\u0646\u0627\u0639\u064B\u0627.",
        hobby_reading: "\u0646\u0650\u0639\u0652\u0645\u064E \u0627\u0644\u0647\u0648\u0627\u064A\u0629\u064F \u0645\u0627 \u0627\u062E\u062A\u0631\u062A\u064E! \u0641\u0645\u0637\u0627\u0644\u0639\u0629\u064F \u0627\u0644\u0623\u062F\u0628 \u0627\u0644\u0631\u0641\u064A\u0639 \u0648\u0627\u0644\u0634\u0639\u0631 \u0627\u0644\u0641\u0635\u064A\u062D \u0647\u064A \u0627\u0644\u0631\u0651\u0627\u0641\u062F\u064F \u0627\u0644\u0623\u0639\u0638\u0645 \u0644\u062A\u0646\u0645\u064A\u0629 \u0627\u0644\u0633\u0644\u064A\u0642\u0629 \u0627\u0644\u0644\u063A\u0648\u064A\u0629 \u0628\u0644\u0627 \u062A\u0643\u0644\u0651\u0641.",
        family_friends: "\u062D\u0641\u0638 \u0627\u0644\u0644\u0647\u064F \u0644\u0643 \u0623\u0647\u0644\u064E\u0643 \u0648\u0623\u062D\u0628\u0627\u0628\u064E\u0643\u061B \u0648\u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629\u064F \u0627\u0644\u0644\u0637\u064A\u0641\u0629 \u0645\u0639 \u0627\u0644\u0645\u0642\u0631\u0651\u0628\u064A\u0646 \u0641\u0631\u0635\u0629\u064C \u0630\u0647\u0628\u064A\u0629 \u0644\u0627\u0633\u062A\u0639\u0645\u0627\u0644 \u0645\u0641\u0631\u062F\u0627\u062A \u0627\u0644\u0648\u062F\u0651 \u0627\u0644\u0641\u0635\u064A\u062D\u0629.",
        feelings_goals: "\u0637\u064F\u0645\u0648\u062D\u064C \u0646\u0628\u064A\u0644\u064C \u0648\u0647\u0645\u0651\u0629\u064C \u0639\u0627\u0644\u064A\u0629! \u062A\u0630\u0643\u0651\u0631 \u0642\u0648\u0644 \u0627\u0644\u0645\u062A\u0646\u0628\u064A: \xAB\u0639\u0644\u0649 \u0642\u064E\u062F\u0652\u0631\u0650 \u0623\u0647\u0644\u0650 \u0627\u0644\u0639\u0632\u0645\u0650 \u062A\u0623\u062A\u064A \u0627\u0644\u0639\u0632\u0627\u0626\u0645\u064F\xBB\u060C \u0648\u0628\u0627\u0644\u0645\u062F\u0627\u0648\u0645\u0629 \u0627\u0644\u064A\u0633\u064A\u0631\u0629 \u0633\u062A\u063A\u062F\u0648 \u0627\u0644\u0641\u0635\u062D\u0649 \u0637\u0628\u0639\u064B\u0627 \u0639\u0644\u0649 \u0644\u0633\u0627\u0646\u0643.",

        gratitude: "\u0639\u0644\u0649 \u0627\u0644\u0631\u064F\u0651\u062D\u0628\u0650 \u0648\u0627\u0644\u0633\u064E\u0651\u0639\u0629 ".concat(addr, "! \u0633\u0639\u0627\u062F\u062A\u064F\u0646\u0627 \u0627\u0644\u0643\u0628\u0631\u0649 \u0623\u0646 \u0646\u0631\u0627\u0643 \u062A\u0631\u062A\u0642\u064A \u0645\u062F\u0627\u0631\u062C\u064E \u0627\u0644\u0641\u0635\u0627\u062D\u0629 \u0648\u0627\u0644\u0628\u064A\u0627\u0646 \u064A\u0648\u0645\u064B\u0627 \u0628\u0639\u062F \u064A\u0648\u0645."),
        confusion: "\u0647\u0648\u0650\u0651\u0646 \u0639\u0644\u064A\u0643 ".concat(addr, "\u061B \u0641\u0643\u0644\u064F\u0651 \u0639\u0644\u0645\u064D \u064A\u0628\u062F\u0623 \u0628\u0645\u0633\u0623\u0644\u0629\u064D \u062A\u0633\u062A\u063A\u0644\u0642 \u062B\u0645 \u062A\u0646\u062C\u0644\u064A \u0628\u0627\u0644\u0645\u062B\u0627\u0644 \u0648\u0627\u0644\u062A\u062F\u0631\u064A\u0628. \u0627\u0633\u0623\u0644\u0646\u064A \u0645\u0628\u0627\u0634\u0631\u0629\u064B \u0639\u0646 \u0623\u064A \u0643\u0644\u0645\u0629\u064D \u0623\u0648 \u0642\u0627\u0639\u062F\u0629\u064D \u0648\u0633\u0623\u0641\u0635\u0651\u0644\u0647\u0627 \u0644\u0643 \u062A\u0641\u0635\u064A\u0644\u064B\u0627!"),
        ask_fasih: "\u0646\u0650\u0639\u0652\u0645\u064E \u0627\u0644\u0637\u0644\u0628! \u0627\u0646\u0638\u0631 \u0625\u0644\u0649 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062A\u0635\u0648\u064A\u0628 \u0648\u0627\u0644\u0627\u0631\u062A\u0642\u0627\u0621 \u0627\u0644\u0623\u0633\u0644\u0648\u0628\u064A \u0623\u062F\u0646\u0627\u0647 \u0644\u062A\u0631\u0649 \u0643\u064A\u0641 \u062A\u062A\u062D\u0648\u0651\u0644 \u0627\u0644\u0639\u0628\u0627\u0631\u0629 \u0625\u0644\u0649 \u0641\u0635\u062D\u0649 \u0633\u0644\u0633\u0629\u064D \u0648\u0628\u0644\u064A\u063A\u0629."
      };
      /* ١٫٢٠: لا جملةَ ثابتةً تُلصَقُ بكلِّ ردٍّ. إن لم يُفهَمْ قصدُ المتعلّمِ قيلَ ذلك صريحًا،
         فلا يُوهِمُه التطبيقُ أنه فهم رسالتَه وهو لم يفهمها. */
      var contextLine = intentReplies[neural.intent] || 'لم أفهمْ قصدَك من هذه الجملة. اكتبْ سؤالًا في النحوِ أو الصرفِ أو الفروقِ، أو جملةً لتصوغَها لك بالفصحى.';

      // اختيار سؤال متابعة ذكي يستهدف الحروف أو القواعد التي يضعف فيها المتعلم
      var followUpObj = SOCRATIC_QUESTIONS[mem.topicIdx % SOCRATIC_QUESTIONS.length];
      mem.topicIdx = (mem.topicIdx || 0) + 1;
      saveMemory(mem);
      var weakPrompt = '';
      if (userWeakLetters && userWeakLetters.length) {
        var topL = userWeakLetters[0];
        var mInfo = CORPUS.MAKHARIJ_DB && CORPUS.MAKHARIJ_DB[topL];
        if (mInfo) {
          weakPrompt = "\n\uD83C\uDFAF **\u062A\u062F\u0631\u064A\u0628\u064C \u062E\u0641\u064A\u0651 \u0644\u0646\u0642\u0637\u0629 \u0636\u0639\u0641\u0643 (".concat(mInfo.name, ")**: \u062D\u0627\u0648\u0644 \u0641\u064A \u0625\u062C\u0627\u0628\u062A\u0643 \u0627\u0644\u0642\u0627\u062F\u0645\u0629 \u0623\u0646 \u062A\u0648\u0638\u0651\u0641 \u0643\u0644\u0645\u0629\u064B \u0645\u062B\u0644 \xAB").concat(mInfo.drill[0], "\xBB \u0623\u0648 \xAB").concat(mInfo.drill[1], "\xBB \u0628\u0635\u0648\u062A\u0643 \u0627\u0644\u0648\u0627\u0636\u062D!");
        }
      }
      return {
        fushaPercent: fushaPercent,
        intent: neural.intent,
        corrections: trans.corrections,
        lahn: trans.lahn,
        recastModern: trans.corrections.length || trans.lahn.length ? trans.modern : null,
        recastLiterary: trans.corrections.length || trans.lahn.length ? trans.literary : null,
        scholarlyCard: null,
        /* ١٫٢٠: المدحُ لا يتصدَّرُ الردَّ — يأتي بعد الكلامِ لا قبله */
        mainReply: contextLine + (opening ? '\n' + opening : ''),
        followUp: "\uD83D\uDCAC **\u0633\u0624\u0627\u0644\u064F \u0627\u0644\u062D\u0648\u0627\u0631**: ".concat(followUpObj.q, "\n\uD83D\uDCA1 *").concat(followUpObj.hint, "*").concat(weakPrompt)
      };
    }
  };
  window.FaseehAI = {
    normAr: normAr,
    safeCorrections: safeCorrections,
    buildRecast: buildRecast,
    stripHarakatKeepLetters: stripHarakatKeepLetters,
    NeuralCore: NeuralCore,
    SarfEngine: SarfEngine,
    NahwEngine: NahwEngine,
    DialectTransformer: DialectTransformer,
    PhoneticsEngine: PhoneticsEngine,
    HiwarTutor: HiwarTutor,
    polishSentence: polishSentence,
    recastSentence: recastSentence,
    checkFusha: checkFusha,
    diffNotes: diffNotes,
    witnessActive: function () { return _witnessRan; },
    judgeSentence: judgeSentence,
    /* ١٫٥٣: بوّابةٌ واحدةٌ يُمرَّرُ عليها كلُّ نصٍّ نُعرِضُه — كلامُ الطالبِ وكلُّ ما نولِّدُه له */
    gateText: function (t) {
      try { return judgeSentence(t).verdict === 'praise'; } catch (e) { return false; }
    },
  };
})();
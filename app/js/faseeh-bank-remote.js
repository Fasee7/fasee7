/* =====================================================================
   فصيح — حِزَمُ البنكِ لكلِّ مستوى (٦٫٠٠ · قرارُ المالكِ ١٤ ديسمبر)
   ---------------------------------------------------------------------
   التطبيقُ يبقى خفيفًا: لا بنكَ كاملٌ داخلَ الحزمةِ. المستخدمُ يختارُ مستواهُ
   أوّلَ تشغيلٍ فيُنزَّلُ حزمةُ مستواهُ وحدَها **داخلَ التطبيقِ** (بلا متصفّحٍ
   ولا تطبيقٍ خارجيّ)، تُحفَظُ على الجهازِ، ثم يعملُ كلُّ شيءٍ بلا اتصال.
   وتغييرُ المستوى أو تنزيلُ مستوى آخرَ من الإعداداتِ متاحٌ في أيِّ وقت.

   المسارُ الأصليُّ (داخلَ الـAPK): bankGet (تنزيلٌ بتقدُّمٍ) ⟶ gunzipLocal
   (فكُّ الضغطِ محلّيًّا) ⟶ bankTextChunks (قراءةٌ مجزَّأةٌ) ⟶ JSON.parse ⟶ إدخال.
   مسارُ الويبِ (معاينة/اختبار): fetch ⟶ DecompressionStream ⟶ إدخال.
   ===================================================================== */
(function () {
  'use strict';

  /* قابلةٌ للتجاوزِ في الاختبارِ المحليّ: window.FASEEH_PACKS_BASE */
  var BASE = typeof window !== 'undefined' && window.FASEEH_PACKS_BASE || 'https://fasee7.github.io/fasee7/banks/';
  var LS_LEVEL = 'faseeh_level_v1';
  var LS_DONE = 'faseeh_pack_done_'; /* LS_DONE + levelId = '1' بعد نجاحِ التنزيل */
  /* ١٦٤: تحديثُ الحزم — اسمُ الملفِ المثبَّتِ وعددُ صفوفِه، وبيانٌ يُقرأُ عندَ الطلبِ لا عندَ الإقلاع */
  var LS_PFILE = 'faseeh_pack_file_';
  var LS_PROWS = 'faseeh_pack_rows_';
  var LS_PSHA = 'faseeh_pack_sha_'; /* ٢٨١x: بصمةُ الحزمةِ المثبَّتة */
  var _manifest = null, _manifestBusy = false, _manifestCbs = [];
  var _forceReplace = false, _expectEntry = null, _updateCb = null;

  var LEVELS = [
  /* ٦٫٠٣٫١٣ (أسماءُ المالكِ الخمسة، ١٩ ديسمبر): الاسمُ المعروضُ في الشيفرةِ وقيمةُ level في البنكِ كما هي.
     المشحونُ قسمان: الأطفالُ (حين يكتملُ بنكُ ٩–١٢) والناشئةُ (المشحونةُ اليوم). واسمُ المستوى المعتمدُ
     في كلِّ الشاشاتِ اسمُ الحزمةِ نفسِه: الأطفال · الناشئة · الشباب · محبو اللغة · المتخصصون. */
  {
    id: 'أطفال',
    bank: 'kids',
    tier: 'tkids',
    label: 'الأطفال',
    sub: '٩–١٢',
    file: 'bank-kids.json.gz',
    bundled: 'banks/bank-kids.json.gz'
  }, {
    id: 'ناشئ',
    bank: 'nashia',
    tier: 't13',
    label: 'الناشئة',
    sub: '١٣–١٧',
    file: 'bank-nashia.json.gz',
    bundled: 'banks/bank-nashia.json.gz'
  }, {
    id: 'شباب',
    bank: 'shabab',
    tier: 't18',
    label: 'الشباب',
    sub: '١٨–٢٤',
    file: 'bank-shabab.json.gz'
  }, {
    id: 'محب',
    bank: 'muhibu',
    tier: 't25',
    label: 'محبو اللغة',
    sub: '٢٥ فأكثر',
    file: 'bank-muhibu.json.gz'
  }, {
    id: 'متخصص',
    bank: 'mutakhasis',
    tier: 'tpro',
    label: 'المتخصصون',
    sub: 'أعلى المستويات',
    file: 'bank-mutakhasis.json.gz'
  }];
  /* أعدادُ المستوياتِ من الملفِّ المولَّدِ عندَ البناء (js/faseeh-bank-counts.js · من الحزمِ المشحونة):
     لا رقمَ مكتوبٌ بيد. والثوابتُ أعلاه تبقى احتياطًا إن غابَ الملف. */
  try {
    var __G = window.FASEEH_BANK_COUNTS && window.FASEEH_BANK_COUNTS.levels;
    if (__G) LEVELS.forEach(function (L) {
      var g = __G[L.id];
      if (g) {
        if (g.rows) L.rows = g.rows;
        if (g.kb) L.kb = g.kb;
        if (g.file) L.file = g.file;
      }
    });
  } catch (e) {}
  var _state = 'idle'; /* idle|needs-level|decompress|reading|parsing|ready|error */
  var _pct = 0;
  var _pctKnown = true; /* 6.02.3 (البند ٨): هل تُبلِغ الشبكةُ بحجمِ الملف؟ */
  var lastBytes = 0; /* 6.02.3 (البند ١٠): الحجمُ الفعليُّ المنزَّلُ من Content-Length */
  var lastAttemptLevel = null;
  var autoRetried = {}; /* 6.02.3 (البند ١١): محاولةٌ تلقائيةٌ واحدةٌ لكلِّ مستوى */
  var errKind = '';
  var progressCbs = [];
  var stateCbs = [];
  var booted = false;
  var busyLevel = null;
  var attemptGen = 0; /* 6.02.2: رمزُ جيلٍ لكلِّ محاولة — نداءاتُ المحاولةِ المهجورةِ تُهمَل */

  function lsGet(k) {
    try {
      return window.localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }
  function lsSet(k, v) {
    try {
      window.localStorage.setItem(k, v);
    } catch (e) {}
  }
  function bridge() {
    return window.AndroidBridge || null;
  }

  /* 6.02.3 (البند ١٢): مساراتُ الحزمِ تُبنى في مكانٍ واحدٍ وباسمٍ منقًّى — لا «..» ولا شرطةُ مائلةٍ ولا مسافة */
  function safeSeg(v) {
    return String(v == null ? '' : v).replace(/[^\u0621-\u064Aa-zA-Z0-9._-]/g, '_').replace(/\.\./g, '_');
  }
  function packGz(level) {
    return 'packs/' + safeSeg(level.file);
  }
  function packJson(level) {
    return 'packs/' + safeSeg(level.id) + '.json';
  }
  /* 6.02.3 (البند ٦): لا يبقى ملفٌّ ناقصٌ على الجهازِ بعدَ فشلٍ */
  function cleanupPack(level) {
    var B = bridge();
    try {
      if (B && typeof B.deletePack === 'function') {
        B.deletePack(packGz(level));
        B.deletePack(packJson(level));
      }
    } catch (e) {}
  }
  function setState(s) {
    _state = s;
    stateCbs.slice().forEach(function (f) {
      try {
        f(s);
      } catch (e) {}
    });
  }
  function setPct(p) {
    _pct = Math.max(0, Math.min(100, Math.round(p)));
    progressCbs.slice().forEach(function (f) {
      try {
        f(_pct);
      } catch (e) {}
    });
  }
  function fail(kind) {
    errKind = kind || 'io';
    try { if (window.faseehLogError) window.faseehLogError('bank-remote', 'fail', errKind); } catch (e) {}
    setState('error');
  }
  function levelById(id) {
    for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i];
    return null;
  }
  function levelByTier(tier) {
    for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].tier === tier) return LEVELS[i];
    return null;
  }
  function currentLevel() {
    /* ١٣٧: الافتراضُ «الناشئة» لا «الأطفال» — لا يهبطُ المستخدمُ على بنكٍ لم يخترْه */
    return lsGet(LS_LEVEL) || 'ناشئ';
  }
  function isInstalled(id) {
    return !!id && lsGet(LS_DONE + id) === '1';
  }
  function installedLevels() {
    var out = [];
    for (var i = 0; i < LEVELS.length; i++) if (isInstalled(LEVELS[i].id)) out.push(LEVELS[i].id);
    return out;
  }

  /* إدخالُ نصِّ JSON في المحرّكِ بالاستبدالِ الكاملِ */
  /* 6.02.2: البنكُ يُعاد بناؤه من المستوى المختارِ وحدَه — لا أقسامَ من مستوى آخر */
  function statsSnapshot() {
    var L = window.FaseehBankLoader;
    if (!L || !L.stats) return null;
    var st = L.stats();
    return {
      files: st.files,
      rows: st.rows,
      sections: st.sections,
      bad: st.bad,
      source: st.source,
      lastFile: st.lastFile
    };
  }
  function statsRestore(snap) {
    if (!snap) return;
    var L = window.FaseehBankLoader;
    if (!L || !L.stats) return;
    var st = L.stats();
    st.files = snap.files;
    st.rows = snap.rows;
    st.sections = snap.sections;
    st.bad = snap.bad;
    st.source = snap.source;
    st.lastFile = snap.lastFile;
  }
  function clearCounters() {
    var L = window.FaseehBankLoader;
    if (!L || !L.stats) return;
    var st = L.stats();
    st.files = 0;
    st.rows = 0;
    st.sections = {};
    st.bad = [];
    st.source = '';
    st.lastFile = '';
  }
  /* ٢٨٧: صفوفُ بنكِ الطوارئِ تُنسَخُ كما هي، فما كان فيها tier/answer نصًّا رقميًّا
     يفلتُ من مقارناتِ الألعابِ الصارمةِ (q.tier === 1) ويُستبدَلُ answer بالصفرِ
     في faseeh-games-ui.js:1144 — فيُعدُّ الخيارُ الأوّلُ صحيحًا. يُطبَّعُ هنا بنفسِ
     تطبيعِ الحمّالِ (faseeh-bank-loader.js:24-28) ولا يُمسُّ غيرُ النصِّ الرقميّ. */
  function _numField(v) {
    if (typeof v === 'string' && v.trim() !== '' && /^\d+$/.test(v.trim())) return parseInt(v.trim(), 10);
    return v;
  }
  function _normalizedRow(r) {
    if (!r || (typeof r.tier !== 'string' && typeof r.answer !== 'string')) return r;
    var row = {};
    for (var f in r) if (Object.prototype.hasOwnProperty.call(r, f)) row[f] = r[f];
    row.tier = _numField(r.tier);
    row.answer = _numField(r.answer);
    return row;
  }
  /* بنكُ الطوارئِ المضمَّن: يُعاد فقط حين لا مستوى مثبَّتًا */
  function restoreEmergency() {
    var eb = {};
    try {
      (window.FASEEH_EMERGENCY_BANK || []).forEach(function (r) {
        var k = r._game || r.section;
        if (!k) return;
        (eb[k] = eb[k] || []).push(_normalizedRow(r));
      });
    } catch (e) {}
    window.FaseehImportedBank = eb;
    try {
      if (window.FaseehSections && FaseehSections.reset) FaseehSections.reset();
    } catch (e) {}
    try {
      if (window.FaseehQuestionFactory && FaseehQuestionFactory.resetCache) FaseehQuestionFactory.resetCache();
    } catch (e) {}
    clearCounters();
  }
  /* مستوى مثبَّتٌ لكن ملفُّه مفقودٌ أو تالف: صفّر العلم واعرض إعادةَ التنزيل */
  function abandonLevel(level) {
    try {
      localStorage.removeItem(LS_DONE + level.id);
    } catch (e) {}
    if (currentLevel() === level.id) {
      try {
        localStorage.removeItem(LS_LEVEL);
      } catch (e) {}
    }
    restoreEmergency();
    setState('needs-level');
    try {
      if (typeof window.toast === 'function') window.toast('تعذّر تجهيزُ بنكِ مستواكَ على هذا الجهاز. اخترْ مستوى لإعادةِ تنزيله.');
    } catch (e) {}
    try {
      openChooser(level.id);
    } catch (e) {}
  }
  function ingest(text, level) {
    /* ١٠٣: البنكُ الكاملُ يُستبدِلُ عدَّ الطوارئِ لا يُضافُ إليه — كانَ العدُّ يتضاعفُ (٧٤٦٠ بدل ٤٧٨٠) */
    try { if (window.FaseehSections && FaseehSections.reset) FaseehSections.reset(); } catch (e) {}
    setState('parsing');
    var L = window.FaseehBankLoader;
    if (!L || !L.loadFromFileText) {
      fail('loader');
      return false;
    }
    var prevBank = window.FaseehImportedBank,
      snap = statsSnapshot();
    /* ١٫٢٠: التركيبُ إضافةٌ لا استبدال. كان هنا مسحٌ كاملٌ (FaseehImportedBank = {} + FaseehSections.reset
       + clearCounters + replace:true) فكان تنزيلُ حزمةِ قسمٍ واحدٍ يُسقِطُ كلَّ قسمٍ ليس فيها —
       ومنه قسمُ «دياجير»: تهبط البطاقاتُ من ٣٤ إلى ٣٣. الآن تُضاف صفوفُ الحزمةِ فوقَ ما عند المستخدم،
       ويُبطَلُ مخزونُ المصنعِ وحدَه كي تظهر الأسئلةُ الجديدة. */
    try {
      if (window.FaseehQuestionFactory && FaseehQuestionFactory.resetCache) FaseehQuestionFactory.resetCache();
    } catch (e) {}
    /* ١٥٧: مستوى الأطفالِ يُستبدَلُ لا يُضاف — كانَ بنكُ الطوارئِ (أقسامُ الكبار) يبقى معه،
       فتظهرُ أسئلةُ كبارٍ في أقسامِ الأطفالِ وتنزاحُ مواضعُ الصفوف. الآنَ حزمةُ الأطفالِ وحدَها. */
    /* ١٦٤: التحديثُ استبدالٌ كاملٌ لا إضافة — وإلّا بقيت صفوفٌ حُذِفت من الحزمةِ الجديدة */
    if (_expectEntry && _expectEntry.txthash) {
      var _h = 5381, _tx = String(text);
      for (var _ci = 0; _ci < _tx.length; _ci++) _h = ((_h << 5) + _h + _tx.charCodeAt(_ci)) | 0;
      if (String(_h >>> 0) !== String(_expectEntry.txthash)) {
        _forceReplace = false; _expectEntry = null;
        fail('hash');
        return false;
      }
    }
    var r = L.loadFromFileText(text, {
      name: level.file,
      source: 'pack-' + level.id,
      /* ٢٥٣: التركيبُ إضافةٌ لا استبدال — كان replace:true يُسقِطُ عشرَ بطاقاتِ طوارئَ
         (qul · afsah · dakhil · rasm · alghaz · gharib · masdar · tahwil · kutub · diyajir)
         لحظةَ اكتمالِ الحزمة. الاستبدالُ لمستوى الأطفالِ وحدَه. */
      replace: level.id === 'أطفال',
      onlySections: level.id === 'أطفال' ? ['kid_wt', 'kid_sl', 'kid_gr', 'kid_im', 'kid_rd'] : null
    });
    if (!r || !r.ok || !r.added) {
      window.FaseehImportedBank = prevBank;
      statsRestore(snap);
      fail(r && r.err || 'empty');
      return false;
    }
    /* ١٦٢: تنقيةُ الدمجِ — البنكُ الطارئُ المضمَّنُ لا يعرفُ مستوى، فكانت مفاتيحُه التي ليست
       في حزمةِ المستوى تبقى بعدَ التثبيت (صفَّا «أمثال» الناشئيَّانِ دخلا متخصصًا).
       تُحذَفُ مفاتيحُ الطوارئِ وحدَها؛ ما أضافَه المستخدمُ من مستوى آخرَ لا يُمسّ. */
    /* ١٧٠: عزلُ جلسةِ الطفلِ على مستوى البياناتِ بعدَ كلِّ تركيبٍ — لا إخفاءٌ بصريّ */
    try {
      /* ٢٥٣: شرطٌ مزدوج — لا يُقلَّم البنكُ إلّا إذا كان المطلوبُ أطفالًا والمستوى الحاليُّ أطفالًا */
      if (level.id === 'أطفال' && currentLevel() === 'أطفال' && window.FaseehImportedBank) {
        Object.keys(window.FaseehImportedBank).forEach(function (k) {
          if (String(k).indexOf('kid_') !== 0) delete window.FaseehImportedBank[k];
        });
      }
    } catch (eK) {}
    try {
      /* ٢٥٣: كانت الحلقةُ تحذف **المفتاحَ كلَّه**، فتحذف معه صفوفَ الحزمةِ الجديدةِ في القسمِ نفسِه
         (البنكُ كان ينزل من ٣٧ مفتاحًا إلى ٥). الصواب: تُحذَف صفوفُ الطوارئِ وحدَها بالمعرِّف،
         وفي الأقسامِ التي تُغطّيها الحزمةُ فقط — والأقسامُ غيرُ المُغطّاةِ تبقى ظاهرة. */
      var __pk = (r && r.keys) || [];
      /* ٢٧٦: كانَ هذا الفلترُ يحذفُ من الحزمةِ المُثبَّتةِ **كلَّ صفٍّ معرِّفُهُ في البنكِ الطارئِ
         المضمَّن** — والطارئُ نفسُهُ مولَّدٌ من الحزمِ نفسِها، فمعرِّفاتُه معرِّفاتُ صفوفِ الحزمةِ.
         النتيجةُ المقيسة: ٥٦٨ صفًّا سليمًا تُحذَفُ من حزمةِ الشبابِ بعدَ كلِّ تثبيت (٢٥٬١٠٩ ← ٢٤٬٥٤١)،
         ويظهرُ للمستخدمِ بانرُ «سقطَ ٥٦٨ صفًّا». وصفوفُ الحزمةِ تُغني عن الطوارئِ أصلًا: كلُّ قسمٍ
         تُغطّيهِ الحزمةُ يُستبدَلُ بصفوفِها في المُدخِل، فلا صفَّ طارئًا يبقى داخلَها.
         فالحذفُ بالمعرِّفِ ضررٌ صافٍ — أُلغي، والأقسامُ غيرُ المُغطّاةِ تبقى كما هيَ. */
      var __removed = [];
      /* ٢٥٥: صفوفُ الأطفالِ لا تدخلُ بنكَ مستوى غيرِ الأطفال — تُقطَّع عند التثبيتِ لا تُخفى في العرض */
      if (level.id !== 'أطفال' && window.FaseehImportedBank) {
        Object.keys(window.FaseehImportedBank).forEach(function (k) {
          if (String(k).indexOf('kid_') === 0) { delete window.FaseehImportedBank[k]; return; }
          var arr = window.FaseehImportedBank[k];
          if (Array.isArray(arr)) window.FaseehImportedBank[k] = arr.filter(function (row) {
            var sec = String((row && (row.sci || row.section)) || '');
            return sec.indexOf('kid_') !== 0;
          });
        });
      }
      /* ٢٨٦: الدمجُ نفسُه يحترمُ المستوى — لا العرضُ وحدَه.
         كان بنكُ الطوارئِ يُدخِلُ صفوفًا من مستوياتٍ أخرى في الكائنِ المحمَّل
         (diy_000001/9/17/25 من «المتخصصون» داخلَ جلسةِ الشباب): العدّاداتُ صحيحةٌ
         لأن المُدخِلَ يرفضُها، لكن الكائنَ يحملُ ٢٥٬٠٩٣ بدل ٢٥٬٠٨٩، فأيُّ كودٍ يعدُّ
         أو يبحثُ في الكائنِ يرى رقمًا غلط. تُصفَّى هنا بالاسمِ، والصفوفُ بلا `level`
         (تحدياتُ المستخدم) لا تُمسّ. */
      try {
        var __lbl = '';
        try { if (window.FaseehSections && FaseehSections.levelLabel) __lbl = String(FaseehSections.levelLabel() || ''); } catch (eL) {}
        if (!__lbl && level && level.label) __lbl = String(level.label);
        if (__lbl && window.FaseehImportedBank) {
          var __dropped = 0;
          Object.keys(window.FaseehImportedBank).forEach(function (k) {
            var arr = window.FaseehImportedBank[k];
            if (!Array.isArray(arr)) return;
            var keep = arr.filter(function (row) {
              if (!row || row.level == null || row.level === '') return true;
              return String(row.level) === __lbl;
            });
            __dropped += arr.length - keep.length;
            if (keep.length) window.FaseehImportedBank[k] = keep;
            else delete window.FaseehImportedBank[k];
          });
          if (__dropped) {
            window.__FaseehLevelRowsDropped = (window.__FaseehLevelRowsDropped || 0) + __dropped;
            try { if (window.FaseehSections && FaseehSections.recount) FaseehSections.recount(); } catch (eR) {}
          }
        }
      } catch (eLv) {}
      window.__FaseehEmergencyRemoved = __removed;
      if (__removed.length && window.FaseehSections && FaseehSections.recount) FaseehSections.recount();
    } catch (eK) {}
    lsSet(LS_DONE + level.id, '1');
    lsSet(LS_LEVEL, level.id);
    /* ١٦٤: ما ثُبِّتَ فعلًا — اسمُ الملفِ وعددُ الصفوفِ، لأجلِ مقارنةِ البيان */
    try {
      lsSet(LS_PFILE + level.id, String(level.file || ''));
      var _rn = 0, _bk = window.FaseehImportedBank || {};
      Object.keys(_bk).forEach(function (k) { _rn += (_bk[k] || []).length; });
      lsSet(LS_PROWS + level.id, String(_rn));
      /* ٢٨١x: نحفظُ بصمةَ الحزمةِ المثبَّتةِ كما حُدِّدت في bank-counts، لتكونَ المقارنةُ
         بالبصمةِ لا بعددِ صفوفٍ قد يأتي من مدخلٍ آخر. */
      var _ce = expectedEntry(level);
      if (_ce && _ce.sha256) lsSet(LS_PSHA + level.id, String(_ce.sha256).toLowerCase());
    } catch (eF) {}
    _forceReplace = false;
    _expectEntry = null;
    if (_updateCb) { var _uf = _updateCb; _updateCb = null; try { _uf(true); } catch (eU) {} }
    /* 6.03: ربطُ سجلِّ العرضِ (بتّات) بحزمةِ المستوى + هجرةٌ لمرةِ واحدةٍ من خرائطِ المعرّفاتِ القديمة */
    try {
      if (window.FaseehSeen) {
        /* ١٥٧: البصمةُ من معرّفاتِ الحزمةِ وحدَها لا من قائمةِ أقسامِ البنكِ المدمَج (كانت تتغيّرُ بسباقِ التحميل) */
        var __ids = [], __k, __i, __h = 5381, __s, __c;
        for (__k in window.FaseehImportedBank) {
          if (!window.FaseehImportedBank.hasOwnProperty(__k)) continue;
          var __rows = window.FaseehImportedBank[__k] || [];
          for (__i = 0; __i < __rows.length; __i++) __ids.push(String(__rows[__i] && __rows[__i].id || ''));
        }
        for (__i = 0; __i < __ids.length; __i++) { __s = __ids[__i]; for (__c = 0; __c < __s.length; __c++) __h = ((__h << 5) + __h + __s.charCodeAt(__c)) | 0; }
        var __stamp = level.id + '|' + __ids.length + '|' + (__h >>> 0).toString(36);
        if (FaseehSeen.attach(window.FaseehImportedBank, level.id, __stamp)) FaseehSeen.migrateLegacy(window.FaseehImportedBank, level.id);
      }
    } catch (e) {}
    if (lastBytes > 0) {
      lsSet('faseeh_pack_bytes_' + level.id, String(lastBytes));
      lastBytes = 0;
    }
    setPct(100);
    setState('ready');
    try {
      if (window.FaseehMetrics603) FaseehMetrics603.bump('level', level.bank || level.id);
    } catch (e) {}
    return true;
  }

  /* ٦٫٠٣٫٤: تركيبٌ من الحزمةِ المشحونةِ داخلَ الأصول (نسخٌ محلّيٌّ ثم فكٌّ ثم قراءة) —
     لا شبكةَ ولا تنزيلَ أوّلَ تشغيل. وإن فشلَ النسخُ رجعنا إلى التنزيلِ كالمعتاد. */
  function bundledInstall(level, g) {
    var B = bridge();
    var gzRel = packGz(level);
    var jsonRel = packJson(level);
    setState('decompress');
    setPct(30);
    var rid = 'pa' + Date.now();
    window.__bankWaiters = window.__bankWaiters || {};
    if (!window.__onBankDone) {
      window.__onBankDone = function (r, ok, info) {
        var w = window.__bankWaiters && window.__bankWaiters[r];
        if (!w) return;
        delete window.__bankWaiters[r];
        try {
          w(r, ok, info);
        } catch (e) {}
      };
    }
    var prevDone = function (ridIn, ok, kind) {
      var w = window.__bankWaiters && window.__bankWaiters[ridIn];
      if (w) {
        delete window.__bankWaiters[ridIn];
        try {
          w(ridIn, ok, kind);
        } catch (e) {}
      }
    };
    window.__bankWaiters[rid] = function (ridIn, ok, kind) {
      if (ridIn !== rid) {
        if (prevDone) prevDone(ridIn, ok, kind);
        return;
      }
      window.__onBankDone = prevDone;
      if (g !== attemptGen) return;
      if (!ok) {
        /* النسخُ فشل: نُفرغُ الانشغالَ ونُجرّبُ التنزيلَ العاديَّ مرّةً */
        cleanupPack(level);
        busyLevel = null;
        install(level, true);
        return;
      }
      setPct(80);
      var rid2 = 'pz' + Date.now();
      var prevDone2 = window.__onBankDone;
      window.__onBankDone = function (ridIn2, ok2, kind2) {
        if (ridIn2 !== rid2) {
          if (prevDone2) prevDone2(ridIn2, ok2, kind2);
          return;
        }
        window.__onBankDone = prevDone2;
        if (g !== attemptGen) return;
        if (!ok2) {
          cleanupPack(level);
          fail(kind2 || 'gunzip');
          return;
        }
        setState('reading');
        setPct(95);
        readAndIngest(B, jsonRel, level, g, null);
      };
      try {
        B.gunzipLocal(rid2, gzRel, jsonRel);
      } catch (e) {
        fail('gunzip');
      }
    };
    try {
      B.copyAsset(rid, level.bundled, gzRel);
    } catch (e) {
      cleanupPack(level);
      busyLevel = null;
      install(level, true);
    }
  }

  /* المسارُ الأصليُّ: تنزيلٌ ⟶ فكٌّ محلّيٌّ ⟶ قراءةٌ مجزَّأةٌ */
  function nativeInstall(level, g) {
    var B = bridge();
    var rid = 'pk' + Date.now();
    var gzRel = packGz(level);
    var jsonRel = packJson(level);
    setState('decompress');
    setPct(0);
    var prevProg = window.__onBankProgress,
      prevDone = window.__onBankDone;
    window.__onBankProgress = function (ridIn, recv, total) {
      if (ridIn !== rid) {
        if (prevProg) prevProg(ridIn, recv, total);
        return;
      }
      if (g !== attemptGen) return; /* محاولةٌ مهجورة: لا أثر */
      /* 6.02.3 (البندان ٨ و١٠): شريطٌ غيرُ محدَّدٍ إن غابَ الحجم، وحفظُ الحجمِ الفعليِّ */
      _pctKnown = total > 0;
      if (total > 0) lastBytes = total;
      setPct(total > 0 ? recv / total * 90 : 0);
    };
    window.__onBankDone = function (ridIn, ok, kind) {
      if (ridIn !== rid) {
        if (prevDone) prevDone(ridIn, ok, kind);
        return;
      }
      window.__onBankProgress = prevProg;
      window.__onBankDone = prevDone;
      if (g !== attemptGen) return; /* محاولةٌ مهجورة: تُهمَل بلا رسالةٍ ولا حالة */
      if (!ok) {
        cleanupPack(level);
        fail(kind || 'download');
        return;
      }
      setPct(92);
      /* فكُّ الضغطِ داخلَ الجهاز */
      var rid2 = 'pz' + Date.now();
      var prevDone2 = window.__onBankDone;
      window.__onBankDone = function (ridIn2, ok2, kind2) {
        if (ridIn2 !== rid2) {
          if (prevDone2) prevDone2(ridIn2, ok2, kind2);
          return;
        }
        window.__onBankDone = prevDone2;
        if (g !== attemptGen) return;
        if (!ok2) {
          cleanupPack(level);
          fail(kind2 || 'gunzip');
          return;
        }
        setState('reading');
        setPct(95);
        readAndIngest(B, jsonRel, level, g, null);
      };
      try {
        B.gunzipLocal(rid2, gzRel, jsonRel);
      } catch (e) {
        fail('gunzip');
      }
    };
    try {
      B.bankGet(rid, BASE + level.file, gzRel);
    } catch (e) {
      if (g === attemptGen) fail('download');
    }
  }

  /* قراءةٌ مجزَّأةٌ للملفِّ المفكوكِ ثمَّ إدخالٌ.
     6.02.2: تُجمَع القطعُ في نصٍّ واحدٍ متصلٍ (بلا مصفوفةٍ ولا نسخةٍ ثانيةٍ عندَ الدمج)،
     والقطعةُ 1 م.ب بدل 2 م.ب، ويُحرَّرُ النصُّ فورَ التحليل. */
  function readAndIngest(B, jsonRel, level, g, onError) {
    var rid = 'pr' + Date.now();
    var text = '';
    var prevChunk = window.__onBankChunk,
      prevEnd = window.__onBankChunkEnd;
    window.__onBankChunk = function (ridIn, seq, piece) {
      if (ridIn !== rid) {
        if (prevChunk) prevChunk(ridIn, seq, piece);
        return;
      }
      if (g !== attemptGen) return;
      text += piece;
      try {
        if (window.__lvRearm) window.__lvRearm();
      } catch (e) {}
    };
    window.__onBankChunkEnd = function (ridIn, totalSeq) {
      if (ridIn !== rid) {
        if (prevEnd) prevEnd(ridIn, totalSeq);
        return;
      }
      window.__onBankChunk = prevChunk;
      window.__onBankChunkEnd = prevEnd;
      if (g !== attemptGen) {
        text = '';
        return;
      }
      if (totalSeq < 0) {
        text = '';
        cleanupPack(level);
        if (onError) onError('read');else fail('read');
        return;
      }
      var ok = false;
      try {
        ok = ingest(text, level);
      } finally {
        text = '';
      }
      if (!ok) {
        cleanupPack(level);
        if (onError) onError('empty');
      }
    };
    try {
      B.bankTextChunks(rid, jsonRel, 1048576);
    } catch (e) {
      if (g === attemptGen) {
        if (onError) onError('read');else fail('read');
      }
    }
  }

  /* مسارُ الويبِ: جلبٌ + فكُّ ضغطٍ في المتصفّحِ (معاينة/اختبار فقط) */
  /* ٢٥٦: التحقّقُ من البصمةِ قبلَ الإدخالِ في المسارِ المباشرِ — كانَ يتحقّقُ من الحجمِ وحدَه */
  function expectedEntry(level) {
    try {
      var P = (window.FASEEH_BANK_COUNTS && window.FASEEH_BANK_COUNTS.packs) || [];
      for (var i = 0; i < P.length; i++) {
        if (P[i] && String(P[i].file) === String(level.file)) return P[i];
      }
    } catch (e) {}
    return null;
  }
  function sha256Hex(buf) {
    try {
      if (!window.crypto || !window.crypto.subtle) return Promise.resolve('');
      return window.crypto.subtle.digest('SHA-256', buf).then(function (d) {
        var b = new Uint8Array(d), out = '';
        for (var i = 0; i < b.length; i++) out += ('0' + b[i].toString(16)).slice(-2);
        return out;
      });
    } catch (e) { return Promise.resolve(''); }
  }
  function webInstall(level, g) {
    if (typeof window.fetch !== 'function' || typeof window.DecompressionStream !== 'function') {
      setState('error');
      errKind = 'web-no-support';
      return;
    }
    setState('decompress');
    setPct(5);
    fetch(BASE + level.file).then(function (r) {
      if (!r.ok) throw new Error('HTTP_' + r.status);
      setPct(45);
      return r.arrayBuffer();
    }).then(function (ab) {
      /* ١٦٥: الحجمُ المنزَّلُ مقابلَ البيان — لا نُدخِلُ ملفًّا نصفَ منزَّلٍ أو غيرَ الذي نُشِر */
      if (_expectEntry && _expectEntry.bytes && ab && ab.byteLength && Number(ab.byteLength) !== Number(_expectEntry.bytes)) {
        _forceReplace = false; _expectEntry = null;
        fail('bytes');
        return;
      }
      setPct(70);
      /* ٢٥٦: بصمةُ sha256 مقابلَ bank-counts قبلَ الإدخال */
      var _exp = _expectEntry || expectedEntry(level);
      var _raw = ab;
      return sha256Hex(_raw).then(function (h) {
        if (_exp && _exp.sha256 && h && String(h).toLowerCase() !== String(_exp.sha256).toLowerCase()) {
          _forceReplace = false; _expectEntry = null;
          fail('sha');
          return Promise.reject(new Error('SHA_MISMATCH'));
        }
        return new Response(new Response(_raw).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      });
    }).then(function (plain) {
      if (g !== attemptGen) return;
      setPct(90);
      var text = new TextDecoder('utf-8').decode(new Uint8Array(plain));
      plain = null;
      /* ٢٥٦: عددُ الصفوفِ مقابلَ bank-counts — حزمةٌ مشوّهةٌ جزئيًّا لا تُثبَّت */
      var _e2 = _expectEntry || expectedEntry(level);
      if (_e2 && _e2.rows) {
        var _n = 0;
        try { var _j = JSON.parse(text); _n = Array.isArray(_j) ? _j.length : 0; } catch (eN) { _n = -1; }
        if (_n >= 0 && _n !== Number(_e2.rows)) { fail('rows'); return; }
      }
      setState('reading');
      ingest(text, level);
      text = null;
    }).catch(function (e) {
      if (g === attemptGen) fail('web:' + (e && e.message || 'io'));
    });
  }
  /* ١٠٠: قراءةُ الحزمةِ المحزومةِ داخلَ التطبيقِ بلا شبكة (مسارٌ نسبيٌّ إلى assets) */
  /* ١٤٦: تركيبٌ من الذاكرةِ — الحزمةُ المشحونةُ موجودةٌ كسكربتٍ محلّيٍّ (js/faseeh-kids-bank.js)
     يُحمَّلُ مع الصفحةِ نفسِها، فلا fetch ولا شبكةَ ولا WebView-asset. */
  function memoryInstall(level, g) {
    var obj = null;
    try {
      obj = window.FASEEH_BUNDLED_BANKS && window.FASEEH_BUNDLED_BANKS[level.id];
    } catch (e) {}
    if (!obj) return false;
    setState('reading');
    setPct(70);
    try {
      var text = JSON.stringify(obj);
      ingest(text, level);
      text = null;
      return true;
    } catch (e) {
      fail('mem:' + (e && e.message || 'io'));
      return true;
    }
  }
  function bundledWebInstall(level, g) {
    setState('decompress');
    setPct(10);
    /* ٢٨٠: على الويبِ تُجلَبُ الحزمةُ من مسارِ الموقعِ (BASE + اسمِ الملفِّ) لا من مسارٍ نسبيٍّ
       داخلَ مجلّدِ التطبيق. كان `fetch(level.bundled)` يطلبُ /app/banks/… فيُعيدُ ٤٠٤
       (الحزمُ في جذرِ الموقعِ تحت banks/)، فيلعبُ الزائرُ على بنكِ الطوارئِ ٢٬٤٣٩ سؤالًا. */
    var _urls = [];
    try { if (level.file && BASE) _urls.push(BASE + level.file); } catch (eU) {}
    if (level.bundled) _urls.push(level.bundled);
    var _try = function (i) {
      if (i >= _urls.length) return Promise.reject(new Error('HTTP_404'));
      return fetch(_urls[i]).then(function (r) {
        if (r.ok) return r;
        return _try(i + 1);
      }, function () { return _try(i + 1); });
    };
    _try(0).then(function (r) {
      setPct(45);
      return r.arrayBuffer();
    }).then(function (ab) {
      setPct(70);
      return new Response(new Response(ab).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    }).then(function (plain) {
      if (g !== attemptGen) return;
      setPct(90);
      var text = new TextDecoder('utf-8').decode(new Uint8Array(plain));
      plain = null;
      setState('reading');
      ingest(text, level);
      text = null;
    }).catch(function (e) {
      if (g !== attemptGen) return;
      /* ١٤٦: إن فشلَ الطلبُ (بلا شبكة) نُركِّبُ من الذاكرةِ قبلَ إعلانِ الفشل */
      if (memoryInstall(level, g)) return;
      fail('bundle:' + (e && e.message || 'io'));
    });
  }
  function install(level, isRetry) {
    if (!level || busyLevel) return;
    /* ٢٥٣: المستوى يُكتَبُ قبلَ التركيبِ لا بعدَه — كان currentLevelId() يبقى «أطفال»
       (القيمةُ الافتراضيّة) لحظةَ إدخالِ صفوفِ ناشئ، فيُقلِّمُها حاجزُ عزلِ الطفلِ كلَّها. */
    try { lsSet(LS_LEVEL, level.id); } catch (eL) {}
    busyLevel = level.id;
    lastAttemptLevel = level.id;
    if (!isRetry) autoRetried[level.id] = 0;
    /* ١٦٤: الملفُّ المثبَّتُ فعلًا (قد يكونُ اسمًا أحدثَ من اسمِ البناء) — وإلّا عادَ الإقلاعُ للقديم */
    try { var _if = installedFile(lvl.id); if (_if) lvl.file = _if; } catch (eI) {}
    var g = ++attemptGen;
    var B = bridge();
    /* ١٠٨: المحزومةُ تغلبُ دائمًا — ولا هبوطَ إلى الشبكةِ ما دامت ثَمَّةَ حزمةٍ محزومةٍ لمستواها */
    if (level.bundled) {
      if (B && typeof B.copyAsset === 'function' && typeof B.gunzipLocal === 'function') { bundledInstall(level, g); return; }
      /* ١٤٦: الذاكرةُ أوّلًا — الحزمةُ المشحونةُ لا تحتاجُ طلبًا واحدًا */
      if (memoryInstall(level, g)) return;
      if (typeof window.fetch === 'function' && typeof window.DecompressionStream === 'function') { bundledWebInstall(level, g); return; }
      /* ١٤٥: كانَ يرجعُ وbusyLevel ممسوكٌ فيرفضُ كلَّ تركيبٍ لاحق */
      busyLevel = null;
      setState('needs-level');
      return;
    }
    if (B && typeof B.bankGet === 'function' && typeof B.gunzipLocal === 'function') nativeInstall(level, g);else webInstall(level, g);
  }
  /* تصفيرُ العلمِ عندَ الفشلِ كي يُعادَ التنزيل */
  var _fail = fail;
  /* ٦٫٠٣٫٥: عدّادُ الأخطاءِ في الإحصاء — فشلُ التنزيلِ أو التركيب */
  try {
    var _f0 = fail;
    fail = function fail(k) {
      try {
        if (window.FaseehMetrics603) FaseehMetrics603.bump('errors');
      } catch (e) {}
      return _f0.apply(null, arguments);
    };
  } catch (e) {}
  fail = function fail(kind) {
    busyLevel = null;
    /* ١٦٤: فشلُ تحديثٍ لا يُسقِطُ الحزمةَ القديمة — نُبلِّغُ الواجهةَ ونُعيدُ قراءةَ المثبَّتِ */
    var _failedUpdate = !!_updateCb || _forceReplace || !!_expectEntry;
    _forceReplace = false;
    _expectEntry = null;
    if (_updateCb) { var _uc = _updateCb; _updateCb = null; try { _uc(false); } catch (eU2) {} }
    if (_failedUpdate) {
      setTimeout(function () {
        try { booted = false; boot(true); } catch (eB) {}
      }, 250);
    }
    /* ١٤٥: مستوى بلا حزمةٍ مركَّبةٍ لا يُتركُ مكتوبًا — كانَ يبقى «أطفال» وLS_DONE غائبًا،
       فيفتحُ اللوبي على بطاقاتٍ صِفريةٍ بلا مخرج. يُصفَّرُ فيُعيدُ boot التركيبَ من جديد. */
    try {
      var _lv = lastAttemptLevel;
      if (_lv && !isInstalled(_lv)) window.localStorage.removeItem(LS_LEVEL);
    } catch (e) {}
    _fail(kind);
  };
  stateCbs.push(function (s) {
    if (s === 'ready' || s === 'error') busyLevel = null;
    /* 6.02.3 (البند ١١): محاولةٌ تلقائيةٌ واحدةٌ عندَ فشلٍ عارضٍ — بلا ملفِّ بصمات (قرارُ المالك) */
    if (s === 'error') {
      var lvl = levelById(lastAttemptLevel);
      var k = String(errKind || '');
      var retriable = k === 'offline' || k === 'http' || k === 'io' || k === 'timeout' || k === 'read' || k === 'empty' || k === 'download' || k.indexOf('web:') === 0;
      /* ٢١٨: لا إعادةَ تلقائيّةً والتطبيقُ بلا شبكة — كانت تُرسِلُ طلبًا ثانيًا لنفسِ الملفِّ
         بلا فائدةٍ (ضعفُ الاستهلاكِ على ملفٍّ ٤٫٧ م.ب)، والزرُّ هو الذي يُعيد */
      /* ٢١٩: لا إعادةَ تلقائيّة. كانت تُرسِلُ طلبًا ثانيًا لنفسِ الملفِّ في كلِّ فشلٍ (ضعفُ الاستهلاك)،
         والإعادةُ الآنَ بيدِ المستخدمِ من زرٍّ يعمل. محاولةٌ واحدةٌ لكلِّ ضغطة. */
      if (false && lvl && retriable && !autoRetried[lvl.id]) { /* أُلغيت */ }
    }
  });

  /* عندَ الإقلاع: إن كان ثمَّةَ مستوى مثبَّتٌ يُقرأُ ملفُّهُ؛ وإلّا ننتظرُ اختيارَ المستخدم */
  /* ١٠٨: إعادةُ تحميلِ مستوى مثبَّتٍ — من الحزمةِ المحزومةِ إن وُجدت، ولا شبكةَ */
  function reloadLevel(lvl, g, onErr) {
    var B = bridge();
    if (B && typeof B.bankTextChunks === 'function') {
      setState('reading');
      setPct(10);
      readAndIngest(B, packJson(lvl), lvl, g, onErr);
      return;
    }
    if (lvl.bundled) { bundledWebInstall(lvl, g); return; }
    webInstall(lvl, g);
  }
  function boot(force) {
    if (booted && !force) return;
    booted = true;
    var lvl = levelById(currentLevel());
    /* ١٠٠: أوّلُ تشغيلٍ بلا اختيار: تُثبَّتُ الحزمةُ المحزومةُ لمستواها تلقائيًّا — لا اتصالَ لبدءٍ */
    /* ٢٥٣: كان الإقلاعُ بلا اختيارٍ يثبّتُ أوّلَ حزمةٍ محزومة (الأطفال ٣٠٠ صفّ) ويكتبها مستوى،
       فصار المستخدمُ الجديدُ في جلسةِ طفل، ثمّ اختيارُه «١٣–١٧» يُنزِّل ناشئًا فتُقلَّم صفوفُه
       بحاجزِ عزلِ الطفلِ ولا يبقى إلّا kid_*. الآن: بلا اختيارٍ = needs-level، ولا تثبيتَ تلقائيّ. */
    if (!lvl) {
      setState('needs-level');
      return;
    }
    if (!lvl || !isInstalled(lvl.id)) {
      setState('needs-level');
      return;
    }
    var g = ++attemptGen;
    /* 6.02.2: فشلُ قراءةِ المستوى المثبَّتِ لم يعد صمتًا — يُصفَّر العلمُ ويُعرَض إعادةُ التنزيل */
    reloadLevel(lvl, g, function () { abandonLevel(lvl); });
  }

  /* اختيارُ مستوى (من الشاشةِ الأولى أو من الإعدادات) ثمَّ تنزيلُهُ */
  function chooseLevel(id) {
    var lvl = levelById(id);
    if (!lvl) return;
    if (isInstalled(lvl.id)) {
      lsSet(LS_LEVEL, lvl.id);
      var g = ++attemptGen;
      reloadLevel(lvl, g, null);
      return;
    }
    install(lvl);
  }
  function ensureForTier(tier) {
    var lvl = levelByTier(tier);
    if (!lvl) return null;
    if (isInstalled(lvl.id)) {
      chooseLevel(lvl.id);
      return lvl;
    }
    /* ١٤٣: المستوى يُحفظُ قبلَ التركيبِ لا بعده — كانَ يُكتبُ في آخرِ التركيبِ وحدَه،
       فإنْ تعثّرَ التركيبُ (أو كانَ التطبيقُ بلا شبكةٍ أوّلَ تشغيلٍ) بقيَ المستوى فارغًا
       وفتحَتِ الألعابُ على «تعذّر تجهيز بنك الأسئلة». */
    try { lsSet(LS_LEVEL, lvl.id); } catch (e) {}
    /* ١٣٨: الحزمةُ المشحونةُ تُركَّبُ فورَ اختيارِ المرحلةِ بلا ورقةِ اختيار */
    if (lvl.bundled) {
      install(lvl);
      return lvl;
    }
    /* ٢٥٣: اختيارُ المستوى من شاشةِ البدايةِ كان يفتحُ ورقةَ اختيارٍ ولا يبدأُ تنزيلًا،
       فيبقى المستخدمُ على needs-level والبنكُ الطارئ. الآنَ يبدأُ التنزيلُ فورًا. */
    install(lvl);
    return lvl;
  }

  /* ---------- شاشةُ المستويات: تحميلٌ وحذفٌ من داخلِ التطبيق ---------- */
  var sheetEl = null;
  /* أرقامٌ هنديّةٌ في الحجمِ أيضًا (كانتْ «4.4 م.ب» لاتينيّةً) */
  function fmtSize(kb) {
    var ar = function ar(v) {
      try {
        return Number(v).toLocaleString('ar-EG', {
          maximumFractionDigits: 1
        });
      } catch (e) {
        return String(v);
      }
    };
    if (!isFinite(kb) || kb <= 0) return 'قريبًا'; /* ١٠٠: حجمٌ غيرُ معروفٍ لا يُعرض NaN */
    return kb > 1024 ? ar(kb / 1024) + ' م.ب' : ar(kb) + ' ك.ب';
  }
  function removePack(id, cb) {
    var lvl = levelById(id);
    if (!lvl) {
      if (cb) cb(false);
      return;
    }
    var B = bridge();
    try {
      if (B && typeof B.deletePack === 'function') {
        B.deletePack(packGz(lvl));
        B.deletePack(packJson(lvl));
      }
    } catch (e) {}
    try {
      window.localStorage.removeItem(LS_DONE + lvl.id);
    } catch (e) {}
    if (currentLevel() === lvl.id) {
      /* ١٤٦: الحذفُ لا يُسقِطُ المستوى — يبقى المستخدمُ في مستواه وتقولُ له الشاشةُ
         «حزمتُك محذوفة — أعِدْ تحميلَها». كانَ يُصفَّرُ فيهبطُ الطفلُ في ألعابِ الكبارِ صامتًا. */
      try {
        window.localStorage.setItem(LS_LEVEL, lvl.id);
      } catch (e) {}
      /* 6.02.2: حذفُ المستوى الحالي يُفرّغ أسئلتَه من الذاكرةِ فورًا ويعيد بنكَ الطوارئ */
      restoreEmergency();
      setState('needs-level');
    }
    if (cb) cb(true);
  }
  /* ---------- ١٦٤: بيانُ الحزمِ والتحديث ---------- */
  function fetchManifest(cb) {
    if (typeof cb !== 'function') cb = function () {};
    /* ١٦٤: لا تخزينَ بين المرّات — البيانُ يُقرأُ عندَ فتحِ الورقةِ أو ضغطِ «تحديث» فقط،
       فيصلُ الجديدُ فورًا ولا يبقى بيانٌ قديمٌ في الذاكرة. (كيليوبايتاتٌ لا أكثر.) */
    _manifestCbs.push(cb);
    if (_manifestBusy) return;
    if (typeof window.fetch !== 'function') { _manifestCbs = []; return cb(null); }
    _manifestBusy = true;
    var done = function (m) {
      _manifest = m || null;
      _manifestBusy = false;
      var cbs = _manifestCbs; _manifestCbs = [];
      cbs.forEach(function (f) { try { f(_manifest); } catch (e) {} });
    };
    try {
      fetch(BASE + 'manifest.json', { cache: 'no-store' }).then(function (r) {
        if (!r || !r.ok) throw new Error('HTTP_' + (r && r.status));
        return r.json();
      }).then(done).catch(function () { done(null); });
    } catch (e) { done(null); }
  }
  function installedFile(id) { return lsGet(LS_PFILE + id) || ''; }
  function installedRows(id) { return Number(lsGet(LS_PROWS + id) || 0); }
  /* ١٦٥: البيانُ المنشورُ شكلُه {"banks":[{file,rows,sections,bytes,sha256}]} بلا مستويات —
     نطابقُ باسمِ البادئةِ (bank) ونقبلُ الشكلَ القديمَ {"levels":{id:{...}}} أيضًا.
     الشكلُ المنشورُ هو العقد. */
  /* ٢٨١: الحزمُ المنشورةُ بأسماءٍ جديدةٍ (bank-<bank>-<sha8>.json.gz) تجعلُ البيانَ يحملُ
     مجموعتين: أسماءَ ٢٨٠ وأسماءَ هذا البناء. نُقدِّمُ ما يتوقّعُه هذا البناءُ من عدّاداتِه
     كي لا يختارَ ملفَّ بناءٍ آخرَ فيُرفَضَ بالبصمة. بلا عدّاداتٍ (بناءٌ قديم) لا تغيير. */
  function expectedFiles() {
    try {
      var C = window.FASEEH_BANK_COUNTS || {};
      return (C.packs || []).map(function (p) { return String(p.file || ''); }).filter(Boolean);
    } catch (e) { return []; }
  }
  /* ٢٨١: اسمُ حزمةِ المستوى يبدأُ بـbank-<bank> ثمّ '.' أو '-<sha8>' — لا بـ<bank>- وحدَه.
     كان الشرطُ `indexOf(bank + '-') === 0` فلا يتحقّقُ أبدًا مع الأسماءِ المنشورة
     (bank-shabab-…)، فترجعُ الدالةُ null ولا يظهرُ «تحديثٌ متاح» إطلاقًا. */
  function sameBank(f, bank) {
    if (!f || !bank) return false;
    var b = 'bank-' + bank;
    return f === b + '.json.gz' || f.indexOf(b + '-') === 0;
  }
  function manifestEntry(m, id) {
    if (!m) return null;
    if (m.levels && m.levels[id]) return m.levels[id];
    if (Array.isArray(m.banks)) {
      var L = levelById(id);
      var bank = L && L.bank ? String(L.bank) : '';
      /* ٢٨١ (إصلاح): لا يكفي أن يكون الاسمُ من أسماءِ هذا البناء — لا بدَّ أن يكون حزمةَ
         المستوى المطلوبِ نفسِه. كان أوّلُ اسمٍ مطابقٍ في البيانِ يُرجَع، فطلبُ «الشباب»
         يعيدُ «bank-kids.json.gz» لأنّه أوّلُ البيان، فيُستبدَل ٢٥٬١٩٦ صفًّا بـ٧٠٤. */
      var _exp = expectedFiles();
      if (_exp.length && bank) {
        for (var k = 0; k < m.banks.length; k++) {
          var ek = m.banks[k];
          if (!ek || !ek.file) continue;
          var ef = String(ek.file);
          if (sameBank(ef, bank) && _exp.indexOf(ef) >= 0) return ek;
        }
      }
      for (var i = 0; i < m.banks.length; i++) {
        var e = m.banks[i];
        if (!e || !e.file) continue;
        if (sameBank(String(e.file), bank)) return e;
        if (L && String(e.file) === String(installedFile(L.id))) return e;
      }
    }
    return null;
  }
  /* حالةُ التحديثِ لمستوى: لا شبكةَ → لا شيء (بلا رسالةِ خطأ) */
  function updateStatus(id, cb) {
    var L = levelById(id || currentLevel());
    if (!L) return cb && cb(null);
    fetchManifest(function (m) {
      var e = manifestEntry(m, L.id);
      if (!e) return cb && cb(null);
      var cur = installedFile(L.id);
      /* الحزمُ المشحونةُ داخلَ الـAPK تُحدَّثُ بتحديثِ التطبيقِ نفسِه — لا شريطَ لها */
      /* ٢٨١x: الحكمُ بالاسمِ **أو بالبصمة**؛ فإن كانت البصمةُ المثبَّتةُ هي بصمةَ مدخلِ
         البيانِ فلا تحديثَ، ولو اختلفَ الاسم. كان الاسمُ وحدَه يكفي فيظهرُ شريطُ تحديثٍ
         لملفٍّ هو نفسُه، ويُحمِّلُ المستخدمُ ٥ ميجابايت بلا داعٍ. */
      var _psha = '';
      try { _psha = String(lsGet(LS_PSHA + L.id) || '').toLowerCase(); } catch (eS) {}
      var _esha = String((e && e.sha256) || '').toLowerCase();
      var _sameSha = !!_psha && !!_esha && _psha === _esha;
      /* ٢٨١za: لا «تحديثَ متاح» لحزمةٍ غيرِ مثبَّتةٍ أصلًا. كان الشرطُ يكتفي بوجودِ اسمِ
         ملفٍّ محفوظٍ (يبقى من تثبيتٍ قديمٍ أو حذفٍ ناقص) بينما بطاقةُ المستوى تقولُ
         «⬇️ غير محمَّل» — فيظهرُ شريطُ تحديثٍ فوق بطاقةٍ فارغة. الشرطانِ الآن واحد:
         التحديثُ يستلزمُ أن يكونَ المستوى **مثبَّتًا** (faseeh_pack_done). */
      var avail = !L.bundled && isInstalled(L.id) && !!cur && !!e.file && String(e.file) !== String(cur) && !_sameSha;
      (cb || function () {})({
        available: avail, level: L.id, file: e.file, entry: e,
        oldRows: installedRows(L.id), newRows: Number(e.rows || 0), installedFile: cur
      });
    });
  }
  /* التحديث: حذفُ المثبَّتِ ثمّ تنزيلُ الجديدِ **استبدالًا كاملًا** (لا إضافة) */
  function updateLevel(id, cb) {
    var L = levelById(id || currentLevel());
    if (!L) return false;
    fetchManifest(function (m) {
      var e = manifestEntry(m, L.id);
      if (!e || !e.file) return cb && cb(false);
      /* لا نُعدِّلُ قائمةَ LEVELS: لو غيّرناها لبقيَ الاسمُ الجديدُ فيها فتُعاد قراءةُ الحزمةِ
         الفاشلةِ عندَ الإقلاع. نُركِّبُ من نسخةٍ عابرة. */
      var L2 = { id: L.id, file: e.file, bundled: L.bundled, tier: L.tier, label: L.label, sub: L.sub, rows: L.rows, kb: L.kb };
      _forceReplace = true;
      _expectEntry = e;
      _updateCb = (typeof cb === 'function') ? cb : null;
      /* ١٦٤: لا حذفَ للقديمةِ قبلَ نجاحِ الجديدة — كانَ فشلُ التنزيلِ يتركُ المستخدمَ بلا حزمة.
         الملفُّ الجديدُ باسمٍ جديدٍ، فالقديمُ يبقى على الجهازِ حتّى ينجحَ الاستبدال. */
      try { install(L2); } catch (err) { _forceReplace = false; _expectEntry = null; _updateCb = null; cb && cb(false); }
    });
    return true;
  }

  function openChooser(preselect) {
    if (sheetEl) {
      try {
        sheetEl.remove();
      } catch (e) {}
      sheetEl = null;
    }
    var ov = document.createElement('div');
    ov.className = 'v5-overlay';
    ov.innerHTML = '<div class="v5-sheet" style="max-width:440px;">' + '<button class="v5-close">✕</button>' + '<h2 style="margin:0 0 6px;">🎚️ مستوياتُ الأسئلة</h2>' + '<p class="sub" style="margin:0 0 12px;">نُنزِّلُ أسئلةَ مستواكَ وحدَها ليبقى التطبيقُ خفيفًا، ويعملُ بعدَها بلا اتصال. التنزيلُ والحذفُ من هنا داخلَ التطبيقِ فقط، وحذفُ المستوى لا يمسحُ تقدُّمَك.</p>' + '<div id="lvList"></div>' + '<div id="lvProg" style="display:none;margin-top:8px;">' + '  <div style="height:8px;background:#E7EAEC;border-radius:6px;overflow:hidden;"><div id="lvBar" style="height:100%;width:0%;background:#1B5E36;transition:width .2s;"></div></div>' + '  <div id="lvTxt" style="font-size:12px;color:#5A6A60;margin-top:6px;">…</div>' + '</div>' + '<div id="lvMsg" style="font-size:12.5px;margin-top:10px;color:#1B5E36;"></div>' + '</div>';
    document.body.appendChild(ov);
    sheetEl = ov;
    var list = ov.querySelector('#lvList');
    var prog = ov.querySelector('#lvProg'),
      bar = ov.querySelector('#lvBar'),
      txt = ov.querySelector('#lvTxt');
    var msg = ov.querySelector('#lvMsg');

    /* ١٦٤: صفُّ التحديث — البيانُ يُقرأُ هنا فقط (عندَ فتحِ الورقة) لا في كلِّ إقلاع */
    try {
      updateStatus(preselect || currentLevel(), function (st) {
        if (!st || !st.available || !sheetEl) return;
        var oldRow = ov.querySelector('#lvUpdate');
        if (oldRow) oldRow.parentNode.removeChild(oldRow);
        var row = document.createElement('div');
        row.id = 'lvUpdate';
        row.style.cssText = 'background:#FFF8E1;border:1.5px solid #C9A227;border-radius:12px;padding:9px 11px;margin:0 0 9px;color:#1B5E36;';
        row.innerHTML = '<div style="font-size:12.5px;font-weight:900;">🔄 تحديثٌ متاحٌ لحزمةِ ' + String(st.level) + '</div>'
          + '<div style="font-size:12px;font-weight:700;margin-top:2px;">المثبَّتُ ' + st.oldRows.toLocaleString('ar-EG') + ' سؤالًا ← الجديدُ ' + st.newRows.toLocaleString('ar-EG') + '</div>';
        var ub = document.createElement('button');
        ub.type = 'button';
        ub.className = 'v5-btn green';
        ub.style.cssText = 'margin-top:7px;padding:8px 14px;font-weight:900;';
        ub.textContent = '⬇️ تحديث';
        ub.addEventListener('click', function () {
          if (ub.disabled) return;
          ub.disabled = true; ub.textContent = '⏳ جارٍ التحديث…';
          updateLevel(st.level, function (ok) {
            if (!ok) { ub.disabled = false; ub.textContent = '⬇️ تحديث'; if (msg) { msg.textContent = 'تعذّرَ التحديث — بقيتْ حزمتُك القديمةُ تعمل.'; } return; }
            try { paint(); } catch (e) {}
            var r2 = ov.querySelector('#lvUpdate'); if (r2) r2.parentNode.removeChild(r2);
            if (msg) msg.textContent = '✓ تمّ التحديث — حزمتُك الآن ' + String(st.level) + ' الجديدة، وتقدُّمُك محفوظ.';
          });
        });
        row.appendChild(ub);
        var list0 = ov.querySelector('#lvList');
        if (list0 && list0.parentNode) list0.parentNode.insertBefore(row, list0);
      });
    } catch (e) {}

    /* 6.02.3 (البند ١٠): الحجمُ المعروضُ هو الحجمُ الفعليُّ المنزَّلُ (Content-Length) إن عُرِف، وإلا تقديرُ ملفِّ البناء */
    function sizeOf(L) {
      var ab = lsGet('faseeh_pack_bytes_' + L.id);
      var n = Number(ab);
      if (ab && n > 0) return fmtSize(Math.round(n / 1024));
      return fmtSize(L.kb);
    }
    function paint() {
      list.innerHTML = '';
      LEVELS.forEach(function (L) {
        var done = isInstalled(L.id);
        var cur = currentLevel() === L.id;
        var card = document.createElement('div');
        /* الوضعُ الليليُّ لبطاقاتِ الورقة: كانتِ الأنماطُ المضمَّنةُ تُجبرُ خلفيّةً بيضاءَ فتظهرُ بيضاءَ في الليلِ بتباينٍ ١٫٠٥:١ */
        var NIGHT = function () {
          try {
            return document.documentElement.classList.contains('night');
          } catch (e) {
            return false;
          }
        }();
        var C_BG = NIGHT ? cur ? '#1B2318' : '#151C18' : cur ? '#FFF8E1' : '#fff';
        var C_INK = NIGHT ? '#E9E4D6' : '#1F2124';
        var C_SUB = NIGHT ? '#AEB8AB' : '#5A6A60';
        var C_LINE = NIGHT ? cur ? '#C9A227' : '#2A342D' : cur ? '#C9A227' : '#E0E4E7';
        var C_BADGE = NIGHT ? '#E3C97A' : '#8A6D1F';
        var C_OK = NIGHT ? '#9FD8B4' : '#1B5E36';
        card.setAttribute('data-lv-card', L.id);
        card.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px;border-radius:12px;border:1px solid ' + C_LINE + ';background:' + C_BG + ';color:' + C_INK + ';margin-bottom:8px;';
        card.innerHTML = '<div style="flex:1 1 auto;min-width:0;"><div style="font-weight:800;font-size:14px;">' + L.label + (cur ? ' <span style="font-size:12px;color:' + C_BADGE + ';">(مستواك الحالي)</span>' : '') + '</div>' + '<div style="font-size:12px;color:' + C_SUB + ';">' + L.sub + ' · ' + (L.rows || 0).toLocaleString('ar-EG') + ' سؤالًا · ' + sizeOf(L) + '</div>' + '<div style="font-size:12px;font-weight:800;color:' + (done ? C_OK : C_BADGE) + ';margin-top:2px;">' + (done ? '✅ محمَّل على جهازك' : '⬇️ غير محمَّل') + '</div></div>';
        var btn = document.createElement('button');
        btn.className = 'v5-btn ' + (done ? 'gold' : 'green');
        btn.style.cssText = 'padding:8px 12px;min-width:78px;';
        btn.textContent = done ? 'حذف' : 'تحميل';
        if (L.soon) {
          /* قسمٌ بلا أسئلةٍ بعد: يظهرُ باسمِه موسومًا «قريبًا» ولا يُفتح — لا مخفيًّا ولا فارغًا */
          btn.textContent = 'قريبًا';
          btn.disabled = true;
          btn.style.opacity = '0.6';
          card.style.opacity = '0.8';
          card.innerHTML = card.innerHTML.replace('سؤالًا', 'قسمٌ قادمٌ');
        }
        btn.addEventListener('click', function () {
          msg.classList.remove('msg-ok','msg-warn','msg-err'); msg.classList.add('msg-ok'); msg.style.color='';
          msg.textContent = '';
          if (!done) {
            /* لا زرَّ يبدو ميّتًا: تعطيلٌ + «جارٍ التحميل…» + مهلةُ فشلٍ صريحة (تدقيقُ ١٧ ديسمبر) */
            if (btn.disabled) return;
            /* 6.02.1: لا نبدأ تنزيلًا ثانيًا ما دام الأول جاريًا، ونقول ذلك صراحةً */
            if (window.FaseehBankRemote && window.FaseehBankRemote.busy && window.FaseehBankRemote.busy()) {
              msg.classList.remove('msg-ok','msg-warn','msg-err'); msg.classList.add('msg-warn'); msg.style.color='';
              msg.textContent = '⏳ هناك تنزيلٌ جارٍ بالفعل — انتظرْ حتى ينتهي.';
              return;
            }
            btn.disabled = true;
            var orig = btn.textContent;
            btn.textContent = 'جارٍ التحميل…';
            /* ١٣٨: بلا شبكةٍ والحزمةُ مشحونةٌ: نُركِّبُ من الأصولِ ونقولُ ذلك بدلَ الصمت */
            if (!navigator.onLine && L.bundled) {
              msg.classList.remove('msg-ok','msg-warn','msg-err'); msg.classList.add('msg-warn'); msg.style.color='';
              msg.textContent = '⏳ يُركَّبُ من أصولِ التطبيق (بلا شبكة)…';
            }
            /* ١٣٨: لا صمتَ أبدًا: إن لم تصيرِ الحزمةُ جاهزةً خلال ٨ ثوانٍ نقولُها ونُعيدُ الزرّ */
            (function () {
              var t0 = Date.now();
              _wd = setInterval(function () {
                if (!ov.isConnected) { clearInterval(_wd); _wd = null; return; }
                if (isInstalled(L.id) || String(window.FaseehBankRemote.state()) === 'ready') { clearInterval(_wd); _wd = null; return; }
                if (Date.now() - t0 > 8000) {
                  clearInterval(_wd);
                  _wd = null;
                  msg.classList.remove('msg-ok','msg-warn','msg-err'); msg.classList.add('msg-err'); msg.style.color='';
                  msg.textContent = '⚠️ تعذّر التحضير.';
                  /* ٢١٨: النصُّ كان يَعِدُ بإعادةٍ ولا زرَّ لها — نُضيفُ الزرَّ في المكانِ نفسِه */
                  try {
                    if (!msg.querySelector('.bank-retry-inline')) {
                      var rb8 = document.createElement('button');
                      rb8.type = 'button';
                      rb8.className = 'bank-retry-inline';
                      rb8.textContent = 'أعِدِ المحاولة';
                      rb8.style.cssText = 'display:block;margin:7px 0 0;padding:8px 14px;border:0;border-radius:10px;background:#0e4632;color:#fff;font-family:inherit;font-weight:900;font-size:12px;cursor:pointer;';
                      rb8.addEventListener('click', function () {
                        if (rb8.disabled) return;
                        rb8.disabled = true;
                        rb8.textContent = '⏳ نُعيدُ التنزيل…';
                        try { (window.FaseehBankRemote && window.FaseehBankRemote.retry) ? window.FaseehBankRemote.retry() : boot(true); } catch (e8) {}
                        setTimeout(function () { if (rb8.isConnected) { rb8.disabled = false; rb8.textContent = 'أعِدِ المحاولة'; } }, 3000);
                      });
                      msg.appendChild(rb8);
                    }
                  } catch (e8b) {}
                  btn.disabled = false;
                  btn.textContent = orig;
                  btn.style.opacity = '1';
                  prog.style.display = 'none';
                }
              }, 400);
            })();
            btn.style.opacity = '0.75';
            prog.style.display = 'block';
            bar.style.width = '0%';
            txt.textContent = 'يبدأُ التنزيل…';
            var settled = false,
              guard = null,
              _wd = null;
            var restore = function restore(ok) {
              if (settled) return;
              settled = true;
              /* ١٤٥: حارسُ الثماني ثوانٍ يُلغى عندَ النجاحِ نفسِه لا بالاستقصاء */
              if (ok && _wd) {
                try {
                  clearInterval(_wd);
                } catch (e) {}
                _wd = null;
              }
              if (guard) {
                clearTimeout(guard);
                guard = null;
              }
              btn.disabled = false;
              btn.style.opacity = '';
              btn.textContent = ok ? '✅ تمّ التحميل' : orig;
              if (ok) setTimeout(function () {
                try {
                  paint();
                } catch (e) {}
              }, 1200);
            };
            /* 6.02.1: مهلةُ سكونٍ لا مهلةَ ساعة. تُصفَّر مع كل تقدُّمٍ أو تغيّرِ حالة،
               فلا يُعلَن الفشلُ على شبكةٍ بطيئةٍ ما دام التنزيلُ يتقدّم. */
            var rearm = function rearm() {
              if (settled) return;
              if (guard) clearTimeout(guard);
              var guardMs = 45000;
              try {
                if (window.FaseehBankRemote && window.FaseehBankRemote.pctKnown && !window.FaseehBankRemote.pctKnown()) guardMs = 150000;
              } catch (e) {}
              guard = setTimeout(function () {
                if (settled) return;
                /* 6.02.1: لا يكفي إعادةُ الزر — لا بدَّ من تحرير busyLevel وإعلانِ الخطأ،
                   وإلا رُفضت المحاولةُ التي تطلبها الرسالةُ نفسُها. ونُنظّف الملفَّ الناقص. */
                try {
                  cleanupPack(L);
                } catch (e) {}
                ++attemptGen; /* 6.02.2: المحاولةُ المهجورةُ لا تُغيّر الحالةَ بعد اليوم */
                fail('timeout');
                msg.classList.remove('msg-ok','msg-warn','msg-err'); msg.classList.add('msg-err'); msg.style.color='';
                msg.textContent = '⚠️ توقّفَ التنزيلُ عن التقدُّمِ منذُ مدّة. أعدِ المحاولةَ الآن — أو تابعْ بالبنكِ المرفقِ مع التطبيقِ (يعملُ الآنَ بلا اتصال).';
              }, guardMs);
            };
            window.__lvRestore = restore;
            window.__lvRearm = rearm;
            rearm();
            try {
              chooseLevel(L.id);
            } catch (e) {
              restore(false);
              msg.classList.remove('msg-ok','msg-warn','msg-err'); msg.classList.add('msg-err'); msg.style.color='';
              msg.textContent = '⚠️ تعذّر بدءُ التنزيل — أعدِ المحاولة.';
            }
          } else {
            var isCur = currentLevel() === L.id;
            var askTxt = isCur ? 'حذفُ مستواكَ الحالي؟ سيُعادُ تنزيلُه عندَ الحاجةِ إليه، وتقدُّمُك (النقاطُ والسلسلةُ والإحصاءات) محفوظٌ لا يُمسّ.' : 'حذفُ هذه الحزمةِ من جهازك؟ تقدُّمُك في هذا المستوى محفوظٌ لا يُمسّ، ويمكنُك تنزيلُها ثانيةً في أيِّ وقت.';
            /* ١٢٢: كانَ window.confirm لا يعملُ في WebView (بلا onJsConfirm) فيُرجَعُ false صامتًا
               ولا يُحذَفُ شيء. صارتِ الورقةُ داخليةً في التطبيقِ نفسِه. */
            var doRemove = function () {
              removePack(L.id, function () {
                paint();
                msg.classList.remove('msg-err', 'msg-warn');
                msg.classList.add('msg-ok');
                msg.textContent = '🗑️ حُذفتْ حزمةُ «' + L.label + '» من جهازك — وتقدُّمُك محفوظ.';
              });
            };
            if (typeof window.faseehConfirm === 'function') {
              window.faseehConfirm(askTxt, doRemove, { title: 'حذفُ الحزمة', okText: 'حذف', cancelText: 'إلغاء' });
            } else {
              doRemove();
            }
          }
        });
        card.appendChild(btn);
        list.appendChild(card);
      });
    }
    paint();
    function onProg(p) {
      bar.style.width = p + '%';
      var known = true;
      try {
        known = window.FaseehBankRemote.pctKnown();
      } catch (e) {}
      txt.textContent = known ? 'التقدُّم ' + (window.arNum ? window.arNum(p) : p) + '%' : 'تُنزَّلُ أسئلةُ مستواك… (الحجمُ غيرُ معلومٍ من الشبكة)';
      try {
        if (window.__lvRearm) window.__lvRearm();
      } catch (e) {}
    }
    function onState(s) {
      try {
        if (window.__lvRearm) window.__lvRearm();
      } catch (e) {}
      if (s === 'decompress') txt.textContent = 'تُنزَّلُ أسئلةُ مستواك…';else if (s === 'reading') txt.textContent = 'يُجهَّزُ للعملِ بلا اتصال…';else if (s === 'parsing') txt.textContent = 'يُرتَّبُ البنك…';else if (s === 'ready') {
        bar.style.width = '100%';
        txt.textContent = 'تمّ ✅';
        msg.classList.remove('msg-ok','msg-warn','msg-err'); msg.classList.add('msg-ok'); msg.style.color='';
        msg.textContent = '✅ صارت أسئلةُ مستواك جاهزةً — يعملُ الآنَ بلا اتصال.';
        if (typeof window.toast === 'function') window.toast('✅ تم تجهيز أسئلة مستواك');
        try {
          if (window.__lvRestore) window.__lvRestore(true);
        } catch (e) {}
        paint();
        setTimeout(function () {
          if (prog) prog.style.display = 'none';
        }, 1500);
      } else if (s === 'error') {
        txt.textContent = '';
        msg.classList.remove('msg-ok','msg-warn','msg-err'); msg.classList.add('msg-err'); msg.style.color='';
        msg.textContent = '⚠️ ' + errorText(errKind) + ' والتطبيقُ يعملُ الآنَ بالبنكِ المرفقِ (نسخةٌ مصغَّرةٌ بلا اتصال).';
        /* ١٣١: النصُّ يَعِدُ بإعادةٍ، فالزرُّ معَه لا بعدَه في مكانٍ آخر */
        if (!msg.querySelector('.bank-retry-inline')) {
          var rb = document.createElement('button');
          rb.type = 'button';
          rb.className = 'bank-retry-inline';
          rb.textContent = 'أعِدِ المحاولة';
          rb.style.cssText = 'display:block;margin:7px 0 0;padding:8px 14px;border:0;border-radius:10px;background:#0e4632;color:#fff;font-family:inherit;font-weight:900;font-size:12px;cursor:pointer;';
          rb.addEventListener('click', function () {
            if (rb.disabled) return;
            rb.disabled = true;
            rb.textContent = '…';
            msg.classList.remove('msg-ok','msg-warn','msg-err');
            rb.textContent = '⏳ نُعيدُ التنزيل…';
            try { (window.FaseehBankRemote && window.FaseehBankRemote.retry) ? window.FaseehBankRemote.retry() : boot(true); } catch (e) {}
            setTimeout(function () { if (rb.isConnected) { rb.disabled = false; rb.textContent = 'أعِدِ المحاولة'; } }, 3000);
          });
          msg.appendChild(rb);
        }
        try {
          if (window.__lvRestore) window.__lvRestore(false);
        } catch (e) {}
        try {
          if (prog) prog.style.display = 'none';
        } catch (e) {}
      }
    }
    /* تبديلُ الوضعِ والورقةُ مفتوحة: نُعيدُ رسمَ البطاقاتِ فورًا بلا إغلاقٍ وإعادةِ فتح */
    try {
      document.addEventListener('faseeh:theme', function () {
        if (!document.body.contains(list)) {
          return;
        }
        try {
          paint();
        } catch (e) {}
      });
    } catch (e) {}
    progressCbs.push(onProg);
    stateCbs.push(onState);
    ov.querySelector('.v5-close').addEventListener('click', function () {
      ov.remove();
      sheetEl = null;
      var i = progressCbs.indexOf(onProg);
      if (i >= 0) progressCbs.splice(i, 1);
      var j = stateCbs.indexOf(onState);
      if (j >= 0) stateCbs.splice(j, 1);
    });
  }

  /* 6.02.3 (البند ٦): رسالةٌ تشرحُ السببَ بدلَ رسالةٍ واحدةٍ لكلِّ الأخطاء */
  var ERR_TEXT = {
    offline: 'تعذّر تنزيلُ الأسئلةِ الآن. أعِدِ المحاولة.',
    http: 'لم يُستجَبْ طلبُ التنزيلِ من الخادم. أعِدِ المحاولةَ بعدَ قليل.',
    io: 'تعذّرَ حفظُ الحزمةِ على جهازك. تأكَّدْ من وجودِ مساحةٍ كافيةٍ ثمّ أعِدِ المحاولة.',
    size: 'الحزمةُ المضمَّنةُ في التطبيقِ غيرُ مكتملةٍ على هذا الجهاز.',
    md5: 'الحزمةُ المضمَّنةُ في التطبيقِ تالفةٌ على هذا الجهاز.',
    gzip: 'الملفُّ المنزَّلُ تالفٌ (فكُّ الضغطِ لم ينجح). حُذفَ الملفُّ الناقصُ — أعِدِ التنزيل.',
    gunzip: 'الملفُّ المنزَّلُ تالفٌ (فكُّ الضغطِ لم ينجح). حُذفَ الملفُّ الناقصُ — أعِدِ التنزيل.',
    read: 'تعذّرتْ قراءةُ الحزمةِ من تخزينِ الجهازِ بعدَ تنزيلها. أعِدِ التنزيل.',
    timeout: 'توقّفَ التنزيلُ عن التقدُّمِ مدّةً طويلة. أعِدِ المحاولة.',
    empty: 'وصلتِ الحزمةُ فارغةً. أعِدِ التنزيل.',
    manifest: 'بيانُ الحزمةِ غيرُ مقروء.',
    asset: 'الحزمةُ المضمَّنةُ غيرُ موجودةٍ في التطبيق.',
    loader: 'تعذّرَ تحميلُ محرّكِ البنكِ في التطبيق.',
    web: 'تعذّرَ تنزيلُ الحزمةِ.'
  };
  function errorText(kind) {
    try {
      console.warn('[FaseehBank] pack load failed:', kind || 'unknown');
    } catch (e) {}
    var k = String(kind || '').split(':')[0];
    return ERR_TEXT[k] || 'تعذّرَ تجهيزُ بنكِ الأسئلة. أعِدِ المحاولة.';
  }
  window.FaseehBankRemote = {
    BASE: BASE,
    LEVELS: LEVELS,
    boot: boot,
    busy: function busy() {
      return busyLevel;
    },
    retry: function retry() {
      /* ٢١٩: الزرُّ كان ميتًا لأنّ boot(true) يُصفِّرُ إلى needs-level حين لا تكون الحزمةُ مثبَّتة،
         فلا يجلبُ شيئًا. الإعادةُ الصحيحةُ هي install() نفسُه. */
      busyLevel = null;
      booted = false;
      /* ٢١٩: يُعادُ تنزيلُ المستوى الذي فشلَ فعلًا، لا مستوى الطالب الحالي */
      var _L = levelById(lastAttemptLevel) || levelById(currentLevel());
      /* ٢١٩: الإعادةُ من الزرِّ تطلبُ الشبكةَ صراحةً (webInstall) ولو كان ثمَّةَ أصلٌ محليٌّ،
         وإلّا ركَّبَ من الأصلِ فلم يظهر طلبٌ فبدا الزرُّ ميتًا */
      if (_L && typeof window.fetch === 'function' && typeof window.DecompressionStream === 'function') {
        _forceReplace = false; _expectEntry = null;
        webInstall(_L, ++attemptGen);
        return;
      }
      if (_L && !isInstalled(_L.id)) { install(_L); return; }
      boot(true);
    },
    state: function state() {
      return _state;
    },
    pct: function pct() {
      return _pct;
    },
    pctKnown: function pctKnown() {
      return _pctKnown;
    },
    error: function error() {
      return errKind;
    },
    errorText: errorText,
    ready: function ready() {
      return _state === 'ready';
    },
    replaced: function replaced() {
      return isInstalled(currentLevel());
    },
    onProgress: function onProgress(f) {
      if (typeof f === 'function') progressCbs.push(f);
    },
    onState: function onState(f) {
      if (typeof f === 'function') stateCbs.push(f);
    },
    currentLevel: currentLevel,
    openLevels: function (p) { openChooser(p || currentLevel()); },
    updateStatus: updateStatus,
    updateLevel: updateLevel,
    installedFile: installedFile,
    /* ١٦١: تنزيلٌ بضغطةٍ واحدةٍ من شريطِ اللوبي — بلا ورقةٍ وسيطة */
    download: function download(id) {
      var L = levelById(id || currentLevel());
      if (!L) return false;
      try { lsSet(LS_LEVEL, L.id); } catch (e) {}
      install(L);
      return true;
    },
    isInstalled: isInstalled,
    installedLevels: installedLevels,
    levelByTier: levelByTier,
    chooseLevel: chooseLevel,
    ensureForTier: ensureForTier,
    openChooser: openChooser
  };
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

/* =====================================================================
   فصيح — سجلُّ الأقسامِ (V2 — ٦٫٠٠) — متطلبُ صاحبِ المشروعِ المسجَّلُ في §٥:
   «شاشةُ الأقسامِ تتولَّدُ من البنكِ الجديدِ نفسِهِ، لا من قائمةٍ ثابتةٍ»:
   - كلُّ قسمٍ لهُ صفوفٌ في البنكِ يظهرُ بكارتٍ باسمِهِ ومجموعِ أسئلتِهِ،
     محسوبًا من البياناتِ وقتَ العرضِ — لا مكتوبًا في الكودِ.
   - ظهورُ الكارتِ تابعٌ لوجودِ صفوفٍ في البنكِ فقط: لا يبقى قسمٌ مخفيًّا
     لأنَّ لعبةً لم تُعلِنْ علمَهُ (تُلغي قاعدةَ §٤ القديمةِ في الظهورِ).
   - meta هنا سجلُّ عَلَمٍ للعرضِ حصرًا (مفتاحٌ ← اسمٌ وأيقونةٌ)، لا قائمةُ
     ظهورٍ؛ قسمٌ اسمُهُ غيرُ معروفٍ هنا يظهرُ تلقائيًّا باسمِ بياناتِهِ.
   - دقائقُ الإعراب (diyajir) قسمٌ ظاهرٌ بكارتٍ مستقلٍّ (قاعدةُ ٤٠٣ مدخلَ لهجةٍ) متى وردتْ
     صفوفُهُ في البنكِ — معَ النحوِ والصرفِ والبلاغةِ والإملاءِ والعروضِ
     والإعرابِ والفروقِ والأصولِ والنظمِ والأدبِ.
   الإدخالُ الآليُّ: البنكُ المدمجُ إنْ حاضرٍ، وإلا معَ وصولِ الحميلِ الثقيلِ
   (FaseehHeavy) — ثمَّ تُبلَّغُ الواجهةُ عبرَ onChange لإعادةِ رسمِ الشاشةِ.
   ===================================================================== */
(function () {
  'use strict';

  var DIAC = /[\u064B-\u065F\u0670\u0640]/g;
  function bare(s, stripParens) {
    var t = String(s == null ? '' : s).replace(DIAC, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
    if (stripParens) t = t.replace(/[(（][^)）]*[)）]/g, '');
    return t.replace(/\s+/g, '');
  }
  var ALIAS = {
    diajir: 'diyajir',
    /* ٢٨١zd: قيمُ sci التي لا يعرِفُها META كانت تُنتِجُ كروتًا بعنوانٍ لاتينيٍّ
       («lugha» · «dalala» · «mana») أو كروتًا بلا عنوانٍ للعربيّة (c_نحو …).
       تُطبَّقُ هنا أوّلَ شيءٍ في catKey قبلَ أيِّ بحث، فبلا قسمٍ جديدٍ ولا لعبةٍ جديدة. */
    lugha: 'alfaz',
    dalala: 'furuq',
    mana: 'furuq',
    sabt: 'sarf',
    imah: 'khata',
    'نحو': 'nahw',
    'صرف': 'sarf',
    'إملاء': 'imla',
    'لغة': 'alfaz',
    'فروق لغوية': 'furuq',
    'قراءات': 'quran'
  }; /* مرادفاتُ المفاتيحِ بينَ الإصداراتِ */
  var META = [{
    key: 'usul',
    title: 'الأصول',
    icon: '📜'
  }, {
    key: 'nahw',
    title: 'النحو',
    icon: '⚖️'
  }, {
    key: 'sarf',
    title: 'الصرف',
    icon: '⚒️'
  }, {
    key: 'balagha',
    title: 'البلاغة',
    icon: '💎'
  }, {
    key: 'irab',
    title: 'الإعراب',
    icon: '🧭'
  }, {
    key: 'quran',
    title: 'القرآن',
    icon: '📖'
  }, {
    key: 'masdar',
    title: 'المصدرُ والصيغُ',
    icon: '🌱'
  }, {
    key: 'qirab',
    title: 'إعرابُ الآيات',
    icon: '🧿'
  }, {
    key: 'derive',
    title: 'الاشتقاقُ',
    icon: '⚙️'
  }, {
    key: 'khata',
    title: 'الخطأُ اللغويُّ',
    icon: '🚩'
  }, {
    key: 'tadqiq',
    title: 'التدقيقُ اللغويُّ',
    icon: '🔬'
  }, {
    key: 'sniper',
    title: 'كشفُ اللحنِ',
    icon: '🎯'
  }, {
    key: 'kid_wt',
    title: 'نوعُ الكلمة',
    icon: '🔠'
  }, {
    key: 'kid_sl',
    title: 'اللامُ الشمسيّةُ والقمرية',
    icon: '🌞'
  }, {
    key: 'kid_gr',
    title: 'قواعدُ الجملة',
    icon: '🧱'
  }, {
    key: 'kid_im',
    title: 'الإملاءُ الأساسيّ',
    icon: '✏️'
  }, {
    key: 'kid_rd',
    title: 'القراءةُ والفهم',
    icon: '📚'
  }, {
    key: 'blitz',
    title: 'بَرْقُ الفَصاحة',
    icon: '⚡'
  }, {
    key: 'adad',
    title: 'الأعدادُ والمعدودُ',
    icon: '🔢'
  }, {
    key: 'adhad',
    title: 'وبضدها تتبين الأشياء',
    icon: '🔁'
  }, {
    key: 'dakhil',
    title: 'الأفعالُ الداخلةُ',
    icon: '🚪'
  }, {
    key: 'dabt',
    title: 'الضبطُ والإعرابُ',
    icon: '🎧'
  }, {
    key: 'gharib',
    title: 'الغريب',
    icon: '🪔'
  }, {
    key: 'imla',
    title: 'الإملاء',
    icon: '✍️'
  }, {
    key: 'adab',
    title: 'الأدب',
    icon: '🏛️'
  }, {
    key: 'shir',
    title: 'الشعر',
    icon: '🎋'
  }, {
    key: 'nathr',
    title: 'النثر',
    icon: '📃'
  }, {
    key: 'amthal',
    title: 'الأمثال',
    icon: '🌾'
  }, {
    key: 'alfaz',
    title: 'الألفاظ',
    icon: '🗝️'
  }, {
    key: 'furuq',
    title: 'الفروق',
    icon: '🔍'
  }, {
    key: 'rasm',
    title: 'الرسم',
    icon: '🖋️'
  }, {
    key: 'arud',
    title: 'العروض',
    icon: '🥁'
  }, {
    key: 'nazm',
    title: 'النظم',
    icon: '🧶'
  }, {
    key: 'tahwil',
    title: 'التحويلُ من العامية',
    icon: '🔄'
  }, {
    key: 'diyajir',
    title: 'دقائقُ الإعراب',
    icon: '🔤'
  }, {
    key: 'afsah',
    title: 'الأفصحُ',
    icon: '⚖️'
  }, {
    key: 'qul',
    title: 'قل ولا تقل',
    icon: '🗣️'
  }, {
    key: 'kutub',
    title: 'الكتبُ والمؤلفات',
    icon: '📕'
  }, {
    key: 'alghaz',
    title: 'الألغاز',
    icon: '🧩'
  }, {
    key: 'mix',
    title: 'المتنوّع',
    icon: '🎯'
  }];
  var _counts = {}; /* مفتاحُ القسمِ ← عددُ الصفوفِ المُدخلةِ */
  var _seenIds = {}; /* ٢٨٣: معرّفاتٌ أُدخلت — لا تُعَدُّ مرّتين */
  var extraTitles = {}; /* أسماءُ الأقسامِ المستحدثةِ الأصليةُ (ما قبلَ التطبيعِ) */
  var listeners = []; /* الواجهةُ تُعيدُ الرسمَ عندَ وصولِ البنكِ */

  /* ٢٨٥: اسمُ مستوى الجلسةِ كما يُكتَبُ في صفوفِ الحزم («الشباب» لا «شباب») */
  var LEVEL_LABEL = {'أطفال':'الأطفال','ناشئ':'الناشئة','شباب':'الشباب','محب':'محبو اللغة','متخصص':'المتخصصون'};
  function _levelLabel() {
    try {
      var id = String((window.FaseehBankRemote && typeof window.FaseehBankRemote.currentLevel === 'function')
        ? (window.FaseehBankRemote.currentLevel() || '') : (localStorage.getItem('faseeh_level_v1') || ''));
      if (LEVEL_LABEL[id]) return LEVEL_LABEL[id];
      for (var k in LEVEL_LABEL) if (LEVEL_LABEL[k] === id) return id;
      return '';
    } catch (e) { return ''; }
  }

  /* ٢٨٤: هل الجلسةُ الحاليةُ مستوى الأطفال؟ — عزلُ أقسامِ kid_* عن غيرِه */
  function _kidsLevel() {
    try { if (window.FaseehBankRemote && typeof window.FaseehBankRemote.currentLevel === 'function') return String(window.FaseehBankRemote.currentLevel() || '') === 'أطفال'; } catch (e) {}
    try { return String(localStorage.getItem('faseeh_level_v1') || '') === 'أطفال'; } catch (e) { return false; }
  }
  function _isKidKey(k) { return String(k || '').indexOf('kid_') === 0; }

  function catKey(cat) {
    var c = String(cat).trim();
    if (!c) return null;
    if (ALIAS[c]) c = ALIAS[c];
    /* المخططُ الحقيقيُّ (M3) يجيءُ بمفاتيحَ إنجليزيةٍ (sarf…) — تُعرَفُ مباشرةً */
    for (var j = 0; j < META.length; j++) if (META[j].key === c) return c;
    for (var i = 0; i < META.length; i++) if (META[i].title === c) return META[i].key;
    var b = bare(c);
    for (i = 0; i < META.length; i++) if (bare(META[i].title) === b) return META[i].key;
    var b2 = bare(c, true);
    for (i = 0; i < META.length; i++) if (bare(META[i].title, true) === b2) return META[i].key;
    var k = 'c_' + (b2 || b); /* قسمٌ جديدٌ كليًّا — كارتٌ باسمِ بياناتِهِ الأصليِّ */
    if (!extraTitles[k]) extraTitles[k] = c;
    return k;
  }
  function keyFor(row) {
    if (!row) return null;
    var cat = row.category != null ? String(row.category).trim() : '';
    var sci = row.sci != null ? String(row.sci).trim() : '';
    if (cat) return catKey(cat);
    if (sci === 'all') return 'mix';
    if (sci) return catKey(sci) || sci; /* المرادفاتُ معروفةٌ هنا أيضًا */
    return null;
  }
  function notify() {
    listeners.slice().forEach(function (f) {
      try {
        f();
      } catch (e) {}
    });
  }

  /* تأجيلٌ آمنٌ (خارجَ دورةِ الإدخالِ) — يعملُ بلا setTimeout في البيئاتِ المحدودةِ */
  function later(f) {
    if (typeof setTimeout === 'function') {
      try {
        setTimeout(f, 0);
        return;
      } catch (e) {}
    }
    f();
  }

  /* الاستبدالُ الكاملُ (٦٫٠٠): يُمحى العدُّ الحاليُّ (البنكُ الطارئُ) قبلَ إدخالِ البنكِ الكاملِ المُنزَّلِ */
  function reset() {
    _counts = {};
    _seenIds = {};
    extraTitles = {};
    notify();
  }

  /* يقبلُ مصفوفةَ صفوفٍ أو كائنًا قيمُهُ مصفوفاتٌ (بنكُ الألعابِ/المستوياتِ) — والجمعُ تراكميٌّ */
  function ingest(data) {
    if (!data) return 0;
    var rows = [];
    if (Array.isArray(data)) rows = data;else Object.keys(data).forEach(function (k) {
      if (Array.isArray(data[k])) rows = rows.concat(data[k]);
    });
    var added = 0;
    /* ٢٨٣: العدُّ بالمعرّفِ الفريد لا بالصفّ — بنكُ الطوارئِ يُدخِلُ صفوفًا تحملُ معرّفاتٍ
       موجودةً في الحزمةِ، فكانت تُعَدُّ مرّتينِ ويصيرُ «ما تراه الآن» أكبرَ من الحقيقة. */
    if (!_seenIds) _seenIds = {};
    rows.forEach(function (r) {
      var k = keyFor(r);
      /* ٢٨٤: صفوفُ أقسامِ الأطفالِ لا تُدخَلُ في غيرِ مستوى الأطفالِ — كانت تُدخَلُ من
         الحزمةِ المشحونةِ فيظهرُ في شريطِ الشبابِ خمسةُ كروتٍ لأطفالٍ بأعدادِها. */
      if (_isKidKey(k) && !_kidsLevel()) return;
      /* ٢٨٥: صفوفُ بنكِ الطوارئِ تحملُ اسمَ مستواها؛ فلا تُدخَلُ صفوفُ مستوى آخرَ في الجلسة
         (كانت أربعةُ صفوفِ «دقائق الإعراب» من مستوى المتخصصين تُدخَلُ في الشبابِ فتُضخّم «الكل»). */
      var _lbl = _levelLabel();
      if (_lbl && r && r.level && String(r.level) !== _lbl) return;
      var id = r && r.id != null ? String(r.id) : '';
      if (id) {
        if (_seenIds[id]) return;
        _seenIds[id] = 1;
      }
      /* صفٌّ بلا قسمٍ — البوابةُ ترفضُهُ في البناءِ؛ هنا نتجاهلُهُ */
      _counts[k] = (_counts[k] || 0) + 1;
      added++;
    });
    if (added) later(notify);
    return added;
  }
  function displayOf(key) {
    for (var i = 0; i < META.length; i++) if (META[i].key === key) return META[i];
    if (extraTitles[key]) return {
      key: key,
      title: extraTitles[key],
      icon: '📖'
    };
    return {
      key: key,
      title: String(key).replace(/^c_/, ''),
      icon: '📖'
    };
  }

  /* كروتُ الأقسامِ من البنكِ: قسمٌ له عشرةُ صفوفٍ أو أكثر فقط (قرارُ المالكِ ١٨ ديسمبر)،
     مرتبةً نزولًا بالمجموعِ. شرطُ عرضٍ لا شرطُ بيانات: لا صفَّ يُحذفُ ولا يُعدَّل. */
  var MIN_ROWS_VISIBLE = 10;
  function cards() {
    /* ١٧٠: في وضعِ الطوارئِ الحدُّ الأدنى ١٢ لكلِّ بطاقةٍ (الجولةُ ١٢ سؤالًا): قسمٌ بأقلَّ من ذلك
       كانَ يعرضُ «استعرضت كلَّ أسئلةِ هذا القسم» بعدَ سؤالٍ أو سؤالين. البطاقةُ تختفي ولا تُكسَر. */
    var _emg = true;
    try { var _BR = window.FaseehBankRemote; _emg = !(_BR && typeof _BR.ready === 'function' && _BR.ready()); } catch (eE) {}
    var _min = _emg ? 12 : MIN_ROWS_VISIBLE;
    var _kids = _kidsLevel();
    return Object.keys(_counts).filter(function (k) {
      if (_counts[k] < _min) return false;
      if (_isKidKey(k) && !_kids) return false;
      return true;
    }).map(function (k) {
      var m = displayOf(k);
      return {
        key: k,
        title: m.title,
        icon: m.icon,
        count: _counts[k]
      };
    }).sort(function (a, b) {
      return b.count - a.count || (a.title < b.title ? -1 : 1);
    });
  }
  function totalCount() {
    return Object.keys(_counts).reduce(function (a, k) {
      return a + _counts[k];
    }, 0);
  }
  function chips(GAME_META) {
    if (totalCount() > 0) {
      /* من البنكِ حصرًا — الظهورُ تابعٌ للصفوفِ لا لإعلانِ الألعابِ */
      var out = [{
        v: 'all',
        l: 'الكل (' + (window.arNum ? window.arNum(totalCount()) : totalCount()) + ')'
      }];
      cards().forEach(function (c) {
        out.push({
          v: c.key,
          l: c.icon + ' ' + c.title + ' (' + (window.arNum ? window.arNum(c.count) : c.count) + ')'
        });
      });
      return out;
    }
    /* ما قبلَ وصولِ البنكِ مؤقتًا — وبمجيءِ الصفوفِ يُحكَمُ بالصفوفِ حصرًا */
    var active = {};
    (GAME_META || []).forEach(function (g) {
      if (g && g.scienceKey && g.scienceKey !== 'all') active[g.scienceKey] = 1;
    });
    var out2 = [{
      v: 'all',
      l: 'الكل (' + GAME_META.length + ')'
    }];
    META.forEach(function (m) {
      if (active[m.key]) out2.push({
        v: m.key,
        l: m.icon + ' ' + m.title
      });
    });
    return out2;
  }
  window.FaseehSections = {
    meta: META,
    titleOf: function titleOf(key) {
      var k = ALIAS[key] || key;
      for (var i = 0; i < META.length; i++) if (META[i].key === k) return META[i].title;
      return key || '';
    },
    title: function title(key) {
      var hit = null;
      META.forEach(function (m) {
        if (m.key === key) hit = m;
      });
      return hit ? hit.title : key;
    },
    chips: chips,
    cards: cards,
    ingest: ingest,
    reset: reset,
    /* ١٦١: إعادةُ العدِّ من الصفرِ — كانَ ingest يجمَعُ على القديمِ فيتضاعفُ العدد،
       وكانَ البنكُ الطارئُ يُدمَجُ بعدَ الإدخالِ فلا يُحسَبُ (أمثال: صفّانِ في البنكِ وصفرٌ في العدّ) */
    recount: function recount() {
      reset();
      return ingest(window.FaseehImportedBank);
    },
    keyFor: keyFor,
    /* ٢٨٦: اسمُ مستوى الجلسةِ («الشباب») — يستعملُه دمجُ البنكِ نفسُه لا العرضُ وحدَه */
    levelLabel: _levelLabel,
    counts: function counts() {
      return _counts;
    },
    total: totalCount,
    totalCount: totalCount,
    /* ٦٫٠٣٫٣: اسمٌ ثانٍ — شاشةُ إحصائي كانت تقرأُ بهِ فتجدهُ غائبًا */
    onChange: function onChange(f) {
      if (typeof f === 'function') listeners.push(f);
    }
  };

  /* الإدخالُ الآليُّ للبنكِ المدمجِ (المُحمَّلُ بعدَ أولِ رسمٍ) */
  if (window.FaseehImportedBank) {
    ingest(window.FaseehImportedBank);
  } else if (window.FaseehHeavy && window.FaseehHeavy.promise) {
    window.FaseehHeavy.promise.then(function () {
      ingest(window.FaseehImportedBank);
      notify();
    });
  }
})();
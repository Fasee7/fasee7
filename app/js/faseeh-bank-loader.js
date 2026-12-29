function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* =====================================================================
   فصيح — حمّالُ البنكِ الحقيقيِّ (M3 — ٦٫٠٠) وفقَ مخططِ bank-sample-arena:
   البنكُ الكاملُ (٨٤٥١٣ صفًّا) يُحمَّلُ على الجهازِ حصرًا ولا يُرفَعُ إلى
   المحادثةِ أبدًا — يُقرأُ هنا عبرَ الجسرِ الأصليِّ من files/bank/.

   حقولُ المخططِ التي تُقرأُ بالأسماءِ التاليةِ بالضبطِ (أمرُ المالكِ):
     id, sci, section, tier, level, ageTier, dif, kind, prompt, options,
     answer, hint, hint2, explain, src, shahid, shahid_qail, shahid_munasaba
   ومعَها الحقولُ الإضافيةُ في العيّنةِ: ct, lvl, source, key, mech, bab
   أثرُ التدقيقِ لا يُقرأُ للعرضِ: verdict, reason (وبقيةُ أثرِ الإصلاحِ).

   القاعدةُ ١ (مفحوصةٌ بالاختبارِ): ct نصُّ الخيارِ الصحيحِ حرفًا بحرفٍ
   ويطابقُ options[answer] — وanswer قد يجيءَ نصًّا رقميًّا فيُحوَّلُ.
   القاعدةُ ٢: كلُّ حقلٍ قد يغيبُ — الغيابُ لا يُنهي التطبيقَ ولا يُفرِغَ
   الكارتَ (قيمٌ افتراضيةٌ لكلِّ حقلٍ، وقسمٌ يقعُ على section ثم sci).
   ===================================================================== */
(function () {
  'use strict';

  /* الحقولُ المقروءةُ بالأسماءِ الحرفيةِ — التوثيقُ جزءٌ من العقدِ (أمرُ المالكِ) */
  var FIELDS = ['id', 'sci', 'section', 'tier', 'level', 'ageTier', 'dif', 'kind', 'prompt', 'options', 'answer', 'hint', 'hint2', 'explain', 'src', 'shahid', 'shahid_qail', 'shahid_munasaba', 'ct', 'lvl', 'source', 'key', 'mech', 'bab'];
  var AUDIT_ONLY = ['verdict', 'reason', 'before_explain', 'after_explain', 'old_explain'];
  function num(v) {
    /* answer/tier قد يجيئانِ نصًّا رقميًّا */
    if (typeof v === 'string' && v.trim() !== '' && /^\d+$/.test(v.trim())) return parseInt(v.trim(), 10);
    return v;
  }
  var DIAC = /[\u064B-\u065F\u0670\u0640]/g;
  function normWord(t) {
    var x = String(t == null ? '' : t).replace(DIAC, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, '');
    if (x === 'صحيح') x = 'صواب'; /* مرادفُ صوابٍ في صفوفِ متنوعِ بنكِ المالكِ الحقيقيِّ */
    return x;
  }
  function str(v) {
    return v == null ? '' : String(v);
  }
  function sectionKey(row) {
    /* الأولويةُ: section (مفتاحُ القسمِ في المخططِ الحقيقيِّ) ثم category ثم sci */
    var raw = row.section != null && String(row.section).trim() ? String(row.section).trim() : row.category != null && String(row.category).trim() ? String(row.category).trim() : '';
    var sci = row.sci != null ? String(row.sci).trim() : '';
    if (!raw && sci === 'all') return 'mix';
    if (raw === 'all') return 'mix';
    if (raw) return raw; /* مفاتيحُ المخططِ إنجليزيةٌ (sarf…) وتُعنوَنُ بسجلِّ العَلَمِ، والمجهولُ يظهرُ باسمِهِ */
    if (!sci) return null;
    return sci === 'all' ? 'mix' : sci;
  }

  /* التسويةُ: كلُّ حقلٍ ذو قيمةٍ افتراضيةٍ — الغيابُ لا يُنهارُ عليهِ */
  function normalizeRow(row) {
    if (!row || _typeof(row) !== 'object') return null;
    var answerRaw = num(row.answer);
    var opts = Array.isArray(row.options) ? row.options.map(str) : [];
    var ct0 = row.ct != null && String(row.ct) !== '' ? String(row.ct) : '';
    var ct = ct0 || (typeof answerRaw === 'number' && opts[answerRaw] != null ? opts[answerRaw] : '');
    /* القاعدةُ ١ تجعلُ ct مصدرَ الحقيقةِ: صفوفُ «متنوعِ» في بنكِ المالكِ الحقيقيِّ تجيبُ كلمةً
       بلا ct (answer='صحيح'/'خطأ') — يُستنتَجُ الموضعُ بالتطبيعِ المعجميِّ ثمَّ يُسنَدُ ct
       من الخيارِ المشتقَّ فتتحققَ القاعدةُ الأولىُ بالبناءِ */
    var answer = typeof answerRaw === 'number' ? answerRaw : ct0 && opts.indexOf(ct0) >= 0 ? opts.indexOf(ct0) : function () {
      var key = normWord(answerRaw);
      if (!key) return -1;
      for (var i = 0; i < opts.length; i++) if (normWord(opts[i]) === key) return i;
      return -1;
    }();
    if (typeof answer === 'number' && answer >= 0 && !ct) ct = opts[answer] || '';
    var secKey = sectionKey(row);
    return {
      id: str(row.id),
      /* نموذجُ التطبيقِ: sci = مفتاحُ القسمِ للعرضِ والفلترةِ */
      sci: secKey || '',
      section: str(row.section),
      _sci: str(row.sci),
      /* علمُ التصنيفِ الأصليُّ كما وردَ */
      kind: row.kind != null && str(row.kind) ? str(row.kind) : 'mcq',
      tier: num(row.tier) != null ? num(row.tier) : 2,
      ageTier: row.ageTier != null && str(row.ageTier) !== '' ? num(row.ageTier) != null ? num(row.ageTier) : str(row.ageTier) : 'all',
      dif: str(row.dif),
      level: str(row.level),
      lvl: str(row.lvl || row.level),
      /* lvl غائبٌ في بعضِ الصفوفِ → level */
      prompt: str(row.prompt),
      options: opts,
      answer: answer,
      ct: ct,
      hint: str(row.hint),
      /* hint (المخططُ الحقيقيُّ) لا hint1 */
      hint2: str(row.hint2),
      explain: str(row.explain),
      src: str(row.src || row.source),
      /* src أو source — الاثنانِ مسوَّغَانِ للبوابةِ */
      shahid: row.shahid == null ? '' : row.shahid,
      /* نصٌّ أو كائنٌ كما هوَ */
      shahid_qail: str(row.shahid_qail),
      shahid_munasaba: str(row.shahid_munasaba),
      key: str(row.key),
      mech: str(row.mech),
      bab: str(row.bab)
    };
  }

  /* القاعدةُ ١ + سلامةُ البنيةِ — لا انهيارٍ على صفٍّ خاطئٍ: يُعلَّمُ ويُستثنى من التغذيةِ */
  function validateRow(n) {
    var errs = [];
    if (!n) return {
      ok: false,
      errs: ['صفٌّ ليس كائنًا']
    };
    if (!n.id) errs.push('بلا معرِّف');
    if (!n.prompt) errs.push('بلا نصِّ سؤال');
    if (!Array.isArray(n.options) || n.options.length < 2 || n.options.some(function (o) {
      return !o;
    })) errs.push('خياراتٌ ناقصةٌ أو فيها فارغ');
    /* ١٦٣: التطويلُ (U+0640) حرفُ تمديدٍ لا يُغيِّرُ كلمةً — لا يُسقَطُ صفٌّ سليمٌ بسببِه.
       كانت المقارنةُ حرفًا بحرفٍ بلا تجريدٍ فسقطَ shir_991814 و«يَهـوي» فيه تطويل. */
    var _tat = function (v) { return String(v == null ? '' : v).replace(/\u0640/g, '').replace(/\s+/g, ' ').trim(); };
    if (typeof n.answer !== 'number' || n.answer < 0 || n.options && n.answer >= n.options.length) errs.push('الإجابةُ خارجُ النطاقِ (answer=' + n.answer + ')');else if (_tat(n.ct) !== _tat(n.options[n.answer])) errs.push('القاعدةُ ١: ct لا يطابقُ options[answer] حرفًا بحرفٍ');
    if (!n.sci) errs.push('بلا قسمٍ (section/sci)');
    return {
      ok: errs.length === 0,
      errs: errs
    };
  }
  var _stats = {
    files: 0,
    rows: 0,
    bad: [],
    sections: {},
    source: ''
  };

  /* شكلُ بنكِ المالكِ الحقيقيِّ (٦٫٠٠): كائنٌ مفاتيحُهُ أسماءُ الأقسامِ (٣٢ قسمًا) وقيمةُ كلِّ
     مفتاحٍ مصفوفةُ صفوفٍ، وsection في كلِّ صفٍّ يطابقُ مفتاحَهُ — يُقرأُ كما هوَ بلا افتراضِ
     مصفوفةٍ مسطَّحةٍ؛ والمصفوفةُ المسطَّحةُ مقبولةٌ أيضًا. */
  function flattenBank(data) {
    if (Array.isArray(data)) return data;
    if (data && _typeof(data) === 'object') {
      var rows = [];
      Object.keys(data).forEach(function (k) {
        var v = data[k];
        if (Array.isArray(v)) {
          v.forEach(function (r) {
            if (r && _typeof(r) === 'object') {
              /* المفتاحُ كانونيٌّ في شكلِ المالكِ: section يُسنَدُ من المفتاحِ دائمًا
                 (٣٤٥ صفًّا في البنكِ الحقيقيِّ كانتْ موسومةً بغيرِ مفتاحِها أو بلا وسمٍ).
                 الختمُ على الصفِ الأصليِّ مباشرةً (صفرُ نسخٍ) — شجرةُ JSON عابرةٌ تُحرَّرُ بعدَ التسطيحِ
                 والنسخُ الكاملُ كانَ يضاعفُ ذروةَ الذاكرةِ على الأجهزةِ الضيقةِ */
              r.section = k;
            }
            rows.push(r);
          });
        }
      });
      return rows;
    }
    return null;
  }

  /* التغذيةُ: مصفوفةُ صفوفٍ خامٍ (من ملفٍّ عبرَ الجسرِ أو من إدخالٍ يدويٍّ).
     meta.replace = true → يُمحى البنكُ السابقُ (الطارئُ) كليًّا قبلَ الإدخالِ — استبدالٌ بالكاملِ لا تراكُبٌ */
  function ingestRows(rows, meta) {
    var bankObj = !Array.isArray(rows) && rows && _typeof(rows) === 'object' ? rows : null;
    if (!Array.isArray(rows)) rows = flattenBank(rows);
    if (!Array.isArray(rows)) return {
      ok: false,
      added: 0,
      bad: 0
    };
    if (meta && meta.replace && window.FaseehSections && FaseehSections.reset) FaseehSections.reset();
    /* استبدالٌ كاملٌ للبنكِ (طارئ ← كامل): تُفرَّغُ مجمّعةُ المصنعِ أيضًا، وإلّا بقيتِ الألعابُ
       على البنكِ الطارئِ طولَ الجلسةِ (تدقيقُ ٦٫٠٠) */
    if (meta && meta.replace && window.FaseehQuestionFactory && typeof window.FaseehQuestionFactory.resetCache === 'function') {
      try {
        window.FaseehQuestionFactory.resetCache();
      } catch (e) {}
    }
    var good = {},
      bySec = {};
    var added = 0,
      bad = 0;
    rows.forEach(function (raw) {
      var n = normalizeRow(raw);
      var v = validateRow(n);
      if (!v.ok) {
        bad++;
        if (_stats.bad.length < 10) _stats.bad.push({
          id: raw && raw.id || '?',
          errs: v.errs
        });
        return;
      }
      if (!good[n.id]) {
        good[n.id] = n;
        added++;
        /* ١٠٣: أقسامٌ بلا حقل sci كانت لا تُعدُّ إطلاقًا (١٤ من ٣٢) — نرجع إلى section/_sci */
        var _sec = n.sci || n.section || n._sci || 'other';
        bySec[_sec] = bySec[_sec] || [];
        bySec[_sec].push(n);
      }
    });
    Object.keys(bySec).forEach(function (k) {
      _stats.sections[k] = (_stats.sections[k] || 0) + bySec[k].length;
      if (window.FaseehSections && window.FaseehSections.ingest) {
        /* صفوفٌ بمفتاحِ القسمِ (إنجليزيٌّ من section/sci) كي تُحتسَبَ الأقسامُ من البياناتِ مباشرةً */
        window.FaseehSections.ingest(bySec[k].map(function (n) {
          return {
            sci: n.sci || n.section || n._sci || k
          };
        }));
      }
    });
    /* الأقسامُ المولَّدةُ (توجيهُ المالكِ «مجهَّزٌ للأقسامِ الجديدةِ» + «يقرأُ البنكَ كاملًا»):
       أ) مفاتيحُ البنكِ نفسُها بالجبرِ: البنكُ الكاملُ هوَ الأصلُ المرجعيُّ — مجمعةُ كلِّ مفتاحٍ
          فيهِ تُستبدَلُ بصفوفِهِ (فيصِلُ تحديثُ ألعابِ الأقسامِ القائمةِ أيضًا)، والمجموعةُ
          المضمَّنةُ تبقى احتياطَ الإقلاعِ قبلَ وصولِ الفتحةِ فحسب؛
       ب) مفاتيحُ sci التي ليستْ مفاتيحَ بنكٍ (أقسامٌ تجريبيةٌ نادرة) تُسكَبُ كأقسامٍ جديدةٍ
          إنْ لم تكنْ مجمعةٌ قائمةٌ — بلا مساسِ المجمّعةِ القائمةِ.
       صفوفُ البنكِ: علمُ المنشأِ (_bank) + موائمةُ أسماءِ الحقولِ للواجهةِ
       (hint→hint1 · src→source · شاهدٌ نصيٌّ+قائلٌ → كائنُ شاهدٍ) — نسخٌ حصرًا،
       المحتوىُ كما وردَ من البنكِ لا يُعَدُّ تعديلُهُ */
    function bankize(r) {
      if (!r || _typeof(r) !== 'object') return r;
      if (r._bank !== true) r._bank = true;
      if (r.hint1 == null && r.hint != null) r.hint1 = r.hint;
      if (r.source == null && r.src != null) r.source = r.src;
      if (typeof r.shahid === 'string' && r.shahid.trim()) {
        r.shahid = {
          text: r.shahid,
          author: r.shahid_qail || '',
          context: r.shahid_munasaba || ''
        };
      }
      return r;
    }
    /* وعاءُ السكبِ: إن غابَ البنكُ الطارئُ (نسخةٌ بلا أصولٍ مضمَّنةٍ) أُنشئَ الآنَ — وإلّا أُهمِلَ
       البنكُ المحمَّلُ صامتًا وبقيتْ بطاقاتُ الأقسامِ تُفتَحُ على لا شيء */
    if (!window.FaseehImportedBank || _typeof(window.FaseehImportedBank) !== 'object' || Array.isArray(window.FaseehImportedBank)) window.FaseehImportedBank = {};
    {
      var poured = {};
      if (bankObj) {
        Object.keys(bankObj).forEach(function (k) {
          var arr = bankObj[k];
          if (!Array.isArray(arr) || !arr.length) return;
          var mapped = arr.map(function (r) {
            return r && r.id != null ? good[String(r.id)] || null : null;
          }).filter(Boolean);
          if (mapped.length) {
            window.FaseehImportedBank[k] = mapped.map(bankize);
            poured[k] = true;
          }
        });
      }
      Object.keys(bySec).forEach(function (k) {
        /* ١٧٤: حزمةٌ على شكلِ قائمةٍ كانَ قسمُها يُسكَبُ فقط إن لم يكن موجودًا في البنك —
           وبنكُ الطوارئِ يحملُ الأقسامَ نفسَها، فلا تُستبدَلُ صفوفُها أبدًا، ولا تُسجَّلُ في poured
           فتحذفُ تنقيةُ ١٦٢ كلَّ مفتاحٍ له نظيرٌ في الطوارئ (قِيسَ: ٤ صفوفٍ بقيت من ٢٢٬٣٣٤).
           الآنَ قسمُ الحزمةِ يستبدلُ صفوفَ قسمِه — دمجٌ على مستوى القسمِ لا محوٌ للبنك. */
        if (bySec[k] && bySec[k].length) {
          window.FaseehImportedBank[k] = bySec[k].map(bankize);
          poured[k] = true;
        }
      });
    }
    bankObj = null; /* تحريرُ شجرةِ JSON بعدَ إتمامِ السكبِ */
    _stats.files++;
    _stats.rows += added;
    if (meta && meta.name) _stats.lastFile = meta.name;
    if (meta && meta.source) _stats.source = meta.source;
    return {
      ok: true,
      added: added,
      bad: bad,
      sections: _stats.sections,
      /* ١٦٢: مفاتيحُ الحزمةِ نفسِها — تُستعملُ لتنقيةِ مفاتيحِ البنكِ الطارئِ التي ليست فيها */
      keys: Object.keys(poured)
    };
  }

  /* قراءةُ ملفِّ بنكٍ كاملٍ من نصٍّ (JSON) — الغيابُ والخللُ لا يُنهيانِ */
  function loadFromFileText(text, meta) {
    if (!text || !String(text).trim()) return {
      ok: false,
      added: 0,
      bad: 0,
      err: 'نصٌّ فارغ'
    };
    try {
      var data = JSON.parse(String(text));
      /* ١٥٨: ترشيحُ الأقسامِ بحسبِ المستوى — حزمةُ الأطفالِ تُدخِلُ أقسامَها الخمسةَ فقط،
         وتُزيلُ من البنكِ المدمَجِ ما ليس منها (لا مسحٌ كاملٌ: تُحذَفُ المفاتيحُ غيرُ المسموحةِ وحدَها) */
      /* ١٧٢: حزمةٌ على شكلِ قائمةٍ كانت تتجاوزُ ترشيحَ الأقسامِ (الشرطُ كان !Array.isArray)
         — فلو صارت حزمةُ الأطفالِ قائمةً لتسرَّبَ غيرُ أقسامِها. الآنَ يُرشَّحُ الشكلان. */
      if (meta && meta.onlySections && Array.isArray(data)) {
        /* ٢٧٧: كان الترشيحُ يقرأ row.section وحدَه، مع أن sectionKey أعلاه يقبل sci بديلًا.
           فحزمةٌ بصيغةِ قائمةٍ تعتمدُ sci كانت تُفرَّغُ فيظهر «تعذّر تجهيز البنك». */
        data = data.filter(function (r) {
          var k = r ? sectionKey(r) : null;
          return k != null && meta.onlySections.indexOf(String(k)) >= 0;
        });
        try {
          if (window.FaseehImportedBank && _typeof(window.FaseehImportedBank) === 'object') {
            Object.keys(window.FaseehImportedBank).forEach(function (k) {
              if (meta.onlySections.indexOf(k) < 0) delete window.FaseehImportedBank[k];
            });
          }
        } catch (eA) {}
      }
      if (meta && meta.onlySections && data && !Array.isArray(data)) {
        var _keep = {};
        meta.onlySections.forEach(function (k) { if (data[k]) _keep[k] = data[k]; });
        data = _keep;
        try {
          if (window.FaseehImportedBank && _typeof(window.FaseehImportedBank) === 'object') {
            Object.keys(window.FaseehImportedBank).forEach(function (k) {
              if (meta.onlySections.indexOf(k) < 0) delete window.FaseehImportedBank[k];
            });
          }
        } catch (e0) {}
      }
      if (!data || _typeof(data) !== 'object') return {
        ok: false,
        added: 0,
        bad: 0,
        err: 'لا صفوفَ في الملفِّ (لا مصفوفةً ولا كائنَ أقسامٍ)'
      };
      /* نُمرِّرُ بنيةَ البنكِ بالمفاتيحِ كما هيَ — ingestRows يلتقطُها (bankObj) للسكبِ بالجبرِ
         ويسطّحُهُ بنفسِهِ؛ المرجعُ يُحرَّرُ داخلَ ingestRows بعدَ إتمامِ السكبِ */
      var r = ingestRows(data, meta);
      /* ١٦١: البنكُ الطارئُ يُدمَجُ مع الحزمةِ (مفاتيحُ ليست في الحزمةِ تبقى)،
         فالعدُّ يُعادُ من الصفرِ بعدَ السكبِ لا قبلَه */
      try { if (window.FaseehSections && FaseehSections.recount) FaseehSections.recount(); } catch (eR) {}
      if (r && r.ok && window.FASEEH_DEBUG_BANK) console.log('[FaseehBankLoader] صفوفُ البنكِ المحمَّلةُ: ' + r.added + ' / التراكميُّ ' + _stats.rows + ' / الأقسامُ ' + Object.keys(_stats.sections).length);
      return r;
    } catch (e) {
      return {
        ok: false,
        added: 0,
        bad: 0,
        err: 'JSON غيرُ سليمٍ: ' + e.message
      };
    }
  }

  /* عبرُ الجسرِ الأصليِّ: bankGet (تنزيلٌ بتقدُّمٍ واستئنافٍ) ثمَّ bankText (قراءةٌ نصيةٌ)
     العقدُ الأصليُّ في MainActivity: __onBankProgress(rid,recv,total) · __onBankDone(rid,ok,kind)
     · __onBankStatus(rid, json) · __onBankText(rid, ok, text) */
  function loadFromBridge(relPath, cb) {
    var B = window.AndroidBridge;
    if (!B || typeof B.bankGet !== 'function') {
      cb && cb({
        ok: false,
        err: 'لا جسرَ بنكٍ (bankGet)'
      });
      return;
    }
    var rid = 'bl' + Date.now();
    var prevDone = window.__onBankDone;
    window.__onBankDone = function (ridIn, ok, kind) {
      if (ridIn !== rid) {
        if (prevDone) prevDone(ridIn, ok, kind);
        return;
      }
      window.__onBankDone = prevDone;
      if (!ok) {
        cb && cb({
          ok: false,
          err: 'تعذّر جلبُ الملفِّ (' + kind + ')'
        });
        return;
      }
      if (typeof B.bankText !== 'function') {
        cb && cb({
          ok: false,
          err: 'لا قراءةَ نصٍّ (bankText)'
        });
        return;
      }
      var prevText = window.__onBankText;
      window.__onBankText = function (rid2, ok2, text) {
        if (rid2 !== rid) {
          if (prevText) prevText(rid2, ok2, text);
          return;
        }
        window.__onBankText = prevText;
        if (!ok2) {
          cb && cb({
            ok: false,
            err: 'تعذّرتْ قراءةُ الملفِّ من التخزينِ'
          });
          return;
        }
        var r = loadFromFileText(text, {
          name: relPath
        });
        cb && cb(r);
      };
      B.bankText(rid, relPath);
    };
    B.bankGet(rid, '', relPath);
  }
  window.FaseehBankLoader = {
    FIELDS: FIELDS,
    AUDIT_ONLY: AUDIT_ONLY,
    normalizeRow: normalizeRow,
    validateRow: validateRow,
    ingestRows: ingestRows,
    loadFromFileText: loadFromFileText,
    loadFromBridge: loadFromBridge,
    stats: function stats() {
      return _stats;
    }
  };
})();
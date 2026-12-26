/* =====================================================================
   فصيح — قواعدُ الصدارةِ وترتيبِ الكلام (٦٫٠٠ · code 44)
   ---------------------------------------------------------------------
   القاعدةُ المحليّةُ حاكمةٌ على النموذج: لا تُعرَضُ «سليمة» لنصٍّ وُجدَ فيه
   خللُ ترتيبٍ معروف، ولو قال النموذجُ إنّه سليم.
   ولا إعادةَ ترتيبٍ في النفي بلا معرفةِ الفعل: نُعلِّقُ («لم أتأكَّد») ولا نُخمِّن.
   ولا تُعدَّلُ جملةٌ سليمة.
   ---------------------------------------------------------------------
   ٦٫٠٣٫٤٢ (رَقعةُ التدقيق): لا حكمَ بلا شهادةٍ تُعدِّدُ ما فُحِص.
   كانَ الحكمُ «سليمة» يُصدَرُ لمجرَّدِ أنّه لم يوجَدْ خللُ ترتيبٍ معروف،
   فيُفهَمُ منه أنّ النحوَ كلَّه فُحِصَ وسَلِم — وهذا ليسَ صحيحًا.
   صارَ الآن: كلُّ فحصٍ يُسمّى، والحكمُ يحملُ قائمةَ ما فُحِصَ فعلًا (evidence)،
   وما لم يُفحَصْ يُقالُ فيه «اقتراح» لا «سليمة».
   ===================================================================== */
(function () {
  'use strict';

  var INTERROG = ['أين', 'اين', 'فين', 'وين', 'كيف', 'ازاي', 'إزاي', 'شلون', 'متى', 'امتى', 'إمتى', 'لماذا', 'ليه', 'ليش', 'هل', 'ماذا', 'كم', 'أي', 'اي', 'أنى', 'انى', 'منين', 'لفين', 'ايه', 'إيه', 'ايش'];
  var VOCATIVE = ['يا'];
  var CONDITION = ['إن', 'ان', 'إذا', 'اذا', 'لو'];
  var NEGATION = ['ما', 'لا', 'لم', 'لن', 'ليس'];
  var PRONOUN = ['هو', 'هي', 'هما', 'هم', 'هن', 'أنا', 'انا', 'أنت', 'انت', 'أنتما', 'أنتم', 'نحن'];

  /* تطبيعٌ خفيف: إزالةُ التشكيلِ وتوحيدُ الهمزاتِ وتنوينِ الياء */
  function norm(w) {
    return String(w || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[^\u0621-\u064A]/g, '').trim();
  }
  function words(t) {
    return String(t || '').trim().split(/\s+/).filter(Boolean);
  }
  function has(list, w) {
    return list.indexOf(w) >= 0 || list.indexOf(norm(w)) >= 0;
  }
  /* تطبيعٌ يحفظُ الهمزةَ (لأنّ «انا» ليست «أنا») */
  function bare(w) {
    return String(w || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[^\u0621-\u064A]/g, '').trim();
  }

  /* ---------- ٦٫٠٣٫٤٢: فحوصٌ نحويّةٌ محدودةٌ عاليةُ الدقّة، كلٌّ منها بسببٍ مكتوب ---------- */
  /* اسمُ الفاعلِ من أفعالِ الحركةِ لا يتعدّى إلى المكانِ إلّا بـ«إلى» */
  var MOTION_PART = ['ذاهب', 'ذاهبة', 'ذاهبون', 'ذاهبين', 'رايح', 'رايحة', 'رايحين', 'ماشي', 'ماشية', 'ماشيين', 'قاصد', 'قاصدة', 'متوجه', 'متوجهة', 'سائر', 'سائرة'];
  var MOTION_PART_N = MOTION_PART.map(norm);
  /* خبرُ «ليس» منصوبٌ؛ و«ليس + اسم فاعلٍ مرفوع» تركيبٌ مكسور */
  var LAYSA = ['ليس', 'لست', 'لست', 'ليست', 'لسنا', 'لستم', 'لسن', 'ليسا'];
  var LAYSA_N = LAYSA.map(norm);
  var PART_NOUNS = ['عارف', 'فاهم', 'قادر', 'رايح', 'ذاهب', 'ماشي', 'عايز', 'محتاج', 'ناسي', 'حاسس', 'شايف', 'سامع', 'راجع', 'واصل', 'خارج', 'داخل', 'طالع', 'نازل'];
  var PART_NOUNS_N = PART_NOUNS.map(norm);
  /* همزةُ القطعِ في أوائلِ هذه الكلماتِ لا تسقُط */
  var HAMZA = {
    'انا': 'أنا', 'انت': 'أنتَ', 'انتي': 'أنتِ', 'انتم': 'أنتم', 'انتن': 'أنتنَّ',
    'الى': 'إلى', 'الي': 'إلى', 'اذا': 'إذا', 'ايضا': 'أيضًا', 'اول': 'أول',
    'اهم': 'أهم', 'اكثر': 'أكثر', 'افضل': 'أفضل', 'احب': 'أحبّ', 'اريد': 'أريد',
    'اعرف': 'أعرف', 'اذهب': 'أذهب', 'اكتب': 'أكتب', 'اقرا': 'أقرأ', 'امس': 'أمس'
  };

  var CHECK_LABEL = {
    order: 'ترتيبُ الكلام (الصدارة)',
    needIla: 'حرفُ الجرّ مع فعلِ الحركة',
    laysa: 'خبرُ «ليس»',
    hamza: 'همزةُ القطع'
  };

  function needIlaIssue(t) {
    for (var i = 0; i < t.length - 1; i++) {
      var w = norm(t[i]);
      if (MOTION_PART_N.indexOf(w) < 0) continue;
      var prev = i > 0 ? norm(t[i - 1]) : '';
      if (prev === 'الي') continue; /* «إلى» موجودة */
      var nxt = bare(t[i + 1]);
      if (!nxt || nxt.charAt(0) !== 'ا') continue;
      /* «ال» التعريفِ في أوّلِ الاسمِ بعدَ اسمِ فاعلِ الحركة: «ذاهب البيت» */
      if (!/^ال/.test(nxt) || nxt.length < 4) continue;
      return { code: 'needIla', word: t[i], why: 'اسمُ الفاعلِ من أفعالِ الحركةِ لا يتعدّى إلى المكانِ إلّا بـ«إلى»: «' + t[i] + ' إلى ' + t[i + 1] + '»' };
    }
    return null;
  }
  function laysaIssue(t) {
    for (var i = 0; i < t.length - 1; i++) {
      if (LAYSA_N.indexOf(norm(t[i])) < 0) continue;
      var nx = bare(t[i + 1]);
      if (PART_NOUNS_N.indexOf(norm(nx)) < 0) continue;
      /* منصوبٌ بالفتحةِ الظاهرةِ = سليم («لستُ عارفًا») */
      if (/[\u064B]$/.test(String(t[i + 1])) || /[\u064E]$/.test(String(t[i + 1]))) continue;
      return { code: 'laysa', word: t[i + 1], why: 'خبرُ «ليس» منصوبٌ: «لستُ عارفًا»؛ وفي المضارعِ الأفصحُ «لا أعرفُ»' };
    }
    return null;
  }
  function hamzaIssue(t) {
    for (var i = 0; i < t.length; i++) {
      var b = bare(t[i]);
      if (!b) continue;
      if (HAMZA[b]) {
        return { code: 'hamza', word: t[i], why: 'همزةُ القطعِ في أوّلِ الكلمةِ: «' + t[i] + '» ⟵ «' + HAMZA[b] + '»' };
      }
    }
    return null;
  }

  /* خللُ ترتيبٍ حتميٌّ: يعيدُ اسمَ القاعدةِ أو null */
  function issue(raw) {
    var t = words(raw);
    if (t.length < 2) return null;
    /* ٦٫٠٣٫١١: اسمُ الاستفهامِ بعد فعلِ قولٍ أو علمٍ ليس خللًا:
       «قل لي أين كنت» · «سألته متى تعود» · «أخبرني كيف حالك» · «أعرف أين ذهب» */
    var QUL = ['قل', 'قال', 'سأل', 'اسأل', 'أخبر', 'أعرف', 'أعلم', 'نسيت', 'تذكّر', 'تذكر', 'يعرف', 'نعرف', 'أدرى'];
    /* مطابقةٌ بالبادئةِ لتشملَ «سألته» و«أخبرني» و«قلْ لي» — وبطولٍ محدودٍ لئلّا يُصيبَ «قلب» */
    function afterQul(i) {
      for (var k = 0; k < i; k++) {
        var w = String(t[k] || '');
        for (var q = 0; q < QUL.length; q++) {
          if (w.indexOf(QUL[q]) === 0 && w.length <= QUL[q].length + 4) return true;
        }
      }
      return false;
    }
    for (var i = 1; i < t.length; i++) {
      if (has(INTERROG, t[i])) {
        if (afterQul(i)) continue;
        return 'interrogative';
      }
      /* ٦٫٠٣٫١٠: «يا» وسطَ الجملةِ ليست خللًا — «كيف حالُك يا صديقي» عربيةٌ سليمة.
         لا حكمَ نداءٍ إلّا إذا كانت «يا» آخرَ كلمةٍ أو تلاها كلمةٌ واحدةٌ فقط. */
      if (has(VOCATIVE, t[i])) {
        /* لا خللَ إلّا إذا كانت «يا» آخِرَ كلمةٍ بلا منادى («محمدُ يا»).
           «كيف حالُك يا صديقي» نداءٌ متأخّرٌ سليمٌ فلا يُعلَنُ خطأً. */
        if (i === t.length - 1) return 'vocative';
        continue;
      }
      /* ١٠٩: «أنْ» المصدريةُ تُطبَّعُ إلى «ان» فتُقرأ أداةَ شرطٍ خطأً («أريدُ أن آكلَ» ⟶ «لم أتأكَّد»).
         نستثنيها بالهمزةِ المحفوظة، ولا نُسقِطُ تصحيحَ النموذجِ بقاعدةٍ لا تنطبقُ على النصّ. */
      if (has(CONDITION, t[i]) && bare(t[i]) !== 'أن') return 'conditional';
    }
    for (var j = 1; j < t.length; j++) {
      if (!has(NEGATION, t[j])) continue;
      /* ١٠٦: النفيُ متبوعًا بكلمةٍ موضعُه سليمٌ («هو لم يذهب») — كان يُعلَنُ خطأً فيُقال «لم أتأكَّد».
         لا يُعلَنُ الخطأُ إلّا إذا جاءت أداةُ النفي في آخرِ الجملةِ بلا فعلٍ بعدَها. */
      if (j < t.length - 1) continue;
      if (has(PRONOUN, t[0])) return 'negation';
      if (t[j] === 'لم' || t[j] === 'لن') return 'negation';
    }
    return null;
  }

  /* تصحيحٌ حتميٌّ آمنٌ فقط، وبحدودٍ ضيّقة:
     (أ) استفهامٌ في آخرِ الجملةِ بعدَ كلمةٍ واحدةٍ («أنت أين» ⟶ «أين أنت؟»)
     (ب) نداءٌ متأخّرٌ («محمدُ يا» ⟶ «يا محمدُ»)
     وما عدا ذلك (شرطٌ، أو استفهامٌ تتلوه كلماتٌ، أو نفيٌ) ⟶ لا تصحيح: «لم أتأكَّد».
     لأنّ نقلَ أداةٍ إلى الأوّلِ في جملةٍ طويلةٍ يُنتج عربيةً مكسورةً أحيانًا، وذلك أسوأُ من التعليق. */
  function fix(raw) {
    var t = words(raw);
    if (t.length < 2) return null;
    var last = t[t.length - 1];
    /* (أ) استفهامٌ في الموضعِ الأخيرِ بعدَ كلمةٍ واحدة */
    if (t.length === 2 && has(INTERROG, last)) {
      return last + ' ' + t[0] + '؟';
    }
    /* (ب) نداءٌ متأخّر */
    if (has(VOCATIVE, last)) {
      var parts = [last];
      for (var k = 0; k < t.length - 1; k++) parts.push(t[k]);
      return parts.join(' ');
    }
    return null;
  }
  function isClean(raw) {
    return issue(raw) === null;
  }

  /* ---------- ٦٫٠٣٫٤٢: فحصٌ يُوثِّقُ نفسَه ----------
     يُعيد: { ok, issues:[{code,why,word}], evidence:[أسماءُ ما فُحِصَ فعلًا] }
     ok تعني: «لم يظهرْ خللٌ فيما فُحِص»، لا «الجملةُ سليمةٌ نحويًّا كلُّها». */
  function uniq(a) {
    var out = [];
    (a || []).forEach(function (x) { if (x && out.indexOf(x) < 0) out.push(x); });
    return out;
  }
  function checkText(raw) {
    var t = words(raw);
    var issues = [];
    var evidence = [];
    if (t.length < 2) {
      return { ok: false, issues: [{ code: 'short', why: 'أقلُّ من كلمتين — لا يُحكَمُ عليها' }], evidence: [] };
    }
    var ord = issue(raw);
    evidence.push(CHECK_LABEL.order);
    if (ord) issues.push({ code: ord, why: LABEL[ord] || 'خللُ ترتيب' });
    var ni = needIlaIssue(t);
    evidence.push(CHECK_LABEL.needIla);
    if (ni) issues.push(ni);
    var ly = laysaIssue(t);
    evidence.push(CHECK_LABEL.laysa);
    if (ly) issues.push(ly);
    var hz = hamzaIssue(t);
    evidence.push(CHECK_LABEL.hamza);
    if (hz) issues.push(hz);
    return { ok: issues.length === 0, issues: issues, evidence: evidence };
  }

  /* الحكمُ النهائيّ: القاعدةُ حاكمة.
     verdict: 'ok' | 'fixed' | 'unsure' — ونصٌّ مقترحٌ وسببٌ عربيٌّ للعرض
     وكلُّ حكمٍ يحملُ evidence: ما فُحِصَ فعلًا. ولا 'ok' بلا evidence. */
  var LABEL = {
    interrogative: 'اسمُ الاستفهامِ له الصدارةُ في أوّلِ الجملة',
    vocative: 'أداةُ النداءِ لا تتأخّرُ عن المنادى',
    conditional: 'أداةُ الشرطِ تتصدَّرُ جملتَها',
    negation: 'أداةُ النفيِ موضعُها قبلَ الفعل، والجملةُ الاسميّةُ لا تُقدَّمُ عليها'
  };
  function judge(modelVerdict, modelText, original) {
    var src = String(original || '');
    var chk = checkText(src);
    var bad = chk.issues.length ? chk.issues[0].code : null;
    if (bad) {
      /* 6.03.42: the original is faulty, but if the model's own text passes every check
         we may offer it — as a suggestion with the reason, never as a ruling. */
      if (modelVerdict === 'fixed' && modelText && modelText !== src) {
        var mchk0 = checkText(modelText);
        if (mchk0.ok) {
          return {
            verdict: 'fixed',
            text: modelText,
            rule: bad,
            why: chk.issues[0].why || (LABEL[bad] || ''),
            source: 'model',
            evidence: uniq(chk.evidence.concat(mchk0.evidence))
          };
        }
      }
      var f = fix(src);
      if (f) return {
        verdict: 'fixed',
        text: f,
        rule: bad,
        why: LABEL[bad] || chk.issues[0].why,
        source: 'rule',
        evidence: chk.evidence
      };
      return {
        verdict: 'unsure',
        text: src,
        rule: bad,
        why: LABEL[bad] || chk.issues[0].why,
        source: 'rule',
        evidence: chk.evidence
      };
    }
    /* النصُّ الأصلُ لم يظهرْ فيه خللٌ فيما فُحِص. أمّا تصحيحُ النموذجِ فلا يُقبَلُ إلّا إذا فُحِصَ هو نفسُه */
    if (modelVerdict === 'fixed' && modelText && modelText !== src) {
      var mchk = checkText(modelText);
      if (!mchk.ok) {
        return {
          verdict: 'unsure',
          text: src,
          rule: mchk.issues[0].code,
          why: 'صياغةُ النموذجِ نفسُها فيها خلل: ' + mchk.issues[0].why,
          source: 'guard',
          evidence: uniq(chk.evidence.concat(mchk.evidence))
        };
      }
      return {
        verdict: 'fixed',
        text: modelText,
        source: 'model',
        why: 'صياغةٌ مقترحةٌ من النموذج، ولم يظهرْ فيها خللٌ فيما أفحَصُه',
        evidence: uniq(chk.evidence.concat(mchk.evidence))
      };
    }
    /* لا «سليمة» إلّا بشهادةٍ تحملُ ما فُحِص؛ وفحصُنا محدودٌ فيُقالُ محدودًا */
    if (!chk.evidence.length) {
      return { verdict: 'unsure', text: src, source: 'none', why: 'لم يُجرَ فحصٌ موثَّق' };
    }
    return {
      verdict: 'ok',
      text: src,
      source: 'both',
      evidence: chk.evidence
    };
  }
  window.FaseehOrder = {
    issue: issue,
    fix: fix,
    isClean: isClean,
    judge: judge,
    checkText: checkText,
    LABEL: LABEL,
    CHECK_LABEL: CHECK_LABEL,
    norm: norm
  };
})();

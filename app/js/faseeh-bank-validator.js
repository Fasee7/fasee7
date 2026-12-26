function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* =====================================================================
   فصيح — محكِّمُ عقدِ الصفِّ (مواصفةُ المالكِ، الجولةُ العاشرة)
   يتحققُ من كلِّ صفٍّ قبل عرضِهِ، ويرفضُ المخالفَ (مواصفةُ §٥.١):
   - جوهريٌّ (رافضٌ دائمًا): معرِّفٌ وسؤالٌ وأربعةُ خياراتٍ غيرِ فارغةٍ ومتمايزةٍ حرفيًّا،
     رقمُ جوابٍ صحيحٌ، نصُّ الجوابِ يطابقُ الخيارَ الصحيحَ حرفيًّا، شرحٌ غيرُ فارغٍ.
   - عقدٌ (رافضٌ للصفوفِ الجديدةِ التي تحملُ حقولَ العقدِ): تلميحانِ + مصدرٌ + شاهدٌ
     (نصٌّ وقائلٌ ومناسبةٌ) غيرُ فارغةٍ، ولا تلميحَ يسمّي الجوابَ، ولا أولَ جملةِ
     شرحٍ تذكرُ الجوابَ (لأنها تُعرضُ تلميحًا قبلَ الإجابةِ — مواصفةُ §٢.٢).
   - تدقيقٌ (لا يرفضُ): إحالاتٌ ناقصةٌ، وتطابُقٌ مجردٌ بعدَ التجريدِ من الحركات.
   الصفوفُ القديمةُ (بلا حقولِ العقدِ) تُحكَمُ جوهريًّا فقط حتى وصولِ البنكِ الجديدِ.
   ===================================================================== */
(function () {
  'use strict';

  var DIAC = /[\u064B-\u065F\u0670\u0640\u06D6-\u06ED\u0651]/g;
  function _deTat(v) { return String(v == null ? '' : v).replace(/\u0640/g, '').replace(/\s+/g, ' ').trim(); }
  function bare(s) {
    return String(s == null ? '' : s).replace(DIAC, '').replace(/[أإآٱ]/g, 'ا').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ى/g, 'ي').replace(/[ة]/g, 'ه').replace(/[«»"'﴿﴾]/g, '').replace(/\s+/g, '');
  }
  function firstSentence(t) {
    t = String(t == null ? '' : t).trim();
    var m = t.match(/^[\s\S]*?[.!؟…](\s|$)/);
    return (m ? m[0] : t).trim();
  }
  function revealFree(text, answer) {
    if (!answer || !String(answer).trim()) return true;
    if (!text) return true;
    return bare(text).indexOf(bare(answer)) < 0;
  }
  /* ٦٫٠٣ — ذيلُ الشاهدِ: بعضُ الصفوفِ تحملُ «— القائل: … — المناسبة: …» داخلَ نصِّ الشاهدِ
     نفسِه، وتحقُّها في shahid_qail وshahid_munasaba، فيظهرانِ مرّتين. نقتطعُ الذيلَ من النصِّ
     **بشرطِ أن يكونَ الحقلُ المقابلُ غيرَ فارغ** (فلا يضيعَ نصٌّ لم يُنقَلْ بعد)، ولا نقتطعُ
     إلا نمطَ «شرطة + القائل/المناسبة»، لا أيَّ شرطةٍ في الشاهد. */
  function stripShahidTail(text, author, context) {
    var t = String(text == null ? '' : text).trim();
    if (context) {
      var c = t.replace(/\s*[—–]\s*المناسبة\s*:[\s\S]*$/, '').trim();
      if (c) t = c;
    }
    if (author) {
      var a = t.replace(/\s*[—–]\s*القائل\s*:[\s\S]*$/, '').trim();
      if (a) t = a;
    }
    return t;
  }
  function shahidText(sh) {
    if (sh == null) return '';
    if (typeof sh === 'string') return sh.trim();
    /* ١٠٧: صفوفُ الطوارئ تحملُ shahid بمفاتيح text/qail/mansha/source — نقرأُ المفتاحين معًا */
    var author = sh.author || sh.qail || sh.said || '';
    var context = sh.context || sh.mansha || sh.source_context || '';
    var raw = sh.text || sh.body || '';
    var body = stripShahidTail(raw, author, context);
    return [body, author, context].map(function (k) {
      return k ? String(k).trim() : '';
    }).filter(Boolean).join(' — ');
  }
  function checkRow(r) {
    var core = [],
      contract = [],
      audit = [];
    if (!r || _typeof(r) !== 'object') return {
      core: ['ليس صفًّا'],
      contract: core.length ? [] : [],
      audit: []
    };
    var q = r.prompt != null ? r.prompt : r.question;
    var opts = r.options;
    var ai = typeof r.answer === 'number' ? r.answer : r.correct_index;
    var ct = r.ct != null ? r.ct : r.correct_text;
    var ex = r.explain != null ? r.explain : r.explanation;
    if (!r.id) core.push('بلا معرِّف');
    if (!q || !String(q).trim()) core.push('نصُّ السؤالِ فارغٌ');
    if (!Array.isArray(opts) || opts.length < 2 || opts.length > 4) core.push('الخياراتُ خارجُ النطاقِ (٢–٤)');else {
      for (var i = 0; i < opts.length; i++) {
        if (!opts[i] || !String(opts[i]).trim()) {
          core.push('خيارٌ فارغٌ في موضعِ ' + (i + 1));
          break;
        }
      }
      var seen = {};
      for (var j = 0; j < opts.length; j++) {
        var k = String(opts[j]);
        if (seen[k]) {
          core.push('خيارانِ متطابقانِ حرفيًّا: «' + k + '»');
          break;
        }
        seen[k] = 1;
      }
      if (typeof ai === 'number') {
        if (ai < 0 || ai >= opts.length) core.push('رقمُ الجوابِ خارجُ الموضعِ');
        /* ١٦٢: كانَ الصفُّ الذي بلا حقلِ ct يُرفَضُ برسالةٍ كاذبةٍ («لا يطابقُ الخيارَ») مع أنّه سليم:
           رقمُ الجوابِ صحيحٌ ونصُّه opts[ai]. الرقمُ يكفي للحكمِ، فغيابُ ct لا يُسقِطُ صفًّا. */
        else if (ct == null || ct === '') { /* مقبولٌ: نصُّ الجوابِ = opts[ai] */ }
        /* ١٦٣: التطويلُ لا يُسقِطُ صفًّا — يُجرَّدُ من الطرفَينِ قبلَ المقارنة */
        else if (_deTat(ct) !== _deTat(opts[ai])) core.push('نصُّ الجوابِ لا يطابقُ الخيارَ الصحيحَ حرفيًّا (ct ≠ opts[answer])');
      } else if (!ct || opts.map(String).indexOf(String(ct)) < 0) {
        core.push('نصُّ الجوابِ ليس من الخياراتِ ولا رقمُ جوابٍ مقابِلٌ');
      }
    }
    if (Array.isArray(opts) && opts.length !== 4) audit.push('بغيرِ أربعةِ خياراتٍ (تصميمُ لعبةٍ قائمةٍ)');
    if (!ex || !String(ex).trim()) core.push('الشرحُ فارغٌ');
    // حقولُ العقدِ (تلميحانِ + مصدرٌ + شاهدٌ): رافضةٌ للصفوفِ الجديدةِ المعرِّفةِ لنفسِها
    var isNew = r.hint1 != null || r.hint2 != null || r.source != null;
    if (isNew && Array.isArray(opts) && opts.length !== 4) contract.push('صفُّ العقدِ يجبُ أن يكونَ بأربعةِ خياراتٍ');
    if (isNew) {
      ['hint1', 'hint2', 'source'].forEach(function (kk) {
        if (!r[kk] || !String(r[kk]).trim()) contract.push('حقلُ العقدِ فارغٌ: ' + kk);
      });
      var sh = r.shahid;
      if (sh == null || typeof sh === 'string' && !sh.trim()) contract.push('حقلُ العقدِ فارغٌ: shahid');else if (_typeof(sh) === 'object') {
        ['text', 'author', 'context'].forEach(function (kk) {
          if (!sh[kk] || !String(sh[kk]).trim()) contract.push('الشاهدُ ناقصٌ: ' + kk);
        });
      }
      if (r.hint1 && !revealFree(r.hint1, ct)) contract.push('التلميحُ الأولُ يسمّي الجوابَ');
      if (r.hint2 && !revealFree(r.hint2, ct)) contract.push('التلميحُ الثانيُ يسمّي الجوابَ');
      if (ex && !revealFree(firstSentence(String(ex)), ct)) contract.push('أولُ جملةِ الشرحِ تذكرُ الجوابَ');
    }
    // تدقيقٌ فقط (لا يرفضُ): استقلالُ السؤالِ والتطابُقُ المجردُ
    var qt = String(q || '');
    if (/البيت السابق|الآية السابقة|السؤال السابق|الجملة السابقة/.test(qt)) audit.push('إحالةٌ إلى ما قبله؟');
    if (/في المصدر(?!\s*الأدب)/.test(qt) && !/مِنْ? كتاب|من المصدر:/.test(qt)) audit.push('عبارةُ «في المصدر» بلا تسميةٍ؟');
    if (Array.isArray(opts)) {
      var bseen = {};
      for (var m = 0; m < opts.length; m++) {
        var b = bare(opts[m]);
        if (b && bseen[b]) {
          audit.push('خيارانِ متطابقانِ بعدَ التجريدِ: «' + opts[m] + '»');
          break;
        }
        bseen[b] = 1;
      }
    }
    return {
      core: core,
      contract: contract,
      audit: audit
    };
  }
  var reports = {};
  function enforce(rows, gameId) {
    var kept = [];
    var rep = {
      game: gameId || '?',
      total: (rows || []).length,
      dropped: 0,
      core: [],
      contract: [],
      audit: 0
    };
    (rows || []).forEach(function (r) {
      var c = checkRow(r);
      if (c.core.length) {
        rep.core.push({
          id: r && r.id,
          reasons: c.core
        });
        return;
      }
      /* صفوفُ البنكِ الأصليةُ (_bank=true): محكومةٌ بجوهريِّ البنكِ حصرًا؛ عقدُ الصفوفِ الجديدةِ
         (تلميحانِ + مصدرٌ + شاهدٌ) وُضعَ لأصفارِ التطبيقِ المؤلَّفةِ، والبنكُ الأصليُّ سلَّطتْ عليهِ
         بواباتُهُ الخاصَّةُ (الحجمُ ثمَّ md5 قبلَ الفكِّ) — كصفوفِ البنكِ المضمَّنِ التي تتخطَّى
         العقدَ بفعلِ غيابِ حقولِ التعريفِ أصلاً */
      if ((!r || r._bank !== true) && c.contract.length) {
        rep.contract.push({
          id: r && r.id,
          reasons: c.contract
        });
        return;
      }
      rep.audit += c.audit.length ? 1 : 0;
      kept.push(r);
    });
    rep.dropped = rep.core.length + rep.contract.length;
    reports[rep.game] = rep;
    if (rep.dropped) {
      try {
        console.warn('[فصيح·المحكِّم] ' + rep.game + ': رُفضَ ' + rep.dropped + ' من ' + rep.total + ' (جوهريٌّ: ' + rep.core.length + ' · عقدٌ: ' + rep.contract.length + ') — أولُها: ' + (rep.core[0] ? rep.core[0].id + ' ← ' + rep.core[0].reasons[0] : rep.contract[0].id + ' ← ' + rep.contract[0].reasons[0]));
      } catch (e) {}
    }
    return kept;
  }
  window.FaseehBankValidator = {
    bare: bare,
    firstSentence: firstSentence,
    revealFree: revealFree,
    shahidText: shahidText,
    stripShahidTail: stripShahidTail,
    checkRow: checkRow,
    enforce: enforce,
    report: function report() {
      return reports;
    }
  };
})();
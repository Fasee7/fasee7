/* =====================================================================
   فصيح ٥٫٢٧ — مخزونُ الدَّرَرِ التراثية (قرارُ المالكِ):
   • يُقرأُ ملفُّ pearls.json عندَ الإقلاعِ وحدَه — الملفُ مصدرُ الحقيقةِ الوحيدُ،
     وأيُّ ملفٍّ لاحقٍ (٦٠ درّةً إضافيةً مثلا) يُدمَجُ بلا تغييرِ كودٍ.
   • درّةٌ جديدةٌ معَ كلِّ دخولٍ للرئيسيةِ، بلا تكرارٍ حتى تنفدَ الدورةُ،
     ثم تُخلَطُ من جديدٍ بترتيبٍ مختلفٍ — والموضعُ والمعرِّفاتُ المعروضةُ
     محفوظةٌ في التخزينِ المحليِّ عبرَ الجلساتِ.
   • المصدرُ سطرٌ صغيرٌ تحتَ النصِّ، وإنْ وُجدَ القائلُ فقبله،
     والبطاقةُ تحتملُ ٢٣٦ حرفًا بلا قطعٍ وبلا تصغيرِ مقرِفٍ.
   ===================================================================== */
(function () {
  'use strict';

  var SEEN_KEY = 'faseeh_pearls_seen_v1';
  var ORDER_KEY = 'faseeh_pearls_order_v1';
  var DATA = null;
  function readJSON(path, cb) {
    /* fetch في المتصفح، وXHR داخل WebView (file:// لا يدعمُ fetch في بعضِ إصداراتِه) */
    var usedXhr = false;
    var xhr = function xhr() {
      if (usedXhr) {
        cb(null);
        return;
      }
      usedXhr = true;
      try {
        var x = new XMLHttpRequest();
        x.open('GET', path, true);
        x.onload = function () {
          try {
            cb(JSON.parse(x.responseText));
          } catch (e) {
            cb(null);
          }
        };
        x.onerror = function () {
          return cb(null);
        };
        x.send();
      } catch (e) {
        cb(null);
      }
    };
    try {
      fetch(path).then(function (r) {
        if (!r.ok) throw 0;
        return r.json();
      }).then(function (j) {
        return cb(j);
      }).catch(xhr);
      setTimeout(function () {
        if (!DATA) xhr();
      }, 2500);
    } catch (e) {
      xhr();
    }
  }
  function ls(k, d) {
    try {
      var v = localStorage.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch (e) {
      return d;
    }
  }
  function save(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }
  function shuffleArr(a) {
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = r[i];
      r[i] = r[j];
      r[j] = t;
    }
    return r;
  }
  function buildOrder(ids) {
    var o = shuffleArr(ids);
    save(ORDER_KEY, o);
    return o;
  }
  function normalize(list) {
    /* الشكلُ: مصفوفةٌ بحقول id/text/qail/source/field/level/explain — والمعرِّفاتُ وحيدةٌ حتميًّا */
    var arr = Array.isArray(list) ? list : list && Array.isArray(list.pearls) ? list.pearls : null;
    if (!arr) return [];
    var seen = new Set();
    var out = [];
    arr.forEach(function (p, i) {
      if (!p || !p.text) return;
      var id = String(p.id != null ? p.id : 'p' + i);
      if (seen.has(id)) return;
      seen.add(id);
      out.push({
        id: id,
        text: String(p.text),
        qail: p.qail || '',
        source: p.source || '',
        field: p.field || '',
        level: p.level || '',
        explain: p.explain || ''
      });
    });
    return out;
  }
  function nextPearl() {
    if (!DATA || !DATA.length) return null;
    var ids = DATA.map(function (p) {
      return p.id;
    });
    var order = ls(ORDER_KEY, null);
    if (!Array.isArray(order) || order.length !== ids.length || order.some(function (x) {
      return ids.indexOf(x) < 0;
    })) order = buildOrder(ids);
    var seen = new Set(ls(SEEN_KEY, []));
    var pick = null;
    for (var i = 0; i < order.length; i++) {
      if (!seen.has(order[i])) {
        pick = order[i];
        break;
      }
    }
    if (!pick) {
      /* تنفدتِ الدورةُ: تُمسَحُ المعروضةُ وتُخلَطُ الدورةُ من جديدٍ */
      seen.clear();
      order = buildOrder(ids);
      pick = order[0];
    }
    seen.add(pick);
    save(SEEN_KEY, Array.from(seen));
    save(ORDER_KEY, order);
    for (var _i = 0; _i < DATA.length; _i++) if (DATA[_i].id === pick) return DATA[_i];
    return null;
  }

  /* هل اسمُ القائلِ مذكورٌ داخلَ المصدرِ نفسِهِ؟ (مقارنةٌ مُطبَّعةٌ: بلا تشكيلٍ ولا «ال» التعريف)
     فـ«أبو هلال العسكري» داخلَ «الفروق في اللغة لأبي هلال العسكري» لا يُعادُ، و«سيبويه» معَ «الكتاب» يُذكر. */
  function normAr(x) {
    return String(x || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[،.:؛!؟()«»"'\-]/g, ' ').replace(/(^|\s)ال/g, '$1').replace(/\s+/g, ' ').trim();
  }
  function qInsideSource(q, s) {
    var qw = normAr(q).split(' ').filter(function (w) {
      return w.length > 2;
    });
    if (!qw.length) return false;
    var sw = normAr(s).split(' ');
    var hit = qw.filter(function (w) {
      return sw.indexOf(w) >= 0;
    }).length;
    return hit / qw.length >= 0.6;
  }
  function sourceLine(p) {
    /* لا تكرارَ في سطرِ المصدر: «القرآن الكريم» مرّتينِ (مراجعةُ ١٧ ديسمبر) —
       إنْ كانَ اسمُ القائلِ جزءًا من المصدرِ نفسِهِ فلا يُعادُ. */
    var q = String(p.qail || '').trim();
    var s = String(p.source || '').trim();
    var parts = [];
    /* قرارُ المالكِ ١٨ ديسمبر: القائلُ يُخفى إذا كان جملةً طويلةً (أكثرُ من ستِّ كلماتٍ أو فيه نقطة)،
       ويبقى وحدَهُ المرجعُ. الاسمُ المفردُ يبقى كما هو. */
    var qailLong = !!q && (q.split(/\s+/).filter(Boolean).length > 6 || q.indexOf('.') >= 0);
    if (q && !qailLong && !(s && (s.indexOf(q) >= 0 || qInsideSource(q, s)))) parts.push(q);
    if (s) parts.push(s);
    return parts.join('، ');
  }
  function renderCard() {
    var host = document.getElementById('pearlHomeCard');
    if (!host) return;
    var p = nextPearl();
    if (!p) {
      host.style.display = 'none';
      return;
    }
    host.innerHTML = '<div class="pearl-card"><div class="pearl-head">💎 دُرّةٌ تراثية</div><div class="pearl-text"></div><div class="pearl-src" dir="rtl" style="unicode-bidi:isolate;"></div></div>';
    host.querySelector('.pearl-text').textContent = p.text; /* نصٌّ كاملٌ بلا قطعٍ */
    host.querySelector('.pearl-src').textContent = sourceLine(p) ? '— ' + sourceLine(p) : '';
    host.style.display = '';
  }
  function boot() {
    /* نسخةٌ خاصّة: البياناتُ محزومةٌ في js/faseeh-pearls-data.js — تُقرأُ فورًا بلا شبكة (file:// يمنعُ fetch/XHR) */
    try {
      if (window.FASEEH_PEARLS_DATA) {
        DATA = normalize(window.FASEEH_PEARLS_DATA);
        if (DATA.length) { renderCard(); return; }
      }
    } catch (e) {}
    readJSON('pearls.json', function (j) {
      DATA = normalize(j);
      if (!DATA.length) {
        var h = document.getElementById('pearlHomeCard');
        if (h) h.style.display = 'none';
        return;
      }
      renderCard();
    });
  }
  window.FaseehPearls = {
    boot: boot,
    renderCard: renderCard,
    nextPearl: nextPearl,
    count: function count() {
      return DATA ? DATA.length : 0;
    },
    all: function all() {
      return (DATA || []).slice();
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);else boot();
})();
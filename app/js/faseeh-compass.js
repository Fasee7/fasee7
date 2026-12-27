function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
/* =====================================================================
   فصيح ٥٫٢٧ — بوصلةُ التوجهاتِ بنقاطِها الستِّ (قرارُ المالكِ):
   ١. النسبُ الخمسُ من النشاطِ الحقيقيِّ: عددُ الإجاباتِ ونسبةُ الصوابِ والأيامُ المتتابعةُ
      (لا قيمَ ثابتةً) ٢. تُحفَظُ محليًّا وتُحدَّثُ بعدَ كلِّ جلسةٍ
   ٣. كلُّ مسارٍ قابلٌ للنقرِ ليصيرَ الأولويةَ فتغيّرَ ترتيبَ الأسئلةِ والاقتراحاتِ فعلًا
   ٤. رادارٌ حقيقيٌّ بخمسةِ محاورٍ ٥. تحتَ كلِّ مسارٍ سطرُ «التالي فيه»
   ٦. البطاقةُ تُمرَّرُ بسلاسةٍ ولا تُقطَعُ أسفلَ الشاشةِ.
   ===================================================================== */
(function () {
  'use strict';

  var KEY = function KEY() {
    var who = 'guest';
    try {
      if (window.FaseehAccounts && FaseehAccounts.activeId) who = FaseehAccounts.activeId() || 'guest';
    } catch (e) {}
    return 'faseeh_compass_v1_' + who;
  };
  /* خريطةُ الأقسامِ إلى المساراتِ الخمسةِ (تعريفٌ شفّافٌ في الكودِ) */
  var TRACK_SECTIONS = {
    quran_turath: ['usul', 'quranirab', 'gharib', 'kutub'],
    adab_shir: ['balagha', 'adab', 'shir', 'nathr', 'amthal', 'alghaz'],
    media_lead: ['qul', 'tashwih', 'furuq', 'alfaz'],
    science_thought: ['nahw', 'sarf', 'irab', 'adad', 'derive', 'masadir'],
    daily_fluency: ['tahwil', 'imla', 'rasm', 'nazm', 'arud']
  };
  var SHORTS = {
    quran_turath: 'تراثي وقرآني',
    adab_shir: 'أدبي وشعري',
    media_lead: 'إعلامي ومهني',
    science_thought: 'علمي وفكري',
    daily_fluency: 'طلاقة يومية'
  };
  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY()) || 'null') || fresh();
    } catch (e) {
      return fresh();
    }
  }
  function fresh() {
    return {
      tracks: {},
      sections: {}
    };
  }
  function persist(st) {
    try {
      localStorage.setItem(KEY(), JSON.stringify(st));
    } catch (e) {}
  }
  function today() {
    return new Date().toISOString().slice(0, 10);
  }
  function trackOf(sci) {
    for (var t in TRACK_SECTIONS) if (TRACK_SECTIONS[t].indexOf(sci) >= 0) return t;
    return null;
  }
  function record(sci, ok) {
    if (!sci) return;
    var st = load();
    var t = trackOf(String(sci));
    if (t) {
      var tr = st.tracks[t] = st.tracks[t] || {
        ok: 0,
        total: 0,
        days: []
      };
      tr.total++;
      if (ok) tr.ok++;
      var d = today();
      if (tr.days.indexOf(d) < 0) {
        tr.days.push(d);
        if (tr.days.length > 400) tr.days = tr.days.slice(-400);
      }
    }
    var s = st.sections[String(sci)] = st.sections[String(sci)] || {
      ok: 0,
      total: 0
    };
    s.total++;
    if (ok) s.ok++;
    persist(st);
    if (typeof window.FaseehCompass.__afterRecord === 'function') window.FaseehCompass.__afterRecord();
  }
  function streak(days) {
    if (!days || !days.length) return 0;
    var set = {};
    days.forEach(function (d) {
      return set[d] = 1;
    });
    var n = 0;
    var d = new Date();
    for (;;) {
      var iso = d.toISOString().slice(0, 10);
      if (set[iso]) {
        n++;
        d.setDate(d.getDate() - 1);
      } else break;
    }
    return n;
  }
  function compute() {
    var st = load();
    var out = [];
    Object.keys(TRACK_SECTIONS).forEach(function (t) {
      var tr = st.tracks[t] || {
        ok: 0,
        total: 0,
        days: []
      };
      var acc = tr.total ? tr.ok / tr.total : 0;
      var vol = Math.min(1, tr.total / 40);
      var pct = tr.total ? Math.min(100, Math.round(65 * acc + 35 * vol)) : 0;
      /* «التالي فيه»: أدنى قسمٍ في المسارِ (بإجاباتٍ فعليةٍ) أو أولُ أقسامِهِ */
      var nextIn = '',
        worst = 2;
      TRACK_SECTIONS[t].forEach(function (sci) {
        var s = st.sections[sci];
        if (s && s.total > 0) {
          var r = s.ok / s.total;
          if (r < worst) {
            worst = r;
            nextIn = sectionTitle(sci);
          }
        }
        if (!nextIn && !s) {
          if (!worst2next[t]) worst2next[t] = sectionTitle(sci);
        }
      });
      var firstSec = sectionTitle(TRACK_SECTIONS[t][0]);
      out.push({
        id: t,
        short: SHORTS[t],
        pct: pct,
        answered: tr.total,
        accuracy: tr.total ? Math.round(acc * 100) : 0,
        streakDays: streak(tr.days),
        nextIn: nextIn || worst2next[t] || firstSec,
        preferred: isPreferred(t)
      });
    });
    return out;
  }
  var worst2next = {};
  function sectionTitle(key) {
    try {
      if (window.FaseehSections && FaseehSections.titleOf) return FaseehSections.titleOf(key);
    } catch (e) {}
    return key || '';
  }
  function isPreferred(t) {
    try {
      if (window.FaseehPersonaCloud) {
        var p = FaseehPersonaCloud.getPersona();
        return p.preferredId === t;
      }
    } catch (e) {}
    return false;
  }
  function preferred() {
    try {
      if (window.FaseehPersonaCloud) return FaseehPersonaCloud.getPersona().preferredId || '';
    } catch (e) {}
    return '';
  }
  /* أثرُ الأولويةِ في ترتيبِ الأسئلةِ فعلًا: أسئلةُ المسارِ المختارِ تتقدَّمُ في بركةِ الجلسةِ */
  function orderedByPreference(pool) {
    var pref = preferred();
    if (!pref || !TRACK_SECTIONS[pref]) return pool;
    var secs = TRACK_SECTIONS[pref];
    return pool.slice().sort(function (a, b) {
      var ia = secs.indexOf(a.sci || a._sci) >= 0 ? 0 : 1;
      var ib = secs.indexOf(b.sci || b._sci) >= 0 ? 0 : 1;
      return ia - ib;
    });
  }
  /* الرادارُ: SVG بخمسةِ محاورٍ حقيقيةٍ */
  function radarSVG(rows) {
    var C = 96,
      R = 62,
      N = rows.length;
    var pt = function pt(i, frac) {
      var ang = -Math.PI / 2 + 2 * Math.PI * i / N;
      var rr = R * frac;
      return [C + rr * Math.cos(ang), C + rr * Math.sin(ang)];
    };
    var axes = '',
      labels = '',
      grid = '';
    var _loop = function _loop(g) {
      var ring = rows.map(function (_, i) {
        return pt(i, g / 4).map(function (v) {
          return v.toFixed(1);
        }).join(',');
      }).join(' ');
      grid += '<polygon points="' + ring + '" fill="none" stroke="#2E3B31" stroke-width="0.7"/>';
    };
    for (var g = 1; g <= 4; g++) {
      _loop(g);
    }
    rows.forEach(function (r, i) {
      var _pt = pt(i, 1),
        _pt2 = _slicedToArray(_pt, 2),
        x = _pt2[0],
        y = _pt2[1];
      axes += '<line x1="' + C + '" y1="' + C + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#2E3B31" stroke-width="0.7"/>';
      var _pt3 = pt(i, 1.24),
        _pt4 = _slicedToArray(_pt3, 2),
        lx = _pt4[0],
        ly = _pt4[1];
      labels += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" font-size="8.5" font-weight="800" fill="#9AAF9C" text-anchor="middle" dominant-baseline="middle">' + r.short + '</text>';
    });
    var poly = rows.map(function (r, i) {
      return pt(i, Math.max(0.06, r.pct / 100)).map(function (v) {
        return v.toFixed(1);
      }).join(',');
    }).join(' ');
    return '<svg viewBox="0 0 192 192" width="100%" style="max-width:230px;display:block;margin:2px auto 0;">' + grid + axes + '<polygon points="' + poly + '" fill="rgba(24,157,114,.30)" stroke="#189D72" stroke-width="1.6"/>' + rows.map(function (r, i) {
      var _pt5 = pt(i, Math.max(0.06, r.pct / 100)),
        _pt6 = _slicedToArray(_pt5, 2),
        x = _pt6[0],
        y = _pt6[1];
      return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.4" fill="#E8B94A"/>';
    }).join('') + labels + '</svg>';
  }
  /* صياغةُ العددِ في العربيةِ (مراجعةُ ١٧ ديسمبر): ٣–١٠ جمعٌ مجرور، و١١+ مفردٌ منصوب، و١ و٢ صيغتاهما */
  function arNum(n) {
    try {
      return Number(n).toLocaleString('ar-EG');
    } catch (e) {
      return String(n);
    }
  }
  function arSual(n) {
    var c = Math.abs(Number(n) || 0) % 100;
    if (c === 1) return 'سؤالٌ واحد';
    if (c === 2) return 'سؤالان';
    if (c >= 3 && c <= 10) return arNum(n) + ' أسئلة';
    return arNum(n) + ' سؤالًا';
  }
  function arYawm(n) {
    var c = Math.abs(Number(n) || 0) % 100;
    if (c === 0) return 'لا أيامَ متتابعة';
    if (c === 1) return 'يومٌ واحدٌ متتابع';
    if (c === 2) return 'يومانِ متتابعان';
    if (c >= 3 && c <= 10) return arNum(n) + ' أيامٍ متتابعة';
    return arNum(n) + ' يومًا متتابعًا';
  }
  function renderHome() {
    var host = document.getElementById('compassHomeCard');
    if (!host) return;
    var rows = compute();
    var rank = window.FaseehGames && FaseehGames.rankTitle ? FaseehGames.rankTitle() : '';
    var html = '<div class="compass-card">' + '<div class="compass-head"><span class="compass-title">🧭 بوصلةُ توجّهاتك</span>' + (rank ? '<span class="compass-maqam">مقامك الحالي: ' + rank + '</span>' : '') + '</div>' + radarSVG(rows) + '<div class="compass-list">' + rows.map(function (r) {
      return '<button class="compass-track' + (r.preferred ? ' pref' : '') + '" data-t="' + r.id + '">' + '<div class="ct-row"><b>' + r.short + '</b>' + '<span class="ct-pct">' + arNum(r.pct) + '٪</span></div>' + '<div class="ct-bar"><i style="width:' + arNum(r.pct) + '%"></i></div>' + '<div class="ct-meta">' + (r.answered ? arSual(r.answered) + ' • صوابٌ ' + r.accuracy + '٪ • ' + arYawm(r.streakDays) : 'لم تُجبْ فيه بعد') + (r.preferred ? ' • ⭐ أولويتك' : '') + '</div>' + '<div class="ct-next">التالي في هذا المسار: ' + r.nextIn + '</div>' + '</button>';
    }).join('') + '</div></div>';
    host.innerHTML = html;
    host.querySelectorAll('.compass-track').forEach(function (b) {
      return b.addEventListener('click', function () {
        var id = b.dataset.t;
        try {
          if (window.FaseehPersonaCloud && FaseehPersonaCloud.setPreferredOrientation) {
            FaseehPersonaCloud.setPreferredOrientation(id);
            if (window.toast) toast('صار مسارُ «' + (SHORTS[id] || id) + '» أولويتَك — تتقدَّمُ أسئلتُهُ في كلِّ جلسةٍ');
            renderHome();
          }
        } catch (e) {}
      });
    });
  }
  window.FaseehCompass = {
    record: record,
    compute: compute,
    renderHome: renderHome,
    orderedByPreference: orderedByPreference,
    preferred: preferred,
    TRACK_SECTIONS: TRACK_SECTIONS
  };
  /* ٦٫٠٢ (مراجعةُ ١٧ ديسمبر): البطاقةُ كانتْ تُرسَمُ مرّةً واحدةً عندَ الإقلاعِ فلا تتحرَّكُ أرقامُها
     بعدَ أيِّ إجابةٍ وتبقى صفرًا. نُعيدُ رسمَها بعدَ كلِّ تسجيلٍ (بتجميعٍ خفيفٍ) وبعدَ كلِّ جلسة. */
  var repaintT = null;
  window.FaseehCompass.__afterRecord = function () {
    if (repaintT) clearTimeout(repaintT);
    repaintT = setTimeout(function () {
      repaintT = null;
      try {
        renderHome();
      } catch (e) {}
    }, 350);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () {
    return setTimeout(renderHome, 350);
  });else setTimeout(renderHome, 350);
})();
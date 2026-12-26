/* ============================================================
   «مراجعةٌ وتطوير» — ما استعملَه المستخدمُ يُراجَعُ ويُطوَّر (٦٫٠٠ · code 44)
   كلُّ الحسابِ على الجهازِ من سجلِّ progress المحلّيِّ + srsQueue (الأسئلةِ التي أخطأَ فيها).
   لا شبكةَ، ولا إرسالَ، ولا اسمَ ولا بريدًا.
   ============================================================ */
(function () {
  'use strict';

  var SECTION_LABEL = {
    sarf: 'الصرف',
    nahw: 'النحو',
    irab: 'الإعراب',
    balagha: 'البلاغة',
    adab: 'الأدب',
    imla: 'الإملاء',
    aswat: 'الأصوات',
    furuq: 'الفروق اللغوية',
    usul: 'أصول اللغة',
    mufradat: 'المفردات',
    amthal: 'الأمثال',
    maqamat: 'المقامات',
    dict: 'الإملاء الصوتي',
    review: 'المراجعة',
    other: 'أخرى'
  };
  function label(k) {
    return SECTION_LABEL[k] || String(k || 'أخرى');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  }
  function num(n) {
    try {
      return Number(n || 0).toLocaleString('ar-EG');
    } catch (e) {
      return String(n || 0);
    }
  }
  function pct(a, w) {
    return a ? Math.round((a - w) / a * 100) : 0;
  }
  function data() {
    var A = window.FaseehAccounts;
    var p = A && A.active ? A.active() : null;
    var pr = p && p.progress || {
      bySection: {},
      daily: {}
    };
    var srs = p && Array.isArray(p.srsQueue) ? p.srsQueue.slice() : [];
    return {
      p: p,
      pr: pr,
      srs: srs
    };
  }
  function weakestSections(pr, limit) {
    var rows = [];
    Object.keys(pr.bySection || {}).forEach(function (k) {
      var s = pr.bySection[k];
      if (!s || !s.a) return;
      rows.push({
        key: k,
        asked: s.a,
        wrong: s.w,
        acc: pct(s.a, s.w)
      });
    });
    rows.sort(function (a, b) {
      return a.acc - b.acc || b.wrong - a.wrong;
    });
    return rows.slice(0, limit || 3);
  }
  function weekBars(pr) {
    var out = [];
    for (var i = 6; i >= 0; i--) {
      var d = new Date(Date.now() - i * 864e5);
      var key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      var v = (pr.daily || {})[key] || {
        a: 0,
        w: 0
      };
      out.push({
        key: key,
        asked: v.a,
        wrong: v.w,
        acc: pct(v.a, v.w)
      });
    }
    return out;
  }
  function open() {
    var d = data();
    var weak = weakestSections(d.pr, 3);
    var bars = weekBars(d.pr);
    var totalAsked = bars.reduce(function (s, b) {
      return s + b.asked;
    }, 0);
    var totalWrong = bars.reduce(function (s, b) {
      return s + b.wrong;
    }, 0);
    var ov = document.createElement('div');
    ov.className = 'v5-overlay';
    ov.innerHTML = '<div class="v5-sheet" style="max-width:440px;max-height:86vh;overflow:auto;">' + '<button class="v5-close">✕</button>' + '<h2 style="margin:0 0 6px;">🧭 مراجعةٌ وتطوير</h2>' + '<p class="sub" style="margin:0 0 10px;">كلُّ ما هنا محسوبٌ على جهازِك من إجاباتِك أنت — ولا يُرسَلُ إلى أيِّ جهة.</p>' + '<div id="grBody"></div></div>';
    document.body.appendChild(ov);
    ov.querySelector('.v5-close').addEventListener('click', function () {
      ov.remove();
    });
    var body = ov.querySelector('#grBody');
    var html = '';

    /* ١) أكثرُ الأبوابِ خطأً */
    html += '<div class="section-title"><span>🎯 أكثرُ الأبوابِ خطأً</span></div><div class="dev-card">';
    if (!weak.length) {
      html += '<div class="sub">لم تُجبْ عن أسئلةٍ بعد — ابدأْ لعبةً واحدةً وسيظهرُ هنا ما يحتاجُ تطويرًا.</div>';
    } else {
      html += weak.map(function (r) {
        var barW = Math.max(6, Math.min(100, 100 - r.acc));
        return '<div style="margin-bottom:8px;">' + '<div style="display:flex;justify-content:space-between;font-size:12.5px;"><b>' + esc(label(r.key)) + '</b>' + '<span style="color:#5A6A60;">' + num(r.asked) + ' سؤالًا · دقّة ' + num(r.acc) + '٪</span></div>' + '<div style="height:8px;background:#EEF1EF;border-radius:6px;margin-top:4px;"><div style="height:8px;border-radius:6px;background:#C9A227;width:' + barW + '%;"></div></div></div>';
      }).join('');
    }
    html += '</div>';

    /* ٢) خطةُ اليوم */
    var plan = weak.length ? weak[0] : null;
    html += '<div class="section-title"><span>📅 خطةُ اليوم</span></div><div class="dev-card">';
    if (!plan) {
      html += '<div class="sub">الخطةُ تُبنى بعدَ أوّلِ جولةِ أسئلة.</div>';
    } else {
      html += '<div style="font-size:13px;line-height:1.9;">عشرُ مسائلَ في بابِ <b>' + esc(label(plan.key)) + '</b> — أضعفُ أبوابِك الآن (دقّة ' + num(plan.acc) + '٪).</div>' + '<button class="v5-btn green" id="grStart" style="margin-top:8px;">▶️ ابدأْ خطةَ اليوم</button>';
    }
    html += '</div>';

    /* ٣) أسئلةٌ أخطأتَ فيها */
    html += '<div class="section-title"><span>🔁 أسئلةٌ أخطأتَ فيها</span></div><div class="dev-card">';
    if (!d.srs.length) {
      html += '<div class="sub">لا أسئلةَ معلَّقةً الآن — أحسنتَ.</div>';
    } else {
      html += '<div style="font-size:13px;line-height:1.9;">لديكَ <b>' + num(d.srs.length) + '</b> من الأسئلةِ في قائمةِ الإعادة.</div>' + '<button class="v5-btn gold" id="grReview" style="margin-top:8px;">🔁 راجِعْها الآن</button>';
    }
    html += '</div>';

    /* ٤) التقدّمُ الأسبوعي */
    html += '<div class="section-title"><span>📈 تقدُّمُك في سبعةِ أيام</span></div><div class="dev-card">';
    var maxA = Math.max.apply(null, bars.map(function (b) {
      return b.asked;
    }).concat([1]));
    html += '<div style="display:flex;gap:6px;align-items:flex-end;height:86px;">' + bars.map(function (b) {
      var h = Math.round(b.asked / maxA * 70);
      var col = b.asked === 0 ? '#E7EBE8' : b.acc >= 70 ? '#2E7D32' : b.acc >= 40 ? '#C9A227' : '#B3261E';
      return '<div style="flex:1;text-align:center;">' + '<div style="height:' + Math.max(4, h) + 'px;background:' + col + ';border-radius:5px;"></div>' + '<div style="font-size:10px;color:#5A6A60;margin-top:4px;">' + b.key.slice(8) + '</div></div>';
    }).join('') + '</div>';
    html += '<div class="sub" style="margin-top:8px;">' + (totalAsked ? 'أجبتَ في هذا الأسبوعِ عن ' + num(totalAsked) + ' سؤالًا، وأخطأتَ في ' + num(totalWrong) + '.' : 'لا إجاباتَ هذا الأسبوعِ بعد.') + '</div></div>';
    body.innerHTML = html;
    var startBtn = body.querySelector('#grStart');
    if (startBtn) startBtn.addEventListener('click', function () {
      ov.remove();
      try {
        var G = window.FaseehGames;
        if (G && G.startGame) {
          var id = plan.key;
          var visible = G.visibleIds ? G.visibleIds() : [];
          if (visible.indexOf(id) < 0) id = visible[0];
          if (id) {
            G.startGame(id);
            return;
          }
        }
        if (window.toast) toast('افتحِ الألعابَ واخترْ بابَ ' + label(plan.key));
      } catch (e) {}
    });
    var revBtn = body.querySelector('#grReview');
    if (revBtn) revBtn.addEventListener('click', function () {
      ov.remove();
      try {
        if (window.FaseehReview && FaseehReview.open) FaseehReview.open();
      } catch (e) {}
    });
  }
  window.FaseehGrowth = {
    open: open,
    weakestSections: weakestSections,
    weekBars: weekBars,
    label: label
  };
})();
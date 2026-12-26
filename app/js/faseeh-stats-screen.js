/* ============================================================
   فصيح — شاشةُ الأرقامِ (نسخةُ المالكِ وحدَها) — ٦٫٠٢ (١٧ ديسمبر)
   تُفتحُ بضغطِ سبعِ ضغطاتٍ متتاليةٍ على شعارِ الترويسةِ خلال ٣ ثوانٍ.
   كلُّ رقمٍ هنا مقروءٌ من بياناتِ التطبيقِ نفسِه (العدّاداتُ المحليّةُ، وحالةُ
   الألعابِ، وبوصلةُ التوجّهاتِ، وقائمةُ المراجعةِ، والبنكُ المُنزَّل) — ولا رقمَ
   مزخرفٌ ولا مُقدَّر.
   الوضعُ الليليُّ محسوبٌ عندَ كلِّ فتح، والشبكةُ تمرُّ بطبقةِ FaseehNet لا بـfetch.
   ============================================================ */
(function () {
  'use strict';

  var C = window.FASEEH_TELEMETRY || {};
  var T = window.FaseehTelemetry;

  /* أرقامٌ عربيةٌ هندية */
  function n(v) {
    var x = Number(v);
    if (!isFinite(x)) return '—';
    try {
      return x.toLocaleString('ar-EG');
    } catch (e) {
      return String(x);
    }
  }
  function pct(a, b) {
    return b ? Math.round(a / b * 100) : 0;
  }
  /* النسبةُ داخلَ عزلٍ LTR حتى تظهرَ «٨٣٪» لا «٪٨٣» */
  function pc(v) {
    return '<span dir="ltr">' + n(v) + '٪</span>';
  }
  /* نسبةٌ مع عددٍ صفرٍ من الأسئلةِ: شرطةٌ واضحةٌ بدلَ «٠٪» التي تُقرأُ نقطةً زائدة */
  function pctCell(v, total) {
    return total ? pc(v) : '—';
  }
  var AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function todayIso() {
    /* تاريخٌ عربيٌّ مقروء: «١٧ ديسمبر ٢٠٢٦» بدلَ «2026-12-17» */
    try {
      var d = new Date();
      /* السنةُ بلا فاصلِ آلافٍ: «٢٠٢٦» لا «٢٬٠٢٦» */
      var y = String(d.getFullYear()).replace(/[0-9]/g, function (c) {
        return '٠١٢٣٤٥٦٧٨٩'[+c];
      });
      return n(d.getDate()) + ' ' + AR_MONTHS[d.getMonth()] + ' ' + y;
    } catch (e) {
      return '—';
    }
  }

  /* لوحةُ الألوانِ: فاتحةٌ نهارًا وداكنةٌ ليلًا */
  function palette() {
    var night = false;
    try {
      night = document.documentElement.classList.contains('night');
    } catch (e) {}
    return night ? {
      night: true,
      sheet: '#10160F',
      card: '#151C18',
      card2: '#121A15',
      line: '#2A342D',
      title: '#F3E7C6',
      ink: '#EDE8DA',
      muted: '#AEB8AB',
      accent: '#8FD3AE',
      track: '#1D2620',
      bad: '#F0A7A7',
      good: '#9FD8B4',
      close: '#1B231D'
    } : {
      night: false,
      sheet: '#FFFDF8',
      card: '#F6F2E6',
      card2: '#FBF8EF',
      line: '#E4DCC4',
      title: '#0F684C',
      ink: '#1F2124',
      muted: '#63736B',
      accent: '#0F684C',
      track: '#E7E1D2',
      bad: '#8B2E2E',
      good: '#1B5E36',
      close: '#EEEEEE'
    };
  }

  /* ---------- مصادرُ الأرقامِ الحقيقية ---------- */
  function localCounters() {
    /* المصدرُ الأوّلُ: العدّاداتُ المحليّةُ الحقيقيّةُ (تعملُ في النسخةِ العامّةِ أيضًا) */
    try {
      if (window.FaseehLocalStats && FaseehLocalStats.get) {
        var L = FaseehLocalStats.get();
        if (L) return L;
      }
    } catch (e) {}
    try {
      return T && T.local ? T.local() : null;
    } catch (e) {
      return null;
    }
  }
  /* أرقامُ البنكِ: من الملفِّ المولَّدِ عندَ البناء (js/faseeh-bank-counts.js) — لا ثوابتَ مكتوبة */
  function bankCounts() {
    try {
      return window.FASEEH_BANK_COUNTS || null;
    } catch (e) {
      return null;
    }
  }
  function gameState() {
    try {
      return window.FaseehGames && FaseehGames.getState ? FaseehGames.getState() : null;
    } catch (e) {
      return null;
    }
  }
  function compassRows() {
    try {
      return window.FaseehCompass && FaseehCompass.compute ? FaseehCompass.compute() : [];
    } catch (e) {
      return [];
    }
  }
  function reviewDue() {
    try {
      return window.FaseehReview && FaseehReview.reviewPool ? FaseehReview.reviewPool().length : 0;
    } catch (e) {
      return 0;
    }
  }
  function seenCount() {
    try {
      if (!window.FaseehAccounts || !FaseehAccounts.getSeen) return 0;
      var v = FaseehAccounts.getSeen('any');
      if (!v) return 0;
      if (typeof v.size === 'number') return v.size; /* Set */
      if (Array.isArray(v)) return v.length; /* مصفوفة */
      return Object.keys(v).length; /* كائن */
    } catch (e) {
      return 0;
    }
  }
  /* ١٠٩: تاريخُ البصمةِ كان يُعرَضُ بأرقامٍ لاتينيةٍ داخلَ سطرٍ عربيٍّ فيُجمّدُ التخطيطَ في المحرّك
     (قياس: إزالةُ النصّ تُعيد الفتح، و«٢٠٢٦-١٢-٢٢» بالأرقامِ العربيةِ يفتحُ سليمةً). نُعرِّضُه عربيًّا دائمًا. */
  function arDate(v) {
    var t = String(v == null ? '' : v).trim();
    if (!t) return '';
    return t.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }).replace(/-/g, '/');
  }
  function bankInfo() {
    var out = {
      level: '',
      rows: 0,
      sections: 0,
      bankTotal: 0,
      unsourced: 0,
      stamp: ''
    };
    var G = bankCounts();
    if (G) {
      out.bankTotal = G.total || 0;
      out.unsourced = G.unsourced || 0;
      out.stamp = G.stamp || '';
    }
    try {
      var BR = window.FaseehBankRemote;
      if (BR) {
        var cur = BR.currentLevel ? BR.currentLevel() : '';
        var lvl = cur && BR.LEVELS ? BR.LEVELS.filter(function (l) {
          return l.id === cur;
        })[0] : null;
        out.level = lvl ? lvl.label : cur || '';
      }
      var S = window.FaseehSections;
      if (S && S.totalCount) out.rows = S.totalCount();
      if (S && S.cards) out.sections = S.cards().length;
    } catch (e) {}
    return out;
  }
  function rankTitle() {
    try {
      return window.FaseehGames && FaseehGames.rankTitle ? FaseehGames.rankTitle() : '';
    } catch (e) {
      return '';
    }
  }
  var SCI_AR = {
    usul: 'الأصول',
    nahw: 'النحو',
    sarf: 'الصرف',
    balagha: 'البلاغة'
  };
  function card(P, label, val, sub) {
    return '<div style="background:' + P.card + ';border:1px solid ' + P.line + ';border-radius:14px;padding:10px 12px;">' + '<div style="font-size:11.5px;color:' + P.muted + ';">' + label + '</div>' + '<div style="font-size:20px;font-weight:900;color:' + P.title + ';margin-top:2px;">' + val + '</div>' + (sub ? '<div style="font-size:10.5px;color:' + P.muted + ';margin-top:1px;">' + sub + '</div>' : '') + '</div>';
  }
  /* num: النسبةُ رقمًا (لعرضِ الشريط)، disp: نصُّ العرض */
  function bar(P, label, num, disp, color) {
    var p = Number(num);
    if (!isFinite(p)) p = 0;
    p = Math.max(0, Math.min(100, p));
    var w = p > 0 ? Math.max(2, p) : 0;
    return '<div style="margin-top:7px;">' + '<div style="display:flex;justify-content:space-between;font-size:12px;color:' + P.ink + ';"><span>' + label + '</span><b style="color:' + P.title + ';">' + disp + '</b></div>' + '<div style="height:7px;border-radius:99px;background:' + P.track + ';margin-top:3px;overflow:hidden;"><i style="display:block;height:100%;width:' + w + '%;background:' + (color || P.accent) + ';"></i></div>' + '</div>';
  }
  function sheet() {
    var old = document.getElementById('faseehStatsSheet');
    if (old) old.remove();
    var P = palette();
    var s = localCounters() || {
      day: '',
      opens: 0,
      sessions: 0,
      q: 0,
      ok: 0,
      bySec: {},
      errors: 0
    };
    var acc = pct(s.ok, s.q);
    var secs = Object.keys(s.bySec || {}).map(function (k) {
      return {
        k: k,
        q: s.bySec[k].q,
        ok: s.bySec[k].ok,
        pct: pct(s.bySec[k].ok, s.bySec[k].q)
      };
    }).sort(function (a, b) {
      return b.q - a.q;
    });
    var g = gameState() || {};
    var mastery = g.mastery || {};
    var tracks = compassRows();
    var due = reviewDue();
    var seen = seenCount();
    var bank = bankInfo();
    var bankAll = bank.bankTotal || bank.rows || 0; /* رقمُ البنكِ الكاملِ من الملفِّ المولَّدِ عندَ البناء */
    var remaining = bankAll > 0 && seen > 0 ? Math.max(0, bankAll - seen) : bankAll;

    /* ---------- ما يفيدُ فعلًا: توصياتٌ مشتقّةٌ من الأرقامِ نفسِها ---------- */
    var tips = [];
    var weakSec = null;
    secs.forEach(function (x) {
      if (x.q >= 3 && (!weakSec || x.pct < weakSec.pct)) weakSec = x;
    });
    if (!s.q) tips.push('لم تُجبْ اليومَ بعد — جلسةٌ قصيرةٌ من عشرِ مسائلَ تُحرّكُ البوصلةَ فعلًا.');
    if (weakSec && weakSec.pct < 70) tips.push('أضعفُ أقسامِ اليومِ «' + (window.FaseehSections ? FaseehSections.titleOf(weakSec.k) : weakSec.k) + '» بنسبةِ ' + n(weakSec.pct) + ' بالمئة — ابدأ به.');
    if (due > 0) tips.push('لديك ' + n(due) + ' من الأسئلةِ المستحقَّةِ في «تذكَّر يا فصيح» — مراجعتُها تثبّتُ ما تعلّمتَه.');
    var weakSci = null;
    Object.keys(mastery).forEach(function (k) {
      var m = mastery[k] || {};
      if (m.total >= 5) {
        var p = pct(m.ok, m.total);
        if (!weakSci || p < weakSci.pct) weakSci = {
          k: k,
          pct: p,
          total: m.total
        };
      }
    });
    if (weakSci && weakSci.pct < 60) tips.push('إتقانُك في «' + (SCI_AR[weakSci.k] || weakSci.k) + '» ' + n(weakSci.pct) + ' بالمئة من ' + n(weakSci.total) + ' مسألة — مسارٌ يحتاجُ تمرينًا.');
    if (remaining > 0) tips.push(bank.rows ? 'بقيَ ' + n(remaining) + ' مسألةً لم ترها من البنكِ كلِّه (' + n(bankAll) + ' صفًّا)؛ ومرحلتُك وحدَها ' + n(bank.rows) + ' صفًّا في ' + n(bank.sections) + ' قسمًا.' : 'بقيَ ' + n(remaining) + ' مسألةً في البنكِ كلِّه؛ ولم تُنزَّلْ مرحلتُك بعد.');
    if (!tips.length) tips.push('أرقامُك مستقرّةٌ اليوم — حافظْ على السلسلةِ وأكملْ مسارًا جديدًا.');
    var el = document.createElement('div');
    el.id = 'faseehStatsSheet';
    el.setAttribute('dir', 'rtl');
    el.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:99999;background:rgba(8,26,19,.72);display:flex;align-items:flex-end;';
    var html = '' + '<div style="background:' + P.sheet + ';color:' + P.ink + ';width:100%;border-radius:20px 20px 0 0;padding:16px 15px 26px;max-height:90%;overflow:auto;font-family:Cairo,system-ui,sans-serif;border-top:1px solid ' + P.line + ';">' + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' + '<b style="font-size:16px;color:' + P.title + ';">📊 أرقامي</b>' + '<button id="faseehStatsClose" style="border:1px solid ' + P.line + ';background:' + P.close + ';color:' + P.ink + ';border-radius:10px;padding:6px 10px;font-size:15px;line-height:1;font-family:inherit;" aria-label="إغلاق">✕</button>' + '</div>' + '<div style="font-size:11px;color:' + P.muted + ';margin-bottom:10px;">اليوم: ' + todayIso() + (T && T.deviceId ? ' · معرّف الجهاز: ' + String(T.deviceId).slice(0, 8) + '…' : '') + '</div>'

    /* اليوم */ + '<div style="font-weight:900;color:' + P.title + ';margin:2px 0 6px;font-size:13px;">اليوم</div>' + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;">' + card(P, 'فتحات التطبيق', n(s.opens)) + card(P, 'الجلسات', n(s.sessions)) + card(P, 'الأسئلة', n(s.q)) + card(P, 'نسبة الصواب', pctCell(acc, s.q)) + card(P, 'الأخطاء', n(s.errors)) + card(P, 'أكثر قسم', secs.length ? window.FaseehSections ? FaseehSections.titleOf(secs[0].k) : secs[0].k : '—') + '</div>'

    /* التقدّم الكلي */ + '<div style="font-weight:900;color:' + P.title + ';margin:14px 0 6px;font-size:13px;">التقدّم الكلي</div>' + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;">' + card(P, 'نقاط', n(g.xp || 0), rankTitle()) + card(P, 'الرصيد', n(g.dirhams || 0) + ' نقطة', 'مكافآتُك من الألعاب') + card(P, 'جولات الألعاب', n(g.gamesPlayed || 0)) + card(P, 'أفضل رقم في البرق', n(g.blitzBest || 0)) + '</div>'

    /* إتقان العلوم */ + '<div style="font-weight:900;color:' + P.title + ';margin:14px 0 4px;font-size:13px;">إتقان العلوم</div>' + '<div style="background:' + P.card2 + ';border:1px solid ' + P.line + ';border-radius:14px;padding:10px 12px;">' + Object.keys(SCI_AR).map(function (k) {
      var m = mastery[k] || {
        ok: 0,
        total: 0
      };
      var mp = pct(m.ok, m.total);
      var lbl = m.total ? SCI_AR[k] + ' — ' + n(m.ok) + ' من ' + n(m.total) : SCI_AR[k] + ' — لا أسئلةَ بعد';
      return bar(P, lbl, mp, pctCell(mp, m.total));
    }).join('') + '</div>'

    /* البوصلة */ + (tracks.length ? '<div style="font-weight:900;color:' + P.title + ';margin:14px 0 4px;font-size:13px;">بوصلة التوجّهات</div>' + '<div style="background:' + P.card2 + ';border:1px solid ' + P.line + ';border-radius:14px;padding:10px 12px;">' + tracks.map(function (t) {
      return bar(P, t.short || t.id, t.pct, t.pct ? pc(t.pct) : '—');
    }).join('') + '</div>' : '')

    /* المراجعة والبنك */ + '<div style="font-weight:900;color:' + P.title + ';margin:14px 0 6px;font-size:13px;">المراجعة والبنك</div>' + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;">' + card(P, 'مستحقّ للمراجعة', n(due)) + card(P, 'مسائل رأيتها', n(seen)) + card(P, 'مسائل لم ترها', n(remaining), bankAll ? 'من ' + n(bankAll) + ' في البنك' + (bank.unsourced ? ' — منها ' + n(bank.unsourced) + ' بلا إسناد' : '') : '') + card(P, 'أسئلةُ مستواك', bank.level || 'لم تُنزَّل بعد', bank.rows ? n(bank.sections) + ' قسمًا في مستواك' : 'نزِّلْ مستواك من شاشةِ الألعاب') + card(P, 'صفوفُ البنكِ كلِّه', n(bankAll), bank.stamp ? 'تحديثُ ' + arDate(bank.stamp) : '') /* ١٠٨: لا يُعرض رقمُ «غير مُسنَد» كأنّه محقَّق */ + '</div>'

    /* ما يفيدك */ + '<div style="font-weight:900;color:' + P.title + ';margin:14px 0 6px;font-size:13px;">ما يفيدك الآن</div>' + '<div style="background:' + P.card + ';border:1px solid ' + P.line + ';border-radius:14px;padding:10px 12px;font-size:12.5px;line-height:1.9;color:' + P.ink + ';">' + tips.map(function (t) {
      return '• ' + t;
    }).join('<br>') + '</div>'

    /* حسب القسم اليوم */ + '<div style="font-weight:900;color:' + P.title + ';margin:14px 0 6px;font-size:13px;">حسب القسم — اليوم</div>' + (secs.length ? '<table style="width:100%;font-size:12.5px;border-collapse:collapse;color:' + P.ink + ';">' + '<tr style="color:' + P.muted + ';"><th align="right">القسم</th><th>أسئلة</th><th>صواب</th><th>٪</th></tr>' + secs.slice(0, 8).map(function (x) {
      return '<tr style="border-top:1px solid ' + P.line + ';">' + '<td align="right" style="padding:4px 0;">' + (window.FaseehSections ? FaseehSections.titleOf(x.k) : x.k) + '</td>' + '<td align="center">' + n(x.q) + '</td><td align="center">' + n(x.ok) + '</td>' + '<td align="center" style="color:' + (x.pct < 60 ? P.bad : P.good) + ';font-weight:800;">' + pc(x.pct) + '</td></tr>';
    }).join('') + '</table>' : '<div style="font-size:12.5px;color:' + P.muted + ';">لم تُجبْ سؤالًا اليومَ بعد.</div>')

    /* سطرُ المجاميعِ الكليةِ لا يظهرُ إلّا حينَ تكونُ العدّاداتُ البعيدةُ متاحةً فعلًا (وإلّا فهو ضجيجٌ للمستخدم) */ + (C.counterRead ? '<div id="faseehStatsRemote" style="margin-top:14px;font-size:12px;color:' + P.muted + ';">أقرأ المجاميع الكلية…</div>' : '') + '</div>';
    el.innerHTML = html;
    document.body.appendChild(el);
    if (window.FaseehAccount603) {
      var links = document.createElement('div');
      links.className = 'stats603-actions';
      var messages = document.createElement('button');
      messages.className = 'v5-btn ghost';
      messages.textContent = 'رسائل صاحب التطبيق';
      messages.onclick = function () {
        FaseehStats.messagesSheet();
      };
      var contact = document.createElement('button');
      contact.className = 'v5-btn ghost';
      contact.textContent = 'تواصل مع صاحب التطبيق';
      contact.onclick = function () {
        FaseehAccount603.contactSheet();
      };
      links.append(messages, contact);
      /* 6.03: «بلاغاتي» — قائمةٌ من المخزنِ المحلّيِّ، وكلُّ بلاغٍ يُقرأُ بمعرّفِه */
      if (window.FaseehMyReports) {
        var mine = document.createElement('button');
        mine.className = 'v5-btn ghost';
        mine.textContent = 'بلاغاتي';
        mine.onclick = function () {
          FaseehMyReports.open();
        };
        links.appendChild(mine);
      }
      el.firstElementChild.appendChild(links);
    }
    el.querySelector('#faseehStatsClose').addEventListener('click', function () {
      el.remove();
    });
    el.addEventListener('click', function (e) {
      if (e.target === el) el.remove();
    });

    /* المجاميعُ الكليةُ عبرَ طبقةِ الشبكةِ (لا fetchَ من داخلِ WebView) */
    /* ١٠٩: قراءةُ العدّاداتِ البعيدةِ عبرَ الجسرِ فقط — في المتصفّحِ كان FaseehNet يُكرِّرُ بلا نهايةٍ فيُجمَّدُ الخيط */
    if (C.counterRead && C.host && window.AndroidBridge) {
      var paths = [['app/open', 'فتحات كل الأيام'], ['app/session/end', 'جلسات كل الأيام']];
      var out = [];
      var left = paths.length;
      var net = window.FaseehNet;
      paths.forEach(function (pr) {
        var url = C.host + '/counter/' + pr[0] + '.json';
        var done = function done(txt) {
          out.push(pr[1] + ': ' + txt);
          if (--left === 0) {
            var box = document.getElementById('faseehStatsRemote');
            if (box) box.textContent = out.join(' · ');
          }
        };
        if (!net || !net.request) {
          done('تعذّرت القراءة');
          return;
        }
        net.request('GET', url, {}, null).then(function (r) {
          var j = {};
          try {
            j = JSON.parse(r.text || '{}');
          } catch (e) {}
          done(r.ok ? n(j.count || 0) : 'تعذّرت القراءة');
        }).catch(function () {
          done('تعذّرت القراءة');
        });
      });
    }
  }

  /* إيماءةٌ خفيّة: سبعُ ضغطاتٍ على الشعارِ خلال ٣ ثوانٍ */
  var taps = 0,
    first = 0;
  function bind() {
    var logo = document.querySelector('.app-header .logo');
    if (!logo) {
      setTimeout(bind, 800);
      return;
    }
    logo.addEventListener('click', function () {
      var now = Date.now();
      if (now - first > 3000) {
        first = now;
        taps = 0;
      }
      taps++;
      if (taps >= 7) {
        taps = 0;
        sheet();
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);else bind();
  window.FaseehStatsScreen = {
    open: sheet
  };
})();
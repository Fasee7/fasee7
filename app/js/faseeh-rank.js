/* فصيح — شاشةُ المقامِ العلميّ (٦٫٥): السلّمُ كلُّه، وموضعُ المستخدمِ فيه، وشرطُ الترقّي. */
(function () {
  'use strict';

  function ar(v) {
    return String(v == null ? '' : v).replace(/[0-9]/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[+d];
    });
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
  function open() {
    var G = window.FaseehGames;
    if (!G || !G.getRankInfo) {
      if (window.toast) toast('تُفتحُ بعدَ لحظة');
      return;
    }
    var info = G.getRankInfo();
    var ladder = G.rankLadder && G.rankLadder() || [];
    var correct = G.getState && G.getState().correct || 0;
    var idx = -1;
    for (var i = 0; i < ladder.length; i++) {
      if (ladder[i].title === info.current.title) {
        idx = i;
        break;
      }
    }
    if (idx < 0) idx = 0;
    var total = ladder.length || 1;
    var prev = idx > 0 ? ladder[idx - 1] : null;
    var next = ladder[idx + 1] || null;
    var need = next ? Math.max(0, next.min - correct) : 0;
    var old = document.getElementById('rankSheet');
    if (old) old.remove();

    /* السلّمُ كلُّه: كلُّ مقامٍ وشرطُه، والمقامُ الحاليُّ معلَّمٌ «أنت هنا» */
    var steps = ladder.map(function (r, i) {
      var isCur = i === idx;
      var isDone = i < idx;
      var badge = isCur ? '<span style="font-size:10.5px;font-weight:900;color:#fff;background:#1B5E36;border-radius:999px;padding:2px 8px;white-space:nowrap;">أنت هنا</span>' : isDone ? '<span style="font-size:15px;color:#1B5E36;">✓</span>' : '';
      var rowBg = isCur ? 'var(--gold-bg,#FBF6E4)' : 'var(--paper2,#fff)';
      var rowBorder = isCur ? 'var(--gold,#C9A227)' : 'var(--line,#E4E7E5)';
      var opacity = !isCur && !isDone ? '.62' : '1';
      return '<div style="display:flex;align-items:center;gap:10px;background:' + rowBg + ';border:1.5px solid ' + rowBorder + ';border-radius:12px;padding:9px 11px;margin-bottom:6px;opacity:' + opacity + ';">' + '<span style="font-size:20px;line-height:1;">' + esc(r.icon || '🏅') + '</span>' + '<span style="flex:1;min-width:0;">' + '<b style="font-size:13px;display:block;">' + esc(r.title) + '</b>' + '<small style="font-size:11px;color:var(--muted,#5A6A60);">' + (i === 0 ? 'بدايةُ السلّم' : 'يُفتحُ عند \u2066' + ar(r.min) + '\u2069 إجابةً صحيحة') + '</small>' + '</span>' + badge + '</div>';
    }).join('');

    var ov = document.createElement('div');
    ov.className = 'v5-overlay';
    ov.id = 'rankSheet';
    ov.innerHTML = '<div class="v5-sheet" style="max-width:430px;">' + '<button class="v5-close">✕</button>' + '<h2 style="margin:0 0 10px;">🏅 مقامُك العلميّ</h2>' + '<div style="text-align:center;padding:14px 10px;border-radius:16px;background:var(--gold-bg,#FBF6E4);border:1px solid var(--gold,#C9A227);">' + '<div style="font-size:34px;line-height:1;">' + esc(info.current.icon || '🏅') + '</div>' + '<div style="font-weight:900;font-size:17px;margin-top:6px;">' + esc(info.current.title) + '</div>' + '<div style="font-size:12.5px;color:var(--muted,#5A6A60);margin-top:4px;">المقامُ \u2066' + ar(idx + 1) + '\u2069 من \u2066' + ar(total) + '\u2069 في سلّمِ المقامات</div>' + '<div style="height:8px;background:#EDE6D2;border-radius:6px;overflow:hidden;margin:10px 4px 4px;"><div style="height:100%;width:' + Math.max(0, Math.round(info.pct)) + '%;background:#1B5E36;"></div></div>' + '<div style="font-size:11.5px;color:var(--muted,#5A6A60);">إجاباتُك الصحيحةُ: ' + ar(correct) + (next ? '<br><span dir="ltr" style="display:inline-block;font-weight:900;">' + ar(Math.round(info.pct)) + '٪</span> من طريقِ المقامِ التالي' : '') + '</div>' + '</div>' + '<div style="margin-top:12px;display:grid;gap:8px;">' + '<div class="dev-card" style="margin:0;"><b style="font-size:13px;">🎯 شرطُ الترقّي</b>' + '<div style="font-size:12.5px;color:var(--muted,#5A6A60);margin-top:3px;">' + (next ? 'ينقصُك \u2066' + ar(need) + '\u2069 إجابةً صحيحة للترقّي إلى «' + esc(next.title) + '». يُحسَبُ المقامُ بعددِ إجاباتِك الصحيحةِ التراكميِّ، ولا يُصفَّرُ أبدًا.' : 'بلغتَ «أحسنَ القول»؛ واصلْ.') + '</div></div>' + '</div>' + '<div class="section-title" style="margin-top:14px;"><span>سلّمُ المقاماتِ (' + ar(total) + ')</span></div>' + '<div id="rankLadder" style="max-height:46vh;overflow-y:auto;padding-left:2px;">' + steps + '</div>' + '<button class="v5-btn gold" id="rankCloseBtn" style="width:100%;margin-top:12px;">حسنًا</button>' + '</div>';
    document.body.appendChild(ov);
    function close() {
      ov.remove();
    }
    ov.querySelector('.v5-close').addEventListener('click', close);
    ov.querySelector('#rankCloseBtn').addEventListener('click', close);
    ov.addEventListener('click', function (e) {
      if (e.target === ov) close();
    });
    /* يُمرَّرُ السلّمُ إلى موضعِ المستخدمِ فورًا */
    try {
      var box = ov.querySelector('#rankLadder');
      var mine = box && box.children[idx];
      if (mine && mine.scrollIntoView) mine.scrollIntoView({
        block: 'center'
      });
    } catch (e) {}
  }
  window.FaseehRank = {
    open: open
  };
})();

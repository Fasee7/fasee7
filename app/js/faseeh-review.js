/* ============================================================
   «تذكَّر يا فصيح» — مراجعةُ الأسئلةِ التي عُرضتْ على اللاعبِ من قبل
   أولويَّةُ العرض: ما أخطأَ فيه (srsQueue) أولًا، ثم الأقدَمُ عرضًا.
   تُغذّي من seenAt/getSeen العامَّين — والمراجعةُ تُجدِّدُ الزمنَ فتؤجَّلُ للدورةِ التالية.
   ============================================================ */
(function () {
  'use strict';

  var N = 10; // أسئلةُ الجولةِ الواحدة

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
  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  var bankById = null;
  function rowsById() {
    if (bankById) return bankById;
    if (!window.FaseehImportedBank) return {}; // البنكُ لم يصلْ بعدُ (5.16): لا نُخزِّن خريطةً فارغةً إلى الأبد
    bankById = {};
    var B = window.FaseehImportedBank || {};
    Object.keys(B).forEach(function (k) {
      var arr = B[k];
      if (Array.isArray(arr)) arr.forEach(function (q) {
        if (q && q.id) bankById[q.id] = q;
      });
    });
    return bankById;
  }

  // بركةُ المراجعة: أسئلةُ الاختيارِ من متعددٍ التي عُرضتْ من قبلُ — الأخطاءُ أوّلًا ثم الأقدمُ
  /* 6.03 (قاعدةُ المالك): الإعادةُ من الأسئلةِ التي أخطأَ فيها وحدَها —
     ولا يدخلها سؤالٌ أُجيبَ عنه صحيحًا ولو عُرض. المصدرُ طابورُ SRS (يُضافُ فيه الخطأُ ويُحذَفُ منه الصواب). */
  function reviewPool() {
    var Acc = window.FaseehAccounts;
    if (!Acc) return [];
    var srs = Acc.active() && Acc.active().srsQueue || [];
    var boxOf = {};
    srs.forEach(function (x) {
      boxOf[x.qid] = Math.min(boxOf[x.qid] == null ? 9 : boxOf[x.qid], x.box == null ? 0 : x.box);
    });
    var B = rowsById();
    var pool = [];
    var uniq = new Set();
    srs.forEach(function (x) {
      var id = x && x.qid;
      if (!id || uniq.has(id)) return;
      uniq.add(id);
      var q = B[id];
      if (!q || q.kind !== 'mcq' || !Array.isArray(q.options) || q.options.length < 2) return;
      pool.push(q);
    });
    pool.sort(function (a, b) {
      var ba = boxOf[a.id] == null ? 9 : boxOf[a.id],
        bb = boxOf[b.id] == null ? 9 : boxOf[b.id];
      return ba - bb; // الأصندوقُ الأدنى (الأكثرُ خطأً) أوّلًا
    });
    return pool;
  }
  function updateBadge() {
    var Acc = window.FaseehAccounts;
    var b = document.getElementById('trkSeenCount');
    if (!b || !Acc) return;
    var n = (Acc.getSeen('any') || []).length;
    b.textContent = n > 999 ? '٩٩٩+' : String(n);
    b.style.display = n > 0 ? 'flex' : 'none';
  }
  var ov = null,
    session = null;
  function close() {
    if (ov) {
      ov.remove();
      ov = null;
    }
    session = null;
  }
  function open() {
    if (ov) close();
    updateBadge();
    ov = el("<div class=\"trk-ov\"><div class=\"trk-panel\"></div></div>");
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      if (e.target === ov) close();
    });
    var pool = reviewPool();
    if (pool.length === 0) {
      ov.querySelector('.trk-panel').innerHTML = "\n        <div class=\"trk-head\"><h2>\uD83E\uDDE0 \u062A\u0630\u0643\u064E\u0651\u0631 \u064A\u0627 \u0641\u0635\u064A\u062D</h2><button class=\"trk-x\">\u2715</button></div>\n        <div class=\"trk-end\"><div class=\"big\">\uD83C\uDF31</div><h3>\u0644\u0627 \u0623\u0633\u0626\u0644\u0629\u064E \u0645\u0639\u0631\u0648\u0636\u0629\u064B \u0628\u0639\u062F</h3>\n        <p>\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629\u064F \u062A\u0623\u062E\u0630\u064F \u0623\u0633\u0626\u0644\u062A\u064E\u0643\u064E \u0627\u0644\u062A\u064A \u062D\u064F\u0644\u064E\u0651\u062A\u0652 \u0641\u064A \u0627\u0644\u0623\u0644\u0639\u0627\u0628.<br>\u0627\u0644\u0639\u0628\u0652 \u062C\u0648\u0644\u0629\u064B \u0641\u064A \u0623\u064A\u0650\u0651 \u0644\u0639\u0628\u0629\u064D \u062B\u0645 \u0639\u064F\u062F\u0652 \u0625\u0644\u0649 \u0647\u0646\u0627 \u0641\u062A\u064F\u0631\u0627\u062C\u0650\u0639\u064E \u0645\u0639\u0644\u0648\u0645\u0627\u062A\u0650\u0643\u064E \u0643\u0644\u064E\u0651 \u0641\u062A\u0631\u0629.</p>\n        <button class=\"trk-btn\">\u062D\u0633\u0646\u064B\u0627</button></div>";
      ov.querySelector('.trk-x').addEventListener('click', close);
      ov.querySelector('.trk-btn').addEventListener('click', close);
      return;
    }
    start(Math.min(N, pool.length));
  }
  function start(n) {
    var pool = reviewPool().slice(0, Math.max(n, 1));
    session = {
      qs: pool.map(function (q) {
        return localizeAnswer(q);
      }),
      i: 0,
      score: 0,
      total: pool.length
    };
    draw();
  }

  // ترجمةُ صيغِ الصوابِ المُخبوزةِ (صَوَابٌ: …) إلى نصٍّ خالصٍ للعرضِ في الخياراتِ
  function localizeAnswer(q) {
    var copy = Object.assign({}, q, {
      options: (q.options || []).slice()
    });
    return copy;
  }
  function shuffleOpts(q) {
    var opts = (q.options || []).slice();
    for (var i = opts.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = opts[i];
      opts[i] = opts[j];
      opts[j] = t;
    }
    var ans = opts.indexOf(q.ct);
    if (ans < 0) ans = typeof q.answer === 'number' && q.answer >= 0 && q.answer < opts.length ? q.answer : 0;
    return {
      opts: opts,
      ans: ans
    };
  }
  function draw() {
    var panel = ov.querySelector('.trk-panel');
    var s = session;
    if (s.i >= s.total) {
      finish();
      return;
    }
    var q = s.qs[s.i];
    var _shuffleOpts = shuffleOpts(q),
      opts = _shuffleOpts.opts,
      ans = _shuffleOpts.ans;
    var pct = Math.round(s.i / s.total * 100);
    panel.innerHTML = "\n      <div class=\"trk-head\"><h2>\uD83E\uDDE0 \u062A\u0630\u0643\u064E\u0651\u0631 \u064A\u0627 \u0641\u0635\u064A\u062D</h2><button class=\"trk-x\">\u2715</button></div>\n      <div class=\"trk-prog\"><i style=\"width:".concat(pct, "%\"></i></div>\n      <div style=\"font-size:11.5px;color:#6b7f76;font-weight:800;margin-bottom:7px;\">\u0645\u0631\u0627\u062C\u0639\u0629\u064C ").concat(s.i + 1, " \u0645\u0646 ").concat(s.total, " \u2014 \u0633\u064F\u0626\u0644\u062A\u064E \u0639\u0646 \u0647\u0630\u0627 \u0645\u0646 \u0642\u0628\u0644</div>\n      <div class=\"trk-q\">").concat(esc(q.prompt), "</div>\n      <div class=\"trk-opts\"></div>");
    ov.querySelector('.trk-x').addEventListener('click', close);
    var wrap = panel.querySelector('.trk-opts');
    opts.forEach(function (o, i) {
      var b = el("<button class=\"trk-opt\">".concat(esc(o), "</button>"));
      b.addEventListener('click', function () {
        if (wrap.querySelector('.ok')) return;
        var ok = i === ans;
        if (ok) {
          b.classList.add('ok');
          s.score++;
        } else {
          b.classList.add('bad');
          wrap.children[ans].classList.add('ok');
        }
        Array.prototype.forEach.call(wrap.children, function (x) {
          x.disabled = true;
        });
        /* ١١٦: المراجعةُ تعرفُ الصحيحَ من الخطأ — فكلُّ إجابةٍ صحيحةٍ تُزادُ في عدّادِ المقامِ واحدًا */
        if (ok) {
          try { if (window.FaseehGamesState && window.FaseehGamesState.bumpCorrect) window.FaseehGamesState.bumpCorrect(1); } catch (e) {}
        }
        var Acc = window.FaseehAccounts;
        if (Acc) {
          Acc.touchSeen(q.id);
          if (ok) {
            if (Acc.resolveWrong) Acc.resolveWrong(q.id);else if (Acc.recordResult) Acc.recordResult('review', q.id, true);
          } else if (Acc.recordResult) Acc.recordResult('review', q.id, false);
        }
        var fb = el("<div><div class=\"trk-fb ".concat(ok ? 'good' : 'err', "\">").concat(ok ? '✅ أحسنت! إجابةٌ صحيحة.' : '❌ الصواب: <b>' + esc(opts[ans]) + '</b>').concat(q.explain ? '<br>' + esc(q.explain) : '', "</div>\n          <button class=\"trk-btn\" style=\"margin-top:10px;\">").concat(s.i + 1 < s.total ? 'التالي ←' : 'عرضُ النتيجةِ 🏁', "</button></div>"));
        panel.appendChild(fb);
        fb.querySelector('.trk-btn').addEventListener('click', function () {
          s.i++;
          draw();
        });
      });
      wrap.appendChild(b);
    });
  }
  function finish() {
    var s = session;
    var pct = s.total ? Math.round(s.score / s.total * 100) : 0;
    var msg = pct === 100 ? 'ما شاءَ الله! تثبيتٌ كاملٌ للمعلوماتِ 🌟' : pct >= 70 ? 'معلوماتُكَ راسخةٌ والمراجعةُ تُحوِّلُ الخطأَ إلى ثباتٍ 💪' : 'كلُّ مراجعةٍ تُقرِّبُكَ من التمكُّنِ — واصِلْ 🌱';
    ov.querySelector('.trk-panel').innerHTML = "\n      <div class=\"trk-head\"><h2>\uD83E\uDDE0 \u062A\u0630\u0643\u064E\u0651\u0631 \u064A\u0627 \u0641\u0635\u064A\u062D</h2><button class=\"trk-x\">\u2715</button></div>\n      <div class=\"trk-end\"><div class=\"big\">".concat(pct === 100 ? '🏆' : pct >= 70 ? '🎖️' : '📚', "</div>\n      <h3>").concat(s.score, " \u0645\u0646 ").concat(s.total, " \u0635\u062D\u064A\u062D\u0629</h3><p>").concat(msg, "</p>\n      <button class=\"trk-btn\" id=\"trkAgain\">\u062C\u0648\u0644\u0629\u064F \u0645\u0631\u0627\u062C\u0639\u0629\u064D \u062C\u062F\u064A\u062F\u0629 \uD83D\uDD04</button>\n      <button class=\"trk-btn ghost\" id=\"trkDone\">\u062A\u0645\u0651 \u2705</button></div>");
    ov.querySelector('.trk-x').addEventListener('click', close);
    ov.querySelector('#trkAgain').addEventListener('click', function () {
      return start(Math.min(N, reviewPool().length || session.total));
    });
    ov.querySelector('#trkDone').addEventListener('click', close);
    updateBadge();
  }
  window.FaseehReview = {
    open: open,
    close: close,
    reviewPool: reviewPool,
    updateBadge: updateBadge
  };
  if (window.FaseehAccounts && window.FaseehAccounts.onChange) window.FaseehAccounts.onChange(function () {
    return updateBadge();
  });
  if (document.readyState !== 'loading') updateBadge();else document.addEventListener('DOMContentLoaded', updateBadge);
  // الشارةُ تتبعُ ما عُرضَ حيًّا (الأسئلةُ المُحلولةُ تزيدُ العدّادَ من غيرِ إعادةِ تحميل)
  // الشارةُ تُحدَّثُ عندَ الحدثِ الذي يغيّرُها فقط (resolveTurn بعد markSeen) — بلا مؤقّتٍ دائمٍ (تدقيقُ #19)
})();
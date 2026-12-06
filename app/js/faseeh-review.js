/* ============================================================
   «تذكَّر يا فصيح» — مراجعةُ الأسئلةِ التي عُرضتْ على اللاعبِ من قبل
   أولويَّةُ العرض: ما أخطأَ فيه (srsQueue) أولًا، ثم الأقدَمُ عرضًا.
   تُغذّي من seenAt/getSeen العامَّين — والمراجعةُ تُجدِّدُ الزمنَ فتؤجَّلُ للدورةِ التالية.
   ============================================================ */
(function () {
  'use strict';
  const N = 10; // أسئلةُ الجولةِ الواحدة

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }

  let bankById = null;
  function rowsById() {
    if (bankById) return bankById;
    if (!window.FaseehImportedBank) return {};   // البنكُ لم يصلْ بعدُ (5.16): لا نُخزِّن خريطةً فارغةً إلى الأبد
    bankById = {};
    const B = window.FaseehImportedBank || {};
    Object.keys(B).forEach(k => {
      const arr = B[k];
      if (Array.isArray(arr)) arr.forEach(q => { if (q && q.id) bankById[q.id] = q; });
    });
    return bankById;
  }

  // بركةُ المراجعة: أسئلةُ الاختيارِ من متعددٍ التي عُرضتْ من قبلُ — الأخطاءُ أوّلًا ثم الأقدمُ
  function reviewPool() {
    const Acc = window.FaseehAccounts;
    if (!Acc) return [];
    const seenAt = Acc.getSeenAt() || {};
    const seen = Acc.getSeen('any');
    const srs = (Acc.active() && Acc.active().srsQueue) || [];
    const boxOf = {};
    srs.forEach(x => { boxOf[x.qid] = Math.min(boxOf[x.qid] == null ? 9 : boxOf[x.qid], x.box == null ? 0 : x.box); });
    const B = rowsById();
    const pool = [];
    const uniq = new Set();
    seen.concat(Object.keys(seenAt)).forEach(id => {
      if (uniq.has(id)) return; uniq.add(id);
      const q = B[id];
      if (!q || q.kind !== 'mcq' || !Array.isArray(q.options) || q.options.length < 2) return;
      pool.push(q);
    });
    pool.sort((a, b) => {
      const ba = boxOf[a.id] == null ? 9 : boxOf[a.id], bb = boxOf[b.id] == null ? 9 : boxOf[b.id];
      if (ba !== bb) return ba - bb;                       // الأخطاءُ أولًا (الأصندوقَ الأدنى)
      return (seenAt[a.id] || 0) - (seenAt[b.id] || 0);    // ثم الأقدمُ عرضًا
    });
    return pool;
  }

  function updateBadge() {
    const Acc = window.FaseehAccounts;
    const b = document.getElementById('trkSeenCount');
    if (!b || !Acc) return;
    const n = (Acc.getSeen('any') || []).length;
    b.textContent = n > 999 ? '٩٩٩+' : String(n);
    b.style.display = n > 0 ? 'flex' : 'none';
  }

  let ov = null, session = null;

  function close() { if (ov) { ov.remove(); ov = null; } session = null; }

  function open() {
    if (ov) close();
    updateBadge();
    ov = el(`<div class="trk-ov"><div class="trk-panel"></div></div>`);
    document.body.appendChild(ov);
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    const pool = reviewPool();
    if (pool.length === 0) {
      ov.querySelector('.trk-panel').innerHTML = `
        <div class="trk-head"><h2>🧠 تذكَّر يا فصيح</h2><button class="trk-x">✕</button></div>
        <div class="trk-end"><div class="big">🌱</div><h3>لا أسئلةَ مُعرَضةً بعد</h3>
        <p>المراجعةُ تأخذُ أسئلتَكَ التي حُلَّتْ في الألعاب.<br>العِبْ جولةً في أيِّ لعبةٍ ثم عُدْ إلى هنا فتُراجِعَ معلوماتِكَ كلَّ فترة.</p>
        <button class="trk-btn">حسْنًا</button></div>`;
      ov.querySelector('.trk-x').addEventListener('click', close);
      ov.querySelector('.trk-btn').addEventListener('click', close);
      return;
    }
    start(Math.min(N, pool.length));
  }

  function start(n) {
    const pool = reviewPool().slice(0, Math.max(n, 1));
    session = { qs: pool.map(q => localizeAnswer(q)), i: 0, score: 0, total: pool.length };
    draw();
  }

  // ترجمةُ صيغِ الصوابِ المُخبوزةِ (صَوَابٌ: …) إلى نصٍّ خالصٍ للعرضِ في الخياراتِ
  function localizeAnswer(q) {
    const copy = Object.assign({}, q, { options: (q.options || []).slice() });
    return copy;
  }

  function shuffleOpts(q) {
    const opts = (q.options || []).slice();
    for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = opts[i]; opts[i] = opts[j]; opts[j] = t; }
    let ans = opts.indexOf(q.ct);
    if (ans < 0) ans = typeof q.answer === 'number' && q.answer >= 0 && q.answer < opts.length ? q.answer : 0;
    return { opts, ans };
  }

  function draw() {
    const panel = ov.querySelector('.trk-panel');
    const s = session;
    if (s.i >= s.total) { finish(); return; }
    const q = s.qs[s.i];
    const { opts, ans } = shuffleOpts(q);
    const pct = Math.round((s.i / s.total) * 100);
    panel.innerHTML = `
      <div class="trk-head"><h2>🧠 تذكَّر يا فصيح</h2><button class="trk-x">✕</button></div>
      <div class="trk-prog"><i style="width:${pct}%"></i></div>
      <div style="font-size:11.5px;color:#6b7f76;font-weight:800;margin-bottom:7px;">مراجعةٌ ${s.i + 1} من ${s.total} — سُئلتَ عن هذا من قبل</div>
      <div class="trk-q">${esc(q.prompt)}</div>
      <div class="trk-opts"></div>`;
    ov.querySelector('.trk-x').addEventListener('click', close);
    const wrap = panel.querySelector('.trk-opts');
    opts.forEach((o, i) => {
      const b = el(`<button class="trk-opt">${esc(o)}</button>`);
      b.addEventListener('click', () => {
        if (wrap.querySelector('.ok')) return;
        const ok = i === ans;
        if (ok) { b.classList.add('ok'); s.score++; }
        else { b.classList.add('bad'); wrap.children[ans].classList.add('ok'); }
        Array.prototype.forEach.call(wrap.children, x => { x.disabled = true; });
        const Acc = window.FaseehAccounts;
        if (Acc) {
          Acc.touchSeen(q.id);
          if (ok) { if (Acc.resolveWrong) Acc.resolveWrong(q.id); else if (Acc.recordResult) Acc.recordResult('review', q.id, true); }
          else if (Acc.recordResult) Acc.recordResult('review', q.id, false);
        }
        const fb = el(`<div><div class="trk-fb ${ok ? 'good' : 'err'}">${ok ? '✅ أحسنت! إجابةٌ صحيحة.' : '❌ الصواب: <b>' + esc(opts[ans]) + '</b>'}${q.explain ? '<br>' + esc(q.explain) : ''}</div>
          <button class="trk-btn" style="margin-top:10px;">${s.i + 1 < s.total ? 'التالي ⬅' : 'عرضُ النتيجةِ 🏁'}</button></div>`);
        panel.appendChild(fb);
        fb.querySelector('.trk-btn').addEventListener('click', () => { s.i++; draw(); });
      });
      wrap.appendChild(b);
    });
  }

  function finish() {
    const s = session;
    const pct = s.total ? Math.round((s.score / s.total) * 100) : 0;
    const msg = pct === 100 ? 'ما شاءَ الله! تثبيتٌ كاملٌ للمعلوماتِ 🌟'
      : pct >= 70 ? 'معلوماتُكَ راسخةٌ والمراجعةُ تُحوِّلُ الخطأَ إلى ثباتٍ 💪'
      : 'كلُّ مراجعةٍ تُقرِّبُكَ من التمكُّنِ — واصِلْ 🌱';
    ov.querySelector('.trk-panel').innerHTML = `
      <div class="trk-head"><h2>🧠 تذكَّر يا فصيح</h2><button class="trk-x">✕</button></div>
      <div class="trk-end"><div class="big">${pct === 100 ? '🏆' : pct >= 70 ? '🎖️' : '📚'}</div>
      <h3>${s.score} من ${s.total} صحيحة</h3><p>${msg}</p>
      <button class="trk-btn" id="trkAgain">جولةُ مراجعةٍ جديدة 🔄</button>
      <button class="trk-btn ghost" id="trkDone">تمّ ✅</button></div>`;
    ov.querySelector('.trk-x').addEventListener('click', close);
    ov.querySelector('#trkAgain').addEventListener('click', () => start(Math.min(N, reviewPool().length || session.total)));
    ov.querySelector('#trkDone').addEventListener('click', close);
    updateBadge();
  }

  window.FaseehReview = { open, close, reviewPool, updateBadge };
  if (window.FaseehAccounts && window.FaseehAccounts.onChange) window.FaseehAccounts.onChange(() => updateBadge());
  if (document.readyState !== 'loading') updateBadge();
  else document.addEventListener('DOMContentLoaded', updateBadge);
  // الشارةُ تتبعُ ما عُرضَ حيًّا (الأسئلةُ المُحلولةُ تزيدُ العدّادَ من غيرِ إعادةِ تحميل)
  // الشارةُ تُحدَّثُ عندَ الحدثِ الذي يغيّرُها فقط (resolveTurn بعد markSeen) — بلا مؤقّتٍ دائمٍ (تدقيقُ #19)
})();

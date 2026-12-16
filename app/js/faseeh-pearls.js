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
  const SEEN_KEY = 'faseeh_pearls_seen_v1';
  const ORDER_KEY = 'faseeh_pearls_order_v1';
  let DATA = null;

  function readJSON(path, cb) {
    /* fetch في المتصفح، وXHR داخل WebView (file:// لا يدعمُ fetch في بعضِ إصداراتِه) */
    let usedXhr = false;
    const xhr = () => {
      if (usedXhr) { cb(null); return; }
      usedXhr = true;
      try {
        const x = new XMLHttpRequest();
        x.open('GET', path, true);
        x.onload = () => { try { cb(JSON.parse(x.responseText)); } catch (e) { cb(null); } };
        x.onerror = () => cb(null);
        x.send();
      } catch (e) { cb(null); }
    };
    try {
      fetch(path).then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => cb(j)).catch(xhr);
      setTimeout(() => { if (!DATA) xhr(); }, 2500);
    } catch (e) { xhr(); }
  }
  function ls(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function shuffleArr(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; } return r; }
  function buildOrder(ids) { const o = shuffleArr(ids); save(ORDER_KEY, o); return o; }

  function normalize(list) {
    /* الشكلُ: مصفوفةٌ بحقول id/text/qail/source/field/level/explain — والمعرِّفاتُ وحيدةٌ حتميًّا */
    let arr = Array.isArray(list) ? list : (list && Array.isArray(list.pearls) ? list.pearls : null);
    if (!arr) return [];
    const seen = new Set(); const out = [];
    arr.forEach((p, i) => {
      if (!p || !p.text) return;
      const id = String(p.id != null ? p.id : 'p' + i);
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
    const ids = DATA.map(p => p.id);
    let order = ls(ORDER_KEY, null);
    if (!Array.isArray(order) || order.length !== ids.length || order.some(x => ids.indexOf(x) < 0)) order = buildOrder(ids);
    const seen = new Set(ls(SEEN_KEY, []));
    let pick = null;
    for (let i = 0; i < order.length; i++) { if (!seen.has(order[i])) { pick = order[i]; break; } }
    if (!pick) { /* تنفدتِ الدورةُ: تُمسَحُ المعروضةُ وتُخلَطُ الدورةُ من جديدٍ */
      seen.clear();
      order = buildOrder(ids);
      pick = order[0];
    }
    seen.add(pick);
    save(SEEN_KEY, Array.from(seen));
    save(ORDER_KEY, order);
    for (let i = 0; i < DATA.length; i++) if (DATA[i].id === pick) return DATA[i];
    return null;
  }

  function sourceLine(p) {
    const parts = [];
    if (p.qail) parts.push(p.qail);
    if (p.source) parts.push(p.source);
    return parts.join('، ');
  }

  function renderCard() {
    const host = document.getElementById('pearlHomeCard');
    if (!host) return;
    const p = nextPearl();
    if (!p) { host.style.display = 'none'; return; }
    host.innerHTML = '<div class="pearl-card"><div class="pearl-head">💎 درّة تراثية</div><div class="pearl-text"></div><div class="pearl-src"></div></div>';
    host.querySelector('.pearl-text').textContent = p.text; /* نصٌّ كاملٌ بلا قطعٍ */
    host.querySelector('.pearl-src').textContent = sourceLine(p) ? ('— ' + sourceLine(p)) : '';
    host.style.display = '';
  }

  function boot() {
    readJSON('pearls.json', function (j) {
      DATA = normalize(j);
      if (!DATA.length) { const h = document.getElementById('pearlHomeCard'); if (h) h.style.display = 'none'; return; }
      renderCard();
    });
  }

  window.FaseehPearls = { boot, renderCard, nextPearl, count: () => (DATA ? DATA.length : 0) };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

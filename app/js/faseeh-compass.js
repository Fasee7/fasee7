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
  const KEY = () => {
    let who = 'guest';
    try { if (window.FaseehAccounts && FaseehAccounts.activeId) who = FaseehAccounts.activeId() || 'guest'; } catch (e) {}
    return 'faseeh_compass_v1_' + who;
  };
  /* خريطةُ الأقسامِ إلى المساراتِ الخمسةِ (تعريفٌ شفّافٌ في الكودِ) */
  const TRACK_SECTIONS = {
    quran_turath:  ['usul', 'quranirab', 'gharib', 'kutub'],
    adab_shir:     ['balagha', 'adab', 'shir', 'nathr', 'amthal', 'alghaz'],
    media_lead:    ['qul', 'tashwih', 'furuq', 'alfaz'],
    science_thought: ['nahw', 'sarf', 'irab', 'derive', 'masadir'],
    daily_fluency: ['tahwil', 'imla', 'rasm', 'nazm', 'arud']
  };
  const SHORTS = { quran_turath: 'تراثي وقرآني', adab_shir: 'أدبي وشعري', media_lead: 'إعلامي ومهني', science_thought: 'علمي وفكري', daily_fluency: 'طلاقة يومية' };
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY()) || 'null') || fresh(); } catch (e) { return fresh(); }
  }
  function fresh() { return { tracks: {}, sections: {} }; }
  function persist(st) { try { localStorage.setItem(KEY(), JSON.stringify(st)); } catch (e) {} }
  function today() { return new Date().toISOString().slice(0, 10); }
  function trackOf(sci) {
    for (const t in TRACK_SECTIONS) if (TRACK_SECTIONS[t].indexOf(sci) >= 0) return t;
    return null;
  }
  function record(sci, ok) {
    if (!sci) return;
    const st = load();
    const t = trackOf(String(sci));
    if (t) {
      const tr = st.tracks[t] = st.tracks[t] || { ok: 0, total: 0, days: [] };
      tr.total++; if (ok) tr.ok++;
      const d = today();
      if (tr.days.indexOf(d) < 0) { tr.days.push(d); if (tr.days.length > 400) tr.days = tr.days.slice(-400); }
    }
    const s = st.sections[String(sci)] = st.sections[String(sci)] || { ok: 0, total: 0 };
    s.total++; if (ok) s.ok++;
    persist(st);
    if (typeof window.FaseehCompass.__afterRecord === 'function') window.FaseehCompass.__afterRecord();
  }
  function streak(days) {
    if (!days || !days.length) return 0;
    const set = {}; days.forEach(d => set[d] = 1);
    let n = 0; const d = new Date();
    for (;;) {
      const iso = d.toISOString().slice(0, 10);
      if (set[iso]) { n++; d.setDate(d.getDate() - 1); } else break;
    }
    return n;
  }
  function compute() {
    const st = load();
    const out = [];
    Object.keys(TRACK_SECTIONS).forEach(t => {
      const tr = st.tracks[t] || { ok: 0, total: 0, days: [] };
      const acc = tr.total ? tr.ok / tr.total : 0;
      const vol = Math.min(1, tr.total / 40);
      const pct = tr.total ? Math.min(100, Math.round(65 * acc + 35 * vol)) : 0;
      /* «التالي فيه»: أدنى قسمٍ في المسارِ (بإجاباتٍ فعليةٍ) أو أولُ أقسامِهِ */
      let nextIn = '', worst = 2;
      TRACK_SECTIONS[t].forEach(sci => {
        const s = st.sections[sci];
        if (s && s.total > 0) { const r = s.ok / s.total; if (r < worst) { worst = r; nextIn = sectionTitle(sci); } }
        if (!nextIn && !s) { if (!worst2next[t]) worst2next[t] = sectionTitle(sci); }
      });
      const firstSec = sectionTitle(TRACK_SECTIONS[t][0]);
      out.push({
        id: t, short: SHORTS[t], pct,
        answered: tr.total, accuracy: tr.total ? Math.round(acc * 100) : 0,
        streakDays: streak(tr.days),
        nextIn: nextIn || worst2next[t] || firstSec,
        preferred: isPreferred(t)
      });
    });
    return out;
  }
  const worst2next = {};
  function sectionTitle(key) {
    try { if (window.FaseehSections && FaseehSections.titleOf) return FaseehSections.titleOf(key); } catch (e) {}
    return key || '';
  }
  function isPreferred(t) {
    try {
      if (window.FaseehPersonaCloud) {
        const p = FaseehPersonaCloud.getPersona();
        return p.preferredId === t;
      }
    } catch (e) {}
    return false;
  }
  function preferred() {
    try { if (window.FaseehPersonaCloud) return FaseehPersonaCloud.getPersona().preferredId || ''; } catch (e) {}
    return '';
  }
  /* أثرُ الأولويةِ في ترتيبِ الأسئلةِ فعلًا: أسئلةُ المسارِ المختارِ تتقدَّمُ في بركةِ الجلسةِ */
  function orderedByPreference(pool) {
    const pref = preferred();
    if (!pref || !TRACK_SECTIONS[pref]) return pool;
    const secs = TRACK_SECTIONS[pref];
    return pool.slice().sort((a, b) => {
      const ia = secs.indexOf(a.sci || a._sci) >= 0 ? 0 : 1;
      const ib = secs.indexOf(b.sci || b._sci) >= 0 ? 0 : 1;
      return ia - ib;
    });
  }
  /* الرادارُ: SVG بخمسةِ محاورٍ حقيقيةٍ */
  function radarSVG(rows) {
    const C = 96, R = 62, N = rows.length;
    const pt = (i, frac) => {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / N;
      const rr = R * frac;
      return [C + rr * Math.cos(ang), C + rr * Math.sin(ang)];
    };
    let axes = '', labels = '', grid = '';
    for (let g = 1; g <= 4; g++) {
      const ring = rows.map((_, i) => pt(i, g / 4).map(v => v.toFixed(1)).join(',')).join(' ');
      grid += '<polygon points="' + ring + '" fill="none" stroke="#2E3B31" stroke-width="0.7"/>';
    }
    rows.forEach((r, i) => {
      const [x, y] = pt(i, 1);
      axes += '<line x1="' + C + '" y1="' + C + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#2E3B31" stroke-width="0.7"/>';
      const [lx, ly] = pt(i, 1.24);
      labels += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" font-size="8.5" font-weight="800" fill="#9AAF9C" text-anchor="middle" dominant-baseline="middle">' + r.short + '</text>';
    });
    const poly = rows.map((r, i) => pt(i, Math.max(0.06, r.pct / 100)).map(v => v.toFixed(1)).join(',')).join(' ');
    return '<svg viewBox="0 0 192 192" width="100%" style="max-width:230px;display:block;margin:2px auto 0;">' +
      grid + axes +
      '<polygon points="' + poly + '" fill="rgba(24,157,114,.30)" stroke="#189D72" stroke-width="1.6"/>' +
      rows.map((r, i) => { const [x, y] = pt(i, Math.max(0.06, r.pct / 100)); return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.4" fill="#E8B94A"/>'; }).join('') +
      labels + '</svg>';
  }
  function renderHome() {
    const host = document.getElementById('compassHomeCard');
    if (!host) return;
    const rows = compute();
    const rank = (window.FaseehGames && FaseehGames.rankTitle) ? FaseehGames.rankTitle() : '';
    const html = '<div class="compass-card">' +
      '<div class="compass-head"><span class="compass-title">🧭 بوصلةُ توجّهاتك</span>' +
      (rank ? '<span class="compass-maqam">مقامك الحالي: ' + rank + '</span>' : '') + '</div>' +
      radarSVG(rows) +
      '<div class="compass-list">' +
      rows.map(r =>
        '<button class="compass-track' + (r.preferred ? ' pref' : '') + '" data-t="' + r.id + '">' +
        '<div class="ct-row"><b>' + r.short + '</b>' +
        '<span class="ct-pct">' + r.pct + '٪</span></div>' +
        '<div class="ct-bar"><i style="width:' + r.pct + '%"></i></div>' +
        '<div class="ct-meta">' + (r.answered ? (r.answered + ' سؤالًا • صوابٌ ' + r.accuracy + '٪ • ' + r.streakDays + ' يومٍ متتابعًا') : 'لم تُجبْ فيه بعد') +
        (r.preferred ? ' • ⭐ أولويتك' : '') + '</div>' +
        '<div class="ct-next">التالي فيه: ' + r.nextIn + '</div>' +
        '</button>'
      ).join('') +
      '</div></div>';
    host.innerHTML = html;
    host.querySelectorAll('.compass-track').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.t;
      try {
        if (window.FaseehPersonaCloud && FaseehPersonaCloud.setPreferredOrientation) {
          FaseehPersonaCloud.setPreferredOrientation(id);
          if (window.toast) toast('صار مسارُ «' + (SHORTS[id] || id) + '» أولويتَك — تتقدَّمُ أسئلتُهُ في كلِّ جلسةٍ');
          renderHome();
        }
      } catch (e) {}
    }));
  }
  window.FaseehCompass = { record, compute, renderHome, orderedByPreference, preferred, TRACK_SECTIONS };
  window.FaseehCompass.__afterRecord = null;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(renderHome, 350));
  else setTimeout(renderHome, 350);
})();

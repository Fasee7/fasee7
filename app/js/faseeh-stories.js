/* =====================================================================
   فصيح ٦٫٠٠ — قارئُ القصصِ المسموعةِ + تحميلُ الصوتِ داخلَ التطبيقِ:
   • الخطُّ المستقيمُ: مشاهدٌ بـ next حصرًا والنهايةُ ending — وchoices مدعومٌ بالبنيةِ لا يُشترَطُ.
   • النصوصُ والأغلفةُ في الـAPKِ، والصوتُ يُحمَّلُ عندَ الطلبِ عبرَ الجسرِ الأصليِّ (بلا متصفحٍ ولا تطبيقٍ خارجيٍّ)
     ويُخزَّنُ محليًّا فيبقى يعملُ بلا نتٍّ بعدَهُ — والنصُّ قابلٌ للقراءةِ دائمًا.
   • حالاتُ التحميلِ (نصوصٌ معتمدةٌ): «تحميل صوت القصة» / «جارٍ تحميل الصوت… ٪» / «محفوظ ✓» /
     «تعذّر التحميل — أعد المحاولة» / «حمّل صوت كل القصص» — ولا نصَّ «يحتاجُ إنترنت» في أيِّ موضعٍ.
   • الطابورُ واحدٌ متتابعٌ، إعادةُ محاولةٍ آليةٍ ×3 (2ث/5ث/10ث)، استئنافٌ من الجسرِ بـ.part.
   • في الويبِ (بلا جسرٍ): التشغيلُ من المسارِ النسبيِّ فقط بلا أزرارِ تحميلٍ.
   ===================================================================== */
(function () {
  'use strict';
  let DATA = null;   /* القصصُ بعدَ التطبيعِ */
  let curCat = 'all';
  let cur = null;    /* { st, order:[sids], idx } */
  let curAudio = null;

  const AUDIO_BASE = 'https://fasee7.github.io/fasee7/stories-audio/';
  const relAudioPath = (slug, sid) => 'stories-audio/' + slug + '/' + sid + '.ogg';

  const HAS_BRIDGE = typeof window !== 'undefined' && !!(window.AndroidBridge && window.AndroidBridge.audioGet && window.AndroidBridge.audioStatus && window.AndroidBridge.audioDataURI);

  const posKey = s => 'faseeh_story_pos_' + s;
  const doneKey = s => 'faseeh_story_done_' + s;
  const savedKey = s => 'faseeh_story_dl_' + s;
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  /* ---------- حالةُ التحميلِ المحليةِ ---------- */
  let DL = {};          /* rel → بايتاتٌ محليةٌ (>0 موجودٌ) — الحقُّ الأعلىُ من audioStatus */
  let DLstates = {};    /* slug → 'idle' | 'dl' | 'err' */
  let DLpct = {};       /* slug → نسبةٌ مئويةٌ معروضةٌ */
  let DLQ = [];         /* طابورُ القصصِ المنتظرةِ [{slug, sids, i, first}] */
  let DLcur = null;     /* القصةُ الجاريةُ الآنُ {slug, sids, i, rid, recv, totals:{}, autoplayAfter} */
  let DLallOn = false;  /* زرُّ «حمّل صوت كل القصص» نشطٌ */
  let ridSeq = 0;
  const RID = p => p + '_' + Date.now() + '_' + (++ridSeq);
  const savedFlag = slug => ls.get(savedKey(slug)) === '1';
  const isSaved = st => HAS_BRIDGE ? savedFlag(st.slug) : false;
  const storyRels = st => Object.keys(st.scenes).map(sid => relAudioPath(st.slug, sid));

  function storySaved(st) {
    if (!HAS_BRIDGE) return false;
    const rels = storyRels(st);
    return rels.every(r => DL[r] > 0);
  }

  /* جلبُ الحالةِ دفعيًّا من الجسرِ (مسارٌ واحدٌ لكلِّ الملفاتِ) */
  function refreshAudioStatus() {
    if (!HAS_BRIDGE || !DATA || !DATA.length) return;
    const rels = [];
    DATA.forEach(st => storyRels(st).forEach(r => rels.push(r)));
    const rid = RID('st');
    const cb = window.__onAudioStatus;
    window.__onAudioStatus = function (ridIn, json) {
      if (ridIn !== rid) { if (cb) cb(ridIn, json); return; }
      window.__onAudioStatus = cb;
      try {
        const m = JSON.parse(json);
        Object.keys(m).forEach(r => { DL[r] = m[r]; });
        DATA.forEach(st => { if (storySaved(st)) ls.set(savedKey(st.slug), '1'); else if (DLstates[st.slug] !== 'dl') ls.del(savedKey(st.slug)); });
        rerenderLibraryIfVisible();
      } catch (e) {}
    };
    try { window.AndroidBridge.audioStatus(rid, JSON.stringify(rels)); } catch (e) {}
  }

  /* عدّاءُ إعادةِ المحاولةِ: ×3 بفواصلٍ متزايدةٍ */
  const BACKOFF = [2000, 5000, 10000];

  function pumpDL() {
    if (DLcur || !DLQ.length) return;
    const job = DLQ.shift();
    DLcur = { slug: job.slug, sids: job.sids, i: 0, rid: null, recv: 0, totals: {}, autoplayAfter: job.autoplayAfter || null };
    DLstates[job.slug] = 'dl';
    DLpct[job.slug] = 0;
    rerenderLibraryIfVisible();
    stepDL();
  }

  function stepDL() {
    const c = DLcur;
    if (!c) return;
    if (c.i >= c.sids.length) { finishStory(c.slug, true); return; }
    const rel = c.sids[c.i];
    if (DL[rel] > 0) { c.i++; stepDL(); return; }
    c.rid = RID('ag');
    const rid = c.rid;
    const prevProg = window.__onAudioProgress, prevDone = window.__onAudioDone;
    window.__onAudioProgress = function (ridIn, recv, total) {
      if (ridIn !== rid) { if (prevProg) prevProg(ridIn, recv, total); return; }
      c.recv = recv; if (total > 0) c.totals[rid] = total;
      const know = Object.keys(c.totals).reduce((a, k) => a + c.totals[k], 0);
      const got = c.recv; /* تقريبٌ كافٍ لشريطِ البطاقةِ */
      if (know > 0) DLpct[c.slug] = Math.min(99, Math.round(got / (know) * 100));
      updateDLProgressUI(c.slug);
    };
    window.__onAudioDone = function (ridIn, ok, kind) {
      if (ridIn !== rid) { if (prevDone) prevDone(ridIn, ok, kind); return; }
      window.__onAudioProgress = prevProg; window.__onAudioDone = prevDone;
      if (ok) {
        DL[rel] = (c.totals[rid] || 1);
        const doneRel = rel;
        if (c.autoplayAfter === doneRel) { c.autoplayAfter = null; tryAutoPlay(doneRel); }
        c.i++; stepDL();
      } else {
        c.att = (c.att || 0) + 1;
        const att = c.att;
        if (att <= 3) {
          setTimeout(() => { if (DLcur && DLcur.slug === c.slug) stepDL(); }, BACKOFF[att - 1] || 10000);
        } else {
          finishStory(c.slug, false);
        }
      }
    };
    try { window.AndroidBridge.audioGet(c.rid, AUDIO_BASE + rel, rel); }
    catch (e) { finishStory(c.slug, false); }
  }

  function finishStory(slug, ok) {
    DLcur = null;
    if (ok) { ls.set(savedKey(slug), '1'); DLstates[slug] = 'idle'; }
    else { DLstates[slug] = 'err'; }
    DLpct[slug] = 0;
    rerenderLibraryIfVisible();
    if (DLallOn && !ok) DLallOn = false;
    pumpDL();
    updateDLAllUI();
  }

  function downloadStory(st, autoplayRel) {
    if (!HAS_BRIDGE || !st) return;
    const sids = Object.keys(st.scenes).map(sid => relAudioPath(st.slug, sid)); /* مساراتٌ كاملةٌ لا معرِّفاتُ مشاهدٍ */
    if (DLcur && DLcur.slug === st.slug) return;
    DLQ = DLQ.filter(j => j.slug !== st.slug);
    DLQ.unshift({ slug: st.slug, sids, autoplayAfter: autoplayRel || null }); /* أولويةُ التحميلِ الفوريِّ */
    if (DLcur && DLcur.slug !== st.slug) { /* القصةُ الجاريةُ تعادُ إلى الطابورِ بعدَ مشهدها الحالي */
      /* نبقيُ الجاريَةَ كما هي؛ القصةُ الجديدةُ تنتظر — الطابورُ واحدٌ متتابعٌ */
      DLQ.sort((a, b) => (a.slug === st.slug ? -1 : 0) - (b.slug === st.slug ? -1 : 0));
    }
    pumpDL();
  }

  function downloadAll() {
    if (!HAS_BRIDGE || !DATA) return;
    DLallOn = true;
    const remaining = DATA.filter(st => !storySaved(st) && !(DLcur && DLcur.slug === st.slug) && !DLQ.some(j => j.slug === st.slug));
    remaining.forEach(st => DLQ.push({ slug: st.slug, sids: Object.keys(st.scenes).map(sid => relAudioPath(st.slug, sid)) }));
    updateDLAllUI();
    pumpDL();
  }

  /* ---------- التشغيلُ المحليُّ ---------- */
  let dataWaiters = {};
  function requestAudioData(rel) {
    return new Promise((resolve) => {
      const rid = RID('ad');
      dataWaiters[rid] = resolve;
      try { window.AndroidBridge.audioDataURI(rid, rel); }
      catch (e) { resolve(null); }
    });
  }
  function tryAutoPlay(rel) {
    const btn = document.querySelector('.st2-play');
    if (btn && btn.dataset.a === rel && cur) {
      btn.dataset.dl = '';            /* التحميلُ اكتملَ — الزرُّ يعودُ وضعَ التشغيلِ */
      btn.disabled = false;
      btn.textContent = '▶ استمع';
      btn.click();
    }
  }
  window.__onAudioData = function (rid, ok, uri) {
    const w = dataWaiters[rid]; delete dataWaiters[rid];
    if (w) w(ok ? uri : null);
  };

  /* ---------- تحميلُ ملفِّ القصصِ (fetch→XHR تراجعيٌّ كما كان) ---------- */
  let loadedOnce = false;
  function loadJSON(path, cb) {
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

  function normalize(j) {
    if (!j || !Array.isArray(j.stories)) return [];
    return j.stories
      .filter(s => s && s.slug && s.start && s.scenes && typeof s.scenes === 'object')
      .map(s => ({
        slug: String(s.slug),
        title: String(s.title || s.slug),
        source: String(s.source || ''),
        category: String(s.cat || s.category || 'general'),
        level: String(s.level || ''),
        teaser: String(s.teaser || ''),
        minutes: Number(s.minutes) || 0,
        cover: String(s.cover || ('stories/' + s.slug + '.webp')),
        start: String(s.start),
        scenes: s.scenes
      }));
  }

  function orderOf(st) {
    const out = []; const seen = {}; let sid = st.start;
    while (sid && st.scenes[sid] && !seen[sid] && out.length < 300) {
      seen[sid] = 1; out.push(sid);
      const sc = st.scenes[sid];
      sid = (sc.choices && sc.choices[0] && sc.choices[0].goto) ? String(sc.choices[0].goto) : sc.next;
    }
    return out;
  }

  /* probe للويب: يقررُ ظهورَ زرِّ الاستماعِ بوجودِ الملفِّ النسبيِّ (المرجعُ نفسُهُ في حزمةِ النشرِ) */
  function probeAudio(path, cb) {
    if (HAS_BRIDGE) { cb(DL[path] > 0); return; }
    try {
      const a = new window.Audio();
      a.preload = 'metadata';
      let done = false;
      const fin = v => { if (!done) { done = true; try { a.removeAttribute('src'); } catch (e) {} cb(v); } };
      a.oncanplay = () => fin(true);
      a.oncanplaythrough = () => fin(true);
      a.onerror = () => fin(false);
      a.src = path;
      setTimeout(() => fin(false), 3500);
    } catch (e) { cb(false); }
  }
  function stopAudio() { if (curAudio) { try { curAudio.pause(); } catch (e) {} curAudio = null; } }

  function rerenderLibraryIfVisible() {
    if (document.querySelector('#screen-stories') && !document.querySelector('.st2-ov')) {
      if (DATA && DATA.length && window.FaseehRenderStories) window.FaseehRenderStories();
    } else if (document.querySelector('.st2-ov')) {
      updateDLProgressUI(null); /* تحديثُ زرِّ المشغِّلِ إنْ كانَ مفتوحًا */
    }
  }

  /* ---------- واجهةُ التحميلِ ---------- */
  function updateDLProgressUI(slug) {
    if (slug == null || (cur && cur.st.slug === slug)) {
      const btn = document.querySelector('.st2-play');
      if (btn && btn.dataset.dl === '1' && cur) {
        const st = cur.st;
        if (DLstates[st.slug] === 'dl' && DLcur && DLcur.slug === st.slug) {
          btn.textContent = 'جارٍ تحميل الصوت… ' + (DLpct[st.slug] || 0) + '٪';
        }
      }
    }
    /* تحديثُ بطاقاتِ المكتبةِ المرئيةِ إنْ كانتِ المكتبةُ معروضةً */
    if (!document.querySelector('.st2-ov')) {
      const root = document.getElementById('screen-stories');
      if (root && DATA && window.FaseehRenderStories) {
        const el = root.querySelector('[data-dlslug="' + slug + '"]');
        if (el) {
          const st = DATA.find(s => s.slug === slug);
          if (st) {
            const wrap = el.querySelector('.st2-dlzone');
            if (wrap) wrap.innerHTML = dlZoneHTML(st);
            bindDLZone(el, st);
          }
        }
      }
    }
  }

  function updateDLAllUI() {
    const el = document.querySelector('#st2DlAll');
    if (!el || !DATA) return;
    if (DLallOn) {
      const remaining = DATA.filter(st => !storySaved(st)).length;
      el.textContent = 'جارٍ تحميل كل القصص… بقيَتْ ' + remaining;
      el.disabled = false;
    } else {
      const remaining = DATA.filter(st => !storySaved(st)).length;
      el.textContent = remaining === DATA.length ? 'حمّل صوت كل القصص' : (remaining > 0 ? 'حمّل صوت كل القصص (بقيَتْ ' + remaining + ')' : 'صوتُ القصصِ كلِّهِ محفوظٌ ✓');
      el.disabled = remaining === 0;
    }
  }

  function dlZoneHTML(st) {
    const s = DLstates[st.slug] || 'idle';
    if (storySaved(st)) return '<span class="st2-saved">محفوظ ✓</span>';
    if (s === 'dl' && DLcur && DLcur.slug === st.slug) {
      return '<span class="st2-dl">جارٍ تحميل الصوت… ' + (DLpct[st.slug] || 0) + '٪</span><div class="st2-dlbar"><i style="width:' + (DLpct[st.slug] || 0) + '%"></i></div>';
    }
    if (s === 'err') return '<button type="button" class="st2-dlbtn err">تعذّر التحميل — أعد المحاولة</button>';
    return '<button type="button" class="st2-dlbtn">تحميل صوت القصة</button>';
  }
  function bindDLZone(card, st) {
    const b = card.querySelector('.st2-dlbtn');
    if (b) b.addEventListener('click', e => { e.stopPropagation(); downloadStory(st, null); });
  }

  /* ---------- الاستيلاءُ على شاشةِ القصصِ ---------- */
  function takeover(root, cat) {
    if (!DATA || !DATA.length || !root) return false;
    renderLibrary(root, cat);
    return true;
  }

  const CAT_ICON = { 'طريفة': '🎭', 'حكمة': '📖', 'عبرة': '💡', 'بطولة': '🛡️', 'ذكاء': '🧠', 'كرم': '🤲' };
  function catsOf() {
    const cnt = {};
    DATA.forEach(s => { cnt[s.category] = (cnt[s.category] || 0) + 1; });
    return Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).map(c => ({ id: c, label: c, icon: CAT_ICON[c] || '📖' }));
  }
  function wordsOf(st) {
    let n = 0;
    Object.keys(st.scenes).forEach(sid => { const t = st.scenes[sid] && st.scenes[sid].text; if (t) n += String(t).trim().split(/\s+/).length; });
    return n;
  }
  function arCount(n, one, two, few, many) { return n === 1 ? one : n === 2 ? two : (n >= 3 && n <= 10) ? (n + ' ' + few) : (n + ' ' + many); }

  function renderLibrary(root, cat) {
    if (cat) curCat = (cat === 'all' || DATA.some(s => s.category === cat)) ? String(cat) : 'all';
    if (window.FaseehRenderStories) { try { window.FaseehRenderStories._cat = curCat; } catch (e) {} }
    const list = DATA.filter(s => curCat === 'all' || s.category === curCat);
    const doneN = DATA.filter(s => ls.get(doneKey(s.slug)) === '1').length;
    root.innerHTML = '';
    const chips = document.createElement('div');
    chips.className = 'story-cats';
    chips.innerHTML = [{ id: 'all', label: 'الكل', icon: '📚' }].concat(catsOf()).map(c =>
      '<button type="button" class="story-cat' + (c.id === curCat ? ' on' : '') + '" data-cat="' + esc(c.id) + '">' + c.icon + ' ' + esc(c.label) + '</button>').join('');
    chips.querySelectorAll('.story-cat').forEach(b => b.addEventListener('click', () => {
      curCat = b.dataset.cat;
      renderLibrary(root);
    }));
    root.appendChild(chips);
    const head = document.createElement('div');
    head.className = 'st2-head';
    head.innerHTML = '<div class="st2-title">📖 مكتبةُ القصصِ المسموعةِ</div>' +
      '<div class="st2-sub">' + DATA.length + ' قصةً • أنجزتَ ' + doneN + ' منها</div>';
    root.appendChild(head);
    if (HAS_BRIDGE) {
      const dlall = document.createElement('button');
      dlall.type = 'button';
      dlall.className = 'st2-dlall';
      dlall.id = 'st2DlAll';
      dlall.textContent = 'حمّل صوت كل القصص';
      dlall.addEventListener('click', downloadAll);
      root.appendChild(dlall);
      updateDLAllUI();
    }
    const grid = document.createElement('div');
    grid.className = 'st2-grid';
    list.forEach(st => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'st2-card' + (ls.get(doneKey(st.slug)) === '1' ? ' st2-done' : '');
      card.style.backgroundImage = 'linear-gradient(180deg,rgba(10,30,22,.12),rgba(10,30,22,.80)), url("' + st.cover + '")';
      const pos = ls.get(posKey(st.slug));
      const nSc = Object.keys(st.scenes).length;
      const sub = st.teaser || (arCount(nSc, 'مشهدٌ واحدٌ', 'مشهدانِ', 'مشاهد', 'مشهدًا') + ' • ' + arCount(wordsOf(st), 'كلمةٌ واحدةٌ', 'كلمتانِ', 'كلمات', 'كلمةً'));
      let inner =
        '<span class="st2-mins">' + esc(st.minutes ? (st.minutes + ' دقائق') : (st.level || '')) + '</span>' +
        '<div class="st2-body"><b>' + esc(st.title) + '</b><p>' + esc(sub) + '</p>' +
        (st.source ? '<small>' + esc(st.source) + '</small>' : '') +
        (pos ? '<span class="st2-resume">⏸ متابعةٌ عندَ المشهدِ ' + esc(String(pos).replace(/^s/, '')) + '</span>' : '') +
        (ls.get(doneKey(st.slug)) === '1' ? '<span class="st2-badge">✓ مُنجَزةٌ</span>' : '') +
        '</div>';
      if (HAS_BRIDGE) inner += '<div class="st2-dlzone" data-dlslug="' + esc(st.slug) + '">' + dlZoneHTML(st) + '</div>';
      card.innerHTML = inner;
      card.addEventListener('click', () => openStory(st.slug));
      if (HAS_BRIDGE) bindDLZone(card, st);
      grid.appendChild(card);
    });
    root.appendChild(grid);
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'st2-empty';
      empty.textContent = 'لا قصصَ في هذا التصنيفِ بعدُ — قادمةٌ قريبًا بإذنِ اللهِ.';
      root.appendChild(empty);
    }
  }

  function openStory(slug) {
    const st = DATA.find(s => s.slug === slug);
    if (!st) return;
    stopAudio();
    const order = orderOf(st);
    cur = { st, order, idx: 0 };
    const saved = ls.get(posKey(st.slug));
    if (saved && order.indexOf(saved) > 0) cur.idx = order.indexOf(saved);
    let ov = document.querySelector('.st2-ov');
    if (ov) ov.remove();
    ov = document.createElement('div');
    ov.className = 'st2-ov';
    ov.addEventListener('click', e => { if (e.target === ov) closeViewer(); });
    const sheet = document.createElement('div');
    sheet.className = 'st2-sheet';
    sheet.style.backgroundImage = 'linear-gradient(180deg,rgba(8,26,19,.18),rgba(8,26,19,.88)), url("' + st.cover + '")';
    ov.appendChild(sheet);
    document.body.appendChild(ov);
    renderScene();
  }

  function closeViewer() {
    stopAudio();
    const ov = document.querySelector('.st2-ov');
    if (ov) ov.remove();
    cur = null;
    if (window.FaseehRenderStories) window.FaseehRenderStories();
  }

  function renderScene() {
    const st = cur.st, sid = cur.order[cur.idx], sc = st.scenes[sid];
    ls.set(posKey(st.slug), sid);
    const sheet = document.querySelector('.st2-sheet');
    if (!sheet) return;
    const total = cur.order.length;
    const isEnd = !!sc.ending;
    const hasPrev = cur.idx > 0;
    const rel = relAudioPath(st.slug, sid);
    sheet.innerHTML =
      '<button class="st2-x" type="button">✕</button>' +
      '<div class="st2-progress"><i style="width:' + Math.round(((cur.idx + 1) / total) * 100) + '%"></i></div>' +
      '<div class="st2-count">المشهدُ ' + (cur.idx + 1) + ' من ' + total + '</div>' +
      '<div class="st2-text">' + esc(sc.text || '') + '</div>' +
      '<div class="st2-actions">' +
        '<button class="st2-play" type="button" data-a="' + esc(rel) + '" style="display:none">▶ استمع</button>' +
        (hasPrev ? '<button class="st2-nav st2-prev" type="button">⬅ السابق</button>' : '') +
        (isEnd ? '<button class="st2-nav st2-fin st2-next" type="button">أنهيتُ القصة ✓</button>'
               : '<button class="st2-nav st2-next" type="button">التالي ➡</button>') +
      '</div>';
    sheet.querySelector('.st2-x').addEventListener('click', closeViewer);

    const pb = sheet.querySelector('.st2-play');
    function preloadNext() {
      if (!cur) return;
      const nx = cur.order[cur.idx + 1];
      if (!nx) return;
      const nrel = relAudioPath(st.slug, nx);
      if (HAS_BRIDGE) { if (DL[nrel] > 0) { try { const a = new window.Audio(); a.preload = 'none'; } catch (e) {} } return; }
      try { const a = new window.Audio(); a.preload = 'metadata'; a.src = nrel; } catch (e) {}
    }
    function setPlay(text) { pb.style.display = ''; pb.textContent = text; pb.disabled = false; }

    if (HAS_BRIDGE) {
      if (DL[rel] > 0) {
        setPlay('▶ استمع');
        preloadNext();
      } else if (DLstates[st.slug] === 'dl' && DLcur && DLcur.slug === st.slug) {
        pb.style.display = ''; pb.dataset.dl = '1'; pb.disabled = true;
        pb.textContent = 'جارٍ تحميل الصوت… ' + (DLpct[st.slug] || 0) + '٪';
      } else {
        setPlay('تحميل صوت القصة');
        pb.dataset.dl = '1';
      }
    } else {
      probeAudio(rel, ok => {
        if (ok && cur && cur.st === st && cur.order[cur.idx] === sid) { setPlay('▶ استمع'); preloadNext(); }
      });
    }
    pb.addEventListener('click', () => {
      if (HAS_BRIDGE && pb.dataset.dl === '1') {
        if (DLstates[st.slug] === 'err') { DLstates[st.slug] = 'idle'; }
        downloadStory(st, rel); /* بضغطةٍ واحدةٍ: تحميلٌ ثمُّ تشغيلٌ آليٌّ لهذا المشهدِ */
        return;
      }
      stopAudio();
      if (pb.dataset.playing === '1') { pb.dataset.playing = ''; pb.textContent = '▶ استمع'; return; }
      const startWith = src => {
        curAudio = new window.Audio(src);
        pb.dataset.playing = '1'; pb.textContent = '⏸ إيقاف';
        curAudio.onended = () => { pb.dataset.playing = ''; pb.textContent = '▶ استمع'; };
        curAudio.play().catch(() => { pb.dataset.playing = ''; pb.textContent = '▶ استمع'; });
      };
      if (HAS_BRIDGE) {
        pb.disabled = true; pb.textContent = '…';
        requestAudioData(rel).then(uri => {
          pb.disabled = false;
          if (uri && cur && cur.st === st && cur.order[cur.idx] === sid) startWith(uri);
          else { pb.textContent = 'تعذّر التحميل — أعد المحاولة'; pb.dataset.dl = '1'; }
        });
      } else {
        startWith(pb.dataset.a);
      }
    });

    const nav = sheet.querySelector('.st2-next');
    if (nav) nav.addEventListener('click', () => {
      if (nav.classList.contains('st2-fin')) {
        ls.set(doneKey(st.slug), '1');
        ls.del(posKey(st.slug));
        closeViewer();
        return;
      }
      stopAudio();
      cur.idx++;
      renderScene();
    });
    const prev = sheet.querySelector('.st2-prev');
    if (prev) prev.addEventListener('click', () => { stopAudio(); cur.idx--; renderScene(); });
  }

  function boot() {
    loadJSON('stories.json', function (j) {
      DATA = normalize(j);
      if (DATA.length && window.FaseehRenderStories) {
        const scr = document.getElementById('screen-stories');
        if (scr && scr.classList.contains('active')) window.FaseehRenderStories();
        if (HAS_BRIDGE) refreshAudioStatus();
      }
    });
  }

  window.FaseehStoriesV2 = {
    takeover, openStory, boot,
    count: () => (DATA ? DATA.length : 0),
    _debug: { normalize, orderOf, relAudioPath, AUDIO_BASE, setData(v) { DATA = v; }, dl() { return { DL, DLstates, DLpct, DLQ, DLcur, DLallOn }; }, downloadStory, downloadAll, refreshAudioStatus, storySaved,
      setBackoff(a) { BACKOFF.length = 0; a.forEach(x => BACKOFF.push(x)); }, setBridge(v) { try { window.AndroidBridge = v; } catch (e) {} } }
  };
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }
})();

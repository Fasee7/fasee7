/* =====================================================================
   فصيح ٦٫٥ — شريطُ الموسيقى الدائم (على مستوى التطبيقِ كلِّه)
   يظهرُ حين تكونُ هناك مقطوعةٌ مختارة، ويبقى مع التنقّلِ بين الشاشات،
   ويُظهِرُ الحالةَ بصدق: ⏸ تشغيلٌ فعليّ · ⏳ تحميل · ▶ متوقّفٌ أو فشل.
   ويتوقّفُ ويختفي عندَ «إيقاف»، ويحترمُ الكتمَ الشامل.
   ===================================================================== */
(function () {
  'use strict';

  var bar = null;
  var titleEl = null;
  var playEl = null;
  var timer = null;

  function el(tag, cls) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    return e;
  }

  function ensureBar() {
    if (bar && document.body.contains(bar)) return bar;
    bar = el('div', 'faseeh-music-bar');
    bar.id = 'faseehMusicBar';
    bar.setAttribute('dir', 'rtl');
    bar.style.cssText = [
      'position:fixed', 'inset-inline:10px', 'bottom:74px', 'z-index:900',
      'display:none', 'align-items:center', 'gap:8px',
      'padding:8px 10px', 'border-radius:14px',
      'background:#0F684C', 'color:#F7F2E2',
      'box-shadow:0 8px 22px rgba(0,0,0,.22)',
      'font-family:inherit', 'font-size:12px'
    ].join(';');
    var note = el('span');
    note.textContent = '🎵';
    note.style.cssText = 'font-size:15px;flex:0 0 auto;';
    bar.appendChild(note);

    titleEl = el('div');
    titleEl.style.cssText = 'flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;';
    bar.appendChild(titleEl);

    function mkBtn(label, title, fn) {
      var b = el('button', 'fmb-btn');
      b.type = 'button';
      b.textContent = label;
      b.title = title;
      b.setAttribute('aria-label', title);
      b.style.cssText = 'flex:0 0 auto;width:34px;height:34px;border-radius:50%;border:0;background:#F7F2E2;color:#0F684C;font-size:15px;font-weight:900;line-height:1;cursor:pointer;';
      b.addEventListener('click', fn);
      bar.appendChild(b);
      return b;
    }
    playEl = mkBtn('⏸', 'تشغيل أو إيقاف مؤقّت', function () {
      if (window.FaseehMusic) window.FaseehMusic.togglePlay();
      setTimeout(render, 60);
    });
    mkBtn('⏭', 'المقطوعة التالية', function () {
      if (window.FaseehMusic) window.FaseehMusic.next();
      setTimeout(render, 60);
    });
    mkBtn('✕', 'إيقاف الموسيقى وإخفاء الشريط', function () {
      if (window.FaseehMusic) window.FaseehMusic.stop();
      render();
    });
    document.body.appendChild(bar);
    return bar;
  }

  function render() {
    var M = window.FaseehMusic;
    if (!M) return;
    var st;
    try { st = M.status(); } catch (e) { return; }
    if (!st || !st.current) {
      if (bar) bar.style.display = 'none';
      return;
    }
    ensureBar();
    if (bar) bar.style.display = 'none';
    paintHeader(st);
    var glyph = st.error ? '▶' : (st.playing ? '⏸' : (st.loading ? '⏳' : '▶'));
    if (playEl) playEl.textContent = glyph;
    if (titleEl) {
      var name = st.current.name || '';
      var sub = st.error ? 'تعذّر تشغيل المقطع.' : (st.loading ? 'جارٍ تحميل المقطع…' : name);
      titleEl.textContent = st.error ? sub : ('الموسيقى: ' + name + (st.loading ? ' — جارٍ التحميل…' : ''));
      titleEl.title = st.error ? sub : name;
    }
    if (bar) bar.style.background = st.error ? '#8C3B2E' : '#0F684C';
  }

  function paintHeader(st) {
    var btn = document.getElementById('musicBtn');
    if (!btn) return;
    var on = !!(st && st.playing);
    /* ١٣٤: الأيقونةُ SVG دائمةٌ — كان هذا السطرُ يمسحُها ويكتبُ «▶»/«⏸» نصًّا كلَّ ٦٠٠ مللي‑ثانية
       (نفسُ عائلةِ عيبِ زرِّ الوضعِ الداكنِ في ١٢٦). الحالُ تُميَّزُ باللونِ والسمةِ لا بالرمز. */
    if (!btn.querySelector('svg')) {
      /* لا تُتركُ أبدًا بلا أيقونةٍ: تُعادُ من القالبِ إن مُسِحَت من خارجِ هذه الوحدة */
      try {
        if (window.FASEEH_HDR_ICON_MUSIC) btn.innerHTML = window.FASEEH_HDR_ICON_MUSIC;
      } catch (e) {}
    }
    btn.classList.toggle('music-on', on);
    btn.title = on ? 'إيقاف الموسيقى مؤقّتًا' : 'تشغيل الموسيقى';
    btn.setAttribute('aria-label', btn.title);
    btn.setAttribute('data-music-state', on ? 'playing' : 'idle');
  }
  /* ٢٨١r: إيقافٌ صريحٌ عندَ الإخفاءِ (clearInterval) وإعادةٌ عندَ الظهور —
     لا نبضةَ واحدةَ في الخلفية، لا مجرّدَ فحصٍ داخلَ النبضة */
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }
  function start() {
    if (timer) return;
    timer = setInterval(function () { try { render(); } catch (e) {} }, 600);
    try { render(); } catch (e) {}
  }
  function onVisibility() {
    if (document.hidden || document.visibilityState === 'hidden') stop(); else start();
  }
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', stop);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  window.FaseehMusicBar = { render: render, hide: function () { if (bar) bar.style.display = 'none'; } };
})();

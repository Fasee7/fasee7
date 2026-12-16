/* ============================================================
   فَصِيح — طَبَقَةُ الواجهةِ الإضافية (V5 UI Layer)
   تدمج: شاشة العمر • الحسابات • الموسيقى • القصص • الإملاء
   التحدي اليومي • الشهادات • لوحة الصدارة • الوضع الليلي
   ============================================================ */
(function () {
  'use strict';
  const A = window.FaseehAccounts, M = window.FaseehMusic, X = window.FaseehExtras, FQF = window.FaseehQuestionFactory;

  // ترحيلٌ لمرة واحدة (بند ٨): عند استبدال البنك النهائي (٤٨٢٦) يُصفَّر عدّادُ الأسئلةِ المُجابَةِ
  // مع الحفاظِ الكاملِ على الحساباتِ والنقاطِ والإعدادات.
  try {
    if (!localStorage.getItem('faseeh_bank_reset_4826_v1')) {
      // الكتابةُ في الملفاتِ الحقيقيةِ عبرَ A.get — نسخُ listِ المشتقَّةُ تُهْمَلُ (تدقيقُ #5)
      (A.list() || []).forEach(pr => { const real = A.get(pr.id); if (real) { real.seenQuestionIds = {}; real.seenAt = {}; real.srsQueue = []; } });
      A.update(() => {});
      localStorage.setItem('faseeh_bank_reset_4826_v1', '1');
    }
  } catch (e) {}

  /* ---------- أدوات ---------- */
  function el(html) {
    // تدقيقٌ حرج: firstChild كان يُسقِطُ كلَّ جذرٍ بعدَ الأوّل (قالبٌ ذو جذرين ⇒ زرٌّ مفقود ⇒ TypeError).
    // الآن: جذرٌ واحد ⇒ العنصرُ نفسُه (السلوكُ القديم)، وأكثرُ من جذرٍ ⇒ قطعةٌ تحملُ الأبناءَ كلَّهم.
    const t = document.createElement('template');
    t.innerHTML = String(html == null ? '' : html).trim();
    const kids = t.content.children;
    if (kids.length <= 1) return t.content.firstElementChild || t.content.firstChild;
    return t.content;
  }
  const OPT_LETTERS = ['أ', 'ب', 'ج', 'د', 'ه', 'و'];
  function stripBakedLetter(t){ return String(t || '').replace(/^\s*[\u0621-\u064A]\)\s*/, ''); }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  /* ---------- الوضع الليلي ---------- */
  function applyTheme(theme) {
    document.documentElement.classList.toggle('night', theme === 'night');
    if (window.FaseehApplyKbTheme) try { window.FaseehApplyKbTheme(); } catch(e){}
  }
  function toggleNight() {
    const p = A.active();
    const next = p.theme === 'night' ? 'light' : 'night';
    A.update(prof => { prof.theme = next; });
    applyTheme(next);
    const btn = document.getElementById('nightToggleBtn');
    if (btn) btn.textContent = next === 'night' ? '☀️' : '🌙';
    toast(next === 'night' ? '🌙 تم تفعيل الوضع الليلي' : '☀️ تم تفعيل الوضع النهاري');
  }

  /* ============================================================
     شاشة اختيار المرحلة العمرية (١٣+ فقط) — قبل البدء
     ============================================================ */
  /* أيقوناتُ المراحلِ العُمْرِيَّةِ: SVG مضمَّنٌ بدل الإيموجي — لا يعتمدُ على خطِّ إيموجي في الجهازِ
     (كانَ 🌱 U+1F331 و📚 U+1F4DA يظهرانِ مربّعًا فارغًا حينَ لا يغطّيهما خطُّ النظام). */
  var AGE_ICONS = {
    t13: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a10 10 0 1 0 20 0"/><path d="M12 19a10 10 0 0 1 10 -10"/><path d="M2 9a10 10 0 0 1 10 10"/><path d="M12 4a9.7 9.7 0 0 1 2.99 7.5"/><path d="M9.01 11.5a9.7 9.7 0 0 1 2.99 -7.5"/></svg>',
    t18: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 9l-10 -4l-10 4l10 4l10 -4v6"/><path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4"/></svg>',
    t25: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M9 4m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M5 8h4"/><path d="M9 16h4"/><path d="M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041z"/><path d="M14 9l4 -1"/><path d="M16 16l3.923 -.98"/></svg>',
    tpro: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6l4 6l5 -4l-2 10h-14l-2 -10l5 4z"/></svg>'
  };

  function showOnboarding(prefill, onDone) {
    const ov = el(`<div class="onboard-overlay">
      <span class="onboard-badge">فَصِيح • للأعمار ١٣ فأكثر</span>
      <h1>أَهْلًا بِكَ فِي دَارِ الفَصَاحَة</h1>
      <p class="onboard-sub">اختر مرحلتك العُمْرِيّة لِنُنَاسِبَ لَكَ النُّصُوصَ وَالمَسَابِقَاتِ وَنَبْرَةَ المُحَادَثَة. (مُصمَّم للأعمار ١٣+ فقط.)</p>
      <div class="age-grid" id="ageGrid"></div>
      <button class="onboard-go" id="ageGo" disabled>ابدأ رحلتك اللغوية ⬅</button>
    </div>`);
    let sel = prefill || A.active().ageTier || 't13';
    const grid = ov.querySelector('#ageGrid');
    A.AGE_TIERS.forEach(t => {
      const c = el(`<div class="age-card ${t.id === sel ? 'sel' : ''}" data-id="${t.id}">
        <div class="ic">${AGE_ICONS[t.id] || AGE_ICONS.t13}</div>
        <div class="t">${t.label}</div><div class="d">${t.desc}</div></div>`);
      c.addEventListener('click', () => { sel = t.id; grid.querySelectorAll('.age-card').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); ov.querySelector('#ageGo').disabled = false; });
      // زرُّ البدءِ مفعَّلٌ ما دامتْ مرحلةٌ مختارةٌ سلفًا (تدقيقُ #20)
      if (sel) ov.querySelector('#ageGo').disabled = false;
      grid.appendChild(c);
    });
    ov.querySelector('#ageGo').addEventListener('click', () => {
      A.update(prof => { prof.ageTier = sel; });
      ov.remove();
      try { localStorage.setItem('faseeh_onboarded_v5', '1'); } catch (e) {}
      if (onDone) onDone(sel);
    });
    document.body.appendChild(ov);
  }

  /* ============================================================
     نافذة الحسابات المتعددة + النسخ الاحتياطي
     ============================================================ */
  function openAccounts() {
    const sheet = el(`<div class="v5-overlay"><div class="v5-sheet">
      <button class="v5-close">✕</button>
      <h2>👤 الحِسَابَات وَالنَّسْخ</h2>
      <p class="sub">حسابات مستقلة على جهازك + نسخة احتياطية على Google Drive (صفر إعدادات).</p>
      <div id="accList"></div>
      <div class="acc-row" id="accStats"></div>
      <button class="v5-btn gold" id="accNew">➕ إنشاء حساب جديد</button>
      <div id="accCreate" style="display:none;margin-top:10px;">
        <input class="v5-input" id="accName" placeholder="اسم الحساب" />
        <div class="avatar-grid" id="accAvatars"></div>
        <div id="accAge" style="margin:8px 0;font-size:12px;font-weight:800;color:var(--green-800);"></div>
        <button class="v5-btn green" id="accCreateGo">✅ إنشاء</button>
        <button class="v5-btn ghost" id="accCreateCancel">إلغاء</button>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;">
        <button class="v5-btn ghost" id="accBackup" style="flex:1;">☁️ نسخ احتياطي</button>
        <button class="v5-btn ghost" id="accRestore" style="flex:1;">📥 استعادة</button>
      </div>
      <input type="file" id="accFile" accept="application/json" style="display:none;" />
      <button class="v5-btn ghost" id="accFirebase" style="margin-top:8px;">🔥 إعداد المزامنة السحابية (Firebase)</button>
    </div></div>`);
    document.body.appendChild(sheet);
    const close = () => sheet.remove();
    sheet.querySelector('.v5-close').addEventListener('click', close);
    sheet.addEventListener('click', e => { if (e.target === sheet) close(); });

    function render() {
      const list = sheet.querySelector('#accList'); clear(list);
      A.list().forEach(p => {
        const c = el(`<div class="acc-card ${p.id === A.activeId() ? 'active' : ''}" data-id="${p.id}">
          <div class="acc-avatar">${p.avatar}</div>
          <div style="flex:1;">
            <div class="acc-name">${esc(p.name)}</div>
            <div class="acc-meta">${((A.AGE_TIERS.find(t => t.id === p.ageTier)) || A.AGE_TIERS[0] || { label: '—' }).label.split(' ')[0]} • ${p.id === A.activeId() ? 'نشط' : 'اضغط للتبديل'}</div>
          </div></div>`);
        c.addEventListener('click', () => { A.switch(p.id); const t = A.active().theme; applyTheme(t); render(); });
        list.appendChild(c);
      });
      const st = A.active().stats;
      sheet.querySelector('#accStats').innerHTML = `
        <div class="acc-mini"><b>${st.xp}</b><span>نقاط</span></div>
        <div class="acc-mini"><b>${st.bestStreak}</b><span>أطول سلسلة</span></div>
        <div class="acc-mini"><b>${A.active().certificates.length}</b><span>شهادات</span></div>`;
    }
    render();

    sheet.querySelector('#accNew').addEventListener('click', () => {
      sheet.querySelector('#accCreate').style.display = 'block';
      const ag = sheet.querySelector('#accAvatars'); clear(ag);
      let av = A.AVATARS[0];
      A.AVATARS.forEach(a => { const b = el(`<button class="avatar-pick ${a === av ? 'sel' : ''}">${a}</button>`); b.addEventListener('click', () => { av = a; ag.querySelectorAll('.avatar-pick').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); }); ag.appendChild(b); });
      const ae = sheet.querySelector('#accAge'); clear(ae);
      let at = 't13';
      A.AGE_TIERS.forEach(t => { const b = el(`<button class="music-btns mb ${t.id === at ? 'on' : ''}" style="margin:3px;">${t.label.split(' ')[0]}</button>`); b.addEventListener('click', () => { at = t.id; ae.querySelectorAll('.mb').forEach(x => x.classList.remove('on')); b.classList.add('on'); }); ae.appendChild(b); });
      sheet.querySelector('#accCreateGo').onclick = () => { const n = sheet.querySelector('#accName').value.trim() || 'لاعب فصيح'; A.create(n, av, at); applyTheme(A.active().theme); render(); sheet.querySelector('#accCreate').style.display = 'none'; };
      sheet.querySelector('#accCreateCancel').onclick = () => sheet.querySelector('#accCreate').style.display = 'none';
    });

    sheet.querySelector('#accBackup').addEventListener('click', () => {
      const r = window.FaseehBackup.backup();
      if (r.method === 'file') toast('📥 تم تنزيل ملف النسخة الاحتياطية');
      else if (r.method === 'drive') toast('☁️ اختر مكان الحفظ على Drive…');
      // نتيجة Drive تظهر عبر window.onDriveBackupDone
    });
    sheet.querySelector('#accRestore').addEventListener('click', () => {
      if (window.FaseehBackup.isAndroidBridge() && window.AndroidBridge.openDocument) {
        const r = window.FaseehBackup.restore();
        if (r.method === 'drive') toast('☁️ اختر ملف النسخة من Drive…');
      } else {
        sheet.querySelector('#accFile').click();
      }
    });
    sheet.querySelector('#accFile').addEventListener('change', async e => {
      const f = e.target.files[0]; if (!f) return;
      const r = await window.FaseehBackup.restoreFromFile(f);
      if (r.ok) { applyTheme(A.active().theme); toast('✅ تم استيراد الحساب'); render(); }
      else toast('❌ ' + (r.error || 'تعذّر الاستيراد'));
    });
    sheet.querySelector('#accFirebase').addEventListener('click', () => openFirebaseCfg(sheet));
  }

  function openFirebaseCfg(parent) {
    const sheet = el(`<div class="v5-overlay"><div class="v5-sheet firebase-cfg">
      <button class="v5-close">✕</button>
      <h2>🔥 إعداد Firebase</h2>
      <p class="sub">أدخل بيانات مشروعك (مجانًا) لتفعيل تسجيل الدخول وFirestore وقائمة الصدارة السحابية. بدون إعداد يبقى التطبيق محليًّا بالكامل.</p>
      <input class="v5-input" id="fbKey" placeholder="Firebase API Key" />
      <input class="v5-input" id="fbProj" placeholder="Project ID (مثال: faseeh-app)" />
      <input class="v5-input" id="fbAuth" placeholder="رابط تسجيل الدخول (اختياري)" />
      <button class="v5-btn green" id="fbSave">💾 حفظ الإعدادات</button>
      <p class="sub" style="margin-top:10px;">📖 راجع <b>google-play-kit/دليل-firebase.md</b> لخطوات الإنشاء المجاني.</p>
    </div></div>`);
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', () => sheet.remove());
    const cfg = window.FaseehCloud.cfg || {};
    sheet.querySelector('#fbKey').value = cfg.apiKey || '';
    sheet.querySelector('#fbProj').value = cfg.projectId || '';
    sheet.querySelector('#fbAuth').value = cfg.authUrl || '';
    sheet.querySelector('#fbSave').addEventListener('click', () => {
      window.FaseehCloud.saveConfig({ apiKey: sheet.querySelector('#fbKey').value.trim(), projectId: sheet.querySelector('#fbProj').value.trim(), authUrl: sheet.querySelector('#fbAuth').value.trim() });
      toast(window.FaseehCloud.isConfigured() ? '✅ تم حفظ إعدادات Firebase' : '⚠️ أدخل المفتاح ومعرّف المشروع');
      setTimeout(() => sheet.remove(), 900);
    });
  }

  /* ============================================================
     درج الموسيقى (٣ أنماط + موسيقتي)
     ============================================================ */
  function openMusic() {
    const sheet = el(`<div class="v5-overlay"><div class="v5-sheet">
      <button class="v5-close">✕</button>
      <h2>🎵 مَشْغِّلُ المُوسِيقَى</h2>
      <p class="sub">١٢ مقطوعةً حقيقيةً مختارةً بعناية (من ١:٤٥ إلى ٤:٢٥ دقيقة) — حماسية • هادئة • طربية • صوفية • أندلسية • خليجية. رخصة حرة للاستخدام التجاري بلا إسناد (Mixkit).</p>
      <div class="music-tabs" id="musicTabs"></div>
      <div class="track-list" id="trackList"></div>
      <div class="music-ctrl">
        <button id="mPrev">⏮</button>
        <button id="mPlay">⏯</button>
        <button id="mNext">⏭</button>
        <input type="range" min="0" max="1" step="0.01" value="${M.volume}" id="mVol" />
      </div>
      <div class="music-btns">
        <button class="mb ${M.loop ? 'on' : ''}" id="mLoop">🔁 تكرار</button>
        <button class="mb ${M.shuffle ? 'on' : ''}" id="mShuffle">🔀 عشوائي</button>
        <button class="mb" id="mStop">⏹ إيقاف</button>
      </div>
      <div style="margin-top:14px;background:var(--paper2);border:1.5px solid var(--line);border-radius:14px;padding:12px;">
        <div style="font-weight:900;font-size:13px;margin-bottom:6px;">🎤 موسيقتي (ملفاتك الخاصة)</div>
        <p class="sub" style="margin:0 0 8px;">أضف أغانيك المفضلة (أم كلثوم، فضل شاكر...) لتعمل في الخلفية.</p>
        <input type="file" id="myMusic" accept="audio/*" multiple style="font-size:11px;" />
        <div id="myMusicList" style="margin-top:8px;"></div>
      </div>
      <div class="music-note">روابط رسمية: <a href="${M.officialLinks().youtube}" target="_blank" rel="noopener">YouTube</a> • <a href="${M.officialLinks().anghami}" target="_blank" rel="noopener">Anghami</a></div>
    </div></div>`);
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', () => sheet.remove());
    sheet.addEventListener('click', e => { if (e.target === sheet) sheet.remove(); });

    const catKeys = Object.keys(M.CATS);
    const tabs = sheet.querySelector('#musicTabs');
    function drawTabs(active) {
      clear(tabs);
      catKeys.forEach(k => {
        const b = el(`<button class="music-tab ${k === active ? 'active' : ''}" style="${k === active ? 'background:' + M.CATS[k].color : ''}">${M.CATS[k].label}</button>`);
        b.addEventListener('click', () => { drawTabs(k); drawTracks(k); });
        tabs.appendChild(b);
      });
    }
    function drawTracks(cat) {
      const list = sheet.querySelector('#trackList'); clear(list);
      M.TRACKS.filter(t => t.cat === cat).forEach(t => {
        const cur = M.current && M.mode === 'builtin' && M.current.id === t.id;
        const row = el(`<div class="track-item ${cur ? 'playing' : ''}">
          <button class="track-play">${cur && M.status().playing ? '⏸' : '▶'}</button>
          <div class="track-info"><b>${t.name}</b></div></div>`);
        row.querySelector('.track-play').addEventListener('click', () => { M.play(t.id); drawTracks(cat); });
        list.appendChild(row);
      });
    }
    drawTabs('hama'); drawTracks('hama');

    sheet.querySelector('#mPrev').addEventListener('click', () => M.prev());
    sheet.querySelector('#mNext').addEventListener('click', () => M.next());
    sheet.querySelector('#mPlay').addEventListener('click', () => M.togglePlay());
    sheet.querySelector('#mVol').addEventListener('input', e => M.setVolume(+e.target.value));
    sheet.querySelector('#mLoop').addEventListener('click', e => { M.setLoop(!M.loop); e.target.classList.toggle('on', M.loop); });
    sheet.querySelector('#mShuffle').addEventListener('click', e => { M.setShuffle(!M.shuffle); e.target.classList.toggle('on', M.shuffle); });
    sheet.querySelector('#mStop').addEventListener('click', () => M.stop());
    sheet.querySelector('#myMusic').addEventListener('change', e => {
      const n = M.addLocalFiles(e.target.files);
      const ml = sheet.querySelector('#myMusicList');
      M.userTracks.forEach((t, i) => { const r = el(`<div class="track-item"><button class="track-play">▶</button><div class="track-info"><b>${esc(t.name)}</b><span>موسيقتي</span></div></div>`); r.querySelector('.track-play').addEventListener('click', () => M.playUser(i)); ml.appendChild(r); });
      if (n) toast('🎤 تمت إضافة ' + n + ' ملفًا');
    });
    M.onState = () => { const cur = M.current && M.mode === 'builtin' ? M.TRACKS.find(t => t.id === M.current.id) : null; if (cur) drawTracks(cur.cat); };
  }

  /* ============================================================
     القصص والمقامات المصوّرة
     ============================================================ */
  function renderStories() {
    const root = document.getElementById('screen-stories');
    if (!root) return;
    /* قارئُ القصصِ المسموعةِ (٥٫٢٨): يستولي على الشاشةِ فقط إذا وصلَ stories.json — وإلا تبقى الشاشةُ الحاليةُ */
    if (window.FaseehStoriesV2 && FaseehStoriesV2.takeover(root, renderStories._cat)) return;
    clear(root);
    let curCat = renderStories._cat || 'all';
    const CATS = [
      { id:'all', label:'الكل', icon:'📚' },
      { id:'novelty', label:'نوادر الأدب', icon:'📜' },
      { id:'poetry', label:'أشعار', icon:'🪶' },
      { id:'fun', label:'قصص مُسلِّية', icon:'🎭' },
      { id:'classic', label:'كلاسيك مصوّر', icon:'🏛' }
    ];
    const chips = el(`<div class="story-cats" id="storyCats">${CATS.map(c =>
      `<button class="story-cat ${c.id === curCat ? 'on' : ''}" data-cat="${c.id}">${c.icon} ${c.label}</button>`).join('')}</div>`);
    root.appendChild(chips);
    chips.querySelectorAll('.story-cat').forEach(b => b.addEventListener('click', () => {
      renderStories._cat = b.dataset.cat;
      FaseehGames.Audio.play('tap');
      renderStories();
    }));
    const list = X.STORIES.filter(s => curCat === 'all' || s.cat === curCat);
    const head = el(`<div class="section-title" style="margin-top:8px;"><span>📖 القصصُ والمقاماتُ الأدبية (${list.length} من ${X.STORIES.length})</span></div>`);
    root.appendChild(head);
    list.forEach(s => {
      const cover = s.img
        ? `<img src="${s.img}" alt="${esc(s.title)}" />`
        : `<div class="story-cover g-${s.cat || 'classic'}"><span>${s.emoji || '📖'}</span></div>`;
      const card = el(`<div class="story-card">
        ${cover}
        <div class="sc-body"><h3>${esc(s.title)}</h3><p>${esc(s.intro)}</p></div></div>`);
      card.addEventListener('click', () => openStory(s));
      root.appendChild(card);
    });
  }
  window.FaseehRenderStories = renderStories;
  function openStory(s) {
    let i = 0, score = 0;
    function frame() {
      const sc = s.scenes[i];
      const sheet = el(`<div class="v5-overlay"><div class="v5-sheet">
        <button class="v5-close">✕</button>
        <h2>${esc(s.title)} — ${i + 1}/${s.scenes.length}</h2>
        <div class="story-scene">${s.img ? `<img src="${s.img}" alt="" />` : `<div class="story-cover g-${s.cat || 'classic'}"><span>${s.emoji || '📖'}</span></div>`}</div>
        <div class="story-q">
          <div class="pq">${esc(sc.text)}</div>
          <div class="pq" style="color:var(--gold-dark)">${esc(sc.question)}</div>
          ${sc.choices.map((c, ci) => `<button class="story-opt" data-ci="${ci}">${['أ', 'ب', 'ج', 'د'][ci]}) ${esc(c)}</button>`).join('')}
        </div>
        <div id="storyFB"></div>
      </div></div>`);
      document.body.appendChild(sheet);
      sheet.querySelector('.v5-close').addEventListener('click', () => sheet.remove());
      sheet.addEventListener('click', e => { if (e.target === sheet) sheet.remove(); });
      sheet.querySelectorAll('.story-opt').forEach(b => b.addEventListener('click', () => {
        if (sheet.querySelector('.story-opt.ok')) return;
        const ci = +b.dataset.ci;
        if (ci === sc.answer) { b.classList.add('ok'); score++; X.speak(sc.explain); }
        else { b.classList.add('bad'); sheet.querySelector(`.story-opt[data-ci="${sc.answer}"]`).classList.add('ok'); }
        const fb = sheet.querySelector('#storyFB');
        fb.innerHTML = `<div style="font-size:12px;font-weight:800;padding:8px 11px;border-radius:10px;background:${ci === sc.answer ? 'var(--correct-bg)' : 'var(--red-bg)'};color:var(--ink);line-height:1.7;">${esc(sc.explain)}</div>
          <button class="v5-btn gold" style="margin-top:9px;">${i + 1 < s.scenes.length ? 'المشهد التالي ⬅' : 'إنهاء القصة 🏁'}</button>`;
        fb.querySelector('button').addEventListener('click', () => { sheet.remove(); i++; if (i < s.scenes.length) frame(); else finishStory(s, score); });
      }));
    }
    frame();
  }
  function finishStory(s, score) {
    const pct = Math.round(score / s.scenes.length * 100);
    const sheet = el(`<div class="v5-overlay"><div class="v5-sheet">
      <button class="v5-close">✕</button><h2>🏆 ${esc(s.title)}</h2>
      <p class="sub">أكملتَ القصة بنسبة ${pct}%. أضيفت نقاطُ بيان إلى حسابك.</p>
      <div class="acc-row"><div class="acc-mini"><b>+${score * 20}</b><span>نقاط</span></div><div class="acc-mini"><b>${pct}%</b><span>الإتقان</span></div></div>
      <button class="v5-btn green" id="storyOk">رائع!</button></div></div>`);
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', () => sheet.remove());
    A.update(p => { p.stats.xp += score * 20; p.stats.gamesPlayed++; });
    sheet.querySelector('#storyOk').addEventListener('click', () => sheet.remove());
  }

  /* ============================================================
     الإملاء الصوتي
     ============================================================ */
  function openDictation() {
    const sheet = el(`<div class="v5-overlay"><div class="v5-sheet">
      <button class="v5-close">✕</button><h2>🎧 الإملاء الصوتي</h2>
      <p class="sub">استمع ثم اكتب الكلمة/الجملة بدقّة (الهمزة، التاء المربوطة، التشكيل).</p>
      <div id="dictBody"></div></div></div>`);
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', () => sheet.remove());
    sheet.addEventListener('click', e => { if (e.target === sheet) sheet.remove(); });
    let idx = 0;
    const items = X.DICTATION_WORDS.concat(X.DICTATION_SENTENCES);
    function norm(s) { return (s || '').replace(/[ً-ْ\s]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي'); }
    function draw() {
      const body = sheet.querySelector('#dictBody'); clear(body);
      const it = items[idx % items.length];
      const isSentence = it.indexOf(' ') >= 0;
      const card = el(`<div class="dict-card">
        <button class="track-play" id="dListen" style="width:100%;border-radius:11px;margin-bottom:8px;font-size:14px;">🔊 استمع (عادي)</button>
        <button class="track-play" id="dSlow" style="width:100%;border-radius:11px;margin-bottom:10px;font-size:13px;background:var(--green-700);">🐢 استمع ببطء</button>
        ${isSentence ? `<div class="dict-word" style="font-size:20px;">(جملة)</div>` : `<div class="dict-word">؟؟؟</div>`}
        <input class="dict-input" id="dInput" placeholder="اكتب هنا..." dir="rtl" />
        <button class="v5-btn gold" id="dCheck" style="margin-top:10px;">✅ تحقّق</button>
        <div id="dGrade" class="dict-grade"></div>
        <button class="v5-btn ghost" id="dNext" style="margin-top:6px;">التالي ⬅</button>
      </div>`);
      body.appendChild(card);
      card.querySelector('#dListen').addEventListener('click', () => X.speak(it, 0.95));
      card.querySelector('#dSlow').addEventListener('click', () => X.speak(it, 0.55));
      card.querySelector('#dCheck').addEventListener('click', () => {
        const v = card.querySelector('#dInput').value;
        const ok = norm(v) === norm(it);
        const grade = card.querySelector('#dGrade');
        if (ok) { A.update(p => { p.stats.xp += 15; }); grade.style.color = 'var(--correct)'; grade.textContent = '✅ إملاء صحيح! +١٥ نقطة'; X.speak('أحسنت، إملاء صحيح'); }
        else { grade.style.color = 'var(--red)'; grade.innerHTML = '❌ الصواب: <b>' + esc(it) + '</b><br>انتبه للهمزة والتاء المربوطة والتشكيل.'; A.recordResult('imla', 'dict_' + idx, false, null, it); }
      });
      card.querySelector('#dNext').addEventListener('click', () => { idx++; draw(); });
    }
    draw();
  }

  /* ============================================================
     التحدي اليومي
     ============================================================ */
  function openDaily() {
    const chal = X.getDailyChallenge();
    const sheet = el(`<div class="v5-overlay"><div class="v5-sheet">
      <button class="v5-close">✕</button><h2>🔥 التحدي اليومي</h2>
      <p class="sub">${chal.date} — ٣ أسئلة من علوم العربية المختلفة. أكملها للحفاظ على سلسلتك!</p>
      <div id="dailyBody"></div></div></div>`);
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', () => sheet.remove());
    sheet.addEventListener('click', e => { if (e.target === sheet) sheet.remove(); });
    // بوابةُ اليومِ المنتهي: التحديُ المُنجَزُ لا يُكرَّرُ ولا تُمنَحُ نقاطُهُ مرَّةً ثانيةً — تُعرَضُ النتيجةُ السابقةُ مع قصِّ النقاطِ إلى [0, الكلِّ]
    // (الاكتشافُ للمدقِّقِ المستقلِّ، وتنفيذُ الشاشةِ متبنًّى من شجرةِ التدقيقِ 5.19 — الجولةُ السادسةُ)
    if (chal.done) {
      const prev = A.active();
      const total = Array.isArray(chal.questions) ? chal.questions.length : 0;
      const prevScore = Math.max(0, Math.min(Number(chal.score) || 0, total));
      const streak = (prev.daily && Number(prev.daily.streak)) || 0;
      const done = el(`<div class="cert-wrap"><h2 style="color:var(--green-800)">✅ أنجزتَ تحدي اليوم</h2>
        <p class="sub">عُدْ غدًا لتحدٍّ جديد. إعادةُ اللعبِ لا تُضيفُ نقاطًا ولا تُغيّرُ سلسلتك.</p>
        <div class="acc-row"><div class="acc-mini"><b dir="ltr">${prevScore}/${total}</b><span>صحيح</span></div><div class="acc-mini"><b dir="ltr">${streak}</b><span>سلسلة أيام</span></div></div>
        <button class="v5-btn green" id="dDone">تم</button></div>`);
      sheet.querySelector('#dailyBody').appendChild(done);
      done.querySelector('#dDone').addEventListener('click', () => sheet.remove());
      return;
    }
    let qi = 0, score = 0;
    // مجموعةٌ واحدةٌ تضمُّ المعرّفاتِ وبصماتِ النصوصِ معًا (seenPrompts) — كان getSeen يرى المعرّفاتِ فقط
    const seenD = (A.getSeenSet ? A.getSeenSet() : new Set(A.getSeen('daily')));
    const qs = chal.questions.map((id, i) => {
      const g = chal.gameIds[i];
      const pool = FQF.buildPool(g);
      // لا يُعرَضُ سؤالٌ عُرضَ من قبل — يُستبدَلُ بغيرِ معروضٍ من البركةِ نفسها
      const notSeen = q => !seenD.has(q.id) && !(A.promptKey && seenD.has(A.promptKey(q)));
      return pool.find(q => q.id === id && notSeen(q)) || pool.find(notSeen) || pool.find(q => q.id === id) || pool[0];
    }).filter(Boolean);
    if (!qs.length) {
      // حمايةٌ أخيرة: لا 0/0 ولا NaN أبدًا — رسالةٌ واضحةٌ (تدقيقُ #1 الحرج)
      sheet.querySelector('#dailyBody').innerHTML = '<div style="text-align:center;padding:26px 8px;font-size:14.5px;font-weight:800;color:var(--muted);">تعذَّرَ تحميلُ أسئلةِ اليوم — أعدْ فتحَ التحدي لاحقًا 🔄</div>';
      return;
    }
    function draw() {
      const body = sheet.querySelector('#dailyBody'); clear(body);
      if (qi >= qs.length) { finish(); return; }
      const q = qs[qi];
      const opts = q.options || [];
      const div = el(`<div class="story-q"><div class="pq"><span dir="ltr">${qi + 1}/${qs.length}</span>: ${esc(q.prompt)}</div>
        ${opts.map((o, i) => `<button class="story-opt" data-i="${i}"><b>${OPT_LETTERS[i] || ''}</b> ${esc(stripBakedLetter(o))}</button>`).join('')}</div>`);
      body.appendChild(div);
      div.querySelectorAll('.story-opt').forEach(b => b.addEventListener('click', () => {
        if (div.querySelector('.story-opt.ok')) return;
        const i = +b.dataset.i;
        const ok = i === (typeof q.answer === 'number' ? q.answer : -1);
        if (ok) { b.classList.add('ok'); score++; } else { b.classList.add('bad'); if (opts[q.answer]) div.querySelector(`.story-opt[data-i="${q.answer}"]`).classList.add('ok'); }
        A.markSeen('daily', q.id, A.promptKey ? A.promptKey(q) : null);
        const fb = el(`<div class="story-fb"><div style="font-size:12px;font-weight:800;padding:8px 11px;border-radius:10px;background:${ok ? 'var(--correct-bg)' : 'var(--red-bg)'};margin-top:8px;line-height:1.7;">${esc(q.explain || '')}</div>
          <button class="v5-btn gold" style="margin-top:9px;">${qi + 1 < qs.length ? 'التالي ⬅' : 'عرض النتيجة 🏁'}</button></div>`);
        body.appendChild(fb);
        fb.querySelector('button').addEventListener('click', () => { qi++; draw(); });
      }));
    }
    function finish() {
      const streak = X.recordDaily(score);
      const pct = qs.length ? Math.round(score / qs.length * 100) : 0; // لا NaN أبدًا (تدقيقُ #1)
      const div = el(`<div class="cert-wrap"><h2 style="color:var(--green-800)">🔥 نتيجة التحدي</h2>
        <div class="acc-row"><div class="acc-mini"><b>${score}/${qs.length}</b><span>صحيح</span></div><div class="acc-mini"><b>${streak}</b><span>سلسلة أيام</span></div></div>
        <button class="v5-btn green" id="dClose">تم</button></div>`);
      sheet.querySelector('#dailyBody').appendChild(div);
      A.update(p => { p.stats.xp += score * 25; });
      div.querySelector('#dClose').addEventListener('click', () => sheet.remove());
    }
    draw();
  }

  /* ============================================================
     شهادات الإتمام
     ============================================================ */
  function openCertificates() {
    const p = A.active();
    const sheet = el(`<div class="v5-overlay"><div class="v5-sheet">
      <button class="v5-close">✕</button><h2>🏆 شهادات الإتمام</h2>
      <p class="sub">أنشئ شهادة باسمك ومقامك الحالي لتنزيلها أو مشاركتها.</p>
      <button class="v5-btn gold" id="genCert">🎨 توليد شهادة بمقامي الحالي</button>
      <div id="certView" class="cert-wrap" style="margin-top:12px;"></div>
      <div class="section-title" style="margin-top:14px;"><span>سجل شهاداتك (${p.certificates.length})</span></div>
      <div id="certLog"></div>
    </div></div>`);
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', () => sheet.remove());
    sheet.addEventListener('click', e => { if (e.target === sheet) sheet.remove(); });
    const rank = X.rankFor(p.stats.xp);
    sheet.querySelector('#genCert').addEventListener('click', () => {
      const canvas = X.renderCertificateCanvas(p, { gameTitle: 'ميدان علوم العربية', rank, score: Math.max(60, Math.round((p.stats.xp) / 40)) });
      const view = sheet.querySelector('#certView'); clear(view);
      view.appendChild(canvas);
      const acts = el(`<div class="cert-actions">
        <button class="v5-btn green" id="dlCert">⬇️ تنزيل PNG</button>
        <button class="v5-btn ghost" id="shCert">📤 مشاركة</button></div>`);
      view.appendChild(acts);
      acts.querySelector('#dlCert').addEventListener('click', () => { const a = document.createElement('a'); a.href = canvas.toDataURL('image/png'); a.download = 'faseeh-cert-' + p.name + '.png'; a.click(); });
      acts.querySelector('#shCert').addEventListener('click', () => { canvas.toBlob(b => { if (navigator.share) navigator.share({ files: [new File([b], 'faseeh.png', { type: 'image/png' })] }).catch(() => {}); else toast('المشاركة غير مدعومة هنا'); }); });
      A.addCertificate({ gameTitle: 'ميدان علوم العربية', rank, score: Math.max(60, Math.round(p.stats.xp / 40)) });
      renderLog();
    });
    function renderLog() {
      const log = sheet.querySelector('#certLog'); clear(log);
      p.certificates.slice().reverse().forEach(c => { const r = el(`<div class="lb-row"><span class="av">🏆</span><span class="nm">${esc(c.gameTitle)}</span><span class="sc">${esc(c.rank)}</span></div>`); log.appendChild(r); });
    }
    renderLog();
  }

  /* ============================================================
     لوحة الصدارة
     ============================================================ */
  function openLeaderboard() {
    const sheet = el(`<div class="v5-overlay"><div class="v5-sheet">
      <button class="v5-close">✕</button><h2>🏅 لوحة الصدارة</h2>
      <p class="sub">الحسابات المحلية على جهازك${window.FaseehCloud.isConfigured() ? ' + السحابة (Firebase)' : ''}.</p>
      <div id="lbLocal"></div>
      <div id="lbCloud" style="margin-top:10px;"></div>
    </div></div>`);
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', () => sheet.remove());
    sheet.addEventListener('click', e => { if (e.target === sheet) sheet.remove(); });
    const local = X.localLeaderboard();
    sheet.querySelector('#lbLocal').innerHTML = '<div class="section-title"><span>📱 الحسابات المحلية</span></div>' +
      local.map((r, i) => `<div class="lb-row"><span class="rk">${i + 1}</span><span class="av">${r.avatar}</span><span class="nm">${esc(r.name)}</span><span class="sc">${r.score} 🪙</span></div>`).join('');
    if (window.FaseehCloud.isConfigured()) {
      window.FaseehCloud.getLeaderboard().then(cloud => {
        sheet.querySelector('#lbCloud').innerHTML = '<div class="section-title"><span>☁️ السحابة</span></div>' +
          (cloud.length ? cloud.map((r, i) => `<div class="lb-row"><span class="rk">${i + 1}</span><span class="av">${r.avatar}</span><span class="nm">${esc(r.name)}</span><span class="sc">${r.score}</span></div>`).join('') : '<p class="sub">لا توجد نتائج سحابية بعد.</p>');
      });
    }
  }

  /* ============================================================
     لمحة عن التطبيق + بيانات المطوّر
     ============================================================ */
  function openAbout() {
    const sheet = el(`<div class="v5-overlay"><div class="v5-sheet about-sheet">
      <button class="v5-close">✕</button>
      <div class="about-hero"><span class="ah-logo">ف</span><div><b>فصيح</b><small id="aboutVer">الإصدار <span data-app-ver></span></small></div></div>
      <p class="sub">رفيقك الذكي لإتقان العربية الفصحى: محادثة حيّة بالذكاء الاصطناعي، ${(window.FaseehCounts ? FaseehCounts.ar(FaseehCounts.games() || 0) : '')} لعبةً و${(window.FaseehCounts ? FaseehCounts.ar(FaseehCounts.questions() || 0) : '')} سؤالًا محقَّقًا بلا تكرار، قراءة مشكولة بنطق ملوَّن، قصص وأدب، إملاء صوتي، حسابات ونسخ احتياطي، موسيقى مقامات، تحدٍّ يومي ووضع ليلي.</p>
      <div class="section-title"><span>👤 المطوّر</span></div>
      <div class="dev-card">
        <div class="dev-name">دكتور حماده سعد</div>
        <div class="dev-row"><span>📞 الهاتف</span><a href="tel:01068457205">01068457205</a></div>
        <div class="dev-row"><span>🌐 فيسبوك</span><a href="https://www.facebook.com/HaMaDaSaaDmedoo" target="_blank" rel="noopener">HaMaDaSaaDmedoo</a></div>
      </div>
      <div class="section-title"><span>🔄 التحديثات</span></div>
      <div class="dev-links" style="margin-top:8px;">
        <button class="v5-btn gold" id="updCheck">🔄 تحقّقْ من التحديثات الآن</button>
      </div>
      <div class="dev-links">
        <a class="v5-btn green" href="https://wa.me/201068457205?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D0%8C%20%D8%A3%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%D9%85%D8%B9%D9%83%D9%85%20%D9%85%D9%86%20%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%20%D9%81%D8%B5%D9%8A%D8%AD" target="_blank" rel="noopener">💬 راسل المطوّر على واتساب</a>
        <a class="v5-btn gold" href="https://www.facebook.com/HaMaDaSaaDmedoo" target="_blank" rel="noopener">🌐 صفحة فيسبوك</a>
        <a class="v5-btn green" href="privacy.html" target="_blank" rel="noopener">🔒 سياسة الخصوصية</a>
      </div>
      <p class="sub" style="text-align:center;margin-top:12px;">صُنع بحبٍ لخدمة لغة الضاد 🌿</p>
    </div></div>`);
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', () => sheet.remove());
    sheet.addEventListener('click', e => { if (e.target === sheet) sheet.remove(); });
    try {
      const av = (window.FaseehUpdate && FaseehUpdate.appVersion());
      if (av && av.name) sheet.querySelector('#aboutVer').textContent = 'الإصدار ' + av.name;
      sheet.querySelector('#updCheck').addEventListener('click', () => {
        FaseehUpdate.check(true);
      });
    } catch (e) {}
  }

  /* ============================================================
     دمج الواجهة مع الصفحة الرئيسية والتنقل
     ============================================================ */
  function injectHomeExtras() {
    const home = document.getElementById('screen-home');
    if (!home) return;
    const anchor = home.querySelector('.stats-strip');
    if (!anchor || home.querySelector('#v5HomeExtras')) return;
    const wrap = el(`<div id="v5HomeExtras">
      <div class="daily-banner" id="dailyBanner">
        <div><div class="db-t">🔥 التحدي اليومي</div><div class="db-s" id="dailySub">حافظ على سلسلتك اليومية!</div></div>
        <button class="db-btn" id="dailyBtn">ابدأ</button>
      </div>
      <div class="home-extra-grid">
        <div class="home-extra" data-act="dictation"><div class="he-ic">🎧</div><div class="he-t">الإملاء الصوتي</div><div class="he-d">استمع واكتب بدقّة</div></div>
        <div class="home-extra" data-act="certificates"><div class="he-ic">🏆</div><div class="he-t">الشهادات</div><div class="he-d">وثيقة إنجازك</div></div>
        <div class="home-extra" data-act="leaderboard"><div class="he-ic">🏅</div><div class="he-t">لوحة الصدارة</div><div class="he-d">التنافس والإنجاز</div></div>
      </div>
    </div>`);
    home.insertBefore(wrap, anchor);
    wrap.querySelector('#dailyBtn').addEventListener('click', openDaily);
    wrap.querySelector('#dailyBanner').addEventListener('click', e => { if (e.target.id !== 'dailyBtn') openDaily(); });
    wrap.querySelectorAll('.home-extra').forEach(c => c.addEventListener('click', () => {
      const act = c.dataset.act;
      if (act === 'dictation') openDictation();
      else if (act === 'certificates') openCertificates();
      else if (act === 'leaderboard') openLeaderboard();
    }));
    // تحديث نص التحدي اليومي
    const p = A.active();
    const sub = wrap.querySelector('#dailySub');
    if (p.daily.lastChallenge && p.daily.lastChallenge.done) sub.textContent = 'أحسنت! سلسلتك: ' + (p.daily.streak || 0) + ' يوم';
    else sub.textContent = 'سلسلتك: ' + (p.daily.streak || 0) + ' يوم — أكمل التحدي!';
  }

  function ensureScreen(name) {
    if (document.getElementById('screen-' + name)) return;
    const main = document.getElementById('mainScroll');
    const sec = el(`<section class="screen" id="screen-${name}"></section>`);
    main.insertBefore(sec, main.querySelector('.bottom-nav') ? document.querySelector('.bottom-nav') : null);
    if (name === 'stories') renderStories();
  }

  function addNavAndHeader() {
    // شاشة القصص في التنقل
    const nav = document.querySelector('.bottom-nav');
    if (nav && !nav.querySelector('[data-screen="stories"]')) {
      const b = el(`<button class="nav-item" data-screen="stories">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        <span>القصص</span></button>`);
      nav.insertBefore(b, nav.lastElementChild);
      ensureScreen('stories');
    }
    // أزرار الترويسة
    const hdr = document.querySelector('.app-header > div:last-child');
    if (hdr && !document.getElementById('nightToggleBtn')) {
      const acc = el(`<button class="hdr-btn" id="accBtn" title="الحسابات" aria-label="الحسابات">👤</button>`);
      const music = el(`<button class="hdr-btn" id="musicBtn" title="الموسيقى" aria-label="الموسيقى">🎵</button>`);
      const night = el(`<button class="hdr-btn" id="nightToggleBtn" title="الوضع الليلي" aria-label="الوضع الليلي">🌙</button>`);
      const about = el(`<button class="hdr-btn" id="aboutBtn" title="لمحة عن التطبيق والمطوّر" aria-label="لمحة عن التطبيق والمطوّر">ℹ️</button>`);
      hdr.insertBefore(acc, hdr.firstChild);
      hdr.insertBefore(music, hdr.firstChild);
      hdr.insertBefore(night, hdr.firstChild);
      hdr.insertBefore(about, hdr.firstChild);
      acc.addEventListener('click', openAccounts);
      music.addEventListener('click', openMusic);
      night.addEventListener('click', toggleNight);
      about.addEventListener('click', openAbout);
      night.textContent = A.active().theme === 'night' ? '☀️' : '🌙';
    }
  }

  /* ---------- التهيئة ---------- */
  function init() {
    applyTheme(A.active().theme);
    addNavAndHeader();
    injectHomeExtras();
    M.init(A.active().music.volume, A.active().music.loop, A.active().music.shuffle);
    // استدعاءات جسر Android (SAF) للنسخ الاحتياطي على Drive
    window.onDriveBackupDone = (ok) => toast(ok ? '☁️ تم حفظ النسخة على Drive بنجاح' : 'تعذّر الحفظ على Drive');
    window.onDriveRestore = (json) => {
      if (json && json.trim()) {
        const r = A.importSnapshot(json);
        if (r.ok) { applyTheme(A.active().theme); toast('✅ تم استيراد الحساب من Drive'); }
        else toast('❌ ' + (r.error || 'ملف غير صالح'));
      } else { toast('❌ لم يُختر ملف صالح'); }
    };
    // عند تبديل الحساب يُعاد رسم الرئيسية
    A.onChange(() => { injectHomeExtras(); applyTheme(A.active().theme); const n = document.getElementById('nightToggleBtn'); if (n) n.textContent = A.active().theme === 'night' ? '☀️' : '🌙'; if (window.FaseehGamesState) window.FaseehGamesState.reload(); }); // عزلُ الحالةِ عندَ تبديلِ الحسابِ (تدقيقُ #4)
    if (window.FaseehUpdate) FaseehUpdate.autoCheckIfNeeded();
    if (!localStorage.getItem('faseeh_onboarded_v5')) {
      showOnboarding(null, () => { injectHomeExtras(); });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.FaseehV5 = { openAccounts, openMusic, openAbout, openDaily, openStory, openDictation, openCertificates, openLeaderboard, showOnboarding };
})();

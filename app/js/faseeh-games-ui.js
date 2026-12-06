/* ============================================================
   محرك ألعاب علوم العربية العليا — الإصدار ٤.٠ (١٢ لعبة متكاملة)
   يشمل: فقه اللغة • أصول اللغة وأصول النحو • الإعراب • كشف اللحن •
   الميزان الصرفي • مصنع الاشتقاق • نظم الجمل • البلاغة • العروض •
   الرسم والهمزات • برق الفصاحة (٦٠ ثانية) • مقام سيبويه + التحديث الذكي
   ============================================================ */

(function(){
  'use strict';

  const DATA = window.FASEEH_GAMES_DATA || {};
  const CORPUS = window.FASEEH_CORPUS || {};
  const GAME_SAVE_KEY = 'faseeh_games_state_v4';
  // مفتاحُ حفظٍ لكلِّ حسابٍ — عزلُ كاملٌ للتقدُّمِ بينَ الحساباتِ (تدقيقُ #4)
  function stateKey(){
    const A = window.FaseehAccounts;
    return GAME_SAVE_KEY + '_' + (A && A.activeId ? A.activeId() : 'guest');
  }
  function legacyStateKey(){ return GAME_SAVE_KEY; }

  const RANKS = [
    { min: 0,    title: 'طَالِبُ لِسَان',                   icon: '🌱' },
    { min: 150,  title: 'فَصِيحُ المَنْطِق',                icon: '✨' },
    { min: 400,  title: 'أَدِيبٌ نَبِيل',                   icon: '📜' },
    { min: 750,  title: 'صَرْفِيٌّ بَارِع',                 icon: '⚒️' },
    { min: 1200, title: 'نَحْوِيٌّ مُحَقِّق',               icon: '⚖️' },
    { min: 1800, title: 'بَلَاغِيٌّ عَرُوضِيّ',             icon: '💎' },
    { min: 2600, title: 'فَقِيهُ اللُّغَة',                 icon: '🏛️' },
    { min: 3600, title: 'إِمَامُ البَيَان (مَقَامُ سِيبَوَيْه)', icon: '👑' }
  ];

  const GAME_META = [
    {
      id: 'furuq',
      title: '١. مَرَاتِبُ البَيَان وَفُرُوقُ اللِّسَان',
      science: 'فقه اللغة وأصول الدلالة',
      scienceKey: 'usul',
      theme: 'emerald',
      art: 'img/card-usul.jpg',
      icon: '🏛️',
      badge: 'الثعالبي والعسكري',
      desc: 'رتِّب سلالمَ المعاني التراثية وافصلْ بين أدقِّ المترادفات في السياق.'
    },
    {
      id: 'usul',
      title: '٢. خِزَانَةُ ابْنِ جِنِّي',
      science: 'علم أصول اللغة وأصول النحو',
      scienceKey: 'usul',
      theme: 'gold',
      art: 'img/card-usul.jpg',
      icon: '📜',
      badge: 'الخصائص والاقتراح',
      desc: 'الاشتقاقُ الأكبر، النَّحت، الأضداد، المعرَّب، ونظريةُ العامل والقياس.'
    },
    {
      id: 'irab',
      title: '٣. مِحْرَابُ الإِعْرَاب وَنَحَّاتُ الحَرَكَات',
      science: 'علم النحو والضبط الإعرابي',
      scienceKey: 'nahw',
      theme: 'sapphire',
      art: 'img/card-nahw.jpg',
      icon: '⚖️',
      badge: 'ضبطٌ وإعرابٌ مزدوج',
      desc: 'اضبطْ أواخرَ الكلمات بعجلةِ الحركات والعلامات الفرعية ثم حدِّد موقعَها الإعرابي.'
    },
    {
      id: 'sniper',
      title: '٤. قَنَّاصُ اللَّحْن الخَفِيّ',
      science: 'النحو التطبيقي وتصويب التراكيب',
      scienceKey: 'nahw',
      theme: 'crimson',
      art: 'img/card-nahw.jpg',
      icon: '🎯',
      badge: 'رادار الكلمات',
      desc: 'انقرْ على الكلمةِ التي يختبئُ فيها اللحنُ النحويُّ قبل نفاد الوقت ثم صوِّبْها.'
    },
    {
      id: 'sarf',
      title: '٥. مِطْرَقَةُ الصَّرْفِيّ وَمِيزَانُ الذَّهَب',
      science: 'علم الصرف والإعلال والإبدال',
      scienceKey: 'sarf',
      theme: 'ruby',
      art: 'img/card-sarf.jpg',
      icon: '⚒️',
      badge: 'الإعلال والقلب المكاني',
      desc: 'زِنْ أعاجيبَ الإعلال والإبدال والقلب المكاني، وصُغِ التصغيرَ والنَّسَب.'
    },
    {
      id: 'derive',
      title: '٦. مَصْنَعُ الاشْتِقَاق وَسَبْكُ الصِّيَغ',
      science: 'الصرف التوليدي والمشتقات السبع',
      scienceKey: 'sarf',
      theme: 'ruby',
      art: 'img/card-sarf.jpg',
      icon: '🧬',
      badge: 'سباكة المشتقات',
      desc: 'صُغِ اسمَ الآلة والزمان والمكان والمبالغة والتفضيل والمصدر الصناعي.'
    },
    {
      id: 'nazm',
      title: '٧. مِعْمَارُ الجُمَل وَنَظْمُ البُلَغَاء',
      science: 'نظرية النظم والتراكيب (الجرجاني)',
      scienceKey: 'nahw',
      theme: 'sapphire',
      art: 'img/card-nahw.jpg',
      icon: '🧩',
      badge: 'بناء الجمل التفاعلي',
      desc: 'رتِّبْ بلاطاتِ الكلماتِ لبناءِ أساليبِ القصر والشرط والتقديم الواجب.'
    },
    {
      id: 'balagha',
      title: '٨. جَوَاهِرُ البَلَاغَة وَالبَيَان وَالبَدِيع',
      science: 'علوم البلاغة: المعاني والبيان والبديع',
      scienceKey: 'balagha',
      theme: 'gold',
      art: 'img/card-balagha.jpg',
      icon: '💎',
      badge: 'الاستعارة والتورية والمجاز',
      desc: 'استكشفْ أسرارَ التشبيه الضمني، والاستعارة، والمجاز المرسل، والتورية، والجناس.'
    },
    {
      id: 'arud',
      title: '٩. مِيزَانُ الشِّعْر وَبُحُورُ الخَلِيل',
      science: 'علم العَروض والقافية وموسيقى الشعر',
      scienceKey: 'balagha',
      theme: 'emerald',
      art: 'img/card-balagha.jpg',
      icon: '🎵',
      badge: 'التقطيع والبحور',
      desc: 'قواعدُ الكتابةِ العروضيةِ الصوتية، وتمييزُ بحور الطويل والكامل والمتقارب وعيوب القافية.'
    },
    {
      id: 'imla',
      title: '١٠. دِيوَانُ الرَّسْمِ وَالهَمَزَات القَاطِعَة',
      science: 'أصول الإملاء والرسم العربي',
      scienceKey: 'sarf',
      theme: 'emerald',
      art: 'img/card-usul.jpg',
      icon: '✍️',
      badge: 'الهمزات والألف اللينة',
      desc: 'أقوى الحركات في الهمزات المتوسطة والمتطرفة، وهمزة الوصل والقطع، والألف اللينة.'
    },
    {
      id: 'blitz',
      title: '١١. بَرْقُ الفَصَاحَة — سِبَاقُ ٦٠ ثَانِيَة',
      science: 'تحدّي السرعة والبديهة اللغوية',
      scienceKey: 'all',
      theme: 'crimson',
      art: 'img/feature-banner.jpg',
      icon: '⚡',
      badge: 'سباق البرق السريع',
      desc: '٦٠ ثانية مشتعلة! احكمْ فورًا (فصيح سليم أم لحن خاطئ؟) وحطِّمْ رقمَك القياسي!'
    },
    {
      id: 'sibawayh',
      title: '١٢. مَقَامُ سِيبَوَيْه — المُنَاظَرَةُ الكُبْرَى',
      science: 'البطولة الملحمية الجامعة + النطق الحيّ',
      scienceKey: 'all',
      theme: 'royal',
      art: 'img/feature-banner.jpg',
      icon: '👑',
      badge: '٦ مجالس للأئمة + 🎤',
      desc: 'البطولةُ العظمى بثلاثةِ قلوبٍ عبر مجالس أئمة العربية تجمع كل العلوم مع الإنشاد الإعرابي!'
    },
    {
      id: 'tadqiq',
      title: '١٣. مِيدَانُ التَّدْقِيقِ وَالتَّصْوِيب',
      science: 'التدقيق اللغوي وتصويب الإعراب',
      scienceKey: 'nahw',
      theme: 'emerald',
      art: 'img/card-nahw.jpg',
      icon: '✒️',
      badge: 'قوَّادُ الفصاحة',
      desc: 'اختَرِ الصَّوْبَ الحرفيَّ في الجمل المشكولة وتفنَّنْ في التقويم الإعرابي.'
    },
    {
      id: 'qul',
      title: '١٤. قُلْ وَلَا تَقُلْ',
      science: 'الاستعمال الأفصح — قل ولا تقل',
      scienceKey: 'usul',
      theme: 'gold',
      art: 'img/card-usul.jpg',
      icon: '🗣️',
      badge: 'مَرَاشِدُ الفصاحة',
      desc: 'فرِّقْ بين القول الفصيح والعبارة الساقطة في أصول الاستعمال العربي.'
    },
    {
      id: 'afsah',
      title: '١٥. مِيزَانُ الأَفْصَح',
      science: 'الأفصح من التعبير',
      scienceKey: 'usul',
      theme: 'emerald',
      art: 'img/card-usul.jpg',
      icon: '⚖️',
      badge: 'ميزانُ البيان',
      desc: 'رَجِّحْ التعبيرَ الأفصحَ من بين الصيغ المتقاربة معنىً وبلاغةً.'
    },
    {
      id: 'khata',
      title: '١٦. كَاشِفُ الخَطَأِ اللُّغَوِيِّ',
      science: 'تحديد الخطأ اللغوي',
      scienceKey: 'usul',
      theme: 'crimson',
      art: 'img/card-sarf.jpg',
      icon: '🔍',
      badge: 'صرَّافُ اللحن',
      desc: 'ميَّزْ الكلمةَ الخاطئةَ في الجملة وعلِلْ صوابَها الفصيحَ المصروع.'
    }
  ];

  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function shuffle(arr){
    const a = [...arr];
    for(let i = a.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // حروف الاختيارات حسب موضع العرض (وليست مدموجةً في النص حتى لا يختل ترتيبها عند الخلط)
  const OPT_LETTERS = ['أ', 'ب', 'ج', 'د', 'ه', 'و'];
  function stripBakedLetter(t){
    return String(t || '').replace(/^\s*[\u0621-\u064A]\)\s*/, '');
  }
  function optLetter(idx){
    return `<b class="g-opt-letter">${OPT_LETTERS[idx] || ''}</b> `;
  }

  /* ---------- محرك الصوتيات ومشغّل المقامات التراثية ---------- */
  const FaseehAudio = {
    muted: localStorage.getItem('faseeh_muted') === '1',
    bgmTrack: 'off', // 'off' | 'maqam_rast' | 'maqam_hijaz' | 'maqam_nahawand'
    bgmAudio: null,
    cache: {},
    play(name){
      if(this.muted) return;
      try{
        if(!this.cache[name]){
          this.cache[name] = new Audio('audio/' + name + '.wav');
        }
        const a = this.cache[name].cloneNode();
        a.volume = name === 'tap' ? 0.32 : 0.65;
        a.play().catch(()=>{});
      }catch(e){}
    },
    setBgm(trackName){
      this.bgmTrack = trackName;
      if(this.bgmAudio){
        try{ this.bgmAudio.pause(); this.bgmAudio.currentTime = 0; }catch(e){}
        this.bgmAudio = null;
      }
      if(trackName && trackName !== 'off' && !this.muted){
        try{
          const bg = new Audio('audio/' + trackName + '.wav');
          bg.loop = true;
          bg.volume = 0.28;
          bg.play().catch(()=>{});
          this.bgmAudio = bg;
        }catch(e){}
      }
    },
    cycleBgm(){
      const order = ['off', 'maqam_rast', 'maqam_hijaz', 'maqam_nahawand'];
      const nxt = order[(order.indexOf(this.bgmTrack) + 1) % order.length];
      if(nxt !== 'off') this.muted = false;
      this.setBgm(nxt);
      const names = {
        off: '🔇 تم إيقاف موسيقى الخلفية التراثية',
        maqam_rast: '🎵 يعمل الآن: عود وقانون مقام الراست (للتركيز والقراءة)',
        maqam_hijaz: '🎵 يعمل الآن: نبض مقام الحجاز (للمناظرات والألعاب)',
        maqam_nahawand: '🎵 يعمل الآن: ناي وعود مقام النهاوند (للتأمّل الأدبي)'
      };
      return { track: nxt, label: names[nxt] };
    },
    toggleMute(){
      this.muted = !this.muted;
      if(this.muted && this.bgmAudio){
        try{ this.bgmAudio.pause(); }catch(e){}
      } else if(!this.muted && this.bgmTrack !== 'off'){
        this.setBgm(this.bgmTrack);
      }
      try{ localStorage.setItem('faseeh_muted', this.muted ? '1' : '0'); }catch(e){}
      return this.muted;
    }
  };

  /* ---------- حالة اللاعب المحفوظة ---------- */
  function defaultGameState(){
    return {
      xp: 0,
      dirhams: 80,
      streak: 0,
      bestStreak: 0,
      blitzBest: 0,
      tierFilter: 0,
      catFilter: 'all', // 'all' | 'usul' | 'nahw' | 'sarf' | 'balagha'
      gamesPlayed: 0,
      mastery: {
        usul:    { ok: 0, total: 0 },
        nahw:    { ok: 0, total: 0 },
        sarf:    { ok: 0, total: 0 },
        balagha: { ok: 0, total: 0 }
      },
      clearedBosses: 0
    };
  }
  function loadGameState(){
    try{
      // ترحيلٌ لطيفٌ: أولُ تشغيلٍ بعد الترقيةِ يرثُ الحالةَ العالميةَ القديمةَ
      let raw = null;
      const own = localStorage.getItem(stateKey());
      if (own) raw = JSON.parse(own);
      else {
        // ترحيلٌ لمرةٍ واحدةٍ فقط: أولُ حسابٍ يفتحُ التطبيقَ يرثُ الحالةَ العالميةَ القديمةَ ثم تُمحى (تدقيقُ #4)
        const legacy = localStorage.getItem(legacyStateKey());
        if (legacy) { raw = JSON.parse(legacy); try { localStorage.removeItem(legacyStateKey()); } catch(e){} }
      }
      if(!raw) return defaultGameState();
      const st = Object.assign(defaultGameState(), raw);
      st.mastery = Object.assign(defaultGameState().mastery, raw.mastery || {});
      return st;
    }catch(e){ return defaultGameState(); }
  }
  // تهيئةٌ كسولة: هذا الملفُ يُحمَّلُ قبلَ accounts-cloud فنؤجِّلُ قراءةَ الحالةِ حتى يتوفرَ الحسابُ الفعّالُ (مراجعةُ 5.15)
  let gState = null;
  function ensureGState(){ if (gState === null) gState = loadGameState(); return gState; }
  if (window.FaseehAccounts) gState = loadGameState();
  else document.addEventListener('DOMContentLoaded', () => { if (gState === null) gState = loadGameState(); });
  // إعادةُ تحميلِ الحالةِ عندَ تبديلِ الحسابِ (تدقيقُ #4)
  window.FaseehGamesState = { reload(){ gState = loadGameState(); } };
  let syncTimer = null;
  function saveGameState(){
    try{ localStorage.setItem(stateKey(), JSON.stringify(gState)); }catch(e){ window.faseehSaveFailed && window.faseehSaveFailed(); }
    // مزامنةُ النقاطِ مع الحسابِ مؤجَّلةٌ مثلَ بقيةِ الكتاباتِ (لا JSON.stringify للمتجرِ عند كلِّ سؤال — تدقيقُ #4 و#13)
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      syncTimer = null;
      try{
        const A = window.FaseehAccounts;
        if (A && A.activeId()) A.update(p => { p.stats.xp = gState.xp; p.stats.dirhams = gState.dirhams; p.stats.blitzBest = Math.max(p.stats.blitzBest || 0, gState.blitzBest || 0); });
      }catch(e){}
    }, 1500);
  }

  function getRankInfo(xp){
    let current = RANKS[0], next = RANKS[1] || null;
    for(let i = 0; i < RANKS.length; i++){
      if(xp >= RANKS[i].min){
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const pct = next ? Math.min(100, Math.round((xp - current.min) / (next.min - current.min) * 100)) : 100;
    return { current, next, pct };
  }

  function recordMastery(scienceKey, ok){
    const keys = scienceKey === 'all' ? ['usul','nahw','sarf','balagha'] : [scienceKey];
    keys.forEach(k => {
      if(gState.mastery[k]){
        gState.mastery[k].total++;
        if(ok) gState.mastery[k].ok++;
      }
    });
    // إبلاغ محرك التوجّهات بتفاعل المستخدم مع هذا العلم
    if(window.FaseehPersonaCloud && window.FaseehPersonaCloud.recordActivity){
      window.FaseehPersonaCloud.recordActivity(scienceKey === 'balagha' ? 'adab_shir' : 'quran_turath', 2);
    }
  }

  function masteryPct(k){
    const m = gState.mastery[k];
    return m && m.total ? Math.round(m.ok / m.total * 100) : 0;
  }

  /* ---------- تجميع حزمة التحديات (يشمل الأسئلة السحابية المحدَّثة!) ---------- */
  function getDynamicCloudQuestions(){
    if(window.FaseehPersonaCloud && window.FaseehPersonaCloud.getCustomQuestions){
      return window.FaseehPersonaCloud.getCustomQuestions();
    }
    return [];
  }

  function promptKeyOf(q){ return String((q && q.prompt) || '').replace(/\s+/g, ' ').trim(); }
  function uniquePromptCount(list){
    const s = new Set();
    (list || []).forEach(q => { const k = promptKeyOf(q); if (k) s.add(k); });
    return s.size;
  }
  function pickUniquePrompts(shuffledList, limit){
    // منعُ تكرارِ نصِّ السؤالِ داخلَ الجلسةِ نفسِها مهما كبر البنكُ المُنوَّع
    const deck = [];
    const usedP = new Set();
    for (const q of shuffledList) {
      const key = promptKeyOf(q);
      if (key) { if (usedP.has(key)) continue; usedP.add(key); }
      deck.push(q);
      if (deck.length >= limit) break;
    }
    return deck;
  }

  /* خلطُ ترتيبِ الخياراتِ داخلَ كلِّ سؤالٍ في الجلسة (بند ٧) — الصوابُ يُعرَّفُ من correct_text لا من الموضع */
  function shuffleOpts(deck){
    return (deck || []).map(q => {
      if (q.kind !== 'mcq' || q.game === 'sniper' || !Array.isArray(q.options) || q.options.length < 2 || !q.ct) return q;
      const opts = q.options.slice();
      for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = opts[i]; opts[i] = opts[j]; opts[j] = t; }
      const ans = opts.indexOf(q.ct);
      return Object.assign({}, q, { options: opts, answer: ans >= 0 ? ans : q.answer });
    });
  }

  function buildSessionDeck(gameId, tierFilter){
    const FQF = window.FaseehQuestionFactory;
    const Acc = window.FaseehAccounts;
    const seen = Acc ? (Acc.getSeenSet ? Acc.getSeenSet() : new Set(Acc.getSeen(gameId))) : new Set();
    // يُستثنى السؤالُ بمعرّفِه أو ببصمةِ نصِّه — البنكُ يحملُ نصوصًا متطابقةً بمعرّفاتٍ مختلفة (تدقيقُ #11)
    const isSeen = q => seen.has(q.id) || !!(Acc && Acc.promptKey && seen.has(Acc.promptKey(q))); // Set سريعٌ (تدقيقُ #13)
    const ageTier = Acc ? Acc.active().ageTier : 't13';

    // مقام سيبويه: دمجُ علومٍ متعددةٍ في مناظرةٍ كبرى
    if(gameId === 'sibawayh'){
      let merged = [];
      ['irab','sarf','balagha','arud','furuq','usul','imla','derive','nazm','adab'].forEach(g => {
        if(FQF) merged = merged.concat(FQF.buildPool(g));
      });
      let mFresh = merged.filter(q => !isSeen(q)); if (mFresh.length < 8) mFresh = merged;
      return shuffleOpts(pickUniquePrompts(shuffle(mFresh), 12)).map(q => Object.assign({}, q, { _sci: q.sci }));
    }

    // البنكُ النهائيُّ المعتمدُ (٤٨٢٦) كما هو — كلُّ سؤالٍ بخياراتِهِ الأصليَّةِ بلا توليد
    const base = FQF ? FQF.buildPool(gameId) : [];
    // دمجُ الأسئلةِ المولَّدةِ سحابيًّا في الجلساتِ فعليًّا — بتحقيقِ البنيةِ ووسمِ الصوابِ (تدقيقُ #10)
    const custom = getDynamicCloudQuestions().map((q, i) =>
      (q && q.prompt && Array.isArray(q.options) && q.options.length >= 2)
        ? Object.assign({}, q, {
            id: q.id || ('cloud_' + gameId + '_' + i),
            game: gameId, kind: q.kind || 'mcq', tier: q.tier || 2,
            answer: typeof q.answer === 'number' ? q.answer : 0,
            ct: q.ct || q.options[typeof q.answer === 'number' ? q.answer : 0]
          })
        : null).filter(Boolean);
    const poolAll = base.concat(custom);
    let fresh = poolAll.filter(q => !isSeen(q));
    // عند استنفادِ البنكِ تُعادُ اللعبةُ بأسئلةً جديدة
    if(fresh.length < 8) fresh = poolAll;

    // تصفيةٌ حسبَ المرحلةِ العُمْرِيَّة (١٣+ فقط) — مع ضمانِ عددٍ كافٍ من النصوصِ الفريدةِ (لا حشوًا مكررًا)
    const wantUnique = gameId === 'blitz' ? 30 : 12;
    let chosen = fresh;
    if(ageTier === 't13'){ const e = fresh.filter(q => q.tier === 1); if(uniquePromptCount(e) >= wantUnique) chosen = e; }
    else if(ageTier === 't18'){ const e = fresh.filter(q => q.tier <= 2); if(uniquePromptCount(e) >= wantUnique) chosen = e; }
    else if(ageTier === 'tpro'){ const h = fresh.filter(q => q.tier === 3); if(uniquePromptCount(h) >= wantUnique) chosen = h; }

    // تصفيةٌ حسبَ طبقةِ الصعوبةِ إنْ طُلِبَتْ (بشرطِ الفريدِ كذلك)
    if(tierFilter && tierFilter > 0){
      const f = chosen.filter(q => q.tier === tierFilter);
      if(uniquePromptCount(f) >= wantUnique) chosen = f;
    }

    // قنّاصُ اللحن: صفوفُ البنكِ kind='mcq' ولا تحملُ words/badIndex، فنشتقُّ شكلَ القنّاصِ منها (تدقيقُ #10)
    if (gameId === 'sniper') {
      return pickUniquePrompts(shuffle(chosen), wantUnique).map(q => Object.assign({}, q, {
        kind: 'sniper',
        game: 'sniper',
        words: (q.options || []).slice(),
        badIndex: (typeof q.answer === 'number' && q.answer >= 0 && q.answer < (q.options || []).length) ? q.answer : 0,
        fixes: (q.options || []).map((o, i) => ({ text: o, isCorrect: o === q.ct || i === q.answer })),
        correctFix: Math.max(0, (q.options || []).indexOf(q.ct)),
        _shuffledFixes: (q.options || []).map((o, i) => ({ text: o, isCorrect: o === q.ct || i === q.answer })).sort(() => Math.random() - 0.5),
        _sci: q.sci
      }));
    }
    return shuffleOpts(pickUniquePrompts(shuffle(chosen), wantUnique)).map(q => Object.assign({}, q, { _sci: q.sci }));
  }

  let session = null;
  let timerHandle = null;

  // علامةُ الصحّ/الخطأ المدموجةُ في نصِّ البنكِ تُسرّبُ الإجابةَ في سباقِ البرق (تدقيقٌ متوسط):
  // تُزالُ عندَ العرضِ فقط — البنكُ لا يُلمَسُ إطلاقًا.
  function stripBakedMarks(t){
    return String(t == null ? '' : t).replace(/[\s\u2713\u2714\u2717\u2718\u274C\u274E\u2611\u2612]+$/gu, '').trim();
  }

  function clearSessionTimer(){
    if(timerHandle){ clearInterval(timerHandle); timerHandle = null; }
  }

  function renderLobby(){
    clearSessionTimer();
    session = null;
    const root = document.getElementById('gamesRoot');
    if(!root) return;

    const rk = getRankInfo(gState.xp);
    const uPct = masteryPct('usul'), nPct = masteryPct('nahw'), sPct = masteryPct('sarf'), bPct = masteryPct('balagha');
    const customCount = getDynamicCloudQuestions().length;

    const visibleGames = GAME_META.filter(gm => gState.catFilter === 'all' || gm.scienceKey === gState.catFilter || gm.scienceKey === 'all');

    root.innerHTML = `
      <!-- بطاقة المقام العلمي المزوّدة بلوحة دار الحكمة -->
      <div class="g-rank-banner" style="background-image:linear-gradient(140deg,rgba(8,40,29,.92),rgba(16,66,48,.88)), url('img/feature-banner.jpg'); background-size:cover; background-position:center;">
        <div class="g-rank-top">
          <div class="g-rank-emblem">${rk.current.icon}</div>
          <div class="g-rank-info">
            <div class="g-rank-sub">مَقَامُكَ العِلْمِيُّ • ١٦ لُعْبَةً عُلْيَا</div>
            <div class="g-rank-title">${esc(rk.current.title)}</div>
          </div>
          <div class="g-currencies">
            <span class="g-pill gold">🪙 ${gState.dirhams}</span>
            <span class="g-pill flame">🔥 ${gState.bestStreak}</span>
          </div>
        </div>
        <div class="g-xp-track"><div class="g-xp-fill" style="width:${rk.pct}%"></div></div>
        <div class="g-xp-meta">
          <span>✨ ${gState.xp} نقطة بيان ${gState.blitzBest ? `• ⚡ رقم البرق: ${gState.blitzBest}` : ''}</span>
          <span>${rk.next ? `التالي: ${esc(rk.next.title)} (${rk.next.min})` : 'ذروة المقامات! 👑'}</span>
        </div>

        <div class="g-sciences-strip" style="grid-template-columns:repeat(4,1fr);">
          <div class="g-sci-pill"><span>📜 الأصول</span><strong>${uPct}%</strong></div>
          <div class="g-sci-pill"><span>⚖️ النحو</span><strong>${nPct}%</strong></div>
          <div class="g-sci-pill"><span>⚒️ الصرف</span><strong>${sPct}%</strong></div>
          <div class="g-sci-pill"><span>💎 البلاغة</span><strong>${bPct}%</strong></div>
        </div>
      </div>

      ${customCount ? `<div style="background:var(--gold-bg);border:1px solid var(--gold);border-radius:12px;padding:7px 11px;margin-bottom:9px;font-size:11.5px;font-weight:800;color:var(--green-900);">✨ تم دمج <b>${customCount}</b> تحدّيات سحابية مولَّدة خصيصًا لتوجّهاتك داخل الألعاب!</div>` : ''}

      <!-- تصفية حسب العلم -->
      <div class="g-tier-bar" style="grid-template-columns:repeat(5,1fr);margin-bottom:7px;">
        ${[
          {v:'all', l:'الكل (' + GAME_META.length + ')'},
          {v:'usul', l:'📜 الأصول'},
          {v:'nahw', l:'⚖️ النحو'},
          {v:'sarf', l:'⚒️ الصرف'},
          {v:'balagha', l:'💎 البلاغة'}
        ].map(c => `<button class="g-tier-btn ${gState.catFilter===c.v?'active':''}" data-cat="${c.v}">${c.l}</button>`).join('')}
      </div>

      <!-- تصفية حسب طبقة الصعوبة -->
      <div class="g-tier-bar">
        ${[
          {v:0, l:'🌟 تدرّج شامل'},
          {v:1, l:'🌱 تمهيدي'},
          {v:2, l:'⚔️ متقدّم'},
          {v:3, l:'👑 الفحول'}
        ].map(t => `<button class="g-tier-btn ${gState.tierFilter===t.v?'active':''}" data-tier="${t.v}">${t.l}</button>`).join('')}
      </div>

      <!-- بطاقات الألعاب الـ ١٢ المزدانة باللوحات الفنية -->
      <div class="g-cards-list">
        ${visibleGames.map(gm => `
          <button class="g-game-card theme-${gm.theme}" data-gid="${gm.id}">
            <div class="g-card-art-strip" style="background-image:linear-gradient(90deg,rgba(9,56,41,.15),rgba(9,56,41,.78)), url('${gm.art}');">
              <span class="g-card-badge-pill">${esc(gm.badge)}</span>
              <span class="g-card-art-icon">${gm.icon}</span>
            </div>
            <div class="g-card-head">
              <div class="g-card-titles">
                <span class="g-card-sci">${esc(gm.science)}</span>
                <h3>${esc(gm.title)}</h3>
              </div>
              <span class="g-play-arrow">◄</span>
            </div>
            <p class="g-card-desc">${esc(gm.desc)}</p>
          </button>
        `).join('')}
      </div>
    `;

    root.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        FaseehAudio.play('tap');
        gState.catFilter = btn.dataset.cat;
        saveGameState();
        renderLobby();
      });
    });

    root.querySelectorAll('[data-tier]').forEach(btn => {
      btn.addEventListener('click', () => {
        FaseehAudio.play('tap');
        gState.tierFilter = +btn.dataset.tier;
        saveGameState();
        renderLobby();
      });
    });

    root.querySelectorAll('.g-game-card').forEach(card => {
      card.addEventListener('click', () => {
        FaseehAudio.play('tap');
        startGame(card.dataset.gid);
      });
    });
  }

  let pendingGameId = null;
  function startGame(gameId){
    // البنكُ يُحمَّلُ بعدَ أولِ رسمٍ (5.16): لا نبدأُ لعبةً قبلَ وصولِه، وإلا بُنِيَ الدَّورُ من المولِّدِ لا من المعتمد
    if (!window.FaseehImportedBank && window.FaseehHeavy && window.FaseehHeavy.promise) {
      if (pendingGameId !== gameId) {
        pendingGameId = gameId;
        if (window.toast) toast('⏳ جاري تجهيز الأسئلة…');
        window.FaseehHeavy.promise.then(() => { pendingGameId = null; startGame(gameId); });
      }
      return;
    }
    const meta = GAME_META.find(g => g.id === gameId);
    const deck = buildSessionDeck(gameId, gState.tierFilter);
    if(gameId === 'blitz'){
      startBlitzMode(meta, deck);
      return;
    }
    session = {
      gameId, meta, deck,
      idx: 0, score: 0, correctCount: 0, combo: 0,
      hearts: gameId === 'sibawayh' ? 3 : null, maxHearts: 3,
      timeLeft: 45, timerFrozen: false,
      used5050: false, usedHint: false, answered: false,
      ladderPicked: [], architectPicked: [],
      harakatStep: 1, chosenSign: null, sniperSpotted: false
    };
    renderActiveQuestion();
  }

  /* ---------- نمط اللعبة ١١: برق الفصاحة (سباق ٦٠ ثانية مشتعل!) ---------- */
  function startBlitzMode(meta, deck){
    clearSessionTimer();
    session = {
      gameId: 'blitz', meta, deck,
      idx: 0, score: 0, correctCount: 0, combo: 0,
      timeLeft: 60, answered: false
    };

    const drawBlitz = (lastFeedback) => {
      const root = document.getElementById('gamesRoot');
      if(!root || !session) return;
      if(session.timeLeft <= 0 || session.idx >= session.deck.length){
        if(session.score > (gState.blitzBest || 0)) gState.blitzBest = session.score;
        saveGameState();
        renderSessionSummary();
        return;
      }
      const item = session.deck[session.idx];
      const itemText = stripBakedMarks(item.text || item.prompt || '');
      const itemIsCorrect = (item.isCorrect !== undefined) ? !!item.isCorrect : (item.answer === 'صحيح');
      const itemNote = item.note || item.explain || '';
      const mult = Math.min(5, 1 + Math.floor(session.combo / 2));

      root.innerHTML = `
        <div class="g-arena-wrap theme-crimson">
          <div class="g-arena-top">
            <button class="g-exit-btn" id="gExitBlitz">✕ خروج</button>
            <div class="g-arena-progress">⚡ سباقُ البرق • ×${mult} مضاعف</div>
            <div class="g-arena-stats">
              <span class="g-combo-badge hot">⏱️ <b id="blitzSec">${session.timeLeft}</b>ث</span>
              <span class="g-score-badge">✨ ${session.score}</span>
            </div>
          </div>
          <div class="g-timer-row">
            <div class="g-timer-bar"><div class="g-timer-fill" id="blitzBar" style="width:${Math.round(session.timeLeft/60*100)}%"></div></div>
          </div>
          ${lastFeedback ? `<div style="font-size:12px;font-weight:800;padding:7px 10px;border-radius:10px;margin-bottom:9px;background:${lastFeedback.ok?'var(--correct-bg)':'var(--red-bg)'};color:${lastFeedback.ok?'var(--correct)':'var(--red)'};">${esc(lastFeedback.msg)}</div>` : ''}
          <div class="g-mihrab-verse" style="padding:22px 14px;">
            <div style="font-size:11px;font-weight:800;color:var(--gold-dark);margin-bottom:6px;">احكمْ بأقصى سرعة: هل العبارةُ أو القاعدةُ صوابٌ أم لحن؟</div>
            <div class="g-verse-calligraphy" style="font-size:24px;">${esc(itemText)}</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <button class="g-confirm-btn ready" id="blitzTrueBtn" style="padding:16px;font-size:15px;">✅ فصيحٌ صواب</button>
            <button class="g-confirm-btn" id="blitzFalseBtn" style="padding:16px;font-size:15px;background:linear-gradient(135deg,#dc2626,#991b1b);">❌ لحنٌ / خطأ</button>
          </div>
        </div>
      `;

      document.getElementById('gExitBlitz').addEventListener('click', renderLobby);
      const answerBlitz = (userSaysCorrect) => {
        const ok = (userSaysCorrect === itemIsCorrect);
        recordMastery('all', ok);
        // تسجيلُ أسئلةِ البرقِ كمعروضةٍ — كانت اللعبةَ الوحيدةَ خارجَ منعِ التكرارِ (تدقيقُ #3 الحرج)
        if (window.FaseehAccounts && item && item.id) window.FaseehAccounts.markSeen('blitz', item.id, window.FaseehAccounts.promptKey ? window.FaseehAccounts.promptKey(item) : null);
        if (window.FaseehReview && window.FaseehReview.updateBadge) window.FaseehReview.updateBadge();
        if(ok){
          session.correctCount++;
          session.combo++;
          const gain = 15 * Math.min(5, 1 + Math.floor((session.combo - 1) / 2));
          session.score += gain;
          gState.xp += gain;
          gState.dirhams += 3;
          FaseehAudio.play(session.combo >= 4 ? 'combo' : 'correct');
        } else {
          session.combo = 0;
          FaseehAudio.play('wrong');
        }
        saveGameState();
        session.idx++;
        drawBlitz({ ok, msg: (ok ? '✅ أحسنت! ' : '❌ تنبّه: ') + itemNote });
      };
      document.getElementById('blitzTrueBtn').addEventListener('click', () => answerBlitz(true));
      document.getElementById('blitzFalseBtn').addEventListener('click', () => answerBlitz(false));
    };

    drawBlitz(null);
    timerHandle = setInterval(() => {
      if(!session || session.gameId !== 'blitz'){ clearSessionTimer(); return; }
      session.timeLeft--;
      const secEl = document.getElementById('blitzSec');
      const barEl = document.getElementById('blitzBar');
      if(secEl) secEl.textContent = session.timeLeft;
      if(barEl) barEl.style.width = Math.max(0, Math.round(session.timeLeft / 60 * 100)) + '%';
      if(session.timeLeft <= 0){
        clearSessionTimer();
        if(session.score > (gState.blitzBest || 0)) gState.blitzBest = session.score;
        saveGameState();
        renderSessionSummary();
      }
    }, 1000);
  }

  function startQuestionTimer(){
    clearSessionTimer();
    session.timeLeft = session.gameId === 'sniper' ? 35 : 45;
    session.timerFrozen = false;
    timerHandle = setInterval(() => {
      if(!session || session.answered || session.timerFrozen) return;
      session.timeLeft--;
      const tEl = document.getElementById('gTimerVal');
      const barEl = document.getElementById('gTimerFill');
      if(tEl) tEl.textContent = session.timeLeft + 'ث';
      if(barEl){
        const maxT = session.gameId === 'sniper' ? 35 : 45;
        barEl.style.width = Math.max(0, Math.round(session.timeLeft / maxT * 100)) + '%';
      }
      if(session.timeLeft <= 0){
        clearSessionTimer();
        resolveTurn(false, '⏱️ انتهى الوقت المحدّد للمسألة!');
      }
    }, 1000);
  }

  function renderActiveQuestion(){
    const root = document.getElementById('gamesRoot');
    if(!root || !session) return;

    if(session.idx >= session.deck.length || (session.hearts !== null && session.hearts <= 0)){
      renderSessionSummary();
      return;
    }

    const q = session.deck[session.idx];
    session.answered = false;
    session.used5050 = false;
    session.usedHint = false;
    session.ladderPicked = [];
    session.architectPicked = [];
    session.harakatStep = 1;
    session.chosenSign = null;
    session.sniperSpotted = false;

    if((q.kind === 'mcq' || q.kind === 'forge') && !q._preparedOpts){
      q._preparedOpts = shuffle(q.options.map((text, origIdx) => ({ text: stripBakedLetter(text), isCorrect: origIdx === q.answer })));
    }
    if(q.kind === 'ladder' && !q._shuffledTiles){
      q._shuffledTiles = shuffle(q.ordered.map((text, origIdx) => ({ text, origIdx })));
      if(q._shuffledTiles.every((t, i) => t.origIdx === i)) q._shuffledTiles.reverse();
    }
    if(q.kind === 'architect' && !q._shuffledArch){
      q._shuffledArch = shuffle(q.tokens.map((text, origIdx) => ({ text, origIdx })));
      if(q._shuffledArch.every((t, i) => t.origIdx === i)) q._shuffledArch.reverse();
    }
    if(q.kind === 'harakat' && !q._shuffledSigns){
      q._shuffledSigns = shuffle(q.signChoices.map(s => ({ text: s, isCorrect: s === q.sign })));
      q._shuffledRoles = shuffle(q.roleChoices.map(r => ({ text: r, isCorrect: r === q.role })));
    }
    if(q.kind === 'sniper' && !q._shuffledFixes){
      q._shuffledFixes = shuffle(q.fixes.map((f, idx) => ({ text: f, isCorrect: idx === q.correctFix })));
    }
    if(q.kind === 'voice_irab' && !q._shuffledBackup){
      q._shuffledBackup = shuffle(q.backupOptions.map((o, idx) => ({ text: o, isCorrect: idx === q.backupAnswer })));
    }

    let bossBanner = '';
    if(session.gameId === 'sibawayh' && DATA.GAME6_BOSSES){
      const stageIdx = Math.min(DATA.GAME6_BOSSES.length - 1, Math.floor(session.idx / 2));
      const b = DATA.GAME6_BOSSES[stageIdx];
      bossBanner = `<div class="g-boss-strip"><span>👑 المرحلة ${b.stage}/٦: <b>${esc(b.imam)}</b></span><small>${esc(b.title)}</small></div>`;
    }

    const heartsHtml = session.hearts !== null
      ? `<span class="g-hearts">${'❤️'.repeat(session.hearts)}${'🖤'.repeat(session.maxHearts - session.hearts)}</span>` : '';
    const tierLabel = q.tier === 3 ? '👑 طبقة الفحول' : q.tier === 2 ? '⚔️ متقدّم' : '🌱 تمهيدي';

    root.innerHTML = `
      <div class="g-arena-wrap theme-${session.meta.theme}">
        <div class="g-arena-top">
          <button class="g-exit-btn" id="gExitLobby">✕ خروج</button>
          <div class="g-arena-progress">المسألة ${session.idx + 1} / ${session.deck.length}</div>
          <div class="g-arena-stats">
            ${heartsHtml}
            <span class="g-combo-badge ${session.combo >= 2 ? 'hot' : ''}">🔥 ×${Math.max(1, session.combo)}</span>
            <span class="g-score-badge">✨ ${session.score}</span>
          </div>
        </div>
        ${bossBanner}
        <div class="g-timer-row">
          <div class="g-timer-bar"><div class="g-timer-fill" id="gTimerFill" style="width:100%"></div></div>
          <span class="g-timer-val" id="gTimerVal">45ث</span>
        </div>
        <div class="g-q-badges">
          <span class="g-q-sci">${esc(q.science || q.badge || session.meta.science)}</span>
          <span class="g-q-tier">${tierLabel}</span>
        </div>
        <div id="gInteractiveBody" class="g-interactive-body"></div>
        <div class="g-lifelines" id="gLifelines">
          <button class="g-life-btn" id="lifeHint">💡 تلميح القاعدة <small>١٠🪙</small></button>
          <button class="g-life-btn" id="life5050">⚖️ استشارة الخليل <small>١٥🪙</small></button>
          <button class="g-life-btn" id="lifeFreeze">⏳ تجميد الوقت <small>١٠🪙</small></button>
        </div>
        <div id="gFeedbackBox" class="g-feedback-box hidden"></div>
      </div>
    `;

    document.getElementById('gExitLobby').addEventListener('click', () => { FaseehAudio.play('tap'); renderLobby(); });
    setupLifelines(q);
    renderQuestionBody(q);
    startQuestionTimer();
  }

  function setupLifelines(q){
    const btnHint = document.getElementById('lifeHint');
    const btn5050 = document.getElementById('life5050');
    const btnFreeze = document.getElementById('lifeFreeze');
    if(q.kind === 'ladder' || q.kind === 'architect') btn5050.style.display = 'none';

    btnHint.addEventListener('click', () => {
      if(session.answered || session.usedHint) return;
      if(gState.dirhams < 10){ window.toast && window.toast('تحتاج ١٠ دراهم بيانية 🪙'); return; }
      gState.dirhams -= 10; saveGameState();
      session.usedHint = true; btnHint.disabled = true;
      FaseehAudio.play('tap');
      const shortHint = (q.explain || '').split(/[؛.!]/)[0] + '...';
      const box = document.getElementById('gFeedbackBox');
      box.classList.remove('hidden');
      box.innerHTML = `<div class="g-hint-peek">💡 <b>إضاءةٌ من القاعدة:</b> ${esc(shortHint)}</div>`;
    });

    btn5050.addEventListener('click', () => {
      if(session.answered || session.used5050) return;
      if(gState.dirhams < 15){ window.toast && window.toast('تحتاج ١٥ درهمًا لاستشارة الخليل 🪙'); return; }
      const wrongBtns = [...document.querySelectorAll('.g-opt-btn[data-ok="0"]:not(.eliminated)')];
      if(wrongBtns.length < 2){ window.toast && window.toast('لا تتوافر خيارات كافية للحذف هنا'); return; }
      gState.dirhams -= 15; saveGameState();
      session.used5050 = true; btn5050.disabled = true;
      FaseehAudio.play('tap');
      shuffle(wrongBtns).slice(0, 2).forEach(b => { b.classList.add('eliminated'); b.disabled = true; });
    });

    btnFreeze.addEventListener('click', () => {
      if(session.answered || session.timerFrozen) return;
      if(gState.dirhams < 10){ window.toast && window.toast('تحتاج ١٠ دراهم لتجميد الوقت 🪙'); return; }
      gState.dirhams -= 10; saveGameState();
      session.timerFrozen = true; btnFreeze.disabled = true;
      FaseehAudio.play('tap');
      const tEl = document.getElementById('gTimerVal');
      if(tEl) tEl.textContent = '❄️ متوقّف';
    });
  }

  function renderQuestionBody(q){
    const body = document.getElementById('gInteractiveBody');
    if(!body) return;

    // 1. سُلَّم المراتب
    if(q.kind === 'ladder'){
      const drawLadder = () => {
        body.innerHTML = `
          <div class="g-manuscript-box">
            <div class="g-ladder-title">🏛️ ${esc(q.title)}</div>
            <p class="g-prompt-text">${esc(q.prompt)}</p>
          </div>
          <div class="g-ladder-slots">
            ${[0,1,2,3].map(slotIdx => {
              const picked = session.ladderPicked[slotIdx];
              const label = slotIdx === 0 ? '١ (الأدنى)' : slotIdx === 3 ? '٤ (الأعلى)' : String(slotIdx + 1);
              return `<div class="g-slot ${picked ? 'filled' : ''}" data-slot="${slotIdx}">
                <span class="g-slot-num">${label}</span>
                <span class="g-slot-word">${picked ? esc(picked.text) : 'انقر بطاقةً بالأسفل...'}</span>
                ${picked && !session.answered ? '<span>↩</span>' : ''}
              </div>`;
            }).join('')}
          </div>
          <div class="g-ladder-pool">
            ${q._shuffledTiles.map((t, ti) => {
              const used = session.ladderPicked.some(p => p.origIdx === t.origIdx);
              return `<button class="g-tile-btn ${used ? 'used' : ''}" data-ti="${ti}" ${used || session.answered ? 'disabled' : ''}>${esc(t.text)}</button>`;
            }).join('')}
          </div>
          <button class="g-confirm-btn ${session.ladderPicked.length === 4 ? 'ready' : ''}" id="ladderCheckBtn" ${session.ladderPicked.length < 4 || session.answered ? 'disabled' : ''}>⚖️ تحقّق من سُلَّم المراتب</button>
        `;
        body.querySelectorAll('.g-tile-btn').forEach(btn => btn.addEventListener('click', () => {
          if(session.answered || session.ladderPicked.length >= 4) return;
          FaseehAudio.play('tap');
          session.ladderPicked.push(q._shuffledTiles[+btn.dataset.ti]);
          drawLadder();
        }));
        body.querySelectorAll('.g-slot.filled').forEach(sl => sl.addEventListener('click', () => {
          if(session.answered) return;
          FaseehAudio.play('tap');
          session.ladderPicked.splice(+sl.dataset.slot, 1);
          drawLadder();
        }));
        const chk = document.getElementById('ladderCheckBtn');
        if(chk) chk.addEventListener('click', () => {
          const allOk = session.ladderPicked.every((item, i) => item.origIdx === i);
          body.querySelectorAll('.g-slot').forEach((sl, i) => sl.classList.add(session.ladderPicked[i].origIdx === i ? 'slot-ok' : 'slot-bad'));
          resolveTurn(allOk, allOk ? 'ترتيبٌ بيانيٌّ مُحكَم على سَنَن البلغاء!' : `الترتيبُ الفصيح: ${q.ordered.join(' ⟵ ')}`);
        });
      };
      drawLadder();
      return;
    }

    // 2. معمار الجمل ونظم البلغاء (بناء الجملة من بلاطات مبعثرة)
    if(q.kind === 'architect'){
      const nToks = q.tokens.length;
      const drawArch = () => {
        body.innerHTML = `
          <div class="g-manuscript-box">
            <p class="g-prompt-text">🧩 ${esc(q.prompt)}</p>
          </div>
          <div class="g-mihrab-verse" style="min-height:68px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;">
            ${session.architectPicked.length
              ? session.architectPicked.map((p, idx) => `<button class="g-radar-word" data-rem="${idx}" style="background:var(--gold-bg);border-color:var(--gold);">${esc(p.text)} ↩</button>`).join('')
              : '<span style="font-size:13px;color:var(--muted);">انقر الكلمات بالأسفل لترتيب النَّظم البليغ...</span>'}
          </div>
          <div class="g-token-radar" style="margin-bottom:10px;">
            ${q._shuffledArch.map((t, ti) => {
              const used = session.architectPicked.some(p => p.origIdx === t.origIdx);
              return `<button class="g-tile-btn ${used ? 'used' : ''}" style="padding:7px 14px;" data-ti="${ti}" ${used || session.answered ? 'disabled' : ''}>${esc(t.text)}</button>`;
            }).join('')}
          </div>
          <button class="g-confirm-btn ${session.architectPicked.length === nToks ? 'ready' : ''}" id="archCheckBtn" ${session.architectPicked.length < nToks || session.answered ? 'disabled' : ''}>🏛️ اعتماد بناء الجملة</button>
        `;
        body.querySelectorAll('[data-ti]').forEach(btn => btn.addEventListener('click', () => {
          if(session.answered) return;
          FaseehAudio.play('tap');
          session.architectPicked.push(q._shuffledArch[+btn.dataset.ti]);
          drawArch();
        }));
        body.querySelectorAll('[data-rem]').forEach(btn => btn.addEventListener('click', () => {
          if(session.answered) return;
          FaseehAudio.play('tap');
          session.architectPicked.splice(+btn.dataset.rem, 1);
          drawArch();
        }));
        const chk = document.getElementById('archCheckBtn');
        if(chk) chk.addEventListener('click', () => {
          const ok = session.architectPicked.map(p => p.text).join(' ') === q.tokens.join(' ');
          resolveTurn(ok, ok ? 'نَظْمٌ فصيحٌ بليغٌ على جادّة عبد القاهر الجرجاني!' : `النَّظمُ الفصيح: «${q.tokens.join(' ')}»`);
        });
      };
      drawArch();
      return;
    }

    // 3. محراب الإعراب
    if(q.kind === 'harakat'){
      const drawHarakat = () => {
        const shownWord = session.answered ? q.targetVocalized : (session.chosenSign ? q.targetVocalized : q.targetBase + '؟');
        body.innerHTML = `
          <div class="g-mihrab-verse">
            <button class="g-speak-mini" id="gSpeakVerse">🔊</button>
            <div class="g-verse-calligraphy">${esc(q.before)}<span class="g-target-token ${session.chosenSign ? 'stamped' : ''}">${esc(shownWord)}</span>${esc(q.after)}</div>
          </div>
          <div class="g-step-indicator">
            <span class="g-step-dot ${session.harakatStep === 1 ? 'active' : 'done'}">١. علامة الضبط</span>
            <span class="g-step-dot ${session.harakatStep === 2 ? 'active' : ''}">٢. الموقع الإعرابي</span>
          </div>
          ${session.harakatStep === 1 ? `
            <div class="g-seal-grid">${q._shuffledSigns.map((s, idx) => `<button class="g-opt-btn g-seal-btn" data-idx="${idx}" data-ok="${s.isCorrect ? '1' : '0'}">${esc(s.text)}</button>`).join('')}</div>
          ` : `
            <div class="g-opts-stack">${q._shuffledRoles.map((r, idx) => `<button class="g-opt-btn" data-idx="${idx}" data-ok="${r.isCorrect ? '1' : '0'}">${esc(r.text)}</button>`).join('')}</div>
          `}
        `;
        document.getElementById('gSpeakVerse').addEventListener('click', () => window.speak && window.speak(q.before + q.targetVocalized + q.after));
        body.querySelectorAll('.g-opt-btn').forEach(btn => btn.addEventListener('click', () => {
          if(session.answered) return;
          const ok = btn.dataset.ok === '1';
          if(session.harakatStep === 1){
            if(ok){ FaseehAudio.play('tap'); session.chosenSign = q.sign; session.harakatStep = 2; drawHarakat(); }
            else { btn.classList.add('wrong'); resolveTurn(false, `العلامةُ الصحيحة: «${q.sign}» (${q.targetVocalized}) — ${q.role}.`); }
          } else {
            btn.classList.add(ok ? 'correct' : 'wrong');
            resolveTurn(ok, ok ? `إعرابٌ وضبطٌ متكامل: «${q.targetVocalized}» — ${q.role}!` : `الموقعُ الإعرابيّ الصحيح: ${q.role}.`);
          }
        }));
      };
      drawHarakat();
      return;
    }

    // 4. قناص اللحن
    if(q.kind === 'sniper'){
      const drawSniper = () => {
        body.innerHTML = `
          <div class="g-sniper-box">
            <div class="g-sniper-hint">${session.sniperSpotted ? `🎯 أصبتَ موضع اللحن في <b>«${esc(q.words[q.badIndex])}»</b>! اختر الصواب:` : '🔍 انقرْ على الكلمة التي يختبئ فيها اللحن:'}</div>
            <div class="g-token-radar">
              ${q.words.map((w, wi) => `<button class="g-radar-word ${session.sniperSpotted && wi === q.badIndex ? 'locked-bad' : ''}" data-wi="${wi}" ${session.sniperSpotted || session.answered ? 'disabled' : ''}>${esc(w)}</button>`).join(' ')}
            </div>
          </div>
          ${session.sniperSpotted ? `<div class="g-opts-stack">${q._shuffledFixes.map((fx, idx) => `<button class="g-opt-btn" data-idx="${idx}" data-ok="${fx.isCorrect ? '1' : '0'}">✨ ${esc(fx.text)}</button>`).join('')}</div>` : ''}
        `;
        body.querySelectorAll('.g-radar-word').forEach(wBtn => wBtn.addEventListener('click', () => {
          if(session.answered || session.sniperSpotted) return;
          if(+wBtn.dataset.wi === q.badIndex){
            FaseehAudio.play('sniper'); session.sniperSpotted = true; drawSniper();
          } else {
            FaseehAudio.play('wrong'); wBtn.classList.add('safe-flash');
            session.timeLeft = Math.max(2, session.timeLeft - 4);
            window.toast && window.toast(`«${q.words[+wBtn.dataset.wi]}» فصيحةٌ سليمة! (-٤ ثوانٍ)`);
          }
        }));
        body.querySelectorAll('.g-opt-btn').forEach(btn => btn.addEventListener('click', () => {
          if(session.answered) return;
          const ok = btn.dataset.ok === '1';
          btn.classList.add(ok ? 'correct' : 'wrong');
          resolveTurn(ok, ok ? 'إصابةُ قنّاصٍ نحويّ ماهر! 🎯' : `التصويبُ الفصيح: «${q.fixes[q.correctFix]}».`);
        }));
      };
      drawSniper();
      return;
    }

    // 5. مطرقة الصرف ومصنع الاشتقاق
    if(q.kind === 'forge'){
      body.innerHTML = `
        <div class="g-forge-anvil">
          <div class="g-scale-svg">⚖️</div>
          <div class="g-forge-word">${esc(q.word)}</div>
          <p class="g-prompt-text">${esc(q.question)}</p>
        </div>
        <div class="g-opts-stack">
          ${q._preparedOpts.map((opt, idx) => `<button class="g-opt-btn" data-idx="${idx}" data-ok="${opt.isCorrect ? '1' : '0'}">${optLetter(idx)}${esc(opt.text)}</button>`).join('')}
        </div>
      `;
      bindStandardMcqButtons(body, 'anvil');
      return;
    }

    // 6. النطق الإعرابي الحيّ في مقام سيبويه
    if(q.kind === 'voice_irab'){
      body.innerHTML = `
        <div class="g-mihrab-verse">
          <button class="g-speak-mini" id="gSpeakBoss">🔊</button>
          <div class="g-verse-calligraphy">${esc(q.verse)}</div>
          <p class="g-voice-note">🎙️ ${esc(q.focusNote)}</p>
          <button class="g-voice-mic-btn" id="gBossMicBtn">🎤 انطقِ البيتَ بصوتك (مكافأة مضاعفة!)</button>
          <div id="gVoiceStatus" class="g-voice-status"></div>
        </div>
        <p class="g-sub-prompt">أو أجبْ عن سؤالِ التحقيق الإعرابي:</p>
        <p class="g-prompt-text" style="margin:4px 0 10px;font-weight:800;">${esc(q.backupQ)}</p>
        <div class="g-opts-stack">
          ${q._shuffledBackup.map((opt, idx) => `<button class="g-opt-btn" data-idx="${idx}" data-ok="${opt.isCorrect ? '1' : '0'}">${esc(opt.text)}</button>`).join('')}
        </div>
      `;
      document.getElementById('gSpeakBoss').addEventListener('click', () => window.speak && window.speak(q.verse));
      const micBtn = document.getElementById('gBossMicBtn');
      micBtn.addEventListener('click', () => {
        if(session.answered || !window.startAppSpeechRecognition) return;
        session.timerFrozen = true;
        micBtn.classList.add('listening'); micBtn.textContent = '🔴 أستمع إلى إنشادك الفصيح...';
        window.startAppSpeechRecognition({
          onResult: (spoken, alts) => {
            micBtn.classList.remove('listening');
            const targetObjs = q.verse.split(/\s+/).filter(Boolean).map(raw => ({ raw, norm: window.FaseehAI.normAr(raw) }));
            const aligned = window.FaseehAI.PhoneticsEngine.alignReading(targetObjs, spoken, alts);
            const ratio = (aligned.correct + aligned.makhrajWarn * 0.65) / Math.max(1, targetObjs.length);
            const stEl = document.getElementById('gVoiceStatus');
            if(stEl) stEl.textContent = `سمعتُ: «${spoken}» (${Math.round(ratio * 100)}%)`;
            if(ratio >= 0.58){
              session.score += 30;
              resolveTurn(true, `🌟 نطقٌ فصيحٌ بليغ (${Math.round(ratio * 100)}%)!`);
            } else {
              micBtn.textContent = '🎤 أعد المحاولة أو أجب بالأسفل';
              session.timerFrozen = false;
            }
          },
          onError: () => { micBtn.classList.remove('listening'); micBtn.textContent = '🎤 أجب عن المسألة بالأسفل'; session.timerFrozen = false; }
        });
      });
      bindStandardMcqButtons(body);
      return;
    }

    // 7. الاختيار العلمي المحقّق (أصول • فروق • بلاغة • عروض • إملاء)
    body.innerHTML = `
      <div class="g-manuscript-box"><p class="g-prompt-text">${esc(q.prompt)}</p></div>
      <div class="g-opts-stack">
        ${q._preparedOpts.map((opt, idx) => `<button class="g-opt-btn" data-idx="${idx}" data-ok="${opt.isCorrect ? '1' : '0'}">${optLetter(idx)}${esc(opt.text)}</button>`).join('')}
      </div>
    `;
    bindStandardMcqButtons(body);
  }

  function bindStandardMcqButtons(container, customSfx){
    container.querySelectorAll('.g-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if(session.answered) return;
        const ok = btn.dataset.ok === '1';
        btn.classList.add(ok ? 'correct' : 'wrong');
        if(!ok){
          const rightBtn = container.querySelector('.g-opt-btn[data-ok="1"]');
          if(rightBtn) rightBtn.classList.add('correct');
        } else if(customSfx){
          FaseehAudio.play(customSfx);
        }
        resolveTurn(ok, ok ? 'إصابةٌ محقِّقةٌ على جادّة الصواب!' : 'تأمّلْ وجهَ الصوابِ في بطاقة التحقيق العلمي:');
      });
    });
  }

  function resolveTurn(ok, headline){
    if(!session || session.answered) return;
    session.answered = true;
    clearSessionTimer();

    const q = session.deck[session.idx];
    const oldRank = getRankInfo(gState.xp).current.title;
    recordMastery(q._sci || session.meta.scienceKey, ok);

    // تسجيلُ السؤالِ المحلول لمنع تكراره مستقبلًا (تتبّعٌ لكلِّ حسابٍ ولعبة)
    if(window.FaseehAccounts && q.id){ window.FaseehAccounts.markSeen(session.gameId, q.id, window.FaseehAccounts.promptKey ? window.FaseehAccounts.promptKey(q) : null); }
    if(window.FaseehReview && window.FaseehReview.updateBadge) window.FaseehReview.updateBadge(); // الشارةُ عندَ الحدثِ (تدقيقُ #19)

    if(ok){
      session.correctCount++;
      session.combo++;
      gState.streak++;
      if(gState.streak > gState.bestStreak) gState.bestStreak = gState.streak;
      const mult = Math.min(3, 1 + Math.floor((session.combo - 1) / 2));
      const gainedXp = (20 + (q.tier || 1) * 10) * mult;
      session.score += gainedXp;
      gState.xp += gainedXp;
      gState.dirhams += 6 + mult * 3;
      if(session.combo >= 3) FaseehAudio.play('combo');
      else FaseehAudio.play('correct');
    } else {
      session.combo = 0;
      gState.streak = 0;
      if(session.hearts !== null) session.hearts--;
      FaseehAudio.play('wrong');
    }

    const newRank = getRankInfo(gState.xp).current.title;
    const leveledUp = newRank !== oldRank;
    if(leveledUp) setTimeout(() => FaseehAudio.play('levelup'), 380);
    saveGameState();

    document.querySelectorAll('#gInteractiveBody button:not(.g-speak-mini), #gLifelines button').forEach(b => { b.disabled = true; });
    const fb = document.getElementById('gFeedbackBox');
    if(fb){
      fb.classList.remove('hidden');
      fb.innerHTML = `
        <div class="g-scholarly-card ${ok ? 'ok' : 'bad'}">
          <div class="g-sc-head">${ok ? '✅ ' : '📖 '}${esc(headline)}</div>
          ${leveledUp ? `<div class="g-rankup-alert">👑 ارتقيتَ إلى مقامٍ علميٍّ جديد: <b>${esc(newRank)}</b>!</div>` : ''}
          <div class="g-sc-explain"><b>📜 بطاقةُ التحقيقِ والتعليل:</b><br>${esc(q.explain)}</div>
          <button class="g-next-btn" id="gNextTurnBtn">
            ${(session.idx + 1 >= session.deck.length || (session.hearts !== null && session.hearts <= 0)) ? '🏁 عرضُ حصيلةِ الجولة' : 'المسألةُ التالية ⬅'}
          </button>
        </div>
      `;
      document.getElementById('gNextTurnBtn').addEventListener('click', () => {
        FaseehAudio.play('tap');
        session.idx++;
        renderActiveQuestion();
      });
      fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function renderSessionSummary(){
    clearSessionTimer();
    const root = document.getElementById('gamesRoot');
    if(!root || !session) return;
    gState.gamesPlayed++;
    const total = session.gameId === 'blitz' ? Math.max(1, session.idx) : session.deck.length;
    const pct = total ? Math.round(session.correctCount / total * 100) : 0;
    const wonSibawayh = session.gameId === 'sibawayh' && session.hearts > 0 && session.idx >= total;
    if(wonSibawayh){ gState.clearedBosses++; gState.dirhams += 50; }
    saveGameState();
    if(pct >= 60 || wonSibawayh) FaseehAudio.play('victory');

    const rk = getRankInfo(gState.xp);
    root.innerHTML = `
      <div class="g-summary-card theme-${session.meta.theme}">
        <div class="g-sum-crown">${wonSibawayh ? '👑' : pct >= 80 ? '🏆' : '📜'}</div>
        <h2>${wonSibawayh ? 'ظَفِرْتَ بِمُنَاظَرَةِ سِيبَوَيْه!' : 'اكتملتْ جولةُ ' + esc(session.meta.title)}</h2>
        <div class="g-sum-pct">${pct}%</div>
        <p class="g-sum-sub">أصبتَ في <b>${session.correctCount}</b> من <b>${total}</b> مسائل • حصدتَ <b>+${session.score}</b> نقطة بيان</p>
        <div class="g-sum-rankbox">
          <span>${rk.current.icon} مقامُك: <b>${esc(rk.current.title)}</b></span>
          <span>🪙 رصيدُك: <b>${gState.dirhams}</b> درهمًا</span>
        </div>
        <div class="g-sum-actions">
          <button class="g-confirm-btn ready" id="gReplayBtn">🔄 جولةٌ جديدةٌ بمسائلَ مختلفة</button>
          <button class="g-back-lobby-btn" id="gBackLobbyBtn">🏛️ العودةُ إلى ميدانِ الألعاب (١٦ لعبة)</button>
        </div>
      </div>
    `;
    const gid = session.gameId;
    document.getElementById('gReplayBtn').addEventListener('click', () => { FaseehAudio.play('tap'); startGame(gid); });
    document.getElementById('gBackLobbyBtn').addEventListener('click', () => { FaseehAudio.play('tap'); renderLobby(); });
  }

  window.FaseehGames = {
    renderLobby, startGame,
    getState: () => gState,
    getRankInfo: () => getRankInfo(gState.xp),
    masteryPct,
    isPlaying: () => !!session,
    exitToLobby: renderLobby,
    Audio: FaseehAudio
  };
})();

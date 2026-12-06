/* ============================================================
   فَصِيح — نِظَامُ الحِسَابَاتِ وَالنَّسْخِ السَّحَابِيّ
   (Faseeh Accounts • Drive Backup • Firebase Cloud Sync)
   ============================================================ */
(function () {
  'use strict';

  const ACCOUNTS_KEY = 'faseeh_accounts_v5';
  const FIREBASE_CFG_KEY = 'faseeh_firebase_cfg_v5';
  const AVATARS = ['🦁', '🦅', '🦊', '🐯', '🦉', '🐼', '🦌', '🐺', '🌟', '📜', '🪶', '👑'];
  const AGE_TIERS = [
    { id: 't13', label: '١٣–١٧ • التأسيس الثانوي واليافعين', desc: 'نصوص ومسابقات مُناسبة للسنّ المدرسي، توجيهٌ لطيف.' },
    { id: 't18', label: '١٨–٢٤ • الشباب والجامعيون', desc: 'تحديات أعمق ومحتوى أدبي وجامعي.' },
    { id: 't25', label: '٢٥+ • المثقفون والكبار', desc: 'نصوص عالية ومسابقات المُحَقِّقين.' },
    { id: 'tpro', label: 'المتخصصون والمعلمون', desc: 'أعلى طبقات الصعوبة والشواهد العلمية.' }
  ];

  /* ---------- أدوات ---------- */
  function uid() { return 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function todayStr() { return new Date().toISOString().slice(0, 10); }
  function readStore() {
    try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || { activeId: null, profiles: {} }; }
    catch (e) { return { activeId: null, profiles: {} }; }
  }
  function writeStore(s) {
    try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function defaultProfile(name, avatar, ageTier) {
    return {
      id: uid(),
      name: name || 'لاعب فصيح',
      avatar: avatar || AVATARS[0],
      ageTier: ageTier || 't13',
      createdAt: Date.now(),
      theme: 'light',
      music: { track: 'off', volume: 0.5, loop: true, shuffle: false },
      muted: false,
      stats: { xp: 0, dirhams: 80, streak: 0, bestStreak: 0, blitzBest: 0, gamesPlayed: 0, perfectRounds: 0 },
      mastery: { usul: { ok: 0, total: 0 }, nahw: { ok: 0, total: 0 }, sarf: { ok: 0, total: 0 }, balagha: { ok: 0, total: 0 } },
      weakLetters: {},   // letter -> miss count
      weakWords: {},     // word -> miss count
      gameXP: {},        // gameId -> xp
      seenQuestionIds: {}, // gameId -> [ids]
      seenAt: {},          // qid -> آخرُ زمنِ عرضٍ (للمراجعةِ الدوريَّةِ «تذكَّر يا فصيح»)
      seenPrompts: {},     // gameId -> [بصماتُ نصوصِ الأسئلةِ المعروضة] لمنعِ تكرارِ النصِّ نفسِه
      orientation: { weights: { quran_turath: 1, adab_shir: 1, lugha: 1, balagha: 1, mantiq: 1 } },
      daily: { lastDate: null, streak: 0, lastChallenge: null },
      srsQueue: [],       // {game, qid, due, box}
      certificates: [],  // {id, game, rank, date, score}
      customQuestions: []
    };
  }

  const store = readStore();
  if (!store.activeId || !store.profiles[store.activeId]) {
    const p = defaultProfile('الحساب الأول', AVATARS[0], 't13');
    store.profiles[p.id] = p;
    store.activeId = p.id;
    writeStore(store);
  }

  /* ---------- الواجهة العامة للحسابات ---------- */
  const FaseehAccounts = {
    AVATARS, AGE_TIERS,
    list() { return Object.values(store.profiles).map(p => ({ id: p.id, name: p.name, avatar: p.avatar, ageTier: p.ageTier })); },
    active() { return store.profiles[store.activeId]; },
    get(id) { return store.profiles[id]; },
    activeId() { return store.activeId; },
    create(name, avatar, ageTier) {
      const p = defaultProfile(name, avatar, ageTier);
      store.profiles[p.id] = p;
      store.activeId = p.id;
      writeStore(store);
      this._emit('change');
      return p.id;
    },
    switch(id) {
      if (store.profiles[id]) { store.activeId = id; writeStore(store); this._emit('change'); return true; }
      return false;
    },
    remove(id) {
      if (Object.keys(store.profiles).length <= 1) return false;
      delete store.profiles[id];
      if (store.activeId === id) store.activeId = Object.keys(store.profiles)[0];
      writeStore(store); this._emit('change'); return true;
    },
    rename(id, name) { if (store.profiles[id]) { store.profiles[id].name = name; writeStore(store); this._emit('change'); } },
    setAgeTier(id, t) { if (store.profiles[id]) { store.profiles[id].ageTier = t; writeStore(store); this._emit('change'); } },
    setAvatar(id, a) { if (store.profiles[id]) { store.profiles[id].avatar = a; writeStore(store); this._emit('change'); } },
    update(fn) { fn(store.profiles[store.activeId]); writeStore(store); },
    setTheme(theme) { const p = this.active(); p.theme = theme; writeStore(store); this._emit('theme', theme); },
    exportSnapshot() {
      const p = this.active();
      return JSON.stringify({ app: 'faseeh', version: 5, exportedAt: Date.now(), profile: p }, null, 0);
    },
    // مرشِّحُ حقولٍ للملفاتِ المستوردة: أنواعٌ محقَّقةٌ وسقوفُ أطوالٍ — والمجهولُ يُهْمَلُ
    _sanitizeImpl(src) {
      const out = {};
      const num = v => (typeof v === 'number' && isFinite(v) && v >= 0 && v <= 1e9) ? Math.floor(v) : undefined;
      const str = (v, cap) => (typeof v === 'string') ? v.slice(0, cap) : undefined;
      const strs = arr => (Array.isArray(arr) ? arr.filter(x => typeof x === 'string').slice(0, 8000) : undefined);
      out.name = (typeof src.name === 'string') ? src.name.replace(/[<>]/g, '').slice(0, 60) : undefined;
      out.avatar = str(src.avatar, 8);
      out.ageTier = ['t13','t18','t25','tpro'].includes(src.ageTier) ? src.ageTier : undefined; // المراحلُ المعرَّفةُ في التطبيق (تدقيقُ #8)
      const stats = {}; let hasStats = false;
      if (src.stats && typeof src.stats === 'object') {
        for (const k of ['xp','dirhams','streak','wordsRead','mistakes','sessions']) {
          const v = num(src.stats[k]); if (v !== undefined) { stats[k] = v; hasStats = true; }
        }
      }
      if (hasStats) out.stats = stats;
      if (src.mastery && typeof src.mastery === 'object') {
        const m = {}; let ok = false;
        for (const k in src.mastery) { const v = num(src.mastery[k]); if (v !== undefined && k.length <= 24) { m[k] = v; ok = true; } }
        if (ok) out.mastery = m;
      }
      if (src.seenQuestionIds && typeof src.seenQuestionIds === 'object') {
        const sq = {}; let ok = false;
        for (const g in src.seenQuestionIds) { const a = strs(src.seenQuestionIds[g]); if (a && g.length <= 24) { sq[g] = a; ok = true; } }
        if (ok) out.seenQuestionIds = sq;
      }
      if (['night','day','auto','light'].includes(src.theme)) out.theme = src.theme;
      // استعادةُ بقيةِ تقدُّمِ المستخدمِ بأنواعٍ وسقوفٍ محقَّقة (تدقيقُ #3: النسخةُ الاحتياطيةُ لا تُسقط شيئًا)
      const numMap = o => { const m = {}; let ok = false;
        for (const k in (o || {})) { const v = num(o[k]); if (v !== undefined && k.length <= 40) { m[k] = v; ok = true; } }
        return ok ? m : undefined; };
      out.seenAt = numMap(src.seenAt);
      out.gameXP = numMap(src.gameXP);
      out.weakWords = numMap(src.weakWords);
      out.weakLetters = numMap(src.weakLetters);
      if (src.seenPrompts && typeof src.seenPrompts === 'object') {
        const sp = {}; let ok = false;
        for (const g in src.seenPrompts) { const a = strs(src.seenPrompts[g]); if (a && g.length <= 24) { sp[g] = a; ok = true; } }
        if (ok) out.seenPrompts = sp;
      }
      if (src.stats && typeof src.stats === 'object') {
        const s2 = {};
        for (const k of ['bestStreak','blitzBest','gamesPlayed','perfectRounds']) {
          const v = num(src.stats[k]); if (v !== undefined) s2[k] = v;
        }
        out.stats2 = s2;
      }
      if (src.daily && typeof src.daily === 'object') {
        out.daily = { lastDate: str(src.daily.lastDate, 10) || null, streak: num(src.daily.streak) || 0, lastChallenge: null };
      }
      if (Array.isArray(src.certificates)) {
        out.certificates = src.certificates.slice(0, 200).filter(c => c && typeof c === 'object').map(c => ({
          id: str(c.id, 40), game: str(c.game, 24), rank: str(c.rank, 60), date: num(c.date), score: num(c.score)
        }));
      }
      if (Array.isArray(src.srsQueue)) {
        out.srsQueue = src.srsQueue.slice(0, 2000).filter(x => x && typeof x.qid === 'string')
          .map(x => ({ game: str(x.game, 24), qid: str(x.qid, 60), due: num(x.due), box: num(x.box) }));
      }
      if (Array.isArray(src.customQuestions)) out.customQuestions = src.customQuestions.slice(0, 500).filter(x => x && typeof x === 'object');
      if (src.music && typeof src.music === 'object') {
        out.music = { track: str(src.music.track, 40) || 'off',
                      volume: (typeof src.music.volume === 'number' && src.music.volume >= 0 && src.music.volume <= 1) ? src.music.volume : 0.5,
                      loop: !!src.music.loop, shuffle: !!src.music.shuffle };
      }
      if (typeof src.muted === 'boolean') out.muted = src.muted;
      return out;
    },
    importSnapshot(jsonStr) {
      try {
        const obj = JSON.parse(jsonStr);
        if (!obj || !obj.profile || obj.app !== 'faseeh') return { ok: false, error: 'ملف غير صالح' };
        // استيراد كحساب جديد للحفاظ على الحسابات الحالية
        const src = obj.profile;
        // تحقُّقُ أنواعِ الحقولِ من ملفٍ خارجيٍّ (نقطةُ سريعةُ التدقيق): لا ثقةَ بلا مرشِّح
        if (typeof src !== 'object' || src === null) return { ok: false, error: 'ملف غير صالح' };
        if (typeof src.name !== 'string' || src.name.length > 60) return { ok: false, error: 'اسم غير صالح في الملف' };
        const clean = this._sanitizeImpl(src);
        const np = defaultProfile((clean.name || 'لاعب فصيح') + ' (مستورد)', clean.avatar, clean.ageTier);
        // دمجٌ مشروط: القيمةُ undefined لا تطمسُ الافتراضيَّ (تدقيقُ #3 و#8)
        Object.keys(clean).forEach(k => {
          if (k === 'stats2') return;
          if (clean[k] !== undefined) np[k] = clean[k];
        });
        if (clean.stats2) Object.keys(clean.stats2).forEach(k => { if (clean.stats2[k] !== undefined) np.stats[k] = clean.stats2[k]; });
        np.id = uid();
        store.profiles[np.id] = np;
        store.activeId = np.id;
        writeStore(store); this._emit('change');
        return { ok: true, id: np.id };
      } catch (e) { return { ok: false, error: e.message }; }
    },
    // تسجيل الأسئلة المُحَلولة لمنع التكرار
    // بصمةُ نصِّ السؤال: تمنعُ عودةَ النصِّ نفسِه بمعرّفٍ آخر (تدقيقُ #11)
    promptKey(q) {
      const s = String(q && q.prompt ? q.prompt : '').replace(/[\u064B-\u0652\u0640\s«»؟?.,:،؛]/g, '');
      let h = 5381;
      for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
      return 'p' + (h >>> 0).toString(36);
    },
    markSeen(gameId, qid, promptHash) {
      const p = this.active();
      if (!p.seenAt) p.seenAt = {};
      p.seenAt[qid] = Date.now(); // كلُّ سؤالٍ عُرضَ يُوقَّتُ — ولا يُعرَضُ مرَّةً أخرى في أيِّ لعبة
      if (!p.seenQuestionIds[gameId]) p.seenQuestionIds[gameId] = [];
      const arr = p.seenQuestionIds[gameId];
      if (!arr.includes(qid)) { arr.push(qid); if (arr.length > 4000) arr.splice(0, arr.length - 4000); }
      if (promptHash) {
        if (!p.seenPrompts) p.seenPrompts = {};
        if (!p.seenPrompts[gameId]) p.seenPrompts[gameId] = [];
        const pr = p.seenPrompts[gameId];
        if (!pr.includes(promptHash)) { pr.push(promptHash); if (pr.length > 6000) pr.splice(0, pr.length - 6000); }
      }
      // كتابةٌ مؤجَّلةٌ (تدقيقُ #13): لا JSON.stringify للمتجرِ كله عند كل سؤال — دفعةٌ واحدةٌ بعد انتهاء النشاط
      this._dirty = true;
      if (this._flushTimer) clearTimeout(this._flushTimer);
      this._flushTimer = setTimeout(() => { this._flushTimer = null; if (this._dirty) { this._dirty = false; writeStore(store); } }, 1200);
    },
    // القائمةُ العامَّة: اتحادُ ما عُرضَ في كلِّ الألعاب — منعُ التكرارِ عبرَ الألعابِ كلِّها
    getSeen(gameId) {
      const s = this.active().seenQuestionIds || {};
      const out = [];
      for (const k in s) { const a = s[k] || []; for (let i = 0; i < a.length; i++) { const id = a[i]; if (out.indexOf(id) < 0) out.push(id); } }
      return out;
    },
    // مجموعةٌ سريعةٌ (Set) للاستثناءِ في بناءِ البركاتِ — تَحلُّ محلَّ بحثٍ خطّيٍّ على كلِّ سؤالٍ (تدقيقُ #13)
    getSeenSet() {
      const p = this.active();
      const s = p.seenQuestionIds || {};
      const set = new Set();
      for (const k in s) { const a = s[k] || []; for (let i = 0; i < a.length; i++) set.add(a[i]); }
      const pr = p.seenPrompts || {};
      for (const g in pr) { const a = pr[g] || []; for (let i = 0; i < a.length; i++) set.add(a[i]); }
      return set;
    },
    touchSeen(qid) { const p = this.active(); if (!p.seenAt) p.seenAt = {}; p.seenAt[qid] = Date.now(); writeStore(store); },
    getSeenAt() { return (this.active().seenAt || {}); },
    // المراجعةُ نجحت: يُرفَعُ السؤالُ من قائمةِ الضعفِ مهما كانت اللعبةُ التي خطئَ فيها
    resolveWrong(qid) {
      const p = this.active();
      if (!Array.isArray(p.srsQueue) || !p.srsQueue.length) return;
      const before = p.srsQueue.length;
      p.srsQueue = p.srsQueue.filter(x => x.qid !== qid);
      if (p.srsQueue.length !== before) writeStore(store);
    },
    // المراجعة الذكية (SM-2 مبسّط)
    recordResult(gameId, qid, correct, letter, word) {
      const p = this.active();
      if (correct) {
        const i = p.srsQueue.findIndex(x => x.qid === qid && x.game === gameId);
        if (i >= 0) p.srsQueue.splice(i, 1);
      } else {
        if (letter) { p.weakLetters[letter] = (p.weakLetters[letter] || 0) + 1; }
        if (word) { p.weakWords[word] = (p.weakWords[word] || 0) + 1; }
        const existing = p.srsQueue.find(x => x.qid === qid && x.game === gameId);
        if (existing) { existing.box = Math.max(0, existing.box - 1); existing.due = Date.now() + 60e3 * Math.pow(2, existing.box); }
        else p.srsQueue.push({ game: gameId, qid, box: 0, due: Date.now() + 60e3 });
      }
      writeStore(store);
    },
    addCertificate(cert) {
      const p = this.active();
      if (!Array.isArray(p.certificates)) p.certificates = [];
      // لا شهادةَ مكرَّرةً لنفسِ اللعبةِ والرتبةِ في اليومِ نفسِه (تدقيقٌ متوسط: تكرارٌ عندَ إعادةِ الرسم)
      const day = todayStr();
      const dup = p.certificates.filter(c => c && c.gameTitle === cert.gameTitle && c.rank === cert.rank && c.date === day).pop();
      if (dup) { dup.score = cert.score; dup.at = Date.now(); writeStore(store); this._emit('cert'); return dup; }
      cert.id = 'c' + Date.now().toString(36);
      cert.date = day;
      p.certificates.push(cert);
      writeStore(store); this._emit('cert');
      return cert;
    },
    addCustomQuestion(q) { const p = this.active(); p.customQuestions.push(q); writeStore(store); },
    getCustomQuestions() { return this.active().customQuestions; },
    // الاستماع للأحداث
    _subs: [],
    onChange(fn) { this._subs.push(fn); },
    _emit(ev, data) { this._subs.forEach(fn => { try { fn(ev, data); } catch (e) {} }); }
  };

  /* ============================================================
     النَّسْخُ الاحْتِيَاطِيّ عَنْ طَرِيقِ Google Drive (صِفْرُ إعْدَادَات)
     عبر جسر Android SAF + fallback لتنزيل/رفع ملف JSON
     ============================================================ */
  const FaseehBackup = {
    isAndroidBridge() { return typeof window.AndroidBridge !== 'undefined'; },
    // كلُّ رابطٍ يأتي من الإعداداتِ أو يُبنى منها يُفحصُ قبلَ الاستخدام: https وحدَها، وما عداها يُرفَض (تدقيقُ فحص الروابط)
    safeHttps(u, fallback) {
      const s = String(u == null ? '' : u).trim();
      if (/^https:\/\//i.test(s)) return s;
      const f = String(fallback == null ? '' : fallback);
      return /^https:\/\//i.test(f) ? f : '';
    },
    // تصدير JSON وتنزيله / أو حفظه عبر SAF على أندرويد
    // على أندرويد: الحفظ عبر منتقي SAF يكون غير متزامن؛ تظهر نتيجته عبر window.onDriveBackupDone
    backup() {
      const json = FaseehAccounts.exportSnapshot();
      if (this.isAndroidBridge() && window.AndroidBridge.createDocument) {
        try {
          window.AndroidBridge.createDocument('faseeh-backup-' + todayStr() + '.json', json);
          return { ok: true, method: 'drive', pending: true };
        } catch (e) {}
      }
      // fallback: تنزيل ملف
      try {
        const blob = new Blob([json], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'faseeh-backup-' + todayStr() + '.json';
        document.body.appendChild(a); a.click(); a.remove();
      } catch (e) {}
      return { ok: true, method: 'file' };
    },
    // استيراد JSON من ملف / أو عبر SAF على أندرويد (غير متزامن عبر window.onDriveRestore)
    restoreFromFile(file) {
      return new Promise(resolve => {
        const r = new FileReader();
        r.onload = () => resolve(FaseehAccounts.importSnapshot(r.result));
        r.onerror = () => resolve({ ok: false, error: 'تعذّر القراءة' });
        r.readAsText(file);
      });
    },
    restore() {
      if (this.isAndroidBridge() && window.AndroidBridge.openDocument) {
        try {
          window.AndroidBridge.openDocument();
          return { ok: true, method: 'drive', pending: true };
        } catch (e) {}
      }
      return { ok: false, error: 'pick' }; // يحتاج اختيار ملف
    }
  };

  /* ============================================================
     مُزَامَنَةُ Firebase (جاهزة للتفعيل عند إضافة الإعدادات)
     Google Sign-In + Firestore عبر REST API
     ============================================================ */
  const FaseehCloud = {
    cfg: (function () { try { return JSON.parse(localStorage.getItem(FIREBASE_CFG_KEY)) || null; } catch (e) { return null; } })(),
    isConfigured() { return !!(this.cfg && this.cfg.apiKey && this.cfg.projectId); },
    saveConfig(c) {
      this.cfg = c;
      try { localStorage.setItem(FIREBASE_CFG_KEY, JSON.stringify(c)); }
      catch (e) { window.faseehSaveFailed && window.faseehSaveFailed(); }
    },
    // تسجيل الدخول عبر Google (في الويب عبر Popup؛ على أندرويد عبر الجسر الأصلي)
    async signInWithGoogle() {
      if (!this.isConfigured()) return { ok: false, error: 'not_configured' };
      if (FaseehBackup.isAndroidBridge() && window.AndroidBridge.firebaseGoogleSignIn) {
        return new Promise(res => window.AndroidBridge.firebaseGoogleSignIn(json => {
          // ردُّ الجسرِ نصٌّ خارجيٌّ قد يكونَ مشوّهًا — لا يُترَكُ JSON.parse بلا حماية
          let out = {};
          try { out = JSON.parse(json || '{}') || {}; } catch (e) { out = { ok: false, error: 'bad_bridge_json' }; }
          res(out);
        }));
      }
      // الويب: فتح رابط تسجيل الدخول (يتولاه المستخدم في مشروعه)
      const url = this.safeHttps(this.cfg.authUrl, 'https://faseeh-app.firebaseapp.com/__/auth/handler');
      if (!url) return { ok: false, error: 'bad_url' };
      window.open(url, '_blank');
      return { ok: true, method: 'web_popup' };
    },
    // رفع لقطة الحساب إلى Firestore
    async pushProfile(token) {
      if (!this.isConfigured()) return { ok: false };
      const p = FaseehAccounts.active();
      const url = this.safeHttps(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(this.cfg.projectId)}/databases/(default)/documents/profiles/${encodeURIComponent(p.id)}?key=${encodeURIComponent(this.cfg.apiKey)}`);
      if (!url) return { ok: false, error: 'bad_url' };
      const body = { fields: { snapshot: { stringValue: FaseehAccounts.exportSnapshot() }, name: { stringValue: p.name }, updatedAt: { integerValue: Date.now() } } };
      try {
        const r = await fetch(url, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (token || '') }, body: JSON.stringify(body) });
        return { ok: r.ok };
      } catch (e) { return { ok: false, error: e.message }; }
    },
    async pullProfiles(token) {
      if (!this.isConfigured()) return [];
      const url = this.safeHttps(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(this.cfg.projectId)}/databases/(default)/documents/profiles?key=${encodeURIComponent(this.cfg.apiKey)}`);
      if (!url) return [];
      try {
        const r = await fetch(url, { headers: { Authorization: 'Bearer ' + (token || '') } });
        const j = await r.json();
        return (j.documents || []).map(d => ({ id: d.name.split('/').pop(), name: (d.fields && d.fields.name && d.fields.name.stringValue) || 'مستخدم' }));
      } catch (e) { return []; }
    },
    // لوحة الصدارة السحابية
    async submitScore(token, score, rank) {
      if (!this.isConfigured()) return { ok: false };
      const p = FaseehAccounts.active();
      const url = this.safeHttps(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(this.cfg.projectId)}/databases/(default)/documents/leaderboard?key=${encodeURIComponent(this.cfg.apiKey)}`);
      if (!url) return { ok: false, error: 'bad_url' };
      const body = { fields: { name: { stringValue: p.name }, avatar: { stringValue: p.avatar }, score: { integerValue: score }, rank: { stringValue: rank || '' }, updatedAt: { integerValue: Date.now() } } };
      try { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (token || '') }, body: JSON.stringify(body) }); return { ok: r.ok }; }
      catch (e) { return { ok: false }; }
    },
    async getLeaderboard(token) {
      if (!this.isConfigured()) return [];
      const url = this.safeHttps(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(this.cfg.projectId)}/databases/(default)/documents/leaderboard?orderBy=score%20desc&pageSize=50&key=${encodeURIComponent(this.cfg.apiKey)}`);
      if (!url) return [];
      try { const r = await fetch(url, { headers: { Authorization: 'Bearer ' + (token || '') } }); const j = await r.json(); return (j.documents || []).map(d => {
          const f = (d && d.fields) || {};
          const sv = k => (f[k] && typeof f[k].stringValue === 'string') ? f[k].stringValue : '';
          const iv = k => { const n = parseInt((f[k] && f[k].integerValue) || '0', 10); return isFinite(n) ? n : 0; };
          return { name: sv('name') || 'مستخدم', avatar: sv('avatar') || '🧑', score: iv('score'), rank: sv('rank') };
        }); }
      catch (e) { return []; }
    }
  };

  window.FaseehAccounts = FaseehAccounts;
  window.FaseehBackup = FaseehBackup;
  window.FaseehCloud = FaseehCloud;
})();

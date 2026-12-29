/* =====================================================================
   فصيح — سجلُّ الأسئلةِ المعروضة (٦٫٠٣ · أُعيدَ بناؤه في ١٥٧)
   ---------------------------------------------------------------------
   قاعدةُ المالك: لا يُعرَضُ سؤالٌ مرّ على المستخدمِ حتى تُستنفَدَ أسئلةُ
   قسمِهِ ومستواه.

   التمثيلُ الجديد: **معرّفاتُ ما رآه** لكلِّ قسم، لا بتّاتٌ موضعيّة.
   السببُ المقيس: البتّاتُ كانت تُفهرَسُ بموضعِ الصفِّ في البنكِ المدمَج،
   وأيُّ تغيُّرٍ في مجموعةِ الأقسامِ (بنكُ الطوارئِ يدخلُ ويخرجُ بسباقِ
   التحميل) كان يُزيحُ المواضعَ فيُصفَّرُ السجلُّ أو تُقرأُ علامةُ سؤالٍ
   على سؤالٍ آخر. المعرّفاتُ لا تتحرّك: ما اختفى من الحزمةِ يُتجاهَل،
   وما بقيَ يبقى معلَّمًا، وتحديثُ بنكٍ لا يُلغي ما رآه الطفل.
   ===================================================================== */
(function () {
  'use strict';

  var K_IDS = 'faseeh_seen_ids_v1_';   /* + acc + '_' + level ← {section: [ids]} */
  var K_BITS_OLD = 'faseeh_seen_v1_';  /* الصيغةُ القديمةُ — تُهاجَرُ مرّةً واحدةً */
  var K_META_OLD = 'faseeh_seen_meta_v1_';
  var K_MIG = 'faseeh_seen_migrated_ids_v1';
  var cache = {};   /* acc::level → {ids, secIds, counts, level, acc, dirty} */
  var saveTimer = null;

  function accId() {
    try {
      var A = window.FaseehAccounts;
      var id = A && typeof A.activeId === 'function' ? A.activeId() : '';
      return id || 'guest';
    } catch (e) {
      return 'guest';
    }
  }
  function kIds(level, acc) { return K_IDS + (acc || accId()) + '_' + level; }
  function ckey(level, acc) { return (acc || accId()) + '::' + level; }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) {
    try { localStorage.setItem(k, v); return true; }
    catch (e) {
      /* ٢٨١: إن امتلأَ التخزينُ أو مُنِعَ لا يُفقدُ التقدّمُ صامتًا — تنبيهٌ لطيفٌ مرّةً واحدة */
      try {
        if (!window.__faseeh_lsWarned) {
          window.__faseeh_lsWarned = 1;
          if (typeof window.toast === 'function') window.toast('تقدُّمُك لا يُحفظُ على هذا الجهاز — المساحةُ أو إعداداتُ الخصوصيّةِ تمنعُ الحفظ.');
        }
      } catch (e2) {}
      return false;
    }
  }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function b64dec(str) {
    try {
      var bin = atob(str || ''), u8 = new Uint8Array(bin.length), i;
      for (i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      return u8;
    } catch (e) { return new Uint8Array(0); }
  }
  function secOf(q) {
    if (!q) return '';
    return String(q.section || q.sci || q._sci || '');
  }
  function idOf(q) {
    if (!q) return '';
    return String(q.id || '');
  }
  /* هل الحسابُ السابقُ «زائرًا»؟ = أقدمُ ملفٍّ على الجهاز (أو الاسمُ الافتراضي) */
  function isGuestAcc(id) {
    try {
      var prof = window.FaseehAccounts && FaseehAccounts.get ? FaseehAccounts.get(id) : null;
      if (!prof) return true;
      if (String(prof.name || '') === 'لاعب فصيح') return true;
      var all = window.FaseehAccounts.list ? FaseehAccounts.list() : [];
      var oldest = null;
      all.forEach(function (x) {
        var pr = FaseehAccounts.get ? FaseehAccounts.get(x.id) : null;
        if (pr && pr.createdAt && (oldest === null || pr.createdAt < oldest)) oldest = pr.createdAt;
      });
      return !!(prof.createdAt && oldest !== null && prof.createdAt === oldest);
    } catch (e) { return false; }
  }
  /* ١٥٩: التبنّي فورَ إنشاءِ الحسابِ أو الانتقالِ إليه — لا عندَ إعادةِ التحميل */
  function adoptNow() {
    flush();                       /* ١٥٩: نُفرِغُ الذاكرةَ أوّلًا — الملفُّ المخزَّنُ قد يكونُ أقدمَ من آخرِ علامةٍ (تأجيلُ ١٢٠٠مث) */
    var a = accId();
    var PRE = 'faseeh_seen_lastacc_v1_';
    var levels = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (k.indexOf(PRE) === 0) levels.push(k.slice(PRE.length));
      }
    } catch (e) { levels = []; }
    levels.forEach(function (level) {
      try {
        var prev = lsGet(PRE + level);
        if (!prev || prev === a) return;
        if (lsGet(kIds(level, a))) return;         /* الحسابُ الجديدُ له سجلٌّ — لا نُبدِّلُه */
        var _cs = cache[ckey(level, prev)];
        var pRaw = _cs ? JSON.stringify(_cs.ids) : lsGet(kIds(level, prev));
        if (!pRaw || !isGuestAcc(prev)) return;    /* لا توارثَ بين حسابَينِ مُسمَّيَين */
        lsSet(kIds(level, a), pRaw);
        delete cache[ckey(level, a)];
      } catch (e2) {}
    });
    levels.forEach(function (level) { try { lsSet(PRE + level, a); } catch (e3) {} });
    return levels.length;
  }
  /* خزنةُ مستوى: تُقرأُ مرّةً، وتُكتَبُ مُجمَّعة */
  function slot(level, acc) {
    var a = acc || accId();
    var ck = ckey(level, a);
    if (cache[ck]) return cache[ck];
    var raw = lsGet(kIds(level, a));
    /* ١٥٨: من زائرٍ («لاعب فصيح» الافتراضي) إلى حسابٍ جديد — كان السجلُّ يُفقَد.
       نتبنّى سجلَّ الحسابِ السابقِ فقط إن كان زائرًا، فلا يتوارثُ حسابانِ على جهازٍ واحد. */
    if (!raw) {
      try {
        var _prev = lsGet('faseeh_seen_lastacc_v1_' + level);
        if (_prev && _prev !== a) {
          var _pRaw = lsGet(kIds(level, _prev));
          if (_pRaw && isGuestAcc(_prev)) { lsSet(kIds(level, a), _pRaw); raw = _pRaw; }
        }
      } catch (e6) {}
    }
    try { lsSet('faseeh_seen_lastacc_v1_' + level, a); } catch (e7) {}
    var ids = {};
    try { ids = raw ? JSON.parse(raw) : {}; } catch (e) { ids = {}; }
    var s = { ids: ids, secIds: {}, counts: {}, level: level, acc: a, dirty: false, attached: false };
    cache[ck] = s;
    return s;
  }
  function scheduleSave(s) {
    s.dirty = true;
    if (saveTimer) return;
    saveTimer = setTimeout(function () { saveTimer = null; flush(); }, 1200);
  }
  function flush() {
    Object.keys(cache).forEach(function (ck) {
      var s = cache[ck];
      if (!s.dirty) return;
      try { lsSet(kIds(s.level, s.acc), JSON.stringify(s.ids)); s.dirty = false; } catch (e) {}
    });
  }
  try {
    document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); });
    window.addEventListener('pagehide', flush);
    window.addEventListener('beforeunload', flush);
  } catch (e) {}

  /* ربطُ السجلِّ بحزمةِ مستوى: نحسبُ أعدادَ كلِّ قسمٍ ومعرّفاتِه الحاليّة،
     ونُهاجِرُ صيغةَ البتّاتِ القديمةِ مرّةً واحدةً باستخدامِ مواضعِ هذه الحزمة. */
  function attach(bank, levelId, stamp) {
    if (!bank || !levelId) return false;
    var s = slot(levelId);
    s.secIds = {};
    s.counts = {};
    var keys = Object.keys(bank), i, j, k, rows;
    for (i = 0; i < keys.length; i++) {
      k = keys[i];
      rows = bank[k] || [];
      s.counts[k] = rows.length;
      if (!s.secIds[k]) s.secIds[k] = {};
      for (j = 0; j < rows.length; j++) {
        if (rows[j] && rows[j].id) s.secIds[k][String(rows[j].id)] = 1;
      }
    }
    s.attached = true;
    s.stamp = stamp || '';
    /* هجرةٌ من البتّاتِ القديمةِ: تُترجَمُ إلى معرّفاتٍ بهذه الحزمةِ ثمّ تُحذَف */
    try {
      var migrated = lsGet(K_MIG + '_' + levelId);
      if (!migrated) {
        var oldMeta = JSON.parse(lsGet(K_META_OLD + s.acc + '_' + levelId) || lsGet(K_META_OLD + levelId) || 'null');
        var oldBits = b64dec(lsGet(K_BITS_OLD + s.acc + '_' + levelId) || lsGet(K_BITS_OLD + levelId) || '');
        if (oldMeta && oldMeta.sections && oldBits.length) {
          for (i = 0; i < oldMeta.sections.length; i++) {
            var sec = oldMeta.sections[i];
            rows = bank[sec.key] || [];
            if (!s.ids[sec.key]) s.ids[sec.key] = [];
            var have = {};
            for (j = 0; j < s.ids[sec.key].length; j++) have[s.ids[sec.key][j]] = 1;
            var lim = Math.min(sec.count, rows.length);
            for (j = 0; j < lim; j++) {
              var pos = sec.start + j;
              if ((pos >> 3) < oldBits.length && (oldBits[pos >> 3] & 1 << (pos & 7))) {
                var id = String(rows[j] && rows[j].id || '');
                if (id && !have[id]) { s.ids[sec.key].push(id); have[id] = 1; }
              }
            }
          }
          s.dirty = true;
        }
        lsSet(K_MIG + '_' + levelId, '1');
      }
    } catch (e) {}
    return true;
  }
  function isSeen(q) {
    if (!q) return false;
    var lvl = q._lvl || (window.FaseehBankRemote && FaseehBankRemote.currentLevel ? FaseehBankRemote.currentLevel() : '');
    if (!lvl) return false;
    var s = slot(lvl);
    var sec = secOf(q), id = idOf(q);
    if (!sec || !id) return false;
    var arr = s.ids[sec];
    if (!arr) return false;
    for (var i = 0; i < arr.length; i++) if (arr[i] === id) return true;
    return false;
  }
  function mark(q) {
    if (!q) return false;
    var lvl = q._lvl || (window.FaseehBankRemote && FaseehBankRemote.currentLevel ? FaseehBankRemote.currentLevel() : '');
    if (!lvl) return false;
    var s = slot(lvl);
    var sec = secOf(q), id = idOf(q);
    if (!sec || !id) return false;
    if (!s.ids[sec]) s.ids[sec] = [];
    for (var i = 0; i < s.ids[sec].length; i++) if (s.ids[sec][i] === id) return true;
    s.ids[sec].push(id);
    scheduleSave(s);
    return true;
  }
  function sectionTotal(key, level) {
    var lvl = level || (window.FaseehBankRemote && FaseehBankRemote.currentLevel ? FaseehBankRemote.currentLevel() : '');
    if (!lvl) return 0;
    var s = slot(lvl);
    if (s.counts[key] != null) return s.counts[key];
    var rows = (window.FaseehImportedBank || {})[key] || [];
    return rows.length;
  }
  function sectionRemaining(key, level) {
    var lvl = level || (window.FaseehBankRemote && FaseehBankRemote.currentLevel ? FaseehBankRemote.currentLevel() : '');
    if (!lvl) return 0;
    var s = slot(lvl);
    var total = sectionTotal(key, lvl);
    /* ١٥٩: حسابٌ جديدٌ ينتقلُ إليه المستخدمُ في الجلسةِ نفسِها لم يكنْ يُربَطُ بالحزمةِ
       فتُقرأُ باقتُهُ كاملةً (٦٢ بدلَ ٥٠) حتى إعادةِ التحميل. نربطُهُ هنا عندَ أوّلِ قراءة. */
    if (!s.secIds[key] && window.FaseehImportedBank) {
      try { attach(window.FaseehImportedBank, lvl, null); } catch (e9) {}
    }
    var known = s.secIds[key];
    var seenIds = s.ids[key] || [];
    var left = 0;
    if (known) {
      for (var i = 0; i < seenIds.length; i++) { if (known[seenIds[i]]) left++; }
      return Math.max(0, total - left);
    }
    return total;
  }
  function resetSection(key, level) {
    var lvl = level || (window.FaseehBankRemote && FaseehBankRemote.currentLevel ? FaseehBankRemote.currentLevel() : '');
    if (!lvl) return false;
    var s = slot(lvl);
    s.ids[key] = [];
    s.dirty = true;
    flush();
    return true;
  }
  function resetLevel(level) {
    var lvl = level || (window.FaseehBankRemote && FaseehBankRemote.currentLevel ? FaseehBankRemote.currentLevel() : '');
    if (!lvl) return false;
    var s = slot(lvl);
    s.ids = {};
    s.dirty = true;
    flush();
    return true;
  }
  function migrateLegacy() { return true; }

  window.FaseehSeen = {
    attach: attach,
    isSeen: isSeen,
    mark: mark,
    sectionTotal: sectionTotal,
    sectionRemaining: sectionRemaining,
    resetSection: resetSection,
    resetLevel: resetLevel,
    migrateLegacy: migrateLegacy,
    flush: flush,
    onAccountChange: adoptNow,
    _debug: function (level) {
      var s = slot(level || '');
      var n = 0, k;
      for (k in s.ids) if (s.ids.hasOwnProperty(k)) n += s.ids[k].length;
      return { seen: n, sections: Object.keys(s.ids).length, attached: !!s.attached };
    }
  };
})();

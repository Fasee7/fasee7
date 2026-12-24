/* =====================================================================
   فصيح — مديرُ البنكِ الكاملِ من الأصولِ (M3-c — تصميمُ صاحبِ المشروعِ ٦٫٠٠ «أبسطُ وأضمنُ»):
   لا إنترنتَ ولا GitHub ولا سيرفرَ. فتحةُ البنكِ bank-slot.gz مضمَّنةٌ (أصلٌ واحدٌ قابلٌ للاستبدالِ)
   في أصولِ الـAPK كما هوَ (بلا فكِّ ضغطٍ في المستودعِ):
     البيانُ bank-slot.json يذكرُ الإصدارَ والحجمَ وmd5 (v6t: 17,953,168 · 7c14ac8a…)
   الدورةُ:
     أولُ تشغيلٍ: قراءةٌ من الأصولِ → فكُّ GZIP بتدفقٍ إلى ملفٍّ داخليٍّ
       (files/bank/bank-slot.json المفكوكُ) بشريطِ تقدُّمٍ قصيرٍ → حفظُ الإصدارِ ومؤشِّرِ «تمَّ».
     كلُّ تشغيلٍ بعدَ ذلكَ: قراءةُ البنكِ من الملفِّ المفكوكِ حصرًا (بلا فكٍّ ثانيةً).
   شكلُ الملفِّ: كائنُ JSON مفاتيحُهُ أسماءُ الأقسامِ (٣٢ قسمًا) وقيمةُ كلِّ مفتاحٍ
     مصفوفةُ صفوفٍ، وsection في كلِّ صفٍّ يطابقُ مفتاحَهُ — يُقرأُ كما هوَ.
   البنكُ الطارئُ المضمَّنُ (١٥٠٠ صفًّا) لمحرِّكِ الألعابِ حصرًا؛ شاشةُ الأقسامِ من
   البنكِ الكاملِ حصرًا (فاصْلٌ تامٌّ: ingest بالاستبدالِ للكاملِ فقط).
   ===================================================================== */
(function () {
  'use strict';

  /* فتحةُ البنكِ (توجيهُ المالكِ «الأصلُ الواحدُ»): أصلٌ واحدٌ bank-slot.gz + بيانُ bank-slot.json
     (version/size/md5) — البوابتانِ تُقرآنِ من البيانِ وقتَ التشغيلِ فاستبدالُ الأصلِ بملفٍّ واحدٍ
     (معَ بيانهِ) لا يمسُّ المنطقَ ولا يفتضي إعادةَ بناءٍ من الصفرِ (tools/swap-bank.sh) */
  var CONFIG = {
    VERSION: 'v7w-kids',
    SLOT_GZ: 'bank-slot.gz',
    SLOT_MANIFEST: 'bank-slot.json',
    SIZE: 17952744,
    MD5: 'f351b08c399c1f3cfd40c39533df07da',
    GZ_REL: 'bank/bank-slot.gz',
    JSON_REL: 'bank/bank-slot.json'
  };
  var LS_VERSION = 'faseeh_bank_version';

  var state = 'idle';        /* idle|decompress|reading|parsing|ready|error|web-loading */
  var pct = 0;
  var errKind = '';
  var progressCbs = [];
  var stateCbs = [];
  var booted = false;

  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  function setState(s) {
    state = s;
    stateCbs.slice().forEach(function (f) { try { f(s); } catch (e) {} });
  }
  function setPct(p) {
    pct = Math.max(0, Math.min(100, Math.round(p)));
    progressCbs.slice().forEach(function (f) { try { f(pct); } catch (e) {} });
  }
  function bridge() { return window.AndroidBridge || null; }

  /* إدخالُ نصِّ JSON الكاملِ — شاشةُ الأقسامِ من البنكِ الكاملِ بالاستبدالِ */
  function ingestFullText(text) {
    setState('parsing');
    var L = window.FaseehBankLoader;
    var r = L.loadFromFileText(text, { name: CONFIG.SLOT_GZ, source: 'assets-' + CONFIG.VERSION, replace: true });
    if (!r.ok || !r.added) { fail(r.err || 'بنكٌ فارغٌ'); return false; }
    lsSet(LS_VERSION, CONFIG.VERSION); /* مؤشِّرُ «تمَّ» + الإصدارُ */
    setState('ready');
    setPct(100);
    return true;
  }

  function fail(kind) {
    errKind = kind || 'io';
    setState('error');
  }

  /* المسارُ الأصليُّ: bankFromAssets (نسخٌ وفكُّ ضغطٍ بتقدُّمٍ من الأصولِ) → قراءةٌ مجزَّأةٌ → تغذيةٌ */
  function nativeRun(force) {
    var B = bridge();
    var rid = 'ba' + Date.now();
    var first = !(lsGet(LS_VERSION) === CONFIG.VERSION);
    if (first) { setState('decompress'); setPct(0); }
    var prevDone = window.__onBankDone, prevProg = window.__onBankProgress;
    window.__onBankProgress = function (ridIn, recv, total) {
      if (ridIn !== rid) { if (prevProg) prevProg(ridIn, recv, total); return; }
      if (first) setPct(recv / (total > 0 ? total : CONFIG.SIZE) * 100);
    };
    window.__onBankDone = function (ridIn, ok, kind) {
      if (ridIn !== rid) { if (prevDone) prevDone(ridIn, ok, kind); return; }
      window.__onBankProgress = prevProg; window.__onBankDone = prevDone;
      if (!ok) { fail(kind || 'io'); return; }
      setState('reading');
      readFullJson(B, rid);
    };
    B.bankFromAssets(rid, CONFIG.GZ_REL, CONFIG.JSON_REL, force ? '1' : (first ? '1' : '0'));
  }

  /* القراءةُ مجزَّأةً من الملفِّ المفكوكِ (~١٢١MB) — كلُّ تشغيلٍ بعدَ الأولِ */
  function readFullJson(B, rid) {
    var chunks = [];
    var prevChunk = window.__onBankChunk, prevEnd = window.__onBankChunkEnd;
    window.__onBankChunk = function (ridIn, seq, piece) {
      if (ridIn !== rid) { if (prevChunk) prevChunk(ridIn, seq, piece); return; }
      chunks.push(piece);
    };
    window.__onBankChunkEnd = function (ridIn, totalSeq) {
      if (ridIn !== rid) { if (prevEnd) prevEnd(ridIn, totalSeq); return; }
      window.__onBankChunk = prevChunk; window.__onBankChunkEnd = prevEnd;
      if (totalSeq < 0) { fail('read'); return; }
      ingestFullText(chunks.join(''));
      chunks.length = 0;
    };
    B.bankTextChunks(rid, CONFIG.JSON_REL, 2097152);
  }

  /* مسارُ الويبِ (بلا جسرٍ — للمعاينةِ والاختبارِ حصرًا): قراءةُ البيانِ ثمَّ جلبُ الأصلِ الواحدِ
     نسبيًّا وبوابةُ الحجمِ ثمَّ فكُّ الضغطِ في المتصفحِ (md5 غيرُ متاحٍ في المتصفحِ —
     سلامةُ الغلافِ تتحققُ بالحجمِ والفكِّ والبنيةِ، وmd5 تتحققُ أصليًّا وعندَ البناءِ) */
  function webRun() {
    if (typeof window.fetch !== 'function' || typeof window.DecompressionStream !== 'function') {
      setState('error'); errKind = 'web-no-support'; return;
    }
    setState('decompress'); setPct(0);
    /* ١٦٦: البيانُ نفسُه يُجلَبُ بلا تخزينٍ مؤقّتٍ — بيانٌ قديمٌ في الكاشِ يُبطلُ كلَّ ما بعدَه */
    fetch(CONFIG.SLOT_MANIFEST + '?ts=' + Date.now(), { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP_' + r.status + ' في ' + CONFIG.SLOT_MANIFEST);
      return r.json();
    }).then(function (man) {
      var total = man && man.size ? man.size : CONFIG.SIZE;
      var ver = encodeURIComponent((man && man.version) || CONFIG.VERSION);
      setPct(5);
      /* ١٦٦: كسرُ الكاشِ بالنسخةِ لا بالحجم — زائرٌ عنده الملفُّ القديمُ في الكاشِ كانَ يقرأُ
         بيانًا جديدًا فتفشلُ بوّابةُ الحجمِ ويُحرَمُ البنكَ كلَّه. */
      function grab(url) {
        return fetch(url, { cache: 'no-store' }).then(function (resp) {
          if (!resp.ok) throw new Error('HTTP_' + resp.status + ' في ' + CONFIG.SLOT_GZ);
          return resp.arrayBuffer();
        });
      }
      return grab(CONFIG.SLOT_GZ + '?v=' + ver).then(function (ab) {
        if (ab && ab.byteLength === total) return ab;
        /* ١٦٦: حاجزٌ ثانٍ — محاولةٌ واحدةٌ بعنوانٍ مختلفٍ قبلَ إعلانِ الفشل.
           زائرٌ يرى «تعذّر تحميل البنك» لا يعود. */
        return grab(CONFIG.SLOT_GZ + '?nocache=' + Date.now()).then(function (ab2) {
          if (ab2 && ab2.byteLength === total) return ab2;
          fail('size'); return null;
        });
      }).then(function (ab) {
        if (!ab) return null;
        setPct(60);
        var src = new Response(ab).body;
        return new Response(src.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      });
    }).then(function (plain) {
      if (!plain) return;
      setPct(95);
      /* فكُّ UTF-8 بنسخةٍ واحدةٍ (TextDecoder) — ويُحرَّرُ الوسيطُ فورًا لتخفيفِ الذروةِ */
      var text = new TextDecoder('utf-8').decode(new Uint8Array(plain));
      plain = null;
      setState('reading');
      return text;
    }).then(function (text) {
      if (text != null) ingestFullText(text);
      text = null;
    }).catch(function (e) {
      fail('web:' + (e && e.message || 'io'));
    });
  }


  /* رسالةُ الفشلِ: جملةٌ واحدةٌ هادئةٌ بالفصحى للطالبِ — ونوعُ الخطأِ الحقيقيُّ في سجلٍّ داخليٍّ لا على الشاشةِ
     (أمرُ المالكِ: لا نصَّ إنجليزيًّا ولا اسمَ تقنيًّا ولا لفظَ «طارئ» أمامَ الطالبِ) */
  function errorText(kind) {
    try { console.warn('[FaseehBank] bank load failed:', kind || 'unknown'); } catch (e) {}
    return 'تعذّر تحميل بنك الأسئلة. أعد المحاولة.';
  }

  /* الإقلاعُ: أولُ تشغيلٍ (أو تغيُّرِ إصدارٍ) → دمجٌ وفكٌّ من الأصولِ بتقدُّمٍ؛ ما بعدها → قراءةٌ من المفكوكِ */
  function boot(force) {
    if (booted && !force) return;
    booted = true;
    var B = bridge();
    if (!B || typeof B.bankFromAssets !== 'function') { webRun(); return; }
    nativeRun(!!force);
  }

  function retry() { booted = false; boot(true); }

  window.FaseehBankRemote = {
    CONFIG: CONFIG,
    boot: boot,
    retry: retry,
    state: function () { return state; },
    pct: function () { return pct; },
    error: function () { return errKind; },
    errorText: errorText,
    ready: function () { return state === 'ready'; },
    replaced: function () { return lsGet(LS_VERSION) === CONFIG.VERSION; },
    onProgress: function (f) { if (typeof f === 'function') progressCbs.push(f); },
    onState: function (f) { if (typeof f === 'function') stateCbs.push(f); }
  };
})();

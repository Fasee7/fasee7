/* =====================================================================
   فصيح ٥٫٢٧٫١ — المختبرُ اللُّغويُّ الفوريُّ على خدمةِ الذكاءِ الاصطناعيِّ المفتوحِ
   الأزرارُ الثلاثةُ (الميزانُ والجذر، إعرابُ الجملة، فصِّحْ وارتقِ) على خدمةٍ واحدةٍ:
   طلبٌ مباشرٌ من داخلِ الشاشةِ بلا متصفحٍ وبلا WebView، والمحركُ المحليُّ مُزالٌ نهائيًّا.

   بنودُ المالكِ ٥٫٢٧٫١:
   (أ) كاشٌ محليٌّ في localStorage لكل (النمط + النص) — يعودُ فورًا بلا طلبٍ.
   (ب) الطلباتُ تتسلسلُ واحدًا بعدَ الآخرِ (طابورٌ واحدٌ).
   (ج) عندَ ٤٠٢ تُقرأُ مدةُ الانتظارِ من Retry-After أو من نصِّ الردِّ، ويُنتظَرُ
       ويُعادُ المحاولةُ مرّةً واحدةً — لا فشلٌ بعدَ مهلةِ العشرينَ ثانيةً في هذه الحالة.
   (د) لا تُتعطَّلُ الأزرارُ الثلاثةُ كلُّها أثناءَ الانتظارِ — الزرُّ العاملُ وحدَهُ.
   الفشلُ: سطرٌ واحدٌ «تعذّر التحليل، أعد المحاولة» — بلا ذكرِ شبكةٍ ولا اتصالٍ ولا
   وضعِ بلا اتصالِ في أيِّ نصٍّ يراهُ المستخدمُ، وإعادةٌ تلقائيةٌ عندَ عودةِ الصلاحيةِ.
   ===================================================================== */
(function () {
  'use strict';

  /* المزوّدُ: يمكنُ استبدالُه من الإعداداتِ بلا مفتاحٍ مكتوبٍ في الصفحة.
     تُقرأُ من localStorage: faseeh_lab_provider_v1 = {endpoint, model, key} */
  var DEFAULT_ENDPOINT = ''; /* ١٫٦: لا مزوّدَ مجّانيّ — جيمينايَ بمفتاحِ المستخدمِ وحدَه */
  var DEFAULT_MODEL = 'openai-fast';
  function provider() {
    try {
      var p = JSON.parse(localStorage.getItem('faseeh_lab_provider_v1') || 'null');
      if (p && p.endpoint) return {
        endpoint: p.endpoint,
        model: p.model || DEFAULT_MODEL,
        key: p.key || ''
      };
    } catch (e) {}
    return {
      endpoint: DEFAULT_ENDPOINT,
      model: DEFAULT_MODEL,
      key: ''
    };
  }
  /* ٦٫٠٣٫٤ — سلسلةُ أسماءِ النماذج: خُيّرَت بالمكالمةِ الحقيقيّةِ لا بقراءةِ الكود (١٨ ديسمبر):
     'openai-fast' وحدَه يردُّ 200، وبقيّةُ الأسماءِ المستعارةِ (openai، gpt-oss، gpt-oss-20b،
     ovh-reasoning) تردُّ 400 «Invalid model or alias: openai/gpt-6-luna:classic» — عيبٌ عندَ المزوّد.
     فإن ردَّ الاسمُ المُهيَّأُ بـ400 جرّبنا التالي تلقائيًّا قبلَ أن يرى المستخدمُ فشلًا. */
  var CANONICAL_MODEL = 'openai-fast';
  var MODEL_FALLBACKS = ['openai-fast', 'openai', 'gpt-oss-20b', 'ovh-reasoning'];
  function modelChain(configured, isDefaultEndpoint) {
    if (!isDefaultEndpoint) return [configured];
    var out = [];
    [configured, CANONICAL_MODEL].concat(MODEL_FALLBACKS).forEach(function (m) {
      if (m && out.indexOf(m) < 0) out.push(m);
    });
    return out;
  }
  var COOLDOWN_MS = 45000; /* بعدَ فشلِ الخدمةِ لا نُكرّرُ الطلبَ قبلَ هذه المدّة */
  var cooldownUntil = 0;
  var TIMEOUT_MS = 12000; /* ١٫٦: مهلةٌ كلّيةٌ عشرُ ثوانٍ */ /* مهلةُ الطلبِ الواحدِ (مواصفةُ المختبرِ) */
  var CACHE_KEY = 'faseeh_lab_cache_v1';
  var MAX_WAIT_S = 90; /* سقفُ الانتظارِ عندَ حدِّ الخدمةِ */
  var busyMode = null; /* النمطُ الجاريُّ حاليًّا أو null */
  /* ١٢٨: (٤) حارسُ الانشغالِ لا يصيرُ حاجزًا صلبًا: مهلةُ تصفيرٍ وعودةُ الشاشةِ تصفّرانه */
  var busyTimer = null;
  var BUSY_MAX_MS = 60000; /* ١٣٣: أطولُ من أطولِ سلسلةٍ (٤٨ ث) فلا يُحرَّرُ الزرُّ وطلبُه حيٌّ */
  var retryNow = false;
  var lastFailed = null; /* آخرُ نمطٍ فشلَ لإعادةِ المحاولةِ عندَ العودةِ */
  var chain = Promise.resolve(); /* (ب) طابورٌ واحدٌ: الطلباتُ واحدةٌ بعدَ واحدةٍ */

  var SYS = {
    irab: 'أنتَ نحويٌّ عربيٌّ خبيرٌ بمنهجِ السيبوي. حلِّلِ الجملةَ إعرابًا دقيقًا. أجِبْ بجسونٍ (JSON) وحدهِ بلا أيِّ شرحٍ خارجِه، بالصيغةِ: {"words":[{"word":"النصُّ كما وردَ","i3rab_type":"نوعُ الإعرابِ (مثل: فعلٌ ماضٍ مبنيٌّ على الفتح، فاعلٌ مرفوعٌ، مفعولٌ به منصوبٌ)","case_marker":"علامةُ الإعرابِ أو الحالُ الإعرابيُّ","reason":"السببُ الإعرابيُّ بإيجازٍ"}]}. مثالانِ ملزمانِ على الأسلوبِ نفسِهِ: «ذهب الطالبُ إلى المدرسةِ» → ذهب: فعلٌ ماضٍ مبنيٌّ على الفتحِ؛ الطالبُ: فاعلٌ مرفوعٌ؛ إلى: حرفُ جرٍّ؛ المدرسةِ: اسمٌ مجرورٌ. «سار القومُ إلى السوقِ» → سار: فعلٌ ماضٍ مبنيٌّ على الفتحِ؛ القومُ: فاعلٌ مرفوعٌ؛ إلى: حرفُ جرٍّ؛ السوقِ: اسمٌ مجرورٌ.',
    sarf: 'أنتَ صرفيٌّ عربيٌّ خبيرٌ. استخرجْ للجملةِ أو الكلمةِ المرسلةِ وزنَ كلِّ فعلٍ وجذرَهُ الحقيقيَّ وحالةَ الإعلالِ إنْ وُجدت. أجِبْ بجسونٍ وحده: {"root":"حروفُ الجذرِ مفصولةً بشرطاتٍ مثل: ج - و - ل","wazan":"الوزنُ الصرفيُّ مثل: فَعَلَ","illal":"نوعُ الإعلالِ إنْ وُجدَ وإلا السلسلةُ الفارغةُ (مثالٌ ملزمٌ: «جال» → الجذرُ (ج و ل) والوزنُ فَعَلَ معَ إعلالِ الواوِ ألفًا)"}. تنبيهٌ صرفيٌّ: الألفُ الطويلةُ في الفعلِ الأجوفِ مقلبةٌ عنْ واوٍ أو ياءٍ أصليَّينِ — مثل: جال من جَوَلَ، ونام من نَوَمَ، وباع من بَيَعَ — فلا تُعَدُّ حرفًا من الجذرِ؛ وحروفُ الجذرِ هي الأصليةُ الصحيحةُ فقط.',
    fasih: 'أنتَ محرِّرٌ لغويٌّ عربيٌّ خبيرٌ بالفصحى وباللهجاتِ (المصريةُ والشاميةُ والخليجيةُ). حوِّلِ النصَّ إلى عربيةٍ فصحى سليمةٍ طبيعيةٍ تحفظُ المعنى: كتابةً همزةَ القطعِ في موضعِها، وأداةَ الاستفهامِ أولَ الجملةِ، والطلبَ بصيغةِ «أريدُ أنْ + الفعلُ المضارعُ المنصوبُ»، و«إلى» قبلَ المكان. أجِبْ بجسونٍ وحده: {"corrected":"النصُّ الفصيحُ وحدَهُ"} وإنْ كانَ النصُّ فصيحًا سليمًا فأعِدْهُ كما هو.'
  };

  /* ---------- (أ) الكاش المحلي: النمط + النص → النتيجة، فورًا بلا طلبٍ ---------- */
  function loadCache() {
    try {
      return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') || {};
    } catch (e) {
      return {};
    }
  }
  function cacheKey(mode, text) {
    return mode + '::' + String(text || '').trim();
  }
  function cachePut(k, v) {
    try {
      var c = loadCache();
      var ks = Object.keys(c);
      if (ks.length > 80) delete c[ks[0]]; /* كاشٌ محدودٌ يُنزَحُ الأقدمُ */
      c[k] = v;
      localStorage.setItem(CACHE_KEY, JSON.stringify(c));
    } catch (e) {}
  }
  function postJSON(text, sysKey) {
    /* ٦٫٤٫١: المزوّدُ الذي اختارَه المستخدمُ (faseeh-ai-providers.js): جيميناي بمفتاحِ المستخدم */
    if (window.FaseehAIProviders && typeof window.FaseehAIProviders.request === 'function') {
      return window.FaseehAIProviders.request(SYS[sysKey], text).then(function (r) {
        return {
          ok: !!(r && r.ok),
          status: (r && r.status) || 0,
          body: (r && r.text) || '',
          retryAfter: '',
          via: (r && r.id) || '',
          kind: (r && r.kind) || '',
          wait: (r && r.wait) || 0
        };
      });
    }
    return geminiJSON(text, sysKey).then(function (gr) {
      if (gr && gr.ok) return {
        ok: true,
        status: 200,
        body: gr.body,
        retryAfter: '',
        via: 'gemini'
      };
      return gr || { ok: false, status: 0, body: '', retryAfter: '', via: 'gemini' };
    });
  }


  /* ============================================================
     جيميناي أوّلًا حين يوجد مفتاح (قرارُ المالك ١٧ ديسمبر):
     المفتاحُ يُدخَلُ من الإعداداتِ ويُقرأُ من الجسرِ الأصليِّ أو من تخزينِ الجهاز.
     ============================================================ */
  var GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models/';
  var GEMINI_MODELS = ['gemini-3.5-flash-lite']; /* ٩٨: gemini-3.6-flash يُرَدُّ 503/يتعلّق */
  var KEY_STORE = 'faseeh_gemini_key';
  /* 6.4: the key stays in the native layer; requests go through aiPost. */
  function nativeAiPost() {
    try {
      return !!(window.AndroidBridge && typeof window.AndroidBridge.aiPost === 'function');
    } catch (e) {
      return false;
    }
  }
  function aiKey() {
    if (nativeAiPost()) return '';
    try {
      return String(localStorage.getItem(KEY_STORE) || '');
    } catch (e) {
      return '';
    }
  }
  function aiPostNative(url, bodyStr, timeoutMs) {
    return new Promise(function (resolve, reject) {
      var reqId = 'lab_' + Date.now() + '_' + Math.floor(Math.random() * 1e6);
      var prev = window.__onNativeCloudPost;
      var done = false;
      window.__onNativeCloudPost = function (rid, ok, status, resp) {
        if (rid === reqId) {
          if (done) return;
          done = true;
          resolve({
            ok: !!ok,
            status: status || 0,
            text: resp || '',
            json: function () {
              try { return JSON.parse(resp || '{}'); } catch (e) { return {}; }
            }
          });
          return;
        }
        if (prev) { try { prev(rid, ok, status, resp); } catch (e) {} }
      };
      try {
        window.AndroidBridge.aiPost(reqId, url, '{}', bodyStr);
      } catch (e) {
        done = true;
        reject(e);
        return;
      }
      setTimeout(function () {
        if (!done) { done = true; reject(new Error('timeout')); }
      }, timeoutMs || 20000);
    });
  }
  function geminiJSON(text, sysKey) {
    var key = aiKey();
    if (!key && !nativeAiPost()) return Promise.resolve(null);
    function call(idx) {
      if (idx >= GEMINI_MODELS.length) return Promise.resolve({
        ok: false,
        status: 404
      });
      var url = GEMINI_BASE + GEMINI_MODELS[idx] + ':generateContent';
      var body = JSON.stringify({
        systemInstruction: {
          parts: [{
            text: SYS[sysKey]
          }]
        },
        contents: [{
          role: 'user',
          parts: [{
            text: text
          }]
        }],
        generationConfig: {
          temperature: 0.15,
          maxOutputTokens: 800
        }
      });
      var run = nativeAiPost() ? aiPostNative(url, body) : (window.FaseehNet && window.FaseehNet.request ? window.FaseehNet.request('POST', url, {
        'Content-Type': 'application/json',
        'x-goog-api-key': key
      }, body) : Promise.resolve({
        ok: false,
        status: 0
      }));
      return run.then(function (r) {
        if (r.ok) {
          var j = r.json();
          var cand = j.candidates && j.candidates[0] || null;
          var parts = cand && cand.content && cand.content.parts || [];
          var out = parts.map(function (p) {
            return p.text || '';
          }).join('').trim();
          return {
            ok: !!out,
            status: r.status,
            body: out
          };
        }
        if (r.status === 404) return call(idx + 1);
        return {
          ok: false,
          status: r.status,
          body: r.text
        };
      });
    }
    return call(0);
  }
  function stripFence(t) {
    var x = String(t == null ? '' : t).trim();
    x = x.replace(/^```[a-zA-Z]*\s*/, '').replace(/```\s*$/, '').trim();
    return x;
  }
  function tryParse(t) {
    try {
      return JSON.parse(t);
    } catch (e) {
      return null;
    }
  }

  /* بنودُ المالكِ ٥٫٢٧٫٢: الخدمةُ تردُّ بغلافِ OpenAI (choices[0].message.content نصًّا) —
     فنُفكُّ الغلافَ أولًا ثم نقرأُ جسونَ النتيجةِ من داخلِه، ويبقى المسارُ القديمُ
     سليمًا لو جاءَ الجسونُ مباشرةً، والنصُّ الخامُ يعودُ إلى attempt */
  function unwrapBody(body) {
    var t = stripFence(body);
    var j = tryParse(t);
    var content = null;
    if (j && j.choices && j.choices[0] && j.choices[0].message && typeof j.choices[0].message.content === 'string') {
      content = stripFence(j.choices[0].message.content);
      j = tryParse(content);
      if (!j) {
        var a = content.indexOf('{'),
          b = content.lastIndexOf('}');
        if (a >= 0 && b > a) j = tryParse(content.slice(a, b + 1));
      }
    }
    if (!j) {
      var _a = t.indexOf('{'),
        _b = t.lastIndexOf('}');
      if (_a >= 0 && _b > _a) j = tryParse(t.slice(_a, _b + 1));
    }
    return {
      j: j,
      content: content,
      raw: t
    };
  }

  /* (ج) قراءةُ مدةِ الانتظارِ عندَ حدِّ الخدمةِ: Retry-After ثم نصُّ الردِّ ثم الافتراضيُّ المعلَنُ ٤٥ث */
  function parseWaitSeconds(body, retryAfter) {
    var ra = String(retryAfter || '').trim();
    if (ra && /^\d+$/.test(ra)) return parseInt(ra, 10) || 0;
    if (ra && parseFloat(ra)) return Math.ceil(parseFloat(ra));
    var t = String(body || '');
    var m = t.match(/retry\s*after\s*(\d+)/i);
    if (m) return parseInt(m[1], 10) || 0;
    m = t.match(/(\d+)\s*second/i);
    if (m) return parseInt(m[1], 10) || 0;
    m = t.match(/\b(\d+)\s*s\b/i);
    if (m) return parseInt(m[1], 10) || 0;
    m = t.match(/كل\s*(\d+)\s*ثانية|كل\s*(\d+)\s*ثوان/);
    if (m) return parseInt(m[1] || m[2], 10) || 0;
    m = t.match(/(\d+)\s*ث/);
    if (m) return parseInt(m[1], 10) || 0;
    return 45;
  }
  var KEY_MSG = 'التحليلُ يحتاجُ مفتاحًا. أضِفْ مفتاحَ جيمينايَ من الإعداداتِ (🔑) ثم أعِدِ المحاولة. لا يُرسَلُ شيءٌ بغيرِ مفتاح.';
  /* 6.5.1: أحكامُ العرضِ المحلّيِّ والإرسالِ الصريح.
     لا يُعرَضُ تحويلٌ محلّيٌّ ناقصٌ على أنّه «نصٌّ فصيح»، ولا يُرسَلُ نصُّ المستخدمِ
     إلى مزوّدٍ خارجيٍّ إلّا بضغطةٍ صريحةٍ منفصلةٍ بعدَ موافقتِه. */
  function normCmp(s) {
    return String(s == null ? '' : s).replace(/[\u064B-\u0652\u0640\u0670]/g, '').replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\s+/g, ' ').trim();
  }
  /* همزةُ القطعِ بعدَ واوِ العطف: «وانا» ⟶ «وأنا» — خطأُ إملاءٍ ظهرَ في المخرَجِ المحلّيّ */
  function fixWawHamza(s) {
    return String(s == null ? '' : s).replace(/(^|[\s،؛:.!؟"«»()])(\u0648)(\u0627|\u0623)(\u0646\u0627|\u0646\u062A|\u0646\u062A\u0645|\u0646\u062A\u0646)(?=$|[\s،؛:.!؟"»)])/g, function (m, pre, w, al, rest) {
      return pre + '\u0648\u0623' + rest;
    });
  }
  /* 6.5.2: أدواتٌ عامّيّةٌ لا تُستعملُ في الفصحى أصلًا (الذي/التي مكانَ «اللي»، وليس مكانَ «مش»…)،
     ونفيُ اسمِ الفاعلِ بـ«لا» مباشرةً («لا عارف») وهو نفيٌ عامّيٌّ لا فصيح.
     فحصٌ ضيّقٌ عالي الدقّةِ لا يزعمُ تغطيةَ اللهجةِ كلَّها؛ وما لم يُكشَفْ يبقى «اقتراحًا» يُراجَع. */
  var DIALECT_PARTICLES = ['اللي', 'مش', 'ايه', 'فين', 'ازاي', 'ليه', 'عشان', 'بتاع', 'بتاعة', 'دلوقتي', 'كده', 'برضه'];
  function bareWord(t) {
    return String(t || '').replace(/[^\u0621-\u064A]/g, '').replace(/[\u064B-\u0652\u0640]/g, '');
  }
  /* 6.5.3: ألفاظٌ فصيحةٌ صحيحةٌ قد يُفسِدُ التحويلُ معنَاها («خالص» في «عسل خالص» و«عمل خالص»).
     فإن كان في المدخلِ لفظٌ معروفٌ في معجمِ فصيحِ وغابَ عن المخرَجِ، نَمتنعُ ولا نُخرِجُ اقتراحًا. */
  /* 6.5.3: لا يُستبدَلُ لفظٌ ليس في معجمِ اللهجةِ عندَنا. فإن غابَ من المخرَجِ لفظٌ فصيحٌ لم يُعرَفْ عامّيًّا
     («خالص» في «عسل خالص»، «يعني» في «هذا يعني…»، «عمل» في «عمل خالص») نمتنعُ ولا نُخرِجُ اقتراحًا. */
  function protectedMsaChanged(input, output) {
    try {
      var LEX = (window.FASEEH_CORPUS && window.FASEEH_CORPUS.DIALECT_LEXICON) || {};
      var DDB = window.FASEEH_DIALECT_DB;
      function knownDialect(w) {
        var nw = bareWord(w);
        if (!nw) return true;
        if (LEX[nw]) return true;
        /* ٢٣٨: مرجعٌ واحدٌ للعامّيّة: معجمُ المحرّكِ نفسُه (كانت «ساقعة» تُعَدُّ فصحى محميّةً فيُحجَبُ
           ناتجٌ صحيحٌ لأنّ المحرّكَ حوّلها). */
        try {
          var _RC = window.FaseehRecast116;
          if (_RC && _RC.VOCAB && _RC.VOCAB[nw]) return true;
        } catch (e2) {}
        if (nw.length > 2 && nw.charAt(0) === '\u0648' && LEX[nw.slice(1)]) return true;
        if (DDB && typeof DDB.suggest === 'function') {
          try {
            if (DDB.suggest(nw)) return true;
            if (nw.length > 2 && nw.charAt(0) === '\u0648' && DDB.suggest(nw.slice(1))) return true;
          } catch (e) {}
        }
        return false;
      }
      /* ألفاظٌ تحتملُ الفصحى والعامّيّةَ بحسبِ السياقِ («خالص» في عسلٍ خالص، و«يعني» في كلامٍ فصيح).
         لا نُصلِحُها ولا نُدّعي صوابَ التحويلِ فيها: نمتنعُ ونقولُها صريحةً. */
      var AMBIGUOUS_MSA = ['خالص', 'يعني', 'عمل', 'صح', 'تمام'];
      var outNorm = ' ' + normCmp(output) + ' ';
      var toks = String(input || '').split(/\s+/).filter(Boolean);
      for (var a = 0; a < toks.length; a++) {
        var ab = bareWord(toks[a]);
        for (var m = 0; m < AMBIGUOUS_MSA.length; m++) {
          if (ab === AMBIGUOUS_MSA[m] && outNorm.indexOf(' ' + normCmp(ab) + ' ') < 0) return ab;
        }
      }
      for (var i = 0; i < toks.length; i++) {
        var b = bareWord(toks[i]);
        if (!b || b.length < 2) continue;
        if (knownDialect(toks[i])) continue;
        if (outNorm.indexOf(' ' + normCmp(b) + ' ') < 0) return b;
      }
    } catch (e) {}
    return '';
  }
  function leftoverParticles(txt) {
    var out = [];
    var toks = String(txt || '').split(/\s+/).filter(Boolean);
    for (var i = 0; i < toks.length; i++) {
      var b = bareWord(toks[i]);
      if (!b) continue;
      for (var j = 0; j < DIALECT_PARTICLES.length; j++) {
        var p = DIALECT_PARTICLES[j];
        if (b === p || (b.length > p.length + 1 && b.indexOf('\u0648' + p) === 0)) { out.push(b); break; }
      }
      /* «لا» + وزنِ فاعلٍ مباشرةً: «لا عارف» — نفيٌ عامّيٌّ، والفصحى «لا أعرفُ» أو «لستُ عارفًا» */
      if (i > 0 && bareWord(toks[i - 1]) === '\u0644\u0627' && /^[\u0621-\u064A]\u0627[\u0621-\u064A]{2,}$/.test(b)) {
        out.push('\u0644\u0627 ' + b);
      }
    }
    return out;
  }
  /* كلماتٌ عامّيّةٌ بَقِيَتْ في المخرَج — يُكشَفُ عنها بمعجمِ التطبيقِ نفسِه لا بقائمةٍ مُستحدثة */
  function leftoverDialect(txt) {
    var out = [];
    try {
      var LEX = (window.FASEEH_CORPUS && window.FASEEH_CORPUS.DIALECT_LEXICON) || {};
      var DDB = window.FASEEH_DIALECT_DB;
      String(txt || '').split(/\s+/).forEach(function (w) {
        var bare = String(w || '').replace(/[^\u0621-\u064A]/g, '');
        var nw = String(w || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[^\u0621-\u064A]/g, '');
        if (!nw || nw.length < 2) return;
        /* ٢٣٩: «آكل/آخذ/آتي» فصحى بألفٍ ممدودة؛ تجريدُ الهمزةِ يجعلُها «اكل» (طعامٌ عامّيّة) فيُحجَب ناتجٌ صحيح */
        if (/^\u0622/.test(nw)) return;
        if (LEX[nw]) { out.push(bare); return; }
        if (DDB && typeof DDB.suggest === 'function') {
          var sg = DDB.suggest(nw);
          if (sg && sg.fusha && normCmp(sg.fusha) !== normCmp(nw)) out.push(bare);
        }
      });
    } catch (e) {}
    return out;
  }
  function labSay(out, cls, text) {
    if (!out) return null;
    out.innerHTML = '<div class="' + cls + '"></div>';
    var box = out.querySelector('.' + cls);
    if (box) box.textContent = text;
    return box;
  }
  function labSub(box, text) {
    if (!box) return;
    var d = document.createElement('div');
    d.className = 'sub';
    d.style.cssText = 'margin-top:8px;font-size:12px;line-height:1.7;';
    d.textContent = text;
    box.appendChild(d);
  }
  /* حالاتُ العرضِ المحلّيِّ: تحويلٌ موثوق، أو نصٌّ لم يتغيّر، أو محرّكٌ لم يُنتِجْ، أو تحويلٌ بَقِيَتْ فيه عامّيّة —
     ولكلِّ حالةٍ سطرُها، ولا انتقالَ صامتٌ إلى الشبكة. */
  function localFasihStep(text) {
    var out = document.getElementById('labOutput');
    var lf = localFasih(text);
    var fixed = lf ? fixWawHamza(lf) : '';
    var changed = !!fixed && normCmp(fixed) !== normCmp(text);
    var left = changed ? leftoverDialect(fixed).filter(function (w) { return !/^(حالًا|حالا|خارج|داخل|أعلى|أسفل|لي|لك|له|لنا|لهم|رأيت|نشاهد|يشاهد|تشاهد)$/.test(String(w || '')); }) : [];
    /* 6.5.2: المعجمُ فحصٌ ناقص؛ فيُضافُ إليه كاشفُ اللهجةِ الذي يستعملُه زرُّ «فصِّح» نفسُه.
       وما بَقِيَ فيه عامّيّةٌ لا يُعرَضُ اقتراحًا ولا يُرسَلُ صامتًا. */
    var stillDialect = '';
    if (changed && !left.length) {
      var parts = leftoverParticles(fixed);
      if (parts.length) stillDialect = parts.slice(0, 2).join('، ');
      else {
        try {
          if (window.FaseehFasihAI && typeof window.FaseehFasihAI.dialectEvidence === 'function') {
            stillDialect = String(window.FaseehFasihAI.dialectEvidence(fixed) || '');
          }
        } catch (e) {}
      }
    }
    /* ١١٦: بوّابةُ طبقةِ إعادةِ الصياغةِ هي المرجعُ حين تعمل؛ وإلّا فبوّابةُ المحرّكِ القديمة */
    var _rcOk = (localFasihGate === 'ok');
    var _keptMsaEarly = changed ? protectedMsaChanged(text, fixed) : '';
    /* ١٢١: لا يُعرَضُ في المختبرِ ناتجٌ لم يجتَزْ بوّابةَ طبقةِ إعادةِ الصياغة — ولا رجوعَ إلى المحوِّلِ القديمِ */
    if (changed && _rcOk && !left.length && !keptMsa) {   /* ١٨٦: بقايا عاميّةٍ تمنعُ العرض */
      if (out) {
        /* ٢٤٢: لا حكمَ على النصِّ («فصحى سلسة» ونحوُه) — يُعرَضُ الشغلُ بلا وسام.
           وإن بَقِيَ لفظٌ عامّيّ في الخرجِ يُعلَّمُ هو نفسُه داخلَ الجملة. */
        var _res = [];
        try { _res = (window.FaseehRecast116 && window.FaseehRecast116.residualWords) ? window.FaseehRecast116.residualWords(fixed) : []; } catch (e) {}
        out.innerHTML = '<div class="lab-title">تحويلٌ من محرّكِ فصيح (على جهازِك)</div><div class="lab-fasih"></div><div class="sub" style="margin-top:8px;font-size:12px;line-height:1.7;">اقتراحٌ آليٌّ من محرّكِ فصيح على جهازِك — راجِعْه قبلَ الاعتمادِ عليه.</div>';
        var _box = out.querySelector('.lab-fasih');
        if (_res.length) {
          var _esc = String(fixed).replace(/[&<>]/g, function (c) { return c === '&' ? '&amp;' : c === '<' ? '&lt;' : '&gt;'; });
          for (var _ri = 0; _ri < _res.length; _ri++) {
            var _w = String(_res[_ri]).replace(/[&<>]/g, function (c) { return c === '&' ? '&amp;' : c === '<' ? '&lt;' : '&gt;'; });
            if (_w) _esc = _esc.split(_w).join('<mark style="background:#FDE68A;color:#3b2f00;border-radius:4px;padding:0 2px">' + _w + '</mark>');
          }
          _box.innerHTML = _esc;
          labSub(_box.parentNode, 'الكلماتُ المعلَّمةُ لم أجدْ لها مقابلًا فصيحًا بعد.');
        } else {
          _box.textContent = fixed;
        }
      }
      return true;
    }
    var keptMsa = _keptMsaEarly;
    /* ١٩٠: ناتجٌ تغيّرَ فعلًا ولا بقايا عامّيّةَ فيه ⟹ يُعرَضُ «تحويلًا تجريبيًّا» حتى لو البوّابةُ draft */
    if (changed && _rcOk && !left.length && !keptMsa) {
      if (out) {
        var _leftNote = left.length ? ' وفيه ألفاظٌ عامّيّةٌ باقية: ' + left.slice(0, 3).join('، ') + '.' : '';
        if (keptMsa) _leftNote += ' وفيه ألفاظٌ فصيحةٌ صحيحةٌ قد يتغيّر معناها — راجِعْها.';
        out.innerHTML = '<div class="lab-title">تحويلٌ من محرّكِ فصيح (على جهازِك)</div><div class="lab-fasih"></div><div class="sub" style="margin-top:8px;font-size:12px;line-height:1.7;">اقتراحٌ آليٌّ من محرّكِ فصيح على جهازِك — راجِعْه قبلَ الاعتمادِ عليه.' + _leftNote + '</div>';
        out.querySelector('.lab-fasih').textContent = fixed;
      }
      return true;
    }
    var reason = (localFasihGate === 'draft')
      ? 'لم أستطعْ تحويلَ هذه الجملةَ بثقة' + (localFasihWhy ? ' (' + localFasihWhy + ')' : '') + '.'
      : !lf
      ? 'لم يُنتِجِ المحرّكُ المحلّيُّ تحويلًا لهذه الجملةِ على جهازِك.'
      : !changed
        ? 'لم يُغيِّرِ المحرّكُ المحلّيُّ شيئًا في هذه الجملةِ؛ فلا أعرِضُها عليك تصحيحًا.'
        : keptMsa
          ? 'في هذه الجملةِ ألفاظٌ فصيحةٌ صحيحةٌ قد يُفسِدُ التحويلُ معنَاها؛ فلا أعرِضُ اقتراحًا محلّيًّا هنا.'
          : 'تحويلٌ محلّيٌّ غيرُ مكتملٍ: بَقِيَتْ فيه ألفاظٌ غيرُ فصيحة؛ فلا أعرِضُه اقتراحًا فصيحًا.';
    offerCloud(out, reason);
    return true;
  }
  function offerCloud(out, reason) {
    var box = labSay(out, 'lab-fail', reason);
    if (!navigator.onLine) {
      /* ١٢٧: نصٌّ واحدٌ مفهومٌ بلا ذكرِ الشبكة، ومعه زرُّ إعادة */
      labSub(box, 'تعذّر التحليل، أعد المحاولة.');
      addRetry(box);
      return;
    }
    var destId = '';
    var destName = '';
    try {
      if (window.FaseehAIProviders) {
        destId = window.FaseehAIProviders.pick ? String(window.FaseehAIProviders.pick() || '') : '';
        var dp = destId && window.FaseehAIProviders.get ? window.FaseehAIProviders.get(destId) : null;
        destName = dp && dp.name ? String(dp.name) : '';
      }
    } catch (e) {}
    if (!destId) {
      labSub(box, 'ولا مزوّدَ متاحًا الآن (بلغنا حدَّهم أو لم يُضَبَطْ مفتاح). لم يُرسَلْ شيء.');
      /* ١١٦: لا طريقَ مسدود. زرٌّ واحدٌ يفتحُ السببَ الحقيقيَّ ثمّ تُعادُ المحاولةُ تلقائيًّا.
         ولا ورقةَ جديدة: ورقةُ الموافقةِ نفسُها، وورقةُ المزوّدِ القائمة. ومن رفضَ فلا زرَّ يُلِحُّ. */
      var declined = false;
      try {
        var pf = JSON.parse(localStorage.getItem('faseeh_ai_fasih_gemini_v2') || '{}');
        declined = !!pf && pf.consent === false && !!pf.declinedAt;
      } catch (e) {}
      var fixStyle = 'display:block;margin-top:9px;padding:10px 14px;border-radius:12px;border:0;background:#1B5E36;color:#fff;font-weight:900;';
      if (!hasConsent() && !declined) {
        var eb = document.createElement('button');
        eb.type = 'button';
        eb.textContent = '⚙️ فعِّل التحليلَ السحابيَّ';
        eb.style.cssText = fixStyle;
        eb.addEventListener('click', function () {
          showConsent(function (ok) {
            var i2 = document.getElementById('labInput');
            var t2 = i2 ? String(i2.value || '').trim() : '';
            if (!ok) {
              offerCloud(out, reason);
              return;
            }
            run('fasih', true, t2);
          });
        });
        box.appendChild(eb);
      } else if (hasConsent()) {
        var kb = document.createElement('button');
        kb.type = 'button';
        kb.textContent = '🔑 أضِفْ مفتاحًا أو اخترْ مزوّدًا';
        kb.style.cssText = fixStyle;
        kb.addEventListener('click', function () {
          openKeySheet(function (has) {
            if (!has) return;
            var i3 = document.getElementById('labInput');
            run('fasih', true, i3 ? String(i3.value || '').trim() : '');
          });
        });
        box.appendChild(kb);
      }
      return;
    }
    labSub(box, 'سيُرسَلُ نصُّك مرّةً واحدةً إلى: ' + (destName || destId) + '. ولن يُرسَلَ إلى غيرِه، ولا يُعادَ تلقائيًّا.');
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = '☁️ أرسِلْها إلى مزوّدٍ خارجيّ';
    b.style.cssText = 'display:block;margin-top:9px;padding:10px 14px;border-radius:12px;border:0;background:#1B5E36;color:#fff;font-weight:900;';
    b.addEventListener('click', function () {
      if (!navigator.onLine) { offerCloud(out, reason); return; }
      var inp = document.getElementById('labInput');
      run('fasih', true, inp ? String(inp.value || '').trim() : '');
    });
    box.appendChild(b);
    /* ١٢٨: كلُّ مسارِ فشلٍ في offerCloud ينتهي بزرِّ إعادةٍ ظاهر */
    addRetry(box);
  }
  /* 6.5.1: نصُّ فشلِ الطريقِ السحابيِّ — لكلِّ سببٍ سطرُه، ولا يُقال «تحقّقْ من اتصالك» إلّا حين يكونُ الاتّصالُ هو السبب */
  function cloudFailText(r) {
    /* ١٧٣: «لم تُوافِق» ليست فشلًا تقنيًّا — تُقال صريحةً ويُعرَضُ زرُّ الموافقةِ فورًا */
    if (r && /CONSENT_REQUIRED/.test(String(r.message || r.reason || ''))) {
      return 'لم تُوافِقْ بعدُ على إرسالِ النصِّ إلى مزوّدٍ خارجيّ — فلم يُرسَلْ شيء. اضغطْ «أوافق» لإرسالِه، أو استعملِ المحرّكَ المحلّيَّ بلا إرسال.';
    }
    if (r && r.message) return r.message;
    if (r && r.reason === 'timeout') return 'تعذّر التحليل، أعد المحاولة.';
    if (r && r.reason === 'busy') return 'بلغنا حدَّ المزوّدِ الآن. لم يُعَدِ الإرسالُ تلقائيًّا؛ أعِدِ المحاولةَ بعدَ قليل.';
    if (r && r.reason === 'no_key') return 'هذا المزوّدُ يحتاجُ مفتاحًا. أضِفْ مفتاحَك من الإعدادات (🔑).';
    if (r && r.reason === 'key') return 'المفتاحُ غيرُ صالحٍ أو غيرُ مُصرَّحٍ به. افتحِ الإعداداتَ وأدخِلْ مفتاحًا صحيحًا.';
    return 'تعذّر التحليل، أعد المحاولة.';
  }
  function noConsentLine() {
    /* الرفضُ لا يُغلِقُ الباب: السطرُ يبقى ومعَه الزرُّ، فيُعادُ السؤالُ بضغطةٍ جديدةٍ لا تلقائيًّا */
    offerCloud(document.getElementById('labOutput'), 'لم تُوافِقْ على إرسالِ النصِّ إلى مزوّدٍ خارجيّ، فلم يُرسَلْ شيءٌ. والمحرّكُ المحلّيُّ يعملُ بلا إرسال.');
  }
  var BTN = {
    sarf: '#labSarfBtn',
    irab: '#labIrabBtn',
    fasih: '#labFasihBtn'
  };
  /* (د) الزرُّ العاملُ وحدَهُ يتغيّرُ ويتعطَّلُ — الأزرارُ الأخرى باقيةٌ صالحةٌ للاستعمالِ */
  function setBtn(mode, label, disabled) {
    var b = document.querySelector(BTN[mode]);
    if (!b) return;
    if (disabled) {
      if (!b.dataset.orig) b.dataset.orig = b.textContent;
      b.textContent = label || '⏳ جارٍ التحليل…';
      b.disabled = true;
    } else {
      b.textContent = b.dataset.orig || b.textContent;
      delete b.dataset.orig;
      b.disabled = false;
    }
  }
  /* ١٢٨: (١) مسارُ فشلٍ واحد — النصُّ والزرُّ لا يفترقان: كلُّ فشلٍ يمرُّ بـshowFail */
  function clearBusyWatch() {
    if (busyTimer) { try { clearTimeout(busyTimer); } catch (e) {} busyTimer = null; }
  }
  function releaseBusy() {
    clearBusyWatch();
    if (!busyMode) return false;
    var m = busyMode;
    busyMode = null;
    setBtn(m, '', false);
    return true;
  }
  /* ١٣٣: رقمُ تسلسلٍ لكلِّ طلب — لا تُكتَبُ نتيجةٌ إلا لصاحبِ الرقمِ الأخير */
  var reqSeq = 0;
  function beginReq(mode) {
    reqSeq++;
    busyMode = mode;
    setBtn(mode, '⏳ جارٍ التحليل…', true);
    armBusyWatch();
    return reqSeq;
  }
  function endReq(seq) {
    if (seq !== reqSeq) return false;
    releaseBusy();
    return true;
  }
  function armBusyWatch() {
    clearBusyWatch();
    /* ١٣٣: الحارسُ أطولُ من أطولِ سلسلةٍ (٤٨ ث) فلا يُحرَّرُ الزرُّ وطلبُه حيٌّ */
    busyTimer = setTimeout(function () {
      busyTimer = null;
      if (!busyMode) return;
      releaseBusy();
      var o = document.getElementById('labOutput');
      if (o && o.querySelector('.lab-wait')) showFail(o, 'تعذّر التحليل، أعد المحاولة.');
    }, BUSY_MAX_MS);
  }
  var lastText = '';
  var lastMode = 'fasih';
  var FAIL_TEXT = 'تعذّر التحليل، أعد المحاولة.';
  function addRetry(box) {
    if (!box) return null;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'lab-retry';
    b.textContent = 'أعد المحاولة';
    b.style.cssText = 'display:block;margin-top:9px;padding:10px 14px;border-radius:12px;border:0;background:#1B5E36;color:#fff;font-weight:900;';
    b.addEventListener('click', function () {
      /* ١٢٨: زرُّ الإعادةِ لا يقعُ في التهدئةِ التي وضَعَها الفشلُ نفسُه */
      /* ١٣١: الضغطةُ تُبدي أثرًا: الزرُّ يتعطَّلُ ويُكتَبُ فيه «…» حتى تصلَ النتيجة */
      if (b.disabled) return;
      var label = b.textContent;
      b.disabled = true;
      b.textContent = '…';
      retryNow = true;
      try { run(lastMode, true, lastText); } finally { retryNow = false; }
      var box = document.getElementById('labOutput');
      var t0 = Date.now();
      (function watch() {
        if (box && box.querySelector('.lab-wait') && Date.now() - t0 < 60000) { setTimeout(watch, 250); return; }
        if (b.isConnected) { b.disabled = false; b.textContent = label; }
      })();
    });
    box.appendChild(b);
    return b;
  }
  function extraBtn(box, label, onClick) {
    if (!box) return null;
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'display:block;margin-top:9px;padding:10px 14px;border-radius:12px;border:0;background:#1B5E36;color:#fff;font-weight:900;';
    b.addEventListener('click', onClick);
    box.appendChild(b);
    return b;
  }
  function showFail(out, text, opts) {
    opts = opts || {};
    out = out || document.getElementById('labOutput');
    if (!out) return null;
    var msg = String(text || FAIL_TEXT);
    var box;
    if (out.querySelector('.lab-ok, .lab-fasih')) {
      /* ١٢٧: لا يُكتَبُ فشلٌ فوقَ نتيجةٍ ناجحةٍ ظاهرة */
      box = document.createElement('div');
      box.className = 'lab-fail';
      box.style.cssText = 'margin-top:10px;';
      out.appendChild(box);
    } else {
      out.innerHTML = '<div class="lab-fail"></div>';
      box = out.querySelector('.lab-fail');
    }
    box.textContent = msg;
    if (opts.retry !== false) addRetry(box);
    if (opts.key) {
      extraBtn(box, '🔑 أضِفْ مفتاحًا أو اخترْ مزوّدًا', function () {
        var m = lastFailed;
        openKeySheet(function () {
          if (m) run(m);
        });
      });
    }
    return box;
  }
  function failLine(reason, opts) {
    try {
      if (window.FaseehMetrics603) FaseehMetrics603.bump('errors');
    } catch (e) {}
    /* 6.03.13: حدثُ خطأٍ حقيقيٌّ في موضعِ الفشلِ الذي يراه المستخدمُ أكثر (المختبر).
       لا يُرسَلُ بلا موافقةٍ ولا بلا دخول — الجسرُ يفحصُهما. */
    try {
      if (window.FaseehAccount603 && FaseehAccount603.record) FaseehAccount603.record('error', { kind: 'lab' });
    } catch (e) {}
    showFail(document.getElementById('labOutput'), reason || FAIL_TEXT, {
      key: !!(opts && opts.key)
    });
    lastFailed = busyMode;
    releaseBusy();
    cooldownUntil = Date.now() + COOLDOWN_MS;
  }
  /* ١٧٥: المحرّكُ المدمجُ لا يُعرَضُ إعرابُه ولا وزنُه كحقيقةٍ حتى يُتحقَّقَ منه —
     قِيسَ عليه خطأٌ صريح: «إن» حرفَ جرٍّ، و«استعمر» على «مفاعلة». الصدقُ أولى من التغطية. */
  function unverifiedLocal(mode, text) {
    var out = document.getElementById('labOutput');
    if (!out) return;
    var msg = mode === 'irab'
      ? 'الإعراب يحتاج خدمة التحليل. اضغط «أرسل للتحليل».'
      : 'الميزان والجذر يحتاجان خدمة التحليل. اضغط «أرسل للتحليل».';
    out.innerHTML = '<div class="lab-fail"></div>';
    out.querySelector('.lab-fail').textContent = msg;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'lab-retry';
    b.style.marginTop = '8px';
    b.textContent = '📤 أرسل للتحليل';
    b.onclick = function () {
      if (!hasConsent()) { showConsent(function (ok) { if (ok) run(mode, true, text); else noConsentLine(); }); return; }
      run(mode, true, text);
    };
    out.appendChild(b);
  }
  function render(mode, j) {
    var out = document.getElementById('labOutput');
    if (!out) return;
    /* ١٧٥: إعرابُ المحرّكِ المدمجِ لا يُعرَضُ كإعراب */
    if (mode === 'irab' && j && Array.isArray(j.words) && j.words.length && !(j && j._cloud)) {
      unverifiedLocal('irab', lastText);
      return;
    }
    if (mode === 'irab' && j && Array.isArray(j.words) && j.words.length) {
      out.innerHTML = '<div class="lab-title">الإعرابُ كلمةً كلمةً</div>' + j.words.map(function (w) {
        return '<div class="lab-word"><b class="lw"></b><div class="lr"><span></span><i></i></div></div>';
      }).join('');
      var cards = out.querySelectorAll('.lab-word');
      j.words.forEach(function (w, i) {
        if (!cards[i]) return;
        cards[i].querySelector('.lw').textContent = w.word || '';
        cards[i].querySelector('.lr span').textContent = w.i3rab_type || '';
        cards[i].querySelector('.lr i').textContent = [w.case_marker, w.reason].filter(Boolean).join(' — ');
      });
      try { if (window.faseehAiLabelInto) window.faseehAiLabelInto(out); } catch (e) {}
      return;
    }
    if (mode === 'sarf' && j && (j.root || j.wazan)) {
      out.innerHTML = '<div class="lab-title">الميزانُ والجذرُ</div>' + '<div class="lab-row"><b>الجذر:</b> <span class="lr-root"></span></div>' + '<div class="lab-row"><b>الوزن:</b> <span class="lr-wazan"></span></div>' + '<div class="lab-row" style="display:none" id="labIllalRow"><b>الإعلال:</b> <span class="lr-illal"></span></div>';
      out.querySelector('.lr-root').textContent = j.root || '';
      out.querySelector('.lr-wazan').textContent = j.wazan || '';
      if (j.illal) {
        out.querySelector('#labIllalRow').style.display = '';
        out.querySelector('.lr-illal').textContent = j.illal;
      }
      try { if (window.faseehAiLabelInto) window.faseehAiLabelInto(out); } catch (e) {}
      return;
    }
    if (mode === 'fasih' && j && j.corrected) {
      out.innerHTML = '<div class="lab-title">صياغةٌ من مزوّدٍ خارجيّ</div><div class="lab-fasih"></div><div class="sub" style="margin-top:8px;font-size:12px;line-height:1.7;">صياغةٌ آليّةٌ من المزوّدِ الذي أرسلتَ إليه — راجِعْها قبلَ الاعتمادِ عليها.</div>';
      out.querySelector('.lab-fasih').textContent = j.corrected;
      try { if (window.faseehAiLabelInto) window.faseehAiLabelInto(out); } catch (e) {}
      return;
    }
    failLine();
  }

  /* محاولةٌ واحدةٌ: نجاحٌ بنتيجةٍ، أو انتظارٌ (٤٠٢/٤٢٩)، أو فشلٌ صامتٌ يُعادُ */
  function attempt(mode, text) {
    return postJSON(text, mode).then(function (res) {
      if (res.ok) {
        var u = unwrapBody(res.body);
        if (u.j) return {
          j: u.j
        };
        /* (٢) نصٌّ خامٌ بلا جسونٍ: «فصِّح» يقبلُ النصَّ الفصيحَ مباشرةً من المحتوى أو الجسمِ، وغيرُهُ يُعادُ */
        if (mode === 'fasih') {
          var txt = u.content ? u.content.replace(/^["'«»“”]+/, '').replace(/["'«»“”]+$/, '').trim() : /"choices"/.test(u.raw) ? '' : u.raw;
          if (txt) return {
            j: {
              corrected: txt
            }
          };
        }
        return {
          j: null
        };
      }
      if (res.kind === 'limit' || res.status === 402 || res.status === 429) {
        /* ٦٫٤٫١: بلوغُ الحدِّ ليس عطلَ اتصالٍ ولا عطلَ مفتاح: ننتظرُ ونقولُ ذلك صريحًا */
        var waitS = res.wait || parseWaitSeconds(res.body, res.retryAfter);
        return {
          wait: waitS,
          reason: 'بلغنا حدَّ المزوّدِ الآن: انتظرْ ' + waitS + ' ثانيةً ثم أعِدِ المحاولةَ بضغطةٍ جديدة، أو اخترْ مزوّدًا آخرَ من الإعدادات (🤖).'
        };
      }
      if (res.kind === 'nokey') {
        return {
          j: null,
          key: true,
          reason: 'هذا المزوّدُ يحتاجُ مفتاحًا. أضِفْه من الإعدادات (🔑).'
        };
      }
      if (res.kind === 'badkey' || res.status === 401 || res.status === 403 || (res.status === 400 && res.via === 'gemini')) {
        return {
          j: null,
          key: true,
          reason: 'المفتاحُ غيرُ صالحٍ أو غيرُ مُصرَّحٍ به. افتحِ الإعداداتَ وأدخِلْ مفتاحًا صحيحًا (🔑).'
        };
      }
      if (res.kind === 'timeout') return {
        j: null,
        noRetry: true,
        reason: 'لم يُجِبِ المزوّدُ في المدّةِ المحدَّدة. انتهت المحاولاتُ ولم يُعَدْ إرسالُ النصِّ بعدَها؛ فإن أردتَ محاولةً أخرى فاضغطْ «فصِّح» مرّةً أخرى.'
      };
      if (res.status === 0) return {
        j: null,
        reason: 'تعذّر التحليل، أعد المحاولة.'
      };
      try {
        if (window.console && console.warn) console.warn('[lab] HTTP', res.status);
      } catch (e) {}
      return {
        j: null,
        reason: 'تعذّرَ التحليلُ. أَعِدِ الْمُحَاوَلَةَ.'
      };
    }).catch(function () {
      return {
        j: null,
        reason: 'تَعَذَّرَ التَّحْلِيلُ. أَعِدِ الْمُحَاوَلَةَ.'
      };
    });
  }

  /* ============================================================
     المعجمُ المحلّيُّ أوّلًا (لا شبكةَ): «الميزانُ والجذر» و«إعرابُ الجملة» يستعينانِ به.
     ويُعلَنُ حدُّ التغطيةِ بصدقٍ: الجذرُ معروفٌ في ٦٫٩٪ من المداخلِ فقط.
     ============================================================ */
  function localSarf(text) {
    var L = window.FaseehLex;
    if (!L || L.state() !== 'ready') return null;
    var w = String(text || '').trim().split(/\s+/)[0];
    if (!w) return null;
    var rows = L.lookup(w);
    if (!rows.length) return null;
    var lemma = null,
      form = null,
      root = null,
      pattern = null,
      pos = '',
      conf = '';
    rows.forEach(function (r) {
      if (r.kind === 'lemma' && !lemma) {
        lemma = r.lemma;
        root = r.root || null;
        pattern = r.pattern || null;
        pos = r.pos || pos;
        conf = r.confidence || conf;
      }
      if (r.kind === 'form' && !form) {
        form = r.form;
        pos = r.pos || pos;
      }
    });
    if (!lemma && !form) return null;
    return {
      word: w,
      form: form || '',
      lemma: lemma || '',
      root: root,
      pattern: pattern,
      pos: pos,
      conf: conf
    };
  }
  function renderLocalSarf(out, r) {
    if (!out) return;
    var lines = [];
    lines.push('<div class="lab-title">الميزانُ والجذرُ — من معجمِ فصيح (على جهازِك)</div>');
    if (r.form) lines.push('<div class="lab-row"><b>الصيغةُ المشكولة:</b> <span>' + r.form + '</span></div>');
    if (r.lemma) lines.push('<div class="lab-row"><b>اللمّة:</b> <span>' + r.lemma + '</span></div>');
    if (r.pos) lines.push('<div class="lab-row"><b>نوعُ الكلمة:</b> <span>' + r.pos + '</span></div>');
    if (r.pattern) lines.push('<div class="lab-row"><b>الوزنُ الصرفيّ:</b> <span>' + r.pattern + '</span></div>');
    if (r.root) lines.push('<div class="lab-row"><b>الجذر:</b> <span>' + r.root + '</span></div>');else lines.push('<div class="lab-row" style="color:#5A6A60;"><b>الجذر:</b> <span>غيرُ معروفٍ في المعجمِ لهذا المدخل.</span></div>');
    lines.push('<div class="sub" style="margin-top:8px;font-size:12px;">الجذرُ مستخرجٌ لِنحوِ ٦٫٩٪ من المداخلِ فقط، فحيثُ غابَ لا نُخمِّن.</div>');
    out.innerHTML = lines.join('');
  }
  /* ٦٫٠٣٫٢٧: المحرّكُ الصرفيُّ المدمجُ يعملُ بلا شبكةٍ ولا مفتاح —
     كانَ المختبرُ يطلبُ مفتاحًا لكلِّ كلمةٍ يكتبُها الطالب، والمحرّكُ موجودٌ في التطبيقِ نفسِه. */
  function engineSarf(text) {
    try {
      var A = window.FaseehAI;
      if (!A || !A.SarfEngine || typeof A.SarfEngine.analyzeWord !== 'function') return null;
      var w = String(text || '').trim().split(/\s+/)[0];
      if (!w) return null;
      return A.SarfEngine.analyzeWord(w) || null;
    } catch (e) {
      return null;
    }
  }
  /* ١٠٠: المختبرُ كان يعرض ماركداون خامًّا («- **كَتبَ**: …») — نُظهر العريضَ والقوائمَ */
  function mdToHtml(t) {
    var s = String(t == null ? '' : t);
    var esc = function (x) { return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var lines = s.split(/\r?\n/);
    var out = [], inList = false;
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      var m = ln.match(/^\s*[-*•]\s+(.*)$/);
      if (m) {
        if (!inList) { out.push('<ul style="margin:6px 0;padding-inline-start:18px;">'); inList = true; }
        out.push('<li>' + esc(m[1]).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>') + '</li>');
        continue;
      }
      if (inList) { out.push('</ul>'); inList = false; }
      if (!ln.trim()) { out.push('<div style="height:4px"></div>'); continue; }
      out.push('<div>' + esc(ln).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>') + '</div>');
    }
    if (inList) out.push('</ul>');
    return out.join('');
  }
  function renderEngineSarf(out, r) {
    if (!out || !r) return;
    var esc2 = function (t) {
      var d = document.createElement('div');
      d.textContent = t == null ? '' : String(t);
      return d.innerHTML;
    };
    var rootBlind = String(r.root || '').indexOf('لم أتبيَّنْ') >= 0;
    var waznBlind = String(r.wazn || '').indexOf('لم أتبيَّنْ') >= 0;
    var blind = r.conf === 'guess';
    var sure = (r.conf === 'pattern' || r.conf === 'lexicon') && !rootBlind && !waznBlind;
    var head = rootBlind && waznBlind ? 'الميزانُ والجذرُ — بالمحرّكِ المدمجِ (لم أتبيَّنْه بيقين)' : sure ? 'الميزانُ والجذرُ — بالمحرّكِ المدمجِ (على جهازِك)' : 'الميزانُ والجذرُ — بالمحرّكِ المدمجِ (ترجيحٌ لا قطع)';
    var h = '<div class="lab-title">' + head + '</div>';
    h += '<div class="lab-row"><b>الجذر:</b> <span>' + esc2(r.root) + '</span></div>';
    h += '<div class="lab-row"><b>الوزن:</b> <span>' + esc2(waznBlind ? 'لم أتبيَّنْ وزنَها بيقين' : r.wazn) + '</span></div>';
    if (r.type) h += '<div class="lab-row"><b>البابُ والصيغة:</b> <span>' + esc2(r.type) + '</span></div>';
    if (r.ilal) h += '<div class="lab-row"><b>الإعلالُ والزيادة:</b> <span>' + esc2(r.ilal) + '</span></div>';
    if (r.affixes) h += '<div class="lab-row"><b>السوابقُ واللواحق:</b> <span>' + esc2(r.affixes) + '</span></div>';
    if (rootBlind || waznBlind) h += '<div class="lab-row" style="color:#8B2E2E;"><b>تنبيه:</b> <span>ما لم أتبيَّنْه هنا لم أُنشُرْه؛ ولا أُنشُرُ جذرًا أو وزنًا لا أصحُّ عليه. راجِعْه في معجمٍ موثوق.</span></div>';
    else if (!sure) h += '<div class="lab-row" style="color:#8B2E2E;"><b>تنبيه:</b> <span>هذا ترجيحٌ من القوالبِ لا حكمٌ مقطوع؛ راجِعْه في معجمٍ موثوقٍ قبلَ الاعتمادِ عليه.</span></div>';
    out.innerHTML = h;
  }
  /* التفصيحُ محلّيًّا بلا مفتاح: المحرّكُ المدمجُ يُعيدُ الصياغةَ الأدنى إلى الفصحى */
  function localFasih(text) {
    try {
      var A = window.FaseehAI;
      if (!A || !A.DialectTransformer) return null;
      var r = A.DialectTransformer.transformText(text) || {};
      var line = r.modern || r.literary || '';
      /* ١١٦: طبقةُ إعادةِ الصياغةِ المحلّية — همزةُ القطعِ، «مش»+مضارع، تصريفُ المضارع، حرفُ الجرِّ الناقص */
      try {
        var RC = window.FaseehRecast116;
        if (RC && typeof RC.apply === 'function') {
          /* ١٩٠: بلا سطرٍ أساس: ناتجُ recast هو المرجعُ نفسُه الذي يُقاس */
          var rc = RC.apply(text);
          if (rc && rc.text) {
            localFasihGate = rc.gate;
            localFasihWhy = (rc.reasons || []).join(' · ');
            line = rc.text;
          }
        }
      } catch (e) {}
      return line ? String(line) : null;
    } catch (e) {
      return null;
    }
  }
  var localFasihGate = '';
  var localFasihWhy = '';
  function labKey() {
    /* ٩٨: الجسرُ قد يقولُ «عندي مفتاح» ومفتاحُه فارغٌ — فنجرّبُه ثمّ نرجعُ إلى التخزينِ بدلَ إرسالِ ترويسةٍ فارغة */
    if (nativeAiPost()) {
      try {
        if (window.AndroidBridge && typeof window.AndroidBridge.getAiKey === 'function') {
          var bk = String(window.AndroidBridge.getAiKey() || '');
          if (bk) return bk;
        }
      } catch (e) {}
    }
    /* ٢٨١s: المسارُ الموحَّدُ (خزنةٌ مشفَّرةٌ أو جسرٌ أصليّ) — لا قراءةَ نصٍّ من localStorage على أندرويد */
    try {
      if (window.FaseehAIProviders && typeof window.FaseehAIProviders.keyOf === 'function') {
        var v2 = String(window.FaseehAIProviders.keyOf('gemini') || '');
        if (v2) return v2;
      }
    } catch (e) {}
    try { return String(localStorage.getItem('faseeh_gemini_key') || ''); } catch (e) { return ''; }
  }
  function labHasKey() {
    if (nativeAiPost()) {
      try {
        if (window.AndroidBridge && typeof window.AndroidBridge.hasAiKey === 'function') return !!window.AndroidBridge.hasAiKey();
      } catch (e) {}
      return true;
    }
    return !!labKey();
  }

  /* ١٥٥: تنقيةُ الطلبِ قبلَ الإعراب — كانَ المحرّكُ يُعرِبُ صيغةَ السؤالِ نفسَها
     («ما إعراب كلمة (نورٌ) في: العلمُ نورٌ؟» ← «كلمة: مبتدأٌ…» و«العلمُ: اسمٌ مجرورٌ»)،
     فيُعلِّمُ المتعلّمَ خطأً بثقةٍ. نستخرجُ الجملةَ وحدَها (والكلمةَ المطلوبةَ إن ذُكِرت)،
     وإن لم تبقَ جملةٌ صالحةٌ نعتذرُ صراحةً ولا نُرسِلُ شيئًا. */
  function purifyIrabInput(raw) {
    var t = String(raw || '').replace(/\u00A0/g, ' ').replace(/[ \t]+/g, ' ').trim();
    if (!t) return { ok: false };
    var target = '';
    /* الكلمةُ المطلوبةُ: بين أقواسٍ أو علاماتِ تنصيصٍ بعد «كلمة» أو «إعراب» أو «محل» */
    var tPlain = t.replace(/[\u064B-\u0652\u0670]/g, '');
    var mt = tPlain.match(/(?:كلمة|إعراب|محل|موقع|نعرب|أعرب|رفع|نصب|جر)\s*[«"“\(\[]\s*([^»"”\)\]]{1,40})\s*[»"”\)\]]/);
    if (mt) {
      var _pt = mt[1].trim();
      /* نُعيدُ التشكيلَ من النصِّ الأصليّ: كلُّ حرفٍ يتبعه حركاتٌ اختيارية */
      var _re = new RegExp(_pt.split('').map(function (c) { return c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\u064B-\u0652\u0670]*'; }).join(''));
      var _m2 = t.match(_re);
      target = _m2 ? _m2[0] : _pt;
    }
    /* الجملةُ: ما بعدَ آخرِ «في:» أو «في الجملة» أو «من الجملة» أو «في الآية» أو نقطتين */
    var sentence = t;
    var cut = -1;
    [/(?:^|\s)في\s*:/g, /في\s+الجملةِ?/g, /من\s+الجملةِ?/g, /في\s+الآيةِ?/g, /في\s+هذهِ?\s+الجملةِ?/g].forEach(function (re) {
      var m;
      while ((m = re.exec(t)) !== null) cut = Math.max(cut, m.index + m[0].length);
    });
    if (cut > 0) sentence = t.slice(cut);
    else {
      var colon = t.lastIndexOf(':');
      if (colon > 0) sentence = t.slice(colon + 1);
    }
    sentence = sentence
      .replace(/[؟?!؛;،,«»""'']/g, ' ')
      .replace(/^[\s:：\-–—]+/, ' ')
      .replace(/\([^)]*\)/g, ' ')
      .replace(/\[[^\]]*\]/g, ' ')
      /* ٢٥٩: كان «ما» بياخد مكان «ماذا» فيطلع «ذا تفعل»؛ الطويل الأول + حدّ كلمة بعد البديل. */
      .replace(/^\s*(?:ماذا|لماذا|كيف|بيِّن|بيّن|وضِّح|وضّح|حلِّل|حلّل|أعرِب|أعرب|إعراب|اذكُر|اذكر|ما)(?=\s|$)\s*/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (target) sentence = sentence.replace(new RegExp(target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), target).trim();
    var words = sentence.split(' ').filter(Boolean);
    /* لا جملةَ صالحة: أقلُّ من كلمتين، أو بقيت صيغةُ سؤالٍ في أوّلِها */
    var qWord = /^(ما|ماذا|كيف|لماذا|هل|أين|متى|كلمة|إعراب|محل|موقع|سؤال)(?=\s|$)/;
    /* سؤالٌ عن الإعرابِ نفسِه بلا جملةٍ منقولة (مثل: «ما محلُّ الجملةِ من الإعراب؟») */
    var asked = /^(?:ما|ماذا|لماذا|كيف|هل|أين|متى|بيِّن|بيّن|وضِّح|وضّح|حلِّل|حلّل|أعرِب|أعرب|إعراب|اذكُر|اذكر)(?=\s|$)/.test(t);
    var metaOnly = /من\s+الإعراب\s*$|^محلُّ\s+الجملة|الجملةُ?\s+من\s+الإعراب/.test(sentence);
    if (words.length < 2 || qWord.test(sentence) || metaOnly || (asked && cut <= 0) || !/[\u0621-\u064A]/.test(sentence)) {
      return { ok: false, target: target, sentence: sentence };
    }
    return { ok: true, sentence: sentence, target: target };
  }
  window.purifyIrabInput = purifyIrabInput;

  /* ١٫٣: الإعرابُ على جيمينايَ بمفتاحِ المستخدمِ — محاولتانِ كحدٍّ أقصى، مهلةُ عشرِ ثوانٍ، رسالةٌ واحدة */
  /* ١٥٦: حاجزُ تنقيةٍ لنصِّ المزوّد — «رفعِضِ» ونظائرُها تُرفَضُ ويُعادُ الطلبُ مرّةً واحدة */
  function irabTextBroken(t) {
    var s = String(t || '');
    if (!s.trim()) return true;
    if (/(رفع|نصب|جر|ضم|سكن|فتح|كسر)ِ[ضصطظ]/.test(s)) return true;
    if (/\b(undefined|null|NaN)\b/.test(s)) return true;
    if (/[A-Za-z]{4,}/.test(s)) return true;
    return false;
  }
  window.irabTextBroken = irabTextBroken;

  function runGeminiIrab(text) {
    var out = document.getElementById('labOutput');
    if (out) out.innerHTML = '<div class="lab-wait">جارٍ التحليل…</div>';
    setBtn('irab', '⏳ جارٍ التحليل…', true);
    /* ١٠٩: محاولتانِ فعليّتانِ كما يقولُ النصّ (كانت مصفوفةٌ من عنصرٍ واحد) */
    var models = ['gemini-3.5-flash-lite', 'gemini-3.5-flash-lite'];
    var brokenRetried = false;
    /* ١٥٥: لا يُرسَلُ إلّا الجملةُ المنقّاة — وصيغةُ السؤالِ لا تُعرَب */
    var pur = purifyIrabInput(text);
    var prompt = 'أعرِبِ الجملةَ الآتيةَ إعرابًا كاملًا موجزًا بالعربيةِ الفصحى، بلا مقدّمةٍ ولا خاتمة، '
      + 'واذكُرْ لكلِّ كلمةٍ من كلماتِ الجملةِ موقعَها وحالتَها. الجملةُ وحدَها هي المطلوبُ إعرابُها، '
      + 'ولا تُعرِبْ أيَّ كلمةٍ ليست منها: «' + pur.sentence + '»'
      + (pur.target ? '، وأبرِزْ إعرابَ كلمةِ «' + pur.target + '» في سياقِها على وجهِ الخصوص' : '');
    var i = 0;
    function once() {
      if (i >= models.length) {
        setBtn('irab', '', false);
        var o = document.getElementById('labOutput');
        if (o) { showFail(o, FAIL_TEXT); }
        return;
      }
      var model = models[i++];
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) { try { ctrl.abort(); } catch (e) {} } }, 12000);
      fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': labKey() },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        clearTimeout(timer);
        if (r.status === 400 || r.status === 401 || r.status === 402 || r.status === 403 || r.status === 429) {
          setBtn('irab', '', false);
          var o = document.getElementById('labOutput');
          if (o) { showFail(o, (r.status === 400 || r.status === 401 || r.status === 403) ? 'المفتاحُ غيرُ صالحٍ أو غيرُ مُصرَّحٍ به. افتحِ الإعداداتَ وأدخِلْ مفتاحًا صحيحًا.' : FAIL_TEXT, { key: true }); }
          return;
        }
        if (!r.ok) { once(); return; }
        return r.json().then(function (j) {
          var t = '';
          try { t = j.candidates[0].content.parts[0].text || ''; } catch (e) {}
          setBtn('irab', '', false);
          var o2 = document.getElementById('labOutput');
          if (!o2) return;
          /* ١٥٦: نصٌّ مشوَّهٌ من المزوّدِ لا يُعرَضُ للمتعلّم: إعادةٌ واحدةٌ ثمّ اعتذارٌ صريح */
          if (t && irabTextBroken(t)) {
            if (!brokenRetried) {
              brokenRetried = true;
              setBtn('irab', '⏳ جارٍ التحليل…', true);
              once();
              return;
            }
            showFail(o2, 'تعذّرَ الإعرابُ، أعِدِ المحاولة.');
            return;
          }
          if (t) { o2.innerHTML = '<div class="lab-ok">' + mdToHtml(t) + '</div>'; }
          else { showFail(o2, FAIL_TEXT); }
        });
      }).catch(function (err) {
        clearTimeout(timer);
        var _o = document.getElementById('labOutput');
        var _noKey = false;
        try { _noKey = !nativeAiPost() && !labKey(); } catch (e) {}
        if (_noKey && _o) {
          setBtn('irab', '', false);
          showFail(_o, 'لا مفتاحَ ولا جسر: التحليلُ السحابيُّ يحتاجُ مفتاحًا من الإعداداتِ.', { key: true });
          return;
        }
        once();
      });
    }
    once();
  }

  /* ============================================================
     ٦٫٤٫١: طريقُ المفتاحِ والمزوّدِ — شاشةٌ واحدةٌ تُفتَحُ من المختبرِ ومن الإعدادات،
     وفيها المزوّدونَ وحالُ كلٍّ ومفتاحُه ورابطُ إنشائِه. لا تفتحُ نفسَها قبلَ العمل.
     ============================================================ */
  function hasConsent() {
    try {
      var A = window.FaseehFasihAI;
      if (A && typeof A.hasConsent === 'function') return !!A.hasConsent();
    } catch (e) {}
    return true;
  }
  function showConsent(cb) {
    try {
      var A = window.FaseehFasihAI;
      if (A && typeof A.showConsentSheet === 'function') {
        A.showConsentSheet(function (ok) {
          cb(!!ok);
        });
        return;
      }
    } catch (e) {}
    cb(false);
  }
  function openKeySheet(cb) {
    var Prov = window.FaseehAIProviders;
    if (Prov && typeof Prov.openSheet === 'function') {
      Prov.openSheet(function () {
        if (cb) cb(!!labHasKey());
      });
      return;
    }
    var A = window.FaseehFasihAI;
    if (A && typeof A.showKeySheet === 'function') {
      A.showKeySheet(function (ok) {
        if (cb) cb(!!ok);
      });
      return;
    }
    if (cb) cb(false);
  }
  function run(mode, viaCloud, forcedText) {
    /* ٢٥٠: التلاتةُ سحابيٌّ فقط — مسارٌ واحدٌ، رسالةُ فشلٍ واحدة، سبينرٌ ومهلةٌ ٣٠ ثانية */
    if ((mode === 'fasih' || mode === 'irab' || mode === 'sarf') && window.FaseehCloudLab && typeof window.FaseehCloudLab.run === 'function') {
      var _inp = document.getElementById('labInput');
      var _txt = (forcedText != null) ? String(forcedText) : String((_inp && _inp.value) || '');
      window.FaseehCloudLab.run(mode, _txt.trim(), document.getElementById('labOutput'));
      return;
    }
    var inp = document.getElementById('labInput');
    if (!inp) return;
    /* ١٢٧: حارسُ انشغالٍ قبلَ الفرعِ المحلّيِّ — ضغطتانِ سريعتانِ كانتِ الثانيةُ تُطلقُ محاولةً
       سحابيةً تفشلُ وتكتبُ فوقَ النتيجةِ الناجحة */
    if (busyMode) {
      if (typeof window.toast === 'function') window.toast('جارٍ التحليل… انتظرْ نتيجتَه');
      return;
    }
    var text = (forcedText != null ? String(forcedText) : String(inp.value || '')).trim();
    lastText = text;
    lastMode = mode;
    /* ١٫٣: لا Pollinationsَ ولا طلبَ بلا مفتاح. «فصِّح» يمرّ إلى وحدةِ جيمينايَ بمفتاحِ المستخدم */
    /* ١٩٠: المحرّكُ المحلّيُّ أوّلًا دائمًا — بلا شيتِ موافقةٍ ولا إرسالٍ خارجيّ */
    if (mode === 'fasih' && !viaCloud) {
      if (localFasihStep(text)) return;
    }
    /* ١٥٥: لا إعرابَ بلا جملةٍ مُتحقَّقة — الاعتذارُ الصريحُ خيرٌ من إعرابٍ مخترعٍ بثقة */
    if (mode === 'irab') {
      var _pur = purifyIrabInput(text);
      if (!_pur.ok) {
        var _o = document.getElementById('labOutput');
        if (_o) {
          _o.innerHTML = '<div class="lab-fail"></div>';
          _o.querySelector('.lab-fail').textContent = 'لم أتبيَّنْ جملةً أُعرِبُها. اكتبِ الجملةَ وحدَها بلا صيغةِ سؤال، مثل: «العلمُ نورٌ» أو «ذهبَ الطالبُ إلى المدرسةِ».';
        }
        setBtn('irab', '', false);
        return;
      }
      text = _pur.sentence;
    }
    if (mode === 'irab' && !labHasKey()) {
      /* ٦٫٠٣٫٢٧: الإعرابُ الآليُّ مُعطَّلٌ بقرارِ المالكِ (١٧ ديسمبر)؛ فلا يُطلَبُ مفتاحٌ ولا يُعطى إعرابٌ غيرُ موثوق */
      var oi = document.getElementById('labOutput');
      if (oi) {
        showFail(oi, 'الإعرابُ السحابيُّ يحتاجُ مفتاحَك — أضِفْه من الإعداداتِ ← «الذكاءُ الاصطناعيُّ». أمّا «الميزانُ والجذرُ» و«فصِّحْ وارتقِ» فيعملانِ على جهازِك بلا مفتاح.', { key: true });
      }
      return;
    }
    /* نسخةٌ خاصّة: «فصِّحْ وارتقِ» بمفتاحٍ كان يمرُّ إلى requestFasih بلا سؤالِ موافقةٍ فيعودُ بفشلٍ صامت.
       صارَ يسألُ الموافقةَ كما يفعلُ بقيّةُ الطريقِ السحابيّ. */
    if (mode === 'fasih' && labHasKey() && !hasConsent()) {
      showConsent(function (ok) {
        if (ok) run(mode, viaCloud, text);
        else noConsentLine();
      });
      return;
    }
    if (mode === 'fasih' && labHasKey() && window.FaseehFasihAI && typeof window.FaseehFasihAI.requestFasih === 'function') {
      var outF = document.getElementById('labOutput');
      if (outF) outF.innerHTML = '<div class="lab-wait">⏳ جارٍ التحليل…</div>';
      /* ١٣٣: حارسٌ واحدٌ في مدخلِ كلِّ طلب — هذا الفرعُ كان يخرجُ قبلَ الحارس */
      var seqF = beginReq('fasih');
      window.FaseehFasihAI.requestFasih(text).then(function (r) {
        if (!endReq(seqF)) return;
        var o2 = document.getElementById('labOutput');
        if (!o2) return;
        if (r && r.ok && r.text) {
          o2.innerHTML = '<div class="lab-ok"></div>';
          o2.querySelector('.lab-ok').textContent = r.text;
        } else {
          showFail(o2, cloudFailText(r), { key: !!(r && r.key) });
        }
      });
      return;
    }
    if (mode === 'irab') {
      /* ١١٤: كانَ الإعرابُ يمرُّ مباشرةً إلى جيميناي بلا موافقةٍ
         (كانَ فحصُها بعدَ هذا الفرعِ). لا طلبَ خارجيَّ قبلَ موافقةٍ صريحةٍ. */
      if (!hasConsent()) {
        showConsent(function (ok) {
          if (ok) run(mode, viaCloud, text);
          else noConsentLine();
        });
        return;
      }
      runGeminiIrab(text);
      return;
    }
    if (!text) {
      if (window.toast) toast('اكتبْ كلمةً أو جملةً أولًا');
      return;
    } /* توستٌ واحدٌ فقط — لا تُكرِّرْه في المُستدعي */
    /* الإعرابُ يحتاجُ جملةً: كلمةٌ واحدةٌ كانت تُرَدُّ بـ«تعذّر التحليل، أعد المحاولة» وهي رسالةٌ مضلِّلة */
    if (mode === 'irab' && !/\s/.test(text)) {
      if (window.toast) toast('اكتبْ جملةً كاملةً لإعرابها — من كلمتينِ فأكثر');
      try {
        document.getElementById('labInput').focus();
      } catch (e) {}
      return;
    }
    /* ١٠٩: المسارُ المحلّيُّ أوّلًا — لا نافذةَ موافقةٍ ولا طلبَ لتحليلٍ يُحلُّ على الجهاز */
    if (mode === 'sarf') {
      var _loc0 = localSarf(text);
      if (_loc0) { unverifiedLocal('sarf', text); return; }
      var _eng0 = engineSarf(text);
      if (_eng0) { unverifiedLocal('sarf', text); return; }
    }
    /* ١٠٩: لا إرسالَ لكلمةٍ واحدةٍ ثمَّ الحكمِ عليها بـ«أقلُّ من كلمتين» */
    if (mode !== 'sarf' && !/\s/.test(text)) {
      if (window.toast) toast('اكتبْ جملةً من كلمتينِ فأكثر — الكلمةُ الواحدةُ لا تُحكَمُ');
      try { document.getElementById('labInput').focus(); } catch (e) {}
      return;
    }
    /* ٦٫٤٫١: أيُّ إرسالٍ إلى مزوّدٍ (مجّانيٍّ أو بمفتاح) يحتاجُ موافقةً صريحةً أوّلَ مرّة */
    if (!hasConsent()) {
      showConsent(function (ok) {
        if (ok) run(mode, viaCloud, text);
        else noConsentLine();
      });
      return;
    }
    var ck = cacheKey(mode, text);
    var cached = loadCache()[ck];
    if (cached) {
      render(mode, cached);
      return;
    } /* (أ) النتيجةُ من الكاشِ فورًا بلا طلبٍ */
    /* المعجمُ المحلّيُّ قبلَ أيِّ شبكةٍ: يعملُ بلا اتصالٍ ولا مفتاح */
    if (mode === 'sarf') {
      var loc = localSarf(text);
      if (loc) {
        unverifiedLocal('sarf', text);
        return;
      }
      /* ١٫٦: «الميزانُ والجذرُ» كانَ يمرّ إلى المزوّدِ المجّانيِّ بلا مفتاحٍ فيبقى «جارٍ التحليل…»
         أربعةَ طلباتٍ بلا نتيجةٍ — صارَ الآنَ حرسًا كأخويه: لا مفتاحَ فلا طلبَ ولا انتظارَ صامت */
      var eng = engineSarf(text);
      if (eng) {
        unverifiedLocal('sarf', text);
        return;
      }
      if (!labHasKey()) {
        var os = document.getElementById('labOutput');
        if (os) {
          showFail(os, 'لم أستطعْ تحليلَ هذه الكلمةِ على جهازِك بثقةٍ. أمّا الميزانُ والجذرُ فيعملانِ بلا مفتاحٍ لسائرِ الكلمات؛ ولتحليلٍ سحابيٍّ أضِفْ مفتاحًا من الإعداداتِ (🔑).', { key: true });
        }
        return;
      }
    }
    /* الإعرابُ أدقُّ مع تشكيلٍ — تنبيهٌ صريحٌ قبلَ الطلب */
    if (mode === 'irab' && !/[\u064B-\u0652]/.test(text)) {
      var o0 = document.getElementById('labOutput');
      if (o0) {
        o0.innerHTML = '<div class="lab-wait" style="font-size:12.5px;">الإعرابُ أدقُّ مع تشكيلِ الجملة — سأُحلِّلُها كما هي.</div>';
      }
    }
    /* لا نُكرّرُ الطلبَ بعدَ فشلٍ حتى تنقضيَ التهدئةُ — بدلَ نقراتٍ تُغرقُ الخدمة */
    if (Date.now() < cooldownUntil && !retryNow) {
      var left = Math.ceil((cooldownUntil - Date.now()) / 1000);
      var o = document.getElementById('labOutput');
      if (o) {
        showFail(o, 'تعذّر التحليل، أعد المحاولة.');
      }
      return;
    }
    var seq = beginReq(mode);
    var out = document.getElementById('labOutput');
    if (out && busyMode === mode) out.innerHTML = '<div class="lab-wait">⏳ جارٍ التحليل…</div>';
    /* (ب) الطلبُ يدخلُ الطابورَ الواحدَ فتتسلسلُ الطلباتُ ولا تُتزامنُ */
    chain = chain.then(function () {
      return function go(n, waitedOnce) {
        return attempt(mode, text).then(function (r) {
          /* ١٣٣: نتيجةُ طلبٍ قديمٍ لا تُكتَبُ فوقَ الأحدث */
          if (seq !== reqSeq) return;
          if (r && r.j) {
            cachePut(ck, r.j);
            endReq(seq);
            render(mode, r.j);
            return;
          }
          /* 6.5.1: انتظارٌ صامتٌ أمامَ المستخدمِ يُشبِهُ التعليق؛ فحدُّ المزوّدِ يُقالُ في الحالِ مع مهلتِه،
             ولا تُعادُ المحاولةُ تلقائيًّا — يعيدُها المستخدمُ بنفسِه حين يشاء. */
          /* 6.5.3: لا إعادةَ تلقائيّةً بعدَ أيِّ فشل — كلُّ محاولةٍ ضغطةٌ جديدةٌ من المستخدم */
          failLine(cloudFailText(r), {
            key: !!(r && r.key)
          });
        });
      }(0, false);
    });
    chain = chain.catch(function () {});
  }

  /* إعادةٌ تلقائيةٌ عندَ عودةِ الصلاحيةِ إن كانتِ الشاشةُ الرئيسيةُ مفتوحةً — بلا أيِّ رسالةٍ عن الشبكةِ */
  window.addEventListener('online', function () {
    if (!lastFailed || busyMode) return;
    var home = document.getElementById('screen-home');
    if (home && home.classList.contains('active')) {
      var m = lastFailed;
      lastFailed = null;
      run(m);
    }
  });
  /* ١٢٨: (٤) العودةُ إلى الشاشةِ تصفّرُ انشغالًا عالقًا وتُعيدُ الزرّ */
  document.addEventListener('visibilitychange', function () {
    try { if (document.visibilityState === 'visible' && busyMode) releaseBusy(); } catch (e) {}
  });

  function wire() {
    /* حرسُ تكرارِ الربطِ: كانَ wire يُنفَّذُ مرّتين فيظهرُ التوستُ مرّتين (تقريرُ المراجع ١٧ ديسمبر) */
    if (wire.__done) return;
    wire.__done = true;
    /* ٦٫٤٫١: سطرُ المختبرِ يشرحُ الحالتينِ ويحملُ مدخلَ المزوّدِ من مكانِه */
    try {
      var note = document.getElementById('labKeyNote');
      if (note) {
        note.style.display = '';
        note.innerHTML = '';
        note.appendChild(document.createTextNode('المختبرُ يعملُ على جهازِك، ولا يُرسَلُ نصُّك إلى مزوّدٍ خارجيٍّ إلّا بضغطِك وموافقتِك: '));
        var lnk = document.createElement('a');
        lnk.href = '#';
        lnk.textContent = '🤖 اخترِ المزوّدَ أو أضِفْ مفتاحًا';
        lnk.style.cssText = 'font-weight:900;color:#1B5E36;text-decoration:underline;';
        lnk.addEventListener('click', function (e) {
          e.preventDefault();
          openKeySheet(function () {});
        });
        note.appendChild(lnk);
      }
    } catch (e) {}
    var b1 = document.getElementById('labSarfBtn');
    var b2 = document.getElementById('labIrabBtn');
    var b3 = document.getElementById('labFasihBtn');
    if (b1) b1.addEventListener('click', function () {
      return run('sarf');
    });
    if (b2) b2.addEventListener('click', function () {
      return run('irab');
    });
    if (b3) b3.addEventListener('click', function () {
      return run('fasih');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);else wire();
  window.FaseehLabAI = {
    run: run,
    prompts: SYS,
    openProviders: openKeySheet,
    isBusy: function isBusy() {
      return !!busyMode;
    },
    cacheKey: cacheKey,
    parseWaitSeconds: parseWaitSeconds
  };
})();
/* =====================================================================
   فصيح ٦٫٤ — سجلُّ مزوّدي الذكاءِ الاصطناعيِّ واختيارُ المستخدم
   ملفٌّ واحدٌ يحكمُ: أيُّ مزوّدٍ يُنادَى، وبأيِّ مفتاحٍ، وبأيِّ نموذج،
   وماذا يُقالُ للمستخدمِ عندَ الحدِّ أو المفتاحِ أو الشبكة.
   يُستعملُ من المختبرِ اللغويِّ (faseeh-lab-ai.js) ومن زرِّ «فصِّح» (faseeh-fasih-ai.js).
   كلُّ مزوّدٍ هنا مُختبَرٌ حيًّا يومَ ٢٢ ديسمبر ٢٠٢٦.
   ===================================================================== */
(function () {
  'use strict';

  var SEL_STORE = 'faseeh_ai_provider_v1';

  /* ---------- السجلُّ ----------
     keyless: يعملُ بلا مفتاح.  needsKey: يحتاجُ مفتاحَ المستخدم.
     models: تُجرَّبُ بالترتيبِ؛ 404 أو 400 يعني الانتقالَ للتالي.
     store: مفتاحُ التخزينِ المحلّيِّ لمفتاحِ المزوّد. */
  var ORDER = ['auto', 'gemini', 'groq', 'openrouter', 'openai'];
  var REG = {
    auto: {
      id: 'auto',
      name: 'تلقائي (الأفضلُ المتاح)',
      note: 'جيميناي بمفتاحِك — لا مزوّدَ يعملُ بلا مفتاح',
      keyless: true
    },
    gemini: {
      id: 'gemini',
      name: 'Google Gemini',
      needsKey: true,
      store: 'faseeh_gemini_key',
      keyUrl: 'https://aistudio.google.com/apikey',
      keyHint: 'مفتاحٌ مجّانيٌّ من Google AI Studio',
      endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/',
      models: ['gemini-3.5-flash-lite'],
      shape: 'gemini',
      limitNote: 'حدٌّ يوميٌّ مجّانيٌّ من حسابِك في جوجل',
      privacy: 'يُرسَلُ النصُّ إلى جوجل بمفتاحِك؛ وسياسةُ بياناتِها تحكمُ الحفظَ والتدريب.'
    },
    groq: {
      id: 'groq',
      name: 'Groq',
      needsKey: true,
      store: 'faseeh_key_groq',
      keyUrl: 'https://console.groq.com/keys',
      keyHint: 'مفتاحٌ مجّانيٌّ من لوحةِ Groq',
      endpoint: 'https://api.groq.com/openai/v1/chat/completions',
      models: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'],
      shape: 'openai',
      privacy: 'يُرسَلُ النصُّ إلى Groq بمعرِّفِك؛ وسياسةُ بياناتِها تحكمُ الحفظَ والتدريب.'
    },
    openrouter: {
      id: 'openrouter',
      name: 'OpenRouter',
      needsKey: true,
      store: 'faseeh_key_openrouter',
      keyUrl: 'https://openrouter.ai/keys',
      keyHint: 'مفتاحٌ من OpenRouter (فيه نماذجُ مجّانية)',
      endpoint: 'https://openrouter.ai/api/v1/chat/completions',
      models: ['openrouter/auto'],
      shape: 'openai',
      privacy: 'يُرسَلُ النصُّ إلى OpenRouter ثم إلى المزوّدِ الذي يختارُه؛ وسياساتُهم تحكمُ الحفظَ والتدريب.'
    },
    openai: {
      id: 'openai',
      name: 'OpenAI',
      needsKey: true,
      store: 'faseeh_key_openai',
      keyUrl: 'https://platform.openai.com/api-keys',
      keyHint: 'مفتاحٌ مدفوعٌ من OpenAI',
      endpoint: 'https://api.openai.com/v1/chat/completions',
      models: ['gpt-4.1-mini', 'gpt-4o-mini'],
      shape: 'openai',
      privacy: 'يُرسَلُ النصُّ إلى OpenAI بمعرِّفِك؛ وسياسةُ بياناتِها تحكمُ الحفظَ والتدريب.'
    },
    /* ovh وkilo **مُعطَّلان**: أُخرجا من ORDER فلا يُختاران ولا يُعرَضان؛ بقي تعريفُهما لقراءةِ اختيارٍ قديمٍ محفوظٍ فقط. */
    ovh: {
      id: 'ovh',
      name: 'OVHcloud AI Endpoints (مجّانيٌّ بلا مفتاح)',
      keyless: true,
      endpoint: 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions',
      models: ['gpt-oss-120b', 'Qwen3.5-9B'],
      shape: 'openai',
      limitNote: 'طلبانِ في الدقيقةِ لكلِّ عنوانِ شبكة',
      privacy: 'تُعلِنُ OVHcloud أنَّ البياناتَ لا تُخزَّنُ ولا تُشارَكُ أثناءَ الاستعمالِ ولا بعدَه، والخِدمةُ في أوروبا.'
    },
    kilo: {
      id: 'kilo',
      name: 'Kilo Gateway (مجّانيٌّ بلا مفتاح)',
      keyless: true,
      endpoint: 'https://api.kilo.ai/api/gateway/chat/completions',
      models: ['kilo-auto/free'],
      shape: 'openai',
      limitNote: '٢٠٠ طلبٍ في الساعةِ لكلِّ عنوانِ شبكة',
      privacy: 'تنصُّ وثائقُه على أنَّه قد يستعملُ ما يُرسَلُ في التدريب؛ فلا تُرسِلْ إليه نصًّا خاصًّا إلّا أن تختارَه بنفسِك.'
    }
  };

  /* 6.5.1: سقفُ انتظارٍ لكلِّ مزوّدٍ — بلا سقفٍ كان الطلبُ يبقى معلّقًا فتدورُ «جارٍ التحليل…» دقيقةً وأكثر */
  var PROVIDER_TIMEOUT_MS = 12000; /* سقفُ المزوّدِ الواحد */
  var CHAIN_DEADLINE_MS = 30000; /* سقفُ السلسلةِ كلِّها — لا يدورُ المؤشِّرُ أكثرَ من هذا */
  function P(id) {
    return REG[id] || null;
  }
  function storeGet(k) {
    try {
      return String(localStorage.getItem(k) || '');
    } catch (e) {
      return '';
    }
  }
  function storeSet(k, v) {
    try {
      if (v) localStorage.setItem(k, v); else localStorage.removeItem(k);
    } catch (e) {}
  }
  function keyOf(id) {
    var p = P(id);
    if (!p) return '';
    if (!p.needsKey) return '';
    if (id === 'gemini') {
      try {
        if (window.AndroidBridge && typeof window.AndroidBridge.getAiKey === 'function') {
          var k = window.AndroidBridge.getAiKey();
          if (k) return String(k);
        }
      } catch (e) {}
      var g = vault()['gemini'];
      if (g) return String(g);
      return storeGet(p.store); /* نسخةُ الويبِ: لا Keystoreَ فيها */
    }
    if (canEncrypt()) {
      var vv = vault()[id];
      return vv ? String(vv) : '';
    }
    return storeGet(p.store);
  }
  function setKey(id, v) {
    var p = P(id);
    if (!p || !p.needsKey) return false;
    var val = String(v || '').trim();
    if (val.length < 20) return false;
    if (id === 'gemini') {
      var ok = false;
      try {
        if (window.AndroidBridge && typeof window.AndroidBridge.setAiKey === 'function') {
          window.AndroidBridge.setAiKey(val);
          ok = true;
        }
      } catch (e) {}
      if (ok) {
        storeSet(p.store, ''); /* لا نسخةَ نصيّةً إلى جانبِ المشفَّرة */
        return true;
      }
      storeSet(p.store, val);
      return true;
    }
    if (canEncrypt()) {
      vault()[id] = val;
      if (vaultSave()) {
        storeSet(p.store, '');
        return true;
      }
      return false;
    }
    storeSet(p.store, val);
    return true;
  }
  function clearKey(id) {
    var p = P(id);
    if (!p || !p.needsKey) return;
    if (id === 'gemini') {
      try {
        if (window.AndroidBridge && typeof window.AndroidBridge.clearAiKey === 'function') window.AndroidBridge.clearAiKey();
      } catch (e) {}
      try { delete vault()['gemini']; vaultSave(); } catch (e) {}
      storeSet(p.store, '');
      return;
    }
    if (canEncrypt()) {
      try { delete vault()[id]; } catch (e) {}
      vaultSave();
      storeSet(p.store, '');
      return;
    }
    storeSet(p.store, '');
  }

  /* ===================================================================
     ٢٨١s: خزنةُ مفاتيحَ واحدةٌ مشفَّرةٌ بمفتاحِ الجهازِ (AndroidKeyStore · AES-GCM).
     كلُّ مفاتيحِ المزوّدينَ تُخزَّنُ في نصٍّ مشفَّرٍ واحدٍ (faseeh_keys_vault)،
     ولا يُكتَبُ أيُّ مفتاحٍ نصًّا في localStorage. ونسخةُ الويبِ (بلا جسرٍ أصليٍّ)
     لا Keystoreَ فيها، فتُخزَّنُ فيها نصًّا كما هيَ — والإشعارُ يقولُ ذلك صريحًا.
     =================================================================== */
  var VAULT_STORE = 'faseeh_keys_vault';
  function canEncrypt() {
    try {
      return !!(window.AndroidBridge && typeof window.AndroidBridge.keystoreEncrypt === 'function' && typeof window.AndroidBridge.keystoreDecrypt === 'function');
    } catch (e) { return false; }
  }
  var _vault = null;
  function vaultSave() {
    if (!canEncrypt()) return false;
    try {
      var c = window.AndroidBridge.keystoreEncrypt(JSON.stringify(_vault || {}));
      if (!c) return false;
      localStorage.setItem(VAULT_STORE, String(c));
      return true;
    } catch (e) { return false; }
  }
  function vault() {
    if (_vault) return _vault;
    _vault = {};
    if (!canEncrypt()) return _vault;
    try {
      var c = localStorage.getItem(VAULT_STORE);
      if (c) {
        var p = window.AndroidBridge.keystoreDecrypt(c);
        if (p) {
          var o = JSON.parse(p);
          if (o && typeof o === 'object') _vault = o;
        }
      }
    } catch (e) {}
    /* ترحيلُ ما كانَ مكتوبًا نصًّا إلى الخزنةِ ثمَّ محوُ النصِّ */
    var moved = false;
    for (var id in REG) {
      var pp = REG[id];
      if (!pp || !pp.needsKey || !pp.store) continue; /* ٢٨١t: جيمناي كذلك — لا يبقى مفتاحٌ نصًّا */
      var v = '';
      try { v = String(localStorage.getItem(pp.store) || ''); } catch (e) {}
      if (v) {
        _vault[id] = v;
        try { localStorage.removeItem(pp.store); } catch (e) {}
        moved = true;
      }
    }
    if (moved) vaultSave();
    return _vault;
  }
  function storageMode() {
    return canEncrypt() ? 'keystore' : 'web';
  }

  function selected() {
    var s = storeGet(SEL_STORE);
    if (P(s)) return s;
    /* ١٢١: من اختارَ مزوّدًا من شاشةِ «منصّةِ الذكاءِ الاصطناعيِّ» كانَ اختيارُه يُهمَلُ فيُرسَلُ إلى
       جيميناي ما دامَ مفتاحُه موجودًا. صارَ اختيارُ تلك الشاشةِ مُعتَبَرًا حين لا اختيارَ صريحًا هنا. */
    try {
      var PC = window.FaseehPersonaCloud;
      var c = PC && typeof PC.getCloudConfig === 'function' ? PC.getCloudConfig() : null;
      var pid = c && c.provider ? String(c.provider) : '';
      if (pid && P(pid)) return pid;
    } catch (e) {}
    return 'auto';
  }
  function setSelected(id) {
    if (!P(id)) return false;
    storeSet(SEL_STORE, id);
    return true;
  }
  function status(id) {
    var p = P(id);
    if (!p) return 'unknown';
    if (id === 'auto') return keyOf('gemini') ? 'ready' : 'keyless';
    if (p.needsKey) return keyOf(id) ? 'ready' : 'needskey';
    return 'keyless';
  }

  /* ---------- نداءُ مزوّدٍ واحدٍ ---------- */
  function openaiBody(sys, text, model) {
    return JSON.stringify({
      model: model,
      messages: [{ role: 'system', content: sys || '' }, { role: 'user', content: text }],
      max_tokens: 2500,
      temperature: 0.2
    });
  }
  function geminiBody(sys, text) {
    return JSON.stringify({
      systemInstruction: { parts: [{ text: sys || '' }] },
      contents: [{ role: 'user', parts: [{ text: text }] }],
      generationConfig: { temperature: 0.15, maxOutputTokens: 900 }
    });
  }
  function headersFor(p) {
    if (p.shape === 'gemini') return { 'Content-Type': 'application/json', 'x-goog-api-key': keyOf(p.id) };
    var h = { 'Content-Type': 'application/json' };
    var k = keyOf(p.id);
    if (k) h['Authorization'] = 'Bearer ' + k;
    return h;
  }
  function urlFor(p, model) {
    return p.shape === 'gemini' ? p.endpoint + model + ':generateContent' : p.endpoint;
  }
  function parseText(p, raw) {
    try {
      var j = JSON.parse(raw || '{}');
      if (p.shape === 'gemini') {
        var c = j.candidates && j.candidates[0];
        var parts = (c && c.content && c.content.parts) || [];
        return parts.map(function (x) { return x.text || ''; }).join('').trim();
      }
      var ch = j.choices && j.choices[0];
      var m = ch && ch.message;
      var out = m && typeof m.content === 'string' ? m.content : '';
      return String(out || '').trim();
    } catch (e) {
      return '';
    }
  }
  function waitFromBody(body, fallback) {
    var t = String(body || '');
    var m = t.match(/retry[_\s-]*after["\s:]*(\d+)/i);
    if (m) return parseInt(m[1], 10) || fallback;
    m = t.match(/(\d+)\s*(?:requests?|req)\s*(?:per|a|\/)\s*(minute|hour)/i);
    if (m) {
      var n = parseInt(m[1], 10) || 1;
      var unit = /hour/i.test(m[2]) ? 3600 : 60;
      return Math.max(1, Math.ceil(unit / n));
    }
    m = t.match(/(\d+)\s*second/i);
    if (m) return parseInt(m[1], 10) || fallback;
    return fallback;
  }
  var cooldown = {};
  function callOne(p, sys, text, onDone, budgetMs) {
    var models = p.models || [];
    var i = 0;
    var retried503 = {}; /* ٩٨: محاولةٌ ثانيةٌ واحدةٌ عند ازدحامِ جوجل (503) على النموذجِ نفسِه */
    function next() {
      if (i >= models.length) {
        onDone({ ok: false, kind: 'model', status: 404, id: p.id });
        return;
      }
      var model = models[i++];
      var body = p.shape === 'gemini' ? geminiBody(sys, text) : openaiBody(sys, text, model);
      var run = (window.FaseehNet && window.FaseehNet.request)
        ? window.FaseehNet.request('POST', urlFor(p, model), headersFor(p), body)
        : Promise.resolve({ ok: false, status: 0, text: '' });
      var timed = new Promise(function (res) {
        var t = setTimeout(function () { res({ __timeout: true, ok: false, status: 0, text: '' }); }, Math.max(4000, Math.min(PROVIDER_TIMEOUT_MS, budgetMs || PROVIDER_TIMEOUT_MS)));
        run.then(function (r) { clearTimeout(t); res(r); }, function () { clearTimeout(t); res({ ok: false, status: 0, text: '' }); });
      });
      timed.then(function (r) {
        if (r && r.__timeout) { onDone({ ok: false, kind: 'timeout', status: 0, id: p.id }); return; }
        var status = r.status || 0;
        if (r.ok) {
          var out = parseText(p, r.text);
          if (out) {
            onDone({ ok: true, text: out, id: p.id, model: model, status: status });
            return;
          }
          next();
          return;
        }
        if (status === 404) { next(); return; }
        if (status === 401 || status === 403) {
          onDone({ ok: false, kind: 'badkey', status: status, id: p.id });
          return;
        }
        if (status === 402 || status === 429) {
          var w = waitFromBody(r.text, 45);
          cooldown[p.id] = Date.now() + w * 1000;
          onDone({ ok: false, kind: 'limit', status: status, id: p.id, wait: w });
          return;
        }
        if (status === 400) {
          var t = String(r.text || '');
          if (/API_KEY_INVALID|invalid api key|incorrect api key|no auth/i.test(t)) {
            onDone({ ok: false, kind: 'badkey', status: status, id: p.id });
            return;
          }
          next();
          return;
        }
        if (status === 503 || status === 502 || status === 504) {
          /* ٩٨: محاولتانِ إضافيّتانِ بفاصلٍ تصاعديٍّ قصير — الزحمةُ عندَ جوجلِ تعدّي في ثوانٍ */
          var _n = retried503[model] || 0;
          if (_n < 2) {
            retried503[model] = _n + 1;
            i--;
            setTimeout(next, _n === 0 ? 1200 : 2500);
            return;
          }
          onDone({ ok: false, kind: 'busy', status: status, id: p.id });
          return;
        }
        onDone({ ok: false, kind: status === 0 ? 'network' : 'http', status: status, id: p.id, body: String(r.text || '').slice(0, 400) });
      });
    }
    next();
  }

  /* ---------- السلسلة: ما يُنادَى بالترتيب ---------- */
  /* 6.5.3: مزوّدٌ واحدٌ لكلِّ إرسالٍ — لا سلسلةَ احتياطٍ صامتة.
     من اختارَ مزوّدًا باسمِه لا يُرسَلُ نصُّه إلى غيرِه أبدًا، ومن تركَ «تلقائي» يُختارُ له مزوّدٌ واحدٌ
     يُسمّى له قبلَ الإرسال؛ وأيُّ إعادةٍ أو بديلٍ يحتاجُ ضغطةً جديدةً من المستخدم. */
  function chainFor(id) {
    if (id && id !== 'auto') {
      var p0 = P(id);
      if (!p0) return [];
      if (p0.needsKey && !keyOf(id)) return [];
      if (cooldown[id] && Date.now() < cooldown[id]) return [];
      return [id];
    }
    if (keyOf('gemini')) return ['gemini'];
    return [];
  }
  /* المزوّدُ الذي سيُرسَلُ إليه فعلًا الآن — يُسمّى للمستخدمِ قبلَ الإرسال */
  function pick(sel) {
    var c = chainFor(sel || selected());
    return c.length ? c[0] : '';
  }

  /* ---------- الواجهةُ العامة: طلبٌ واحدٌ بالترتيب ---------- */
  function request(sys, text) {
    /* ١١٤: حارسٌ أخيرٌ عندَ مصدرِ الطلبِ نفسِه: لا طلبَ إلى أيِّ مزوّدٍ بلا موافقةٍ،
       مهما كانَ المسارُ الذي أدّى إليهـــ */
    try {
      var _A = window.FaseehFasihAI;
      if (_A && typeof _A.hasConsent === 'function' && !_A.hasConsent()) {
        return Promise.resolve({ ok: false, kind: 'consent', status: 0 });
      }
    } catch (e) {}
    var sel = selected();
    var sp = P(sel);
    if (sel !== 'auto' && sp && sp.needsKey && !keyOf(sel)) {
      return Promise.resolve({ ok: false, kind: 'nokey', id: sel, status: 0 });
    }
    var chain = chainFor(sel);
    if (!chain.length) return Promise.resolve({ ok: false, kind: 'nokey', status: 0, id: sel });
    /* إرسالٌ واحدٌ إلى مزوّدٍ واحد؛ لا إعادةَ تلقائيّةً ولا انتقالَ إلى غيرِه */
    var p = P(chain[0]);
    return new Promise(function (res) {
      callOne(p, sys, text, res, CHAIN_DEADLINE_MS);
    });
  }

  /* ============================================================
     شاشةُ الاختيار — تُفتَحُ من الإعداداتِ ومن المختبرِ نفسِه
     ============================================================ */
  function el(tag, cls) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    return e;
  }
  function chip(txt, color) {
    var s = el('span');
    s.textContent = txt;
    s.style.cssText = 'font-size:12px;font-weight:900;padding:2px 8px;border-radius:99px;background:' + color + ';color:#fff;white-space:nowrap;';
    return s;
  }
  function statusChip(id) {
    var st = status(id);
    if (id === 'auto') return chip(st === 'ready' ? 'يستعمل مفتاحك' : 'مجّانيٌّ بلا مفتاح', st === 'ready' ? '#1B5E36' : '#8A6D1F');
    if (st === 'ready') return chip('مفتاحٌ محفوظ', '#1B5E36');
    if (st === 'keyless') return chip('يعمل بلا مفتاح', '#8A6D1F');
    return chip('يحتاج مفتاحًا', '#9C3B2E');
  }
  function openExternal(url) {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.openExternal === 'function') {
        window.AndroidBridge.openExternal(url);
        return;
      }
    } catch (e) {}
    try { window.open(url, '_blank'); } catch (e) {}
  }
  function openSheet(onDone) {
    var old = document.querySelector('.v5-overlay[data-ai-prov]');
    if (old) old.remove();
    var ov = el('div', 'v5-overlay');
    ov.setAttribute('data-ai-prov', '1');
    ov.style.zIndex = '99999';
    var card = el('div', 'v5-sheet');
    card.style.cssText = 'text-align:right;max-height:86vh;overflow:auto;';
    ov.appendChild(card);
    document.body.appendChild(ov);

    function close() {
      ov.remove();
      if (onDone) onDone(selected());
    }
    function paint() {
      card.innerHTML = '';
      var h = el('h2');
      h.style.cssText = 'margin:0 0 6px;font-size:17px;';
      h.textContent = '🤖 مزوّدُ الذكاءِ الاصطناعيِّ';
      card.appendChild(h);
      var p0 = el('p');
      p0.style.cssText = 'margin:0 0 10px;font-size:12px;line-height:1.9;color:var(--muted,#5A6A60);';
      p0.textContent = 'يُرسَلُ نصُّك إلى المزوّدِ الذي تختارُه وحدَه، عندَ ضغطِك على «فصِّح» أو أزرارِ المختبرِ وبعدَ موافقتِك. ولا يُرسَلُ شيءٌ بغيرِ ذلك.';
      card.appendChild(p0);

      ORDER.forEach(function (id) {
        var p = P(id);
        var row = el('div');
        var active = selected() === id;
        row.style.cssText = 'border:1.5px solid ' + (active ? '#1B5E36' : 'var(--line,#D8DCDF)') + ';border-radius:14px;padding:10px;margin-bottom:8px;background:' + (active ? '#F2F8F4' : 'transparent') + ';';
        var top = el('div');
        top.style.cssText = 'display:flex;align-items:center;gap:8px;justify-content:space-between;';
        var nm = el('b');
        nm.style.cssText = 'font-size:12.5px;line-height:1.7;';
        nm.textContent = (active ? '✅ ' : '') + p.name;
        top.appendChild(nm);
        top.appendChild(statusChip(id));
        row.appendChild(top);

        if (p.note) {
          var nt = el('div');
          nt.style.cssText = 'font-size:12px;color:var(--muted,#5A6A60);margin-top:4px;line-height:1.8;';
          nt.textContent = p.note;
          row.appendChild(nt);
        }
        if (p.limitNote) {
          var ln = el('div');
          ln.style.cssText = 'font-size:12px;color:#8A6D1F;margin-top:4px;';
          ln.textContent = 'الحدُّ: ' + p.limitNote;
          row.appendChild(ln);
        }
        if (p.privacy) {
          var pv = el('div');
          pv.style.cssText = 'font-size:12px;color:var(--muted,#5A6A60);margin-top:4px;line-height:1.7;';
          pv.textContent = 'البيانات: ' + p.privacy;
          row.appendChild(pv);
        }

        if (p.needsKey) {
          var ki = el('input');
          ki.type = 'password';
          ki.dir = 'ltr';
          ki.autocomplete = 'off';
          ki.spellcheck = false;
          ki.placeholder = p.keyHint || 'الصق المفتاح هنا';
          ki.value = keyOf(id);
          ki.style.cssText = 'width:100%;box-sizing:border-box;padding:9px;border-radius:10px;border:1px solid #D8DCDF;font-size:12px;margin-top:8px;';
          row.appendChild(ki);
          var btnRow = el('div');
          btnRow.style.cssText = 'display:flex;gap:6px;margin-top:6px;';
          var save = el('button');
          save.textContent = 'احفظ المفتاح';
          save.style.cssText = 'flex:1;padding:9px;border-radius:10px;border:0;background:#1B5E36;color:#fff;font-weight:900;font-size:12px;';
          save.addEventListener('click', function () {
            if (setKey(id, ki.value)) {
              setSelected(id);
              if (window.toast) window.toast('حُفِظَ المفتاحُ في جهازِكَ وحدَه — ولا يُرسَلُ إلى مزوّدٍ آخَر · اختيرَ ' + p.name);
              paint();
            } else if (window.toast) window.toast('المفتاحُ قصيرٌ — انسخْه كاملًا');
          });
          btnRow.appendChild(save);
          if (keyOf(id)) {
            var del = el('button');
            del.textContent = 'امسح';
            del.style.cssText = 'padding:9px 12px;border-radius:10px;border:1px solid #C0392B;background:#fff;color:#C0392B;font-weight:900;font-size:12px;';
            del.addEventListener('click', function () {
              clearKey(id);
              if (window.toast) window.toast('مُحِيَ المفتاح');
              paint();
            });
            btnRow.appendChild(del);
          }
          if (p.keyUrl) {
            var g = el('button');
            g.textContent = '🔗 أنشئ مفتاحًا';
            g.style.cssText = 'padding:9px 10px;border-radius:10px;border:1px solid var(--line,#D8DCDF);background:#fff;color:#1F2124;font-weight:900;font-size:12px;';
            g.addEventListener('click', function () { openExternal(p.keyUrl); });
            btnRow.appendChild(g);
          }
          row.appendChild(btnRow);
        }

        var use = el('button');
        use.textContent = active ? 'مختارٌ الآن' : 'استخدم هذا المزوّد';
        use.disabled = active;
        use.style.cssText = 'width:100%;margin-top:8px;padding:9px;border-radius:10px;border:0;background:' + (active ? '#C9D6CE' : '#C9A227') + ';color:#1F2124;font-weight:900;font-size:12px;';
        use.addEventListener('click', function () {
          if (id !== 'auto' && P(id).needsKey && !keyOf(id)) {
            if (window.toast) window.toast('أدخِلْ مفتاحَ ' + P(id).name + ' أولًا');
            return;
          }
          setSelected(id);
          if (window.toast) window.toast('صُيِّرَ المزوّدُ: ' + P(id).name);
          paint();
        });
        row.appendChild(use);
        card.appendChild(row);
      });

      var guide = el('a');
      guide.href = 'https://fasee7.github.io/fasee7/gemini-guide/';
      guide.textContent = '🎬 دليلُ عملِ مفتاحِ جيمينايَ المجّانيِّ — موقع فصيح';
      guide.style.cssText = 'display:block;text-align:center;padding:10px;border-radius:12px;border:1px solid var(--line,#D8DCDF);color:var(--ink,#1F2124);text-decoration:none;font-weight:800;margin:4px 0 8px;font-size:12px;';
      guide.addEventListener('click', function (e) {
        e.preventDefault();
        openExternal(guide.href);
      });
      card.appendChild(guide);

      var done = el('button');
      done.textContent = 'تم';
      done.style.cssText = 'width:100%;padding:11px;border-radius:12px;border:0;background:#1B5E36;color:#fff;font-weight:900;';
      done.addEventListener('click', close);
      card.appendChild(done);
    }
    paint();
    ov.addEventListener('click', function (e) {
      if (e.target === ov) close();
    });
  }

  /* ---------- مدخلٌ في شاشةِ «عن التطبيق» (الإعدادات) ---------- */
  function UImod() {
    return window.FaseehV5 || window.FaseehUI || null;
  }
  function injectSettingsEntry() {
    try {
      var UI = UImod();
      if (!UI || typeof UI.openAbout !== 'function' || UI.openAbout.__provWrapped) return;
      var orig = UI.openAbout;
      var wrapped = function () {
        var r = orig.apply(this, arguments);
        setTimeout(function () {
          try {
            var sheet = document.querySelector('.v5-sheet.about-sheet');
            if (!sheet || sheet.querySelector('[data-ai-prov-entry]')) return;
            var card = sheet.querySelector('#aiKeyCard');
            var row = el('div');
            row.setAttribute('data-ai-prov-entry', '1');
            row.style.cssText = 'margin-top:10px;';
            var b = el('button');
            b.textContent = '🤖 مزوّدُ الذكاءِ الاصطناعيِّ — اخترْ من يعمل';
            b.style.cssText = 'width:100%;padding:11px;border-radius:12px;border:0;background:#C9A227;color:#1F2124;font-weight:900;';
            b.addEventListener('click', function () { openSheet(function () {}); });
            row.appendChild(b);
            if (card && card.parentNode) card.parentNode.insertBefore(row, card.nextSibling);
            else sheet.appendChild(row);
          } catch (e) {}
        }, 30);
        return r;
      };
      wrapped.__provWrapped = true;
      UI.openAbout = wrapped;
    } catch (e) {}
  }

  window.FaseehAIProviders = {
    pick: pick,
    order: ORDER.slice(),
    list: function () { return ORDER.map(function (id) { return REG[id]; }); },
    get: P,
    status: status,
    selected: selected,
    setSelected: setSelected,
    keyOf: keyOf,
    storageMode: storageMode,
    setKey: setKey,
    clearKey: clearKey,
    request: request,
    openSheet: openSheet,
    resetCooldowns: function () { cooldown = {}; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectSettingsEntry);
  else injectSettingsEntry();
  setTimeout(injectSettingsEntry, 1200);
  setTimeout(injectSettingsEntry, 3000);
})();

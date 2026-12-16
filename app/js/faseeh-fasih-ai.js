/* ============================================================
   فصيح — التفصيح المباشر بالذكاء الاصطناعي داخل اللوحة
   (Faseeh Inline AI — keyless, free, consent-first)
   ------------------------------------------------------------
   • يرسل النص المكتوب في خانة اللوحة إلى خدمة مجانية بلا مفتاح
     (Pollinations — text.pollinations.ai) ويعيد النص المفصح،
     ثم يستبدله في الخانة نفسها بلا خروج من التطبيق.
   • لا يُرسَل شيء قبل موافقة صريحة، ولا شيء بغير ضغط «فصح».
   • مؤشر انتظار + زر تراجع + خطة بديلة (نسخ + جيميناي) عند الفشل.
   • حقل كلمة المرور ممنوعٌ منعًا تامًّا.
   ============================================================ */
(function () {
  'use strict';

  var PREF_KEY = 'faseeh_ai_fasih_v1';
  var ENDPOINT = 'https://text.pollinations.ai/openai';
  var MODEL = 'openai-fast';
  var MAX_CHARS = 1200;          // حدّ الطلب: حماية للاستهلاك ولحدّ الخدمة
  var TIMEOUT_MS = 25000;
  var MIN_GAP_MS = 46000;        // الخدمة المجانية: طلب واحد كل ٤٥ ثانية للمستخدم نفسه

  var PROVIDER = {
    id: 'pollinations',
    name: 'Pollinations',
    host: 'text.pollinations.ai',
    docs: 'https://text.pollinations.ai/',
    free: true,
    keyless: true
  };

  var SYS_PROMPT = [
    'أنتَ محرِّرٌ لغويٌّ عربيٌّ خبيرٌ بالعربية الفصحى وباللهجات (المصرية والشامية والخليجية).',
    'مهمّتك: تحويلُ النصِّ الذي يكتبه المستخدمُ إلى عربيةٍ فصحى سليمةٍ طبيعيةٍ تحفظُ المعنى ونبرةَ الكلام.',
    'أعِدْ النصَّ الفصيحَ وحدَه، دونَ شرحٍ ولا مقدّمةٍ ولا علاماتِ اقتباسٍ ولا ترجمةٍ صوتية.',
    'إن كان النصُّ فصيحًا سليمًا فأعِدْه كما هو، وإن كان فيه خطأٌ نحويٌّ أو إملائيٌّ فصحّحه.',
    'الهمزاتُ أصلٌ لازمٌ في أوائلِ الكلماتِ: صحِّحِ الهمزاتِ المقطوعةِ والموصولةِ (انت→أنتَ، انا→أنا، ان→إنَّ أو أنْ، اذا→إذا، ايضا→أيضًا)، ',
    'وابدأْ الجملةَ الاستفهاميةَ بأداتِها لا بالضميرِ: (أين أنتَ؟) لا (انت أين)، (كيف حالُكَ؟) لا (انت كيف).',
    'لا تُغيّرْ أسماءَ الأعلامِ ولا الأرقامَ ولا الروابط.'
  ].join(' ');

  /* ---------- ١. التفضيلات والموافقة ---------- */
  function loadPrefs() {
    try {
      var raw = localStorage.getItem(PREF_KEY);
      var p = raw ? JSON.parse(raw) : null;
      return {
        consent: !!(p && p.consent === true),
        enabled: !(p && p.enabled === false),
        consentedAt: (p && p.consentedAt) || '',
        declinedAt: (p && p.declinedAt) || ''
      };
    } catch (e) {
      return { consent: false, enabled: true, consentedAt: '', declinedAt: '' };
    }
  }

  function savePrefs(p) {
    try { localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch (e) {}
  }

  function hasConsent() { return loadPrefs().consent === true; }
  function isEnabled() { var p = loadPrefs(); return p.consent === true && p.enabled !== false; }

  function grantConsent() {
    var p = loadPrefs();
    p.consent = true; p.enabled = true; p.consentedAt = new Date().toISOString();
    savePrefs(p);
  }

  function revokeConsent() {
    var p = loadPrefs();
    p.consent = false; p.enabled = false; p.declinedAt = new Date().toISOString();
    savePrefs(p);
  }

  function setEnabled(on) {
    var p = loadPrefs();
    p.enabled = !!on;
    savePrefs(p);
  }

  /* ---------- ٢. شاشة الموافقة الصريحة (أول مرة فقط) ---------- */
  function showConsentSheet(onDecision) {
    var old = document.querySelector('.v5-overlay[data-ai-consent]');
    if (old) old.remove();

    var ov = document.createElement('div');
    ov.className = 'v5-overlay';
    ov.setAttribute('data-ai-consent', '1');
    ov.style.zIndex = '99999';

    var card = document.createElement('div');
    card.className = 'v5-sheet';
    card.style.textAlign = 'right';
    card.innerHTML =
      '<h2 style="margin:0 0 6px;">🤖 التفصيح المباشر بالذكاء الاصطناعي</h2>' +
      '<p style="margin:0 0 10px;font-size:12.5px;line-height:1.9;">' +
        'عند ضغطك زرَّ «فصح» سيُرسَل <b>النصُّ المكتوبُ في خانة الكتابة وحدَها</b> إلى خدمةٍ خارجيةٍ مجانيةٍ ' +
        '(Pollinations — <span dir="ltr">text.pollinations.ai</span>) ليعيدَه فصيحًا، ثم يُستبدَل في الخانة نفسها.' +
      '</p>' +
      '<ul style="margin:0 0 10px;padding-inline-start:18px;font-size:12px;line-height:1.9;">' +
        '<li>لا يُرسَل شيءٌ قبل موافقتك، ولا شيءٌ بغير ضغطك «فصح».</li>' +
        '<li>لا يُرسَل نصُّ أيِّ حقلِ كلمةِ مرورٍ إطلاقًا.</li>' +
        '<li>الخدمة مجانية بلا مفتاح، ومحدودة (طلب واحد كل ٤٥ ثانية تقريبًا)، وقد تحفظ نسخةً مؤقتةً من الطلب لأغراض التشغيل.</li>' +
        '<li>يمكنك إيقافُ الميزة في أيِّ وقتٍ من ⚙ الإعدادات، فيعود زرُّ «فصح» إلى النسخ وفتح جيميناي.</li>' +
      '</ul>' +
      '<div style="display:flex;gap:8px;margin-top:6px;">' +
        '<button data-ai-yes style="flex:1;padding:11px;border-radius:12px;border:0;background:#1B5E36;color:#fff;font-weight:900;">أوافق وأفعّل</button>' +
        '<button data-ai-no style="flex:1;padding:11px;border-radius:12px;border:1px solid #D8DCDF;background:#fff;color:#1F2124;font-weight:900;">لا، أبقِ النسخ وجيميناي</button>' +
      '</div>';

    ov.appendChild(card);
    document.body.appendChild(ov);

    function close(ok) {
      ov.remove();
      if (ok) grantConsent();
      if (onDecision) onDecision(!!ok);
    }
    ov.querySelector('[data-ai-yes]').addEventListener('click', function () { close(true); });
    ov.querySelector('[data-ai-no]').addEventListener('click', function () { revokeConsent(); close(false); });
    ov.addEventListener('click', function (e) { if (e.target === ov) { revokeConsent(); close(false); } });
  }

  /* ---------- ٣. نداء المزوّد ---------- */
  function isBusyStatus(code) { return code === 402 || code === 429 || code === 503; }

  function sanitizeOut(s) {
    var t = String(s == null ? '' : s).trim();
    t = t.replace(/^```[a-zA-Z]*\s*/, '').replace(/```$/, '').trim();
    t = t.replace(/^["'«»“”]+/, '').replace(/["'«»“”]+$/, '').trim();
    t = t.replace(/^(النص|الإجابة|الجواب)\s*[:：]\s*/, '').trim();
    return t;
  }

  function extractText(body) {
    var j;
    try { j = JSON.parse(body); } catch (e) { return ''; }
    if (!j) return '';
    var c = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    if (typeof c !== 'string') return '';
    return sanitizeOut(c);
  }

  function postJSON(url, bodyObj) {
    return new Promise(function (resolve, reject) {
      var bodyStr = JSON.stringify(bodyObj);
      var done = false;
      function finish(fn, val) { if (done) return; done = true; fn(val); }

      // ١) داخل تطبيق أندرويد: الجسر الأصلي (لا قيود CORS، ويقرأ رمز الحالة)
      if (window.AndroidBridge && typeof window.AndroidBridge.cloudPost === 'function') {
        var reqId = 'ai_' + Date.now() + '_' + Math.floor(Math.random() * 1e6);
        var prev = window.__onNativeCloudPost;
        window.__onNativeCloudPost = function (rid, ok, status, resp) {
          if (rid === reqId) {
            if (prev) { try { prev(rid, ok, status, resp); } catch (e) {} }
            finish(resolve, { ok: ok, status: status, body: resp || '' });
          } else if (prev) { try { prev(rid, ok, status, resp); } catch (e) {} }
        };
        try { window.AndroidBridge.cloudPost(reqId, url, '{}', bodyStr); }
        catch (e) { finish(reject, e); }
        setTimeout(function () { finish(reject, new Error('timeout')); }, TIMEOUT_MS);
        return;
      }

      // ٢) في المتصفح: fetch مع مهلة
      var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (ctrl) { try { ctrl.abort(); } catch (e) {} }
        finish(reject, new Error('timeout'));
      }, TIMEOUT_MS);
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: bodyStr,
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        return r.text().then(function (t) {
          clearTimeout(timer);
          finish(resolve, { ok: r.ok, status: r.status, body: t });
        });
      }).catch(function (e) { clearTimeout(timer); finish(reject, e); });
    });
  }

  /** محاولةٌ واحدةٌ؛ يعيد {ok:true, text} أو {ok:false, reason, wait} */
  function attemptFasih(text) {
    var body = {
      model: MODEL,
      messages: [
        { role: 'system', content: SYS_PROMPT },
        { role: 'user', content: text }
      ],
      max_tokens: 700,
      temperature: 0.2
    };
    return postJSON(ENDPOINT, body).then(function (res) {
      if (res.ok) {
        var out = extractText(res.body);
        if (!out) return { ok: false, reason: 'empty' };
        if (out.length > text.length * 6 + 200) return { ok: false, reason: 'garbled' };
        return { ok: true, text: out };
      }
      if (isBusyStatus(res.status)) {
        return { ok: false, reason: 'busy', wait: 45 };
      }
      return { ok: false, reason: 'http', status: res.status };
    }).catch(function (e) {
      return { ok: false, reason: (e && e.message === 'timeout') ? 'timeout' : 'network' };
    });
  }

  /* مواصفةُ ٥٫٢٧ §٥ وتعديلُ المالكِ: عندَ الفشلِ تُعادُ المحاولةُ صامتًا مرّتينِ، ثم سطرٌ واحدٌ بلا ذكرِ شبكةٍ */
  function requestFasih(text) {
    var tries = 0;
    function go() {
      tries++;
      return attemptFasih(text).then(function (res) {
        var retryable = !res.ok && tries < 3 &&
          (res.reason === 'network' || res.reason === 'timeout' || res.reason === 'busy' || res.reason === 'garbled' || res.reason === 'http');
        if (retryable) return go();
        return res;
      });
    }
    return go();
  }




  /* ---------- ٥. التنفيذ داخل اللوحة: مؤشر + استبدال + تراجع ---------- */
  var undoState = null;
  var busy = false;
  var lastRunAt = 0;

  function panelInput() { return document.getElementById('kbInput'); }

  function isPasswordField(el) {
    if (!el) return false;
    if (String(el.type || '').toLowerCase() === 'password') return true;
    var ac = String(el.getAttribute && el.getAttribute('autocomplete') || '').toLowerCase();
    if (ac.indexOf('password') >= 0) return true;
    return false;
  }

  function setBusyUI(on) {
    var btn = document.querySelector('.kb-key.kfasih');
    if (btn) {
      btn.disabled = !!on;
      btn.textContent = on ? '⏳' : '✦ فصح';
    }
    var bar = document.getElementById('suggestBar');
    if (on && bar) {
      bar.innerHTML = '<span class="suggest-hint">⏳ يجري التفصيح بالذكاء الاصطناعي… (قد يستغرق ثوانيَ)</span>';
    }
  }

  function showResultUI(okText, prev) {
    var bar = document.getElementById('suggestBar');
    if (!bar) return;
    bar.innerHTML = '';
    var s = document.createElement('span');
    s.className = 'suggest-hint';
    s.textContent = '✅ فُصِّح بالذكاء الاصطناعي';
    bar.appendChild(s);
    if (prev != null) {
      var b = document.createElement('button');
      b.className = 'suggest-chip';
      b.textContent = '↩️ تراجع';
      b.addEventListener('click', function () {
        undo();
        if (typeof window.updateSuggestions === 'function') window.updateSuggestions();
      });
      bar.appendChild(b);
    }
  }

  function applyReplacement(text, prevValue, prevStart, prevEnd) {
    var input = panelInput();
    if (!input) return;
    undoState = { value: prevValue, start: prevStart, end: prevEnd };
    input.value = text;
    try { input.setSelectionRange(text.length, text.length); } catch (e) {}
    try { input.focus(); } catch (e) {}
    showResultUI(text, prevValue);
  }

  function undo() {
    if (!undoState) return false;
    var input = panelInput();
    if (!input) return false;
    input.value = undoState.value;
    try { input.setSelectionRange(undoState.start, undoState.end); } catch (e) {}
    undoState = null;
    if (typeof window.toast === 'function') window.toast('↩️ رجع النصُّ كما كان');
    return true;
  }

  function transformInPanel() {
    var input = panelInput();
    if (!input) return;
    if (isPasswordField(input)) {
      if (typeof window.toast === 'function') window.toast('🔒 لا تفصيحَ في حقل كلمة مرور');
      return;
    }
    if (busy) return;

    var full = String(input.value || '');
    var selStart = input.selectionStart == null ? full.length : input.selectionStart;
    var selEnd = input.selectionEnd == null ? selStart : input.selectionEnd;
    var selected = (selEnd > selStart) ? full.slice(selStart, selEnd) : '';
    var target = (selected || full).trim();

    if (!target) {
      if (typeof window.toast === 'function') window.toast('اكتب عبارةً أولًا ثم اضغط «فصح»');
      return;
    }
    if (target.length > MAX_CHARS) {
      if (typeof window.toast === 'function') window.toast('النصُّ أطولُ من الحدّ (' + MAX_CHARS + ' حرفًا)');
      return;
    }

    var prefs = loadPrefs();
    if (!prefs.consent) {
      showConsentSheet(function (ok) { if (ok) run(); });
      return;
    }
    if (prefs.enabled === false) {
      if (typeof window.toast === 'function') window.toast('التفصيحُ المباشرُ موقوفٌ من الإعدادات');
      return;
    }
    run();

    function run() {
      var gap = Date.now() - lastRunAt;
      if (gap < MIN_GAP_MS) {
        var waitS = Math.ceil((MIN_GAP_MS - gap) / 1000);
        if (typeof window.toast === 'function') window.toast('انتظر ' + waitS + ' ثانية — الخدمة المجانية تسمح بطلبٍ كل ٤٥ ثانية');
        return;
      }
      busy = true;
      lastRunAt = Date.now();
      setBusyUI(true);

      requestFasih(target).then(function (res) {
        busy = false;
        setBusyUI(false);
        if (res.ok && res.text) {
          var prevValue = full;
          var prevStart = selStart, prevEnd = selEnd;
          var newText;
          if (selected) {
            newText = full.slice(0, selStart) + res.text + full.slice(selEnd);
            prevStart = selStart; prevEnd = selStart + res.text.length;
          } else {
            newText = res.text;
          }
          applyReplacement(newText, prevValue, prevStart, prevEnd);
          if (window.FaseehGames && FaseehGames.Audio) { try { FaseehGames.Audio.play('correct'); } catch (e) {} }
        } else {
          /* مواصفةُ ٥٫٢٧ §٥: النصُّ يبقى كما كان، وسطرٌ واحدٌ قصيرٌ بلا ذكرِ شبكةٍ ولا اتصالٍ ولا وضعِ بلا إنترنت */
          if (typeof window.toast === 'function') window.toast('تعذّر التحليل، أعد المحاولة');
        }
      });
    }
  }

  /* ---------- ٦. الواجهة العامة ---------- */
  window.FaseehFasihAI = {
    provider: PROVIDER,
    hasConsent: hasConsent,
    isEnabled: isEnabled,
    grantConsent: grantConsent,
    revokeConsent: revokeConsent,
    setEnabled: setEnabled,
    showConsentSheet: showConsentSheet,
    transformInPanel: transformInPanel,
    requestFasih: requestFasih,
    undo: undo,
    canUndo: function () { return !!undoState; },
    isPasswordField: isPasswordField,
    maxChars: MAX_CHARS
  };
})();

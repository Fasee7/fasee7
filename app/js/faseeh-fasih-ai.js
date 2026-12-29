/* ============================================================
   فصيح — التفصيح المباشر بالذكاء الاصطناعي داخل اللوحة
   (Faseeh Inline AI — keyless, free, consent-first)
   ------------------------------------------------------------
   • يرسل النص المكتوب في خانة اللوحة إلى خدمة Gemini بمفتاح المستخدم وحده
     (Gemini بمفتاحِ المستخدمِ من Google AI Studio) ويعيد النص المفصح،
     ثم يستبدله في الخانة نفسها بلا خروج من التطبيق.
   • لا يُرسَل شيء قبل موافقة صريحة، ولا شيء بغير ضغط «فصِّح».
   • مؤشر انتظار + زر تراجع + خطة بديلة (نسخ + جيميناي) عند الفشل.
   • حقل كلمة المرور ممنوعٌ منعًا تامًّا.
   ============================================================ */
(function () {
  'use strict';

  var PREF_KEY = 'faseeh_ai_fasih_gemini_v2';
  /* ٦٫٠٣٫٩: مسارُ الخدمةِ تغيّرَ — كان '/openai' (Classic) فيردُّ «Invalid model or alias»
     على النموذجِ الوحيدِ المتاحِ، فيفشلُ «فصِّح» دائمًا. المسارُ الصحيحُ الآن OpenAI-compatible. */
  /* ٦٫٠١: مزوّدٌ بديلٌ بمفتاحِ المستخدمِ — لا مفتاحَ مدفونٌ في الحزمة */
  var GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models/';
  var GEMINI_MODELS = ['gemini-3.5-flash-lite']; /* ١٠٠: نموذجٌ واحد — gemini-3.6-flash يُرَدُّ ٥٠٣/يتعلّق */
  var KEY_STORE = 'faseeh_gemini_key';
  /* 6.4: the key never comes back to the page. Inside the app the native layer
     attaches it to the request (aiPost); in the browser a session key is used. */
  function nativeAi() {
    try {
      return !!(window.AndroidBridge && typeof window.AndroidBridge.aiPost === 'function');
    } catch (e) {
      return false;
    }
  }
  function aiKey() {
    if (nativeAi()) return '';
    try {
      return String(localStorage.getItem(KEY_STORE) || '');
    } catch (e) {
      return '';
    }
  }
  function hasAiKey() {
    if (nativeAi()) {
      try {
        if (typeof window.AndroidBridge.hasAiKey === 'function' && window.AndroidBridge.hasAiKey()) return true;
      } catch (e) {}
      /* ٢٨١u: مفتاحٌ في الخزنةِ المشفَّرةِ (مُرحَّلٌ من نصٍّ قديم) مفتاحٌ شغّال */
      try {
        if (window.FaseehAIProviders && typeof window.FaseehAIProviders.keyOf === 'function' && window.FaseehAIProviders.keyOf('gemini')) return true;
      } catch (e) {}
      try { if (aiKey()) return true; } catch (e) {}
      return false;
    }
    return !!aiKey();
  }
  var MAX_CHARS = 1200; // حدّ الطلب: حماية للاستهلاك ولحدّ الخدمة
  /* ١٢٧: لا سباقَ مهلةٍ في الواجهةِ أصلًا — سقفُ السلسلةِ (٢٦ ثانيةً) هو السقفُ الوحيد،
     وهذا حارسُ شبكةِ أمانٍ أخيرٌ لا يُنتِجُ طلباتٍ يتيمة */
  var TIMEOUT_MS = 40000;
  var failStreak = 0, breakerUntil = 0; /* ١٫٢: قاطعٌ بعد فشلين */
  var MIN_GAP_MS = 46000; // للمزوّدِ المجّانيِّ بلا مفتاح: طلبٌ واحدٌ كلَّ ٤٥ ثانية
  /* ٩٨: بمفتاحِ المستخدمِ لا حدَّ خدمةٍ مجّانيةٍ — فاصلٌ ثانيتانِ فقط لمنعِ الضغطِ المكرّر */
  function minGapMs() {
    try {
      if (window.FaseehAIProviders && typeof window.FaseehAIProviders.keyOf === 'function' && window.FaseehAIProviders.keyOf('gemini')) return 1500;
    } catch (e) {}
    return MIN_GAP_MS;
  }

  var PROVIDER = {
    id: 'gemini',
    name: 'Google Gemini',
    host: 'generativelanguage.googleapis.com',
    docs: 'https://aistudio.google.com/apikey',
    free: true,
    keyless: true
  };
  var SYS_PROMPT = ['أنتَ محرِّرٌ لغويٌّ عربيٌّ خبيرٌ بالعربية الفصحى وباللهجات (المصرية والشامية والخليجية).',
    'مهمّتك: تحويلُ النصِّ إلى عربيةٍ فصحى سليمةٍ طبيعيةٍ تحفظُ المعنى ونبرةَ الكلام، وتصحيحُ الأخطاءِ النحويةِ والإملائية.',
    'قواعدُ الصدارةِ وترتيبِ الكلامِ مُلزِمة: (١) الاستفهامُ له الصدارةُ دائمًا — «أنت أين» ⟶ «أين أنتَ؟». (٢) الشرطُ (إن/إذا/لو) يتصدَّر — «هو لو جاء» ⟶ «لو جاءَ هو». (٣) النداءُ (يا) يتصدَّر — «محمد يا» ⟶ «يا محمدُ». ولا تُغيِّرْ ترتيبَ النفيِ في جملةٍ فصيحةٍ سليمة: «هو لم يذهب» صحيحةٌ كما هي.',
    /* ٢٤٤: نوعُ الجملةِ لا يتغيّر — ٢٣ خبرًا صاروا أسئلةً في قياسِ الـ٢٠٠ */
    'حدُّ النوعِ مُلزِمٌ ولا يُخالَف: نوعُ الجملةِ لا يتغيّرُ أبدًا. الخبرُ يبقى خبرًا ولا يصيرُ سؤالًا، ولا تُضافُ علامةُ استفهامٍ («؟») إلى جملةٍ ليست استفهامًا، ولا يُدخَلُ على الخبرِ أداةُ استفهامٍ (هل، أين، كيف، ماذا، لماذا، متى، مَن، أيّ) لم تكن فيه. والاستفهامُ يبقى استفهامًا بأداتِه ولا يُحوَّلُ خبرًا.',
    /* ٦٫٠٣٫٤٢: قاعدتانِ أخرجَتا جملةً مكسورةً وشهدَ لها التطبيقُ بالسلامة («انا ذاهب البيت الآن») */
    'قواعدُ التركيبِ المُكمِّلةُ مُلزِمةٌ أيضًا: (أ) اسمُ الفاعلِ من أفعالِ الحركةِ (ذاهب، رايح، ماشي، قاصد، متوجّه) لا يتعدّى إلى المكانِ إلّا بـ«إلى» — «أنا ذاهبٌ البيت» خطأ، والصوابُ «أنا ذاهبٌ إلى البيت». (ب) خبرُ «ليس» منصوبٌ، ولا يُقالُ «ليس عارف» بل «لستُ عارفًا»، وفي المضارعِ الأفصحُ «لا أعرفُ». (ج) لا تُغيِّرْ ترتيبَ الكلماتِ تغييرًا يُبدِّلُ المعنى: «الشغلُ كثيرٌ» تبقى كما هي، ولا تُقدَّمُ «أين» على فعلِها في غيرِ الاستفهام.',
    'أخرِجْ سطرًا واحدًا فقط بأحدِ هذه الصيغِ بلا شرحٍ ولا اقتباس: «FIXED: <النصُّ المصحَّح>» إن أصلحتَ، أو «OK: <النصُّ كما هو>» إن كان سليمًا تمامًا بعد فحصِ الترتيبِ والتركيب، أو «UNSURE: <النصُّ>» إن لم تتأكَّد. وإن أصلحتَ فأضِفْ بعدَه سطرًا ثانيًا: «WHY: <سببُ التصحيحِ في عشرةِ ألفاظٍ أو أقلَّ، بالعربية>».',
    'الهمزاتُ أصلٌ لازمٌ في أوائلِ الكلماتِ: صحِّحِ الهمزاتِ المقطوعةِ والموصولةِ (انت→أنتَ، انا→أنا، ان→إنَّ أو أنْ، اذا→إذا، ايضا→أيضًا)، ',
    'وابدأْ الجملةَ الاستفهاميةَ بأداتِها لا بالضميرِ: (أين أنتَ؟) لا (انت أين)، (كيف حالُكَ؟) لا (انت كيف).',
    'لا تُغيّرْ أسماءَ الأعلامِ ولا الأرقامَ ولا الروابط.',
    /* ٢٥٣: ألفاظٌ بقيتْ عامّيّةً في قياسِ الـ٢٠٠ — تُذكَرُ بالاسمِ كي لا تُترَك */
    'ألفاظٌ عامّيّةٌ مصريّةٌ بقيتْ في مخرجاتٍ سابقةٍ ولم تُحوَّل، فحوِّلْها متى وردَت: الشغل ⟶ العمل، حلوة ⟶ جميلة، تعبان ⟶ متعب، عندي ⟶ لديَّ، تزعل ⟶ تحزن، ستخلص ⟶ ستنتهي، حاجات ⟶ أشياء، مستعجلين ⟶ مستعجلون، صاحبي ⟶ صديقي، العساكر ⟶ الجنود، دول ⟶ هؤلاء، تعبانتين ⟶ متعبتان، شاطرون ⟶ ماهرون، متقفلان ⟶ مغلقان، شوية ⟶ قليلًا، بتاعك ⟶ الخاصّ بك، فين ⟶ أين، إيه ⟶ ماذا.',
    /* ٢٥٧: فحصٌ ذاتيٌّ أخيرٌ قبلَ الإخراج + قائمةُ الجذورِ بصيغِها + مراجعةُ المطابقة */
    'وقبلَ أن تُخرِجَ النصَّ اقرأْه مرّةً أخيرةً وأصلِحْ ما تراه: (أ) بقايا عامّيّةٍ بصيغِها المصروفة — الجذورُ هي: شغل، حلو، تعب، عند، زعل، خلص، حاج، استعجل، صاحب، عسكر، دول، شطر، قفل، شوي، بتاع، فين، إيه، مش، دلوقتي، كده، لسه، خالص، قوي، عشان، ملي، انبسط، زحم — وأيُّ صيغةٍ منها (ين، ون، ة، ات، وا، ان، تين، تان) عامّيّةٌ تُستبدَل، وتُصاغُ الصيغةُ على وزنِها الفصيحِ لا تُترجَمْ كلمةً كلمة. (ب) المطابقة: الصفةُ تتبعُ الموصوفَ في التعريفِ والعددِ والجنسِ والإعراب، والفعلُ يطابقُ الفاعلَ، والمثنى يُعرَبُ إعرابَ المثنى («أخَوان» لا «أخيَّان»)، وهمزةُ الوصلِ لا تسقُط («الازدحام» لا «ازحام»). (ج) لا تكتبْ ملاحظاتِك ولا تعليقاتِك داخلَ النصِّ المُخرَج.',
    'ولا تُصدِرْ حكمًا بالسلامةِ على جملةٍ فيها لفظٌ عامّيٌّ باقٍ: إمّا أن تُفصِحَه، أو تقولَ UNSURE.'].join(' ');

  /* ---------- ١. التفضيلات والموافقة ---------- */
  function loadPrefs() {
    try {
      var raw = localStorage.getItem(PREF_KEY);
      var p = raw ? JSON.parse(raw) : null;
      return {
        consent: !!(p && p.consent === true),
        consentVersion: (p && p.consentVersion) || 0,
        enabled: !(p && p.enabled === false),
        consentedAt: p && p.consentedAt || '',
        declinedAt: p && p.declinedAt || ''
      };
    } catch (e) {
      return {
        consent: false,
        enabled: true,
        consentedAt: '',
        declinedAt: ''
      };
    }
  }
  function savePrefs(p) {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify(p));
    } catch (e) {}
  }
  /* 6.5.3: نصُّ الموافقةِ تغيّرَ جوهريًّا (يُسمّي الإجراءَ السحابيَّ ومزوّدًا واحدًا)،
     فمن وافقَ على النصِّ القديمِ يُسألُ مرّةً أخرى — ولا يُخفَّفُ أيُّ حاجزٍ قائم. */
  var CONSENT_VERSION = 2;
  function hasConsent() {
    var p = loadPrefs();
    return p.consent === true && (p.consentVersion || 0) >= CONSENT_VERSION;
  }
  function isEnabled() {
    var p = loadPrefs();
    return p.consent === true && p.enabled !== false;
  }
  function grantConsent() {
    var p = loadPrefs();
    p.consent = true;
    p.consentVersion = CONSENT_VERSION;
    p.enabled = true;
    p.consentedAt = new Date().toISOString();
    savePrefs(p);
  }
  function revokeConsent() {
    var p = loadPrefs();
    p.consent = false;
    p.enabled = false;
    p.declinedAt = new Date().toISOString();
    savePrefs(p);
  }
  function setEnabled(on) {
    var p = loadPrefs();
    p.enabled = !!on;
    savePrefs(p);
  }

  /* ---------- ١.٥ مفتاحُ المستخدمِ (Gemini من Google AI Studio) ----------
     ٦٫٠٣٫١٢ (قرارُ المالك): كلُّ مستخدمٍ بمفتاحِه. لا مفتاحَ مشتركًا ولا مزوّدَ عامًّا.
     المفتاحُ يُخزَّنُ على الجهازِ وحدَه (SharedPreferences مشفَّرةً بمفتاحِ Keystore) ولا يخرجُ من جهازِه إلى أيِّ خادمٍ لنا. */
  var KEY_URL = 'https://aistudio.google.com/apikey';
  function saveKey(k) {
    k = String(k || '').trim();
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.setAiKey === 'function') {
        window.AndroidBridge.setAiKey(k);
        /* ٢٨١t: بعدَ الحفظِ على الجسرِ يُمسَحُ أيُّ نصٍّ قديمٍ في localStorage */
        try { localStorage.removeItem(KEY_STORE); } catch (e) {}
        return true;
      }
    } catch (e) {}
    try {
      localStorage.setItem(KEY_STORE, k);
      return true;
    } catch (e) {
      return false;
    }
  }
  function clearKey() {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.clearAiKey === 'function') {
        window.AndroidBridge.clearAiKey();
        return true;
      }
    } catch (e) {}
    try {
      localStorage.removeItem(KEY_STORE);
      return true;
    } catch (e) {
      return false;
    }
  }
  function showKeySheet(onDone) {
    var old = document.querySelector('.v5-overlay[data-ai-key]');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.className = 'v5-overlay';
    ov.setAttribute('data-ai-key', '1');
    ov.style.zIndex = '99999';
    var card = document.createElement('div');
    card.className = 'v5-sheet';
    card.style.textAlign = 'right';
    var has = hasAiKey();
    card.innerHTML = '<h2 style="margin:0 0 6px;">🔑 مفتاح الذكاء</h2>' + '<p style="margin:0 0 10px;font-size:12.5px;line-height:1.9;">' + 'يعملُ زرُّ «فصِّح» بمفتاحِك أنت من <b>Google AI Studio</b>، والحصّةُ من حسابِك في Google لا منّا.' + '</p>' + '<ol style="margin:0 0 10px;padding-inline-start:18px;font-size:12.5px;line-height:1.95;">' + '<li>افتحْ صفحةَ المفاتيحِ من الرابطِ أدناه، وسجّلِ الدخولَ بحسابِك في Google.</li>' + '<li>اضغطْ زرَّ «Create API key» (إنشاء مفتاح) في الصفحة، ثمَّ انسخِ المفتاحَ والصقْه في الخانةِ هنا.</li>' + '</ol>' + '<a href="' + KEY_URL + '" target="_blank" rel="noopener" style="display:block;text-align:center;padding:11px;border-radius:12px;background:#E8B94A;color:#1F2124;font-weight:900;text-decoration:none;margin-bottom:10px;">افتحْ صفحةَ مفاتيحِ Google AI Studio</a>' + '<input id="aiKeyInput" type="password" dir="ltr" autocomplete="off" spellcheck="false" placeholder="الصق المفتاح هنا" ' + 'style="width:100%;padding:11px;border-radius:12px;border:1.5px solid var(--line,#D8DCDF);font-size:14px;margin-bottom:8px;">' + '<p style="margin:0 0 10px;font-size:12px;line-height:1.8;color:var(--muted,#5A6A60);">' + 'يُحفظُ المفتاحُ على جهازِك وحدَه، ولا يخرجُ من جهازِك إلى أيِّ خادمٍ لنا. وإن أعدتَ تثبيتَ التطبيقِ أو غيّرتَ هاتفَك فستحتاجُ إدخالَه مرّةً أخرى.' + '</p>' + '<div style="display:flex;gap:8px;">' + '<button data-ai-keysave style="flex:1;padding:11px;border-radius:12px;border:0;background:#1B5E36;color:#fff;font-weight:900;">احفظِ المفتاح</button>' + (has ? '<button data-ai-keydel style="padding:11px 14px;border-radius:12px;border:1px solid #C0392B;background:#fff;color:#C0392B;font-weight:900;">احذفْه</button>' : '') + '<button data-ai-keyclose style="padding:11px 14px;border-radius:12px;border:1px solid var(--line,#D8DCDF);background:var(--paper2,#fff);color:var(--ink,#1F2124);font-weight:900;">إغلاق</button>' + '</div>';
    ov.appendChild(card);
    document.body.appendChild(ov);
    function close(ok) {
      ov.remove();
      if (onDone) onDone(!!ok);
    }
    card.querySelector('[data-ai-keysave]').addEventListener('click', function () {
      var v = card.querySelector('#aiKeyInput').value || '';
      if (String(v).trim().length < 20) {
        if (typeof window.toast === 'function') window.toast('المفتاحُ قصيرٌ — انسخْه كاملًا من الصفحة');
        return;
      }
      if (saveKey(v)) {
        if (typeof window.toast === 'function') window.toast('حُفِظَ المفتاحُ في جهازِكَ وحدَه — ولا يُرسَلُ إلى أيِّ مزوّدٍ آخَر');
        close(true);
      } else if (typeof window.toast === 'function') window.toast('تعذّر حفظُ المفتاح');
    });
    var del = card.querySelector('[data-ai-keydel]');
    if (del) del.addEventListener('click', function () {
      clearKey();
      if (typeof window.toast === 'function') window.toast('حُذِفَ المفتاح');
      close(false);
    });
    card.querySelector('[data-ai-keyclose]').addEventListener('click', function () {
      close(false);
    });
    ov.addEventListener('click', function (e) {
      if (e.target === ov) close(false);
    });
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
    card.innerHTML = '<h2 style="margin:0 0 6px;">🤖 التفصيح المباشر بالذكاء الاصطناعي</h2>' + '<p style="margin:0 0 10px;font-size:12.5px;line-height:1.9;">' + 'لا يقعُ الإرسالُ إلّا بضغطِك زرَّ الإرسالِ الصريحَ في المختبر («أرسِلْها إلى مزوّدٍ خارجيّ»)، أو زرَّ «فصِّح» في لوحةِ التفصيحِ خارجَ المختبر. ويُرسَلُ <b>النصُّ المكتوبُ في خانة الكتابة وحدَها</b> إلى مزوّدِ ذكاءٍ اصطناعيٍّ خارجيٍّ <b>واحدٍ</b>: المزوّدِ الذي اخترتَه باسمِه، ولا يُختارُ لك غيرُه. ولا يُرسَلُ إلى غيرِه ولا يُعادُ تلقائيًّا.' + '</p>' + '<ul style="margin:0 0 10px;padding-inline-start:18px;font-size:12px;line-height:1.9;">' + '<li>هذه الموافقةُ للتحليلِ السحابيِّ وحدَه؛ أمّا الميزانُ والتحويلُ المحلّيُّ فيعملانِ على جهازِك ولا يُرسِلانِ شيئًا.</li>' + '<li>لا يُرسَل شيءٌ قبل موافقتك، ولا شيءٌ بغير ضغطك «فصِّح».</li>' + '<li>بمفتاحِ جيمينايَ تكونُ الحصّةُ من حسابِك؛ ولا يعملُ التحليلُ السحابيُّ بلا مفتاح.</li>' + '<li>لا يُرسَل نصُّ أيِّ حقلِ كلمةِ مرورٍ إطلاقًا.</li>' + '<li>الحصّةُ من حسابِك في Google، لا منّا، ولا نحتفظُ بمفتاحِك على أيِّ خادمٍ لنا.</li>' + '<li>يُرسَلُ النصُّ إلى جوجل بمفتاحِك، وسياسةُ بياناتِها تحكمُ الحفظَ والتدريب؛ فاخترْ نصًّا لا تخشى عليه.</li>' + '<li>يمكنك تغييرُ المفتاحِ أو حذفُه في أيِّ وقتٍ من ⚙ الإعدادات.</li>' + '</ul>' + '<div style="display:flex;gap:8px;margin-top:6px;">' + '<button data-ai-yes style="flex:1;padding:11px;border-radius:12px;border:0;background:#1B5E36;color:#fff;font-weight:900;">أوافق وأفعّل</button>' + '<button data-ai-no style="flex:1;padding:11px;border-radius:12px;border:1px solid var(--line,#D8DCDF);background:var(--paper2,#fff);color:var(--ink,#1F2124);font-weight:900;">لا، ليس الآن</button>' + '</div>';
    ov.appendChild(card);
    document.body.appendChild(ov);
    function close(ok) {
      ov.remove();
      if (ok) grantConsent();
      if (onDecision) onDecision(!!ok);
    }
    ov.querySelector('[data-ai-yes]').addEventListener('click', function () {
      close(true);
    });
    ov.querySelector('[data-ai-no]').addEventListener('click', function () {
      revokeConsent();
      close(false);
    });
    ov.addEventListener('click', function (e) {
      if (e.target === ov) {
        revokeConsent();
        close(false);
      }
    });
  }

  /* ---------- ٣. نداء المزوّد ---------- */
  function isBusyStatus(code) {
    return code === 402 || code === 429 || code === 503;
  }
  function sanitizeOut(s) {
    var t = String(s == null ? '' : s).trim();
    t = t.replace(/^```[a-zA-Z]*\s*/, '').replace(/```$/, '').trim();
    t = t.replace(/^["'«»“”]+/, '').replace(/["'«»“”]+$/, '').trim();
    /* ٢٦٣: رجعنا للشرطِ القديمِ — العنوانُ يُشترَطُ له نقطتانِ على طولِه، فـ«الجواب الصحيح هو…»
       ما كانتش بتتلمسش أصلًا. التقييدُ بسطرٍ منفصلٍ ضيّع «الجواب: ذهبَ الطالبُ.» في سطرٍ واحد. */
    t = t.replace(/^(النص|الإجابة|الجواب)\s*[:：]\s*/, '').trim();
    return t;
  }
  function extractText(body) {
    var j;
    try {
      j = JSON.parse(body);
    } catch (e) {
      return '';
    }
    if (!j) return '';
    var c = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    if (typeof c !== 'string') return '';
    return sanitizeOut(c);
  }
  function postJSON(url, bodyObj, extraHeaders) {
    return new Promise(function (resolve, reject) {
      var bodyStr = JSON.stringify(bodyObj);
      var done = false;
      function finish(fn, val) {
        if (done) return;
        done = true;
        fn(val);
      }

      // ١) داخل تطبيق أندرويد: الجسر الأصلي (لا قيود CORS، ويقرأ رمز الحالة)
      var nativePost = null;
      try {
        if (window.AndroidBridge && typeof window.AndroidBridge.aiPost === 'function') nativePost = 'aiPost';
        else if (window.AndroidBridge && typeof window.AndroidBridge.cloudPost === 'function') nativePost = 'cloudPost';
      } catch (e) {}
      if (nativePost) {
        var reqId = 'ai_' + Date.now() + '_' + Math.floor(Math.random() * 1e6);
        var prev = window.__onNativeCloudPost;
        var _abandoned = false;
        /* ١٢٥ (A-02): الحلقةُ كانت تبقى في السلسلةِ حاملةً bodyStr؛ تُزالُ في كلِّ مسارِ خروج */
        var _restorePrev = function () {
          try { if (window.__onNativeCloudPost === handler) window.__onNativeCloudPost = prev; } catch (e) {}
        };
        var handler = window.__onNativeCloudPost = function (rid, ok, status, resp, retryAfter) {
          if (rid === reqId) {
            _restorePrev();
            if (_abandoned) return; /* ١٢٦: النتيجةُ المتأخّرةُ تُهمَلُ صراحةً بعدَ التخلّي */
            if (prev) {
              try {
                prev(rid, ok, status, resp, retryAfter);
              } catch (e) {}
            }
            finish(resolve, {
              ok: ok,
              status: status,
              body: resp || ''
            });
          } else if (prev) {
            try {
              prev(rid, ok, status, resp, retryAfter);
            } catch (e) {}
          }
        };
        try {
          var hdrs = nativePost === 'aiPost' ? {} : (extraHeaders || {});
          window.AndroidBridge[nativePost](reqId, url, JSON.stringify(hdrs), bodyStr);
        } catch (e) {
          _restorePrev();
          finish(reject, e);
        }
        var _nativeTimer = setTimeout(function () {
          _abandoned = true;
          _restorePrev();
          /* ١٢٦: تنظيفُ ما عُلِّقَ في طبقةِ الشبكةِ للطلبِ المهجور */
          try {
            if (window.FaseehNet && typeof window.FaseehNet.forget === 'function') window.FaseehNet.forget(reqId);
          } catch (e) {}
          /* ١٧٠: حُذِفَ النداءُ على aiAbort/cloudAbort — الجسرُ في جافا لا يُنفِّذُ أيًّا منهما
             (فُحِصَ في classes.dex: الموشورُ المكشوفُ هو aiPost وcloudPost وgunzipLocal وحدَها)،
             فكان النداءُ رمزًا ميتًا يُبتلَعُ في try/catch. الإلغاءُ هنا منطقيٌّ لا أصليّ:
             الطلبُ المهجورُ تُهمَلُ نتيجتُه صراحةً (‎_abandoned‎) ويُنظَّفُ من طبقةِ الشبكة. */
          finish(reject, new Error('timeout'));
        }, TIMEOUT_MS);
        return;
      }

      // ٢) في المتصفح: fetch مع مهلة
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (ctrl) {
          try {
            ctrl.abort();
          } catch (e) {}
        }
        finish(reject, new Error('timeout'));
      }, TIMEOUT_MS);
      /* كلُّ اتصالٍ يمرُّ بطبقةِ الشبكةِ: الجسرُ الأصليُّ في التطبيق (لا fetch من file://) */
      if (!(window.FaseehNet && window.FaseehNet.request)) {
        finish(reject, new Error('net_missing'));
        return;
      }
      var hh = {
        'Content-Type': 'application/json'
      };
      if (extraHeaders) for (var k in extraHeaders) if (Object.prototype.hasOwnProperty.call(extraHeaders, k)) hh[k] = extraHeaders[k];
      window.FaseehNet.request('POST', url, hh, bodyStr, ctrl ? ctrl.signal : null).then(function (r) {
        clearTimeout(timer);
        finish(resolve, {
          ok: r.ok,
          status: r.status,
          body: r.text
        });
      }).catch(function (e) {
        clearTimeout(timer);
        finish(reject, e);
      });
    });
  }

  /** محاولةٌ واحدةٌ؛ يعيد {ok:true, text} أو {ok:false, reason, wait} */
  /* عقدُ الإخراج: OK:/FIXED:/UNSURE: — لا «سليمة» إلا عند OK صريح */
  function parseVerdict(raw) {
    var t = String(raw == null ? '' : raw).trim();
    /* 6.03.42: optional WHY line after the verdict line: show the reason, not just "done" */
    var why = '';
    var lines = t.split(/\r?\n/);
    if (lines.length > 1) {
      var rest = lines.slice(1).join(' ').trim();
      var mw = rest.match(/^WHY\s*:\s*([\s\S]+)$/i);
      if (mw) {
        why = mw[1].trim();
        t = lines[0].trim();
      }
    }
    var mw2 = t.match(/^(.*?)\s*WHY\s*:\s*([\s\S]+)$/i);
    if (!why && mw2 && /^(OK|FIXED|UNSURE)\s*:/i.test(mw2[1])) {
      why = mw2[2].trim();
      t = mw2[1].trim();
    }
    var up = t.toUpperCase();
    var out;
    if (up.indexOf('OK:') === 0) out = {
      verdict: 'ok',
      text: t.slice(3).trim()
    }; else if (up.indexOf('FIXED:') === 0) out = {
      verdict: 'fixed',
      text: t.slice(6).trim()
    }; else if (up.indexOf('UNSURE:') === 0) out = {
      verdict: 'unsure',
      text: t.slice(7).trim()
    }; else out = {
      verdict: 'unsure',
      text: t
    };
    out.why = why;
    return out;
  }

  /* ============================================================
     القاعدةُ المحليّةُ حاكمةٌ على النموذج (قرارُ المالك ١٧ ديسمبر):
     إن وُجدَ خللُ ترتيبٍ معروفٌ فلا «سليمة» أبدًا، ولو قال النموذجُ OK.
     وإن لم توجد قاعدةُ تصحيحٍ آمنة ⟶ «لم أتأكَّد» ولا تخمين.
     ولا تُعدَّلُ جملةٌ سليمةٌ لأنّ النموذجَ شكّ.
     ============================================================ */
  /* ٦٫٠٣٫١٠: لا يُطبَّقُ نصُّ النموذجِ قبلَ فحصِه هو نفسِه.
     كان الفحصُ على النصِّ الأصليِّ ثمَّ يُؤخذُ ردُّ النموذجِ كما هو، فأدخلَ المراجعُ
     «FIXED: انا ليس عارف…» فصار نصُّ الخانةِ جملةً مكسورةً وفوقَها «✅ فُصِّح». */
  function rejectModelOutput(text, original) {
    var t = String(text || '').trim();
    if (!t) return 'فارغ';
    if (/[A-Za-z]/.test(t)) return 'حرفٌ لاتينيٌّ في النصّ';
    if (t.length > Math.max(40, String(original || '').length * 2)) return 'أطولُ من الأصلِ بكثير';
    try {
      if (window.FaseehOrder && typeof window.FaseehOrder.checkText === 'function') {
        var chk = window.FaseehOrder.checkText(t);
        if (chk && chk.issues && chk.issues.length) {
          return chk.issues[0].why || 'خللٌ في نصِّ النموذج';
        }
      } else if (window.FaseehOrder && typeof window.FaseehOrder.issue === 'function') {
        var iss = window.FaseehOrder.issue(t);
        if (iss) return 'خللُ ترتيبٍ في نصِّ النموذج (' + iss + ')';
      }
    } catch (e) {}
    return '';
  }
  /* 6.03.41: dialect evidence from the app's own engine, not a new list */
  function dialectEvidence(text) {
    var raw = String(text || '').trim();
    if (!raw) return '';
    try {
      var AI = window.FaseehAI;
      if (!AI) return '';
      if (typeof AI.judgeSentence === 'function') {
        var j = AI.judgeSentence(raw);
        if (j && j.verdict === 'dialect') return 'لهجةٌ في النصّ';
      }
      /* ٢١٥: لا تُؤخذُ «لهجةٌ» من تصحيحاتِ المحوِّل؛ فالمحوِّلُ يصحِّحُ ألفاظًا فصيحةً أيضًا
         («ليلًا» · «فرغتُ»)، فيُحجَبُ ناتجٌ صحيح. والمرجعُ المعجمُ وحكمُ judgeSentence. */
      /* 6.03.41: the dialect DB, with clitics stripped (فينك ← فين، وعايز ← عايز) */
      var DDB = window.FASEEH_DIALECT_DB;
      if (DDB && typeof DDB.lookupAll === 'function' && AI.normAr) {
        /* ٢١٥: لا تُقطَعُ «ال» التعريفُ ولا الحروفُ المفردةُ (و/ب/ل/ف)؛ فـ«ليلًا» ⟹ «يلا»
           و«العمل» ⟹ «عمل» فيُحجَبُ ناتجٌ فصيح. القطعُ للسوابقِ المركَّبةِ فقط. */
        var PREFIXES = ['وال', 'بال', 'كال', 'فال'];
        var SUFFIXES = ['ها', 'هم', 'هن', 'كم', 'كن', 'نا', 'ك', 'ه', 'ي'];
        var toks = raw.split(/\s+/).filter(Boolean);
        for (var i = 0; i < toks.length; i++) {
          /* ٢٣٦: «آكل/آخذ/آتي» فصحى بألفٍ ممدودة؛ وتجريدُ الهمزةِ يجعلُها «اكل» في المعجم
             («اكل» = طعامٌ عامّيّة) فيُحجَبُ ناتجٌ فصيح. الألفُ الممدودةُ دليلُ فصحى لا لهجة. */
          if (/^\u0622/.test(String(toks[i]).replace(/[\u064B-\u0652]/g, ''))) continue;
          var nw = AI.normAr(toks[i]);
          if (!nw) continue;
          /* ٢١٦: كلماتُ وظيفةٍ فصيحةٌ لها مدخلٌ في المعجم («بعد» · «قبل» · «الآن») ليست دليلَ لهجة */
          if (/^(بعد|قبل|ام|أم|الظهر|المغرب|العصر|اليوم|امس|أمس|الان|الآن|هنا|هناك|مع|عند|في|من|الي|إلى|علي|على|قد|ما|لا|لم|لن|هل|ثم|او|أو)$/.test(nw)) continue;
          var cands = [nw];
          for (var a = 0; a < PREFIXES.length; a++) {
            if (nw.length > PREFIXES[a].length + 1 && nw.indexOf(PREFIXES[a]) === 0) cands.push(nw.slice(PREFIXES[a].length));
          }
          var base = cands.slice();
          for (var b = 0; b < base.length; b++) {
            for (var c = 0; c < SUFFIXES.length; c++) {
              if (base[b].length > SUFFIXES[c].length + 1 && base[b].slice(-SUFFIXES[c].length) === SUFFIXES[c]) {
                cands.push(base[b].slice(0, base[b].length - SUFFIXES[c].length));
              }
            }
          }
          for (var d = 0; d < cands.length; d++) {
            var hit = DDB.lookupAll(cands[d]);
            if (hit && hit.length && hit[0].conf === 'high') return String(toks[i]);
          }
        }
      }
    } catch (e) {}
    return '';
  }
  /* a sound replacement from the built-in engine, only if it passes the fusha gate itself */
  var _MOTION_VOC = { 'ذاهب': 'ذَاهِبٌ', 'ذاهبون': 'ذَاهِبُونَ', 'ذاهبين': 'ذَاهِبِينَ', 'ذاهبة': 'ذَاهِبَةٌ',
                      'رايح': 'ذَاهِبٌ', 'رايحة': 'ذَاهِبَةٌ', 'قاصد': 'قَاصِدٌ', 'متوجه': 'مُتَّجِهٌ', 'ماشي': 'ذَاهِبٌ' };
  /* 6.03.41: vocalise the motion participle before «إلى», as the owner asked
     («انا ذاهب البيت» → «أنا ذَاهِبٌ إلى البيت») */
  function vocalMotion(line) {
    var t = String(line || '');
    return t.replace(/(^|\s)(ذاهب|ذاهبون|ذاهبين|ذاهبة|رايح|رايحة|قاصد|متوجه|ماشي)(\s+إلى(?=\s|$))/g, function (m, pre, w, post) {
      return pre + (_MOTION_VOC[w] || w) + post;
    });
  }
  function localRecast(text) {
    try {
      var AI = window.FaseehAI;
      if (!AI) return '';
      var src = String(text);
      var cand = '';
      if (typeof AI.recastSentence === 'function') {
        var rc = AI.recastSentence(src);
        if (rc && rc.ok && rc.text) cand = rc.text;
      }
      if (!cand && AI.DialectTransformer && typeof AI.DialectTransformer.transformText === 'function') {
        var tr = AI.DialectTransformer.transformText(src);
        if (tr && tr.modern) cand = tr.modern;
      }
      /* ٢٣٥: كانَ المحرّكُ لا يُشغَّلُ على المصدرِ إلّا إذا أنتجَ المحوِّلُ مرشَّحًا، فتُحجَبُ
         جملٌ عامّيّةٌ شائعةٌ («ما فيش حد في البيت») لأنَّ المحوِّلَ لم يُنتجْ شيئًا. الآن يُشغَّلُ
         المحرّكُ على المصدرِ نفسِه، والبوّابةُ هي الحاكمُ: إن لم يُغيَّرْ شيءٌ بقيَ محجوبًا. */
      if (!cand) cand = src;
      /* ١١٦: طبقةُ إعادةِ الصياغة + البوّابة: لا يُقدَّمُ تحويلٌ لم يجتَزِ الفحص */
      try {
        var RC = window.FaseehRecast116;
        if (RC && typeof RC.apply === 'function') {
          var rc = RC.apply(src, cand);
          if (rc && rc.text) {
            /* ٢٧٧: البوّابةُ صارت جوّه apply. «rejected» = المحرّكُ أرادَ تشويهَ فصيحٍ فتراجَعَ
               ⟹ لا يُقدَّمُ شيء. «unchanged» = لا تغييرَ ⟹ يُترك المصدرُ لمسارِ قبولِ الفصيحِ أدناه.
               «ok»/«draft» = تحويلٌ مقبولٌ يُقدَّم (draft = تحويلٌ مع تحذيراتٍ داخليّة). */
            if (rc.gate === 'rejected') return '';
            if (rc.gate !== 'unchanged') cand = rc.text;
          }
        }
      } catch (e) {}
      cand = vocalMotion(cand);
      if (AI.normAr && AI.normAr(cand) === AI.normAr(src)) {
        /* ٢٣٠: جملةٌ فصيحةٌ أصلًا تُقبَل كما هي ولا تُرفَض؛ كان يُعاد '' فيُفهمُ أنّها لم تُقبَل */
        try {
          /* ٢٣١: الضبطُ الإملائيّ (تنوينُ النصب) يُطبَّقُ حتى على الفصحى المقبولةِ كما هي */
          var _tw = (window.FaseehRecast116 && window.FaseehRecast116.tanwinFix) ? window.FaseehRecast116.tanwinFix(String(src).trim()) : String(src).trim();
          if (typeof AI.judgeSentence === 'function' && AI.judgeSentence(src).verdict === 'praise') return _tw;
        } catch (e) {}
        return '';
      }
      if (typeof AI.gateText === 'function' && !AI.gateText(cand)) return '';
      if (dialectEvidence(cand)) return '';
      return cand;
    } catch (e) { return ''; }
  }
  function govern(v, original) {
    /* ٢٥٠: حارسٌ خفيفٌ فقط — الفراغُ والبترُ وتضاربُ الضمير.
       لا يُرفَضُ خرجٌ لمجرّدِ لفظةٍ عامّيّة: الحارسُ القديمُ كان يرفضُ ١٨٥ من ١٩٢ ردًّا سحابيًّا. */
    var t = String((v && v.text) || '').trim();
    var src = String(original || '');
    if (!t) return { ok: false, reason: 'bad_output', verdict: 'unsure', text: src };
    if (src && t.length < Math.ceil(src.length * 0.5)) return { ok: false, reason: 'bad_output', verdict: 'unsure', text: src };
    if (/(^|\s)س?[أا][\u0621-\u064A]{2,}ني(?=[\s.،؛؟!]|$)/.test(t)) return { ok: false, reason: 'bad_output', verdict: 'unsure', text: src };
    return { ok: true, verdict: (v && v.verdict) || 'fixed', text: t };
  }


  /* ٦٫٠٣٫١٢: لا مزوّدَ عامًّا ولا مفتاحَ مشتركًا — كلُّ تفصيحٍ بمفتاحِ المستخدمِ من Google AI Studio */
  function attemptFasih(text) {
    /* ٦٫٤٫١: المزوّدُ الذي اختارَه المستخدمُ (أو «تلقائي») يحكمُ هنا أيضًا، لا المختبرُ وحدَه */
    if (window.FaseehAIProviders && typeof window.FaseehAIProviders.request === 'function') {
      return window.FaseehAIProviders.request(SYS_PROMPT, text).then(function (r) {
        if (!r || !r.ok) return {
          ok: false,
          reason: r && r.kind === 'nokey' ? 'no_key' : r && r.kind === 'badkey' ? 'key' : r && r.kind === 'limit' ? 'busy' : r && r.kind === 'busy' ? 'busy' : r && r.kind === 'timeout' ? 'timeout' : (r && r.kind) || 'network',
          status: (r && r.status) || 0,
          body: (r && r.body) || '',
          wait: (r && r.wait) || 0
        };
        var v = parseVerdict(r.text);
        return govern(v, text);
      });
    }
    var key = aiKey();
    if (!key && !nativeAi()) return Promise.resolve({
      ok: false,
      reason: 'no_key'
    });
    return attemptجيميناي(text, key, 0);
  }
  function retryAfter(body) {
    try {
      var m = String(body || '').match(/retry after\s*(\d+)/i);
      if (m) return parseInt(m[1], 10);
    } catch (e) {}
    return 0;
  }
  function attemptجيميناي(text, key, idx) {
    if (idx >= GEMINI_MODELS.length) return Promise.resolve({
      ok: false,
      reason: 'http',
      status: 404
    });
    var url = GEMINI_BASE + GEMINI_MODELS[idx] + ':generateContent';
    var body = {
      systemInstruction: {
        parts: [{
          text: SYS_PROMPT
        }]
      },
      contents: [{
        role: 'user',
        parts: [{
          text: text
        }]
      }],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 700
      }
    };
    return postJSON(url, body, {
      'x-goog-api-key': key
    }).then(function (res) {
      if (res.ok) {
        var out = extractجيميناي(res.body);
        if (!out) return {
          ok: false,
          reason: 'empty'
        };
        var v = parseVerdict(out);
        return govern(v, text);
      }
      if (res.status === 404) return attemptجيميناي(text, key, idx + 1);
      if (res.status === 401 || res.status === 403) return {
        ok: false,
        reason: 'key',
        status: res.status
      };
      if (isBusyStatus(res.status)) {
        var w = retryAfter(res.body);
        return {
          ok: false,
          reason: 'busy',
          wait: w > 0 ? w : 30
        };
      }
      return {
        ok: false,
        reason: 'http',
        status: res.status
      };
    }).catch(function (e) {
      return {
        ok: false,
        reason: e && e.message === 'timeout' ? 'timeout' : 'network'
      };
    });
  }
  function extractجيميناي(body) {
    try {
      var o = typeof body === 'string' ? JSON.parse(body) : body;
      var c = o && o.candidates && o.candidates[0];
      var parts = c && c.content && c.content.parts;
      if (!parts || !parts.length) return '';
      var out = '';
      for (var i = 0; i < parts.length; i++) if (parts[i] && parts[i].text) out += parts[i].text;
      return out.trim();
    } catch (e) {
      return '';
    }
  }

  /* مواصفةُ ٥٫٢٧ §٥ وتعديلُ المالكِ: عندَ الفشلِ تُعادُ المحاولةُ صامتًا مرّتينِ، ثم سطرٌ واحدٌ بلا ذكرِ شبكةٍ */
  function requestFasih(text) {
    if (!hasConsent()) return Promise.resolve({
      ok: false,
      reason: 'no_consent'
    });
    var tries = 0;
    function go() {
      tries++;
      return attemptFasih(text).then(function (res) {
        /* ٦٫٠١: لا إعادةَ محاولةٍ فوريةٍ عند حدِّ الخدمةِ (busy) — كانت ثلاثَ محاولاتٍ فاشلةٍ في ثانيةٍ واحدة */
        /* ٦٫٠٣٫١٠: لا حلقةَ إعادةٍ تلقائيةٍ عند الازدحامِ أو ٤٠٠ — محاولةٌ واحدةٌ إضافيةٌ للشبكةِ وحدَها */
        var retryable = false; /* 6.5.3: لا إعادةَ تلقائيّةً بعدَ أيِّ فشل */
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
  function panelInput() {
    return document.getElementById('kbInput');
  }
  /* ٢٨١s: الحقلُ السرّيُّ ليس كلمةَ المرورِ وحدَها: بطاقاتُ الدفعِ وأرقامُها كذلك.
     كلُّ مسارِ تفصيحٍ يمرُّ من هنا قبلَ بناءِ الطلب؛ وما لا يُعرَفُ نوعُه يُعَدُّ آمنًا لأنّ
     المصدرَ الوحيدَ للنصِّ هو لوحةُ التطبيقِ (#kbInput) لا حقلٌ من الصفحة. */
  function isSecretField(el) {
    if (!el) return false;
    var t = String(el.type || '').toLowerCase();
    if (t === 'password') return true;
    var ac = String(el.getAttribute && el.getAttribute('autocomplete') || '').toLowerCase();
    if (ac.indexOf('password') >= 0) return true;
    if (ac.indexOf('cc-') === 0 || ac.indexOf('cc-') > 0) return true;
    var nm = (String(el.name || '') + ' ' + String(el.id || '')).toLowerCase();
    if (/card|cvc|cvv|ccnum|cc-number|credit/.test(nm)) return true;
    return false;
  }
  function isPasswordField(el) {
    return isSecretField(el);
  }
  function setBusyUI(on) {
    /* ١٢٤: زرُّ «✦ فصِّح» أُزيلَ من اللوحة، فكانتِ التغذيةُ الراجعةُ لا تظهرُ لصاحبِ الزرِّ الذي يضغطُه فعلًا */
    var convBtn = document.getElementById('fasihBtn');
    if (convBtn) {
      if (on) {
        convBtn.setAttribute('data-label', convBtn.textContent);
        convBtn.textContent = 'يُفحَص…';
        convBtn.disabled = true;
        convBtn.setAttribute('aria-busy', 'true');
      } else {
        convBtn.textContent = convBtn.getAttribute('data-label') || 'فصِّح';
        convBtn.disabled = false;
        convBtn.removeAttribute('aria-busy');
      }
    }
    var btn = document.querySelector('.kb-key.kfasih');
    if (btn) {
      /* ١٠٩: الزرُّ لا يُعطَّل — كان التعطيلُ يمنعُ الضغطَ الثانيةَ فيموتُ فرعُ «جارٍ الفحص…» */
      btn.disabled = false;
      if (on) btn.setAttribute('aria-busy', 'true'); else btn.removeAttribute('aria-busy');
      btn.textContent = on ? '…' : 'فصِّح';
    }
    var bar = document.getElementById('suggestBar');
    if (on && bar) {
      bar.innerHTML = '<span class="suggest-hint">يجري التفصيح بالذكاء الاصطناعي… (قد يستغرق بضعَ ثوانٍ)</span>';
    }
  }
  /* ١٫٢٩: بابُ اختبارٍ للبوّابة — يُغذّى نصًّا مصنوعًا ويُعيد الوسمَ الذي ظهر */
  window.__gatePreview = function (text, prevText) {
    showResultUI(text, prevText == null ? null : prevText);
    var bar = document.getElementById('suggestBar');
    return bar ? bar.textContent.trim() : '';
  };
  function showResultUI(okText, prev) {
    var bar = document.getElementById('suggestBar');
    if (!bar) return;
    bar.innerHTML = '';
    /* ١٫٢٩: بوّابةٌ على ناتجِ المزوِّد — لا يُوسَمُ «فصحى» إلّا إذا فحصَه المحرِّكُ المحلّيُّ فسَلِم */
    var _verdict = { ok: false, reason: 'unknown' };
    try {
      if (window.FaseehAI && typeof FaseehAI.checkFusha === 'function') _verdict = FaseehAI.checkFusha(okText);
    } catch (e) { _verdict = { ok: false, reason: 'error' }; }
    /* ١٫٣٤: لا نَعِدُ بفحصِ معنًى لم نَفحَصْه. والحارسُ: كلماتُ الطالبِ المِفتاحيّةُ باقيةٌ؟
       إن غاب منها شيءٌ فالمعنى قد تغيّر ⟶ وسمٌ أصفرُ صريح. */
    /* ١٫٣٧: وسمانِ لا ثلاثة. الأخضرُ يعني شيئًا واحدًا: ناتجُ المزوِّدِ يساوي ناتجَ مسارِنا المحلّيِّ
       من النصِّ نفسِه، مساواةً تامّةً بعدَ توحيدِ المسافاتِ والتشكيل، ولا عاميّةَ فيه. وكلُّ ما عدا ذلك محايد. */
    var _label = '✏️ اقتراحٌ من مزوّدٍ خارجيٍّ — راجِعْه قبلَ أن تعتمِدَه';
    if (_verdict.ok && _verdict.allWitnessed !== false) {
      /* ٢٥٠: لا مقارنةَ بالمحرّكِ المحلّيِّ — الوسمُ محايدٌ دائمًا، والخروجُ من المزوّدِ وحدَه */
      var _same = false;
    /* ١٠٨: إن تغيَّرَ النصُّ فعلًا فليس «لا خلل» — بل صياغةٌ مقترحةٌ أُدرِجَت في اللوح */
    try {
      if (prev != null && okText && window.FaseehAI && typeof FaseehAI.normAr === 'function' && FaseehAI.normAr(String(prev)) !== FaseehAI.normAr(String(okText))) {
        _label = '✏️ صياغةٌ مقترحة — الأصلُ سليمٌ فيما أفحصُه، وهذه أفصحُ منه (اعتمدْها أو تراجَعْ)';
      }
    } catch (e) {}
    }
    var s = document.createElement('span');
    s.className = 'suggest-hint';
    s.textContent = _label;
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
    undoState = {
      value: prevValue,
      start: prevStart,
      end: prevEnd
    };
    input.value = text;
    try {
      input.setSelectionRange(text.length, text.length);
    } catch (e) {}
    try {
      input.focus();
    } catch (e) {}
    showResultUI(text, prevValue);
  }
  function undo() {
    if (!undoState) return false;
    var input = panelInput();
    if (!input) return false;
    input.value = undoState.value;
    try {
      input.setSelectionRange(undoState.start, undoState.end);
    } catch (e) {}
    undoState = null;
    if (typeof window.toast === 'function') window.toast('↩️ رجع النصُّ كما كان');
    return true;
  }
  function transformInPanel() {
    var input = panelInput();
    if (!input) return;
    if (isPasswordField(input)) {
      if (typeof window.toast === 'function') window.toast('🔒 لا تفصيحَ في حقلِ كلمةِ مرورٍ أو بطاقةٍ — ولا يُرسَلُ منه شيء');
      return;
    }
    if (busy) { /* ١٠٩: كان يعودُ صامتًا قبل تنبيهِ «جارٍ الفحص» فيُظنُّ الزرُّ معطّلًا */
      if (typeof window.toast === 'function') window.toast('جارٍ الفحص… انتظرْ نتيجةَ الطلبِ الحاليّ');
      return;
    }
    var full = String(input.value || '');
    var selStart = input.selectionStart == null ? full.length : input.selectionStart;
    var selEnd = input.selectionEnd == null ? selStart : input.selectionEnd;
    var selected = selEnd > selStart ? full.slice(selStart, selEnd) : '';
    var target = (selected || full).trim();
    if (!target) {
      if (typeof window.toast === 'function') window.toast('اكتب عبارةً أولًا ثم اضغط «فصِّح»');
      return;
    }
    if (busy) { /* ١٠٤: ضغطٌ أثناءَ الطلبِ كان يُهمَلُ صامتًا فتُكتبُ نتيجةُ السؤالِ السابق */
      if (typeof window.toast === 'function') window.toast('جارٍ الفحص… انتظرْ نتيجةَ الطلبِ الحاليّ');
      return;
    }
    if (target.length > MAX_CHARS) {
      if (typeof window.toast === 'function') window.toast('النصُّ أطولُ من الحدّ (' + MAX_CHARS + ' حرفًا)');
      return;
    }
    var prefs = loadPrefs();
    if (!prefs.consent) {
      showConsentSheet(function (ok) {
        if (ok) transformInPanel();
      });
      return;
    }
    /* ٦٫٠٣٫١٢: لا مفتاحَ ⟶ لا فشلَ صامتًا: تُفتحُ شاشةُ المفتاحِ وتشرحُ السبب */
    if (!hasAiKey()) {
      showKeySheet(function (ok) {
        if (ok) transformInPanel();
      });
      return;
    }
    if (prefs.enabled === false) {
      if (typeof window.toast === 'function') window.toast('التفصيحُ المباشرُ مُعطَّلٌ من الإعدادات');
      return;
    }
    run();
    function run() {
      var gap = Date.now() - lastRunAt;
      if (Date.now() < breakerUntil) {
        /* ١٣٢: سطرٌ ثابتٌ في مكانِه بزرِّ إعادةٍ حقيقيّ بدلَ توستٍ يختفي */
        var _barB = document.getElementById('suggestBar');
        if (window.FaseehRetryLine && _barB) window.FaseehRetryLine(_barB, 'الخدمةُ غيرُ متاحةٍ الآن. أعِدِ المحاولة.', function () { transformInPanel(); });
        else if (typeof window.toast === 'function') window.toast('الخدمةُ غيرُ متاحةٍ الآن. أعِدِ المحاولةَ بعدَ قليل');
        return;
      }
      var _gapMs = minGapMs();
      if (gap < _gapMs) {
        var waitS = Math.ceil((_gapMs - gap) / 1000);
        if (typeof window.toast === 'function') window.toast('انتظر ' + waitS + ' ثانية قبل طلبٍ جديد');
        return;
      }
      busy = true;
      lastRunAt = Date.now();
      setBusyUI(true);
      var _realP = requestFasih(target);
      /* ١٢٧: الزرُّ يبقى معطَّلًا حتى تُحلَّ الوعودُ نفسُها — ولا مهلةَ موازيةَ تُنافِسُها */
      _realP.then(function () { busy = false; setBusyUI(false); }, function () { busy = false; setBusyUI(false); });
      _realP.then(function (res) {
        if (res.ok) {
          /* ١٢٦: مفتاحٌ أخطأَ مرّةً لا يبقى «غيرَ صالحٍ» لبقيةِ الجلسة */
          try { if (window.FASEEH_KEY_BAD) { window.FASEEH_KEY_BAD = false; if (window.faseehPaintHeroBadge) window.faseehPaintHeroBadge(); } } catch (e) {}
        }
        /* ٢٥٣: تصحيحٌ آليٌّ بعدَ الردِّ في مسارِ زرِّ «فصِّح» أيضًا */
        try { if (res && res.ok && res.text && window.FaseehCloudLab && typeof window.FaseehCloudLab.postFix === 'function') res.text = window.FaseehCloudLab.postFix(res.text); } catch (e) {}
        if (res.ok && res.verdict === 'ok') {
          var barOk = document.getElementById('suggestBar');
          var _evList = (res.evidence || []).join(' · ');
          /* ١٠٨: النموذجُ قد يقترحُ صياغةً أفصحَ والأصلُ سليم — تُعرض «صياغةٌ مقترحة» لا «لا خلل» */
          var _norm = function (x) { try { return window.FaseehAI && FaseehAI.normAr ? FaseehAI.normAr(String(x || '')) : String(x || '').replace(/\s+/g, ' ').trim(); } catch (e) { return String(x || ''); } };
          if (res.text && _norm(res.text) !== _norm(full)) {
            if (barOk) {
              barOk.innerHTML = '';
              var _sp2 = document.createElement('span');
              _sp2.className = 'suggest-hint';
              _sp2.style.cssText = 'display:block;font-weight:900;';
              _sp2.textContent = '✏️ صياغةٌ مقترحة (الأصلُ سليمٌ فيما أفحصُه): ' + String(res.text).slice(0, 120);
              barOk.appendChild(_sp2);
              var _ap = document.createElement('button');
              _ap.className = 'suggest-chip';
              _ap.textContent = 'اعتماد';
              _ap.addEventListener('click', function () { applyReplacement(String(res.text), full, selStart, selEnd); });
              barOk.appendChild(_ap);
              try { if (window.faseehAiLabelInto) window.faseehAiLabelInto(barOk); } catch (e) {}
            }
            return;
          }
          /* ١٠٤: لا شهادةَ سلامةٍ بلا فحصٍ موثَّق — كانت تُعرض «✅ لا خلل» وقائمةُ الأدلّةِ فارغة */
          if (!_evList) {
            if (barOk) barOk.innerHTML = '<span class="suggest-hint">⚠️ لم أفحصْ هذه العبارةَ (لا دليلَ فحصٍ) — اكتبْ جملةً تامّةً لأفحصَها</span>';
            if (typeof window.toast === 'function') window.toast('لم أفحصْ — اكتبْ جملةً تامّة');
            return;
          }
          if (barOk) {
            barOk.innerHTML = '';
            var _sp = document.createElement('span');
            _sp.className = 'suggest-hint';
            _sp.textContent = '✅ لا خللَ فيما أفحَصُه: ' + (_evList || '—');
            var _sm = document.createElement('span');
            _sm.className = 'suggest-hint';
            _sm.style.cssText = 'display:block;font-size:12px;opacity:.8;';
            _sm.textContent = 'فحصٌ محدودٌ لا شهادةٌ على كلِّ النّحو.';
            barOk.appendChild(_sp);
            barOk.appendChild(_sm);
            try { if (window.faseehAiLabelInto) window.faseehAiLabelInto(barOk); } catch (e) {}
          }
          if (typeof window.toast === 'function') window.toast('✅ لا خللَ فيما أفحَصُه: ' + (_evList || '—'));
          if (window.FaseehGames && FaseehGames.Audio) {
            try {
              FaseehGames.Audio.play('correct');
            } catch (e) {}
          }
          return;
        }
        /* «لم أتأكَّد»: خللُ ترتيبٍ معروفٌ ولا تصحيحَ آمن — لا نُعدِّلُ ولا نُعلنُ سلامة */
        if (res.ok && res.verdict === 'unsure') { /* ٩٨: الحارسُ يُعيدُ unsure بلا rule — كان يقع في «تعذّر» بدل «لم أتأكَّد» */
          var barUn = document.getElementById('suggestBar');
          var why = res.why || '';
          if (barUn) barUn.innerHTML = '<span class="suggest-hint">⚠️ لم أتأكَّد — ' + (why || 'خللٌ في الترتيب') + '، ولا أُعدِّلُ جملتَك بلا دليل</span>';
          if (typeof window.toast === 'function') window.toast('⚠️ لم أتأكَّد من سلامةِ الترتيب — لم أُعدِّل شيئًا');
          return;
        }
        if (res.reason === 'key') {
          try { window.FASEEH_KEY_BAD = true; if (window.faseehPaintHeroBadge) window.faseehPaintHeroBadge(); } catch (e) {}
        }
        if (res.ok && res.text && res.verdict === 'fixed') {
          var prevValue = full;
          var prevStart = selStart,
            prevEnd = selEnd;
          var newText;
          if (selected) {
            newText = full.slice(0, selStart) + res.text + full.slice(selEnd);
            prevStart = selStart;
            prevEnd = selStart + res.text.length;
          } else {
            newText = res.text;
          }
          applyReplacement(newText, prevValue, prevStart, prevEnd);
          /* ١٠٨: فصلُ «صياغةٍ مقترحة» عن «لا خلل» — النصُّ سليمٌ نحويًّا وهذه أفصحُ منه */
          if (res.rule === 'dialect') {
            try {
              var _bd = document.getElementById('suggestBar');
              if (_bd) {
                var _h = document.createElement('span');
                _h.className = 'suggest-hint';
                _h.style.cssText = 'display:block;font-weight:900;';
                _h.textContent = '✏️ صياغةٌ مقترحة — الأصلُ سليمٌ نحويًّا، وهذه أفصحُ منه';
                _bd.insertBefore(_h, _bd.firstChild);
              }
            } catch (e) {}
          }
          /* 6.03.42: show the model's own reason (WHY line) beside the suggestion */
          if (res.why) {
            try {
              var _bar = document.getElementById('suggestBar');
              if (_bar) {
                var _rw = document.createElement('span');
                _rw.className = 'suggest-hint';
                _rw.style.cssText = 'display:block;font-size:12px;opacity:.85;';
                _rw.textContent = '\u0627\u0644\u0633\u0651\u0628\u0628: ' + String(res.why).slice(0, 140);
                _bar.appendChild(_rw);
              }
            } catch (e) {}
          }
          if (window.FaseehGames && FaseehGames.Audio) {
            try {
              FaseehGames.Audio.play('correct');
            } catch (e) {}
          }
        } else {
          /* مواصفةُ ٥٫٢٧ §٥: النصُّ يبقى كما كان، وسطرٌ واحدٌ قصيرٌ بلا ذكرِ شبكةٍ ولا اتصالٍ ولا وضعِ بلا اتصال */
          /* ٩٨: رمزُ الحالةِ يُذكرُ كما هو في سطرِ الفشلِ حتى يُعرَفَ السببُ من الشاشة */
          /* ١٠١: لا مسارَ فشلٍ بلا سببٍ مسمّى — رمزٌ إن وُجد، وإلّا نوعُ الخطأ (شبكة/مهلة/CORS/…) ورسالةُ المزوّد */
          var _why = '';
          try { var _m = String(res.body || '').match(/"status"\s*:\s*"([A-Z_]+)"/); if (_m) _why = ' — ' + _m[1]; } catch (e) {}
          var _code = res.status ? ('رمز ' + res.status) : (res.reason === 'timeout' ? 'مهلة' : res.reason === 'no_key' ? 'بلا مفتاح' : (res.reason && res.reason !== 'network' ? res.reason : ''));
          var _st = _code ? (' (' + _code + _why + ')') : '';
          /* ١٢٤: رسالةٌ واحدةٌ واضحةٌ بلا ذكرِ الشبكةِ ولا المصطلحات */
          /* ٢٥٠: رسالةٌ واحدةٌ للتلاتة. لا ستَّ صيغٍ ولا ذكرَ رموزٍ ولا مصطلحات */
          var msg = res.reason === 'key' ? 'المفتاحُ غيرُ صالحٍ — افتحِ الإعداداتِ وأدخِلْ مفتاحًا صحيحًا'
            : 'تعذّر التحويل — اتأكد من الاتصال';
          /* ٦٫٠٣٫١٠: كان الشريطُ يبقى معلَّقًا على «⏳ يجري…» فلا يعرفُ المستخدمُ أنّ الأمرَ انتهى */
          var barF = document.getElementById('suggestBar');
          if (barF) barF.innerHTML = '<span class="suggest-hint">' + msg + '</span>';
          if (typeof window.toast === 'function') window.toast(msg);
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
    govern: govern,
    dialectEvidence: dialectEvidence,
    localRecast: localRecast,
    showKeySheet: showKeySheet,
    hasKey: function hasKey() {
      return hasAiKey();
    },
    saveKey: saveKey,
    clearKey: clearKey,
    requestFasih: requestFasih,
    sysPrompt: function () { return SYS_PROMPT; },
    undo: undo,
    canUndo: function canUndo() {
      return !!undoState;
    },
    isPasswordField: isPasswordField,
    maxChars: MAX_CHARS
  };
})();
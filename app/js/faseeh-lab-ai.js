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
   وضعِ بلا إنترنتِ في أيِّ نصٍّ يراهُ المستخدمُ، وإعادةٌ تلقائيةٌ عندَ عودةِ الصلاحيةِ.
   ===================================================================== */
(function () {
  'use strict';
  const ENDPOINT = 'https://text.pollinations.ai/openai';
  const MODEL = 'openai-fast';
  const TIMEOUT_MS = 20000;   /* مهلةُ الطلبِ الواحدِ (مواصفةُ المختبرِ) */
  const RETRIES = 2;          /* إعادةٌ تلقائيةٌ صامتةٌ مرّتينِ للفشلِ العامِّ */
  const CACHE_KEY = 'faseeh_lab_cache_v1';
  const MAX_WAIT_S = 90;      /* سقفُ الانتظارِ عندَ حدِّ الخدمةِ */
  let busyMode = null;        /* النمطُ الجاريُّ حاليًّا أو null */
  let lastFailed = null;      /* آخرُ نمطٍ فشلَ لإعادةِ المحاولةِ عندَ العودةِ */
  let chain = Promise.resolve(); /* (ب) طابورٌ واحدٌ: الطلباتُ واحدةٌ بعدَ واحدةٍ */

  const SYS = {
    irab: 'أنتَ نحويٌّ عربيٌّ خبيرٌ بمنهجِ السيبوي. حلِّلِ الجملةَ إعرابًا دقيقًا. أجِبْ بجسونٍ (JSON) وحدهِ بلا أيِّ شرحٍ خارجِه، بالصيغةِ: {"words":[{"word":"النصُّ كما وردَ","i3rab_type":"نوعُ الإعرابِ (مثل: فعلٌ ماضٍ مبنيٌّ على الفتح، فاعلٌ مرفوعٌ، مفعولٌ به منصوبٌ)","case_marker":"علامةُ الإعرابِ أو الحالُ الإعرابيُّ","reason":"السببُ الإعرابيُّ بإيجازٍ"}]}. مثالانِ ملزمانِ على الأسلوبِ نفسِهِ: «ذهب الطالبُ إلى المدرسةِ» → ذهب: فعلٌ ماضٍ مبنيٌّ على الفتحِ؛ الطالبُ: فاعلٌ مرفوعٌ؛ إلى: حرفُ جرٍّ؛ المدرسةِ: اسمٌ مجرورٌ. «سار القومُ إلى السوقِ» → سار: فعلٌ ماضٍ مبنيٌّ على الفتحِ؛ القومُ: فاعلٌ مرفوعٌ؛ إلى: حرفُ جرٍّ؛ السوقِ: اسمٌ مجرورٌ.',
    sarf: 'أنتَ صرفيٌّ عربيٌّ خبيرٌ. استخرجْ للجملةِ أو الكلمةِ المرسلةِ وزنَ كلِّ فعلٍ وجذرَهُ الحقيقيَّ وحالةَ الإعلالِ إنْ وُجدت. أجِبْ بجسونٍ وحده: {"root":"حروفُ الجذرِ مفصولةً بشرطاتٍ مثل: ج - و - ل","wazan":"الوزنُ الصرفيُّ مثل: فَعَلَ","illal":"نوعُ الإعلالِ إنْ وُجدَ وإلا السلسلةُ الفارغةُ (مثالٌ ملزمٌ: «جال» → الجذرُ (ج و ل) والوزنُ فَعَلَ معَ إعلالِ الواوِ ألفًا)"}. تنبيهٌ صرفيٌّ: الألفُ الطويلةُ في الفعلِ الأجوفِ مقلبةٌ عنْ واوٍ أو ياءٍ أصليَّينِ — مثل: جال من جَوَلَ، ونام من نَوَمَ، وباع من بَيَعَ — فلا تُعَدُّ حرفًا من الجذرِ؛ وحروفُ الجذرِ هي الأصليةُ الصحيحةُ فقط.',
    fasih: 'أنتَ محرِّرٌ لغويٌّ عربيٌّ خبيرٌ بالفصحى وباللهجاتِ (المصريةُ والشاميةُ والخليجيةُ). حوِّلِ النصَّ إلى عربيةٍ فصحى سليمةٍ طبيعيةٍ تحفظُ المعنى: كتابةً همزةَ القطعِ في موضعِها، وأداةَ الاستفهامِ أولَ الجملةِ، والطلبَ بصيغةِ «أريدُ أنْ + الفعلُ المضارعُ المنصوبُ»، و«إلى» قبلَ المكان. أجِبْ بجسونٍ وحده: {"corrected":"النصُّ الفصيحُ وحدَهُ"} وإنْ كانَ النصُّ فصيحًا سليمًا فأعِدْهُ كما هو.'
  };

  /* ---------- (أ) الكاش المحلي: النمط + النص → النتيجة، فورًا بلا طلبٍ ---------- */
  function loadCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function cacheKey(mode, text) { return mode + '::' + String(text || '').trim(); }
  function cachePut(k, v) {
    try {
      const c = loadCache();
      const ks = Object.keys(c);
      if (ks.length > 80) delete c[ks[0]]; /* كاشٌ محدودٌ يُنزَحُ الأقدمُ */
      c[k] = v;
      localStorage.setItem(CACHE_KEY, JSON.stringify(c));
    } catch (e) {}
  }

  function postJSON(text, sysKey) {
    return new Promise(function (resolve, reject) {
      const bodyStr = JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: SYS[sysKey] },
          { role: 'user', content: text }
        ],
        max_tokens: 800,
        temperature: 0.15
      });
      let done = false;
      const finish = (fn, v) => { if (!done) { done = true; fn(v); } };
      if (window.AndroidBridge && typeof window.AndroidBridge.cloudPost === 'function') {
        const reqId = 'lab_' + Date.now() + '_' + Math.floor(Math.random() * 1e6);
        const prev = window.__onNativeCloudPost;
        window.__onNativeCloudPost = function (rid, ok, status, resp) {
          if (rid === reqId) finish(resolve, { ok, status, body: resp || '', retryAfter: '' });
          else if (prev) { try { prev(rid, ok, status, resp); } catch (e) {} }
        };
        try { window.AndroidBridge.cloudPost(reqId, ENDPOINT, '{}', bodyStr); }
        catch (e) { finish(reject, e); }
        setTimeout(() => finish(reject, new Error('timeout')), TIMEOUT_MS);
        return;
      }
      const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      const timer = setTimeout(() => { if (ctrl) { try { ctrl.abort(); } catch (e) {} } finish(reject, new Error('timeout')); }, TIMEOUT_MS);
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: bodyStr, signal: ctrl ? ctrl.signal : undefined })
        .then(r => r.text().then(t => {
          clearTimeout(timer);
          /* (ج) Retry-After إن كان متاحًا في المتصفح */
          let ra = '';
          try { ra = (r.headers && r.headers.get) ? (r.headers.get('retry-after') || '') : ''; } catch (e) {}
          finish(resolve, { ok: r.ok, status: r.status, body: t, retryAfter: ra });
        }))
        .catch(e => { clearTimeout(timer); finish(reject, e); });
    });
  }

  function stripFence(t) {
    let x = String(t == null ? '' : t).trim();
    x = x.replace(/^```[a-zA-Z]*\s*/, '').replace(/```\s*$/, '').trim();
    return x;
  }
  function tryParse(t) { try { return JSON.parse(t); } catch (e) { return null; } }

  /* بنودُ المالكِ ٥٫٢٧٫٢: الخدمةُ تردُّ بغلافِ OpenAI (choices[0].message.content نصًّا) —
     فنُفكُّ الغلافَ أولًا ثم نقرأُ جسونَ النتيجةِ من داخلِه، ويبقى المسارُ القديمُ
     سليمًا لو جاءَ الجسونُ مباشرةً، والنصُّ الخامُ يعودُ إلى attempt */
  function unwrapBody(body) {
    let t = stripFence(body);
    let j = tryParse(t);
    let content = null;
    if (j && j.choices && j.choices[0] && j.choices[0].message && typeof j.choices[0].message.content === 'string') {
      content = stripFence(j.choices[0].message.content);
      j = tryParse(content);
      if (!j) { const a = content.indexOf('{'), b = content.lastIndexOf('}'); if (a >= 0 && b > a) j = tryParse(content.slice(a, b + 1)); }
    }
    if (!j) { const a = t.indexOf('{'), b = t.lastIndexOf('}'); if (a >= 0 && b > a) j = tryParse(t.slice(a, b + 1)); }
    return { j, content, raw: t };
  }

  /* (ج) قراءةُ مدةِ الانتظارِ عندَ حدِّ الخدمةِ: Retry-After ثم نصُّ الردِّ ثم الافتراضيُّ المعلَنُ ٤٥ث */
  function parseWaitSeconds(body, retryAfter) {
    const ra = String(retryAfter || '').trim();
    if (ra && /^\d+$/.test(ra)) return parseInt(ra, 10) || 0;
    if (ra && parseFloat(ra)) return Math.ceil(parseFloat(ra));
    const t = String(body || '');
    let m = t.match(/retry\s*after\s*(\d+)/i);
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

  const BTN = { sarf: '#labSarfBtn', irab: '#labIrabBtn', fasih: '#labFasihBtn' };
  /* (د) الزرُّ العاملُ وحدَهُ يتغيّرُ ويتعطَّلُ — الأزرارُ الأخرى باقيةٌ صالحةٌ للاستعمالِ */
  function setBtn(mode, label, disabled) {
    const b = document.querySelector(BTN[mode]);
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

  function failLine() {
    const out = document.getElementById('labOutput');
    if (out) out.innerHTML = '<div class="lab-fail">تعذّر التحليل، أعد المحاولة</div>';
    if (busyMode) setBtn(busyMode, '', false);
    lastFailed = busyMode; busyMode = null;
  }


  /* ١٧٥: لا يُعرَضُ إعرابٌ ولا وزنٌ غيرُ متحقَّقٍ منه — رسالةُ حقيقةٍ فقط، بلا زرٍّ ولا وعدٍ */
  function unverifiedMsg(mode) {
    const out = document.getElementById('labOutput');
    if (!out) return;
    out.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'lab-fail';
    box.textContent = mode === 'irab'
      ? 'الإعراب غير متاح في هذه النسخة.'
      : 'الميزان والجذر غير متاحين في هذه النسخة.';
    out.appendChild(box);
  }
  function render(mode, j) {
    const out = document.getElementById('labOutput');
    if (!out) return;
    if (mode === 'irab') { unverifiedMsg('irab', ''); return; }
    if (mode === 'irab' && j && Array.isArray(j.words) && j.words.length) {
      out.innerHTML = '<div class="lab-title">الإعرابُ كلمةً كلمة</div>' + j.words.map(w =>
        '<div class="lab-word"><b class="lw"></b><div class="lr"><span></span><i></i></div></div>').join('');
      const cards = out.querySelectorAll('.lab-word');
      j.words.forEach((w, i) => {
        if (!cards[i]) return;
        cards[i].querySelector('.lw').textContent = w.word || '';
        cards[i].querySelector('.lr span').textContent = w.i3rab_type || '';
        cards[i].querySelector('.lr i').textContent = [w.case_marker, w.reason].filter(Boolean).join(' — ');
      });
      return;
    }
    if (mode === 'sarf') { unverifiedMsg('sarf', ''); return; }
    if (mode === 'sarf' && j && (j.root || j.wazan)) {
      out.innerHTML = '<div class="lab-title">الميزانُ والجذرُ</div>' +
        '<div class="lab-row"><b>الجذر:</b> <span class="lr-root"></span></div>' +
        '<div class="lab-row"><b>الوزن:</b> <span class="lr-wazan"></span></div>' +
        '<div class="lab-row" style="display:none" id="labIllalRow"><b>الإعلال:</b> <span class="lr-illal"></span></div>';
      out.querySelector('.lr-root').textContent = j.root || '';
      out.querySelector('.lr-wazan').textContent = j.wazan || '';
      if (j.illal) { out.querySelector('#labIllalRow').style.display = ''; out.querySelector('.lr-illal').textContent = j.illal; }
      return;
    }
    if (mode === 'fasih' && j && j.corrected) {
      out.innerHTML = '<div class="lab-title">النصُّ الفصيحُ</div><div class="lab-fasih"></div>';
      out.querySelector('.lab-fasih').textContent = j.corrected;
      return;
    }
    failLine();
  }

  /* محاولةٌ واحدةٌ: نجاحٌ بنتيجةٍ، أو انتظارٌ (٤٠٢/٤٢٩)، أو فشلٌ صامتٌ يُعادُ */
  function attempt(mode, text) {
    return postJSON(text, mode).then(function (res) {
      if (res.ok) {
        const u = unwrapBody(res.body);
        if (u.j) return { j: u.j };
        /* (٢) نصٌّ خامٌ بلا جسونٍ: «فصح» يقبلُ النصَّ الفصيحَ مباشرةً من المحتوى أو الجسمِ، وغيرُهُ يُعادُ */
        if (mode === 'fasih') {
          const txt = u.content ? u.content.replace(/^["'«»“”]+/, '').replace(/["'«»“”]+$/, '').trim()
                                : (/"choices"/.test(u.raw) ? '' : u.raw);
          if (txt) return { j: { corrected: txt } };
        }
        return { j: null };
      }
      if (res.status === 402 || res.status === 429) return { wait: parseWaitSeconds(res.body, res.retryAfter) };
      return { j: null };
    }).catch(() => ({ j: null }));
  }

  function run(mode) {
    /* ١٧٥: لا نداءَ ولا عرضَ لإعرابٍ أو وزنٍ غيرِ متحقَّقٍ منه — والبوّابةُ العامّةُ لا تُستعمَلُ لهما */
    if (mode === 'irab' || mode === 'sarf') { unverifiedMsg(mode); return; }
    const inp = document.getElementById('labInput');
    if (!inp) return;
    const text = String(inp.value || '').trim();
    if (!text) { if (window.toast) toast('اكتبْ كلمةً أو جملةً أولًا'); return; }
    const ck = cacheKey(mode, text);
    const cached = loadCache()[ck];
    if (cached) { render(mode, cached); return; } /* (أ) النتيجةُ من الكاشِ فورًا بلا طلبٍ */
    const wasBusy = !!busyMode;
    busyMode = busyMode || mode;
    if (!wasBusy && busyMode === mode) setBtn(mode, '⏳ جارٍ التحليل…', true);
    const out = document.getElementById('labOutput');
    if (out && busyMode === mode) out.innerHTML = '<div class="lab-wait">جارٍ التحليل…</div>';
    /* (ب) الطلبُ يدخلُ الطابورَ الواحدَ فتتسلسلُ الطلباتُ ولا تُتزامنُ */
    chain = chain.then(function () {
      return (function go(n, waitedOnce) {
        return attempt(mode, text).then(function (r) {
          if (r && r.j) {
            cachePut(ck, r.j);
            if (busyMode === mode) { setBtn(mode, '', false); busyMode = null; }
            render(mode, r.j);
            return;
          }
          if (r && r.wait && !waitedOnce) {
            /* (ج) انتظارُ المدةِ المعلَنةِ وإعادةٌ واحدةٌ */
            const w = Math.max(1, Math.min(MAX_WAIT_S, r.wait));
            if (busyMode === mode) setBtn(mode, '⏳ الانتظارُ ' + w + 'ث…', true);
            return new Promise(function (res) { setTimeout(res, w * 1000); }).then(function () { return go(0, true); });
          }
          if (n < RETRIES) return go(n + 1, waitedOnce);
          failLine();
        });
      })(0, false);
    });
    chain = chain.catch(function () {});
  }

  /* إعادةٌ تلقائيةٌ عندَ عودةِ الصلاحيةِ إن كانتِ الشاشةُ الرئيسيةُ مفتوحةً — بلا أيِّ رسالةٍ عن الشبكةِ */
  window.addEventListener('online', function () {
    if (!lastFailed || busyMode) return;
    const home = document.getElementById('screen-home');
    if (home && home.classList.contains('active')) { const m = lastFailed; lastFailed = null; run(m); }
  });

  function wire() {
    const b1 = document.getElementById('labSarfBtn');
    const b2 = document.getElementById('labIrabBtn');
    const b3 = document.getElementById('labFasihBtn');
    if (b1) b1.addEventListener('click', () => run('sarf'));
    if (b2) b2.addEventListener('click', () => run('irab'));
    if (b3) b3.addEventListener('click', () => run('fasih'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();

  window.FaseehLabAI = { run, isBusy: () => !!busyMode, cacheKey, parseWaitSeconds };
})();

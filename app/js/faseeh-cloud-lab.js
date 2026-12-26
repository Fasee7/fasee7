/* =====================================================================
   فصيح ٦٫٥ — ٢٥٠: مسارٌ سحابيٌّ واحدٌ للتلاتة
   «فصِّحْ وارتقِ» و«إعرابُ الجملة» و«الميزانُ والجذر» — كلُّهم ينادونَ المزوّدَ مباشرةً.
   لا محرّكَ محليًّا في أيِّ واحدٍ منهم: قرارُ المالكِ (٢٥ ديسمبر ٢٠٢٦) أنَّ التفصيحَ
   والصرفَ والنحوَ سحابيٌّ فقط، والمحلّيُّ باقٍ للبنكِ والألعابِ والتصحيح.
   فشلٌ واحدٌ، رسالةٌ واحدة، سبينرٌ ومهلةٌ ٣٠ ثانية.
   ===================================================================== */
(function () {
  'use strict';

  var FAIL = 'تعذّر التحويل — اتأكد من الاتصال';
  var KEY_LINE = 'أضف مفتاحك من الإعدادات ← «الذكاء الاصطناعي» لتشتغل الخدمة.';

  /* ٢٥٣: تصحيحٌ آليٌّ بعدَ الردِّ — علاماتٌ داخليةٌ ظهرت للطالب وأخطاءٌ إملائيةٌ متكرّرة.
     التشكيلُ يُتسامَحُ فيه داخلَ النمطِ، ولا يُمسَحُ من النصِّ نفسِه. */
  var POST = [
    [/(^|\s)(OK|FIXED|UNSURE)\s*[:：]\s*/gi, '$1'],
    /* ٢٥٨: القاعدتان القديمتان كانتا بتمسحوا الدال من «الازدحام» فيطلّعوا «الازحام» (عيب ٣٨).
       ٢٥٩: يرجع الدال اللي اتشالت بس. «الزحام» و«زحام» كلمتين سليمتين وممنوع يتلمسوا،
       والشدّة على الزاي بتتشال قبل إدخال الدال عشان ما تطلعش «الازدِّحام». */
    [/زّ([\u064B-\u0652]*)حام/g, 'ز$1حام'],
    [/ز([\u064B-\u0650\u0652])ّ([\u064B-\u0652]*)حام/g, 'ز$1$2حام'],
    [/الاز([\u064B-\u0652]*)حام/g, 'الازد$1حام'],
    [/(^|[^\u0621-\u064A])از([\u064B-\u0652]*)حام/g, '$1ازد$2حام'],
    [/للغا[\u064B-\u0652]*ي[\u064B-\u0652]*ه/g, 'للغاية'],
    [/(^|\s)الي(?=\s|$)/g, '$1إلى'],
    [/(^|\s)متي(?=\s|$)/g, '$1متى'],
    [/(^|\s)حتي(?=\s|$)/g, '$1حتى']
  ];
  function postFix(t) {
    var x = String(t == null ? '' : t);
    for (var i = 0; i < POST.length; i++) x = x.replace(POST[i][0], POST[i][1]);
    return x.replace(/\s{2,}/g, ' ').trim();
  }
  function esc(x) {
    return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function failHtml() {
    return '<div class="lab-fail" style="color:var(--red,#B3261E);font-weight:900;">' + esc(FAIL) + '</div>';
  }
  /* ٢٦٤: رسالةٌ لكلِّ نوعِ فشلٍ — كانت الحصّةُ المنتهيةُ والمفتاحُ المرفوضُ والشبكةُ المقطوعةُ
     كلُّها تقولُ «تعذّر التحويل — اتأكد من الاتصال»، فيجرّبُ المستخدمُ ما لا ينفع. */
  var FAIL_MSG = {
    limit: 'انتهت حصّتُك اليوميّةُ من المفتاحِ المجّانيّ، فارجِعْ غدًا.',
    badkey: 'المفتاحُ غيرُ مقبول، فراجِعْه في الإعدادات.',
    network: 'لا يوجد اتصالٌ بالشبكة.',
    timeout: 'تأخّرَ المزوّدُ، فأعِدِ المحاولة.',
    busy: 'المزوّدُ مشغولٌ، فأعِدِ المحاولةَ بعد قليل.',
    http: 'ردَّ المزوّدُ بخطأ، فأعِدِ المحاولةَ بعد قليل.',
    model: 'المزوّدُ مشغولٌ، فأعِدِ المحاولةَ بعد قليل.'
  };
  function failFor(r) {
    var k = r && r.kind;
    var msg = FAIL_MSG[k] || FAIL;
    /* ٤٠٢/٤٢٩ قد تكون مهلةَ دقيقةٍ لا حصّةَ يوم: لو المزوّد حدّد انتظارًا قصيرًا نقولُه بصراحة
       بدلِ ما نقولَ «ترجع بكرة» وهو يقدر يجرّب بعد ثوانٍ. */
    if (k === 'limit' && r && r.wait && r.wait <= 300) {
      var _w = Math.round(r.wait);
      msg = 'المزوّدُ مشغولٌ الآن، فأعِدِ المحاولةَ بعد ' + (typeof window.arNum === 'function' ? window.arNum(_w) : _w) + ' ثانية.';
    }
    return '<div class="lab-fail" style="color:var(--red,#B3261E);font-weight:900;">' + esc(msg) + '</div>';
  }
  function keyHtml() {
    return '<div class="lab-fail" style="color:var(--red,#B3261E);font-weight:900;">' + esc(KEY_LINE) + '</div>';
  }
  function waitHtml() {
    return '<div class="lab-wait"><span class="lab-spin" aria-hidden="true"></span> ⏳ جارٍ التحليل…</div>';
  }

  /* جسونٌ قد يصلُ داخلَ نصٍّ أو مسوَّرًا بـ``` — نستخرجُ أوّلَ كائنٍ صالح */
  function parseJson(t) {
    var s = String(t || '');
    var a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a < 0 || b <= a) return null;
    try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
  }

  function sysFor(mode) {
    try {
      if (mode === 'fasih') {
        var A = window.FaseehFasihAI;
        return (A && typeof A.sysPrompt === 'function') ? A.sysPrompt() : '';
      }
      var L = window.FaseehLabAI;
      if (L && L.prompts && L.prompts[mode]) return L.prompts[mode];
    } catch (e) {}
    return '';
  }

  function renderFasih(out, text) {
    out.innerHTML = '<div class="lab-ok">' + esc(postFix(text)) + '</div>';
  }
  function renderIrab(out, text) {
    var j = parseJson(text);
    if (j && Array.isArray(j.words) && j.words.length) {
      var rows = j.words.map(function (w) {
        var head = w.word ? '<b>' + esc(w.word) + ':</b> ' : '';
        var body = [w.i3rab_type, w.case_marker, w.reason].filter(Boolean).join(' — ');
        return '<div>• ' + head + esc(body || '') + '</div>';
      }).join('');
      out.innerHTML = '<div style="font-size:11.5px;color:var(--muted);margin-bottom:4px;">🔎 تحليل — راجِعْه مع معلّمك.</div>' + rows;
      return;
    }
    if (text && String(text).trim()) {
      out.innerHTML = '<div class="lab-ok">' + esc(String(text).trim()) + '</div>';
      return;
    }
    out.innerHTML = failHtml();
  }
  function renderSarf(out, text) {
    var j = parseJson(text);
    if (j && (j.root || j.wazan || j.illal)) {
      var h = '<div class="lab-title">الميزانُ والجذرُ</div>' +
        '<div class="lab-row"><b>الجذر:</b> <span>' + esc(j.root || '—') + '</span></div>' +
        '<div class="lab-row"><b>الوزن:</b> <span>' + esc(j.wazan || '—') + '</span></div>';
      if (j.illal) h += '<div class="lab-row"><b>الإعلال:</b> <span>' + esc(j.illal) + '</span></div>';
      out.innerHTML = h;
      return;
    }
    if (text && String(text).trim()) {
      out.innerHTML = '<div class="lab-ok">' + esc(String(text).trim()) + '</div>';
      return;
    }
    out.innerHTML = failHtml();
  }

  /* المسارُ الواحدُ: كلُّ زرٍّ من التلاتة يمرُّ من هنا */
  function run(mode, text, outEl) {
    var out = outEl || document.getElementById('labOutput');
    if (!out) return;
    var A = window.FaseehFasihAI, P = window.FaseehAIProviders;
    if (!A || !P || typeof P.request !== 'function') { out.innerHTML = failHtml(); return; }
    /* ٦) الموافقةُ تبقى: كلُّ تحويلٍ يبعتُ النصَّ لطرفٍ ثالث */
    try {
      if (typeof A.hasConsent === 'function' && !A.hasConsent()) {
        out.innerHTML = '<div style="color:var(--muted);font-weight:800;">موافقةٌ مطلوبةٌ قبلَ إرسالِ النصِّ إلى مزوّدٍ خارجيّ.</div>';
        if (typeof A.showConsentSheet === 'function') A.showConsentSheet(function (ok) { if (ok) run(mode, text, out); });
        return;
      }
    } catch (e) {}
    /* ٢) بلا مفتاح: شاشةُ «أضف مفتاحك» — لا محاولةَ محليّةً ولا مزوّدَ مجّانيًّا */
    try {
      var _hk = (typeof A.hasKey === 'function') ? A.hasKey() : (typeof A.hasAiKey === 'function' ? A.hasAiKey() : true);
      if (!_hk) {
        out.innerHTML = keyHtml();
        if (typeof A.showKeySheet === 'function') A.showKeySheet(function (ok) { if (ok) run(mode, text, out); });
        return;
      }
    } catch (e) {}

    var sys = sysFor(mode);
    if (!sys) { out.innerHTML = failHtml(); return; }

    /* ٥) سبينر ومهلةٌ ٣٠ ثانية (السقفُ في طبقةِ المزوّدين) */
    out.innerHTML = waitHtml();
    var done = false;
    function finish(html) { if (done) return; done = true; out.innerHTML = html; }

    var t = setTimeout(function () { finish(failHtml()); }, 30000);
    P.request(sys, text).then(function (r) {
      clearTimeout(t);
      if (!r || !r.ok) { finish(failFor(r)); return; }
      var _raw = String(typeof r.text === 'string' ? r.text : (r.data && (r.data.text || '') || '')).trim();
      /* ٢٥٣: النموذجُ قال UNSURE ⟹ يُعادُ النصُّ كما هو، ولا يُلوَّثُ بتصحيحٍ لم يتأكَّدْ منه */
      if (/^\s*UNSURE\s*[:：]/i.test(_raw)) { finish('<div class="lab-ok">' + esc(text) + '</div>'); return; }
      var txt = postFix(_raw);
      if (!txt) { finish(failHtml()); return; }
      /* ٤) حارسٌ خفيفٌ: البترُ والفراغُ وتضاربُ الضميرِ فقط */
      if (/^[\s.،؛]*$/.test(txt)) { finish(failHtml()); return; }
      if (/س?[أا][\u0621-\u064A]{2,}ني(?=[\s.،؛؟!]|$)/.test(txt) && /^سأ/.test(txt.replace(/^\S*\s*/, ''))) { finish(failHtml()); return; }
      if (mode === 'fasih') renderFasih(out, txt);
      else if (mode === 'irab') renderIrab(out, txt);
      else renderSarf(out, txt);
      finish(out.innerHTML);
    }).catch(function () { clearTimeout(t); finish(failFor({ kind: 'network' })); });
  }

  window.FaseehCloudLab = { run: run, FAIL: FAIL, sysFor: sysFor, postFix: postFix };
})();

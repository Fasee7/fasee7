/* ١٠٣ — إصلاحاتُ عدسة المستخدمين: بنكُ الطوارئ، والوصول، والحوارات، وبوّابةُ الحساب.
   يعملُ مبكرًا قبلَ أيّ مستهلكٍ للبنك، ويكملُ بعدَ الإقلاع. */
(function () {
  'use strict';
  var stats = { before: 0, after: 0, droppedNoShahid: 0, droppedLevel: 0, droppedKids: 0, level: '' };
  window.__emergencyFilterStats = stats;

  /* ---------- (٣) ترشيحُ بنكِ الطوارئِ بالمستوى وحذفُ ما يذكرُ شاهدًا بلا شاهد ---------- */
  var LEVEL_NAMES = {
    /* ١٧٠: كانَ لا مدخلَ للأطفالِ فـallowed=null فكان فلترُ الطوارئِ يُبقي كلَّ الأقسامِ
       (أقسامَ الكبار) في جلسةِ الطفل. */
    'أطفال': ['الأطفال', 'أطفال', 'kids'],
    'ناشئ': ['الناشئة', 'ناشئ', 'الناشئ'],
    'شباب': ['الشباب', 'شباب'],
    'محب': ['محبو اللغة', 'محب', 'المهتمون باللغة'],
    'متخصص': ['المتخصصون', 'المتخصصون والمعلمون', 'متخصص']
  };
  function currentLevelId() {
    try { if (window.FaseehBankRemote && FaseehBankRemote.currentLevel) return String(FaseehBankRemote.currentLevel() || ''); } catch (e) {}
    try { return String(localStorage.getItem('faseeh_level_v1') || localStorage.getItem('faseeh_bank_level_v1') || localStorage.getItem('faseeh_level') || ''); } catch (e) { return ''; }
  }
  function mentionsShahidWithoutOne(r) {
    if (!r) return false;
    if (r.shahid || r.shahid_text || r.verse || r.bayt) return false;
    var t = String(r.prompt || '') + ' ' + String(r.question || '');
    var sec = String(r.section || r.sci || r._sci || '');
    /* ١٠٧: مطابقةٌ بحدودِ الكلمةِ لا بالاحتواء — «العُقول» و«بيتِه» و«يقول» ليست «قولًا» ولا «بيتًا».
       واستثناءُ «البيت» في أسئلةِ العَروض. واقتباسُ قرآنٍ (﴿) أو نصٍّ أطولَ من ٢٠ حرفًا يوجبُ شاهدًا. */
    /* ١٠٧: الاقتباسُ القرآنيُّ (﴿) وحدَه يوجبُ شاهدًا؛ أمّا «…» فهو موضوعُ السؤالِ نفسُه (ما المشبهُ في قولنا «…»؟) */
    var QUOTED = /﴿/.test(t);
    if (QUOTED) return true;
    var WORD = /(?:^|[^\p{L}\p{M}])(?:بيت|أبيات|قول|قصيد|مطلع|شاهد)(?![\p{L}\p{M}])/u;
    if (!WORD.test(t)) return false;
    if (sec === 'arud' && !/(?:^|[^\p{L}\p{M}])(?:قول|قصيد|مطلع)(?![\p{L}\p{M}])/u.test(t)) return false;
    return true;
  }
  function filterEmergency(rows) {
    if (!Array.isArray(rows)) return rows;
    stats.before = rows.length;
    var lvl = currentLevelId();
    var allowed = LEVEL_NAMES[lvl] || null;
    var out = rows.filter(function (r) {
      /* بنكُ الطوارئِ يُسنَدُ مباشرةً (index.html:4137 وrestoreEmergency) فيتجاوزُ تحويلَ
         الحزمِ r.source = r.src (faseeh-bank-loader.js:224) — وكان سطرُ «المصدر» لا يظهرُ أبدًا
         لصفٍّ مصدرُه موجود. التحويلُ هنا يغطّي المسارين معًا. */
      if (r && r.source == null && r.src != null) r.source = r.src;
      /* ١٧٠: عزلٌ على مستوى البيانات: جلسةُ الطفلِ لا ترى إلا أقسامَ الأطفالِ الخمسة */
      /* ٢٥٣: العزلُ لا يعملُ إلّا وجلسةُ الطفلِ قائمةٌ فعلًا (كان lvl يُقرأ قبل كتابةِ المستوى) */
      if (lvl === 'أطفال' && window.FaseehBankRemote && typeof window.FaseehBankRemote.currentLevel === 'function' && window.FaseehBankRemote.currentLevel() === 'أطفال' && r && String(r.section || '').indexOf('kid_') !== 0) { stats.droppedLevel++; return false; }
      /* ٢٨٣: أقسامُ الأطفالِ لا تدخُلُ إلّا في مستوى الأطفال — كان تسريبُ ٧٠٤ صفوفٍ
         من kid_* إلى الشبابِ والمحبِّ والمتخصصينَ يخالفُ فصلَ قسمِ الأطفالِ عن المحتوى الكبير. */
      if (lvl !== 'أطفال' && r && String(r.section || r._sci || r.sci || '').indexOf('kid_') === 0) { stats.droppedKids = (stats.droppedKids || 0) + 1; return false; }
      if (mentionsShahidWithoutOne(r)) { stats.droppedNoShahid++; return false; }
      /* ١٧٠: أُلغيَ ترشيحُ المستوى عن بنكِ الطوارئ. كانَ يُبقي ٤٨ صفًّا فقط لجلسةِ «ناشئ»
         فيبقى البنكُ شبهَ فارغٍ ويرتدُّ المحرِّكُ إلى المولِّدِ بأسئلةٍ بلا مصدر. وضعُ الطوارئ
         مؤقّتٌ (ثوانٍ قبلَ الحزمة)، والأولى أن يجدَ الطالبُ صفوفًا من البنكِ أيًّا كان مستواها.
         الترشيحُ يعودُ مع الحزمةِ نفسِها. (عزلُ الأطفالِ أدناه يبقى: أمانٌ لا ترشيح.) */
      return true;
    });
    stats.after = out.length; stats.level = lvl;
    try { window.__emergencyFilterReady = true; } catch (e) {}
    return out;
  }
  /* ١٠٨: الحزمةُ المحزومةُ موجودة ⟶ لا طلبَ بيانٍ ولا حزمةٍ من الشبكةِ عندَ الإقلاع */
  function markBundledPack() {
    try {
      var P = window.FASEEH_BANK_COUNTS && window.FASEEH_BANK_COUNTS.packs || [];
      for (var i = 0; i < P.length; i++) {
        if (P[i] && P[i].file === 'bank-nashia.json.gz') { window.__FASEEH_BUNDLED_PACK = P[i]; return; }
      }
    } catch (e) {}
  }
  markBundledPack();
  document.addEventListener('DOMContentLoaded', markBundledPack);
  setTimeout(markBundledPack, 300);
  setTimeout(markBundledPack, 1500);
  var _bank = null;
  try {
    Object.defineProperty(window, 'FASEEH_EMERGENCY_BANK', {
      configurable: true,
      get: function () { return _bank; },
      set: function (v) { _bank = filterEmergency(v); }
    });
  } catch (e) {}

  /* ---------- (٨) حوارٌ واحدٌ في الوقتِ الواحد + (٤) دورُ الحوارِ وحبسُ التركيز ---------- */
  var OVERLAY_SEL = '.v5-overlay, .account603-dialog, .st2-ov, .onboard-overlay, .modal-overlay';
  /* ١٠٩: .v5-overlay موضعُه fixed فـoffsetParent دائمًا null — كان الفلترُ يُسقِطُ كلَّ حوارٍ فعليّ */
  function overlays() { return [].slice.call(document.querySelectorAll(OVERLAY_SEL)).filter(function (o) { return o.getClientRects().length > 0; }); }
  function labelOf(ov) {
    var h = ov.querySelector('h1,h2,h3,h4,[role="heading"],.v5-title,.about-hero b,.st2-title,.g-prompt-text');
    if (h && h.textContent.trim()) {
      if (!h.id) h.id = 'dlgT_' + Math.random().toString(36).slice(2, 8);
      return h.id;
    }
    return '';
  }
  function addSkip(ov) {
    if (ov.querySelector('.a11y-skip')) return;
    var b = document.createElement('button');
    b.className = 'a11y-skip';
    b.type = 'button';
    b.textContent = 'تخطّي إلى المحتوى';
    b.setAttribute('aria-label', 'تخطّي إلى المحتوى الرئيسي');
    /* ١٠٩: زرُّ التخطّي مخفيٌّ بصريًّا حتى يُركَّز عليه — كان يغطّي نصَّ الحوار */
    b.style.cssText = 'position:absolute;inset-inline-start:8px;top:-60px;z-index:9;min-height:44px;min-width:48px;padding:8px 12px;border-radius:12px;border:1px solid #2A342D;background:#0F3B2C;color:#fff;font:inherit;font-size:12.5px;font-weight:800;transition:top .15s;';
    b.addEventListener('focus', function () { b.style.top = '8px'; });
    b.addEventListener('blur', function () { b.style.top = '-60px'; });
    b.addEventListener('click', function () {
      var main = document.querySelector('main, #screen-home, section.screen:not([style*="none"])');
      if (main) { main.setAttribute('tabindex', '-1'); main.focus(); }
    });
    if (getComputedStyle(ov).position === 'static') ov.style.position = 'relative';
    ov.appendChild(b);
  }
  function trapFocus(ov) {
    if (ov.__trap) return;
    ov.__trap = true;
    ov.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = [].slice.call(ov.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  var openOrder = new WeakMap(), openSeq = 0;
  function decorate() {
    var list = overlays();
    list.forEach(function (ov) {
      if (!openOrder.has(ov)) openOrder.set(ov, ++openSeq);
      if (!ov.getAttribute('role')) ov.setAttribute('role', 'dialog');
      if (!ov.hasAttribute('aria-modal')) ov.setAttribute('aria-modal', 'true');
      var lb = labelOf(ov);
      if (lb && !ov.getAttribute('aria-labelledby')) ov.setAttribute('aria-labelledby', lb);
      /* ٢٢٠: ورقةٌ بلا عنوانٍ ظاهرٍ لا تبقى بلا اسم — تُسمّى من أوّلِ سطرٍ فيها */
      if (!ov.getAttribute('aria-labelledby') && !ov.getAttribute('aria-label')) {
        var _t = String(ov.textContent || '').replace(/\s+/g, ' ').trim();
        ov.setAttribute('aria-label', _t ? _t.slice(0, 40) : 'حوار');
      }
      addSkip(ov);
      trapFocus(ov);
    });
    /* ١٠٩: حوارٌ واحدٌ فعلًا — الأحدثُ يبقى، والأقدمُ يُعزَل بـaria-hidden و inert (لا يُخفى بالحذف) */
    if (list.length > 1) {
      list.sort(function (a, b) { return (openOrder.get(a) || 0) - (openOrder.get(b) || 0); });
      var top = list[list.length - 1];
      list.forEach(function (ov) {
        if (ov === top) {
          try { ov.inert = false; } catch (e) {}
          ov.removeAttribute('aria-hidden');
          return;
        }
        ov.setAttribute('aria-hidden', 'true');
        try { ov.inert = true; } catch (e) {}
      });
    }
    /* (٤) اسمٌ مقروءٌ لكلِّ زرٍّ أيقونيٍّ ولكلِّ حقلٍ بلا نصّ */
    /* ١٢٤: كانَ كلُّ زرٍّ أيقونيٍّ يُسمّى title || id || 'زرّ'، فيُقرأُ زرُّ الإغلاقِ «زرّ، زر».
       صارَ الرمزُ نفسُه يُترجَمُ إلى اسمِه قبلَ السقوطِ إلى «زرّ». */
    var SYM = { '✕': 'إغلاق', '✖️': 'إغلاق', '✖': 'إغلاق', '☀️': 'الوضعُ النهاريّ', '🌙': 'الوضعُ الداكن',
      '⚙': 'الإعدادات', '⚙️': 'الإعدادات', '🎵': 'الموسيقى', '🔊': 'الصوت', '🔇': 'كتمُ الصوت',
      'ℹ️': 'عن التطبيق', '👤': 'الحساب', '←': 'السابق', '→': 'التالي', '➡️': 'التالي',
      '🔄': 'إعادة', '🏠': 'الرئيسية', '⭐': 'المفضّلة', '📤': 'مشاركة', '🔍': 'بحث', '🎤': 'الميكروفون' };
    [].slice.call(document.querySelectorAll('button')).forEach(function (b) {
      var txt = (b.textContent || '').trim();
      if (b.getAttribute('aria-label') && b.getAttribute('aria-label') !== 'زرّ') return;
      /* ٢٢٢: مفتاحُ اللوحةِ لا يُسمّى «زرّ» — له اسمُه من الحرفِ أو الرقم */
      if (b.classList && b.classList.contains('kb-key')) return;
      if (txt.length > 1 && !SYM[txt]) return;
      var t = b.getAttribute('title') || SYM[txt] || (b.classList.contains('v5-close') ? 'إغلاق' : '') || b.id || 'زرّ';
      b.setAttribute('aria-label', t);
    });
    var ci = document.getElementById('convInput');
    if (ci && !ci.getAttribute('aria-label')) { ci.setAttribute('aria-label', 'حقلُ الرسالة — اكتبْ أو اسألْ'); ci.setAttribute('placeholder', ci.getAttribute('placeholder') || 'اكتب رسالتك'); }
    var sb = document.getElementById('convSendBtn');
    if (sb && !sb.getAttribute('aria-label')) sb.setAttribute('aria-label', 'إرسالُ الرسالة');
    var mb = document.getElementById('convMicBtn');
    if (mb && !mb.getAttribute('aria-label')) mb.setAttribute('aria-label', 'التحدّثُ بالصوت');
  }
  /* ١٠٩: زرُّ تخطٍّ عامٌّ في المستند — لا يعتمدُ على فتحِ حوار */
  function addGlobalSkip() {
    if (document.querySelector('.a11y-skip-global')) return;
    var b = document.createElement('button');
    b.className = 'a11y-skip a11y-skip-global';
    b.type = 'button';
    b.textContent = 'تخطّي إلى المحتوى';
    b.setAttribute('aria-label', 'تخطّي إلى المحتوى الرئيسي');
    b.style.cssText = 'position:fixed;top:-60px;inset-inline-start:8px;z-index:9999;min-height:44px;padding:10px 14px;border-radius:12px;border:1px solid #2A342D;background:#0F3B2C;color:#fff;font:inherit;font-size:12.5px;font-weight:800;transition:top .15s;';
    b.addEventListener('focus', function () { b.style.top = '8px'; });
    b.addEventListener('blur', function () { b.style.top = '-60px'; });
    b.addEventListener('click', function () {
      var main = document.querySelector('.screen:not([style*="none"]) main, main, #screen-home');
      if (main) { main.setAttribute('tabindex', '-1'); main.focus(); }
    });
    document.body.appendChild(b);
  }
  var pending = null;
  function schedule() { if (pending) return; pending = setTimeout(function () { pending = null; try { addGlobalSkip(); decorate(); } catch (e) {} }, 120); }
  try {
    var mo = new MutationObserver(schedule);
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule); else schedule();

  /* ---------- (٥) بوّابةُ الحساب: زرُّ «لاحقًا» يُبنى داخل makeDialog نفسِه (faseeh-account-v603) ---------- */
  /* ١٠٩: أُزيل الحقنُ الخارجيُّ — كان يُنتج زرَّينِ لـ«لاحقًا» في النافذةِ الواحدة */
  /* ١٠٩: أُزيل hideEmptyReminder — كان يقيس قبل التخطيط فيُخفي مفتاحًا يعمل، ويترك لافتته وحدها */
  /* ١٠٦: «ما إعرابُ الفاعلِ في جملةِ ذهبَ الطالبُ؟» — النموذجُ كان يُعيد تركيبَ الجملةِ ويُعرِبُ لفظَ السؤال.
     نُعيدُ صياغةَ الطلبِ قبلَ الإرسالِ صراحةً: أعرِبْ كلماتِ جملةِ المتعلّمِ وحدَها، ولفظُ الوظيفةِ ليس كلمةً منها. */
  /* ٢٦٢: كان بيكتب الطلبَ المُعادَ صياغتَه فوق نصِّ حماده في الخانة، فسؤالُه بيضيع
     وعلامةُ استفهامِه بتتشال من اللي هو شايفُه. الصح: الخانة تفضل زي ما كتب،
     والتعديلُ يقعُ على الطلبِ المرسَلِ وحدَه — للضغطِ على الإرسالِ وللـEnter سوا. */
  function irabRequest(v) {
    /* ٢٦٣: المطابقةُ تتسامحُ مع الهمزةِ والتشكيلِ: «إعراب» و«إعرابُ» و«اعراب» كلُّها تُطابِق. */
    var m = String(v == null ? '' : v).trim().match(/^(?:ما\s+)?[أإآا]عراب[\u064B-\u0652\u0670]*\s+([^\s،,]+)\s+في\s+(?:جملة|الجملة)\s*[:：]?\s*(.+)$/);
    if (!m) return '';
    var word = m[1].replace(/[«»"']/g, '');
    var sent = m[2].replace(/[؟?]\s*$/, '').trim();
    return 'الجملةُ التي كتبتُها أنا: «' + sent + '». أعرِبْ كلماتِ هذه الجملةِ وحدَها كلمةً كلمةً (نوعَها وموقعَها وحكمَها وعلامةَ إعرابِها)، '
      + 'ولا تُعرِبْ لفظَ «' + word + '» فهو اسمُ الوظيفةِ في سؤالي وليس كلمةً من الجملة. واذكُرْ كلَّ كلماتِ الجملةِ بلا استثناء.';
  }
  function wrapHandleAnswer() {
    if (window.__irabWrapped || typeof window.handleAnswer !== 'function') return false;
    var orig = window.handleAnswer;
    window.handleAnswer = function (txt) {
      var req = irabRequest(txt);
      return orig.call(this, req || txt);
    };
    window.__irabWrapped = true;
    return true;
  }
  window.__irabRequest = irabRequest; /* خطّافُ الاختبارِ فقط — يُستعمل في سكربتِ القياس */
  if (!wrapHandleAnswer()) {
    document.addEventListener('DOMContentLoaded', wrapHandleAnswer);
    setTimeout(wrapHandleAnswer, 800);
    setTimeout(wrapHandleAnswer, 2500);
  }
  })();

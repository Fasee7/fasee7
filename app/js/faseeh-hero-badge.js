/* فصيح ٦٫٥ — ١٢٤: شارةُ الرأسِ تقولُ الحالَ الحقيقيَّ لا الحالَ المتمنّى.
   كانت تقولُ «ذكاءٌ اصطناعيٌّ مُتّصلٌ» والجهازُ بلا شبكةٍ ولا مفتاح.
   ١٢٨: (٣) وكلُّ نصٍّ على الرئيسيةِ يُرسَلُ من الحالِ نفسِه — لا «متّصل» والجهازُ بلا شبكة. */
(function () {
  'use strict';
  function hasKey() {
    try {
      if (window.FaseehAIProviders && typeof window.FaseehAIProviders.keyOf === 'function' && window.FaseehAIProviders.keyOf('gemini')) return true;
      return !!String(localStorage.getItem('faseeh_gemini_key') || '').trim();
    } catch (e) {
      return false;
    }
  }
  function online() {
    try { return navigator.onLine !== false; } catch (e) { return true; }
  }
  /* نصُّ الرئيسيةِ لكلِّ حال: [العنوان، الشرح] — والحالُ الافتراضيّةُ هي المحرّكُ المدمج */
  var HOME = {
    'offline': ['المحادثةُ الحيّة (محرِّكٌ مدمجٌ)', 'معلّمٌ يعملُ على جهازِك؛ يعرف توجّهك وينمّيه ويصوّبك بلطف'],
    'bad-key': ['المحادثةُ الحيّة (محرِّكٌ مدمجٌ)', 'المفتاحُ غيرُ صالح — والمعلّمُ يعملُ على جهازِك الآن؛ يعرف توجّهك وينمّيه ويصوّبك بلطف'],
    'online-key': ['المحادثةُ الحيّة (مُتّصلٌ + مدمجٌ)', 'معلّمُ ذكاءٍ اصطناعيٍّ مُتّصلٌ يعرف توجّهك وينمّيه ويصوّبك بلطف'],
    'online-nokey': ['المحادثةُ الحيّة (محرِّكٌ مدمجٌ)', 'معلّمٌ يعملُ على جهازِك؛ والذكاءُ الاصطناعيُّ يحتاجُ مفتاحًا من الإعدادات (🔑)']
  };
  function paintHome(state) {
    var pair = HOME[state] || HOME.offline;
    var t = document.getElementById('homeLiveTitle');
    var d = document.getElementById('homeLiveDesc');
    var g = document.getElementById('personaGenTitle');
    var chip = document.getElementById('hdrAiChip');
    if (chip) {
      chip.textContent = state === 'offline' ? '🧠 مدمج'
        : state === 'bad-key' ? 'المفتاح غير صالح'
          : state === 'online-key' ? '🌐 متّصل' : '🌐 عند الطلب';
      chip.setAttribute('data-ai-state', state);
    }
    if (t) { t.textContent = pair[0]; t.setAttribute('data-ai-state', state); }
    if (d) { d.textContent = pair[1]; d.setAttribute('data-ai-state', state); }
    if (g) {
      g.textContent = (state === 'offline' || state === 'bad-key')
        ? '🔄 مركزُ التحديثِ والتوليدِ الذكيّ'
        : '🔄 مركزُ التحديثِ والتوليدِ الذكيّ (مُتّصلٌ)';
      g.setAttribute('data-ai-state', state);
    }
  }
  function paint() {
    var el = document.getElementById('heroAiBadge');
    var lead = document.getElementById('heroAiLead');
    var setLead = function (t) { if (lead) lead.textContent = t; };
    var net = online(), key = hasKey(), bad = false;
    try { bad = !!window.FASEEH_KEY_BAD; } catch (e) { bad = false; }
    /* ١٣٣: بلا شبكةٍ يُقالُ «بلا شبكة» ولو كان المفتاحُ خاطئًا — الأصدقُ أوّلًا */
    var state = !net ? 'offline' : (bad ? 'bad-key' : (key ? 'online-key' : 'online-nokey'));
    paintHome(state);
    if (!el) return;
    if (state === 'bad-key') {
      /* ١٢٥ (B-01): ردُّ 401/403 يُحوِّلُ الشارةَ إلى «المفتاحُ غيرُ صالح» ويبقى حتى يُصلَح */
      el.textContent = 'المفتاحُ غيرُ صالح — افتحِ الإعدادات';
      el.setAttribute('data-ai-state', 'bad-key');
      setLead('المفتاحُ غيرُ صالحٌ');
      return;
    }
    if (state === 'offline') {
      el.textContent = '🧠 محرِّكٌ مدمجٌ فقط (بلا شبكة)';
      el.setAttribute('data-ai-state', 'offline');
      setLead('محرِّكٌ مدمجٌ فقط');
    } else if (state === 'online-key') {
      el.textContent = '🌐 ذكاء اصطناعي مُتّصلٌ + محرِّكٌ مدمجٌ';
      el.setAttribute('data-ai-state', 'online-key');
      setLead('ذكاء اصطناعي مُتّصلٌ ومدمجٌ');
    } else {
      el.textContent = '🧠 محرِّكٌ مدمجٌ يعملُ بلا مفتاح — والذكاءُ يحتاجُ مفتاحًا';
      el.setAttribute('data-ai-state', 'online-nokey');
      setLead('محرِّكٌ مدمجٌ بلا مفتاح · الذكاءُ يحتاجُ مفتاحًا');
    }
  }
  window.faseehPaintHeroBadge = paint;
  /* ٢٨١r: إيقافٌ صريحٌ عندَ الإخفاءِ وإعادةٌ عندَ الظهور */
  var timer = null;
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }
  function start() {
    try { paint(); } catch (e) {}
    try {
      window.addEventListener('online', paint);
      window.addEventListener('offline', paint);
    } catch (e) {}
    if (timer) return;
    timer = setInterval(function () { try { paint(); } catch (e) {} }, 20000);
  }
  function onVisibility() {
    if (document.hidden || document.visibilityState === 'hidden') stop(); else start();
  }
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', stop);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* فصيح ٦٫٥ — ١٣٢: سطرُ الفشلِ الواحد.
   كلُّ نصٍّ يقولُ «أعِدِ المحاولة» يُكتَبُ في عنصرٍ ثابتٍ ومعَه زرُّ إعادةٍ حقيقيّ،
   بدلَ توستٍ يختفي قبلَ أن يُقرأ. */
(function () {
  'use strict';
  function retryLine(el, text, fn, label) {
    if (!el) return null;
    var old = el.querySelector ? el.querySelector('.faseeh-retry-line') : null;
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var box = document.createElement('div');
    box.className = 'faseeh-retry-line';
    box.style.cssText = 'margin:7px 0 0;padding:8px 10px;border-radius:10px;background:rgba(140,59,46,.10);border:1px solid rgba(140,59,46,.35);font-family:inherit;';
    var p = document.createElement('div');
    p.style.cssText = 'font-size:12px;font-weight:800;line-height:1.7;color:#8C3B2E;';
    p.textContent = String(text || 'تعذّر التحليل، أعد المحاولة.');
    box.appendChild(p);
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'faseeh-retry-btn';
    b.textContent = label || 'أعِدِ المحاولة';
    b.style.cssText = 'display:block;margin:7px 0 0;padding:8px 14px;border:0;border-radius:10px;background:#0e4632;color:#fff;font-family:inherit;font-weight:900;font-size:12.5px;cursor:pointer;';
    b.addEventListener('click', function () {
      if (b.disabled) return;
      b.disabled = true;
      b.textContent = '…';
      try { fn(); } catch (e) {}
      setTimeout(function () {
        if (b.isConnected) { b.disabled = false; b.textContent = label || 'أعِدِ المحاولة'; }
      }, 2500);
    });
    box.appendChild(b);
    el.appendChild(box);
    return b;
  }
  window.FaseehRetryLine = retryLine;
})();

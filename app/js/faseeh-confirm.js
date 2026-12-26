/* فصيح ٦٫٥ — ١٢٢: ورقةُ تأكيدٍ داخليةٌ بدل window.confirm
   العلّة: WebView في التطبيقِ لا يُعرِّفُ onJsConfirm، فيردُّ الافتراضي false ويُرجَعُ صامتًا
   فلا يحذفُ زرُّ «حذف» شيئًا. هذه الورقةُ لا تعتمدُ على أيِّ جسرٍ ولا على أيِّ صنفِ CSS خارجيّ. */
(function () {
  'use strict';

  function build(opts) {
    var ov = document.createElement('div');
    ov.className = 'v5-overlay';
    ov.setAttribute('data-faseeh-confirm', '1');
    ov.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:100050;background:rgba(10,20,15,.55);display:flex;align-items:flex-end;justify-content:center;';
    var sh = document.createElement('div');
    sh.className = 'v5-sheet';
    sh.style.cssText = 'width:100%;max-width:520px;background:var(--paper,#FFFDF6);border-radius:18px 18px 0 0;padding:18px 16px 20px;box-shadow:0 -8px 30px rgba(0,0,0,.28);font-family:inherit;direction:rtl;';
    var h = document.createElement('div');
    h.style.cssText = 'font-size:15px;font-weight:900;color:var(--green-900,#123B2A);margin-bottom:8px;line-height:1.7;';
    h.textContent = opts.title || 'تأكيد';
    var p = document.createElement('div');
    p.style.cssText = 'font-size:13px;line-height:1.9;color:var(--ink,#23302A);margin-bottom:14px;';
    p.textContent = opts.message || '';
    var row = document.createElement('div');
    /* ١٣٣: لا gap (Chrome 84+) — هامشٌ بين الزرَّين */
    row.style.cssText = 'display:flex;';
    var cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.style.cssText = 'margin-inline-end:8px;flex:1;padding:12px;border-radius:12px;border:1px solid #D8DCD6;background:#fff;font-family:inherit;font-size:13px;font-weight:800;color:#23302A;cursor:pointer;';
    cancel.textContent = opts.cancelText || 'إلغاء';
    var ok = document.createElement('button');
    ok.type = 'button';
    ok.style.cssText = 'flex:1;padding:12px;border-radius:12px;border:0;background:var(--red,#B3261E);color:#fff;font-family:inherit;font-size:13px;font-weight:900;cursor:pointer;';
    ok.textContent = opts.okText || 'تأكيد';
    row.appendChild(cancel);
    row.appendChild(ok);
    sh.appendChild(h);
    sh.appendChild(p);
    sh.appendChild(row);
    ov.appendChild(sh);
    document.body.appendChild(ov);
    return { ov: ov, ok: ok, cancel: cancel };
  }

  /* faseehConfirm(نصُّ الرسالة, دالّةُ التأكيد, {title, okText, cancelText}) */
  window.faseehConfirm = function (message, onYes, opts) {
    opts = opts || {};
    var ui = build({ title: opts.title || 'تأكيد', message: message, okText: opts.okText, cancelText: opts.cancelText });
    var done = false;
    function close() {
      if (done) return;
      done = true;
      try { ui.ov.remove(); } catch (e) {}
    }
    ui.ok.addEventListener('click', function () {
      close();
      try { if (typeof onYes === 'function') onYes(); } catch (e) {}
    });
    ui.cancel.addEventListener('click', close);
    ui.ov.addEventListener('click', function (e) {
      if (e.target === ui.ov) close();
    });
    return ui.ov;
  };
  /* faseehAlert(نصّ, {title, okText, cancelText, onDone}) — لا زرَّ إلغاءٍ فيها إلّا إغلاقًا */
  window.faseehAlert = function (message, opts) {
    opts = opts || {};
    return window.faseehConfirm(message, opts.onDone || null, {
      title: opts.title || 'تنبيه',
      okText: opts.okText || 'حسنًا',
      cancelText: opts.cancelText || 'إغلاق'
    });
  };
})();

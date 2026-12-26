/* =====================================================================
   فصيح — مُلتقِطُ الأخطاء (٦٫٤)
   الغرض: لا خطأَ صامت. كلُّ استثناءٍ غيرِ متوقَّعٍ يُسجَّل في حلقةٍ محليّةٍ
   (آخر ٢٠ خطأً، بلا شبكة) ويُعرَض شريطٌ صغيرٌ للمستخدم يذكُر نوعَ الخطأ،
   بدلَ أن يتجمّد التطبيقُ بلا سببٍ ظاهر.
   لا يُرسَل شيءٌ من هنا إلى أيّ جهة.
   ===================================================================== */
(function () {
  'use strict';
  var KEY = 'faseeh_errlog_v1';
  var MAX = 20;
  var lastShown = 0;

  function read() {
    try {
      var a = JSON.parse(window.localStorage.getItem(KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) {
      return [];
    }
  }
  function write(list) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX)));
    } catch (e) {}
  }
  function clean(v) {
    var s = '';
    try {
      s = String(v == null ? '' : (v.message || v));
    } catch (e) {
      s = 'unknown';
    }
    return s.replace(/\s+/g, ' ').slice(0, 160);
  }
  function banner(msg) {
    var now = Date.now();
    if (now - lastShown < 10000) return;
    lastShown = now;
    try {
      var old = document.getElementById('faseehErrBanner');
      if (old) old.remove();
      var d = document.createElement('div');
      d.id = 'faseehErrBanner';
      d.setAttribute('dir', 'rtl');
      d.style.cssText = 'position:fixed;top:8px;left:8px;right:8px;z-index:2147483000;background:#7a1f1f;color:#fff;' +
        'font:600 12.5px/1.5 system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;padding:9px 34px 9px 12px;' +
        'border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.35)';
      d.textContent = '⚠️ خطأٌ غيرُ متوقَّع: ' + msg;
      var x = document.createElement('button');
      x.type = 'button';
      x.textContent = '✕';
      x.setAttribute('aria-label', 'إغلاق');
      x.style.cssText = 'position:absolute;top:4px;left:6px;background:transparent;border:0;color:#fff;font-size:16px;line-height:1;padding:4px;cursor:pointer';
      x.onclick = function () {
        try {
          d.remove();
        } catch (e) {}
      };
      d.appendChild(x);
      (document.body || document.documentElement).appendChild(d);
      setTimeout(function () {
        try {
          d.remove();
        } catch (e) {}
      }, 12000);
    } catch (e) {}
  }
  function log(err, where, silent) {
    var entry = {
      at: new Date().toISOString(),
      where: String(where || ''),
      msg: clean(err)
    };
    var list = read();
    list.push(entry);
    write(list);
    try {
      if (window.console && console.warn) console.warn('[faseeh]', entry.where, entry.msg);
    } catch (e) {}
    if (!silent) banner((entry.where ? entry.where + ': ' : '') + entry.msg);
  }
  window.faseehLogError = log;
  window.faseehErrorLog = function () {
    return read();
  };
  window.addEventListener('error', function (ev) {
    log(ev && (ev.error || ev.message), 'window', false);
  });
  window.addEventListener('unhandledrejection', function (ev) {
    log(ev && ev.reason, 'promise', false);
  });
})();

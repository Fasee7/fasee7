/* فصيح — قياس نقرات التحميل
 *
 * ما يفعله: يرسل حدثًا واحدًا إلى عدّاد GoatCounter عند نقر أي رابط ينتهي بـ .apk
 * (أو .APK، أو .apk?x=1) — أيًّا كان اسم الملف أو موضعه في الصفحة أو نصّه.
 * لهذا يبقى صالحًا بعد تحديث الصفحة إلى ٦٫٠٠ واستبدال اسم ملف الـAPK.
 *
 * ما لا يحتويه: لا مفتاح، ولا رمز سري، ولا كلمة سر، ولا توكن.
 * معرّف الموقع (اسم حساب GoatCounter) مذكور مرّةً واحدة في index.html، وهو معرّف
 * عامّ لا يصلح لقراءة البيانات؛ لوحة الأرقام محميّة بحساب GoatCounter نفسه.
 */
(function () {
  'use strict';

  // اسم الحدث كما يظهر في لوحة الأرقام. لا يبدأ بشرطة مائلة (شرط GoatCounter).
  var EVENT_NAME = 'download-apk';

  var pending = null; // نقرة وقعت قبل أن يُحمَّل count.js

  function apkFile(a) {
    if (!a || !a.getAttribute) return null;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#') return null;
    var path = href;
    try { path = new URL(href, location.href).pathname; } catch (e) { /* متصفّح قديم */ }
    if (!/\.apk$/i.test(path)) return null;
    var file = path.split('/').pop();
    try { file = decodeURIComponent(file); } catch (e) { /* تجاهل */ }
    return file || 'apk';
  }

  function fire(a, file) {
    var gc = window.goatcounter;
    if (!gc || typeof gc.count !== 'function') { pending = { a: a, file: file }; return; }
    var label = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
    gc.count({
      path: EVENT_NAME,
      title: file + (label ? ' — ' + label : ''),
      event: true
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    var file = apkFile(a);
    if (file) fire(a, file);
  }, true); // طور الالتقاط: يسبق أي معالج آخر ولا يمنع الانتقال إلى الملف

  // إن وقعت النقرة قبل تحميل count.js، نرسلها عند اكتمال تحميل الصفحة.
  window.addEventListener('load', function () {
    if (!pending) return;
    var p = pending; pending = null;
    fire(p.a, p.file);
  });
})();

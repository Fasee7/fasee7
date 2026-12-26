/* فصيح ٦٫٠٣٫٩ — أسماءُ الأزرارِ لقارئِ الشاشة (TalkBack)
   كانت سبعةٌ فقط من سبعين زرًّا لها aria-label، فيقرأُ القارئُ «🌙» و«🎵».
   هذه الوحدةُ تُسمّي كلَّ زرٍّ لا نصَّ عربيًّا مقروءًا فيه، بوظيفتِه، أو بعنوانِ شاشتِه.
   ES5 خالص. */
(function () {
  'use strict';

  var MAP = {
    '🌙': 'الوضعُ الداكن',
    '☀️': 'الوضعُ النهاريّ',
    '🎵': 'الموسيقى',
    '🎶': 'الموسيقى',
    '🔊': 'الصوت',
    '🔇': 'كتمُ الصوت',
    'ℹ️': 'عن التطبيق',
    '👤': 'الحساب',
    '⚙️': 'الإعدادات',
    '⚙': 'الإعدادات',
    '✕': 'إغلاق',
    '✖️': 'إغلاق',
    '←': 'السابق',
    '➡': 'التالي',
    '←': 'السابق',
    '➡️': 'التالي',
    '🔄': 'إعادة',
    '🏠': 'الرئيسية',
    '⭐': 'المفضّلة',
    '📤': 'مشاركة',
    '⬇️': 'تنزيل',
    '⬆️': 'رفع',
    '🔍': 'بحث',
    '➕': 'إضافة',
    '➖': 'إنقاص',
    '🗑️': 'حذف',
    '❤️': 'إعجاب',
    '🔔': 'التنبيهات',
    '📊': 'الإحصاءات',
    '🏆': 'الجوائز',
    '📖': 'القراءة',
    '▶️': 'تشغيل',
    '⏸️': 'إيقافٌ مؤقّت',
    '⏹️': 'إيقاف',
    '🎤': 'الميكروفون',
    '🌐': 'اللغة',
    '📅': 'التاريخ'
  };

  /* هل النصُّ كلُّه رموزٌ بلا حرفٍ مقروء؟ */
  function isIconOnly(t) {
    if (!t) return false;
    var s = t.replace(/[\u200f\u200e\s]/g, '');
    if (!s) return false;
    /* إن بقي حرفٌ عربيٌّ أو لاتينيٌّ أو رقمٌ فالنصُّ مقروءٌ بالفعل */
    if (/[\u0621-\u064Aa-zA-Z0-9\u0660-\u0669]/.test(s)) return false;
    return true;
  }
  function nearestTitle(btn) {
    var node = btn,
      depth = 0;
    while (node && depth < 6) {
      var h = null;
      try {
        h = node.querySelector ? node.querySelector('.screen-head h2, h1, h2, h3') : null;
      } catch (e) {}
      if (h && h.textContent && h.textContent.trim()) return h.textContent.trim();
      node = node.parentNode;
      depth++;
    }
    return '';
  }
  function labelOne(btn) {
    if (!btn || btn.nodeType !== 1) return;
    if (btn.getAttribute('aria-label') || btn.getAttribute('title')) return;
    var t = (btn.textContent || '').trim();
    /* ٢٢٢: مفاتيحُ اللوحةِ لها اسمُها الصريحُ («حرف ض» · «رقم ٥») — لا تُسمّى «زرّ» */
    try { if (btn.classList && btn.classList.contains('kb-key')) return; } catch (e) {}
    if (!isIconOnly(t)) return;
    var key = t.replace(/\uFE0F/g, '');
    var lbl = MAP[t] || MAP[key];
    if (!lbl) {
      var title = nearestTitle(btn);
      lbl = title ? 'زرٌّ في ' + title : 'زرّ';
    }
    try {
      btn.setAttribute('aria-label', lbl);
    } catch (e) {}
  }
  function labelAll() {
    var list;
    try {
      list = document.querySelectorAll('button, [role="button"], a[href]');
    } catch (e) {
      return;
    }
    for (var i = 0; i < list.length; i++) labelOne(list[i]);
  }
  var timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      labelAll();
    }, 250);
  }
  function start() {
    labelAll();
    try {
      var mo = new MutationObserver(schedule);
      mo.observe(document.body, {
        childList: true,
        subtree: true
      });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);else start();
  /* ١٠٩: أزرارٌ أيقونيّةٌ كان لها title وحدَه — الاسمُ المقروءُ يُثبَّت هنا */
  function labelExtras() {
    var map = {
      '[data-k="emoji"]': 'لوحةُ الرموزِ التعبيريّة',
      '[data-k="symbols"]': 'لوحةُ الرموزِ والعلامات',
      '#cloudModeToggle': 'تبديلُ وضعِ المحادثة',
      '#convMicBtn': 'التحدّثُ بالصوت',
      '#convSendBtn': 'إرسالُ الرسالة'
    };
    Object.keys(map).forEach(function (sel) {
      [].slice.call(document.querySelectorAll(sel)).forEach(function (el) {
        if (!el.getAttribute('aria-label') || el.getAttribute('aria-label') === el.getAttribute('title')) el.setAttribute('aria-label', map[sel]);
      });
    });
  }
  var _labelAll = labelAll;
  labelAll = function () { _labelAll(); labelExtras(); };
  window.FaseehA11y = {
    labelAll: labelAll,
    isIconOnly: isIconOnly
  };
})();
/* ============================================================
   فصيح — عدّاداتٌ محليّةٌ حقيقيّةٌ لشاشةِ «إحصائي» — ٦٫٠٢ (١٧ ديسمبر)
   لا شبكةَ ولا إرسال: كلُّ رقمٍ يُحفَظُ في الجهازِ ويُقرأُ منهُ.
   مفتاحٌ خاصٌّ بها (faseeh_local_stats_v2) حتى لا تُزاحِمَ إحصاءَ القراءةِ
   في index.html ولا وحدةَ القياسِ الاختياريّة.
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'faseeh_local_stats_v2';
  /* ١٢٢: عدّادٌ واحدٌ للجهازِ كلِّه كان يخلطُ حسابين؛ صارَ لكلِّ حسابٍ عدّادُه، مع تبنّي القديمِ مرّةً */
  function accId() {
    try {
      var A = window.FaseehAccounts;
      var id = A && typeof A.activeId === 'function' ? A.activeId() : '';
      return id || 'guest';
    } catch (e) {
      return 'guest';
    }
  }
  function key() { return KEY + '_' + accId(); }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function blank() {
    return {
      day: today(),
      opens: 0,
      sessions: 0,
      q: 0,
      ok: 0,
      bySec: {},
      errors: 0
    };
  }
  function read() {
    try {
      var raw = localStorage.getItem(key());
      if (!raw) {
        try {
          var legacy = localStorage.getItem(KEY);
          if (legacy) {
            localStorage.setItem(key(), legacy);
            localStorage.removeItem(KEY);
            raw = legacy;
          }
        } catch (e0) {}
      }
      var s = JSON.parse(raw || '{}');
      if (!s || s.day !== today()) return blank();
      s.bySec = s.bySec || {};
      ['opens', 'sessions', 'q', 'ok', 'errors'].forEach(function (k) {
        if (!isFinite(s[k])) s[k] = 0;
      });
      return s;
    } catch (e) {
      return blank();
    }
  }
  function write(s) {
    try {
      localStorage.setItem(key(), JSON.stringify(s));
    } catch (e) {}
  }
  function bump(fn) {
    var s = read();
    try {
      fn(s);
    } catch (e) {}
    write(s);
    return s;
  }
  window.FaseehLocalStats = {
    get: read,
    open: function open() {
      return bump(function (s) {
        s.opens++;
      });
    },
    session: function session() {
      return bump(function (s) {
        s.sessions++;
      });
    },
    /* sec: مفتاحُ القسمِ (نحو، صرف…) — تُنادى مرّةً واحدةً لكلِّ سؤال */
    answer: function answer(sec, ok) {
      return bump(function (s) {
        s.q++;
        if (ok) s.ok++;
        else s.errors = (s.errors || 0) + 1; /* ١٠٩: الخطأُ كان لا يزيدُ عدّادَ الأخطاءِ فتتناقضُ الأرقام */
        var k = sec || 'mix';
        s.bySec[k] = s.bySec[k] || {
          q: 0,
          ok: 0
        };
        s.bySec[k].q++;
        if (ok) s.bySec[k].ok++;
      });
    },
    error: function error() {
      return bump(function (s) {
        s.errors++;
      });
    }
  };

  /* فتحُ التطبيقِ يُحسَبُ مرّةً في كلِّ تشغيل */
  try {
    window.FaseehLocalStats.open();
  } catch (e) {}
})();
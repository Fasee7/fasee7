/* =====================================================================
   فصيح ٦٫٠٣ — «بلاغاتي»: مرآةٌ محليّةٌ + قراءةٌ بمعرّفِ كلِّ بلاغ
   ---------------------------------------------------------------------
   القاعدة (قرارُ المالك): لا استعلامَ قائمةٍ على السحابةِ إطلاقًا — قواعدُ
   Firestore لا تسمحُ به. فالمخزنُ المحلّيُّ يحملُ معرّفاتِ بلاغاتِ صاحبِ
   الجهازِ (reportId + المسار + النوع + التاريخ)، وتُقرأُ كلُّ وثيقةٍ
   بمعرّفِها وحدَها عند فتحِ الشاشة.
   • المسارُ هو الإذن: reports603/{installId}/items/{reportId}
   • بلا اتصال: تُعرضُ القائمةُ من المخزنِ المحلِّيّ، ويُقالُ صراحةً إن
     الحالةَ لم تُحدَّث.
   • لا نسخةَ ثانيةً من نصِّ البلاغِ محلّيًّا: المعرّفاتُ وحدَها.
   ===================================================================== */
(function () {
  'use strict';

  if (window.FaseehMyReports) return;
  var LS = 'faseeh_myreports603';
  var MAX = 100;
  var LABEL = {
    unclear: 'السؤالُ غيرُ واضح',
    all_wrong: 'الخياراتُ كلُّها خطأ',
    answer_wrong: 'الجوابُ الصحيحُ خطأ',
    typo: 'خطأٌ إملائيٌّ أو في الضبط',
    other: 'أخرى'
  };
  function lsGet(k) {
    try {
      return window.localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }
  function lsSet(k, v) {
    try {
      window.localStorage.setItem(k, v);
    } catch (e) {}
  }
  function list() {
    var a = null;
    try {
      a = JSON.parse(lsGet(LS) || '[]');
    } catch (e) {
      a = [];
    }
    return Array.isArray(a) ? a.filter(function (x) {
      return x && x.path;
    }) : [];
  }
  function save(a) {
    try {
      lsSet(LS, JSON.stringify(a.slice(0, MAX)));
    } catch (e) {}
  }

  /* يُسجَّلُ بعد نجاحِ الإرسالِ فقط */
  function note(entry) {
    if (!entry || !entry.path || !entry.id) return;
    var a = list().filter(function (x) {
      return x.path !== entry.path;
    });
    a.unshift({
      id: entry.id,
      path: entry.path,
      type: entry.type || '',
      at: entry.at || Date.now(),
      question: entry.question || ''
    });
    save(a);
  }
  function cfg() {
    return window.FASEEH_FIREBASE || null;
  }
  function net() {
    return window.FaseehNet && window.FaseehNet.request ? window.FaseehNet : null;
  }
  function db() {
    var c = cfg();
    return 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(c.projectId) + '/databases/(default)/documents';
  }
  function arDate(ms) {
    try {
      var d = new Date(ms);
      return d.toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (e) {
      return '';
    }
  }
  function read(path) {
    var N = net();
    if (!N || !cfg()) return Promise.resolve({
      ok: false,
      error: 'net'
    });
    return N.request('GET', db() + '/' + path, {}, null).then(function (r) {
      if (r && r.ok) return {
        ok: true,
        doc: r.json()
      };
      if (r && r.status === 404) return {
        ok: false,
        error: 'gone'
      };
      return {
        ok: false,
        error: 'http'
      };
    }).catch(function () {
      return {
        ok: false,
        error: 'net'
      };
    });
  }
  function statusText(doc) {
    var f = doc && doc.fields || {};
    var st = f.status && f.status.stringValue || '';
    if (st === 'fixed') return 'عُدِّل السؤال. شكرًا لك.';
    if (st === 'rejected') return 'راجعه صاحب التطبيق ولم يُعدَّل.';
    if (st === 'seen') return 'وصل بلاغك وراجعه صاحب التطبيق.';
    return 'قيد المراجعة.';
  }
  function open() {
    if (document.getElementById('myreports603')) return;
    var rows = list();
    var ov = document.createElement('div');
    ov.id = 'myreports603';
    ov.className = 'v5-overlay';
    ov.dir = 'rtl';
    var body = rows.length ? rows.map(function (r, i) {
      return '<button type="button" class="v5-btn ghost mr603-row" data-i="' + i + '" style="display:block;width:100%;text-align:right;margin:6px 0;">' + '<span style="font-size:13.5px;">' + (LABEL[r.type] || 'بلاغ') + '</span>' + '<span style="font-size:11.5px;color:#5A6A60;display:block;">' + arDate(r.at) + '</span></button>';
    }).join('') : '<p class="sub">لم تُبلِغ عن سؤالٍ بعد. حين تُبلِغ يظهر البلاغ هنا.</p>';
    ov.innerHTML = '<div class="v5-sheet" style="max-width:440px;">' + '<button class="v5-close">✕</button>' + '<h2 style="margin:0 0 6px;">⚑ بلاغاتي</h2>' + '<div id="mr603list">' + body + '</div>' + '<div id="mr603detail" role="status" aria-live="polite" style="font-size:13px;line-height:1.9;color:#2E3A32;margin-top:8px;"></div>' + '<button class="v5-btn ghost" type="button" id="mr603Close" style="margin-top:8px;">إغلاق</button>' + '</div>';
    document.body.appendChild(ov);
    function close() {
      try {
        ov.remove();
      } catch (e) {}
    }
    ov.querySelector('.v5-close').addEventListener('click', close);
    ov.querySelector('#mr603Close').addEventListener('click', close);
    ov.addEventListener('click', function (e) {
      if (e.target === ov) close();
    });
    var detail = ov.querySelector('#mr603detail');
    ov.querySelectorAll('.mr603-row').forEach(function (b) {
      b.addEventListener('click', function () {
        var r = rows[Number(b.dataset.i)];
        if (!r) return;
        if (navigator.onLine === false) {
          detail.textContent = 'تعذّر تحديثُ حالةِ البلاغِ الآن.';
          return;
        }
        detail.textContent = 'جارٍ قراءة البلاغ…';
        read(r.path).then(function (res) {
          if (!ov.isConnected) return;
          if (res.ok) detail.textContent = (LABEL[r.type] || 'بلاغ') + ' — ' + statusText(res.doc);else if (res.error === 'gone') detail.textContent = 'لم يعد هذا البلاغ موجودًا.';else if (window.FaseehRetryLine) { detail.textContent = ''; window.FaseehRetryLine(detail, 'تعذّر قراءة البلاغ الآن. أعِدِ المحاولة.', function () { b.click(); }); }
          else detail.textContent = 'تعذّر قراءة البلاغ الآن.';
        });
      });
    });
  }
  window.FaseehMyReports = {
    open: open,
    note: note,
    list: list
  };
})();
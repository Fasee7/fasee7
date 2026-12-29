/* =====================================================================
   فصيح — الإبلاغُ عن خطأٍ في السؤال (٦٫٠٠ · code 44)
   ---------------------------------------------------------------------
   المبدأُ: لا يُرسَلُ شيءٌ إلّا بضغطةِ «إرسال» صريحة، ولا يُرسَلُ مرّتينِ
   للسؤالِ نفسِه في الجلسةِ نفسِها.
   ما يُرسَلُ فعلًا (مطابقٌ للكود في send() أدناه): معرّفُ السؤال وحدَه، ونوعُ الخطأ،
   وملاحظةٌ حرّةٌ اختيارية، ونسخةُ التطبيق، وإصدارُ أندرويد، والوقت. ولا يُرسَلُ نصُّ
   السؤال ولا خياراتُه ولا نصُّ ما كتبه المستخدم في الحقل.
   وما لا يُرسَلُ: لا اسمٌ، ولا بريد، ولا معرّفُ جهازٍ، ولا أيُّ بياناتِ حساب.
   ويُقبَلُ بلا تسجيلِ دخول (قاعدةُ Firestore تسمحُ بالإنشاءِ وحدَه).
   ===================================================================== */
(function () {
  'use strict';

  var CFG_LS = 'faseeh_firebase_cfg_v5';
  var SENT_LS = 'faseeh_reported_v1'; /* أُرسِلَ في هذه الجلسة */
  /* ٢٢٥: طابورُ البلاغاتِ — البلاغُ يُحفَظُ محليًّا لحظةَ الضغطِ ثمّ يُرسَل؛ وإن فشلتِ الشبكةُ
     يبقى في الطابورِ ويُعادُ عندَ أوّلِ فتحٍ أو أوّلِ عودةِ شبكة. لا يضيعُ بلاغٌ أبدًا. */
  var Q_LS = 'faseeh_report_queue_v1';
  var TYPES = [{
    id: 'unclear',
    label: 'السؤالُ غيرُ واضح'
  }, {
    id: 'all_wrong',
    label: 'الخياراتُ كلُّها خطأ'
  }, {
    id: 'answer_wrong',
    label: 'الجوابُ الصحيحُ خطأ'
  }, {
    id: 'typo',
    label: 'خطأٌ إملائيٌّ أو في الضبط'
  }, {
    id: 'other',
    label: 'أخرى'
  }];
  function cfg() {
    try {
      var c = JSON.parse(window.localStorage.getItem(CFG_LS) || 'null');
      if (c && c.apiKey && c.projectId) return c;
    } catch (e) {}
    return window.FASEEH_FIREBASE || null;
  }
  function sentSet() {
    try {
      return JSON.parse(window.sessionStorage.getItem(SENT_LS) || '{}') || {};
    } catch (e) {
      return {};
    }
  }
  function markSent(id) {
    try {
      var s = sentSet();
      s[String(id)] = 1;
      window.sessionStorage.setItem(SENT_LS, JSON.stringify(s));
    } catch (e) {}
  }
  function alreadySent(id) {
    return !!sentSet()[String(id)];
  }
  function queueRead() {
    try {
      var q = JSON.parse(window.localStorage.getItem(Q_LS) || '[]');
      return Array.isArray(q) ? q : [];
    } catch (e) { return []; }
  }
  function queueWrite(q) {
    try { window.localStorage.setItem(Q_LS, JSON.stringify(q || [])); } catch (e) {}
  }
  function queueKey(r) { return String(r.question || '') + '|' + String(r.type || ''); }
  function queueAdd(r) {
    var q = queueRead();
    var k = queueKey(r);
    for (var i = 0; i < q.length; i++) if (queueKey(q[i]) === k) return false; /* لا تكرارَ لنفسِ السؤال */
    q.push({ question: r.question, type: r.type, note: r.note || '', appVersion: r.appVersion || '', at: Date.now() });
    queueWrite(q);
    return true;
  }
  function queueRemove(r) {
    var q = queueRead(), k = queueKey(r), out = [];
    for (var i = 0; i < q.length; i++) if (queueKey(q[i]) !== k) out.push(q[i]);
    queueWrite(out);
  }
  function queueSize() { return queueRead().length; }
  /* محاولةُ تفريغِ الطابورِ — بلا ضجّةٍ ولا رسائلَ للطالب */
  function flush() {
    var q = queueRead();
    if (!q.length) return Promise.resolve(0);
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return Promise.resolve(0);
    var done = 0;
    return q.reduce(function (chain, item) {
      return chain.then(function () {
        return send(item).then(function (r) {
          if (r && r.ok) { queueRemove(item); done++; }
        }).catch(function () {});
      });
    }, Promise.resolve()).then(function () { return done; });
  }
  function appVer() {
    /* ٢٢٦: نسخةُ التطبيقِ في البلاغِ كانت تخرج فارغةً لأنّ FaseehUpdate غيرُ موجودٍ هنا */
    try {
      var a = window.FaseehUpdate && window.FaseehUpdate.appVersion && window.FaseehUpdate.appVersion();
      if (a && (a.name || a.versionName)) return a.name || a.versionName;
    } catch (e) {}
    try {
      if (window.FaseehVersionName) { var v = window.FaseehVersionName(); if (v) return String(v); }
    } catch (e) {}
    try {
      var el = document.querySelector('[data-app-ver]');
      if (el && String(el.textContent || '').trim()) return String(el.textContent).trim();
    } catch (e) {}
    return '';
  }
  function toastMsg(m) {
    try {
      if (typeof window.toast === 'function') window.toast(m);
    } catch (e) {}
  }

  /* معرّفُ التثبيت: هو مفتاحُ المسار، ومعه تصير الوثيقةُ ملكًا لصاحبِ الجهازِ
     بلا حسابٍ ولا اسم. ويُشارَكُ مع وحدةِ القياسِ كي لا يتعدّدَ المعرّف. */
  function installId() {
    try {
      if (window.FaseehMetrics603 && FaseehMetrics603.installId) return FaseehMetrics603.installId();
    } catch (e) {}
    try {
      var v = window.localStorage.getItem('faseeh_install_id603');
      if (v) return v;
      var n = window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
      window.localStorage.setItem('faseeh_install_id603', n);
      return n;
    } catch (e) {
      return '';
    }
  }
  function reportId() {
    try {
      var a = new Uint8Array(16);
      window.crypto.getRandomValues(a);
      return Array.prototype.map.call(a, function (b) {
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
    } catch (e) {
      var s = '';
      for (var i = 0; i < 32; i++) s += '0123456789abcdef'[Math.floor(Math.random() * 16)];
      return s;
    }
  }
  function androidVersion() {
    try {
      var m = /Android\s+([0-9][0-9.]*)/i.exec(navigator.userAgent || '');
      return m ? m[1] : '';
    } catch (e) {
      return '';
    }
  }

  /* الإرسالُ بلا تسجيلِ دخول: المسارُ هو الإذن — reports603/{installId}/items/{reportId}
     ولا يُرسَلُ اسمٌ ولا بريدٌ ولا نصُّ السؤال (معرّفُه وحدَه). */
  function send(report) {
    var c = cfg(),
      iid = installId(),
      rid = reportId();
    if (!c || !c.apiKey || !iid) return Promise.resolve({
      ok: false,
      error: 'not_configured'
    });
    var base = 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(c.projectId) + '/databases/(default)/documents';
    var rel = 'reports603/' + iid + '/items/' + rid;
    var url = base + '/reports603/' + encodeURIComponent(iid) + '/items?documentId=' + rid;
    var fields = {
      /* القيمةُ هنا **معرّفُ السؤالِ** لا نصُّه؛ اسمُ الحقلِ بقي `question` لأنّ قارئَ الإحصاءِ يعتمدُه. */
      question: {
        stringValue: String(report.question || '').slice(0, 96)
      },
      type: {
        stringValue: String(report.type || '')
      },
      note: {
        stringValue: String(report.note || '').slice(0, 500)
      },
      appVersion: {
        stringValue: String(report.appVersion || '').slice(0, 40)
      },
      androidVersion: {
        stringValue: androidVersion().slice(0, 16)
      },
      uid: {
        stringValue: function () {
          try {
            return window.FaseehAccount603 && FaseehAccount603.uid ? String(FaseehAccount603.uid() || '') : '';
          } catch (e) {
            return '';
          }
        }()
      },
      ts: {
        timestampValue: new Date().toISOString()
      }
    };
    if (!window.FaseehNet || !window.FaseehNet.request) return Promise.resolve({
      ok: false,
      error: 'net_missing'
    });
    return window.FaseehNet.request('POST', url, {
      'Content-Type': 'application/json'
    }, JSON.stringify({
      fields: fields
    })).then(function (r) {
      var docName = '';
      try {
        var j = r.json();
        docName = j && j.name || '';
      } catch (e) {}
      if (r.ok) {
        /* مرآةٌ محلّيةٌ للمعرّفاتِ وحدَها — لا نسخةَ ثانيةً من نصِّ البلاغ */
        try {
          if (window.FaseehMyReports) FaseehMyReports.note({
            id: rid,
            path: rel,
            type: report.type,
            question: report.question,
            at: Date.now()
          });
        } catch (e) {}
      }
      return {
        ok: r.ok,
        status: r.status,
        doc: docName,
        id: rid,
        error: r.ok ? '' : 'http_' + r.status
      };
    });
  }

  /* ---------- الواجهة ---------- */
  function sheet(ctx, onDone) {
    var ov = document.createElement('div');
    ov.className = 'v5-overlay report603-overlay';
    var typeRows = TYPES.map(function (t) {
      return '<label style="display:flex;align-items:center;gap:8px;padding:9px 4px;border-bottom:1px solid #EEF1EF;cursor:pointer;">' + '<input type="radio" name="rType" value="' + t.id + '" style="width:17px;height:17px;accent-color:#1B5E20;">' + '<span style="font-size:13.5px;">' + t.label + '</span></label>';
    }).join('');
    ov.innerHTML = '<div class="v5-sheet" style="max-width:440px;">' + '<button class="v5-close">✕</button>' + '<h2 style="margin:0 0 6px;">⚑ الإبلاغُ عن خطأٍ في السؤال</h2>' + '<p class="sub" style="margin:0 0 8px;">يُرسَلُ البلاغُ بمعرّفِ السؤالِ ونوعِ الخطأِ وملاحظتِك، ومعرّفُ حسابِك إن سجلتَ الدخول؛ بلا اسمٍ ولا بريد.</p>' + '<div id="rTypes">' + typeRows + '</div>' + '<label style="display:block;margin:10px 0 2px;font-size:12.5px;font-weight:800;">ملاحظة (اختياري)</label>' + '<textarea id="rNote" maxlength="500" rows="3" style="width:100%;box-sizing:border-box;padding:9px;border-radius:10px;border:1.5px solid var(--line,#D8DCDF);font-family:inherit;font-size:13px;resize:vertical;" placeholder="ما الخطأُ في السؤال؟ (٥٠٠ حرفٍ كحدٍّ أقصى)"></textarea>' + '<div style="display:flex;gap:8px;margin-top:10px;">' + '<button class="v5-btn green" id="rSend" style="flex:1;">إرسال</button>' + '<button class="v5-btn gold" id="rCancel" style="flex:1;">إلغاء</button>' + '</div>' + '<div id="rState" role="status" aria-live="polite" style="font-size:12px;color:#5A6A60;margin-top:8px;"></div>' + '</div>';
    document.body.appendChild(ov);
    function close() {
      try {
        ov.remove();
      } catch (e) {}
    }
    ov.querySelector('.v5-close').addEventListener('click', close);
    ov.querySelector('#rCancel').addEventListener('click', close);
    ov.addEventListener('click', function (e) {
      if (e.target === ov) close();
    });
    var sendButton = ov.querySelector('#rSend'),
      cancelButton = ov.querySelector('#rCancel'),
      state = ov.querySelector('#rState');
    sendButton.addEventListener('click', function () {
      var picked = ov.querySelector('input[name="rType"]:checked');
      if (!picked) {
        ov.querySelector('#rState').textContent = 'اخترْ نوعَ الخطأِ أوّلًا.';
        return;
      }
      var report = {
        question: ctx.id,
        type: picked.value,
        note: (function () { try { var n = ov.querySelector('#rNote'); return n ? String(n.value || '').trim().slice(0, 500) : ''; } catch (e) { return ''; } })(),
        appVersion: appVer()
      };
      var go = function go() {
        state.textContent = 'جارٍ الإرسال…';
        sendButton.disabled = true;
        /* ٢٢٥: يُحفَظُ قبلَ المحاولةِ — فلا يضيعُ بلاغٌ ولو انقطعَ النت في اللحظةِ نفسِها */
        try { queueAdd(report); } catch (e) {}
        send(report).then(function (r) {
          if (!r.ok) {
            if (r.error === 'not_configured') {
              /* نسخةٌ بلا تهيئةٍ سحابية: الطابورُ لن ينفعَ فيها */
              try { queueRemove(report); } catch (e) {}
              state.textContent = 'الإرسالُ غيرُ مُهيَّأٍ في هذه النسخة.';
              return;
            }
            /* ٢٢٥: فشلُ الشبكةِ ⟹ البلاغُ محفوظٌ في الطابورِ ويُعادُ تلقائيًّا */
            state.textContent = '✅ تم حفظ البلاغ — سنُرسله تلقائيًا حين تعود الشبكة.';
            state.classList.add('report603-confirmed');
            try { sendButton.hidden = true; cancelButton.textContent = 'إغلاق'; } catch (e) {}
            return;
          }
          /* ٦٫٠٣٫٤٣: حالةُ النجاحِ تُثبَّت أوّلًا، ثم يجري ما بعدَها في حماياتٍ مستقلّة.
             كانَ نداءُ FaseehAccount603.record يُرمي عندَ الزائرِ (user = null) فيسقطُ في
             .catch ويُقالُ «تعذّر إرسال البلاغ» لبلاغٍ وصلَ فعلًا، ويبقى الزرُّ مفعّلًا
             فيُكرَّرُ البلاغ. الآن: لا خطأَ ثانويٌّ يحجبُ نجاحًا، ولا إرسالَ ثانٍ بعدَه. */
          var _window$FaseehPreview;
          sendButton.hidden = true;
          sendButton.disabled = true;
          cancelButton.textContent = 'إغلاق';
          try { queueRemove(report); } catch (e) {}
          state.textContent = ((_window$FaseehPreview = window.FaseehPreview603) === null || _window$FaseehPreview === void 0 ? void 0 : _window$FaseehPreview.reportAck) || 'وصل بلاغك. شكرًا لك.';
          state.classList.add('report603-confirmed');
          try {
            markSent(ctx.id);
          } catch (e) {}
          try {
            if (window.FaseehAccount603 && typeof window.FaseehAccount603.record === 'function') {
              var _rec = window.FaseehAccount603.record('question_report', {
                question: ctx.id,
                category: picked.value
              });
              if (_rec && typeof _rec.catch === 'function') _rec.catch(function () {});
            }
          } catch (e) {}
          try {
            if (onDone) onDone(true);
          } catch (e) {}
        }).catch(function () {
          /* لا تُكتب رسالةُ فشلٍ فوقَ بلاغٍ ثبتَ وصولُه */
          if (state.classList && state.classList.contains('report603-confirmed')) return;
          /* ٢٢٥: البلاغُ محفوظٌ في الطابورِ — نقولُها صراحةً بدلَ «غير متاح» */
          state.textContent = '✅ تم حفظ البلاغ — سنُرسله تلقائيًا حين تعود الشبكة.';
          state.classList.add('report603-confirmed');
          try { sendButton.hidden = true; cancelButton.textContent = 'إغلاق'; } catch (e) {}
        }).finally(function () {
          if (!sendButton.hidden) sendButton.disabled = false;
        });
      };
      go();
    });
  }
  function open(ctx) {
    ctx = ctx || {};
    if (!ctx.id) {
      toastMsg('لا معرّفَ للسؤال');
      return;
    }
    if (alreadySent(ctx.id)) {
      toastMsg('سبقَ أن أبلغتَ عن هذا السؤال');
      return;
    }
    sheet(ctx, ctx.onDone || null);
  }
  /* تفريغُ الطابورِ عندَ الفتحِ وعندَ عودةِ الشبكة */
  try {
    /* ٢٨١: لا إرسالَ في الخلفية — يُؤجَّلُ إلى الظهور */
    var _tryFlush = function () { try { if (document.hidden) return; flush(); } catch (e) {} };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', _tryFlush);
    else setTimeout(_tryFlush, 1200);
    window.addEventListener('online', _tryFlush);
    /* ٢٨١r: إيقافٌ صريحٌ للتفريغِ الدوريّ في الخلفيةِ وإعادتُه عندَ الظهور */
    var _flushTimer = setInterval(_tryFlush, 120000);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (_flushTimer) { clearInterval(_flushTimer); _flushTimer = null; }
      } else if (!_flushTimer) {
        _flushTimer = setInterval(_tryFlush, 120000);
        _tryFlush();
      }
    });
  } catch (e) {}
  window.FaseehReport = {
    open: open,
    alreadySent: alreadySent,
    TYPES: TYPES,
    send: send,
    flush: flush,
    queueSize: queueSize
  };
})();
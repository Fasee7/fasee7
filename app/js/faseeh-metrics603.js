/* =====================================================================
   فصيح ٦٫٠٣ — القياسُ المجمَّع (عميلٌ فقط، بلا Cloud Functions)
   ---------------------------------------------------------------------
   ما يفعله: يعدُّ محلّيًّا (فتحات، ثواني استخدام، أسئلة، صحيح، أخطاء،
   جولات كل لعبة، تنزيلات كل مستوى)، ثم يكتب **الفروق** إلى:
       metrics/{yyyy-mm-dd}/shards/{s0..s7}
   والجزءُ يُحسَب من معرّفِ التثبيت:
       parseInt(installId.replace(/-/g,'').slice(-4),16) % 8
   فلا يجتمع كلُّ الأجهزةِ في مستندٍ واحدٍ ساخن. واليومُ يومُ المستخدمِ
   المحلّيّ (لا UTC)، فالوثيقةُ تُنسبُ إلى اليومِ الذي عاشه.

   • الكتابةُ بالفروق مع increment: إن قُبِلت الكتابةُ وضاع الردُّ (انقطعت
     الشبكةُ بعد القبول) فإن إعادةَ الإرسالِ تحسب الفرقَ مرّتين. هذا مقبولٌ
     ومُوثَّقٌ بطلبِ المالك: زيادةٌ نادرةٌ في العدّادِ أهونُ من علامةٍ ذرّيةٍ
     لكلِّ تفريغ. لا نصفُها «آمنةً» بلا قيد.
   • التفريغ: كلَّ عشرِ دقائقَ من استخدامٍ فعليّ، وعند onStop (الخروجُ
     الحقيقيّ)، وعند إخفاءِ الصفحةِ كشبكةِ أمان. لا مؤقّتَ خروجٍ يُؤتمَن.
   • installs/{installId} يُكتب عند الإغلاقِ فقط (lastSeen بوقتِ الخادم)،
     لا مع كلِّ تفريغ.
   • عبورُ منتصفِ الليل: فروقُ اليومِ السابقِ تُحفَظُ في قائمةِ انتظارٍ
     وتُكتبُ إلى مستندِ يومِها قبلَ فروقِ اليومِ الجديد — لا تُهمَل.
   • لا نصوصَ ولا محتوى: أعدادٌ وأسماءُ ألعابٍ ومستوياتٍ فقط.
   ===================================================================== */
(function () {
  'use strict';

  if (window.FaseehMetrics603) return;
  var LS_ID = 'faseeh_install_id603';
  var LS_FIRST = 'faseeh_install_first603';
  var LS_ACC = 'faseeh_metrics603';
  var SHARDS = 8;
  var FLUSH_MS = 10 * 60000; /* التفريغُ الدوريّ */
  var TICK_MS = 30000; /* عدُّ الثواني */
  var MAX_PENDING = 5;
  var KEY_OK = /^[a-zA-Z0-9_-]{1,40}$/;
  var COUNTERS = ['opens', 'seconds', 'answers', 'correct', 'errors'];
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
  function newId() {
    try {
      if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    } catch (e) {}
    var h = '';
    try {
      var a = new Uint8Array(16);
      window.crypto.getRandomValues(a);
      for (var i = 0; i < 16; i++) h += ('0' + a[i].toString(16)).slice(-2);
    } catch (e) {
      for (var j = 0; j < 32; j++) h += '0123456789abcdef'[Math.floor(Math.random() * 16)];
    }
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20, 32);
  }
  function installId() {
    var v = lsGet(LS_ID);
    if (v && /^[0-9a-fA-F-]{32,40}$/.test(v)) return v;
    v = newId();
    lsSet(LS_ID, v);
    return v;
  }
  function firstSeen() {
    var v = Number(lsGet(LS_FIRST)) || 0;
    if (!v) {
      v = Date.now();
      lsSet(LS_FIRST, String(v));
    }
    return v;
  }
  /* الجزءُ: ٨ أجزاءٍ ثابتة، مشتقّةٌ من آخرِ أربعةِ أحرفٍ في معرّفِ التثبيت */
  function shardOf(id) {
    var hex = String(id || '').replace(/-/g, '');
    var tail = parseInt(hex.slice(-4), 16);
    if (!isFinite(tail)) tail = 0;
    return 's' + tail % SHARDS;
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function blank(day) {
    return {
      day: day,
      opens: 0,
      seconds: 0,
      answers: 0,
      correct: 0,
      errors: 0,
      games: {},
      levels: {}
    };
  }
  function clean(a) {
    var b = blank(a && a.day ? String(a.day) : today());
    COUNTERS.forEach(function (k) {
      b[k] = Math.max(0, Number(a && a[k]) || 0);
    });
    ['games', 'levels'].forEach(function (g) {
      var src = a && a[g] || {};
      Object.keys(src).forEach(function (k) {
        var v = Math.max(0, Number(src[k]) || 0);
        if (v > 0 && KEY_OK.test(k)) b[g][k] = v;
      });
    });
    return b;
  }
  function load() {
    var raw = null;
    try {
      raw = JSON.parse(lsGet(LS_ACC) || 'null');
    } catch (e) {
      raw = null;
    }
    var a = clean(raw || blank(today()));
    a.pending = Array.isArray(raw && raw.pending) ? raw.pending.map(clean).filter(function (p) {
      return hasData(p);
    }).slice(0, MAX_PENDING) : [];
    return a;
  }
  function save(a) {
    try {
      var out = clean(a);
      out.pending = (a.pending || []).map(clean).slice(0, MAX_PENDING);
      lsSet(LS_ACC, JSON.stringify(out));
    } catch (e) {}
  }
  var acc = load();
  var flushing = false,
    timer = null,
    started = false,
    lastFlush = 0;
  function hasData(a) {
    if (!a) return false;
    for (var i = 0; i < COUNTERS.length; i++) if (a[COUNTERS[i]]) return true;
    return Object.keys(a.games || {}).length > 0 || Object.keys(a.levels || {}).length > 0;
  }

  /* ---- بوابةُ الموافقةِ والجلسة: من وحدةِ الحسابِ، وإن غابت فلا كتابة ---- */
  function consented() {
    try {
      return !!(window.FaseehAccount603 && window.FaseehAccount603.consent && window.FaseehAccount603.consent());
    } catch (e) {
      return false;
    }
  }
  function token() {
    try {
      if (!window.FaseehAccount603 || !window.FaseehAccount603.authToken) return Promise.resolve('');
      return Promise.resolve(window.FaseehAccount603.authToken()).then(function (t) {
        return t || '';
      }).catch(function () {
        return '';
      });
    } catch (e) {
      return Promise.resolve('');
    }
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
  function docName(rel) {
    return 'projects/' + cfg().projectId + '/databases/(default)/documents/' + rel;
  }
  function appVersion() {
    try {
      var a = window.FaseehUpdate && window.FaseehUpdate.appVersion && window.FaseehUpdate.appVersion();
      return a && (a.name || a.versionName) ? String(a.name || a.versionName) : '';
    } catch (e) {
      return '';
    }
  }
  /* نسخةُ أندرويد من وكيلِ المتصفّح — بلا معرّفِ جهازٍ ولا طراز */
  function androidVersion() {
    try {
      var m = /Android\s+([0-9][0-9.]*)/i.exec(navigator.userAgent || '');
      return m ? m[1] : '';
    } catch (e) {
      return '';
    }
  }
  function inc(path, n) {
    return {
      fieldPath: path,
      increment: {
        integerValue: String(Math.max(0, Math.round(n)))
      }
    };
  }
  function transforms(a) {
    var t = [];
    COUNTERS.forEach(function (k) {
      t.push(inc(k, a[k] || 0));
    });
    Object.keys(a.games || {}).forEach(function (g) {
      if (KEY_OK.test(g) && a.games[g] > 0) t.push(inc('game_' + g, a.games[g]));
    });
    Object.keys(a.levels || {}).forEach(function (l) {
      if (KEY_OK.test(l) && a.levels[l] > 0) t.push(inc('level_' + l, a.levels[l]));
    });
    t.push({
      fieldPath: 'lastWrite',
      setToServerValue: 'REQUEST_TIME'
    });
    return t;
  }

  /* يكتب فروقَ يومٍ واحدٍ. يرجِع true إن قُبلت الكتابةُ (فتُصفَّر الفروق). */
  function writeDay(a) {
    var N = net();
    if (!N || !cfg() || !cfg().projectId || navigator.onLine === false) return Promise.resolve(false);
    if (!hasData(a)) return Promise.resolve(true);
    return token().then(function (t) {
      if (!t) return false;
      var rel = 'metrics/' + a.day + '/shards/' + shardOf(installId());
      var body = JSON.stringify({
        writes: [{
          transform: {
            document: docName(rel),
            fieldTransforms: transforms(a)
          }
        }]
      });
      return N.request('POST', db() + ':commit', {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + t
      }, body).then(function (r) {
        return !!(r && r.ok);
      }).catch(function () {
        return false;
      });
    });
  }

  /* يُفرِّغ يومًا مُعطى ثم يُزيل فروقَه من الحالة */
  function drain(day) {
    var target = day === acc.day ? acc : (acc.pending || []).filter(function (p) {
      return p.day === day;
    })[0];
    if (!target) return Promise.resolve(true);
    var snapshot = clean(target);
    return writeDay(snapshot).then(function (ok) {
      if (!ok) return false;
      if (day === acc.day) {
        COUNTERS.forEach(function (k) {
          acc[k] = Math.max(0, acc[k] - snapshot[k]);
        });
        Object.keys(snapshot.games).forEach(function (g) {
          acc.games[g] = Math.max(0, (acc.games[g] || 0) - snapshot.games[g]);
          if (!acc.games[g]) delete acc.games[g];
        });
        Object.keys(snapshot.levels).forEach(function (l) {
          acc.levels[l] = Math.max(0, (acc.levels[l] || 0) - snapshot.levels[l]);
          if (!acc.levels[l]) delete acc.levels[l];
        });
      } else {
        acc.pending = (acc.pending || []).filter(function (p) {
          return p.day !== day;
        });
      }
      save(acc);
      return true;
    });
  }

  /* يفرّغ قائمةَ الانتظارِ (الأقدمَ فالأقدم) ثم فروقَ اليوم. يتوقّفُ عند أوّلِ فشل. */
  function flush() {
    if (flushing || !started) return Promise.resolve(false);
    if (!consented()) return Promise.resolve(false);
    var N = net();
    if (!N || !cfg() || navigator.onLine === false) return Promise.resolve(false);
    flushing = true;
    var days = (acc.pending || []).map(function (p) {
      return p.day;
    });
    if (hasData(acc)) days.push(acc.day);
    var i = 0;
    function step() {
      if (i >= days.length) return Promise.resolve(true);
      var d = days[i++];
      return drain(d).then(function (ok) {
        return ok ? step() : false;
      });
    }
    return step().then(function (ok) {
      if (ok) lastFlush = Date.now();
      return ok;
    }).catch(function () {
      return false;
    }).then(function (ok) {
      flushing = false;
      return ok;
    });
  }

  /* عبورُ منتصفِ الليل: تُحفَظُ فروقُ الأمسِ في الانتظارِ ثم تُصفَّر الحالة */
  function rollover() {
    var t = today();
    if (acc.day === t) return Promise.resolve(true);
    if (hasData(acc)) {
      var old = clean(acc);
      var same = (acc.pending || []).filter(function (p) {
        return p.day === old.day;
      })[0];
      if (same) {
        COUNTERS.forEach(function (k) {
          same[k] += old[k];
        });
        Object.keys(old.games).forEach(function (g) {
          same.games[g] = (same.games[g] || 0) + old.games[g];
        });
        Object.keys(old.levels).forEach(function (l) {
          same.levels[l] = (same.levels[l] || 0) + old.levels[l];
        });
      } else {
        acc.pending = [old].concat(acc.pending || []).slice(0, MAX_PENDING);
      }
    }
    acc = Object.assign(blank(t), {
      pending: acc.pending || []
    });
    save(acc);
    return flush();
  }
  function bump(kind, key, n) {
    n = Number(n) || 1;
    if (acc.day !== today()) rollover();
    if (kind === 'open') acc.opens += n;else if (kind === 'seconds') acc.seconds += n;else if (kind === 'answer') acc.answers += n;else if (kind === 'correct') acc.correct += n;else if (kind === 'error') acc.errors += n;else if (kind === 'game' && key && KEY_OK.test(key)) acc.games[key] = (acc.games[key] || 0) + n;else if (kind === 'level' && key && KEY_OK.test(key)) acc.levels[key] = (acc.levels[key] || 0) + n;
    save(acc);
  }

  /* installs: عند الإغلاقِ فقط */
  function writeInstall() {
    if (!consented()) return Promise.resolve(false);
    var N = net();
    if (!N || !cfg() || !cfg().projectId || navigator.onLine === false) return Promise.resolve(false);
    return token().then(function (t) {
      if (!t) return false;
      /* ٦٫٠٣٫٥: القاعدةُ تشترطُ أن يكونَ uid صاحبَ التوكن — فلا نكتبُ بلا uid */
      var _u = '';
      try {
        _u = window.FaseehAccount603 && FaseehAccount603.uid ? String(FaseehAccount603.uid() || '') : '';
      } catch (e) {}
      if (!_u) return false;
      var rel = 'installs/' + installId();
      var fields = {
        firstSeen: {
          timestampValue: new Date(firstSeen()).toISOString()
        },
        appVersion: {
          stringValue: appVersion()
        },
        androidVersion: {
          stringValue: androidVersion()
        },
        uid: {
          stringValue: function () {
            try {
              return window.FaseehAccount603 && window.FaseehAccount603.uid ? String(window.FaseehAccount603.uid() || '') : '';
            } catch (e) {
              return '';
            }
          }()
        }
      };
      var body = JSON.stringify({
        writes: [{
          update: {
            name: docName(rel),
            fields: fields
          },
          updateMask: {
            fieldPaths: ['firstSeen', 'appVersion', 'androidVersion', 'uid']
          },
          updateTransforms: [{
            fieldPath: 'lastSeen',
            setToServerValue: 'REQUEST_TIME'
          }]
        }]
      });
      return N.request('POST', db() + ':commit', {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + t
      }, body).then(function (r) {
        return !!(r && r.ok);
      }).catch(function () {
        return false;
      });
    });
  }

  /* الإغلاق: فروقٌ ثم installs. يُستدعى من onStop (الجسرُ الأصليّ) ومن إخفاءِ الصفحة */
  function close() {
    return flush().then(function () {
      return writeInstall();
    }).catch(function () {
      return false;
    });
  }
  /* ٢٨١r: المؤقّتانِ يُوقَفانِ صراحةً عندَ الإخفاءِ ويُعادانِ عندَ الظهور */
  var flushTimer = null;
  function stopTimers() {
    if (timer) { clearInterval(timer); timer = null; }
    if (flushTimer) { clearInterval(flushTimer); flushTimer = null; }
  }
  function startTimers() {
    stopTimers();
    timer = setInterval(function () {
      try { bump('seconds', null, TICK_MS / 1000); } catch (e) {}
    }, TICK_MS);
    flushTimer = setInterval(function () {
      try { rollover().then(flush); } catch (e) {}
    }, FLUSH_MS);
  }
  function start() {
    if (started) return;
    started = true;
    if (acc.day !== today()) rollover();
    bump('open');
    startTimers();
    window.addEventListener('online', function () {
      rollover().then(flush);
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stopTimers(); close(); }
      else { startTimers(); rollover().then(flush); }
    });
    window.addEventListener('pagehide', function () {
      close();
    });
    /* نداءٌ من التطبيقِ عند onStop (خروجٌ حقيقيّ) */
    window.onFaseehStop = function () {
      try {
        close();
      } catch (e) {}
    };
    setTimeout(function () {
      flush();
    }, 8000);
  }
  window.FaseehMetrics603 = {
    start: start,
    bump: bump,
    flush: flush,
    close: close,
    installId: installId,
    shard: function shard() {
      return shardOf(installId());
    },
    snapshot: function snapshot() {
      return JSON.parse(JSON.stringify(acc));
    },
    _writeDay: writeDay,
    _install: writeInstall
  };
})();
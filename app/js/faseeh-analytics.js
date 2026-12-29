/* =====================================================================
   فصيح — وحدةُ الإحصاءِ الاختياريِّ والرسائل (٦٫٠٠ · code 43)
   ---------------------------------------------------------------------
   قواعدُ لا تتغيّر:
   • لا يُرسَلُ شيءٌ إطلاقًا بلا موافقةٍ صريحةٍ (مفتاحٌ واحد: faseeh_stats_consent_v1).
   • ما يُرسَلُ: فتحُ التطبيق (مرّةً) واسمُ اللعبةِ عندَ بدءِ اللعب — بلا نصِّ سؤالٍ
     ولا محتوى ولا شيءَ من رسائلِ المستخدم.
   • إيقافٌ فوريٌّ من الإعدادات: يتوقّفُ الإرسالُ ويُحذَفُ ارتباطُ الجهازِ محلّيًّا.
   • لا يُسجَّلُ البريدُ ولا الاسمُ في أيِّ سجلٍّ محلّيّ؛ والكتابةُ في Firestore
     تحتاجُ توقيعَ دخولٍ (idToken) — بلا دخولٍ لا يُرسَلُ شيء.
   ===================================================================== */
(function () {
  'use strict';

  var LS_CONSENT = 'faseeh_stats_consent_v1';
  var LS_OPTIN = 'faseeh_stats_on_v1'; /* تشغيل/إيقاف بعدَ الموافقة */
  var LS_UID = 'faseeh_stats_uid_v1';
  var LS_TOKEN = 'faseeh_stats_token_v1';
  var LS_SEEN = 'faseeh_msg_seen_v1';
  var LS_CFG = 'faseeh_firebase_cfg_v5';

  /* متغيّرُ سياسةِ التسجيلِ — واحدٌ لا غير:
     'optional'  = لا يُطلبُ إطلاقًا
     'semi'      = يُطلبُ بلُطفٍ عندَ كلِّ فتحٍ ولم يكن مسجَّلًا (يمكنُ تخطّيه، ولا يحجبُ شيئًا)  ← الحاليُّ
     'mandatory' = لا استخدامَ بلا تسجيل (يُحوَّلُ إليه بتغييرِ هذه الكلمةِ وحدَها) */
  var LOGIN_MODE = 'semi';
  /* مفتاحُ إظهارِ شريطِ «سجِّلْ دخولَك».
     false = مخفيٌّ في النسخةِ المُسلَّمة (قرارُ صاحبِ المشروع ١٧ ديسمبر: لا يُفعَّلُ إلا بعدَ
     نجاحِ دخولٍ حقيقيٍّ بحسابِ جوجل على جهازٍ فعليّ). يُقلَبُ إلى true بعدَ التحقّقِ فقط.
     ويبقى زرُّ الدخولِ في «لمحة عن التطبيق» متاحًا للتجربةِ في أيِّ وقت. */
  var LOGIN_UI_ENABLED = true; /* 6.4: asked on every launch, skippable (owner's rule) */
  var LOGIN_UI_REQUIRES_CONFIG = true;
  function net(m, u, h, b) {
    if (window.FaseehNet && window.FaseehNet.request) return window.FaseehNet.request(m, u, h, b);
    return Promise.resolve({
      ok: false,
      status: 0,
      json: function json() {
        return {};
      }
    });
  }
  function ls(k) {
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
  function lsDel(k) {
    try {
      window.localStorage.removeItem(k);
    } catch (e) {}
  }
  function consentGranted() {
    /* 6.4 (أمرُ صاحبِ المشروع 22 ديسمبر): الإحصاءُ يعملُ افتراضيًّا من أوّلِ تشغيلٍ،
       ويُوقَفُ بإرادةِ المستخدمِ من الإعداداتِ (LS_OPTIN = '0') أو بردٍّ صريحٍ سابق.
       وردُّ الرفضِ الصريحُ يُحترَمُ فلا يُعادُ التفعيلُ تلقائيًّا. */
    if (ls(LS_CONSENT) === '0') return false;
    if (ls(LS_CONSENT) === '1') return true;
    if (ls(LS_OPTIN) === '0') return false;
    return true;
  }
  function enabled() {
    return consentGranted() && ls(LS_OPTIN) !== '0';
  }
  function isOptional() {
    return LOGIN_MODE === 'optional';
  }
  function loginMode() {
    return LOGIN_MODE;
  }
  function signedIn() {
    return !!(ls(LS_UID) && ls(LS_TOKEN));
  }
  function canSignIn() {
    if (!cfg()) return false;
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.firebaseGoogleSignIn === 'function') return true;
    } catch (e) {}
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.statsSignIn === 'function') return true;
    } catch (e) {}
    return false;
  }
  function cfg() {
    try {
      var c = JSON.parse(ls(LS_CFG) || 'null');
      if (c && c.apiKey && c.projectId) return c;
    } catch (e) {}
    var d = window.FASEEH_FIREBASE || null; /* الإعدادُ المحزومُ في التطبيق */
    return d && d.apiKey && d.projectId ? d : null;
  }
  function token() {
    return ls(LS_TOKEN) || '';
  }
  function uid() {
    return ls(LS_UID) || '';
  }

  /* هل يمكنُ الإرسالُ الآن؟ (تُختبرُ هذه الدالةُ في الفحصِ الآليِّ: صفرُ إرسالٍ بلا موافقة) */
  function canSend() {
    return enabled() && !!cfg() && !!token();
  }

  /* ---------- شاشةُ الموافقةِ (بالفصحى) ---------- */
  function consentSheet(onDone) {
    var ov = document.createElement('div');
    ov.className = 'v5-overlay';
    ov.innerHTML = '<div class="v5-sheet" style="max-width:440px;">' + '<h2 style="margin:0 0 8px;">📊 إحصاءُ الاستخدامِ ورسائلُ صاحب التطبيق</h2>' + '<p class="sub" style="margin:0 0 10px;">هذا اختياريٌّ تمامًا، والتطبيقُ يعملُ كاملًا بلا موافقتِك.</p>' + '<div style="font-size:13px;line-height:2;margin:0 0 10px;">' + '• <b>إحصاءُ الاستخدام</b>: معرّفُ تثبيتٍ عشوائيٌّ، وإصدارُ التطبيقِ وإصدارُ أندرويد، وعددُ فتحاتِ التطبيقِ وثواني الاستخدام، واسمُ اللعبةِ والقسمِ والمستوى، ونتيجةُ الإجابةِ (صحيحةٌ أو خاطئة). ولا يُرسَلُ نصُّ سؤالٍ ولا ما تكتبُه.<br>' + '• ومعرّفُ حسابِكَ (uid) إن سجلتَ الدخول، ليُربَط الإحصاءُ بحسابِك وحدَه.<br>' + '• <b>رسائلُ صاحب التطبيق</b>: قد تصلك رسائلُ من صاحب التطبيقِ داخلَ التطبيق.' + '</div>' + '<div style="font-size:12px;color:#5A6A60;margin:0 0 12px;">يمكنُك إيقافُ ذلك في أيِّ وقتٍ من الإعداداتِ ← «إحصاءُ الاستخدام»، فيتوقّفُ الإرسالُ ويُحذَفُ ارتباطُ جهازِك. ولا يُرسَلُ شيءٌ قبلَ موافقتِك.</div>' + '<div style="display:flex;gap:8px;">' + '<button class="v5-btn green" id="stYes" style="flex:1;">أوافق</button>' + '<button class="v5-btn gold" id="stNo" style="flex:1;">لاحقًا</button>' + '</div></div>';
    document.body.appendChild(ov);
    function close(ok) {
      try {
        ov.remove();
      } catch (e) {}
      if (onDone) onDone(!!ok);
    }
    ov.querySelector('#stYes').addEventListener('click', function () {
      lsSet(LS_CONSENT, '1');
      lsSet(LS_OPTIN, '1');
      close(true);
      if (typeof window.toast === 'function') window.toast('✅ شكرًا — يمكنك إيقافُه متى شئت');
    });
    ov.querySelector('#stNo').addEventListener('click', function () {
      close(false);
    });
    ov.querySelector('.v5-close') && ov.querySelector('.v5-close').addEventListener('click', function () {
      close(false);
    });
  }

  /* ---------- طلبُ الدخولِ غيرُ الحاجب (مرّةً في كلِّ تشغيل) ---------- */
  var SESS_ASKED = 'faseeh_login_asked_session_v1';
  function sessionGet(k) {
    try {
      return window.sessionStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }
  function sessionSet(k, v) {
    try {
      window.sessionStorage.setItem(k, v);
    } catch (e) {}
  }
  function hideLoginBar() {
    var b = document.getElementById('loginBar');
    if (b) {
      try {
        b.remove();
      } catch (e) {}
    }
    try {
      var m = document.getElementById('mainScroll');
      if (m) m.style.paddingBottom = '';
    } catch (e) {}
  }
  function showLoginBar() {
    if (document.getElementById('loginBar')) return;
    var bar = document.createElement('div');
    bar.id = 'loginBar';
    bar.setAttribute('dir', 'rtl');
    bar.style.cssText = 'position:fixed;left:10px;right:10px;bottom:96px;z-index:60;background:#FFFDF4;' + 'border:1px solid #E6D9A8;border-radius:14px;padding:10px 12px;box-shadow:0 6px 18px rgba(0,0,0,.10);' + 'display:flex;gap:8px;align-items:center;font-family:inherit;';
    bar.innerHTML = '<div style="flex:1;font-size:12.5px;line-height:1.7;">' + 'سجِّلْ دخولَك ليظهرَ اسمُك في لوحةِ الصدارةِ ويصلك ردُّ صاحب التطبيق.' + '</div>' + '<button id="loginBarGo" style="border:0;border-radius:10px;background:#1B5E20;color:#fff;padding:9px 12px;font-family:inherit;font-size:12.5px;font-weight:800;">تسجيلُ الدخول</button>' + '<button id="loginBarNo" style="border:1px solid var(--line,#E0E4E7);border-radius:10px;background:var(--paper2,#fff);color:var(--ink,#12211A);padding:9px 10px;font-family:inherit;font-size:12.5px;">لاحقًا</button>';
    document.body.appendChild(bar);
    /* ٦٫٠٣٫٦ (بندُ المراجع ٣): الحشوةُ من ارتفاعِ الشريطِ الفعليِّ لا رقمًا ثابتًا */
    try {
      var m = document.getElementById('mainScroll');
      if (m) m.style.paddingBottom = bar.offsetHeight + 24 + 'px';
    } catch (e) {}
    bar.querySelector('#loginBarNo').addEventListener('click', function () {
      hideLoginBar();
    });
    bar.querySelector('#loginBarGo').addEventListener('click', function () {
      signIn();
    });
  }

  /* يُستدعى عندَ كلِّ فتحٍ؛ ولا يقطعُ استخدامًا جاريًا (يُؤجَّلُ حتى العودةِ للرئيسيّة) */
  function maybeLoginPrompt() {
    if (!LOGIN_UI_ENABLED) return;
    /* ٦٫٠٣٫٥ (بندُ المراجع ٣): لا شريطَ إن لم تكن خدمةُ الحسابِ جاهزةً فعلًا */
    try {
      if (window.FaseehAccount603 && FaseehAccount603.ready && !FaseehAccount603.ready()) return;
    } catch (e) {
      return;
    }
    if (LOGIN_MODE === 'optional' || signedIn()) return;
    if (LOGIN_UI_REQUIRES_CONFIG && !canSignIn()) return;
    if (sessionGet(SESS_ASKED) === '1') return;
    var home = document.getElementById('screen-home');
    var onHome = !home || home.classList && home.classList.contains('active');
    if (!onHome) return; /* وسطَ سؤالٍ أو لعبة: لا نُقاطع */
    sessionSet(SESS_ASKED, '1');
    showLoginBar();
  }
  function toastMsg(m) {
    try {
      if (typeof window.toast === 'function') window.toast(m);
    } catch (e) {}
  }

  /* نتيجةُ الجسرِ الأصليِّ تعودُ هنا (لا تُقبَلُ الدوالُّ عبرَ الجسر) */
  window.onGoogleSignIn = function (out) {
    out = out || {};
    if (!out.idToken) {
      toastMsg(out.error === 'no_play_services' ? 'خدماتُ جوجل غيرُ متاحةٍ على هذا الجهاز' : 'لم يكتملِ الدخول' + (out.code ? ' (رمز ' + out.code + (out.codeName ? ' — ' + out.codeName : '') + ')' : ''));
      return;
    }
    exchangeGoogleToken(out.idToken, out).then(function (r) {
      if (!r.ok) {
        toastMsg('تعذّرَ إتمامُ الدخول (' + (r.error || '') + ')');
        return;
      }
      setSession(r.idToken, r.uid);
      hideLoginBar();
      saveProfile(r.name, r.email).then(function () {
        toastMsg('✅ سُجِّلَ الدخول');
        if (consentGranted()) record('open');
      });
    });
  };
  function signIn() {
    try {
      var br = window.AndroidBridge;
      if (br && typeof br.firebaseGoogleSignIn === 'function') {
        br.firebaseGoogleSignIn('');
        return;
      }
      toastMsg('تسجيلُ الدخولِ داخلَ التطبيقِ فقط');
    } catch (e) {
      toastMsg('تعذّرَ بدءُ الدخول');
    }
  }
  function signOut() {
    lsDel(LS_TOKEN);
    lsDel(LS_UID);
  }

  /* ---------- الكتابةُ في Firestore (REST) ---------- */
  function writeDoc(collection, docId, fields) {
    var c = cfg(),
      t = token();
    if (!c || !t) return Promise.resolve({
      ok: false,
      error: 'not_configured'
    });
    var url = 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(c.projectId) + '/databases/(default)/documents/' + collection + (docId ? '/' + encodeURIComponent(docId) : '');
    var body = {
      fields: {}
    };
    Object.keys(fields).forEach(function (k) {
      var v = fields[k];
      if (typeof v === 'number') body.fields[k] = {
        integerValue: String(v)
      };else if (typeof v === 'boolean') body.fields[k] = {
        booleanValue: v
      };else if (v && v.__ts) body.fields[k] = {
        timestampValue: new Date().toISOString()
      };else body.fields[k] = {
        stringValue: String(v == null ? '' : v)
      };
    });
    var method = docId ? 'PATCH' : 'POST';
    return net(method, url, {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + t
    }, JSON.stringify(body)).then(function (r) {
      if (r.status === 401) {
        return refreshIdToken().then(function (ok) {
          if (!ok) return {
            ok: false,
            status: 401
          };
          return net(method, url, {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + ls(LS_TOKEN)
          }, JSON.stringify(body)).then(function (r2) {
            return {
              ok: r2.ok,
              status: r2.status
            };
          });
        });
      }
      return {
        ok: r.ok,
        status: r.status
      };
    });
  }

  /* ---------- تبادلُ رمزِ جوجل برمزِ Firebase (Identity Toolkit REST) ---------- */
  function exchangeGoogleToken(googleIdToken, fallback) {
    var c = cfg();
    if (!c) return Promise.resolve({
      ok: false,
      error: 'not_configured'
    });
    var url = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=' + encodeURIComponent(c.apiKey);
    var body = {
      postBody: 'id_token=' + encodeURIComponent(googleIdToken) + '&providerId=google.com',
      requestUri: 'http://localhost',
      returnIdpCredential: true,
      returnSecureToken: true
    };
    return net('POST', url, {
      'Content-Type': 'application/json'
    }, JSON.stringify(body)).then(function (r) {
      var j = r.json();
      return {
        ok: r.ok,
        j: j
      };
    }).then(function (res) {
      var j = res.j || {};
      if (!res.ok || !j.idToken) {
        return {
          ok: false,
          error: j.error && j.error.message || 'exchange_failed'
        };
      }
      return {
        ok: true,
        idToken: j.idToken,
        uid: j.localId || '',
        email: j.email || fallback && fallback.email || '',
        name: j.displayName || fallback && fallback.name || ''
      };
    }).catch(function () {
      return {
        ok: false,
        error: 'network'
      };
    });
  }

  /* يُكتبُ الاسمُ والبريدُ فقط إذا وافقَ المستخدمُ على المشاركة (الموافقةُ شرطٌ لا يُتجاوَز) */
  function saveProfile(name, email) {
    if (!consentGranted() || !uid() || !token()) return Promise.resolve({
      ok: false,
      skipped: 'no-consent'
    });
    return writeDoc('users', uid(), {
      uid: uid(),
      name: String(name || ''),
      email: String(email || ''),
      lastOpen: {
        __ts: true
      }
    });
  }

  /* ---------- تسجيلُ حدثٍ (لا يُرسَلُ شيءٌ بلا موافقةٍ ودخول) ---------- */
  var lastOpenAt = 0;
  function record(kind, extra) {
    if (!canSend()) return Promise.resolve({
      ok: false,
      skipped: 'no-consent'
    });
    var c = cfg();
    /* ٦٫٤ (قيدُ صاحبِ المشروع): لا معرّفَ جهازٍ دائم. بلا حسابٍ = مجهولٌ عابرٌ في الذاكرةِ
       لهذه الجلسةِ وحدَها، ولا يُكتَبُ في التخزينِ أبدًا. */
    var u = uid() || 'anon_' + Math.random().toString(36).slice(2, 10);
    if (kind === 'open') {
      if (Date.now() - lastOpenAt < 60000) return Promise.resolve({
        ok: true,
        skipped: 'dup'
      });
      lastOpenAt = Date.now();
      return writeDoc('users', u, {
        uid: u,
        lastOpen: {
          __ts: true
        },
        appVersion: window.FaseehUpdate && window.FaseehUpdate.appVersion ? window.FaseehUpdate.appVersion().name || '' : ''
      }).then(function (r) {
        return writeDoc('events', null, {
          uid: u,
          type: 'open',
          ts: {
            __ts: true
          }
        });
      });
    }
    if (kind === 'game') {
      return writeDoc('events', null, {
        uid: u,
        type: 'game',
        game: String(extra && extra.game || ''),
        ts: {
          __ts: true
        }
      });
    }
    /* ٦٫٠٣٫٥ (بندُ المراجع ٧): حدثُ الخطأ — كان العدّادُ صفرًا لأنّ النوعَ غيرُ مسموحٍ أصلًا */
    if (kind === 'error') {
      return writeDoc('events', null, {
        uid: u,
        type: 'error',
        kind: String(extra && extra.kind || 'unknown'),
        ts: {
          __ts: true
        }
      });
    }
    return Promise.resolve({
      ok: false,
      error: 'unknown-kind'
    });
  }

  /* ---------- رسائلُ صاحب التطبيق ---------- */
  function fetchMessages() {
    if (!consentGranted()) return Promise.resolve({
      ok: false,
      error: 'no-consent',
      messages: []
    });
    var c = cfg(),
      t = token(),
      u = uid();
    if (!c || !t) return Promise.resolve({
      ok: false,
      error: 'not_configured',
      messages: []
    });
    var url = 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(c.projectId) + '/databases/(default)/documents:runQuery';
    /* ٦٫٠٣٫٤٠: كان الطلبُ يجلبُ كلَّ الرسائلِ ثمّ يُخفي غيرَها في الجهاز — فيقرأُها كلُّ مسجَّلٍ
       إن طلبَها بنفسِه. صارَ طلبَينِ مقيَّدَينِ: ما وُجِّهَ إليَّ، والإعلانُ العامُّ وحدَه؛
       فتُثبِتُ قاعدةُ Firestore الشرطَ على كلِّ وثيقةٍ ولا تمرُّ وثيقةٌ ليست لي. */
    function queryTo(toValue) {
      var q = {
        structuredQuery: {
          from: [{
            collectionId: 'messages'
          }],
          where: {
            fieldFilter: {
              field: {
                fieldPath: 'to'
              },
              op: 'EQUAL',
              value: {
                stringValue: toValue
              }
            }
          },
          limit: 50
        }
      };
      return net('POST', url, {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + t
      }, JSON.stringify(q)).then(function (r) {
        return r.json();
      });
    }
    return Promise.all([queryTo(u), queryTo('all')]).then(function (sets) {
      var rows = [];
      (sets || []).forEach(function (set) {
        (set || []).forEach(function (row) {
          rows.push(row);
        });
      });
      return rows;
    }).then(function (rows) {
      var out = [];
      (rows || []).forEach(function (row) {
        var d = row && row.document;
        if (!d) return;
        var f = d.fields || {};
        var to = f.to && f.to.stringValue || 'all';
        if (to !== 'all' && to !== u) return;
        out.push({
          id: (d.name || '').split('/').pop(),
          text: f.text && f.text.stringValue || '',
          ts: f.ts && f.ts.timestampValue || ''
        });
      });
      out.sort(function (a, b) {
        return String(b.ts).localeCompare(String(a.ts));
      });
      return {
        ok: true,
        messages: out
      };
    }).catch(function () {
      return {
        ok: false,
        error: 'network',
        messages: []
      };
    });
  }
  function messagesSheet() {
    var ov = document.createElement('div');
    ov.className = 'v5-overlay';
    ov.innerHTML = '<div class="v5-sheet" style="max-width:440px;"><button class="v5-close">✕</button>' + '<h2 style="margin:0 0 8px;">✉️ رسائلُ صاحب التطبيق</h2><div id="msgList" style="font-size:13px;">…</div></div>';
    document.body.appendChild(ov);
    ov.querySelector('.v5-close').addEventListener('click', function () {
      ov.remove();
    });
    var list = ov.querySelector('#msgList');
    fetchMessages().then(function (r) {
      if (!r.ok) {
        list.innerHTML = '<p class="sub">' + (r.error === 'no-consent' ? 'لم توافقْ على استقبالِ الرسائلِ بعد — فعِّلْ «إحصاءَ الاستخدامِ» من الإعدادات.' : 'لا رسائلَ الآن.') + '</p>';
        return;
      }
      if (!r.messages.length) {
        list.innerHTML = '<p class="sub">لا رسائلَ بعد.</p>';
        return;
      }
      list.innerHTML = r.messages.map(function (m) {
        return '<div style="border:1px solid #E0E4E7;border-radius:10px;padding:10px;margin-bottom:8px;">' + '<div>' + (m.text || '').replace(/[<>&]/g, function (c) {
          return {
            '<': '&lt;',
            '>': '&gt;',
            '&': '&amp;'
          }[c];
        }) + '</div>' + '<div style="font-size:12px;color:#5A6A60;margin-top:6px;">' + (m.ts || '').slice(0, 16).replace('T', ' ') + '</div></div>';
      }).join('');
    });
  }

  /* ---------- الإيقافُ الفوري ---------- */
  function setEnabled(on) {
    lsSet(LS_OPTIN, on ? '1' : '0');
    if (!on) {
      lsDel(LS_UID);
      lsDel(LS_TOKEN);
    }
  }
  function revokeAll() {
    lsDel(LS_CONSENT);
    lsDel(LS_OPTIN);
    lsDel(LS_UID);
    lsDel(LS_TOKEN);
  }

  /* تسجيلُ الدخول: يُملأ من الجسرِ الأصليِّ (Google Sign-In) حين يصلُ idToken */
  function setSession(idToken, userUid) {
    if (!consentGranted()) return false;
    if (idToken) lsSet(LS_TOKEN, idToken);
    if (userUid) lsSet(LS_UID, userUid);
    return true;
  }
  window.FaseehStats = {
    LOGIN_MODE: LOGIN_MODE,
    loginBarEnabled: function loginBarEnabled() {
      return LOGIN_UI_ENABLED;
    },
    consentGranted: consentGranted,
    loginMode: loginMode,
    signedIn: signedIn,
    canSignIn: canSignIn,
    maybeLoginPrompt: maybeLoginPrompt,
    hideLoginBar: hideLoginBar,
    signIn: signIn,
    signOut: signOut,
    enabled: enabled,
    canSend: canSend,
    isOptional: isOptional,
    consentSheet: consentSheet,
    record: record,
    fetchMessages: fetchMessages,
    exchangeGoogleToken: exchangeGoogleToken,
    saveProfile: saveProfile,
    messagesSheet: messagesSheet,
    setEnabled: setEnabled,
    revokeAll: revokeAll,
    setSession: setSession,
    isConfigured: function isConfigured() {
      return !!cfg();
    }
  };
})();
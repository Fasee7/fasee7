/* =====================================================================
   فصيح — طبقةُ الشبكة (٦٫٠٠ · code 44)
   الصفحةُ تُحمَّلُ من file:// فأصلُها null، وجوجل ترفضُ طلباتِ fetch من هذا الأصل.
   فإذا وُجد الجسرُ الأصليُّ (AndroidBridge.cloudRequest) مرَّ الطلبُ منه؛
   وإلّا (في المتصفّح) مرَّ بـfetch كما هو.
   ===================================================================== */
(function () {
  'use strict';

  var pending = {};
  var prev = window.__onNativeCloudPost;
  window.__onNativeCloudPost = function (rid, ok, status, resp) {
    var fn = pending[rid];
    if (fn) {
      delete pending[rid];
      try {
        fn(ok, status, resp);
      } catch (e) {}
      return;
    }
    if (typeof prev === 'function') {
      try {
        prev(rid, ok, status, resp);
      } catch (e) {}
    }
  };
  function nativeAvailable() {
    try {
      return !!(window.AndroidBridge && typeof window.AndroidBridge.cloudRequest === 'function');
    } catch (e) {
      return false;
    }
  }
  /* ١٢٥: وسيطٌ خامسٌ اختياريٌّ (signal) لإلغاءِ الطلبِ فعلًا — لا يكسرُ النداءاتِ القائمة */
  function request(method, url, headers, body, signal) {
    method = (method || 'GET').toUpperCase();
    headers = headers || {};
    if (signal && signal.aborted) {
      return Promise.resolve({ ok: false, status: 0, text: '', aborted: true, json: function () { return {}; } });
    }
    if (nativeAvailable()) {
      return new Promise(function (resolve) {
        var rid = 'net_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
        pending[rid] = function (ok, status, resp) {
          resolve({
            ok: !!ok,
            status: status || 0,
            text: resp || '',
            json: function json() {
              try {
                return JSON.parse(resp || '{}');
              } catch (e) {
                return {};
              }
            }
          });
        };
        /* ١٣٣: مهلةٌ لفرعِ الجسرِ — كان بلا مهلةٍ فيبقى pending[rid] للأبدِ إن لم يُجِبِ الجسر */
        var _bt = setTimeout(function () {
          if (pending[rid]) {
            delete pending[rid];
            resolve({ ok: false, status: 0, text: '', timedOut: true, json: function () { return {}; } });
          }
        }, 45000);
        var _orig = pending[rid];
        pending[rid] = function (ok, status, resp) { clearTimeout(_bt); _orig(ok, status, resp); };
        try {
          window.AndroidBridge.cloudRequest(rid, method, url, JSON.stringify(headers), body == null ? '' : String(body));
        } catch (e) {
          clearTimeout(_bt);
          delete pending[rid];
          resolve({
            ok: false,
            status: 0,
            text: '',
            json: function json() {
              return {};
            }
          });
        }
      });
    }
    var opts = {
      method: method,
      headers: headers
    };
    if (method !== 'GET' && method !== 'DELETE' && body != null) opts.body = String(body);
    if (signal) opts.signal = signal;
    return fetch(url, opts).then(function (r) {
      return r.text().then(function (t) {
        return {
          ok: r.ok,
          status: r.status,
          text: t,
          json: function json() {
            try {
              return JSON.parse(t || '{}');
            } catch (e) {
              return {};
            }
          }
        };
      });
    }).catch(function () {
      return {
        ok: false,
        status: 0,
        text: '',
        json: function json() {
          return {};
        }
      };
    });
  }
  /* ١٢٦: إهمالُ نداءٍ متأخّرٍ — تُنظَّفُ حلقتُه فلا تُحفَظُ نتيجتُه ولا يُستهلكَ شيء */
  function forget(rid) {
    /* ١٣٣: كان يُنادى بمعرّفِ الذكاءِ (ai_…) ومفاتيحُنا net_… فلا يُنظَّفُ شيء.
       الآن يُطبَّعُ المفتاحُ ويُنظَّفُ كلُّ ما يطابقُه. */
    try {
      if (!rid) return false;
      var k = String(rid);
      var keys = [k, 'net_' + k, k.replace(/^net_/, ''), 'net_' + k.replace(/^net_/, '')];
      var hit = false;
      keys.forEach(function (x) { if (pending[x]) { delete pending[x]; hit = true; } });
      return hit;
    } catch (e) { return false; }
  }
  window.FaseehNet = {
    forget: forget,
    request: request,
    nativeAvailable: nativeAvailable
  };
})();
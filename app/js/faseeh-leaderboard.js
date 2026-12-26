/* =====================================================================
   فصيح — لوحةُ صدارةِ المستخدمينَ وشهاداتُ الثلاثةِ الأوائل (٦٫٥)
   ---------------------------------------------------------------------
   • صفٌّ واحدٌ لكلِّ مستخدمٍ في Firestore: leaderboard_v2/{uid} — لا تكرار.
   • الترتيبُ بدرجةٍ واحدةٍ معرَّفةٍ في موضعٍ واحد (scoreOf) ومعلَنةٍ للمستخدم.
   • أعلى عشرينَ صفًّا، والثلاثةُ الأوائلُ لهم شهادةٌ باسمِهم الثلاثيِّ وصورتِهم.
   • الاسمُ الثلاثيُّ والصورةُ بموافقةٍ صريحةٍ قابلةٍ للسحب، والصورةُ تُصغَّرُ قبلَ الرفع.
   • بلا حسابٍ أو بلا شبكة: القائمةُ المحليةُ تعملُ كما كانت.
   ===================================================================== */
(function () {
  'use strict';

  var COL = 'leaderboard_v2';
  var TOP_N = 20;
  var LS_TOKEN = 'faseeh_lb_token_v1';
  var LS_UID = 'faseeh_lb_uid_v1';
  var LS_GPIC = 'faseeh_lb_gpic_v1';
  var LS_ASKED = 'faseeh_lb_asked_v1';
  var PHOTO_MAX_B64 = 60000; /* ٦٠ ك.ب نصًّا ≈ ٤٤ ك.ب صورةً — تحتَ حدِّ المستندِ (١ م.ب) بحشوةٍ آمنة */

  /* ---------- أدواتٌ صغيرة ---------- */
  function ar(v) {
    return String(v == null ? '' : v).replace(/[0-9]/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[+d];
    });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  }
  function el(html) {
    var d = document.createElement('div');
    d.innerHTML = String(html).trim();
    return d.firstChild;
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
  function toast(m) {
    try {
      if (typeof window.toast === 'function') window.toast(m);
    } catch (e) {}
  }
  function isApp() {
    try {
      return !!(window.AndroidBridge && typeof window.AndroidBridge.cloudRequest === 'function');
    } catch (e) {
      return false;
    }
  }
  function cfg() {
    try {
      var c = JSON.parse(ls('faseeh_firebase_cfg_v5') || 'null');
      if (c && c.apiKey && c.projectId) return c;
    } catch (e) {}
    var d = window.FASEEH_FIREBASE || null;
    return d && d.apiKey && d.projectId ? d : null;
  }
  function net(m, u, h, b) {
    if (window.FaseehNet && window.FaseehNet.request) return window.FaseehNet.request(m, u, h, b);
    return Promise.resolve({
      ok: false,
      status: 0,
      json: function () {
        return {};
      }
    });
  }
  function base() {
    var c = cfg();
    return 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(c.projectId) + '/databases/(default)/documents/';
  }
  function b64utf8(s) {
    var bin = atob(s);
    var out = '';
    for (var i = 0; i < bin.length; i++) out += '%' + ('00' + bin.charCodeAt(i).toString(16)).slice(-2);
    try {
      return decodeURIComponent(out);
    } catch (e) {
      return bin;
    }
  }
  function jwtPayload(t) {
    try {
      var p = String(t || '').split('.')[1] || '';
      if (!p) return null;
      p = p.replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      return JSON.parse(b64utf8(p));
    } catch (e) {
      return null;
    }
  }

  /* ---------- الدرجةُ في موضعٍ واحد ---------- */
  function scoreOf(p) {
    var st = (p && p.stats) || {};
    var xp = parseInt(st.xp || 0, 10) || 0;
    var blitz = parseInt(st.blitzBest || 0, 10) || 0;
    return xp + blitz * 5;
  }
  var SCORE_NOTE = 'الترتيبُ بمجموعِ نقطِكَ من الإجاباتِ الصحيحةِ في الألعاب، مضافًا إليه خمسةُ أمثالِ أفضلِ نتيجةٍ لك في سباقِ البرق.';

  function rankTitle() {
    try {
      var G = window.FaseehGames;
      if (G && typeof G.rankTitle === 'function') return G.rankTitle() || '';
    } catch (e) {}
    return '';
  }
  function myProfile() {
    try {
      return window.FaseehAccounts && FaseehAccounts.active ? FaseehAccounts.active() : null;
    } catch (e) {
      return null;
    }
  }

  /* ---------- الجلسة ---------- */
  function token() {
    return ls(LS_TOKEN) || '';
  }
  function uid() {
    return ls(LS_UID) || '';
  }
  function signedIn() {
    return !!(token() && uid());
  }
  function adoptExisting() {
    if (signedIn()) return true;
    var t = ls('faseeh_stats_token_v1');
    var u = ls('faseeh_stats_uid_v1');
    if (t && u) {
      lsSet(LS_TOKEN, t);
      lsSet(LS_UID, u);
      return true;
    }
    return false;
  }
  var wrapped = false;
  var waiters = [];
  function finish(res) {
    var w = waiters;
    waiters = [];
    for (var i = 0; i < w.length; i++) {
      try {
        w[i](res);
      } catch (e) {}
    }
  }
  function onGoogleResult(out) {
    out = out || {};
    if (!out.idToken) {
      finish({
        ok: false,
        error: out.error || 'no_token'
      });
      return;
    }
    var claims = jwtPayload(out.idToken);
    if (claims && claims.picture) lsSet(LS_GPIC, claims.picture);
    var S = window.FaseehStats;
    var ex = S && typeof S.exchangeGoogleToken === 'function' ? S.exchangeGoogleToken(out.idToken, out) : Promise.resolve({
      ok: false,
      error: 'no_exchange'
    });
    ex.then(function (r) {
      if (!r || !r.ok || !r.idToken || !r.uid) {
        finish({
          ok: false,
          error: r && r.error || 'exchange'
        });
        return;
      }
      lsSet(LS_TOKEN, r.idToken);
      lsSet(LS_UID, r.uid);
      finish({
        ok: true,
        uid: r.uid,
        name: r.name || '',
        email: r.email || ''
      });
    })['catch'](function () {
      finish({
        ok: false,
        error: 'network'
      });
    });
  }
  function hookSignIn() {
    if (wrapped) return;
    wrapped = true;
    var prev = window.onGoogleSignIn;
    window.onGoogleSignIn = function (out) {
      try {
        onGoogleResult(out);
      } catch (e) {}
      if (typeof prev === 'function') {
        try {
          prev(out);
        } catch (e) {}
      }
    };
  }
  function signIn() {
    return new Promise(function (resolve) {
      var br = window.AndroidBridge;
      if (!br || typeof br.firebaseGoogleSignIn !== 'function') {
        resolve({
          ok: false,
          error: 'app_only'
        });
        return;
      }
      hookSignIn();
      waiters.push(resolve);
      setTimeout(function () {
        if (waiters.length) {
          finish({
            ok: false,
            error: 'timeout'
          });
        }
      }, 120000);
      try {
        br.firebaseGoogleSignIn('');
      } catch (e) {
        finish({
          ok: false,
          error: 'bridge'
        });
      }
    });
  }
  function signOut() {
    lsDel(LS_TOKEN);
    lsDel(LS_UID);
  }

  /* ---------- Firestore ---------- */
  function parseDoc(d) {
    var f = (d && d.fields) || {};
    function sv(k) {
      return f[k] && typeof f[k].stringValue === 'string' ? f[k].stringValue : '';
    }
    function iv(k) {
      var n = parseInt((f[k] && f[k].integerValue) || '0', 10);
      return isFinite(n) ? n : 0;
    }
    function bv(k) {
      return !!(f[k] && f[k].booleanValue);
    }
    return {
      id: String(d && d.name || '').split('/').pop(),
      name: sv('name'),
      score: iv('score'),
      rank: sv('rank'),
      photo: sv('photo'),
      photoUrl: sv('photoUrl'),
      consent: bv('photoConsent'),
      updatedAt: iv('updatedAt')
    };
  }
  function readTop() {
    var c = cfg();
    if (!c) return Promise.resolve({
      ok: false,
      rows: []
    });
    var url = base() + COL + '?orderBy=' + encodeURIComponent('score desc') + '&pageSize=' + TOP_N + '&key=' + encodeURIComponent(c.apiKey);
    return net('GET', url, {
      Authorization: 'Bearer ' + token()
    }).then(function (r) {
      var j = r.json() || {};
      if (!r.ok) return {
        ok: false,
        status: r.status,
        rows: []
      };
      var rows = (j.documents || []).map(parseDoc);
      rows.sort(function (a, b) {
        return b.score - a.score;
      });
      return {
        ok: true,
        rows: rows.slice(0, TOP_N)
      };
    })['catch'](function () {
      return {
        ok: false,
        rows: []
      };
    });
  }
  function readMine() {
    var c = cfg();
    var u = uid();
    if (!c || !u) return Promise.resolve(null);
    var url = base() + COL + '/' + encodeURIComponent(u) + '?key=' + encodeURIComponent(c.apiKey);
    return net('GET', url, {
      Authorization: 'Bearer ' + token()
    }).then(function (r) {
      if (!r.ok) return null;
      return parseDoc(r.json());
    })['catch'](function () {
      return null;
    });
  }
  function writeMine(fields, mask) {
    var c = cfg();
    var u = uid();
    if (!c || !u) return Promise.resolve({
      ok: false,
      error: 'no_auth'
    });
    var url = base() + COL + '/' + encodeURIComponent(u) + '?key=' + encodeURIComponent(c.apiKey);
    if (mask && mask.length) {
      url += mask.map(function (k) {
        return '&updateMask.fieldPaths=' + encodeURIComponent(k);
      }).join('');
    }
    var body = {
      fields: {}
    };
    Object.keys(fields).forEach(function (k) {
      var v = fields[k];
      if (typeof v === 'number') body.fields[k] = {
        integerValue: String(v)
      };else if (typeof v === 'boolean') body.fields[k] = {
        booleanValue: v
      };else body.fields[k] = {
        stringValue: String(v == null ? '' : v)
      };
    });
    return net('PATCH', url, {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token()
    }, JSON.stringify(body)).then(function (r) {
      return {
        ok: r.ok,
        status: r.status
      };
    })['catch'](function () {
      return {
        ok: false,
        status: 0
      };
    });
  }

  /* يرفعُ درجتَه الحاليةَ إلى صفِّه. لا ينقصُ درجةً محفوظةً (قد يكونُ لعب على جهازٍ آخر). */
  function sync() {
    if (!adoptExisting() || !signedIn()) return Promise.resolve({
      ok: false,
      skipped: 'no_auth'
    });
    var p = myProfile();
    if (!p) return Promise.resolve({
      ok: false
    });
    var score = scoreOf(p);
    var rank = rankTitle();
    return readMine().then(function (mine) {
      var sc = mine && mine.score > score ? mine.score : score;
      if (!mine) {
        /* أوَّلُ ظهورٍ للمستخدم: يُنشأ صفُّه كاملًا بقيمٍ فارغةٍ للاسمِ والصورة،
           فلا تنكسرُ قواعدُ Firestore التي تشترطُ وجودَ الحقول */
        return writeMine({
          name: '',
          score: sc,
          rank: rank,
          photo: '',
          photoUrl: '',
          photoConsent: false,
          updatedAt: Date.now()
        });
      }
      return writeMine({
        score: sc,
        rank: rank,
        updatedAt: Date.now()
      }, ['score', 'rank', 'updatedAt']);
    });
  }

  /* ---------- عرضُ الصورة ---------- */
  function photoHtml(e) {
    var src = e && (e.photo || e.photoUrl) || '';
    if (src) return '<img class="lb-photo" src="' + esc(src) + '" alt="">';
    var ch = String(e && e.name || '').trim().charAt(0);
    return '<span class="lb-mono">' + esc(ch || 'ف') + '</span>';
  }
  function placeName(i) {
    return ['الأَوَّل', 'الثَّانِي', 'الثَّالِث'][i] || '';
  }
  function placeWord(i) {
    return ['الأول', 'الثاني', 'الثالث'][i] || '';
  }

  /* ---------- الشهادة ---------- */
  /* ١٠٩: نصُّ الشهادةِ يُبنى ويُفحَصُ قبلَ الرسم — لا تُرسَمُ شهادةٌ بنصٍّ مقطوعٍ أو ناقص.
     الشاهدُ جهةٌ مسمّاةٌ («منصّةُ فصيح»)، والفعلُ مسندٌ إليها، والاسمُ فاعلُ «بلغَ» مرفوعٌ على الصواب. */
  function certLines(e, place) {
    var name = String(e && e.name || '').trim().slice(0, 48);
    var rank = String(placeName(place) || '').trim();
    var score = Number(e && e.score || 0);
    /* ١٠٩: الاسمُ سطرٌ مستقلٌّ لا جزءٌ من جملةِ «أنَّ» — فلا حكمَ إعرابيًّا عليه يُخطئ.
       و«صاحبَ» اسمُ «أنَّ» منصوبٌ، و«بلغَ» جملةُ الخبر. */
    var L = {
      line1: 'تَشْهَدُ مَنَصَّةُ فَصِيح',
      line2: 'أَنَّ صَاحِبَ هَذِهِ الشَّهَادَة',
      name: name,
      line4: rank ? ('بَلَغَ المَرْكَزَ ' + rank + ' فِي لَوْحَةِ صَدَارَةِ المُسْتَخْدِمِينَ') : '',
      line5: 'بِرَصِيدِ ' + ar(score) + ' نُقْطَة'
    };
    var bad = [];
    if (!name) bad.push('الاسم');
    if (!rank) bad.push('المركز');
    ['line1', 'line2', 'line4', 'line5'].forEach(function (k) {
      if (!L[k] || /undefined|null|NaN/.test(L[k])) bad.push(k);
    });
    /* حارسٌ ثانٍ: لا يُدخَلُ الاسمُ في جملةِ «أنَّ» بلا نصب — الاسمُ سطرٌ مستقلٌّ دائمًا */
    if (/أَنَّ/.test(name) || (L.line2 || '').indexOf(name) >= 0) bad.push('الاسمُ داخلَ جملةِ أنَّ');
    /* حارسٌ ثالث: «صَدَارَة» بالفتح — الضمّةُ («صُدَارَة») ليست وجهًا، ولا تُرسَمُ شهادةٌ بها */
    var _all = [L.line1, L.line2, L.line3 || '', L.line4 || '', L.line5 || '', name].join(' ');
    if (/صُدَارَ|صُدَار\u064E?ة/.test(_all)) bad.push('«صُدَارَة» بضمّة');
    return { lines: L, ok: !bad.length, bad: bad };
  }
  function renderRankCertificateCanvas(e, place, cb) {
    var T = certLines(e, place);
    if (!T.ok) {
      try { if (typeof toast === 'function') toast('لم تُرسَمِ الشهادة: نصٌّ ناقص (' + T.bad.join(' · ') + ')'); } catch (err) {}
      if (typeof cb === 'function') cb(null);
      return;
    }
    var C = T.lines;
    var W = 1400,
      H = 1000;
    var c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    var x = c.getContext('2d');
    function frame() {
      var g = x.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#08301f');
      g.addColorStop(0.55, '#0d4630');
      g.addColorStop(1, '#0a3a27');
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
      x.strokeStyle = '#d4af37';
      x.lineWidth = 14;
      x.strokeRect(40, 40, W - 80, H - 80);
      x.lineWidth = 3;
      x.strokeStyle = 'rgba(212,175,55,.55)';
      x.strokeRect(66, 66, W - 132, H - 132);
      /* زخرفةُ الزوايا */
      var corners = [[40, 40, 1, 1], [W - 40, 40, -1, 1], [40, H - 40, 1, -1], [W - 40, H - 40, -1, -1]];
      x.strokeStyle = '#d4af37';
      x.lineWidth = 5;
      for (var i = 0; i < corners.length; i++) {
        var p = corners[i];
        x.beginPath();
        x.moveTo(p[0] + 70 * p[2], p[1]);
        x.lineTo(p[0], p[1]);
        x.lineTo(p[0], p[1] + 70 * p[3]);
        x.stroke();
      }
      x.textAlign = 'center';
      x.fillStyle = '#d4af37';
      x.font = 'bold 64px "Amiri", "Times New Roman", serif';
      x.fillText('شَهَادَةُ الصَّدَارَة', W / 2, 170);
      x.font = '34px "Amiri", "Times New Roman", serif';
      x.fillStyle = '#bfe3cd';
      x.fillText('تَطْبِيقُ فَصِيحِ العَرَبِيَّةِ', W / 2, 222);
      x.strokeStyle = 'rgba(212,175,55,.6)';
      x.lineWidth = 2;
      x.beginPath();
      x.moveTo(W / 2 - 220, 250);
      x.lineTo(W / 2 + 220, 250);
      x.stroke();
      var nm = C.name;
      x.fillStyle = '#a9d8bd';
      x.font = '30px "Amiri", "Times New Roman", serif';
      x.fillText(C.line1, W / 2, 636);
      x.font = '27px "Amiri", "Times New Roman", serif';
      x.fillText(C.line2, W / 2, 676);
      x.fillStyle = '#ffffff';
      x.font = 'bold ' + (nm.length > 28 ? 44 : 58) + 'px "Amiri", "Times New Roman", serif';
      x.fillText(nm, W / 2, 734);
      x.fillStyle = '#d8f0e0';
      x.font = '36px "Amiri", "Times New Roman", serif';
      x.fillText(C.line4, W / 2, 790);
      x.font = '28px "Amiri", "Times New Roman", serif';
      x.fillStyle = '#a9d8bd';
      x.fillText(C.line5, W / 2, 826);
      /* الصفُّ السفليُّ: التوقيعُ — التاريخُ — هويّةُ التطبيق */
      x.strokeStyle = 'rgba(212,175,55,.45)';
      x.lineWidth = 2;
      x.beginPath();
      x.moveTo(220, 844);
      x.lineTo(1180, 844);
      x.stroke();
      var d = new Date();
      x.fillStyle = '#d4af37';
      x.font = 'bold 40px "Amiri", "Times New Roman", serif';
      x.fillText('حماده سعد', 300, 892);
      x.fillStyle = '#ffffff';
      x.font = '26px "Amiri", "Times New Roman", serif';
      x.fillText(ar(d.getDate()) + ' / ' + ar(d.getMonth() + 1) + ' / ' + ar(d.getFullYear()), 700, 892);
      x.fillStyle = '#d4af37';
      x.font = 'bold 32px "Amiri", "Times New Roman", serif';
      x.fillText('فَصِيح' + (window.FaseehVersionName ? ' — v' + window.FaseehVersionName() : ''), 1100, 892);
      x.fillStyle = '#a9d8bd';
      x.font = '20px "Amiri", "Times New Roman", serif';
      x.fillText('صَاحِبُ التَّطْبِيق', 300, 920);
      x.fillText('التَّارِيخ', 700, 920);
      x.fillText('تَعْلِيمُ العَرَبِيَّةِ الفُصْحَى', 1100, 920);
    }
    function withPhoto(img) {
      frame();
      var cx = W / 2,
        cy = 430,
        r = 130;
      var ch = String(e && e.name || 'ف').trim().charAt(0) || 'ف';
      x.save();
      x.beginPath();
      x.arc(cx, cy, r, 0, Math.PI * 2);
      x.closePath();
      x.fillStyle = '#0b3a27';
      x.fill();
      if (img) {
        x.clip();
        var s = Math.min(img.width, img.height);
        x.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, cx - r, cy - r, r * 2, r * 2);
        x.restore();
      } else {
        x.restore();
        x.save();
        x.beginPath();
        x.arc(cx, cy, r, 0, Math.PI * 2);
        x.closePath();
        x.clip();
        x.fillStyle = '#144a33';
        x.fillRect(cx - r, cy - r, r * 2, r * 2);
        x.fillStyle = '#d4af37';
        x.textAlign = 'center';
        x.font = 'bold 130px "Amiri", "Times New Roman", serif';
        x.fillText(ch, cx, cy + 46);
        x.restore();
      }
      x.beginPath();
      x.arc(cx, cy, r + 6, 0, Math.PI * 2);
      x.strokeStyle = '#d4af37';
      x.lineWidth = 8;
      x.stroke();
      try {
        if (cb) cb(c);
      } catch (e2) {}
    }
    var src = e && (e.photo || e.photoUrl) || '';
    if (!src) {
      withPhoto(null);
      return;
    }
    var im = new Image();
    if (!e.photo) im.crossOrigin = 'anonymous';
    im.onload = function () {
      withPhoto(im);
    };
    im.onerror = function () {
      withPhoto(null);
    };
    im.src = src;
  }

  function saveCanvas(canvas, name, share) {
    var dataUrl = '';
    try {
      dataUrl = canvas.toDataURL('image/png');
    } catch (e) {
      toast('تعذّرَ تجهيزُ الصورة');
      return;
    }
    if (share) {
      try {
        if (navigator.share && canvas.toBlob) {
          canvas.toBlob(function (b) {
            try {
              navigator.share({
                files: [new File([b], name, {
                  type: 'image/png'
                })],
                title: 'شهادة الصدارة'
              })['catch'](function () {});
            } catch (e) {
              toast('المشاركةُ غيرُ مدعومةٍ هنا');
            }
          });
          return;
        }
      } catch (e) {}
    }
    try {
      if (isApp() && typeof window.AndroidBridge.saveImage === 'function') {
        window.AndroidBridge.saveImage(dataUrl.split(',')[1], name);
        toast('حُفظتِ الشهادةُ في صورِ جهازِك');
        return;
      }
    } catch (e) {}
    try {
      var a = document.createElement('a');
      a.href = dataUrl;
      a.download = name;
      a.click();
      toast('حُفظتِ الشهادة');
    } catch (e) {
      toast('تعذّرَ الحفظ');
    }
  }

  function certificateSheet(e, place) {
    var old = document.getElementById('lbCert');
    if (old) old.remove();
    var ov = el('<div class="v5-overlay" id="lbCert"><div class="v5-sheet lb-sheet">' + '<button class="v5-close">✕</button>' + '<h2>🏆 شهادةُ المركزِ ' + esc(placeWord(place)) + '</h2>' + '<p class="sub">شهادةُ ' + esc(e.name || '') + ' في لوحةِ صدارةِ المستخدمين.</p>' + '<div class="lb-cert-wrap" id="lbCertView"><p class="sub">جارٍ تجهيزُ الشهادة…</p></div>' + '<div class="lb-cert-actions">' + '<button class="v5-btn green" id="lbCertDl">⬇️ تنزيلُ PNG</button>' + '<button class="v5-btn gold" id="lbCertSh">📤 مشاركة</button>' + '</div></div></div>');
    document.body.appendChild(ov);
    function close() {
      ov.remove();
    }
    ov.querySelector('.v5-close').addEventListener('click', close);
    ov.addEventListener('click', function (ev) {
      if (ev.target === ov) close();
    });
    renderRankCertificateCanvas(e, place, function (canvas) {
      var v = ov.querySelector('#lbCertView');
      if (!v) return;
      while (v.firstChild) v.removeChild(v.firstChild);
      canvas.className = 'lb-cert-canvas';
      v.appendChild(canvas);
      var nm = 'faseeh-shahadat-alsadara-' + (place + 1) + '.png';
      ov.querySelector('#lbCertDl').addEventListener('click', function () {
        saveCanvas(canvas, nm, false);
      });
      ov.querySelector('#lbCertSh').addEventListener('click', function () {
        saveCanvas(canvas, nm, true);
      });
    });
  }

  /* ---------- شاشةُ التأهيل: الاسمُ الثلاثيُّ والصورة ---------- */
  function validTripleName(s) {
    var t = String(s || '').trim().replace(/\s+/g, ' ');
    if (t.length < 5 || t.length > 60) return false;
    var words = t.split(' ');
    if (words.length < 3) return false;
    if (!/^[\u0621-\u064A\u0670-\u06D3\u064B-\u0652\s\u0640]+$/.test(t)) return false;
    for (var i = 0; i < words.length; i++) if (words[i].length < 2) return false;
    return true;
  }
  function resizeToDataUrl(file, cb) {
    try {
      var rd = new FileReader();
      rd.onload = function () {
        var im = new Image();
        im.onload = function () {
          try {
            var S = 256;
            var cv = document.createElement('canvas');
            cv.width = S;
            cv.height = S;
            var cx = cv.getContext('2d');
            var s = Math.min(im.width, im.height);
            cx.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, S, S);
            var q = 0.72;
            var out = cv.toDataURL('image/jpeg', q);
            while (out.length > PHOTO_MAX_B64 && q > 0.4) {
              q -= 0.08;
              out = cv.toDataURL('image/jpeg', q);
            }
            if (out.length > PHOTO_MAX_B64) {
              cb(null, 'large');
              return;
            }
            cb(out, null);
          } catch (e) {
            cb(null, 'read');
          }
        };
        im.onerror = function () {
          cb(null, 'read');
        };
        im.src = String(rd.result || '');
      };
      rd.onerror = function () {
        cb(null, 'read');
      };
      rd.readAsDataURL(file);
    } catch (e) {
      cb(null, 'read');
    }
  }

  function gateSheet(existing, onSaved) {
    var old = document.getElementById('lbGate');
    if (old) old.remove();
    var gp = ls(LS_GPIC) || '';
    var st = {
      photo: existing && existing.photo || '',
      photoUrl: existing && existing.photoUrl || '',
      consent: !!(existing && existing.consent)
    };
    var ov = el('<div class="v5-overlay" id="lbGate"><div class="v5-sheet lb-sheet">' + '<button class="v5-close">✕</button>' + '<h2>🏅 بلغتَ لوحةَ الصدارة</h2>' + '<p class="sub">اسمُكَ الثلاثيُّ وصورتُكَ يظهرانِ في قائمةِ المتصدِّرين، وتُنالُ شهادةُ الثلاثةِ الأوائلِ بهما. تُطلبُ مرّةً واحدة، وتستطيعُ تغييرَهما أو حذفَ الصورةِ متى شئتَ.</p>' + '<label class="lb-label" for="lbName">الاسمُ الثلاثي</label>' + '<input class="v5-input" id="lbName" maxlength="60" placeholder="مثال: حماده سعد محمد" value="' + esc(existing && existing.name || '') + '">' + '<div class="lb-err" id="lbNameErr"></div>' + '<div class="lb-photo-row">' + '<div class="lb-photo-prev" id="lbPrev"></div>' + '<div class="lb-photo-btns">' + '<button class="v5-btn ghost" id="lbPickFile">🖼 اختر صورةً من جهازي</button>' + (gp ? '<button class="v5-btn ghost" id="lbPickG">👤 استعمل صورةَ حسابي في جوجل</button>' : '') + '<button class="v5-btn ghost" id="lbNoPhoto">بلا صورة</button>' + '</div></div>' + '<input type="file" accept="image/*" id="lbFile" style="display:none;">' + '<p class="sub" id="lbFileHint" style="display:none;font-size:11.5px;">إن لم تُفتح نافذةُ اختيارِ الصورة، فاخترْ «بلا صورة» الآن وأضِفْها لاحقًا من جهازٍ آخر، أو استعمل صورةَ حسابِك في جوجل.</p>' + '<label class="lb-consent" for="lbConsent"><input type="checkbox" id="lbConsent" ' + (st.consent ? 'checked' : '') + '> <span>أوافقُ على ظهورِ اسمي الثلاثيِّ وصورتي في لوحةِ الصدارةِ لكلِّ مستخدمي فصيح، وأعلمُ أنّي أستطيعُ حذفَ الصورةِ متى شئتُ.</span></label>' + '<div class="lb-actions">' + '<button class="v5-btn green" id="lbSave">حفظ</button>' + (st.photo || st.photoUrl ? '<button class="v5-btn gold" id="lbDelPhoto">احذفْ صورتي</button>' : '') + '</div>' + '<div class="lb-err" id="lbErr"></div>' + '</div></div>');
    document.body.appendChild(ov);
    function close() {
      ov.remove();
    }
    ov.querySelector('.v5-close').addEventListener('click', close);
    ov.addEventListener('click', function (ev) {
      if (ev.target === ov) close();
    });
    function paintPrev() {
      var box = ov.querySelector('#lbPrev');
      if (!box) return;
      while (box.firstChild) box.removeChild(box.firstChild);
      box.appendChild(el(photoHtml({
        name: ov.querySelector('#lbName').value || 'ف',
        photo: st.photo,
        photoUrl: st.photoUrl
      })));
      var del = ov.querySelector('#lbDelPhoto');
      if (del) del.style.display = st.photo || st.photoUrl ? '' : 'none';
    }
    paintPrev();
    ov.querySelector('#lbName').addEventListener('input', function () {
      ov.querySelector('#lbNameErr').textContent = '';
    });
    var fi = ov.querySelector('#lbFile');
    ov.querySelector('#lbPickFile').addEventListener('click', function () {
      try {
        fi.click();
      } catch (e) {}
      setTimeout(function () {
        var h = ov.querySelector('#lbFileHint');
        if (h && !st.photo) h.style.display = '';
      }, 1500);
    });
    fi.addEventListener('change', function (ev) {
      var f = ev.target.files && ev.target.files[0];
      if (!f) return;
      resizeToDataUrl(f, function (data, err) {
        if (!data) {
          ov.querySelector('#lbErr').textContent = err === 'large' ? 'الصورةُ كبيرةٌ بعدَ التصغير؛ اخترْ صورةً أصغر.' : 'تعذّرتْ قراءةُ الصورة.';
          return;
        }
        st.photo = data;
        st.photoUrl = '';
        ov.querySelector('#lbErr').textContent = '';
        paintPrev();
      });
    });
    var gBtn = ov.querySelector('#lbPickG');
    if (gBtn) gBtn.addEventListener('click', function () {
      st.photoUrl = gp;
      st.photo = '';
      paintPrev();
    });
    ov.querySelector('#lbNoPhoto').addEventListener('click', function () {
      st.photo = '';
      st.photoUrl = '';
      paintPrev();
    });
    var delBtn = ov.querySelector('#lbDelPhoto');
    if (delBtn) delBtn.addEventListener('click', function () {
      st.photo = '';
      st.photoUrl = '';
      st.consent = false;
      ov.querySelector('#lbConsent').checked = false;
      paintPrev();
      toast('مُسحتِ الصورةُ من الصدارة');
      var p = myProfile();
      writeMine({
        name: String(ov.querySelector('#lbName').value || '').trim(),
        photo: '',
        photoUrl: '',
        photoConsent: false,
        score: p ? scoreOf(p) : 0,
        rank: rankTitle(),
        updatedAt: Date.now()
      }, ['name', 'photo', 'photoUrl', 'photoConsent', 'score', 'rank', 'updatedAt']).then(function (r) {
        if (r.ok && onSaved) onSaved();
      });
    });
    ov.querySelector('#lbSave').addEventListener('click', function () {
      var nm = String(ov.querySelector('#lbName').value || '').trim().replace(/\s+/g, ' ');
      if (!validTripleName(nm)) {
        ov.querySelector('#lbNameErr').textContent = 'اكتبِ الاسمَ الثلاثيَّ كاملًا بحروفٍ عربيةٍ (ثلاثُ كلماتٍ على الأقل).';
        return;
      }
      var consent = ov.querySelector('#lbConsent').checked;
      var hasPhoto = !!(st.photo || st.photoUrl);
      if (hasPhoto && !consent) {
        ov.querySelector('#lbErr').textContent = 'لن تُرفعَ صورتُك بلا موافقتِك: علِّمْ مربّعَ الموافقةِ أو احذفِ الصورة.';
        return;
      }
      var p = myProfile();
      var fields = {
        name: nm,
        photo: st.photo || '',
        photoUrl: st.photoUrl || '',
        photoConsent: consent && hasPhoto,
        score: p ? scoreOf(p) : 0,
        rank: rankTitle(),
        updatedAt: Date.now()
      };
      ov.querySelector('#lbSave').disabled = true;
      writeMine(fields, ['name', 'photo', 'photoUrl', 'photoConsent', 'score', 'rank', 'updatedAt']).then(function (r) {
        ov.querySelector('#lbSave').disabled = false;
        if (!r.ok) {
          ov.querySelector('#lbErr').textContent = r.status === 401 || r.status === 403 ? 'انتهت جلسةُ الدخول؛ سجِّلِ الدخولَ من جديد.' : 'تعذّرَ الحفظ. أعِدِ المحاولة.';
          return;
        }
        close();
        toast('حُفظتْ بطاقتُك في الصدارة');
        if (onSaved) onSaved();
      });
    });
  }

  /* ---------- اللوحة ---------- */
  function rowHtml(e, i, mineId) {
    var isMe = mineId && e.id === mineId;
    var medal = i < 3 ? ['🥇', '🥈', '🥉'][i] : '';
    return '<div class="lb-row' + (isMe ? ' lb-me' : '') + '">' + '<span class="rk">' + (medal || ar(i + 1)) + '</span>' + '<span class="av">' + photoHtml(e) + '</span>' + '<span class="nm">' + esc(e.name || 'مستخدم') + (isMe ? ' <small class="lb-you">(أنت)</small>' : '') + '</span>' + '<span class="sc">' + ar(e.score) + '</span>' + (i < 3 ? '<button class="lb-cert-btn" data-place="' + i + '">شهادة</button>' : '') + '</div>';
  }

  function renderTop(rows, mine) {
    var box = document.getElementById('lbTop');
    if (!box) return;
    if (!rows.length) {
      box.innerHTML = '<p class="sub">لا أحدَ في الصدارةِ بعد؛ كنْ أوّلَ من يبلغُها.</p>';
      return;
    }
    var podium = rows.slice(0, 3).map(function (e, i) {
      var isMe = mine && e.id === mine.id;
      return '<div class="lb-podium-card lb-p' + (i + 1) + (isMe ? ' lb-me' : '') + '">' + '<div class="lb-podium-medal">' + ['🥇', '🥈', '🥉'][i] + '</div>' + '<div class="lb-podium-photo">' + photoHtml(e) + '</div>' + '<div class="lb-podium-name">' + esc(e.name || 'مستخدم') + (isMe ? ' <small class="lb-you">(أنت)</small>' : '') + '</div>' + '<div class="lb-podium-score">' + ar(e.score) + ' نقطة</div>' + '<button class="v5-btn gold lb-podium-btn" data-place="' + i + '">🏆 شهادته</button>' + '</div>';
    }).join('');
    var rest = rows.slice(3).map(function (e, i) {
      return rowHtml(e, i + 3, mine && mine.id);
    }).join('');
    box.innerHTML = '<div class="section-title"><span>🏆 الثلاثةُ الأوائل</span></div>' + '<div class="lb-podium">' + podium + '</div>' + (rest ? '<div class="section-title"><span>المتصدِّرون</span></div><div class="lb-list">' + rest + '</div>' : '');
    var btns = box.querySelectorAll('[data-place]');
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        b.addEventListener('click', function () {
          var pl = parseInt(b.getAttribute('data-place'), 10) || 0;
          certificateSheet(rows[pl], pl);
        });
      })(btns[i]);
    }
  }

  function renderMine(mine, rows) {
    var box = document.getElementById('lbMine');
    if (!box) return;
    var p = myProfile();
    var myScore = p ? scoreOf(p) : 0;
    var idx = -1;
    for (var i = 0; i < rows.length; i++) if (mine && rows[i].id === mine.id) {
      idx = i;
      break;
    }
    var html = '';
    if (idx >= 0) {
      html += '<div class="lb-mine-card"><div><b>مركزُك: ' + ar(idx + 1) + '</b><div class="lb-mine-sub">' + ar(myScore) + ' نقطة · ' + (idx < 3 ? 'أنت في منصّةِ التتويج — شهادتُك جاهزة' : 'من أعلى عشرينَ في فصيح') + '</div></div>' + '<div class="lb-mine-actions">' + (idx < 3 ? '<button class="v5-btn gold" id="lbMyCert">🏆 شهادتي</button>' : '') + '<button class="v5-btn ghost" id="lbEdit">✏️ بطاقتي</button></div></div>';
    } else {
      var gap = rows.length >= TOP_N ? Math.max(0, (rows[TOP_N - 1].score || 0) - myScore + 1) : 0;
      html += '<div class="lb-mine-card"><div><b>مركزُك: خارجَ العشرين</b><div class="lb-mine-sub">' + ar(myScore) + ' نقطة' + (gap ? ' · ينقصُك ' + ar(gap) + ' نقطةً لتبلغَ العشرين' : ' · واصلِ اللعبَ لتبلغَ العشرين') + '</div></div><div class="lb-mine-actions"><button class="v5-btn ghost" id="lbEdit">✏️ بطاقتي</button></div></div>';
    }
    box.innerHTML = html;
    var mc = box.querySelector('#lbMyCert');
    if (mc) mc.addEventListener('click', function () {
      certificateSheet(rows[idx], idx);
    });
    var ed = box.querySelector('#lbEdit');
    if (ed) ed.addEventListener('click', function () {
      gateSheet(mine, function () {
        load();
      });
    });
  }

  function renderLocal() {
    var box = document.getElementById('lbLocal');
    if (!box) return;
    var local = [];
    try {
      local = window.FaseehExtras && FaseehExtras.localLeaderboard ? FaseehExtras.localLeaderboard() : [];
    } catch (e) {
      local = [];
    }
    box.innerHTML = '<div class="section-title"><span>📱 حساباتُ هذا الجهاز</span></div>' + (local.length ? '<div class="lb-list">' + local.map(function (r, i) {
      return '<div class="lb-row"><span class="rk">' + ar(i + 1) + '</span><span class="av">' + esc(r.avatar || '🧑') + '</span><span class="nm">' + esc(r.name) + '</span><span class="sc">' + ar(r.score) + '</span></div>';
    }).join('') + '</div>' : '<p class="sub">لا حساباتَ محليّة.</p>');
  }

  function renderSignIn() {
    var box = document.getElementById('lbTop');
    if (!box) return;
    box.innerHTML = '<div class="lb-mine-card"><div><b>صدارةُ المستخدمينَ تحتاجُ تسجيلَ الدخول</b><div class="lb-mine-sub">بحسابِ جوجل ترى ترتيبَ المستخدمينَ كلِّهم وتشاركُ فيه باسمِك الثلاثيِّ وصورتِك. وحساباتُ جهازِك تبقى كما هي تحت.</div></div><div class="lb-mine-actions"><button class="v5-btn green" id="lbSignIn">تسجيلُ الدخولِ بحسابِ جوجل</button></div></div>';
    var b = box.querySelector('#lbSignIn');
    b.addEventListener('click', function () {
      if (!isApp()) {
        toast('تسجيلُ الدخولِ متاحٌ داخلَ التطبيقِ فقط');
        return;
      }
      b.disabled = true;
      b.textContent = 'جارٍ الدخول…';
      signIn().then(function (r) {
        b.disabled = false;
        b.textContent = 'تسجيلُ الدخولِ بحسابِ جوجل';
        if (!r.ok) {
          toast(r.error === 'timeout' ? 'لم يكتملِ الدخول' : 'تعذّرَ الدخول');
          return;
        }
        load();
      });
    });
  }

  function load() {
    var top = document.getElementById('lbTop');
    var mineBox = document.getElementById('lbMine');
    if (!top) return;
    top.innerHTML = '<p class="sub">جارٍ التحميل…</p>';
    if (mineBox) mineBox.innerHTML = '';
    sync().then(function () {
      return Promise.all([readTop(), readMine()]);
    }).then(function (res) {
      var t = res[0],
        mine = res[1];
      /* إن تعذّرت قراءةُ بطاقتي وحدَها، فصفّي في القائمةِ نفسِها يقومُ مقامَها */
      if (!mine && t.ok) {
        var mu = uid();
        for (var q = 0; q < t.rows.length; q++) if (t.rows[q].id === mu) {
          mine = t.rows[q];
          break;
        }
      }
      if (!t.ok) {
        top.innerHTML = '<div class="lb-mine-card"><div><b>تعذّرَ تحميلُ الصدارة</b><div class="lb-mine-sub">' + (t.status === 401 || t.status === 403 ? 'انتهت جلسةُ الدخول؛ سجِّلِ الدخولَ من جديد.' : 'أعِدِ المحاولة.') + '</div></div><div class="lb-mine-actions"><button class="v5-btn gold" id="lbRetry">إعادةُ المحاولة</button></div></div>';
        var rb = top.querySelector('#lbRetry');
        if (rb) rb.addEventListener('click', function () {
          if (t.status === 401 || t.status === 403) {
            signOut();
            renderSignIn();
            return;
          }
          load();
        });
        return;
      }
      renderTop(t.rows, mine);
      renderMine(mine, t.rows);
      var inTop = false;
      for (var i = 0; i < t.rows.length; i++) if (mine && t.rows[i].id === mine.id) inTop = true;
      if (inTop && (!mine || !mine.name || !(mine.photo || mine.photoUrl) || !mine.consent)) {
        var day = new Date().toISOString().slice(0, 10);
        if (ls(LS_ASKED) !== day) {
          lsSet(LS_ASKED, day);
          gateSheet(mine, function () {
            load();
          });
        }
      }
    })['catch'](function () {
      top.innerHTML = '<p class="sub">تعذّرَ تحميلُ الصدارة. أعِدِ المحاولة.</p>';
      /* ١٣٢: زرُّ إعادةٍ حقيقيٌّ تحتَ السطر */
      if (window.FaseehRetryLine) {
        var _lbWrap = document.createElement('div');
        top.appendChild(_lbWrap);
        window.FaseehRetryLine(_lbWrap, 'تعذّرَ تحميلُ الصدارة.', function () { load(); });
      }
    });
  }

  function open() {
    var old = document.getElementById('lbSheet');
    if (old) old.remove();
    var ov = el('<div class="v5-overlay" id="lbSheet"><div class="v5-sheet lb-sheet">' + '<button class="v5-close">✕</button>' + '<h2>🏅 لوحةُ الصدارة</h2>' + '<p class="sub">' + esc(SCORE_NOTE) + '</p>' + '<div id="lbTop"></div>' + '<div id="lbMine"></div>' + '<div id="lbLocal"></div>' + '<p class="lb-score-note">ترتيبُكَ = نقاطُكَ من الإجاباتِ الصحيحةِ + ٥ × أفضلِ نتيجةٍ لك في سباقِ البرق.</p>' + '</div></div>');
    document.body.appendChild(ov);
    function close() {
      ov.remove();
    }
    ov.querySelector('.v5-close').addEventListener('click', close);
    ov.addEventListener('click', function (e) {
      if (e.target === ov) close();
    });
    renderLocal();
    if (!cfg()) {
      document.getElementById('lbTop').innerHTML = '<p class="sub">صدارةُ المستخدمينَ تحتاجُ إعدادَ السحابةِ (Firebase).</p>';
      return;
    }
    if (!adoptExisting() || !signedIn()) {
      renderSignIn();
      return;
    }
    load();
  }

  /* ---------- تصدير ---------- */
  window.FaseehBoard = {
    open: open,
    scoreOf: scoreOf,
    scoreNote: SCORE_NOTE,
    sync: sync,
    gate: gateSheet,
    certificate: renderRankCertificateCanvas,
    signedIn: signedIn,
    signIn: signIn,
    signOut: signOut,
    validTripleName: validTripleName
  };

  /* مزامنةٌ خفيفةٌ عندَ الإقلاع: كي يظهرَ المستخدمُ في الصدارةِ بلا أن يفتحَ اللوحة */
  try {
    if (document.readyState === 'complete') setTimeout(function () {
      try {
        if (adoptExisting() && signedIn()) sync();
      } catch (e) {}
    }, 6000);else window.addEventListener('load', function () {
      setTimeout(function () {
        try {
          if (adoptExisting() && signedIn()) sync();
        } catch (e) {}
      }, 6000);
    });
  } catch (e) {}
})();

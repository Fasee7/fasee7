function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* =====================================================================
   فصيح ٦٫٠٠ — قارئُ القصصِ المسموعةِ + تحميلُ الصوتِ داخلَ التطبيقِ:
   • الخطُّ المستقيمُ: مشاهدٌ بـ next حصرًا والنهايةُ ending — وchoices مدعومٌ بالبنيةِ لا يُشترَطُ.
   • النصوصُ والأغلفةُ في الـAPKِ، والصوتُ يُحمَّلُ عندَ الطلبِ عبرَ الجسرِ الأصليِّ (بلا متصفحٍ ولا تطبيقٍ خارجيٍّ)
     ويُخزَّنُ محليًّا فيبقى يعملُ بلا نتٍّ بعدَهُ — والنصُّ قابلٌ للقراءةِ دائمًا.
   • حالاتُ التحميلِ (نصوصٌ معتمدةٌ): «تحميل صوت القصة» / «جارٍ تحميل الصوت… ٪» / «محفوظ ✓» /
     «تعذّر التحميل — أعِدِ المحاولة» / «حمّل صوت كل القصص» — ولا نصَّ «يحتاجُ اتصال» في أيِّ موضعٍ.
   • الطابورُ واحدٌ متتابعٌ، إعادةُ محاولةٍ آليةٍ ×3 (2ث/5ث/10ث)، استئنافٌ من الجسرِ بـ.part.
   • في الويبِ (بلا جسرٍ): التشغيلُ من المسارِ النسبيِّ فقط بلا أزرارِ تحميلٍ.
   ===================================================================== */
(function () {
  /* أسماءُ المستوياتٍ المعروضة (قرارُ المالكِ ١٨ ديسمبر): «محبو اللغة» لا «محب» */
  var LVL_LABEL = {
    'ناشئ': 'الناشئة',
    'شباب': 'الشباب',
    'محب': 'محبو اللغة',
    'متخصص': 'المتخصصون'
  };
  'use strict';
  var DATA = null; /* القصصُ بعدَ التطبيعِ */
  var curCat = 'all';
  var cur = null; /* { st, order:[sids], idx } */

  /* أدواتٌ كانت في كتلةِ الصوتِ المحذوفةِ ويستعملُها القارئُ والمكتبة */
  var posKey = function posKey(s) {
    return 'faseeh_story_pos_' + s;
  };
  var doneKey = function doneKey(s) {
    return 'faseeh_story_done_' + s;
  };
  var ls = {
    get: function get(k) {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    set: function set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch (e) {}
    },
    del: function del(k) {
      try {
        localStorage.removeItem(k);
      } catch (e) {}
    }
  };
  function esc(x) {
    return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  }
  /* ٦٫٠٣٫٤ (قرارُ حماده ١٨ ديسمبر، رسالةٌ صوتيّة): لا صوتَ للقصصِ إطلاقًا —
     حُذفت كتلةُ التحميلِ والتشغيلِ كاملةً، والقصصُ تُقرأُ فقط. */
  /* ---------- تحميلُ ملفِّ القصصِ (fetch→XHR تراجعيٌّ كما كان) ---------- */
  var loadedOnce = false;
  function loadJSON(path, cb) {
    var usedXhr = false;
    var xhr = function xhr() {
      if (usedXhr) {
        cb(null);
        return;
      }
      usedXhr = true;
      try {
        var x = new XMLHttpRequest();
        x.open('GET', path, true);
        x.onload = function () {
          try {
            cb(JSON.parse(x.responseText));
          } catch (e) {
            cb(null);
          }
        };
        x.onerror = function () {
          return cb(null);
        };
        x.send();
      } catch (e) {
        cb(null);
      }
    };
    try {
      fetch(path).then(function (r) {
        if (!r.ok) throw 0;
        return r.json();
      }).then(function (j) {
        return cb(j);
      }).catch(xhr);
      setTimeout(function () {
        if (!DATA) xhr();
      }, 2500);
    } catch (e) {
      xhr();
    }
  }
  function normalize(j) {
    if (!j || !Array.isArray(j.stories)) return [];
    return j.stories.filter(function (s) {
      return s && s.slug && s.start && s.scenes && _typeof(s.scenes) === 'object';
    }).map(function (s) {
      return {
        slug: String(s.slug),
        title: String(s.title || s.slug),
        source: String(s.source || ''),
        category: String(s.cat || s.category || 'general'),
        level: String(s.level || ''),
        teaser: String(s.teaser || ''),
        minutes: Number(s.minutes) || 0,
        cover: String(s.cover || 'img/' + s.slug + '.jpg'),
        start: String(s.start),
        scenes: s.scenes
      };
    });
  }

  /* نسخةٌ خاصّة: البياناتُ محزومةٌ في js/faseeh-stories-data.js — تُقرأُ فورًا بلا شبكةٍ ولا XHR.
     السببُ: الصفحةُ من file:// وWebView يمنعُ fetch/XHR من أصلِ file، فكانت الشاشةُ تعلّقُ على الجلب. */
  try {
    if (window.FASEEH_STORIES_DATA && !DATA) DATA = normalize(window.FASEEH_STORIES_DATA);
  } catch (e) {}
  function orderOf(st) {
    var out = [];
    var seen = {};
    var sid = st.start;
    while (sid && st.scenes[sid] && !seen[sid] && out.length < 300) {
      seen[sid] = 1;
      out.push(sid);
      var sc = st.scenes[sid];
      sid = sc.choices && sc.choices[0] && sc.choices[0].goto ? String(sc.choices[0].goto) : sc.next;
    }
    return out;
  }
  function rerenderLibraryIfVisible() {
    if (document.querySelector('#screen-stories') && !document.querySelector('.st2-ov')) {
      if (DATA && DATA.length && window.FaseehRenderStories) window.FaseehRenderStories();
    }
  }

  /* ---------- الاستيلاءُ على شاشةِ القصصِ ---------- */
  function takeover(root, cat) {
    if (!DATA || !DATA.length) {
      try {
        boot();
      } catch (e) {}
      return false;
    }
    if (!root) return false;
    renderLibrary(root, cat);
    return true;
  }
  var CAT_ICON = {
    'طريفة': '🎭',
    'حكمة': '📖',
    'عبرة': '💡',
    'بطولة': '🛡️',
    'ذكاء': '🧠',
    'كرم': '🤲'
  };
  function catsOf() {
    var cnt = {};
    DATA.forEach(function (s) {
      cnt[s.category] = (cnt[s.category] || 0) + 1;
    });
    return Object.keys(cnt).sort(function (a, b) {
      return cnt[b] - cnt[a];
    }).map(function (c) {
      return {
        id: c,
        label: c,
        icon: CAT_ICON[c] || '📖'
      };
    });
  }
  function wordsOf(st) {
    var n = 0;
    Object.keys(st.scenes).forEach(function (sid) {
      var t = st.scenes[sid] && st.scenes[sid].text;
      if (t) n += String(t).trim().split(/\s+/).length;
    });
    return n;
  }
  /* 6.02.3: كلُّ عددٍ في نصٍّ ظاهرٍ هنديٌّ — لا لاتينيَّ في الشاشةِ نفسِها */
  function arN(n) {
    return String(n == null ? '' : n).replace(/[0-9]/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[+d];
    });
  }
  function arCount(n, one, two, few, many) {
    return n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? arN(n) + ' ' + few : arN(n) + ' ' + many;
  }
  function renderLibrary(root, cat) {
    if (cat) curCat = cat === 'all' || DATA.some(function (s) {
      return s.category === cat;
    }) ? String(cat) : 'all';
    if (window.FaseehRenderStories) {
      try {
        window.FaseehRenderStories._cat = curCat;
      } catch (e) {}
    }
    var list = DATA.filter(function (s) {
      return curCat === 'all' || s.category === curCat;
    });
    var doneN = DATA.filter(function (s) {
      return ls.get(doneKey(s.slug)) === '1';
    }).length;
    root.innerHTML = '';
    var chips = document.createElement('div');
    chips.className = 'story-cats';
    chips.innerHTML = [{
      id: 'all',
      label: 'الكل',
      icon: '📚'
    }].concat(catsOf()).map(function (c) {
      return '<button type="button" class="story-cat' + (c.id === curCat ? ' on' : '') + '" data-cat="' + esc(c.id) + '">' + c.icon + ' ' + esc(c.label) + '</button>';
    }).join('');
    chips.querySelectorAll('.story-cat').forEach(function (b) {
      return b.addEventListener('click', function () {
        curCat = b.dataset.cat;
        renderLibrary(root);
      });
    });
    var head = document.createElement('div');
    head.className = 'st2-head';
    head.innerHTML = '<div class="st2-title">📖 مكتبةُ القصص</div>' + '<div class="st2-sub">' + arN(DATA.length) + ' قصةً • أنجزتَ ' + arN(doneN) + ' منها</div>';
    root.appendChild(head);
    root.appendChild(chips);
    /* ٦٫٠٣: لا صوتَ بعدُ (ملفاتُ stories-audio ترجع 404) — أُخفي زرُّ التحميلِ وزرُّ الاستماع، وبقي المسارُ في الشيفرةِ ليعودَ بلا إعادةِ كتابة. */
    var grid = document.createElement('div');
    grid.className = 'st2-grid';
    list.forEach(function (st) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'st2-card' + (ls.get(doneKey(st.slug)) === '1' ? ' st2-done' : '');
      card.style.backgroundImage = 'linear-gradient(180deg,rgba(10,30,22,.04),rgba(10,30,22,.62)), url("' + st.cover + '")';
      /* ٢٨١: القصُّ يُضبَطُ في css/faseeh-103.css (‏auto 168% · top) لأنّه كان يغلبُ الـinline بـ!important */
      /* ٢٧٩: المشهدُ الأوّلُ ليس «متابعة» — كان الموضعُ يُكتبُ عندَ كلِّ فتحٍ فيظهرُ شعارُ متابعةٍ كاذبٌ عندَ المشهدِ ١ */
      var pos = ls.get(posKey(st.slug));
      if (pos && orderOf(st).indexOf(pos) <= 0) pos = null;
      var nSc = Object.keys(st.scenes).length;
      var sub = st.teaser || arCount(nSc, 'مشهدٌ واحدٌ', 'مشهدانِ', 'مشاهد', 'مشهدًا') + ' • ' + arCount(wordsOf(st), 'كلمةٌ واحدةٌ', 'كلمتانِ', 'كلمات', 'كلمةً');
      /* ١٣٣: الغلافُ المقصوصُ يتركُ ثلثًا فارغًا — علامةٌ مائيّةٌ هادئةٌ من صنفِ القصة */
      var CAT_ICON = { 'كرم': '💐', 'عبرة': '💡', 'حكمة': '📖', 'طريفة': '🃏', 'بطولة': '🛡️', 'ذكاء': '🧠' };
      var wm = CAT_ICON[String(st.category || st.cat || '').trim()] || '❖';
      /* ١٣٦: عنوانٌ واحدٌ فقط — عنوانُ الغلافِ الكريميُّ الكبير، ولا تكرارَ في المتن.
         وعنوانُ المتنِ يظهرُ فقط إن لم تُحمَّلْ صورةُ الغلاف (onerror أدناه). */
      var inner = '<span class="st2-wm" aria-hidden="true">' + wm + '</span>' +
        '<div class="st2-body">' +
        /* ٢٨١: عنوانُ القصةِ يظهرُ مرّةً واحدةً في لوحةِ النصِّ (st2-body-t)، والعنوانُ المحروقُ
           في أسفلِ صورةِ الغلافِ يُقصُّ بتكبيرِ الخلفيّةِ من أعلاها فلا يُرى. */
        '<b class="st2-body-t">' + esc(st.title) + '</b>' +
        '<span class="st2-mins">' + esc(st.minutes ? arN(st.minutes) + ' دقائق' : LVL_LABEL[st.level] || st.level || '') + '</span>' +

        '<p>' + esc(sub) + '</p>' +
        (st.source ? '<small>' + esc(st.source) + '</small>' : '') +
        (pos ? '<span class="st2-resume">⏸ متابعةٌ عندَ المشهدِ ' + arN(esc(String(pos).replace(/^s/, ''))) + '</span>' : '') +
        (ls.get(doneKey(st.slug)) === '1' ? '<span class="st2-badge">✓ مُنجَزةٌ</span>' : '') +
        '</div>';
      card.innerHTML = inner;
      /* ١٣٦: الغلافُ هو حاملُ العنوان؛ فإن سقطَ ظهرَ عنوانُ المتنِ */
      try {
        var _probe = new Image();
        _probe.onerror = function () {
          var ct = card.querySelector('.st2-cover-t'), bt = card.querySelector('.st2-body-t');
          if (ct) ct.hidden = true;
          if (bt) bt.hidden = false;
        };
        _probe.src = st.cover;
      } catch (e) {}
      card.addEventListener('click', function () {
        return openStory(st.slug);
      });
      grid.appendChild(card);
    });
    root.appendChild(grid);
    if (!list.length) {
      var empty = document.createElement('div');
      empty.className = 'st2-empty';
      empty.textContent = 'لا قصصَ في هذا التصنيفِ بعدُ — قادمةٌ قريبًا بإذنِ اللهِ.';
      root.appendChild(empty);
    }
  }
  function openStory(slug) {
    var st = DATA.find(function (s) {
      return s.slug === slug;
    });
    if (!st) return;
    var order = orderOf(st);
    cur = {
      st: st,
      order: order,
      idx: 0
    };
    var saved = ls.get(posKey(st.slug));
    if (saved && order.indexOf(saved) > 0) cur.idx = order.indexOf(saved);
    var ov = document.querySelector('.st2-ov');
    if (ov) ov.remove();
    ov = document.createElement('div');
    ov.className = 'st2-ov';
    ov.addEventListener('click', function (e) {
      if (e.target === ov) closeViewer();
    });
    var sheet = document.createElement('div');
    sheet.className = 'st2-sheet';
    sheet.style.backgroundImage = 'linear-gradient(180deg,rgba(8,26,19,.32),rgba(8,26,19,.82)), url("' + st.cover + '")';
    ov.appendChild(sheet);
    document.body.appendChild(ov);
    renderScene();
  }
  function closeViewer() {
    var ov = document.querySelector('.st2-ov');
    if (ov) ov.remove();
    cur = null;
    if (window.FaseehRenderStories) window.FaseehRenderStories();
  }
  function renderScene() {
    /* ١١٥: القصةُ كاملةً في عرضٍ واحدٍ قابلٍ للتمرير، بفاصلٍ بينَ المقاطعِ،
       بدلَ التنقّلِ مشهدًا مشهدًا بزرَّيِ «التالي/السابق». */
    var st = cur.st,
      order = cur.order;
    /* ٢٧٩: لا يُكتبُ الموضعُ هنا — الكتابةُ عند كلِّ فتحٍ كانت تمحو موضعَ القارئِ فترجعه دائمًا إلى المشهدِ الأوّل. */
    var sheet = document.querySelector('.st2-sheet');
    if (!sheet) return;
    var total = order.length;
    var parts = order.map(function (sid, i) {
      var sc = st.scenes[sid] || {};
      var sep = total > 1 ? '<div class="st2-sep" role="separator"><span>المقطعُ ' + arN(i + 1) + ' من ' + arN(total) + '</span></div>' : '';
      return '<div class="st2-scene" data-scene="' + esc(String(sid)) + '">' + sep + '<div class="st2-text">' + esc(sc.text || '') + '</div></div>';
    }).join('');
    sheet.innerHTML = '<button class="st2-x" type="button">✕</button>' +
      '<div class="st2-head"><b>' + esc(st.title || '') + '</b><div class="st2-count">' + arN(total) + ' مقاطعَ · اقرأها كلّها ثمَّ أنهِها</div></div>' +
      '<div class="st2-full">' + parts + '</div>' +
      '<div class="st2-actions"><button class="st2-nav st2-fin" type="button">أنهيتُ القصة ✓</button></div>';
    sheet.querySelector('.st2-x').addEventListener('click', closeViewer);
    var fin = sheet.querySelector('.st2-fin');
    if (fin) fin.addEventListener('click', function () {
      ls.set(doneKey(st.slug), '1');
      ls.del(posKey(st.slug));
      closeViewer();
    });
    try {
      /* ٢٧٩: يُستعادُ الموضعُ المحفوظُ عندَ الفتح، ويُحفَظُ مع التمريرِ أوّلُ مقطعٍ ظاهرٍ — بدلَ الرجوعِ إلى الأعلى دائمًا. */
      var full = sheet.querySelector('.st2-full');
      if (full) {
        var startSid = cur.idx > 0 && order[cur.idx] ? order[cur.idx] : null;
        var el = null;
        var nodes0 = full.querySelectorAll('.st2-scene');
        for (var q = 0; startSid && q < nodes0.length; q++) {
          if (nodes0[q].getAttribute('data-scene') === String(startSid)) { el = nodes0[q]; break; }
        }
        if (el) full.scrollTop += el.getBoundingClientRect().top - full.getBoundingClientRect().top;
        else full.scrollTop = 0;
        var ticking = false;
        var remember = function () {
          ticking = false;
          var top = full.getBoundingClientRect().top;
          var nodes = full.querySelectorAll('.st2-scene');
          var pick = nodes.length ? nodes[0] : null;
          for (var i = 0; i < nodes.length; i++) {
            if (nodes[i].getBoundingClientRect().top - top <= 8) pick = nodes[i];
          }
          var sid = pick ? pick.getAttribute('data-scene') : null;
          if (sid) {
            ls.set(posKey(st.slug), sid);
            var ix = order.indexOf(sid);
            if (ix >= 0) cur.idx = ix;
          }
        };
        full.addEventListener('scroll', function () {
          if (ticking) return;
          ticking = true;
          if (window.requestAnimationFrame) window.requestAnimationFrame(remember); else setTimeout(remember, 16);
        }, false);
        remember();
      }
    } catch (e) {}
  }
  var bootStarted = false;
  function boot() {
    if (bootStarted && DATA) return; /* لا قراءةَ ثانيةً إن كانتِ البياناتُ حاضرة */
    bootStarted = true;
    loadJSON('stories.json', function (j) {
      DATA = normalize(j);
      if (DATA.length && window.FaseehRenderStories) {
        var scr = document.getElementById('screen-stories');
        if (scr && scr.classList.contains('active')) window.FaseehRenderStories();
      }
    });
  }
  window.FaseehStoriesV2 = {
    takeover: takeover,
    openStory: openStory,
    boot: boot,
    count: function count() {
      return DATA ? DATA.length : 0;
    },
    _debug: {
      normalize: normalize,
      orderOf: orderOf,
      setData: function setData(v) {
        DATA = v;
      },
      setBridge: function setBridge(v) {
        try {
          window.AndroidBridge = v;
        } catch (e) {}
      }
    }
  };
  /* ٦٫٠٣٫٤: لا تُقرأُ القصصُ عندَ الإقلاعِ — تُقرأُ عندَ أوّلِ فتحٍ لشاشتها (قياسُ ١٨ ديسمبر:
     جلبٌ وتحليلٌ في كلِّ تشغيلٍ ولو لم يفتحِها المستخدم). */
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', function () {});
  }
})();
/* ============================================================
   فَصِيح — مُشَغِّلُ المُوسِيقَى المُتَعَدِّدُ الأَنْمَاط
   (حَمَاسِيَّةة • هادئة • طربية أصيلة + "موسيقتي" للملفات المحلية)
   ============================================================ */
(function () {
  'use strict';

  // المسارات الأصلية المُولَّدة (١٠٠٪ ألحان عربية على مقامات حقيقية)
  var TRACKS = [/* ===== حَمَاسِيَّةة ===== */
  {
    id: 'epic_orchestral',
    cat: 'hama',
    name: 'مشهدُ البطولة',
    maqam: 'سينمائي',
    inst: 'أوركسترا فيلمية',
    file: 'audio/epic_orchestral.ogg'
  }, {
    id: 'epic_march',
    cat: 'hama',
    name: 'طبولُ التحدي',
    maqam: 'حَمَاسِيَّة',
    inst: 'أوركسترا وطبول',
    file: 'audio/epic_march.ogg'
  }, {
    id: 'epic_synth',
    cat: 'hama',
    name: 'ليالي المشرق',
    maqam: 'شرقي حديث',
    inst: 'إيقاع شرقي معاصر',
    file: 'audio/epic_synth.ogg'
  }, /* ===== هادئة ===== */
  {
    id: 'calm_nay_hijaz',
    cat: 'hadi',
    name: 'سكونُ الليل',
    maqam: 'هادئ',
    inst: 'موسيقى تأملية',
    file: 'audio/calm_nay_hijaz.ogg'
  }, {
    id: 'calm_piano',
    cat: 'hadi',
    name: 'هدوءُ الصباح',
    maqam: 'هادئ',
    inst: 'بيانو هادئ',
    file: 'audio/calm_piano.ogg'
  }, {
    id: 'calm_bells_saba',
    cat: 'hadi',
    name: 'ضوءُ القمر',
    maqam: 'هادئ',
    inst: 'أجواء تأملية',
    file: 'audio/calm_bells_saba.ogg'
  }, /* ===== طربية ===== */
  {
    id: 'tarab_oud_rast',
    name: 'قافلةُ الصحراء',
    cat: 'tarab',
    maqam: 'شرقي أصيل',
    inst: 'عود وإيقاع شرقي',
    file: 'audio/tarab_oud_rast.ogg'
  }, {
    id: 'tarab_qanun_bayati',
    name: 'أسطورةُ الشرق',
    cat: 'tarab',
    maqam: 'شرقي أصيل',
    inst: 'آلات شرقية أصيلة',
    file: 'audio/tarab_qanun_bayati.ogg'
  }, {
    id: 'tarab_santur_kurd',
    cat: 'tarab',
    name: 'عزفُ الشوق',
    maqam: 'شرقي أصيل',
    inst: 'آلات شرقية أصيلة',
    file: 'audio/tarab_santur_kurd.ogg'
  }, /* ===== صوفية ===== */
  {
    id: 'sufi_daf',
    cat: 'sufi',
    name: 'أنشودةُ الروح',
    maqam: 'روحاني',
    inst: 'نشيد وتسبيح موقّع',
    file: 'audio/sufi_daf.ogg'
  }, /* ===== أندلسية ===== */
  {
    id: 'andalus_muwashshah',
    cat: 'andalus',
    name: 'قلبُ الأندلس',
    maqam: 'أندلسي',
    inst: 'قيثارة أندلسية',
    file: 'audio/andalus_muwashshah.ogg'
  }, /* ===== خليجية ===== */
  {
    id: 'khaliji_oud',
    cat: 'khaliji',
    name: 'إيقاعُ العالم',
    maqam: 'شرقي عالمي',
    inst: 'إيقاعات شرقية',
    file: 'audio/khaliji_oud.ogg'
  }];
  /* 6.03/٥٢: مقطعٌ واحدٌ صغيرٌ مضمَّنٌ (٧٩٣ ك.ب) يعملُ بلا شبكةٍ في أوّلِ تشغيل،
     وبقيّةُ المقاطعِ تُجلبُ عند الطلبِ وتُحفظُ على الجهازِ ثمَّ تُقرأُ منهُ. */
  var FALLBACK = 'audio/_fallback.ogg';
  /* ٦٫٠٣٫١٣: مقطوعاتٌ مشحونةٌ داخلَ الحزمةِ تعملُ بلا شبكةٍ ولا تنزيل (صارت سبعًا في ١٫٢٠).
     والسادسةُ (الخليجية) تبقى تنزيلًا. */
  var LOCAL_TRACKS = {
    /* ١٫٢٠: «مشهدُ البطولة» و«ليالي المشرق» كانا بلا ملفٍّ فيُشغَّلُ البديلُ مكانَهما — شُحِنا */
    epic_orchestral: 'epic_orchestral.ogg',
    epic_synth: 'epic_synth.ogg',
    epic_march: 'epic_march.ogg',
    calm_piano: 'calm_piano.ogg',
    tarab_santur_kurd: 'tarab_santur_kurd.ogg',
    sufi_daf: 'sufi_daf.ogg',
    andalus_muwashshah: 'andalus_muwashshah.ogg',
    /* ١٠١: الخمسةُ التي شُحنت في ٩٦ كانت بلا تسجيلٍ هنا فيُشغَّلُ البديلُ بدلَها */
    calm_nay_hijaz: 'calm_nay_hijaz.ogg',
    calm_bells_saba: 'calm_bells_saba.ogg',
    tarab_oud_rast: 'tarab_oud_rast.ogg',
    tarab_qanun_bayati: 'tarab_qanun_bayati.ogg',
    khaliji_oud: 'khaliji_oud.ogg'
  };
  /* نفسُ أصلِ البنوك: تبديلُ FASEEH_PACKS_BASE يبدّلُ الاثنين معًا، والافتراضُ جارُ banks/ */
  var AUDIO_BASE = function () {
    var b = typeof window !== 'undefined' && window.FASEEH_PACKS_BASE || '';
    if (b) return String(b).replace(/banks\/?$/, 'audio/');
    return 'https://fasee7.github.io/fasee7/audio/';
  }();
  var AUDIO_CACHE_KEY = 'faseeh_audio_cache_v1';
  /* ربطُ المقطوعاتِ المشحونةِ بأسمائها في القائمة */
  TRACKS.forEach(function (t) { if (LOCAL_TRACKS[t.id]) t.local = LOCAL_TRACKS[t.id]; });
  var CATS = {
    hama: {
      label: 'حَمَاسِيَّة',
      color: '#e0563b'
    },
    hadi: {
      label: 'هَادِئَة',
      color: '#2f8f7a'
    },
    tarab: {
      label: 'طَرَبِيَّة أَصِيلَة',
      color: '#b8860b'
    },
    sufi: {
      label: 'صُوفِيَّة',
      color: '#6d5a9e'
    },
    andalus: {
      label: 'أَنْدَلُسِيَّة',
      color: '#8b5e3c'
    },
    khaliji: {
      label: 'خَلِيجِيَّة',
      color: '#c2410c'
    }
  };
  var FaseehMusic = {
    TRACKS: TRACKS,
    CATS: CATS,
    current: null,
    audio: null,
    userTracks: [],
    // ملفات "موسيقتي" المحلية
    userIndex: -1,
    mode: 'builtin',
    // builtin | user
    loop: true,
    shuffle: false,
    volume: 0.5,
    _muted: false,
    onState: null,
    // كتم شامل (يُستدعى من زر السماعة الرئيسي): يوقف التشغيل الحالي ويمنع أي تشغيل جديد
    setMuted: function setMuted(m) {
      this._muted = !!m;
      if (m && this.audio && !this.audio.paused) {
        try {
          this.audio.pause();
        } catch (e) {}
      }
      this._emit();
    },
    init: function init(volume, loop, shuffle) {
      if (typeof volume === 'number') this.volume = volume;
      if (typeof loop === 'boolean') this.loop = loop;
      if (typeof shuffle === 'boolean') this.shuffle = shuffle;
    },
    _emit: function _emit() {
      if (this.onState) try {
        this.onState(this.status());
      } catch (e) {}
    },
    status: function status() {
      return {
        current: this.current ? {
          id: this.current.id,
          name: this.current.name,
          maqam: this.current.maqam,
          cat: this.current.cat
        } : null,
        playing: !!(this.audio && !this.audio.paused && this.audio.readyState > 0),
        loading: !!(this.audio && !this._error && this.audio.readyState < 3),
        error: this._error || '',
        volume: this.volume,
        loop: this.loop,
        shuffle: this.shuffle,
        mode: this.mode,
        userTracks: this.userTracks.map(function (t) {
          return t.name;
        })
      };
    },
    play: function play(trackId) {
      var t = TRACKS.find(function (x) {
        return x.id === trackId;
      });
      if (!t) return;
      this.mode = 'builtin';
      this.current = t;
      this._start(t);
    },
    /* ===== مخزونُ الموسيقى على الجهاز (بناء ٥٢) ===== */_cache: function _cache() {
      try {
        return JSON.parse(localStorage.getItem(AUDIO_CACHE_KEY) || '{}');
      } catch (e) {
        return {};
      }
    },
    _saveCache: function _saveCache(m) {
      try {
        localStorage.setItem(AUDIO_CACHE_KEY, JSON.stringify(m));
      } catch (e) {}
    },
    _fileUrl: function _fileUrl(id) {
      /* 6.4: ask the native layer for the real path (files dir differs per user and
         profile; the old hard-coded /data/data/com.faseeh.app/files/... failed). */
      try {
        var B = window.AndroidBridge;
        if (B && typeof B.audioFileUrl === 'function') {
          var u = B.audioFileUrl('audio/' + id + '.ogg');
          if (u) return String(u);
        }
      } catch (e) {}
      return 'file:///data/data/com.faseeh.app/files/audio/' + id + '.ogg';
    },
    cachedBytes: function cachedBytes() {
      var m = this._cache();
      return Object.keys(m).reduce(function (s, k) {
        return s + (m[k] && m[k].bytes || 0);
      }, 0);
    },
    cachedCount: function cachedCount() {
      return Object.keys(this._cache()).length;
    },
    clearCache: function clearCache() {
      var m = this._cache(),
        B = window.AndroidBridge;
      Object.keys(m).forEach(function (id) {
        try {
          B && B.deletePack && B.deletePack('audio/' + id + '.ogg');
        } catch (e) {}
      });
      this._saveCache({});
      if (this.current && this.current.id && this.audio) this._start(this.current);
      this._emit();
      return true;
    },
    /* ١٫٢٠: هل المقطوعةُ جاهزةٌ للسماع؟ (مشحونةٌ أو منزَّلة) */
    isReady: function isReady(id) {
      try {
        return !!LOCAL_TRACKS[id] || !!this._cache()[id];
      } catch (e) {
        return !!LOCAL_TRACKS[id];
      }
    },
    /* تنزيلٌ بلا تشغيلٍ ولا بديل: يُنادى من زرِّ «تُنزَّل عند الطلب» */
    download: function download(id, cb) {
      var self = this;
      if (this.isReady(id)) { if (cb) cb(true); return; }
      this._download(id);
      var n = 0;
      var t = setInterval(function () {
        n++;
        if (self.isReady(id)) { clearInterval(t); if (cb) cb(true); }
        else if (n >= 60) { clearInterval(t); if (cb) cb(false); }
      }, 1000);
    },
    _download: function _download(id) {
      var _this = this;
      var B = window.AndroidBridge;
      if (!B || typeof B.bankGet !== 'function' || !id) return;
      this._dl = this._dl || {};
      if (this._dl[id]) return;
      this._dl[id] = true;
      var rid = 'au' + Date.now() + '_' + id;
      /* 6.4: one waiter per request id instead of replacing the single global handler,
         so two parallel downloads no longer lose each other's completion. */
      window.__bankWaiters = window.__bankWaiters || {};
      if (!window.__onBankDone) {
        window.__onBankDone = function (r, ok, info) {
          var w = window.__bankWaiters && window.__bankWaiters[r];
          if (!w) return;
          delete window.__bankWaiters[r];
          try {
            w(r, ok, info);
          } catch (e) {}
        };
      }
      window.__bankWaiters[rid] = function (r, ok, info) {
        try {
          delete _this._dl[id];
        } catch (e) {}
        if (!ok) return;
        var m = _this._cache();
        var sz = 0;
        try {
          var parsed = typeof info === 'string' ? JSON.parse(info) : info;
          sz = (parsed && parsed.bytes) || 0;
        } catch (e) {
          sz = 0;
        }
        m[id] = {
          bytes: sz,
          ts: Date.now()
        };
        _this._saveCache(m);
        /* وصلَ المقطعُ والمستخدمُ يسمعُهُ: يُستبدلُ به من موضعِهِ نفسِهِ، وإن لم يُقرأ يرجعُ للمضمَّنِ بلا رسالة */
        if (_this.current && _this.current.id === id && _this.audio) {
          var at = _this.audio.currentTime || 0;
          _this._start(_this.current, at);
        }
      };
      try {
        B.bankGet(rid, AUDIO_BASE + id + '.ogg', 'audio/' + id + '.ogg');
      } catch (e) {}
    },
    _start: function _start(t, seekTo) {
      var _this2 = this;
      this._error = '';
      try {
        if (this.audio) {
          try {
            this.audio.pause();
          } catch (e) {}
        }
        var cached = !!(t && t.id && this._cache()[t.id]);
        var src = (t && t.local) ? ('audio/' + t.local) : (cached ? this._fileUrl(t.id) : FALLBACK);
        var a = new Audio(src);
        a.loop = this.loop;
        a.volume = this.volume;
        /* ٦٫٤٫١: مؤشّرُ تحميلٍ أثناءَ انتظارِ البيانات، وإزالتُه عندَ بدءِ التشغيل */
        a.addEventListener('waiting', function () { if (_this2.audio === a && a.readyState < 3 && !_this2._error) _this2._emit(); });
        a.addEventListener('stalled', function () { if (_this2.audio === a && a.readyState < 3 && !_this2._error) _this2._emit(); });
        a.addEventListener('loadeddata', function () { if (_this2.audio === a) _this2._emit(); });
        a.addEventListener('canplay', function () { if (_this2.audio === a) _this2._emit(); });
        a.addEventListener('playing', function () { if (_this2.audio === a) _this2._emit(); });
        a.addEventListener('ended', function () {
          return _this2._onEnded();
        });
        a.addEventListener('error', function () {
          if (!cached) {
            /* ٦٫٤٫١: الفشلُ يُقالُ صريحًا بالعربيةِ الفصحى، ويُعادُ الزرُّ إلى ▶ */
            if (_this2.audio === a) {
              _this2._error = 'تعذّر تشغيل المقطع.';
              try { a.pause(); } catch (e) {}
              _this2._emit();
            }
            return;
          }
          /* الملفُّ المحفوظُ تالفٌ أو غيرُ مقروء: يُمحى ويعودُ للمضمَّنِ فورًا بلا رسالة */
          var m = _this2._cache();
          delete m[t.id];
          _this2._saveCache(m);
          try {
            window.AndroidBridge && AndroidBridge.deletePack && AndroidBridge.deletePack('audio/' + t.id + '.ogg');
          } catch (e) {}
          _this2._start(t, seekTo);
        });
        this.audio = a;
        if (typeof seekTo === 'number' && seekTo > 0) {
          try {
            a.currentTime = seekTo;
          } catch (e) {}
        }
        if (this._muted) {
          this._emit();
          return;
        }
        a.play().catch(function () {});
        if (!cached && !(t && t.local)) this._download(t.id);   /* المشحونةُ لا تُنزَّل */
        this._emit();
      } catch (e) {}
    },
    _startUrl: function _startUrl(url) {
      var _this3 = this;
      try {
        if (this.audio) {
          try {
            this.audio.pause();
          } catch (e) {}
        }
        var a = new Audio(url);
        a.loop = this.loop;
        a.volume = this.volume;
        a.addEventListener('ended', function () {
          return _this3._onEnded();
        });
        this.audio = a;
        if (this._muted) {
          this._emit();
          return;
        }
        a.play().catch(function () {});
        this._emit();
      } catch (e) {}
    },
    _onEnded: function _onEnded() {
      var _this4 = this;
      if (this.mode === 'user') {
        if (this.userIndex < this.userTracks.length - 1) this.playUser(this.userIndex + 1);else if (this.loop) this.playUser(0);
        return;
      }
      if (this.shuffle) {
        var pool = TRACKS.filter(function (t) {
          return t.cat === (_this4.current ? _this4.current.cat : t.cat);
        });
        var next = pool[Math.floor(Math.random() * pool.length)];
        this.play(next.id);
      } else {
        var idx = TRACKS.indexOf(this.current);
        var _next = TRACKS[(idx + 1) % TRACKS.length];
        this.play(_next.id);
      }
    },
    togglePlay: function togglePlay() {
      if (this._muted) {
        this._emit();
        return;
      }
      if (!this.audio) {
        if (this.current) this._start(this.current);else this.play(TRACKS[0].id);
        return;
      }
      if (this.audio.paused) this.audio.play().catch(function () {});else this.audio.pause();
      this._emit();
    },
    next: function next() {
      if (this.mode === 'user') {
        this.playUser((this.userIndex + 1) % Math.max(1, this.userTracks.length));
        return;
      }
      var idx = TRACKS.indexOf(this.current);
      this.play(TRACKS[(idx + 1) % TRACKS.length].id);
    },
    prev: function prev() {
      if (this.mode === 'user') {
        this.playUser((this.userIndex - 1 + this.userTracks.length) % Math.max(1, this.userTracks.length));
        return;
      }
      var idx = TRACKS.indexOf(this.current);
      this.play(TRACKS[(idx - 1 + TRACKS.length) % TRACKS.length].id);
    },
    setVolume: function setVolume(v) {
      this.volume = Math.max(0, Math.min(1, v));
      if (this.audio) this.audio.volume = this.volume;
      this._emit();
    },
    setLoop: function setLoop(b) {
      this.loop = b;
      if (this.audio) this.audio.loop = b;
      this._emit();
    },
    setShuffle: function setShuffle(b) {
      this.shuffle = b;
      this._emit();
    },
    stop: function stop() {
      if (this.audio) {
        this.audio.pause();
        this.audio = null;
      }
      this.current = null;
      this.mode = 'builtin';
      this._emit();
    },
    // موسيقتي: تحميل ملفات صوتية محلية للمستخدم
    addLocalFiles: function addLocalFiles(fileList) {
      var _this5 = this;
      var arr = Array.from(fileList).filter(function (f) {
        return f.type.startsWith('audio') || /\.(mp3|wav|ogg|m4a|aac|flac)$/i.test(f.name);
      });
      arr.forEach(function (f) {
        try {
          _this5.userTracks.push({
            name: f.name.replace(/\.[^.]+$/, ''),
            url: URL.createObjectURL(f)
          });
        } catch (e) {}
      });
      this._emit();
      return arr.length;
    },
    playUser: function playUser(i) {
      if (!this.userTracks[i]) return;
      this.mode = 'user';
      this.userIndex = i;
      this.current = {
        id: 'user_' + i,
        name: this.userTracks[i].name,
        maqam: 'موسيقتي',
        cat: 'user'
      };
      this._startUrl(this.userTracks[i].url);
    },
    // إيقاف مؤقت عند مغادرة التطبيق واستئنافٌ تلقائيٌّ عند العودة (إن لم يكن مكتومًا)
    suspendForBackground: function suspendForBackground() {
      this._resumeOnFocus = !!(this.audio && !this.audio.paused);
      if (this.audio && !this.audio.paused) {
        try {
          this.audio.pause();
        } catch (e) {}
      }
    },
    resumeFromBackground: function resumeFromBackground() {
      if (this._resumeOnFocus && !this._muted && this.audio) {
        try {
          this.audio.play().catch(function () {});
        } catch (e) {}
      }
      this._resumeOnFocus = false;
    },
    officialLinks: function officialLinks() {
      return {
        youtube: 'https://www.youtube.com/results?search_query=أم+كلثوم+فضل+شاكر+طرب+عربي+أصيل',
        anghami: 'https://play.anghami.com/search/%D8%B7%D8%B1%D8%A8%20%D8%B9%D8%B1%D8%A8%D9%8A'
      };
    }
  };
  window.FaseehMusic = FaseehMusic;
  /* تحريرُ روابطِ الملفّاتِ المحلّيّةِ (كانتْ تُنشأُ بلا revokeObjectURL إطلاقًا — تسرّبُ ذاكرة) */
  (function releaseUserTrackUrls() {
    var release = function release() {
      try {
        (window.FaseehMusic && FaseehMusic.userTracks || []).forEach(function (t) {
          if (t && t.url && t.url.indexOf('blob:') === 0) {
            try {
              URL.revokeObjectURL(t.url);
            } catch (e) {}
          }
        });
      } catch (e) {}
    };
    try {
      window.addEventListener('pagehide', release);
      window.addEventListener('beforeunload', release);
    } catch (e) {}
    window.FaseehReleaseMusicUrls = release;
  })();
})();
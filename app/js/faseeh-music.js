/* ============================================================
   فَصِيح — مُشَغِّلُ المُوسِيقَى المُتَعَدِّدُ الأَنْمَاط
   (حماسية • هادئة • طربية أصيلة + "موسيقتي" للملفات المحلية)
   ============================================================ */
(function () {
  'use strict';

  // المسارات الأصلية المُولَّدة (١٠٠٪ ألحان عربية على مقامات حقيقية)
  const TRACKS = [
    /* ===== حماسية ===== */
    { id: 'epic_orchestral', cat: 'hama', name: 'مشهدُ البطولة', maqam: 'سينمائي', inst: 'أوركسترا فيلمية', file: 'audio/epic_orchestral.mp3' },
    { id: 'epic_march', cat: 'hama', name: 'طبولُ التحدي', maqam: 'حماسي', inst: 'أوركسترا وطبول', file: 'audio/epic_march.mp3' },
    { id: 'epic_synth', cat: 'hama', name: 'ليالي المشرق', maqam: 'شرقي حديث', inst: 'إيقاع شرقي معاصر', file: 'audio/epic_synth.mp3' },
    /* ===== هادئة ===== */
    { id: 'calm_nay_hijaz', cat: 'hadi', name: 'سكونُ الليل', maqam: 'هادئ', inst: 'موسيقى تأملية', file: 'audio/calm_nay_hijaz.mp3' },
    { id: 'calm_piano', cat: 'hadi', name: 'هدوءُ الصباح', maqam: 'هادئ', inst: 'بيانو هادئ', file: 'audio/calm_piano.mp3' },
    { id: 'calm_bells_saba', cat: 'hadi', name: 'ضوءُ القمر', maqam: 'هادئ', inst: 'أجواء تأملية', file: 'audio/calm_bells_saba.mp3' },
    /* ===== طربية ===== */
    { id: 'tarab_oud_rast', name: 'قافلةُ الصحراء', cat: 'tarab', maqam: 'شرقي أصيل', inst: 'عود وإيقاع شرقي', file: 'audio/tarab_oud_rast.mp3' },
    { id: 'tarab_qanun_bayati', name: 'أسطورةُ الشرق', cat: 'tarab', maqam: 'شرقي أصيل', inst: 'آلات شرقية أصيلة', file: 'audio/tarab_qanun_bayati.mp3' },
    { id: 'tarab_santur_kurd', cat: 'tarab', name: 'عزفُ الشوق', maqam: 'شرقي أصيل', inst: 'آلات شرقية أصيلة', file: 'audio/tarab_santur_kurd.mp3' },
    /* ===== صوفية ===== */
    { id: 'sufi_daf', cat: 'sufi', name: 'أنشودةُ الروح', maqam: 'روحاني', inst: 'نشيد وتسبيح موقّع', file: 'audio/sufi_daf.mp3' },
    /* ===== أندلسية ===== */
    { id: 'andalus_muwashshah', cat: 'andalus', name: 'قلبُ الأندلس', maqam: 'أندلسي', inst: 'غيتار أندلسي', file: 'audio/andalus_muwashshah.mp3' },
    /* ===== خليجية ===== */
    { id: 'khaliji_oud', cat: 'khaliji', name: 'إيقاعُ العالم', maqam: 'شرقي عالمي', inst: 'إيقاعات شرقية', file: 'audio/khaliji_oud.mp3' }
  ];
  const CATS = {
    hama: { label: 'حَمَاسِيَّة', color: '#e0563b' },
    hadi: { label: 'هَادِئَة', color: '#2f8f7a' },
    tarab: { label: 'طَرَبِيَّة أَصِيلَة', color: '#b8860b' },
    sufi: { label: 'صُوفِيَّة', color: '#6d5a9e' },
    andalus: { label: 'أَنْدَلُسِيَّة', color: '#8b5e3c' },
    khaliji: { label: 'خَلِيجِيَّة', color: '#c2410c' }
  };

  const FaseehMusic = {
    TRACKS, CATS,
    current: null,
    audio: null,
    userTracks: [],      // ملفات "موسيقتي" المحلية
    userIndex: -1,
    mode: 'builtin',     // builtin | user
    loop: true,
    shuffle: false,
    volume: 0.5,
    _muted: false,
    onState: null,
    // كتم شامل (يُستدعى من زر السماعة الرئيسي): يوقف التشغيل الحالي ويمنع أي تشغيل جديد
    setMuted(m) {
      this._muted = !!m;
      if (m && this.audio && !this.audio.paused) { try { this.audio.pause(); } catch (e) {} }
      this._emit();
    },

    init(volume, loop, shuffle) {
      if (typeof volume === 'number') this.volume = volume;
      if (typeof loop === 'boolean') this.loop = loop;
      if (typeof shuffle === 'boolean') this.shuffle = shuffle;
    },
    _emit() { if (this.onState) try { this.onState(this.status()); } catch (e) {} },
    status() {
      return {
        current: this.current ? { id: this.current.id, name: this.current.name, maqam: this.current.maqam, cat: this.current.cat } : null,
        playing: this.audio && !this.audio.paused,
        volume: this.volume, loop: this.loop, shuffle: this.shuffle, mode: this.mode,
        userTracks: this.userTracks.map(t => t.name)
      };
    },
    play(trackId) {
      const t = TRACKS.find(x => x.id === trackId);
      if (!t) return;
      this.mode = 'builtin';
      this.current = t;
      this._start(t.file);
    },
    _start(file) {
      try {
        if (this.audio) { this.audio.pause(); }
        this.audio = new Audio(file);
        this.audio.loop = this.loop;
        this.audio.volume = this.volume;
        this.audio.addEventListener('ended', () => this._onEnded());
        if (this._muted) { this._emit(); return; } // مكتوم: يبقى الملف جاهزًا دون تشغيل
        this.audio.play().catch(() => {});
        this._emit();
      } catch (e) {}
    },
    _onEnded() {
      if (this.mode === 'user') {
        if (this.userIndex < this.userTracks.length - 1) this.playUser(this.userIndex + 1);
        else if (this.loop) this.playUser(0);
        return;
      }
      if (this.shuffle) {
        const pool = TRACKS.filter(t => t.cat === (this.current ? this.current.cat : t.cat));
        const next = pool[Math.floor(Math.random() * pool.length)];
        this.play(next.id);
      } else {
        const idx = TRACKS.indexOf(this.current);
        const next = TRACKS[(idx + 1) % TRACKS.length];
        this.play(next.id);
      }
    },
    togglePlay() {
      if (this._muted) { this._emit(); return; }
      if (!this.audio) { if (this.current) this._start(this.current.file); else this.play(TRACKS[0].id); return; }
      if (this.audio.paused) this.audio.play().catch(() => {}); else this.audio.pause();
      this._emit();
    },
    next() {
      if (this.mode === 'user') { this.playUser((this.userIndex + 1) % Math.max(1, this.userTracks.length)); return; }
      const idx = TRACKS.indexOf(this.current);
      this.play(TRACKS[(idx + 1) % TRACKS.length].id);
    },
    prev() {
      if (this.mode === 'user') { this.playUser((this.userIndex - 1 + this.userTracks.length) % Math.max(1, this.userTracks.length)); return; }
      const idx = TRACKS.indexOf(this.current);
      this.play(TRACKS[(idx - 1 + TRACKS.length) % TRACKS.length].id);
    },
    setVolume(v) {
      this.volume = Math.max(0, Math.min(1, v));
      if (this.audio) this.audio.volume = this.volume;
      this._emit();
    },
    setLoop(b) { this.loop = b; if (this.audio) this.audio.loop = b; this._emit(); },
    setShuffle(b) { this.shuffle = b; this._emit(); },
    stop() { if (this.audio) { this.audio.pause(); this.audio = null; } this.current = null; this.mode = 'builtin'; this._emit(); },
    // موسيقتي: تحميل ملفات صوتية محلية للمستخدم
    addLocalFiles(fileList) {
      const arr = Array.from(fileList).filter(f => f.type.startsWith('audio') || /\.(mp3|wav|ogg|m4a|aac|flac)$/i.test(f.name));
      arr.forEach(f => {
        try { this.userTracks.push({ name: f.name.replace(/\.[^.]+$/, ''), url: URL.createObjectURL(f) }); } catch (e) {}
      });
      this._emit();
      return arr.length;
    },
    playUser(i) {
      if (!this.userTracks[i]) return;
      this.mode = 'user'; this.userIndex = i; this.current = { id: 'user_' + i, name: this.userTracks[i].name, maqam: 'موسيقتي', cat: 'user' };
      this._start(this.userTracks[i].url);
    },
    // إيقاف مؤقت عند مغادرة التطبيق واستئنافٌ تلقائيٌّ عند العودة (إن لم يكن مكتومًا)
    suspendForBackground() {
      this._resumeOnFocus = !!(this.audio && !this.audio.paused);
      if (this.audio && !this.audio.paused) { try { this.audio.pause(); } catch (e) {} }
    },
    resumeFromBackground() {
      if (this._resumeOnFocus && !this._muted && this.audio) { try { this.audio.play().catch(() => {}); } catch (e) {} }
      this._resumeOnFocus = false;
    },
    officialLinks() {
      return {
        youtube: 'https://www.youtube.com/results?search_query=أم+كلثوم+فضل+شاكر+طرب+عربي+أصيل',
        anghami: 'https://play.anghami.com/search/%D8%B7%D8%B1%D8%A8%20%D8%B9%D8%B1%D8%A8%D9%8A'
      };
    }
  };

  window.FaseehMusic = FaseehMusic;
})();

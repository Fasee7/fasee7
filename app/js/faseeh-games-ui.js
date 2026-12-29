function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* ============================================================
   محرك ألعاب علوم العربية العليا — الإصدار ٤.٠ (١٢ لعبة متكاملة)
   يشمل: فقه اللغة • أصول اللغة وأصول النحو • الإعراب • كشف اللحن •
   الميزان الصرفي • مصنع الاشتقاق • نظم الجمل • البلاغة • العروض •
   الرسم والهمزات • برق الفصاحة (٦٠ ثانية) • مقام سيبويه + التحديث الذكي
   ============================================================ */

(function () {
  'use strict';

  var DATA = window.FASEEH_GAMES_DATA || {};
  var CORPUS = window.FASEEH_CORPUS || {};
  var GAME_SAVE_KEY = 'faseeh_games_state_v4';
  // مفتاحُ حفظٍ لكلِّ حسابٍ — عزلُ كاملٌ للتقدُّمِ بينَ الحساباتِ (تدقيقُ #4)
  function stateKey() {
    var A = window.FaseehAccounts;
    return GAME_SAVE_KEY + '_' + (A && A.activeId ? A.activeId() : 'guest');
  }
  function legacyStateKey() {
    return GAME_SAVE_KEY;
  }

  /* ١١٦: المقاماتُ العلميةُ — ٢٤ مقامًا (قرارُ المالكِ ٢٣ ديسمبر): العتبةُ بعددِ الإجاباتِ الصحيحةِ التراكميِّ لا بالنقاط */
  var RANKS = [
  {
    min: 0,
    title: 'مقام الأَلِف',
    icon: '🌱'
  },
  {
    min: 50,
    title: 'مقام النَّفَس',
    icon: '🪶'
  },
  {
    min: 100,
    title: 'مقام اللسان',
    icon: '🗣️'
  },
  {
    min: 150,
    title: 'مقام البيان',
    icon: '✨'
  },
  {
    min: 200,
    title: 'مقام التبيان',
    icon: '📖'
  },
  {
    min: 250,
    title: 'مقام الإبانة',
    icon: '🕯️'
  },
  {
    min: 300,
    title: 'مقام الفصل',
    icon: '⚖️'
  },
  {
    min: 350,
    title: 'مقام الإحكام',
    icon: '💠'
  },
  {
    min: 400,
    title: 'مقام الإعراب',
    icon: '🧭'
  },
  {
    min: 450,
    title: 'مقام الصرف',
    icon: '⚒️'
  },
  {
    min: 500,
    title: 'مقام البلاغة',
    icon: '💎'
  },
  {
    min: 560,
    title: 'مقام الإيجاز',
    icon: '✂️'
  },
  {
    min: 630,
    title: 'مقام الخليل',
    icon: '🏛️'
  },
  {
    min: 710,
    title: 'مقام سيبويه',
    icon: '📚'
  },
  {
    min: 800,
    title: 'مقام عبد القاهر',
    icon: '👑'
  },
  {
    min: 900,
    title: 'مقام الزمخشري',
    icon: '🌙'
  },
  {
    min: 1010,
    title: 'مقام الجاحظ',
    icon: '🖋️'
  },
  {
    min: 1130,
    title: 'مقام المبرد',
    icon: '🔤'
  },
  {
    min: 1260,
    title: 'مقام ابن جني',
    icon: '🌿'
  },
  {
    min: 1400,
    title: 'مقام الأصمعي',
    icon: '🎯'
  },
  {
    min: 1550,
    title: 'مقام ابن مالك',
    icon: '📜'
  },
  {
    min: 1725,
    title: 'مقام ابن هشام',
    icon: '🗝️'
  },
  {
    min: 1925,
    title: 'مقام المتنبي',
    icon: '⚔️'
  },
  {
    min: 2150,
    title: 'مقام أحسن القول',
    icon: '🏆'
  }
  ];
  /* سلّمٌ واحدٌ للمقامات (قرارُ المالكِ ١٨ ديسمبر): تُقرأُ منه الشهادةُ أيضاً */
  try {
    window.FaseehRankLadder = RANKS;
  } catch (e) {}
  var GAME_META = [{
    id: 'furuq',
    title: '١. مَرَاتِبُ البَيَانِ وَفُرُوقُ اللِّسَانِ',
    science: 'فِقْهُ اللُّغَةِ وَأُصُولُ الدَّلَالَةِ',
    scienceKey: 'usul',
    theme: 'emerald',
    art: 'img/card-usul.jpg',
    icon: '🏛️',
    badge: 'فقه اللغة والفروق',
    desc: 'رتِّب سلاسلَ المعاني التراثية وافصلْ بين أدقِّ المترادفات في السياق.'
  }, {
    id: 'usul',
    title: '٢. خِزَانَةُ أُصولِ اللغةِ',
    science: 'عِلْمُ أُصُولِ اللُّغَةِ وَأُصُولِ النَّحْوِ',
    scienceKey: 'usul',
    theme: 'gold',
    art: 'img/card-usul.jpg',
    icon: '📜',
    badge: 'أصول اللغة والنحو',
    desc: 'الاشتقاقُ الأكبر، النَّحت، الأضداد، المعرَّب، ونظريةُ العامل والقياس.'
  }, {
    id: 'irab',
    title: '٣. مِحْرَابُ الإِعْرَابِ وَضَبْطُ الحَرَكَاتِ',
    science: 'عِلْمُ النَّحْوِ وَالضَّبْطِ الإِعْرَابِيِّ',
    scienceKey: 'nahw',
    theme: 'sapphire',
    art: 'img/card-nahw.jpg',
    icon: '⚖️',
    badge: 'ضبطٌ وإعرابٌ مزدوج',
    desc: 'اضبطْ أواخرَ الكلمات بعجلةِ الحركات والعلامات الفرعية ثم حدِّد موقعَها الإعرابي.'
  }, {
    id: 'sniper',
    title: '٤. قَنَّاصُ اللَّحْنِ الخَفِيّ',
    science: 'النَّحْوُ التَّطْبِيقِيُّ وَتَصْوِيبُ التَّرَاكِيبِ',
    scienceKey: 'nahw',
    theme: 'crimson',
    art: 'img/card-nahw.jpg',
    icon: '🎯',
    badge: 'مِيزانُ الكلمات',
    desc: 'اضغطْ على الكلمةِ التي يختبئُ فيها اللحنُ النحويُّ قبل نفاد الوقت ثم صوِّبْها.'
  }, {
    id: 'sarf',
    title: '٥. مِطْرَقَةُ الصَّرْفِيِّ وَمِيزَانُ الذَّهَبِ',
    science: 'عِلْمُ الصَّرْفِ وَالإِعْلَالِ وَالإِبْدَالِ',
    scienceKey: 'sarf',
    theme: 'ruby',
    art: 'img/card-sarf.jpg',
    icon: '⚒️',
    badge: 'الإعلال والقلب المكاني',
    desc: 'زِنْ أعاجيبَ الإعلال والإبدال والقلب المكاني، وصُغِ التصغيرَ والنَّسَب.'
  }, {
    id: 'munnawwar',
    title: '٦. المنوّع — من كلِّ بستانٍ زهرة',
    science: 'مِنْ جَمِيعِ الأَقْسَامِ',
    scienceKey: 'all',
    theme: 'emerald',
    art: 'img/card-usul.jpg',
    icon: '🎲',
    badge: 'توزيعٌ متساوٍ بين الأقسام',
    desc: 'أسئلةٌ من جميع أقسامِ علومِ العربيةِ في جلسةٍ واحدة، واسمُ القسمِ على كلِّ سؤالٍ، وتوزيعٌ متساوٍ لا يُغلبُ فيهِ علمٌ على علم.'
  }, {
    id: 'derive',
    title: '٧. مَصْنَعُ الاشْتِقَاق وَسَبْكُ الصِّيَغ',
    science: 'الصَّرْفُ التَّوْلِيدِيُّ وَالمُشْتَقَّاتُ السَّبْعُ',
    scienceKey: 'sarf',
    theme: 'ruby',
    art: 'img/card-sarf.jpg',
    icon: '🧬',
    badge: 'سباكة المشتقات',
    desc: 'صُغِ اسمَ الآلة والزمان والمكان والمبالغة والتفضيل والمصدر الصناعي.'
  }, {
    id: 'nazm',
    title: '٨. مِعْمَارُ الجُمَل وَنَظْمُ البُلَغَاء',
    science: 'نَظَرِيَّةُ النَّظْمِ وَالتَّرَاكِيبِ',
    scienceKey: 'nahw',
    theme: 'sapphire',
    art: 'img/card-nahw.jpg',
    icon: '🧩',
    badge: 'بناء الجمل التفاعلي',
    desc: 'رتِّبْ بلاطاتِ الكلماتِ لبناءِ أساليبِ القصر والشرط والتقديم الواجب.'
  }, {
    id: 'balagha',
    title: '٩. جَوَاهِرُ البَلَاغَةِ وَالبَيَانِ وَالبَدِيعِ',
    science: 'عُلُومُ البَلَاغَةِ: المَعَانِي وَالبَيَانِ وَالبَدِيعِ',
    scienceKey: 'balagha',
    theme: 'gold',
    art: 'img/card-balagha.jpg',
    icon: '💎',
    badge: 'الاستعارة والتورية والمجاز',
    desc: 'استكشفْ أسرارَ التشبيه الضمني، والاستعارة، والمجاز المرسل، والتورية، والجناس.'
  }, {
    id: 'arud',
    title: '١٠. مِيزَانُ الشِّعْرِ وَعِلْمُ البُحُورِ',
    science: 'عِلْمُ العَرُوضِ وَالقَافِيَةِ وَمُوسِيقَى الشِّعْرِ',
    scienceKey: 'balagha',
    theme: 'emerald',
    art: 'img/card-balagha.jpg',
    icon: '🎵',
    badge: 'التقطيع والبحور',
    desc: 'قواعدُ الكتابةِ العروضيةِ الصوتية، وتمييزُ بحور الطويل والكامل والمتقارب وعيوب القافية.'
  }, {
    id: 'imla',
    title: '١١. دِيوَانُ الرَّسْمِ وَالهَمَزَات القَاطِعَة',
    science: 'أُصُولُ الإِمْلَاءِ وَالرَّسْمِ العَرَبِيِّ',
    scienceKey: 'sarf',
    theme: 'emerald',
    art: 'img/card-usul.jpg',
    icon: '✍️',
    badge: 'الهمزات والألف اللينة',
    desc: 'أقوى الحركات في الهمزات المتوسطة والمتطرفة، وهمزة الوصل والقطع، والألف اللينة.'
  }, {
    id: 'blitz',
    title: '١٢. بَرْقُ الفَصَاحَة — سِبَاقُ ٦٠ ثَانِيَة',
    science: 'تَحَدِّي السُّرْعَةِ وَالبَدِيهَةِ اللُّغَوِيَّةِ',
    scienceKey: 'all',
    theme: 'crimson',
    art: 'img/feature-banner.jpg',
    icon: '⚡',
    badge: 'سباق البرق السريع',
    desc: '٦٠ ثانية مشتعلة! احكمْ فورًا (فصيح سليم أم لحن خاطئ؟) وحطِّمْ رقمَك القياسي!'
  }, {
    id: 'sibawayh',
    title: '١٣. مَقَامُ النُّحاةِ — المُنَاظَرَةُ الكُبْرَى',
    science: 'البُطُولَةُ المَلْحَمِيَّةُ الجَامِعَةُ + النُّطْقُ الحَيُّ',
    scienceKey: 'all',
    theme: 'royal',
    art: 'img/feature-banner.jpg',
    icon: '👑',
    badge: '٦ مجالس للأئمة + 🎤',
    desc: 'البطولةُ العظمى بثلاثةِ قلوبٍ عبر مجالس أئمة العربية تجمع كل العلوم مع الإنشاد الإعرابي!'
  }, {
    id: 'tadqiq',
    title: '١٤. مِيدَانُ التَّدْقِيقِ وَالتَّصْوِيب',
    science: 'التَّدْقِيقُ اللُّغَوِيُّ وَتَصْوِيبُ الإِعْرَابِ',
    scienceKey: 'nahw',
    theme: 'emerald',
    art: 'img/card-nahw.jpg',
    icon: '✒️',
    badge: 'مِيزانُ الفصاحة',
    desc: 'اختَرِ الصوابَ الحرفيَّ في الجمل المشكولة وتفنَّنْ في التقويم الإعرابي.'
  }, {
    id: 'qul',
    title: '١٥. قُلْ وَلَا تَقُلْ',
    science: 'الاسْتِعْمَالُ الأَفْصَحُ — قُلْ وَلَا تَقُلْ',
    scienceKey: 'usul',
    theme: 'gold',
    art: 'img/card-usul.jpg',
    icon: '🗣️',
    badge: 'مَرَاشِدُ الفصاحة',
    desc: 'فرِّقْ بين القول الفصيح والعبارة الساقطة في أصول الاستعمال العربي.'
  }, {
    id: 'afsah',
    title: '١٦. مِيزَانُ الأَفْصَح',
    science: 'الأَفْصَحُ مِنَ التَّعْبِيرِ',
    scienceKey: 'usul',
    theme: 'emerald',
    art: 'img/card-usul.jpg',
    icon: '⚖️',
    badge: 'ميزانُ البيان',
    desc: 'رَجِّحْ التعبيرَ الأفصحَ من بين الصيغ المتقاربة معنىً وبلاغةً.'
  }, {
    id: 'khata',
    title: '١٧. كَاشِفُ الخَطَأِ اللُّغَوِيِّ',
    science: 'تَحْدِيدُ الخَطَأِ اللُّغَوِيِّ',
    scienceKey: 'usul',
    theme: 'crimson',
    art: 'img/card-sarf.jpg',
    icon: '🔍',
    badge: 'صرَّافُ اللحن',
    desc: 'ميَّزْ الكلمةَ الخاطئةَ في الجملة وعلِلْ صوابَها الفصيحَ المصوغ.'
  }, {
    id: 'shir',
    title: '١٨. الشعرُ وشِعرُ العربِ',
    science: 'عِلْمُ الشِّعْرِ وَشِعْرُ العَرَبِ',
    scienceKey: 'shir',
    theme: 'emerald',
    art: 'img/card-usul.jpg',
    icon: '🌿',
    badge: 'قسمٌ مولَّدٌ من البنكِ',
    desc: 'أبياتٌ وأحكامٌ من قسمِ الشعرِ في البنكِ الكاملِ — تُقرأُ بمعرّفاتِها كما وردتْ.'
  }, {
    id: 'quran',
    title: '١٩. سُؤالُ القُرآنِ وضَبطُ التِّلاوة',
    science: 'القُرْآنُ الكَرِيمُ وَأَحْكَامُ التِّلَاوَةِ',
    scienceKey: 'quran',
    theme: 'emerald',
    art: 'img/card-usul.jpg',
    icon: '📖',
    badge: 'قسمُ القرآنِ منَ البنكِ الكاملِ',
    desc: 'العدُّ والرسمُ والوضعُ والإعرابُ القرآنيُّ من قسمِ القرآنِ في البنكِ الكاملِ — بخياراتِهِ كما وردتْ.'
  }, {
    id: 'dakhil',
    title: '٢٠. مِيزانُ الدَّخيلِ وَالأَصيلِ',
    science: 'فقه اللغة: أصلُ الألفاظِ ومصادرُها',
    scienceKey: 'usul',
    theme: 'gold',
    art: 'img/card-usul.jpg',
    icon: '🌍',
    badge: 'تصنيفُ اللفظِ بتاريخِه',
    desc: 'مَيِّزْ بينَ الدَّخيلِ والمُعرَّبِ والمُوَلَّدِ والأصيلِ بحسبِ انتقالِ اللفظِ وبنائِهِ في العربيةِ.'
  }, {
    id: 'rasm',
    title: '٢١. أَسْرارُ الرَّسْمِ العُثمانيِّ',
    science: 'أصولُ الرسمِ العثمانيِّ وعدُّ المصحفِ',
    scienceKey: 'sarf',
    theme: 'emerald',
    art: 'img/card-sarf.jpg',
    icon: '📜',
    badge: 'ما كُتِبَ في المصحفِ لا ما نُطِقَ',
    desc: 'الهمزةُ والألفُ الصغيرةُ والحذفُ والوصلُ في رسمِ المصحفِ، وعدُّ الحروفِ على المرسومِ في السطرِ لا على المنطوقِ.'
  }, {
    id: 'dabt',
    title: '٢٢. ضَبْطُ المَصادِرِ وَالأَوزانِ',
    science: 'الضبطُ الصرفيُّ للمصادرِ والأوزانِ',
    scienceKey: 'sarf',
    theme: 'ruby',
    art: 'img/card-sarf.jpg',
    icon: '✒️',
    badge: 'الحركةُ تُغيِّرُ الوزنَ والمعنى',
    desc: 'اضبطْ مصدرَ الفعلِ ووزنَه ومرّتَه وهيئتَه، واعتمدْ على المعجمِ حيثُ يكونُ القياسُ غيرَ كافٍ.'
  }, {
    id: 'alghaz',
    title: '٢٣. أَلْغازُ الدِّقَّةِ اللَّفْظيَّةِ',
    science: 'دقةُ اللفظِ وتعدُّدُ المعنى بالحركةِ',
    scienceKey: 'balagha',
    theme: 'sapphire',
    art: 'img/card-balagha.jpg',
    icon: '🧩',
    badge: 'حركةٌ واحدةٌ تبدّلُ المعنى',
    desc: 'الكلمةُ قد تحتملُ معنيين بحركةٍ واحدةٍ، والألفُ قد تُكتبُ قائمةً أو ممالةً بحسبِ أصلِها؛ فاختبرْ دقّتَك في اللفظِ.'
  }, {
    id: 'gharib',
    title: '٢٤. غَريبُ الحَديثِ وَالأَثَرِ',
    science: 'فقه اللغة: غريبُ الحديثِ والأثرِ',
    scienceKey: 'usul',
    theme: 'crimson',
    art: 'img/card-usul.jpg',
    icon: '📿',
    badge: 'لفظٌ نادرٌ في نصٍّ صحيح',
    desc: 'ما معنى اللفظةِ الغريبةِ في الحديثِ أو الأثرِ أو الشاهدِ الشعريِّ؟ الشاهدُ يُعرضُ معها كما وردَ، والمعنى يُستخرجُ من المعجمِ لا من الحدسِ.'
  }, {
    id: 'qirab',
    title: '٢٥. مِيزانُ الإِعرابِ في الكِتابِ',
    science: 'إعرابُ القرآنِ الكريمِ وعلاماتُ الرفعِ والنصبِ والجرِّ',
    scienceKey: 'nahw',
    theme: 'royal',
    art: 'img/card-nahw.jpg',
    icon: '⚖️',
    badge: 'الإعرابُ في موضعِه من الآيةِ',
    desc: 'أيُّ إعرابٍ تحملُ الكلمةُ في الآيةِ كما وردتْ؟ كلُّ سؤالٍ يعرضُ الآيةَ شاهدًا، فتعرفُ الموضعَ قبلَ العلامةِ.'
  }, {
    id: 'nathr',
    title: '٢٦. مَنثورُ الوَصايا وَالأَمثالِ',
    science: 'النثرُ العربيُّ: الوصايا والخطبُ والأمثالُ',
    scienceKey: 'balagha',
    theme: 'sapphire',
    art: 'img/card-balagha.jpg',
    icon: '📜',
    badge: 'من قائلِ القولِ ومن كتابِ روايتِه',
    desc: 'وصايا العربِ وخُطَبُها وأمثالُها المنثورةُ: من قالَها لمن، وأيُّ كتابٍ رواها، وأيُّ كلمةٍ تُكمِلُ النصَّ الناقص.'
  }, {
    id: 'adab',
    title: '٢٧. أَلقابُ الشُّعَراءِ وَعُصورُهم',
    science: 'تاريخُ الأدبِ: العصورُ وألقابُ الشعراءِ ونسبةُ الأبياتِ',
    scienceKey: 'balagha',
    theme: 'gold',
    art: 'img/card-balagha.jpg',
    icon: '🖋️',
    badge: 'الشاعرُ في عصرِه ولقبِه',
    desc: 'لقبُ كلِّ شاعرٍ وعصرُه، ومن قائلُ البيتِ الذي يُعرَضُ أمامَك، من الجاهليةِ إلى العصرِ الحديثِ.'
  }, {
    id: 'masdar',
    title: '٢٨. سُلَّمُ المَصادِرِ وَالصِّيَغ',
    science: 'المصدرُ والصيغُ الصرفية',
    scienceKey: 'masdar',
    theme: 'gold',
    art: 'img/card-sarf.jpg',
    icon: '🌱',
    badge: 'من الفعلِ إلى مصدرِه',
    lead: 'اخترِ المصدرَ الصحيحَ لهذا الفعلِ، ولا تُقنعْك كثرةُ الصيغ.',
    desc: 'علاقةُ الفعلِ بمصدرِه: أيُّ الأوزانِ يصحُّ لهذا الفعلِ، وأيُّها شاذٌّ عن قاعدتِه.'
  }, {
    id: 'tahwil',
    title: '٢٩. مُحَوِّلُ الكَلامِ إِلى الفُصحى',
    science: 'التحويلُ من العاميةِ إلى الفصحى',
    scienceKey: 'tahwil',
    theme: 'royal',
    art: 'img/card-nahw.jpg',
    icon: '🔄',
    badge: 'حوِّلِ العاميةَ إلى فصحى',
    lead: 'اخترِ الصيغةَ الفصيحةَ التي تُؤدّي المعنى نفسَه.',
    desc: 'جملةٌ عاميةٌ تُعرضُ، وأمامَك صيغٌ فصيحةٌ؛ واحدةٌ تُؤدّي المعنى، والباقي يغيّرُه أو يفسدُه.'
  }, {
    id: 'alfaz',
    title: '٣٠. مَعَاجِمُ الأَلفاظ',
    science: 'معاني الألفاظِ ودلالاتها',
    scienceKey: 'alfaz',
    theme: 'emerald',
    art: 'img/card-usul.jpg',
    icon: '🗝️',
    badge: 'اللفظةُ ومعناها',
    lead: 'ما معنى هذه اللفظةِ في لسانِ العرب؟',
    desc: 'الدلالةُ تُطلبُ من المعجمِ لا من السياقِ وحدَه؛ فاختبرْ معرفتَك بمعاني الألفاظِ كما وردتْ.'
  }, {
    id: 'amthal',
    title: '٣١. سِرَاجُ الأَمثال',
    science: 'الأمثالُ العربيةُ ومورِدُها',
    scienceKey: 'amthal',
    theme: 'sapphire',
    art: 'img/card-balagha.jpg',
    icon: '🌾',
    badge: 'أتمِمِ المثلَ بمثلِه',
    lead: 'أتمِمِ المثلَ بلفظِه الذي جرى به العربُ.',
    desc: 'المثلُ يُعرضُ ناقصًا، وأمامَك إتماماتٌ؛ واحدةٌ هي لفظُ العربِ، والباقي يُشبِهُه ولا يقومُ مقامَه.'
  }, {
    id: 'kutub',
    title: '٣٢. خِزَانَةُ الكُتُب',
    science: 'الكتبُ والمؤلّفاتُ ونسبةُ النقول',
    scienceKey: 'kutub',
    theme: 'crimson',
    art: 'img/card-usul.jpg',
    icon: '📕',
    badge: 'الكتابُ ومؤلّفُه',
    lead: 'إلى أيِّ كتابٍ يُنسَب هذا النقلُ أو هذا المؤلّف؟',
    desc: 'نسبةُ الكتابِ إلى مؤلّفِه، والنقلُ إلى أصلِه، لا إلى ما يشيعُ على الألسنة.'
  }, {
    id: 'adad',
    title: '٣٣. مِيزَانُ الأَعدادِ وَالمَعدود',
    science: 'الأعدادُ والمعدودُ: المطابقةُ والتمييزُ وصيغُ العددِ',
    scienceKey: 'adad',
    theme: 'gold',
    art: 'img/card-nahw.jpg',
    icon: '🔢',
    badge: 'العددُ والمعدود',
    lead: 'طابِقِ العددَ بالمعدودِ، وحدِّدْ حكمَ التمييزِ، واعرفْ صيغَ العقودِ والترتيبِ.',
    desc: 'العددُ والمعدودُ: المطابقةُ في التذكيرِ والتأنيثِ، وتمييزُ العددِ، وصيغُ العقودِ والمئةِ والألفِ، والعددُ الترتيبيُّ، وكناياتُ العددِ — بشواهدَ محقَّقةٍ منَ القرآنِ والشعرِ.'
  }, {
    id: 'diyajir',
    /* ١٠٩: عنوانٌ وظيفيٌّ بدلَ اسمِ المصدرِ «دياجير» — ويبقى ذكرُه في الوصف */
    title: '٣٤. مَدْرَجُ التَّدْقِيقِ اللُّغَوِيّ',
    science: 'دقائقُ الإعراب',
    scienceKey: 'diyajir',
    theme: 'royal',
    art: 'img/card-nahw.jpg',
    icon: '🔤',
    badge: 'من دقائقِ الإعراب',
    lead: 'اخترِ الصوابَ في هذه المسألةِ من قسمِ دقائقِ الإعراب.',
    desc: 'أسئلةُ قسمِ دقائقِ الإعراب كما وردتْ في البنك، بخياراتِها وتعليلِها وشاهدِها إن وُجد.'
  }, {
    id: 'adhad',
    title: '٣٥. وَبِضَدِّهَا تَتَبَيَّنُ الأَشْيَاء',
    science: 'الأضدادُ والمقابلةُ في الاستعمالِ العربيِّ',
    scienceKey: 'adhad',
    theme: 'crimson',
    art: 'img/card-usul.jpg',
    icon: '🔁',
    badge: 'الأضدادُ في السياقِ',
    lead: 'اخترْ ضدَّ الكلمةِ كما تستعملُها العربُ في سياقِها.',
    desc: 'ضِدُّ الكلمةِ في سياقِها لا في المعجمِ وحدَه: الأضدادُ وأحوالُها وأخلاقُها وأضدادُ الأفعالِ والصفاتِ، معَ بيانِ وجهِ التقابلِ.'
  }];

  /* المداخل التي تُعرض في اللوبي: تُخفى البطاقةُ التي لا أسئلةَ لها بعد تحميل البنك،
     لأن بطاقةً تُفتح على لا شيء أسوأُ من غيابِها. وقبلَ وصولِ البنكِ تُعرض كلُّها. */
  function poolSize(id) {
    try {
      /* ١٧٥: «المنوّع» لا مولِّدَ له في المصنع، فكانت بركتُه صفرًا دائمًا وزرُّه يُعرَضُ بلا سؤال.
         بركتُه الحقيقيةُ = مجموعُ صفوفِ أقسامِ الجلسةِ (وهو ما تُبنى منه جلستُه فعلًا). */
      if (id === 'munnawwar') {
        var B = window.FaseehImportedBank || {}, n = 0;
        Object.keys(B).forEach(function (k) { n += (B[k] || []).length; });
        return n;
      }
      return (window.FaseehQuestionFactory ? window.FaseehQuestionFactory.buildPool(id) || [] : []).length;
    } catch (e) { try { if (window.faseehLogError) window.faseehLogError('games-ui', 'render', e); } catch (_) {}
      return 0;
    }
  }
  function bankLoaded() {
    try {
      if (window.FaseehSections && FaseehSections.total && FaseehSections.total() > 0) return true; // صفوفٌ مسكوبةٌ بأيِّ طريقٍ (الطارئُ المضمَّنُ أو البنكُ الكاملُ)
      var B = window.FaseehImportedBank;
      if (B && _typeof(B) === 'object' && Object.keys(B).length) return true;
      var s = window.FaseehBankLoader && window.FaseehBankLoader.stats ? window.FaseehBankLoader.stats() : null;
      return !!(s && s.rows > 0);
    } catch (e) {
      return false;
    }
  }
  /* ١٦١: شريطُ تنزيلِ حزمةِ المستوى — ظاهرٌ في اللوبي، ضغطةٌ واحدةٌ تُنزِّلُها.
     ولا يُوهِمُ أنّ الطارئَ هو المستوى كلُّه: يُصرِّحُ بعددِ ما بينَ يديهِ الآن. */
  function packBarHTML() {
    try {
      var R = window.FaseehBankRemote;
      if (!R || !R.LEVELS || !R.currentLevel) return '';
      var cur = R.currentLevel();
      if (!cur) return '';
      var L = null;
      R.LEVELS.forEach(function (x) { if (x && x.id === cur) L = x; });
      if (!L) return '';
      var installed = !!(R.isInstalled && R.isInstalled(cur));
      if (installed) {
        /* ١٦٢: عدّادٌ صادقٌ — إن نقصَ المثبَّتُ عن الحزمةِ لا يُخفى الفرق */
        var _t = (window.FaseehSections && FaseehSections.total) ? FaseehSections.total() : 0;
        var _want = Number(L.rows || 0);
        var _rej = 0;
        try {
          var _rep = window.FaseehBankValidator && FaseehBankValidator.report ? FaseehBankValidator.report() : null;
          if (_rep) Object.keys(_rep).forEach(function (k) { _rej += Number((_rep[k] || {}).dropped || 0); });
        } catch (e) {}
        if (!_want || _t >= _want) return '';
        /* ١٦٢: التقريرُ يُسمّي الصفَّ وسببَه — لا سقوطَ في الهامش */
        var _bad = [];
        try {
          var _st = window.FaseehBankLoader && FaseehBankLoader.stats ? FaseehBankLoader.stats() : null;
          if (_st && _st.bad && _st.bad.length) _st.bad.forEach(function (x) { _bad.push({ id: x.id, why: (x.errs || [])[0] || '' }); });
          if (!_bad.length) {
            var _rp = window.FaseehBankValidator && FaseehBankValidator.report ? FaseehBankValidator.report() : null;
            if (_rp) Object.keys(_rp).forEach(function (k) {
              ((_rp[k] || {}).core || []).concat((_rp[k] || {}).contract || []).forEach(function (x) { _bad.push({ id: x.id, why: (x.reasons || [])[0] || '' }); });
            });
          }
        } catch (e) {}
        var _det = '';
        _bad.slice(0, 3).forEach(function (x) {
          _det += '<div style="font-size:12px;font-weight:700;opacity:.9;margin-top:3px;direction:ltr;text-align:right;">• ' + esc(String(x.id)) + ' — ' + esc(String(x.why)) + '</div>';
        });
        /* ٢٧٦: رسالةُ تشخيصٍ داخليةٌ — لا تُعرَضُ للطالبِ وهوَ يلعب. تُسجَّلُ في الطرفيةِ وحدَها. */
        try { console.warn('[فصيح·الحزمة] المثبَّتُ ' + _t + ' من ' + _want + ' — سقطَ ' + (_want - _t) + ' صفًّا'); } catch (eW) {}
        return '';
      }
      var kb = Number(L.kb || 0);
      var size = kb ? (kb >= 1024 ? arNum(Math.round(kb / 102.4) / 10) + ' م.ب' : arNum(kb) + ' ك.ب') : '';
      var rows = Number(L.rows || 0);
      var live = (window.FaseehSections && FaseehSections.total) ? FaseehSections.total() : 0;
      var busy = R.state && R.state() !== 'needs-level' && R.state() !== 'idle' && R.state() !== 'error';
      return '<div id="packBar" style="background:var(--gold-bg);border:1.5px solid var(--gold);border-radius:14px;padding:10px 12px;margin-bottom:9px;color:var(--green-900);">'
        + '<div style="font-size:13px;font-weight:900;">⬇️ حزمةُ ' + esc(L.label || cur) + (size ? ' · ' + size : '') + (rows ? ' · ' + arNum(rows) + ' سؤالًا' : '') + '</div>'
        + '<div style="font-size:12px;font-weight:700;opacity:.85;margin-top:3px;">ما تراه الآن ' + arNum(live) + ' سؤالًا مؤقّتًا حتى تُنزَّل الحزمة' + (rows ? ' (' + arNum(rows) + ')' : '') + '</div>'
        + '<button id="packBarBtn" type="button" style="margin-top:8px;width:100%;background:var(--green-900);color:#fff;border:none;border-radius:10px;padding:9px 14px;font-weight:900;font-size:13px;cursor:pointer;">' + (busy ? '⏳ جارٍ التنزيل… ' + (R.pct ? R.pct() + '٪' : '') : '⬇️ تحميل') + '</button>'
        + '</div>';
    } catch (e) { return ''; }
  }

  /* ١٦٤: عددُ بطاقاتِ اللوبي كما رآها المستخدمُ فعلًا — يُقاسُ عندَ رسمِ اللوبي ويُحفَظ.
     كانَ الزرُّ يقولُ «٣ ألعاب» في لوبي الأطفالِ ذي الخمسِ بطاقات. */
  var _lastLobbyCards = 0;
  function lobbyCardCount() {
    try {
      if (_lastLobbyCards > 0) return _lastLobbyCards;
      var kids = false;
      try { kids = (localStorage.getItem('faseeh_level_v1') || '') === 'أطفال'; } catch (e) {}
      if (kids) {
        var n = 0;
        KID_SECS.forEach(function (k) { if (((window.FaseehImportedBank || {})[k] || []).length) n++; });
        return n || KID_SECS.length;
      }
      return playableMeta().length;
    } catch (e) { return playableMeta().length; }
  }
  function playableMeta() {
    /* بطاقةُ كلِّ لعبةٍ تُعرضُ إن كان لها أسئلةٌ؛ وألعابُ scienceKey==='all' (المنوّعُ ومقامُ سيبويه)
       تُبنى جلساتُها من أقسامٍ حيَّةٍ في buildSessionDeck، فتُعرضُ دائمًا ولا تُحكَمُ بمجمّعةٍ واحدةٍ */
    if (!bankLoaded()) return GAME_META;
    /* ١٧٥: بطاقةُ scienceKey==='all' كانت تُعرَضُ دائمًا — فظهرت «المنوّع» ببركةِ صفرٍ
       في وضعِ الطوارئِ (قِيسَ في الواجهةِ: البطاقةُ معروضةٌ والمجمّعةُ ٠). تُحسَبُ الآنَ من
       مجموعِ أقسامِ الجلسةِ، فإن كانَ صفرًا لا تُعرَضُ. */
    var _bankRows = function () {
      try {
        var B = window.FaseehImportedBank || {}, n = 0;
        Object.keys(B).forEach(function (k) { n += (B[k] || []).length; });
        return n;
      } catch (e) { return 0; }
    };
    /* ٢٥٣: في وضعِ الطوارئِ (الحزمةُ غيرُ مثبَّتة) لا تُعرَضُ بطاقةٌ بركتُها أقلُّ من ١٢ —
       كانت تُفتح على ٤ أسئلةٍ ثمّ «استعرضتَ كلَّ أسئلةِ هذا القسم». تُعرَضُ كاملةً بعد الحزمة. */
    var _packsReady = function () {
      try {
        var R = window.FaseehBankRemote;
        if (!R || typeof R.isInstalled !== 'function' || typeof R.currentLevel !== 'function') return true;
        var cur = R.currentLevel();
        return cur ? !!R.isInstalled(cur) : true;
      } catch (e) { return true; }
    }();
    var _MIN = 12;
    return GAME_META.filter(function (gm) {
      /* كلُّ بطاقةٍ ببركةِ poolSize(gm.id)؛ وصفرٌ = بطاقةٌ بلا سؤالٍ → تُخفى. (بركةُ المنوّعِ
         صارت حقيقيةً: مجموعُ صفوفِ الجلسة، فلا تُعرَضُ بلا سؤالٍ ولا تُخفى وهي قادرة.) */
      var n = poolSize(gm.id);
      if (n <= 0) return false;
      if (!_packsReady && n < _MIN) return false;
      return true;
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
  function shuffle(arr) {
    var a = _toConsumableArray(arr);
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var _ref = [a[j], a[i]];
      a[i] = _ref[0];
      a[j] = _ref[1];
    }
    return a;
  }

  // حروف الاختيارات حسب موضع العرض (وليست مدموجةً في النص حتى لا يختل ترتيبها عند الخلط)
  var OPT_LETTERS = ['أ', 'ب', 'ج', 'د', 'ه', 'و'];
  function stripBakedLetter(t) {
    return String(t || '').replace(/^\s*[\u0621-\u064A]\)\s*/, '');
  }
  function optLetter(idx) {
    return "<b class=\"g-opt-letter\">".concat(OPT_LETTERS[idx] || '', "</b> ");
  }

  /* ---------- محرك الصوتيات ومشغّل المقامات التراثية ---------- */
  var FaseehAudio = {
    muted: localStorage.getItem('faseeh_muted') === '1',
    bgmTrack: 'off',
    // 'off' | 'maqam_rast' | 'maqam_hijaz' | 'maqam_nahawand'
    bgmAudio: null,
    cache: {},
    play: function play(name) {
      if (this.muted) return;
      try {
        if (!this.cache[name]) {
          this.cache[name] = new Audio('audio/' + name + '.ogg');
        }
        var a = this.cache[name].cloneNode();
        a.volume = name === 'tap' ? 0.32 : 0.65;
        a.play().catch(function () {});
      } catch (e) {}
    },
    setBgm: function setBgm(trackName) {
      this.bgmTrack = trackName;
      if (this.bgmAudio) {
        try {
          this.bgmAudio.pause();
          this.bgmAudio.currentTime = 0;
        } catch (e) {}
        this.bgmAudio = null;
      }
      if (trackName && trackName !== 'off' && !this.muted) {
        try {
          var bg = new Audio('audio/' + trackName + '.ogg');
          bg.loop = true;
          bg.volume = 0.28;
          bg.play().catch(function () {});
          this.bgmAudio = bg;
        } catch (e) {}
      }
    },
    cycleBgm: function cycleBgm() {
      var order = ['off', 'maqam_rast', 'maqam_hijaz', 'maqam_nahawand'];
      var nxt = order[(order.indexOf(this.bgmTrack) + 1) % order.length];
      if (nxt !== 'off') this.muted = false;
      this.setBgm(nxt);
      var names = {
        off: '🔇 تم إيقاف موسيقى الخلفية التراثية',
        maqam_rast: '🎵 يعمل الآن: عود وقانون مقام الراست (للتركيز والقراءة)',
        maqam_hijaz: '🎵 يعمل الآن: نبض مقام الحجاز (للمناظرات والألعاب)',
        maqam_nahawand: '🎵 يعمل الآن: ناي وعود مقام النهاوند (للتأمّل الأدبي)'
      };
      return {
        track: nxt,
        label: names[nxt]
      };
    },
    toggleMute: function toggleMute() {
      this.muted = !this.muted;
      if (this.muted && this.bgmAudio) {
        try {
          this.bgmAudio.pause();
        } catch (e) {}
      } else if (!this.muted && this.bgmTrack !== 'off') {
        this.setBgm(this.bgmTrack);
      }
      try {
        localStorage.setItem('faseeh_muted', this.muted ? '1' : '0');
      } catch (e) {}
      return this.muted;
    }
  };

  /* ---------- حالة اللاعب المحفوظة ---------- */
  /* ٢٢٤: مصدرٌ واحدٌ للسلسلةِ: سجلُّ الحسابِ (stats.bestStreak) — لا سجلَّ ثانيًا في gState.
     كانت بطاقةُ المقامِ تقرأُ gState.bestStreak وهو لا يُزادُ أبدًا فتظهر 🔥 ٠ مع سلسلةٍ ١. */
  function bestStreakVal() {
    try {
      var a = window.FaseehAccounts && window.FaseehAccounts.active && window.FaseehAccounts.active();
      var v = a && a.stats && Number(a.stats.bestStreak);
      if (isFinite(v) && v > 0) return v;
    } catch (e) {}
    return 0;
  }
  function defaultGameState() {
    return {
      xp: 0,
      dirhams: 80,
      streak: 0,
      bestStreak: 0,
      blitzBest: 0,
      tierFilter: 0,
      catFilter: 'all',
      // 'all' | 'usul' | 'nahw' | 'sarf' | 'balagha'
      gamesPlayed: 0,
      mastery: {
        usul: {
          ok: 0,
          total: 0
        },
        nahw: {
          ok: 0,
          total: 0
        },
        sarf: {
          ok: 0,
          total: 0
        },
        balagha: {
          ok: 0,
          total: 0
        }
      },
      clearedBosses: 0
    };
  }
  /* ١١٦: السلّمُ القديمُ بالنقاط — يُستعملُ مرةً واحدةً في الترحيلِ فقط، فلا يرتدُّ أحدٌ إلى الوراء */
  var LEGACY_XP_MIN = [0, 120, 260, 420, 600, 820, 1080, 1400, 1750, 2150, 2600, 3100, 3700, 4400, 5200, 6200];
  function legacyCorrectFor(xp) {
    var v = Number(xp) || 0;
    var idx = 0;
    for (var k = 0; k < LEGACY_XP_MIN.length; k++) {
      if (v >= LEGACY_XP_MIN[k]) idx = k;
    }
    return RANKS[idx] ? RANKS[idx].min : 0;
  }
  /* المقامُ صارَ بعددِ الإجاباتِ الصحيحةِ التراكميِّ (correct)؛ ومن كانَ له xp قديمٌ يُكتَبُ له correct
     بعتبةِ المقامِ نفسِه في السلّمِ الجديدِ — بالاسمِ لا بالرقمِ — فلا يهبطُ أحدٌ مقامًا. */
  function migrateCorrect(st) {
    if (!st) return st;
    if (typeof st.correct !== 'number' || isNaN(st.correct) || st.correct < 0) {
      st.correct = legacyCorrectFor(st.xp);
    }
    return st;
  }
  function loadGameState() {
    try {
      // ترحيلٌ لطيفٌ: أولُ تشغيلٍ بعد الترقيةِ يرثُ الحالةَ العالميةَ القديمةَ
      var raw = null;
      var own = localStorage.getItem(stateKey());
      if (own) raw = JSON.parse(own);else {
        // ترحيلٌ لمرةٍ واحدةٍ فقط: أولُ حسابٍ يفتحُ التطبيقَ يرثُ الحالةَ العالميةَ القديمةَ ثم تُمحى (تدقيقُ #4)
        var legacy = localStorage.getItem(legacyStateKey());
        if (legacy) {
          raw = JSON.parse(legacy);
          try {
            localStorage.removeItem(legacyStateKey());
          } catch (e) {}
        }
      }
      if (!raw) return migrateCorrect(defaultGameState());
      var st = Object.assign(defaultGameState(), raw);
      st.mastery = Object.assign(defaultGameState().mastery, raw.mastery || {});
      st = migrateCorrect(st);
      /* ١٢١: الحالةُ المرحَّلةُ تُكتَبُ في لحظةِ الترحيلِ لا عندَ أوّلِ حفظ؛
         وكانتْ تضيعُ إن أُغلِقَ التطبيقُ قبلَ أوّلِ إجابة (والحالةُ القديمةُ قد مُحِيَت). */
      try { localStorage.setItem(stateKey(), JSON.stringify(st)); } catch (e) {}
      return st;
    } catch (e) {
      return defaultGameState();
    }
  }
  // تهيئةٌ كسولة: هذا الملفُ يُحمَّلُ قبلَ accounts-cloud فنؤجِّلُ قراءةَ الحالةِ حتى يتوفرَ الحسابُ الفعّالُ (مراجعةُ 5.15)
  var gState = null;
  function ensureGState() {
    if (gState === null) gState = loadGameState();
    return gState;
  }
  if (window.FaseehAccounts) gState = loadGameState();else document.addEventListener('DOMContentLoaded', function () {
    if (gState === null) gState = loadGameState();
  });
  // إعادةُ تحميلِ الحالةِ عندَ تبديلِ الحسابِ (تدقيقُ #4)
  window.FaseehGamesState = {
    reload: function reload() {
      gState = loadGameState();
    },
    /* ١١٦: عدّادُ الإجاباتِ الصحيحةِ التراكميِّ — مصدرُ المقامِ الوحيد؛ تُناديه الألعابُ التي لا تكتبُ في هذه الحالة */
    bumpCorrect: function bumpCorrect(n) {
      var st = ensureGState();
      /* ١٨٣: bumpCorrect(0) تزيد صفرًا لا واحدًا */
      st.correct = (st.correct || 0) + (n == null ? 1 : (Number(n) || 0));
      saveGameState();
      return st.correct;
    }
  };
  var syncTimer = null;
  function saveGameState() {
    try {
      localStorage.setItem(stateKey(), JSON.stringify(gState));
    } catch (e) {
      window.faseehSaveFailed && window.faseehSaveFailed();
    }
    // مزامنةُ النقاطِ مع الحسابِ مؤجَّلةٌ مثلَ بقيةِ الكتاباتِ (لا JSON.stringify للمتجرِ عند كلِّ سؤال — تدقيقُ #4 و#13)
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      syncTimer = null;
      try {
        var A = window.FaseehAccounts;
        /* ٦٫٠٣٫١١: العدّادُ الذي تُشترطُ به الشهادةُ لم يكن يُنسَخُ إلى الحسابِ أبدًا
           (حالةُ اللعبِ = ١ والحسابُ = ٠) فكانتِ الشهادةُ مستحيلةً لأيِّ مستخدم */
        if (A && A.activeId()) A.update(function (p) {
          p.stats.xp = gState.xp;
          p.stats.dirhams = gState.dirhams;
          p.stats.blitzBest = Math.max(p.stats.blitzBest || 0, gState.blitzBest || 0);
          p.stats.gamesPlayed = Math.max(Number(p.stats.gamesPlayed || 0), Number(gState.gamesPlayed || 0));
          if (typeof gState.clearedBosses === 'number') p.stats.perfectRounds = Math.max(Number(p.stats.perfectRounds || 0), Number(gState.clearedBosses || 0));
        });
      } catch (e) {}
    }, 1500);
  }
  function _getRankInfo(correct) {
    var current = RANKS[0],
      next = RANKS[1] || null;
    for (var i = 0; i < RANKS.length; i++) {
      if (correct >= RANKS[i].min) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    var pct = next ? Math.min(100, Math.round((correct - current.min) / (next.min - current.min) * 100)) : 100;
    return {
      current: current,
      next: next,
      pct: pct
    };
  }

  /* علمُ السؤالِ المعروضِ الآن — يضبطُه كلُّ رسّامٍ عندَ بناءِ السؤال */
  function setCurrentSci(sci) {
    try {
      if (session) session.currentSci = sci || '';
    } catch (e) {}
  }
  function currentSci() {
    try {
      if (session && session.currentSci) return session.currentSci;
      var q = session && session.deck ? session.deck[session.idx] : null;
      return q && (q.sci || q._sci) || session && session.meta && session.meta.scienceKey || '';
    } catch (e) {
      return '';
    }
  }

  /* صياغةُ العددِ في العربية: ١ «مسألةٌ واحدة» · ٢ «مسألتان» · ٣–١٠ جمعٌ مجرور («مسائل») · ١١+ مفردٌ منصوب («مسألةً») */
  function arNum(n) {
    try {
      return Number(n).toLocaleString('ar-EG');
    } catch (e) {
      return String(n);
    }
  }
  function arQuestions(n) {
    var c = Math.abs(Number(n) || 0) % 100;
    if (c === 1) return 'مسألةٍ واحدة';
    if (c === 2) return 'مسألتين';
    if (c >= 3 && c <= 10) return arNum(n) + ' مسائل';
    return arNum(n) + ' مسألةً';
  }
  function arAnswerLine(correct, total) {
    var t = Number(total) || 0,
      c = Number(correct) || 0;
    if (t === 1) return 'أصبتَ في ' + (c ? 'المسألةِ الواحدة' : '<b>٠</b> من مسألةٍ واحدة');
    return 'أصبتَ في <b>' + arNum(c) + '</b> من ' + arQuestions(t);
  }
  function recordAnswer603(q, ok) {
    var _window$FaseehBankRem;
    var a = window.FaseehAccount603;
    if (!a) return;
    var level = (_window$FaseehBankRem = window.FaseehBankRemote) === null || _window$FaseehBankRem === void 0 ? void 0 : _window$FaseehBankRem.currentLevel();
    a.record('answer', {
      section: q.section || q.sci || q._sci,
      level: level,
      correct: !!ok
    });
  }
  function recordMastery(scienceKey, ok) {
    var keys = scienceKey === 'all' ? ['usul', 'nahw', 'sarf', 'balagha'] : [scienceKey];
    keys.forEach(function (k) {
      if (gState.mastery[k]) {
        gState.mastery[k].total++;
        if (ok) gState.mastery[k].ok++;
      }
    });
    /* ٦٫٠٢ (مراجعةُ ١٧ ديسمبر — اختلافُ النسبةِ بينَ شاشتين): كانتِ النسبةُ تُحسَبُ لحظةَ الرسمِ فقط،
       فتبقى لوبي الألعابِ على رقمٍ قديمٍ بعدَ آخرِ إجابةٍ ويخالفُ شاشةَ نقاطِ الضعف. نُعيدُ رسمَ اللوبي
       فورَ كلِّ تحديثٍ ما دامَ ظاهرًا (وبلا جلسةِ لعبٍ جارية) فتتّفقُ الشاشتانِ على رقمٍ واحد. */
    try {
      var r = document.getElementById('gamesRoot');
      if (r && !session && r.querySelector('.g-game-card')) renderLobby();
    } catch (e) {}
    /* عدّاداتُ «إحصائي» الحقيقيّةُ: نقطةٌ واحدةٌ لكلِّ سؤالٍ مُجاب (بلا شبكة) */
    try {
      if (window.FaseehLocalStats && typeof FaseehLocalStats.answer === 'function') {
        FaseehLocalStats.answer(scienceKey === 'all' ? currentSci() : scienceKey, !!ok);
      }
    } catch (e) {}
    /* 6.03: أعدادٌ مجمَّعةٌ فقط في القياسِ السحابيّ — لا نصَّ سؤالٍ ولا معرّفَ مستخدم */
    try {
      if (window.FaseehMetrics603) {
        FaseehMetrics603.bump('answer');
        if (ok) FaseehMetrics603.bump('correct');
      }
    } catch (e) {}
    /* بوصلةُ التوجّهاتِ: تُسجَّلُ هنا فيصلُها كلُّ لعبةٍ — لا لعبةٌ واحدة */
    try {
      if (window.FaseehCompass && typeof FaseehCompass.record === 'function') {
        var sci = scienceKey === 'all' ? currentSci() : scienceKey;
        if (sci) FaseehCompass.record(sci, !!ok);
      }
    } catch (e) {}
    // إبلاغ محرك التوجّهات بتفاعل المستخدم مع هذا العلم
    if (window.FaseehPersonaCloud && window.FaseehPersonaCloud.recordActivity) {
      window.FaseehPersonaCloud.recordActivity(scienceKey === 'balagha' ? 'adab_shir' : 'quran_turath', 2);
    }
  }
  function masteryPct(k) {
    var m = gState.mastery[k];
    return m && m.total ? Math.round(m.ok / m.total * 100) : 0;
  }

  /* ---------- تجميع حزمة التحديات (يشمل الأسئلة السحابية المحدَّثة!) ---------- */
  function getDynamicCloudQuestions() {
    /* ٢٦٥: كانت بترجّع أيَّ شيءٍ رجّعَه persona-cloud؛ ولو رجّع غيرَ مصفوفةٍ (أو رمى)
       كان .map في مسارِ البدءِ ينهار: «Cannot read properties of undefined (reading 'map')». */
    try {
      if (window.FaseehPersonaCloud && window.FaseehPersonaCloud.getCustomQuestions) {
        var _r = window.FaseehPersonaCloud.getCustomQuestions();
        return Array.isArray(_r) ? _r : [];
      }
    } catch (e) {}
    return [];
  }
  function promptKeyOf(q) {
    return String(q && q.prompt || '').replace(/\s+/g, ' ').trim();
  }
  function uniquePromptCount(list) {
    var s = new Set();
    (list || []).forEach(function (q) {
      var k = promptKeyOf(q);
      if (k) s.add(k);
    });
    return s.size;
  }
  function pickUniquePrompts(shuffledList, limit) {
    // منعُ تكرارِ نصِّ السؤالِ داخلَ الجلسةِ نفسِها مهما كبر البنكُ المُنوَّع
    var deck = [];
    var usedP = new Set();
    var _iterator = _createForOfIteratorHelper(shuffledList),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var q = _step.value;
        var key = promptKeyOf(q);
        if (key) {
          if (usedP.has(key)) continue;
          usedP.add(key);
        }
        deck.push(q);
        if (deck.length >= limit) break;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    return deck;
  }

  /* خلطُ ترتيبِ الخياراتِ داخلَ كلِّ سؤالٍ في الجلسة (بند ٧) — الصوابُ يُعرَّفُ من correct_text لا من الموضع */
  function shuffleOpts(deck) {
    return (deck || []).map(function (q) {
      if (q.kind !== 'mcq' || q.game === 'sniper' || !Array.isArray(q.options) || q.options.length < 2 || !q.ct) return q;
      var opts = q.options.slice();
      for (var i = opts.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = opts[i];
        opts[i] = opts[j];
        opts[j] = t;
      }
      var ans = opts.indexOf(q.ct);
      return Object.assign({}, q, {
        options: opts,
        answer: ans >= 0 ? ans : q.answer
      });
    });
  }
  function buildSessionDeck(gameId, tierFilter) {
    var FQF = window.FaseehQuestionFactory;
    var Acc = window.FaseehAccounts;
    var seen = !window.FaseehSeen && Acc ? Acc.getSeenSet ? Acc.getSeenSet() : new Set(Acc.getSeen(gameId)) : new Set();
    // يُستثنى السؤالُ بمعرّفِه أو ببصمةِ نصِّه — البنكُ يحملُ نصوصًا متطابقةً بمعرّفاتٍ مختلفة (تدقيقُ #11)
    /* 6.03: الحكمُ من بتّاتِ السجلِّ (‎FaseehSeen‎) — والقديمُ يبقى احتياطًا لو لم تُحمَّل الوحدة */
    var isSeen = function isSeen(q) {
      return !!(window.FaseehSeen && window.FaseehSeen.isSeen(q)) || seen.has(q.id) || !!(Acc && Acc.promptKey && seen.has(Acc.promptKey(q)));
    };
    var ageTier = Acc ? Acc.active().ageTier : 't13';

    // مقام سيبويه: دمجُ علومٍ متعددةٍ في مناظرةٍ كبرى
    if (gameId === 'sibawayh') {
      var merged = [];
      ['irab', 'sarf', 'balagha', 'arud', 'furuq', 'usul', 'imla', 'derive', 'nazm', 'adab'].forEach(function (g) {
        if (FQF) merged = merged.concat(FQF.buildPool(g));
      });
      var mFresh = merged.filter(function (q) {
        return !isSeen(q);
      });
      if (!mFresh.length) return []; /* 6.03: لا إعادةَ سؤالٍ مرّ — الاستنفادُ يُعلَنُ صراحةً */
      return shuffleOpts(pickUniquePrompts(shuffle(mFresh), 12)).map(function (q) {
        return Object.assign({}, q, {
          _sci: q.sci
        });
      });
    }

    /* «المنوّع» (٥٫٢٧ — قرارُ المالكِ): أسئلةٌ من جميع الأقسامِ بتوزيعٍ متساوٍ (دورةٌ كاملةٌ على
       كلِّ قسمٍ في كلِّ لفة)، واسمُ القسمِ مرفقٌ بكلِّ سؤالٍ ليبقى المستخدمُ عارفًا مصدرَهُ */
    if (gameId === 'munnawwar') {
      /* ١٧٠: كانت قائمةً ثابتةً فيها مفاتيحُ لا وجودَ لها ('nahw' و'tashwih' و'masadir')
         فثلاثةُ مواضعَ من ستةَ عشرَ لا تُملأُ أبدًا، وخمسةَ عشرَ قسمًا لا تدخلُ المنوّع.
         الآنَ المفاتيحُ تُشتَقُّ من أقسامِ الجلسةِ نفسِها. */
      var _bankKeys = Object.keys(window.FaseehImportedBank || {});
      var _genAll = (FQF && FQF.listGames) ? FQF.listGames() : [];
      var gens = _bankKeys.filter(function (k) { return _genAll.indexOf(k) >= 0; });
      if (!gens.length) gens = _genAll.slice();
      var pools = gens.map(function (g) {
        return (FQF.buildPool(g) || []).filter(function (q) {
          return !isSeen(q);
        });
      });
      if (!pools.reduce(function (a, p) {
        return a + p.length;
      }, 0)) return []; /* 6.03: لا إعادةَ سؤالٍ مرّ */
      var TARGET = 15;
      var deckM = [];
      var added = true;
      while (deckM.length < TARGET && added) {
        added = false;
        for (var i = 0; i < pools.length && deckM.length < TARGET; i++) {
          if (pools[i].length) {
            var q = pools[i].splice(Math.floor(Math.random() * pools[i].length), 1)[0];
            deckM.push(Object.assign({}, q, {
              _sci: q.sci
            }));
            added = true;
          }
        }
      }
      return shuffleOpts(pickUniquePrompts(shuffle(deckM), TARGET)).map(function (q) {
        return Object.assign({}, q, {
          _sec: window.FaseehSections ? FaseehSections.titleOf(q.sci || q._sci) : q.sci || ''
        });
      });
    }

    // البنكُ النهائيُّ المعتمدُ (٤٨٢٦) كما هو — كلُّ سؤالٍ بخياراتِهِ الأصليَّةِ بلا توليد
    /* ٢٦٤: buildPool بترجّع undefined لمفتاحٍ مش قسم (زي 'munnawwar')، ولو فرعُ المنوّع رجّع فاضي
       كان الكود بيوصل هنا ويكسر على base.slice() — «Cannot read properties of undefined». */
    var base = [];
    try { base = FQF ? FQF.buildPool(gameId) : []; } catch (e) { base = []; }
    if (!Array.isArray(base)) base = [];
    // دمجُ الأسئلةِ المولَّدةِ سحابيًّا في الجلساتِ فعليًّا — بتحقيقِ البنيةِ ووسمِ الصوابِ (تدقيقُ #10)
    var custom = getDynamicCloudQuestions().map(function (q, i) {
      return q && q.prompt && Array.isArray(q.options) && q.options.length >= 2 ? Object.assign({}, q, {
        id: q.id || 'cloud_' + gameId + '_' + i,
        game: gameId,
        kind: q.kind || 'mcq',
        tier: q.tier || 2,
        answer: typeof q.answer === 'number' ? q.answer : 0,
        ct: q.ct || q.options[typeof q.answer === 'number' ? q.answer : 0]
      }) : null;
    }).filter(Boolean);
    /* ١٤٥: أسئلةُ السحابةِ المولَّدةُ لا تدخلُ مستوى الأطفالِ أصلًا (لا قسمَ لها يُنسبُ إليه)،
       وفي مستوياتِ الكبارِ لا تُخلَطُ إلا بقسمٍ يُطابقُ القسمَ المطلوب. */
    var _gm = null;
    try {
      _gm = (typeof GAME_META !== 'undefined' ? GAME_META : []).filter(function (g) {
        return g.id === gameId;
      })[0] || null;
    } catch (e) {}
    var customOk = custom.filter(function (q) {
      var sec = String(q.sci || q._sci || q.section || q.game || '');
      if (!sec) return true;
      return sec === gameId || !!(_gm && sec === _gm.scienceKey);
    });
    var poolAll = isKidsLevel() ? base.slice() : base.concat(customOk);
    /* 6.03 (قاعدةُ المالك): لا يُعادُ سؤالٌ مرّ — الاستنفادُ يُعلَنُ برسالةٍ وزرِّ إعادةٍ للقسم */
    var fresh = poolAll.filter(function (q) {
      return !isSeen(q);
    });
    /* ١٥٨: نفادُ القسمِ لا يُصفِّرُ السجلَ صامتًا — دورةٌ جديدةٌ على المخزونِ كلِّه بترتيبٍ عشوائيٍّ مختلف.
       ١٦٦: لكنّ الدورةَ الجديدةَ تبدأُ سجلَّها — كانَ السجلُّ يبقى ممتلئًا فلا تُسجَّلُ أسئلتُها
       ولا يتقدّمُ العدّادُ أبدًا بعدَ النفاد (mark تُختصَرُ «مرّ من قبل»). */
    if (!fresh.length && poolAll.length) {
      try {
        var _secKey = (typeof gState !== 'undefined' && gState.catFilter && gState.catFilter !== 'all') ? gState.catFilter : gameId;
        if (window.FaseehSeen && FaseehSeen.resetSection) FaseehSeen.resetSection(_secKey);
        if (window.toast && !window.__cycleToast) {
          window.__cycleToast = true;
          toast('🎉 أتممتَ القسمَ — نبدأُ دورةً جديدةً بترتيبٍ مختلف');
          setTimeout(function () { window.__cycleToast = false; }, 1500);
        }
      } catch (eCyc) {}
      fresh = poolAll.slice();
    }

    // تصفيةٌ حسبَ المرحلةِ العُمْرِيَّة (١٣+ فقط) — مع ضمانِ عددٍ كافٍ من النصوصِ الفريدةِ (لا حشوًا مكررًا)
    var wantUnique = gameId === 'blitz' ? 30 : 12;
    var chosen = fresh;
    /* ٦٫٠٣٫٩: اليافعُ لا يبدأُ بأصعبِ طبقةٍ — طبقةُ الفحولِ تُستبعَدُ عن ١٣–١٧ قهرًا، ولو قلَّ العدد */
    if (ageTier === 't13') {
      var e = fresh.filter(function (q) {
        return q.tier === 1;
      });
      if (uniquePromptCount(e) >= 1) chosen = e;
    } else if (ageTier === 't18') {
      var _e = fresh.filter(function (q) {
        return q.tier <= 2;
      });
      if (uniquePromptCount(_e) >= wantUnique) chosen = _e;
    } else if (ageTier === 'tpro') {
      var h = fresh.filter(function (q) {
        return q.tier === 3;
      });
      if (uniquePromptCount(h) >= wantUnique) chosen = h;
    }
    /* ٢٥+ (تدقيقُ ٦٫٠٠): كانت المرحلةُ لا تُعالَجُ فيبقى الفرعُ بلا تصفيةٍ صريحةٍ — نُثبّتُها هنا */else if (ageTier === 't25') {
      chosen = fresh;
    }

    // تصفيةٌ حسبَ طبقةِ الصعوبةِ إنْ طُلِبَتْ (بشرطِ الفريدِ كذلك)
    if (tierFilter && tierFilter > 0) {
      var f = chosen.filter(function (q) {
        return q.tier === tierFilter;
      });
      if (uniquePromptCount(f) >= wantUnique) chosen = f;
    }

    // قنّاصُ اللحن: صفوفُ البنكِ kind='mcq' ولا تحملُ words/badIndex، فنشتقُّ شكلَ القنّاصِ منها (تدقيقُ #10)
    if (gameId === 'sniper') {
      return pickUniquePrompts(shuffle(chosen), wantUnique).map(function (q) {
        var words = (q.options || []).slice();
        var badIndex = typeof q.answer === 'number' && q.answer >= 0 && q.answer < words.length ? q.answer : 0;
        /* خطوةُ التصويبِ (تدقيقُ ٦٫٠٠ — حرج): الصوابُ الحقيقيُّ يُستخرجُ من نصِّ الشرحِ
           «… الصَّوَابُ «المُعَلِّمُ»» ويُعرَضُ مع ثلاثةِ ألفاظٍ من الجملةِ نفسِها. كانتِ الخطوةُ
           تعرضُ خياراتِ الرادارِ نفسَها فتُعلِّمُ الكلمةَ المخطئةَ صوابًا. وإن لم يُستخرجْ نصٌّ
           موثوقٌ حُذفتِ الخطوةُ الثانيةُ وسُلِّمَ بإصابةِ الموضعِ وحدَها (كما أوصى التقرير). */
        var corr = function () {
          var ex = String(q.explain || '');
          var m = ex.match(/الصَّوَابُ\s*«([^»]+)»/) || ex.match(/الصواب\s*«([^»]+)»/);
          return m ? m[1].trim() : '';
        }();
        var fixes = corr ? [{
          text: corr,
          isCorrect: true
        }].concat(words.filter(function (w, i) {
          return i !== badIndex && w !== corr;
        }).map(function (w) {
          return {
            text: w,
            isCorrect: false
          };
        })) : [];
        return Object.assign({}, q, {
          kind: 'sniper',
          game: 'sniper',
          words: words,
          badIndex: badIndex,
          fixes: fixes,
          correctFix: fixes.findIndex(function (f) {
            return f.isCorrect;
          }),
          _shuffledFixes: shuffle(fixes),
          _sci: q.sci
        });
      });
    }
    return shuffleOpts(pickUniquePrompts(shuffle(chosen), wantUnique)).map(function (q) {
      return Object.assign({}, q, {
        _sci: q.sci
      });
    });
  }
  var session = null;
  var timerHandle = null;

  // علامةُ الصحّ/الخطأ المدموجةُ في نصِّ البنكِ تُسرّبُ الإجابةَ في سباقِ البرق (تدقيقٌ متوسط):
  // تُزالُ عندَ العرضِ فقط — البنكُ لا يُلمَسُ إطلاقًا.
  function stripBakedMarks(t) {
    return String(t == null ? '' : t).replace(/[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u2611\u2612\u2713\u2714\u2717\u2718\u274C\u274E\u3000\uFEFF]+$/g, '').trim();
  }
  function clearSessionTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }
  /* ١٤٣: مستوى الأطفالِ له لوبي خاصٌّ: خمسةُ أقسامٍ من بنكِ الأطفالِ وحدَه.
     كانَ اللوبي يعرضُ ١٨ بطاقةَ لعبةٍ للكبارِ، وكلُّ لعبةٍ تسحبُ من بنكِ الكبار. */
  function isKidsLevel() {
    try {
      var BR = window.FaseehBankRemote;
      var lv = BR && BR.currentLevel ? String(BR.currentLevel()) : '';
      if (lv === 'أطفال') return true;
      var A = window.FaseehAccounts;
      if (A && A.active && A.active().ageTier === 'tkids') return true;
    } catch (e) {}
    return false;
  }
  var KID_SECS = ['kid_wt', 'kid_sl', 'kid_gr', 'kid_im', 'kid_rd'];
  var KID_ICONS = {
    kid_wt: '🔠',
    kid_sl: '🌞',
    kid_gr: '🧱',
    kid_im: '✏️',
    kid_rd: '📚'
  };
  /* ١٤٤: وصفُ كلِّ قسمٍ يقولُ ما يُسألُ عنه فعلًا (مأخوذٌ من حقولِ bab في الحزمة)،
     لا يُعيدُ عنوانَ القسم. */
  var KID_DESCS = {
    kid_wt: 'اسمٌ أم فعلٌ أم حرف؟ وما علامةُ كلٍّ منها',
    kid_sl: 'هل تُنطَقُ لامُ «الشمس» أم تُدغَم؟',
    kid_gr: 'المثنّى والجمعُ والإشارةُ والضميرُ وأداةُ الاستفهام',
    kid_im: 'التاءُ المربوطةُ والمفتوحةُ والهاءُ والهمزتانِ وعلاماتُ الترقيم',
    kid_rd: 'نصٌّ قصيرٌ ثمّ سؤالٌ في فهمِه واستنتاجِه'
  };
  function kidMeta(id) {
    var t = window.FaseehSections && FaseehSections.titleOf ? FaseehSections.titleOf(id) : String(id || '');
    return {
      id: id,
      title: t,
      science: 'بنكُ الأطفالِ · من ٩ إلى ١٢ سنة',
      scienceKey: id,
      theme: 'emerald',
      icon: KID_ICONS[id] || '🧩',
      badge: t,
      desc: KID_DESCS[id] || '',
      lead: ''
    };
  }
  function renderKidsLobby(root, banner) {
    var S = window.FaseehSections;
    var counts = S && S.counts ? S.counts() : {};
    var ar = function ar(v) {
      return String(v == null ? 0 : v).replace(/[0-9]/g, function (d) {
        return '٠١٢٣٤٥٦٧٨٩'[+d];
      });
    };
    var total = 0;
    KID_SECS.forEach(function (k) {
      total += counts[k] || 0;
    });
    var cards = KID_SECS.map(function (k) {
      var m = kidMeta(k);
      var n = counts[k] || 0;
      /* ١٦٦: البطاقةُ تعرضُ المتبقّيَّ لا حجمَ البنك — وكانت «(٥٨)» ثابتةً لا تدلُّ على انتهاءِ قسم */
      var rem = n;
      try { if (window.FaseehSeen && FaseehSeen.sectionRemaining) rem = FaseehSeen.sectionRemaining(k); } catch (eR) {}
      var doneTag = (n > 0 && rem === 0) ? ' <span style="font-size:12px;font-weight:900;color:#0f5132;background:#D8F0E2;border-radius:8px;padding:1px 7px;margin-inline-start:4px;">✓ منتهٍ</span>' : '';
      return '<button class="g-game-card theme-emerald" data-gid="' + k + '">' + '<div class="g-card-head"><div class="g-card-titles">' + '<span class="g-card-sci">' + m.icon + ' ' + esc(m.science) + '</span>' + '<h3>' + esc(m.title) + ' (' + ar(rem) + ')' + doneTag + '</h3>' + '</div><span class="g-play-arrow"></span></div>' + '<p class="g-card-desc">' + esc(m.desc) + '</p></button>';
    }).join('');
    root.innerHTML = '<div class="g-lobby">' + '<div class="g-lobby-head" style="margin-bottom:10px;">' + '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' + '<h2 style="margin:0;font-size:17px;">🧸 ألعابُ الأطفال</h2>' + '<span class="g-pill flame" title="أفضل سلسلة أيام">🔥 ' + ar(bestStreakVal()) + '</span>' + '</div>' + '<p style="margin:4px 0 0;font-size:12px;">' + ar(total) + ' سؤالًا من بنكِ الأطفالِ — من ٩ إلى ١٢ سنة — كلُّ سؤالٍ من قسمِه</p>' + '</div>' + (banner || '') + '<div class="g-games-grid">' + cards + '</div>' + (total === 0 ? '<div style="background:var(--gold-bg);border:1px solid var(--gold);border-radius:12px;padding:10px 12px;margin-top:9px;font-size:12px;font-weight:700;">📦 حزمتُك محذوفةٌ أو لم تُجهَّزْ بعد — أعِدْ تحميلَها لتبدأ. <button id="kidRetryBtn" style="margin-top:8px;display:block;width:100%;padding:9px;border-radius:10px;border:none;background:#0f5132;color:#fff;font-family:inherit;font-weight:800;">🔄 أعدِ المحاولة</button></div>' : '') + '</div>';
    root.querySelectorAll('.g-game-card').forEach(function (card) {
      card.addEventListener('click', function () {
        FaseehAudio.play('tap');
        startGame(card.dataset.gid);
      });
    });
    var kr = root.querySelector('#kidRetryBtn');
    if (kr) kr.addEventListener('click', function () {
      FaseehAudio.play('tap');
      try {
        var A = window.FaseehAccounts;
        var tier = A && A.active ? A.active().ageTier : 'tkids';
        if (window.FaseehBankRemote && FaseehBankRemote.ensureForTier) FaseehBankRemote.ensureForTier(tier);
        else if (window.FaseehBankRemote && FaseehBankRemote.retry) FaseehBankRemote.retry();
      } catch (e) {}
      setTimeout(function () {
        try {
          renderLobby();
        } catch (e) {}
      }, 700);
    });
  }
  function renderLobby() {
    clearSessionTimer();
    session = null;
    var root = document.getElementById('gamesRoot');
    if (!root) return;

    /* ٦٫٠٠ (تصميمُ المالكِ): حالةُ «لا بنكٍ بعدُ» — شاشةُ انتظارٍ بزرِّ إعادةِ المحاولةِ، لا كروتَ فارغةً ولا انهيارًا */
    /* ٦٫٠٢ (١٧ ديسمبر): كان الشرطُ يوقفُ اللوبي كلَّه إذا لم تصلْ أقسامُ البنكِ الكامل،
       مع أنّ البنكِ الطارئَ المضمَّنَ (١٤٧٧ صفًّا) يكفي للعبِ بلا اتصال — فصارَ الانتظارُ
       لا يظهرُ إلّا حينَ لا يوجدُ أيُّ بنكٍ إطلاقًا. */
    var _noSections = !(window.FaseehSections && FaseehSections.total() > 0);
    var _hasEmergency = !!(window.FaseehImportedBank && Object.keys(window.FaseehImportedBank).length);
    if (_noSections && !_hasEmergency) {
      /* حالةُ «لا بنكٍ بعدُ»: شاشةُ انتظارٍ بزرِّ إعادةِ المحاولةِ — وأثناءِ فكِّ الضغطِ أولَ تشغيلٍ نسبةٌ حيةٌ */
      var Rp0 = window.FaseehBankRemote;
      var busy = Rp0 && (Rp0.state() === 'decompress' || Rp0.state() === 'reading' || Rp0.state() === 'parsing');
      var waitLine = busy ? '<div style="font-size:12px;font-weight:700;margin-top:6px;">جارٍ تجهيزُ البنكِ الكاملِ من أصولِ التطبيقِ… <span id="bankPctTxt">' + Rp0.pct() + '٪</span></div>' : '<div style="font-size:12px;font-weight:700;margin-top:6px;">البنكُ الكاملُ يُجهَّزُ من أصولِ التطبيقِ — أو أعدِ المحاولةَ الآنَ</div>';
      root.innerHTML = '<div class="g-bank-wait" style="background:var(--gold-bg);border:1px solid var(--gold);border-radius:14px;padding:18px 14px;text-align:center;font-weight:800;color:var(--green-900);font-size:15px;">⏳ بانتظارِ بنكِ الأسئلةِ' + waitLine + '<button id="bankRetryBtn" type="button" style="margin-top:10px;background:var(--green-900);color:#fff;border:none;border-radius:10px;padding:8px 18px;font-weight:800;font-size:13px;cursor:pointer;">أعدِ المحاولةَ</button></div>';
      var rbt0 = root.querySelector('#bankRetryBtn');
      if (rbt0) rbt0.addEventListener('click', function () {
        FaseehAudio.play('tap');
        if (window.FaseehBankRemote) FaseehBankRemote.retry();
      });
      return;
    }
    /* شريطُ حالةِ البنكِ الكاملِ: تنزيلٌ بتقدُّمٍ / تجهيزٌ / خطأٌ بإعادةِ المحاولةِ / جاهزٌ بالعدِّ الكاملِ */
    var BRs = window.FaseehBankRemote;
    /* شارةُ العملِ بالنسخةِ المصغَّرةِ حينَ لا تكونُ الأقسامُ الكاملةُ جاهزةً بعد */
    var miniBanner = _noSections && _hasEmergency ? '<div style="background:var(--gold-bg);border:1px solid var(--gold);border-radius:12px;padding:7px 11px;margin-bottom:9px;font-size:12px;font-weight:800;color:var(--green-900);">🛡️ تعملُ الآنَ بنسخةٍ مصغَّرةٍ مضمَّنة (١٤٧٧ سؤالًا) بلا اتصال — والبنكُ الكاملُ يُنزَّلُ في الخلفيّة.</div>' : '';
    var bankBanner = !BRs ? '' : BRs.state() === 'idle' ? '<div id="bankBanner" style="background:var(--gold-bg);border:1px solid var(--gold);border-radius:12px;padding:7px 11px;margin-bottom:9px;font-size:12px;font-weight:800;color:var(--green-900);">⏳ تجهيزُ البنكِ الكاملِ…</div>' : BRs.state() === 'decompress' ? '<div id="bankBanner" style="background:var(--gold-bg);border:1px solid var(--gold);border-radius:12px;padding:7px 11px;margin-bottom:9px;font-size:12px;font-weight:800;color:var(--green-900);">⏳ جارٍ تجهيزُ البنكِ الكاملِ من الأصولِ… <span id="bankPctTxt">' + arNum(BRs.pct()) + '٪</span></div>' : BRs.state() === 'gunzip' || BRs.state() === 'reading' || BRs.state() === 'parsing' ? '<div id="bankBanner" style="background:var(--gold-bg);border:1px solid var(--gold);border-radius:12px;padding:7px 11px;margin-bottom:9px;font-size:12px;font-weight:800;color:var(--green-900);">⏳ تجهيزُ البنكِ الكاملِ (فكُّ الضغطِ والقراءةُ)…</div>' : BRs.state() === 'error' ? '<div id="bankBanner" style="background:var(--gold-bg);border:1px solid var(--gold);border-radius:12px;padding:7px 11px;margin-bottom:9px;font-size:12px;font-weight:800;color:var(--green-900);">' + (BRs.errorText ? BRs.errorText(BRs.error()) : 'تعذّر تحميل بنك الأسئلة. أعِدِ المحاولة.') + ' <button id="bankRetryBtn" type="button" style="background:var(--green-900);color:#fff;border:none;border-radius:8px;padding:5px 12px;font-weight:800;font-size:12px;cursor:pointer;">أعدِ المحاولةَ</button></div>' : BRs.ready() ? '<div id="bankBanner" style="background:var(--gold-bg);border:1px solid var(--gold);border-radius:12px;padding:7px 11px;margin-bottom:9px;font-size:12px;font-weight:800;color:var(--green-900);">✓ البنكُ الكاملُ مُحمَّلٌ (' + arNum(FaseehSections.total()) + ' سؤالًا)</div>' : '';
    /* ١٤٣: على مستوى الأطفالِ لا ألعابَ للكبارِ ولا بنكَهم */
    if (isKidsLevel()) {
      renderKidsLobby(root, bankBanner);
      return;
    }
    var rk = _getRankInfo(gState.correct);
    var uPct = masteryPct('usul'),
      nPct = masteryPct('nahw'),
      sPct = masteryPct('sarf'),
      bPct = masteryPct('balagha');
    var customCount = getDynamicCloudQuestions().length;
    var PLAYABLE = playableMeta();
    /* تصفيةُ شرائحِ الأقسامِ (تدقيقُ ٦٫٠٠): شريحةُ اللوبي مفتاحُ قسمٍ في البنكِ (٣٢ مفتاحًا)،
       وبطاقةُ اللعبةِ تُعرَفُ بمفتاحِها gm.id — فالمقارنةُ بـscienceKey وحدَها كانت تُسقِطُ ٢٠ شريحةً
       فيبقى المنوّعُ والبرقُ وسيبويه فقط. نُطابقُ المفتاحَينِ معًا.
       قسمُ «البرق» لا لعبةَ خاصّةَ به غيرَ بطاقةِ البرقِ نفسِها (صفوفُه ٧٩٤ هي مادّةُ لعبةِ البرقِ)،
       فشريطتُه كانت تُصفّي إلى البطاقةِ العامّةِ وحدَها — أُزيلتِ الشريحةُ الزائدةُ والبطاقةُ باقيةٌ في اللوبي. */
    if (gState.catFilter === 'blitz') gState.catFilter = 'all';
    /* ١٧٠: بطاقةٌ بركتُها صفرٌ لا تُعرَض — كانت munnawwar تظهرُ ببركةِ ٠ لأن scienceKey='all'،
       وبطاقةٌ بلا سؤالٍ عيبٌ صريح. (المجمَّعةُ تُحسَبُ من مجموعِ أقسامِ الجلسة.) */
    var _poolOf = function (gm) {
      try {
        var FQF = window.FaseehQuestionFactory;
        if (!FQF) return 1;
        if (gm.scienceKey === 'all') {
          var B = window.FaseehImportedBank || {};
          return Object.keys(B).reduce(function (a, x) { return a + (B[x] || []).length; }, 0);
        }
        return (FQF.countPool ? FQF.countPool(gm.scienceKey) : 1);
      } catch (eP) { return 1; }
    };
    var visibleGames = PLAYABLE.filter(function (gm) {
      if (_poolOf(gm) <= 0) return false;
      return gState.catFilter === 'all' || gm.id === gState.catFilter || gm.scienceKey === gState.catFilter || gm.scienceKey === 'all';
    });
    root.innerHTML = "\n      <!-- \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0645\u0642\u0627\u0645 \u0627\u0644\u0639\u0644\u0645\u064A \u0627\u0644\u0645\u0632\u0648\u0651\u062F\u0629 \u0628\u0644\u0648\u062D\u0629 \u062F\u0627\u0631 \u0627\u0644\u062D\u0643\u0645\u0629 -->\n      <div class=\"g-rank-banner\" onclick=\"try{FaseehRank.open()}catch(e){}\" style=\"cursor:pointer;background-image:linear-gradient(140deg,rgba(8,40,29,.92),rgba(16,66,48,.88)), url('img/feature-banner.jpg'); background-size:cover; background-position:center;\">\n        <div class=\"g-rank-top\">\n          <div class=\"g-rank-emblem\">".concat(rk.current.icon, "</div>\n          <div class=\"g-rank-info\">\n            <div class=\"g-rank-sub\">\u0645\u064E\u0642\u064E\u0627\u0645\u064F\u0643\u064E \u0627\u0644\u0639\u0650\u0644\u0652\u0645\u0650\u064A\u064F\u0651 \u2022 \u0662\u0664 \u0645\u0642\u0627\u0645\u064B\u0627 \u0648\u0645\u0642\u0627\u0645\u064F\u0643\u064E \u0627\u0644\u062D\u0627\u0644\u064A\u064F\u0651</div>\n            <div class=\"g-rank-title\">").concat(esc(rk.current.title), "</div>\n          </div>\n          <div class=\"g-currencies\">\n            <span class=\"g-pill gold\">\uD83E\uDE99 ").concat(arNum(gState.dirhams), "</span>\n            <span class=\"g-pill flame\">\uD83D\uDD25 ").concat(arNum(bestStreakVal()), "</span>\n          </div>\n        </div>\n        <div class=\"g-xp-track\"><div class=\"g-xp-fill\" style=\"width:").concat(arNum(rk.pct), "%\"></div></div>\n        <div class=\"g-xp-meta\">\n          <span>\u2728 ").concat(arNum(gState.xp), " \u0646\u0642\u0637\u0629 \u0628\u064A\u0627\u0646 ").concat(gState.blitzBest ? "\u2022 \u26A1 \u0631\u0642\u0645 \u0627\u0644\u0628\u0631\u0642: ".concat(arNum(gState.blitzBest)) : '', "</span>\n          <span>").concat(rk.next ? ("\u2066" + arNum(Math.max(0, gState.correct - rk.current.min)) + "\u2069 من \u2066" + arNum(rk.next.min - rk.current.min) + "\u2069 إلى " + esc(rk.next.title)) : 'بلغتَ أحسنَ القول 🏆', "</span>\n        </div>\n\n        <div class=\"g-sciences-strip\" style=\"grid-template-columns:repeat(4,1fr);\">\n          <div class=\"g-sci-pill\"><span>\uD83D\uDCDC \u0627\u0644\u0623\u0635\u0648\u0644</span><strong>").concat(arNum(uPct), "%</strong></div>\n          <div class=\"g-sci-pill\"><span>\u2696\uFE0F \u0627\u0644\u0646\u062D\u0648</span><strong>").concat(arNum(nPct), "%</strong></div>\n          <div class=\"g-sci-pill\"><span>\u2692\uFE0F \u0627\u0644\u0635\u0631\u0641</span><strong>").concat(arNum(sPct), "%</strong></div>\n          <div class=\"g-sci-pill\"><span>\uD83D\uDC8E \u0627\u0644\u0628\u0644\u0627\u063A\u0629</span><strong>").concat(arNum(bPct), "%</strong></div>\n        </div>\n      </div>\n\n      ").concat(customCount ? "<div style=\"background:var(--gold-bg);border:1px solid var(--gold);border-radius:12px;padding:7px 11px;margin-bottom:9px;font-size:12px;font-weight:800;color:var(--green-900);\">\u2728 \u062A\u0645 \u062F\u0645\u062C <b>".concat(customCount, "</b> \u062A\u062D\u062F\u0651\u064A\u0627\u062A \u0633\u062D\u0627\u0628\u064A\u0629 \u0645\u0648\u0644\u064E\u0651\u062F\u0629 \u062E\u0635\u064A\u0635\u064B\u0627 \u0644\u062A\u0648\u062C\u0651\u0647\u0627\u062A\u0643 \u062F\u0627\u062E\u0644 \u0627\u0644\u0623\u0644\u0639\u0627\u0628!</div>") : '', "\n\n      ").concat(miniBanner, "\n      ").concat(bankBanner, "\n      ").concat(packBarHTML(), "\n      <!-- \u062A\u0635\u0641\u064A\u0629 \u062D\u0633\u0628 \u0627\u0644\u0639\u0644\u0645 \u2014 \u062A\u062A\u0648\u0644\u064E\u0651\u062F\u064F \u0645\u0646 \u0627\u0644\u0628\u0646\u0643\u0650 \u0646\u0641\u0633\u0650\u0647\u0650 (\xA7\u0665): \u0643\u0627\u0631\u062A\u064C \u0644\u0643\u0644\u0650\u0651 \u0642\u0633\u0645\u064D \u0644\u0647\u064F \u0635\u0641\u0648\u0641\u064C\u060C \u0628\u0627\u0644\u0627\u0633\u0645\u0650 \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0650\u060C \u0648\u0644\u0627 \u064A\u064F\u062E\u0641\u0649 \u0642\u0633\u0645\u064C \u0644\u0623\u0646\u064E\u0651 \u0644\u0639\u0628\u0629\u064B \u0644\u0645 \u062A\u064F\u0639\u0644\u0650\u0646\u0652 \u0639\u0644\u0645\u064E\u0647\u064F -->\n      <div class=\"g-tier-bar\" style=\"grid-template-columns:repeat(auto-fit,minmax(88px,1fr));margin-bottom:7px;\">\n        ").concat((window.FaseehSections ? window.FaseehSections.chips(PLAYABLE) : [{
      v: 'all',
      l: 'الكل (' + arNum(PLAYABLE.length) + ')'
    }, {
      v: 'usul',
      l: '📜 الأصول'
    }, {
      v: 'nahw',
      l: '⚖️ النحو'
    }, {
      v: 'sarf',
      l: '⚒️ الصرف'
    }, {
      v: 'balagha',
      l: '💎 البلاغة'
    }]).map(function (c) {
      return "<button class=\"g-tier-btn ".concat(gState.catFilter === c.v ? 'active' : '', "\" data-cat=\"").concat(c.v, "\">").concat(c.l, "</button>");
    }).join(''), "\n      </div>\n\n      <!-- \u062A\u0635\u0641\u064A\u0629 \u062D\u0633\u0628 \u0637\u0628\u0642\u0629 \u0627\u0644\u0635\u0639\u0648\u0628\u0629 -->\n      <div class=\"g-tier-bar\">\n        ").concat([{
      v: 0,
      l: '🌟 تدرّج شامل'
    }, {
      v: 1,
      l: '🌱 تمهيدي'
    }, {
      v: 2,
      l: '⚔️ متقدّم'
    }, {
      v: 3,
      l: '👑 الفحول'
    }].map(function (t) {
      return "<button class=\"g-tier-btn ".concat(gState.tierFilter === t.v ? 'active' : '', "\" data-tier=\"").concat(t.v, "\">").concat(t.l, "</button>");
    }).join(''), "\n      </div>\n\n      <!-- \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0640 \u0661\u0662 \u0627\u0644\u0645\u0632\u062F\u0627\u0646\u0629 \u0628\u0627\u0644\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u0641\u0646\u064A\u0629 -->\n      <div class=\"g-cards-list\">\n        ").concat(visibleGames.map(function (gm) {
      return "\n          <button class=\"g-game-card theme-".concat(gm.theme, "\" data-gid=\"").concat(gm.id, "\">\n            <div class=\"g-card-art-strip\" style=\"background-image:linear-gradient(90deg,rgba(9,56,41,.15),rgba(9,56,41,.78)), url('").concat(gm.art, "');\">\n              <span class=\"g-card-badge-pill\">").concat(esc(gm.badge), "</span>\n              <span class=\"g-card-art-icon\">").concat(gm.icon, "</span>\n            </div>\n            <div class=\"g-card-head\">\n              <div class=\"g-card-titles\">\n                <span class=\"g-card-sci\">").concat(esc(gm.science), "</span>\n                <h3>").concat(esc(gm.title), "</h3>\n              </div>\n              <span class=\"g-play-arrow\"></span>\n            </div>\n            <p class=\"g-card-desc\">").concat(esc(gm.desc), "</p>\n          </button>\n        ");
    }).join(''), "\n      </div>\n      ").concat(visibleGames.length === 0 && gState.catFilter !== 'all' ? '<div style="background:var(--gold-bg);border:1px solid var(--gold);border-radius:12px;padding:10px 12px;margin-bottom:9px;font-size:12px;font-weight:700;color:var(--green-900);">📚 أسئلةُ هذا القسمِ محفوظةٌ في البنكِ وستُمارَسُ ضمنَ ألعابِهِ — لعبةُ القسمِ قيدَ الإعدادِ</div>' : '', "\n    ");
    root.querySelectorAll('[data-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        FaseehAudio.play('tap');
        gState.catFilter = btn.dataset.cat;
        saveGameState();
        renderLobby();
      });
    });
    try { _lastLobbyCards = root.querySelectorAll('.g-game-card').length; } catch (e) {}
    /* ٢٨١: بعدَ رسمِ اللوبي يُحدَّثُ رقمُ الألعابِ في الهيرو و«عن التطبيق» من العددِ الفعليّ */
    try { window.dispatchEvent(new CustomEvent('faseeh:games-rendered', { detail: { count: _lastLobbyCards } })); } catch (e) {}
    var pbb = root.querySelector('#packBarBtn');
    if (pbb) pbb.onclick = function () {
      try { if (window.FaseehBankRemote && FaseehBankRemote.download) { pbb.textContent = '⏳ جارٍ التنزيل…'; FaseehBankRemote.download(); } } catch (e) {}
    };
    var rbtn = root.querySelector('#bankRetryBtn');
    if (rbtn) rbtn.addEventListener('click', function () {
      FaseehAudio.play('tap');
      if (window.FaseehBankRemote) FaseehBankRemote.retry();
      renderLobby();
    });
    root.querySelectorAll('[data-tier]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        FaseehAudio.play('tap');
        gState.tierFilter = +btn.dataset.tier;
        saveGameState();
        renderLobby();
      });
    });
    root.querySelectorAll('.g-game-card').forEach(function (card) {
      card.addEventListener('click', function () {
        FaseehAudio.play('tap');
        startGame(card.dataset.gid);
      });
    });
  }

  /* شاشةُ الأقسامِ تتولَّدُ من البنكِ (§٥): عندَ وصولِ البنكِ المدمجِ (أو حزمةٍ عندَ الطلبِ)
     تُعادُ رسمُ اللوبي حصرًا إنْ كانتْ ظاهرةً — فتظهرَ كروتُ الأقسامِ بمجموعاتِها من البياناتِ */
  if (window.FaseehSections && FaseehSections.onChange) {
    FaseehSections.onChange(function () {
      var r = document.getElementById('gamesRoot');
      if (r && r.children.length) {
        try {
          renderLobby();
        } catch (e) {}
      }
    });
  }

  /* البنكُ الكاملُ: تحديثُ النسبةِ حيًّا بلا إعادةِ رسمٍ، وإعادةُ الرسمِ عندَ تغيُّرِ الحالةِ إنْ كانتِ اللوبيُّ ظاهرةً */
  if (window.FaseehBankRemote && FaseehBankRemote.onProgress) {
    FaseehBankRemote.onProgress(function (p) {
      var el = document.getElementById('bankPctTxt');
      if (el) el.textContent = p + '٪';
    });
    FaseehBankRemote.onState(function (s) {
      if (s === 'ready' || s === 'error' || s === 'decompress' || s === 'reading' || s === 'parsing') {
        var r3 = document.getElementById('gamesRoot');
        if (r3 && r3.querySelector('[data-cat]')) {
          try {
            renderLobby();
          } catch (e) {}
        }
      }
    });
  }
  var pendingGameId = null;
  /* 6.03: ورقةُ «استعرضتَ كلَّ أسئلةِ هذا القسم» — بعدّادٍ صريحٍ وزرِّ إعادةٍ للقسمِ وحدَه (قرارُ المالك) */
  function showExhaustedSheet(gameId, meta) {
    var S = window.FaseehSeen;
    /* ١٥٦: نفادُ القسمِ لا يكونُ طريقًا مسدودًا — يُصفَّرُ تلقائيًّا ويُقالُ للطفلِ بصراحة، ثمّ تبدأُ جولةٌ جديدة */
    try {
      var _sec = gState.catFilter && gState.catFilter !== 'all' ? gState.catFilter : meta && (meta.scienceKey || meta.id) || gameId;
      /* ١٥٨: لا تصفيرَ صامت — السجلُّ يبقى كما هو، والجولةُ الجديدةُ تُرتَّبُ عشوائيًّا */
      if (!window.__exhaustCycle) {
        window.__exhaustCycle = true;
        /* ١٦٦: الدورةُ الجديدةُ تبدأُ سجلَّها — كانَ السجلُّ يبقى ممتلئًا فلا تُسجَّلُ أسئلةُ الدورةِ
           الجديدةِ ولا يتقدّمُ العدّادُ أبدًا بعدَ النفاد. */
        try { if (S && S.resetSection) S.resetSection(_sec); } catch (eRst) {}
        if (window.toast) toast('🎉 أتممتَ القسمَ — نبدأُ دورةً جديدةً بترتيبٍ مختلف');
        setTimeout(function () { window.__exhaustCycle = false; try { startGame(gameId); } catch (e3) {} }, 350);
        return;
      }
    } catch (e) {}

    var secKey = gState.catFilter && gState.catFilter !== 'all' ? gState.catFilter : meta && (meta.scienceKey || meta.id) || gameId;
    var total = S ? S.sectionTotal(secKey) : 0;
    var secTitle = window.FaseehSections && FaseehSections.titleOf ? FaseehSections.titleOf(secKey) : secKey;
    var n = function n(v) {
      return String(v == null ? '' : v).replace(/[0-9]/g, function (d) {
        return '٠١٢٣٤٥٦٧٨٩'[+d];
      });
    };
    var old = document.querySelector('#gExhausted');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.className = 'v5-overlay';
    ov.id = 'gExhausted';
    ov.innerHTML = '<div class="v5-sheet" style="max-width:420px;">' + '<button class="v5-close">✕</button>' + '<h2 style="margin:0 0 8px;">🎯 استعرضتَ كلَّ أسئلةِ هذا القسم</h2>' + '<p class="sub" style="margin:0 0 6px;">استعرضتَ كلَّ أسئلةِ قسمِ «' + (window.esc ? esc(secTitle) : secTitle) + '»' + (total ? ' (' + n(total) + ' سؤالًا)' : '') + ' في مستواك الحالي، فلا سؤالَ جديدًا فيه.</p>' + '<p class="sub" style="margin:0 0 12px;">إن أردتَ إعادةَ هذا القسمِ من أوّلِه فاضغطْ الزرَّ أدناه؛ وباقي الأقسامِ كما هي.</p>' + '<button class="v5-btn gold" id="gResetSectionBtn" style="width:100%;">ابدأ هذا القسم من جديد</button>' + '</div>';
    document.body.appendChild(ov);
    ov.querySelector('.v5-close').addEventListener('click', function () {
      return ov.remove();
    });
    ov.addEventListener('click', function (e) {
      if (e.target === ov) ov.remove();
    });
    var b = ov.querySelector('#gResetSectionBtn');
    if (b) b.addEventListener('click', function () {
      try {
        if (S) S.resetSection(secKey);
      } catch (e) {}
      ov.remove();
      if (window.toast) toast('✅ أُعيدَ قسمُ «' + secTitle + '» من أوّله');
      startGame(gameId);
    });
  }
  function showEmptyDeck() {
    var rootE = document.getElementById('gamesRoot');
    if (!rootE) return;
    rootE.innerHTML = '<div style="padding:26px 16px;text-align:center;">' +
      '<div style="font-size:40px;margin-bottom:10px;">🗂️</div>' +
      '<div style="font-weight:900;font-size:15px;margin-bottom:8px;">لا توجد أسئلةٌ كافيةٌ في هذا القسمِ في مرحلتِك الآن.</div>' +
      '<div style="font-size:12.5px;line-height:1.9;color:var(--muted);margin-bottom:14px;">جرِّبْ قسمًا آخر، أو غيِّرِ المرحلةَ من الإعدادات.</div>' +
      '<button class="v5-btn green" id="gEmptyBack">↩ ارجِعْ إلى الألعاب</button></div>';
    var bk = document.getElementById('gEmptyBack');
    if (bk) bk.addEventListener('click', renderLobby);
  }
  /* ٢٦٥: مسارُ البدءِ كلُّه محميٌّ — أيُّ رميٍ يُسجَّلُ بمكانِه (window.__gameStartError)
     وتظهرُ رسالةُ القسمِ الفارغِ بدلَ شاشةٍ مكسورة. */
  function startGame(gameId) {
    try { return startGameInner(gameId); }
    catch (e) {
      try {
        window.__gameStartError = {
          game: gameId,
          msg: String(e && e.message || e),
          at: String(e && e.stack || '').split('\n').slice(1, 4).join(' | ').slice(0, 300)
        };
      } catch (e2) {}
      showEmptyDeck();
    }
  }
  function startGameInner(gameId) {
    // البنكُ يُحمَّلُ بعدَ أولِ رسمٍ (5.16): لا نبدأُ لعبةً قبلَ وصولِه، وإلا بُنِيَ الدَّورُ من المولِّدِ لا من المعتمد
    if (!window.FaseehImportedBank && window.FaseehHeavy && window.FaseehHeavy.promise) {
      if (pendingGameId !== gameId) {
        pendingGameId = gameId;
        if (window.toast) toast('⏳ جارٍ تجهيزُ الأسئلة…');
        window.FaseehHeavy.promise.then(function () {
          pendingGameId = null;
          startGame(gameId);
        });
      }
      return;
    }
    var meta = GAME_META.find(function (g) {
      return g.id === gameId;
    });
    /* ١٤٣: أقسامُ الأطفالِ ليست ألعابًا في GAME_META — ميتا من سجلِّ الأقسام */
    if (!meta) meta = kidMeta(gameId);
    /* إحصاءٌ اختياريّ: اسمُ اللعبةِ فقط، وبلا موافقةٍ لا يُرسَلُ شيء (record تفحصُ الموافقةَ بنفسها) */
    try {
      if (window.FaseehStats) {
        FaseehStats.record('game', {
          game: gameId
        });
        FaseehStats.hideLoginBar();
      }
    } catch (e) {}
    /* جلسةُ لعبٍ حقيقيّةٌ تُحسَبُ في «إحصائي» (محليًّا فقط) */
    try {
      if (window.FaseehLocalStats && FaseehLocalStats.session) FaseehLocalStats.session();
    } catch (e) {}
    try {
      if (window.FaseehMetrics603) FaseehMetrics603.bump('game', gameId);
    } catch (e) {}
    var deck = buildSessionDeck(gameId, gState.tierFilter);
    /* 6.03: لا سؤالَ جديدٌ في هذا القسمِ ⇒ رسالةٌ صريحةٌ بعدّادٍ وزرُّ إعادةٍ للقسمِ وحدَه */
    if (!deck || !deck.length) {
      showExhaustedSheet(gameId, meta);
      return;
    }
    /* بندُ ٣ من البوصلةِ (٥٫٢٧): الأولويةُ تُغيِّرُ ترتيبَ الأسئلةِ فعلًا — أسئلةُ المسارِ المختارِ تتقدَّمُ في الجلسةِ */
    if (window.FaseehCompass && FaseehCompass.orderedByPreference) deck = FaseehCompass.orderedByPreference(deck);
    /* ٦٫٠٣٫٩: ترتيبٌ تصاعديٌّ بالصعوبةِ — تدرّجٌ يبدأُ من الأسهلِ لا من الفحول */
    deck = deck.slice().sort(function (a, b) {
      return (a.tier || 0) - (b.tier || 0);
    });
    /* ٢٦٤: قسمٌ بلا صفوفٍ في حزمةِ المرحلةِ كان بيفتح إطارًا فاضيًا (البرق مثلًا في مرحلةٍ
       مالهاش قسم blitz). الآن رسالةٌ صريحةٌ وزرُّ رجوع، مش شاشةٌ بيضاء. */
    if (!deck.length) { showEmptyDeck(); return; }
    if (gameId === 'blitz') {
      startBlitzMode(meta, deck);
      return;
    }
    session = {
      gameId: gameId,
      meta: meta,
      deck: deck,
      idx: 0,
      score: 0,
      correctCount: 0,
      combo: 0,
      hearts: gameId === 'sibawayh' ? 3 : null,
      maxHearts: 3,
      timeLeft: 45,
      timerFrozen: false,
      used5050: false,
      usedHint: false,
      answered: false,
      ladderPicked: [],
      architectPicked: [],
      harakatStep: 1,
      chosenSign: null,
      sniperSpotted: false
    };
    renderActiveQuestion();
  }

  /* علمُ عبارةِ البرق (٦٫٠٢ — عيبُ البوصلةِ الحرج): صفوفُ بنكِ البرقِ تحملُ sci='all' فلا تدخلُ مسارًا
     في البوصلةِ أبدًا. نستنبطُ العلمَ من نصِّ العبارةِ بقواعدَ ظاهرةٍ؛ وما لا يُطابقُ قاعدةً يُنسَبُ إلى النحو،
     وهو مع الصرفِ في مسارٍ واحدٍ («علمي وفكري») فلا يفسدُ التصنيفُ نسبةَ المسار. */
  function sciOfBlitzItem(item) {
    var own = String(item && (item.sci || item._sci) || '');
    if (own && own !== 'all') return own;
    var t = String(item && (item.prompt || item.text) || '');
    if (/استعار|تشبيه|كناي|جناس|طباق|مجاز|بلاغ|إطناب|خيال/.test(t)) return 'balagha';
    if (/بحر|تفعيل|عروض|قافية|فعولن|مستفعلن|مفاعلن|الطويل|الرجز|الكامل|البسيط|الوافر|الخفيف|الرمل|المديد|السريع|المتقارب|الهزج|المنسرح|المقتضب|المجتث/.test(t)) return 'arud';
    if (/همز|إملاء|رسم|تنوين|شدّة|شدة|ألف|واو|ياء|القطع|الوصل/.test(t)) return 'imla';
    if (/أصل|قياس|دلالة|وضعُ|اصطلاح|فقه|استصحاب/.test(t)) return 'usul';
    return 'nahw';
  }

  /* ---------- نمط اللعبة ١١: برق الفصاحة (سباق ٦٠ ثانية مشتعل!) ---------- */
  function startBlitzMode(meta, deck) {
    clearSessionTimer();
    session = {
      gameId: 'blitz',
      meta: meta,
      deck: deck,
      idx: 0,
      score: 0,
      correctCount: 0,
      combo: 0,
      timeLeft: 60,
      answered: false
    };
    var _drawBlitz = function drawBlitz(lastFeedback) {
      var root = document.getElementById('gamesRoot');
      if (!root || !session) return;
      if (session.timeLeft <= 0 || session.idx >= session.deck.length) {
        if (session.score > (gState.blitzBest || 0)) gState.blitzBest = session.score;
        saveGameState();
        renderSessionSummary();
        return;
      }
      var item = session.deck[session.idx];
      markShown('blitz', item);
      var itemText = stripBakedMarks(item.text || item.prompt || '');
      /* ٦٫٠٢ (عيبٌ حرجٌ آخر): صفوفُ بنكِ البرقِ تجيبُ برقمِ الخيارِ (٠ = صوابٌ، ١ = خطأ) لا بكلمةِ
         «صحيح»، فكانَ الحكمُ يُخطئُ في كلِّ عبارةٍ صحيحةٍ ويُحسبُ الجوابُ الصحيحُ خطأً. */
      var itemIsCorrect = item.isCorrect !== undefined ? !!item.isCorrect : item.answer === 'صحيح' ? true : item.answer === 'خطأ' ? false : typeof item.answer === 'number' ? item.answer === 0 : false;
      var itemNote = item.note || item.explain || '';
      var mult = Math.min(5, 1 + Math.floor(session.combo / 2));
      root.innerHTML = "\n        <div class=\"g-arena-wrap theme-crimson\">\n          <div class=\"g-arena-top\">\n            <button class=\"g-exit-btn\" id=\"gExitBlitz\">\u2715 \u062E\u0631\u0648\u062C</button>\n            <div class=\"g-arena-progress\">\u26A1 \u0633\u0628\u0627\u0642\u064F \u0627\u0644\u0628\u0631\u0642 \u2022 \xD7".concat((window.arNum ? arNum(mult) : mult), " \u0645\u0636\u0627\u0639\u0641</div>\n            <div class=\"g-arena-stats\">\n              <span class=\"g-combo-badge hot\">\u23F1\uFE0F <b id=\"blitzSec\">").concat(arNum(session.timeLeft), "</b>\u062B</span>\n              <span class=\"g-score-badge\">\u2728 ").concat(arNum(session.score), "</span>\n            </div>\n          </div>\n          <div class=\"g-timer-row\">\n            <div class=\"g-timer-bar\"><div class=\"g-timer-fill\" id=\"blitzBar\" style=\"width:").concat(Math.round(session.timeLeft / 60 * 100), "%\"></div></div>\n          </div>\n          ").concat(lastFeedback ? "<div style=\"font-size:12px;font-weight:800;padding:7px 10px;border-radius:10px;margin-bottom:9px;background:".concat(lastFeedback.ok ? 'var(--correct-bg)' : 'var(--red-bg)', ";color:").concat(lastFeedback.ok ? 'var(--correct)' : 'var(--red)', ";\">").concat(esc(lastFeedback.msg), "</div>") : '', "\n          <div class=\"g-mihrab-verse\" style=\"padding:22px 14px;\">\n            <div style=\"font-size:12px;font-weight:800;color:var(--gold-dark);margin-bottom:6px;\">\u0627\u062D\u0643\u0645\u0652 \u0628\u0623\u0642\u0635\u0649 \u0633\u0631\u0639\u0629: \u0647\u0644 \u0627\u0644\u0639\u0628\u0627\u0631\u0629\u064F \u0623\u0648 \u0627\u0644\u0642\u0627\u0639\u062F\u0629\u064F \u0635\u0648\u0627\u0628\u064C \u0623\u0645 \u0644\u062D\u0646\u061F</div>\n            <div class=\"g-verse-calligraphy\" style=\"font-size:24px;\">").concat(esc(itemText), "</div>\n          </div>\n          <div style=\"display:grid;grid-template-columns:1fr 1fr;gap:10px;\">\n            <button class=\"g-confirm-btn ready\" id=\"blitzTrueBtn\" style=\"padding:16px;font-size:15px;\">\u2705 \u0641\u0635\u064A\u062D\u064C \u0635\u0648\u0627\u0628</button>\n            <button class=\"g-confirm-btn\" id=\"blitzFalseBtn\" style=\"padding:16px;font-size:15px;background:linear-gradient(135deg,#dc2626,#991b1b);\">\u274C \u0644\u062D\u0646\u064C / \u062E\u0637\u0623</button>\n          </div>\n        </div>\n      ");
      document.getElementById('gExitBlitz').addEventListener('click', function () {
        /* ١٢٢: لا خروجَ صامتٌ من منتصفِ جولةٍ فيها تقدُّم */
        var played = (session.answered || 0) > 0 || (session.score || 0) > 0;
        if (!played || typeof window.faseehConfirm !== 'function') return renderLobby();
        window.faseehConfirm('خرجتَ في منتصفِ السباق: ' + (window.arNum ? arNum(session.score || 0) : (session.score || 0)) + ' نقطةٌ في هذه الجولةِ لن تُحسَب. أتخرج؟', renderLobby, { title: 'الخروجُ من السباق', okText: 'اخرج', cancelText: 'أكمل' });
      });
      var answerBlitz = function answerBlitz(userSaysCorrect) {
        setCurrentSci(sciOfBlitzItem(item));
        var ok = userSaysCorrect === itemIsCorrect;
        /* ٦٫٠٢ (عيبُ البوصلةِ الحرج): علمُ العبارةِ نفسِها — لا «all» — فيُسجَّلُ في مسارِه الصحيح */
        recordMastery(sciOfBlitzItem(item), ok);
        recordAnswer603(item, ok);
        /* ١١٨: كلُّ إجابةٍ تُسجَّلُ في طابورِ المراجعةِ (srsQueue) — لم يكن يُغذّيه أحدٌ من الألعاب */
        try { if (window.FaseehAccounts && FaseehAccounts.recordResult) FaseehAccounts.recordResult('blitz', item && item.id, !!ok); } catch (e) {}
        // تسجيلُ أسئلةِ البرقِ كمعروضةٍ — كانت اللعبةَ الوحيدةَ خارجَ منعِ التكرارِ (تدقيقُ #3 الحرج)
        if (window.FaseehSeen) window.FaseehSeen.mark(item);
        if (window.FaseehReview && window.FaseehReview.updateBadge) window.FaseehReview.updateBadge();
        if (ok) {
          session.correctCount++;
          session.combo++;
          var gain = 15 * Math.min(5, 1 + Math.floor((session.combo - 1) / 2));
          session.score += gain;
          gState.xp += gain;
          gState.correct = (gState.correct || 0) + 1;
          gState.dirhams += 3;
          FaseehAudio.play(session.combo >= 4 ? 'combo' : 'correct');
        } else {
          session.combo = 0;
          FaseehAudio.play('wrong');
        }
        /* بوصلةُ التوجهاتِ (٥٫٢٧): إحصاءٌ حقيقيٌّ لكلِّ مسارٍ وقسمٍ — يُحفَظُ محليًّا ويُحدَّثُ بعدَ كلِّ جلسةٍ */
        saveGameState();
        session.idx++;
        _drawBlitz({
          ok: ok,
          msg: (ok ? '✅ أحسنت! ' : '❌ تنبّه: ') + itemNote
        });
      };
      document.getElementById('blitzTrueBtn').addEventListener('click', function () {
        return answerBlitz(true);
      });
      document.getElementById('blitzFalseBtn').addEventListener('click', function () {
        return answerBlitz(false);
      });
    };
    _drawBlitz(null);
    startBlitzTick();
  }

  /* ٦٫٠٣٫٩: المؤقّتُ لا يجري والتطبيقُ في الخلفيّةِ أو الشاشةُ مقفلة — لا نأكلُ من وقتِ المتّصلِ ثانيةً لم يرَها */
  function startBlitzTick() {
    clearSessionTimer();
    timerPaused = false;
    timerHandle = setInterval(function () {
      if (!session || session.gameId !== 'blitz') {
        clearSessionTimer();
        return;
      }
      session.timeLeft--;
      var secEl = document.getElementById('blitzSec');
      var barEl = document.getElementById('blitzBar');
      if (secEl) secEl.textContent = arNum(session.timeLeft);
      if (barEl) barEl.style.width = Math.max(0, Math.round(session.timeLeft / 60 * 100)) + '%';
      if (session.timeLeft <= 0) {
        clearSessionTimer();
        if (session.score > (gState.blitzBest || 0)) gState.blitzBest = session.score;
        saveGameState();
        renderSessionSummary();
      }
    }, 1000);
  }
  function beginQuestionTick() {
    clearSessionTimer();
    timerPaused = false;
    timerHandle = setInterval(function () {
      if (!session || session.answered || session.timerFrozen) return;
      session.timeLeft--;
      var tEl = document.getElementById('gTimerVal');
      var barEl = document.getElementById('gTimerFill');
      if (tEl) tEl.textContent = arNum(session.timeLeft) + 'ث';
      if (barEl) {
        var maxT = session.gameId === 'sniper' ? 35 : 45;
        barEl.style.width = Math.max(0, Math.round(session.timeLeft / maxT * 100)) + '%';
      }
      if (session.timeLeft <= 0) {
        clearSessionTimer();
        resolveTurn(false, '⏱️ انتهى الوقت المحدّد للمسألة!');
      }
    }, 1000);
  }
  var timerPaused = false,
    hiddenAtMs = 0;
  function pauseSessionTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
      timerPaused = true;
    }
  }
  function resumeSessionTimer() {
    if (!session || !timerPaused) return;
    timerPaused = false;
    if (session.gameId === 'blitz') {
      if (session.timeLeft > 0) startBlitzTick();
      return;
    }
    if (!session.answered && !session.timerFrozen) beginQuestionTick();
  }
  function onVisibilityChange() {
    if (document.hidden || document.visibilityState === 'hidden') {
      hiddenAtMs = Date.now();
      pauseSessionTimer();
      return;
    }
    var gone = hiddenAtMs ? Date.now() - hiddenAtMs : 0;
    hiddenAtMs = 0;
    if (!session) return;
    /* غيابٌ طويل (> دقيقة): يُعادُ ضبطُ المؤقّتِ من جديدٍ بدلَ أن يجدَه المستخدمُ قد ذاب */
    if (gone > 60000) {
      if (session.gameId === 'blitz') {
        session.timeLeft = 60;
        startBlitzTick();
      } else if (!session.answered) {
        startQuestionTimer();
      }
      return;
    }
    resumeSessionTimer();
  }
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pagehide', pauseSessionTimer);
  window.addEventListener('pageshow', onVisibilityChange);
  window.addEventListener('blur', pauseSessionTimer);
  window.addEventListener('focus', onVisibilityChange);

  /* مفتاحُ السؤالِ: معرّفُه إن وُجدَ، وإلّا بصمةٌ من نصِّه — الانتقالُ يُقيَّدُ به لا بالعدّاد */
  function questionKey(idx) {
    var q = session && session.deck && session.deck[idx] || null;
    if (!q) return 'q' + idx;
    return String(q.id || q.prompt || 'q' + idx).slice(0, 80);
  }
  function startQuestionTimer() {
    clearSessionTimer();
    session.timeLeft = session.gameId === 'sniper' ? 35 : 45;
    session.timerFrozen = false;
    beginQuestionTick();
  }
  function markShown(gameId, q) {
    try {
      if (!q) return;
      if (window.FaseehAccounts && FaseehAccounts.markSeen && q.id) {
        FaseehAccounts.markSeen(gameId, q.id, FaseehAccounts.promptKey ? FaseehAccounts.promptKey(q) : null);
      }
      if (window.FaseehSeen) window.FaseehSeen.mark(q);
    } catch (e) {}
  }
  function renderActiveQuestion() {
    var root = document.getElementById('gamesRoot');
    if (!root || !session) return;
    if (session.idx >= session.deck.length || session.hearts !== null && session.hearts <= 0) {
      renderSessionSummary();
      return;
    }
    var q = session.deck[session.idx];
    /* ٢٦٤: السؤالُ يُعلَّمُ مقروءًا عندَ العرضِ لا عندَ الإجابة — كان الخروجُ قبلَ الإجابةِ
       يُعيدُه في الجولةِ التالية، والعدّادُ لا يتغيّرُ لأنّ الكتابةَ كانت في مفتاحٍ آخر. */
    markShown(session.gameId, q);
    session.answered = false;
    session.used5050 = false;
    session.usedHint = false;
    session.hintStep = 0;
    session.qStart = Date.now(); /* بدايةُ عدّادِ مدةِ الإجابةِ (للقياسِ في نسخةِ المالكِ فقط) */
    session.ladderPicked = [];
    session.architectPicked = [];
    session.harakatStep = 1;
    session.chosenSign = null;
    session.sniperSpotted = false;
    /* ٢٦٥: التحضيرُ كان مشروطًا بـkind==='mcq'|'forge'؛ وصفٌّ بلا kind (أو بنوعٍ آخر) وعنده
       options كان يوصل لعرضِ الخياراتِ و_preparedOpts غيرُ موجودةٍ ⟹ «reading 'map'» في 2352. */
    if (!q._preparedOpts && Array.isArray(q.options) && q.options.length) {
      q._preparedOpts = shuffle(q.options.map(function (text, origIdx) {
        return {
          text: stripBakedLetter(text),
          isCorrect: origIdx === q.answer
        };
      }));
    }
    if (q.kind === 'ladder' && !q._shuffledTiles) {
      q._shuffledTiles = shuffle(q.ordered.map(function (text, origIdx) {
        return {
          text: text,
          origIdx: origIdx
        };
      }));
      if (q._shuffledTiles.every(function (t, i) {
        return t.origIdx === i;
      })) q._shuffledTiles.reverse();
    }
    if (q.kind === 'architect' && !q._shuffledArch) {
      q._shuffledArch = shuffle(q.tokens.map(function (text, origIdx) {
        return {
          text: text,
          origIdx: origIdx
        };
      }));
      if (q._shuffledArch.every(function (t, i) {
        return t.origIdx === i;
      })) q._shuffledArch.reverse();
    }
    if (q.kind === 'harakat' && !q._shuffledSigns) {
      q._shuffledSigns = shuffle(q.signChoices.map(function (s) {
        return {
          text: s,
          isCorrect: s === q.sign
        };
      }));
      q._shuffledRoles = shuffle(q.roleChoices.map(function (r) {
        return {
          text: r,
          isCorrect: r === q.role
        };
      }));
    }
    if (q.kind === 'sniper' && (!q._shuffledFixes || !q._shuffledFixes.length) && q.fixes && q.fixes.length) {
      q._shuffledFixes = shuffle(q.fixes.map(function (f) {
        return {
          text: f.text,
          isCorrect: !!f.isCorrect
        };
      }));
    }
    if (q.kind === 'voice_irab' && !q._shuffledBackup) {
      q._shuffledBackup = shuffle(q.backupOptions.map(function (o, idx) {
        return {
          text: o,
          isCorrect: idx === q.backupAnswer
        };
      }));
    }
    var bossBanner = '';
    if (session.gameId === 'sibawayh' && DATA.GAME6_BOSSES) {
      var stageIdx = Math.min(DATA.GAME6_BOSSES.length - 1, Math.floor(session.idx / 2));
      var b = DATA.GAME6_BOSSES[stageIdx];
      bossBanner = "<div class=\"g-boss-strip\"><span>\uD83D\uDC51 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 ".concat(b.stage, "/\u0666: <b>").concat(esc(b.imam), "</b></span><small>").concat(esc(b.title), "</small></div>");
    }
    var heartsHtml = session.hearts !== null ? "<span class=\"g-hearts\">".concat('❤️'.repeat(session.hearts)).concat('🖤'.repeat(session.maxHearts - session.hearts), "</span>") : '';
    setCurrentSci(q.sci || q._sci || session.meta && session.meta.scienceKey);
    var tierLabel = q.tier === 3 ? '👑 مستوى الفحول' : q.tier === 2 ? '⚔️ متقدّم' : '🌱 تمهيدي';
    root.innerHTML = "\n      <div class=\"g-arena-wrap theme-".concat(session.meta.theme, "\">\n        <div class=\"g-arena-top\">\n          <button class=\"g-exit-btn\" id=\"gExitLobby\">\u2715 \u062E\u0631\u0648\u062C</button>\n          <div class=\"g-arena-progress\">\u0627\u0644\u0645\u0633\u0623\u0644\u0629\u064F <b>").concat(arNum(session.idx + 1), "</b> \u0645\u0646 <b>").concat(arNum(session.deck.length), "</b></div>\n          <div class=\"g-arena-stats\">\n            ").concat(heartsHtml, "\n            <span class=\"g-combo-badge ").concat(session.combo >= 2 ? 'hot' : '', "\">\uD83D\uDD25 \xD7").concat(arNum(Math.max(1, session.combo)), "</span>\n            <span class=\"g-score-badge\">\u2728 ").concat(arNum(session.score), "</span>\n          </div>\n        </div>\n        ").concat(bossBanner, "\n        <div class=\"g-timer-row\">\n          <div class=\"g-timer-bar\"><div class=\"g-timer-fill\" id=\"gTimerFill\" style=\"width:100%\"></div></div>\n          <span class=\"g-timer-val\" id=\"gTimerVal\">\u0664\u0665\u062B</span>\n        </div>\n        <div class=\"g-q-badges\">\n          <span class=\"g-q-sci\">").concat(esc(q.science || q.badge || session.meta.science), "</span>\n          <span class=\"g-q-tier\">").concat(tierLabel, "</span>\n        </div>\n        <div id=\"gInteractiveBody\" class=\"g-interactive-body\"></div>\n        <div class=\"g-lifelines\" id=\"gLifelines\">\n          <button class=\"g-life-btn\" id=\"lifeHint\">\uD83D\uDCA1 \u062A\u0644\u0645\u064A\u062D \u0627\u0644\u0642\u0627\u0639\u062F\u0629 <small>\u0661\u0660\uD83E\uDE99</small></button>\n          <button class=\"g-life-btn\" id=\"life5050\">\u2696\uFE0F \u0627\u0633\u062A\u0634\u0627\u0631\u0629 \u0627\u0644\u062E\u0644\u064A\u0644 <small>\u0661\u0665\uD83E\uDE99</small></button>\n          <button class=\"g-life-btn\" id=\"lifeFreeze\">\u23F3 \u062A\u062C\u0645\u064A\u062F \u0627\u0644\u0648\u0642\u062A <small>\u0661\u0660\uD83E\uDE99</small></button>\n        </div>\n        <div id=\"gFeedbackBox\" class=\"g-feedback-box hidden\"></div>\n      </div>\n    ");
    document.getElementById('gExitLobby').addEventListener('click', function () {
      FaseehAudio.play('tap');
      /* ١٢٢: تأكيدٌ عندَ الخروجِ في منتصفِ جولةٍ فيها تقدُّم (سؤالٌ أُجيبَ أو نقاط) */
      var played = (session.idx || 0) > 0 || (session.score || 0) > 0 || (session.answered || 0) > 0;
      if (!played || typeof window.faseehConfirm !== 'function') return renderLobby();
      var doneN = window.arNum ? arNum(Math.max(session.idx || 0, session.answered || 0, (session.score || 0) > 0 ? 1 : 0)) : Math.max(session.idx || 0, session.answered || 0);
      window.faseehConfirm('خرجتَ بعدَ ' + doneN + ' من أسئلةِ هذه الجولة؛ تقدُّمُك فيها لن يُحتسَب. أتخرج؟', renderLobby, { title: 'الخروجُ من الجولة', okText: 'اخرج', cancelText: 'أكمل' });
    });
    setupLifelines(q);
    renderQuestionBody(q);
    startQuestionTimer();
  }
  /* ١٫٢٠: صفوفٌ قِيس أن تلميحَها كاشف — تُخفى بمعرّفِها، ولا يُعرَض لها نصٌّ عامٌّ بديل.
     القيمةُ = نصُّ التلميحِ (أو مصفوفةُ نصوص) وقتَ الوسم؛ فمتى تغيّر النصُّ عاد التلميحُ تلقائيًّا.
     القائمةُ تُملأُ من بياناتٍ بعد المراجعة، وهي فارغةٌ الآن. */
  var HIDDEN_HINTS = {};
  function hintHidden(q, text) {
    var key = q && q.id != null ? String(q.id) : '';
    if (!key || !text) return false;
    var marked = HIDDEN_HINTS[key];
    if (!marked) return false;
    var norm = function norm(s) {
      return String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
    };
    var list = Object.prototype.toString.call(marked) === '[object Array]' ? marked : [marked];
    for (var i = 0; i < list.length; i++) if (norm(list[i]) === norm(text)) return true;
    return false;
  }
  function setupLifelines(q) {
    var btnHint = document.getElementById('lifeHint');
    /* ٢٥٣: صفٌّ تلميحُه فاضي (٧٬١٢٠ صفًّا في البنك الجديد) لا يُعرَض له زرُّ تلميحٍ أصلًا */
    try {
      var _hasH = [q.hint, q.hint1, q.hint2, q.hint_2].some(function (h) { return !!h; });
      btnHint.style.display = _hasH ? '' : 'none';
    } catch (e) {}
    var btn5050 = document.getElementById('life5050');
    var btnFreeze = document.getElementById('lifeFreeze');
    if (q.kind === 'ladder' || q.kind === 'architect') btn5050.style.display = 'none';
    btnHint.addEventListener('click', function () {
      if (session.answered) return;
      var step = session.hintStep || 0;
      if (step >= 2) return;
      /* ٦٫٠٣٫٤ (١٨ ديسمبر): لا تلميحَ ثانيَ إن لم يكن للصفِّ hint2 — فلا زرَّ ولا خصمَ ولا كلامٌ عامّ */
      var _V0 = window.FaseehBankValidator || null;
      var _ans0 = q.ct || q.correct_text || ((Array.isArray(q.options) && typeof q.answer === 'number' && q.answer >= 0 && q.answer < q.options.length) ? q.options[q.answer] : '');
      var _flagged0 = [q.hint1, q.hint, q.hint2, q.hint_2].some(function (h) {
        return h && hintHidden(q, h);
      });
      var _free0 = function _free0(h) {
        return !!h && !_flagged0 && !hintHidden(q, h) && (!_V0 || _V0.revealFree(h, _ans0));
      };
      /* صفٌّ موسومٌ كاشفًا: لا تلميحَ ولا خصمَ ولا نصَّ عامًّا بديلًا */
      var _fs0 = _V0 ? _V0.firstSentence(q.explain || q.explanation || '') : q.explain || q.explanation || '';
      var _anyFree = [q.hint2, q.hint_2, q.hint1, q.hint].filter(_free0).length || (_fs0 && _free0(_fs0));
      if (!_anyFree) {
        btnHint.disabled = true;
        btnHint.innerHTML = '💡 لا تلميحَ لهذا السؤال';
        window.toast && window.toast('لا تلميحَ لهذا السؤال — ولا خصمَ');
        return;
      }
      var has2 = !![q.hint2, q.hint_2].filter(_free0)[0];
      if (step === 1 && !has2) {
        btnHint.disabled = true;
        btnHint.innerHTML = '💡 انتهت التلميحات';
        window.toast && window.toast('انتهت التلميحاتُ لهذا السؤال — ولا خصمَ');
        return;
      }
      if (gState.dirhams < 10) {
        window.toast && window.toast('تحتاج ١٠ نقاط 🪙');
        return;
      }
      gState.dirhams -= 10;
      saveGameState();
      session.usedHint = true;
      session.hintStep = step + 1;
      if (session.hintStep >= 2 || !has2) {
        btnHint.disabled = true;
        btnHint.innerHTML = has2 ? '💡 تلميحٌ أعمق <small>١٠🪙</small>' : '💡 لا تلميحَ ثانٍ لهذا السؤال';
      } else btnHint.innerHTML = '💡 تلميحٌ أعمق <small>١٠🪙</small>';
      FaseehAudio.play('tap');
      /* إضاءةٌ تُلمِّحُ لا تُحلِّ (طلبُ المالكِ): إشارةُ اتجاهٍ علميَّةٌ من نوعِ السؤالِ — لا كشفُ الصوابِ ولا موضعِه */
      var HINT_BY_CAT = {
        'الصرف': 'فكِّرْ في وزنِ الصيغةِ وحروفِ الجذرِ الأصليةِ — أيُّ الخياراتِ وحدها تقعُ من الجذرِ نفسِهِ؟',
        'النحو': 'تابِعْ العاملَ في الجملةِ واسألْ: ماذا يُلزمُهُ هذا العاملُ من إعرابٍ؟',
        'البلاغة': 'ابحثْ عن الصورةِ الأرشقِ معنًى لا الأوضحَ حرفيًّا — وأشرِفْ على أسلوبِ الحكمِ',
        'الإملاء': 'ركِّزْ على همزاتِ أوائلِ الكلماتِ والقاعدةِ الحاكمةِ لكلِّ موضعٍ',
        'القراءة': 'اقرأْ الجملةَ كاملةً بإيقاعها — الخطأُ يُكشفُ بالإيقاعِ قبلَ الوعيِ',
        /* مفاتيحُ البنكِ الجديدِ لاتينيّةٌ (q.sci) — بلا هذه السطورِ لا يُطابِقُ التلميحُ إلّا الأقسامَ القديمة */
        'sarf': 'فكِّرْ في وزنِ الصيغةِ وحروفِ الجذرِ الأصليةِ — أيُّ الخياراتِ وحدها تقعُ من الجذرِ نفسِهِ؟',
        'nahw': 'تابِعْ العاملَ في الجملةِ واسألْ: ماذا يُلزمُهُ هذا العاملُ من إعرابٍ؟',
        'balagha': 'ابحثْ عن الصورةِ الأرشقِ معنًى لا الأوضحَ حرفيًّا — وأشرِفْ على أسلوبِ الحكمِ',
        'imla': 'ركِّزْ على همزاتِ أوائلِ الكلماتِ والقاعدةِ الحاكمةِ لكلِّ موضعٍ',
        'qirab': 'اقرأْ الجملةَ كاملةً بإيقاعها — الخطأُ يُكشفُ بالإيقاعِ قبلَ الوعيِ',
        'irab': 'أعرِبْ آخِرَ الكلمةِ أوّلًا، ثم ابحثْ عن العاملِ الذي أوجبَ ذلك الإعرابَ.',
        'usul': 'رُدَّ الفرعَ إلى أصلهِ: أهو مسموعٌ عن العربِ أم قياسٌ على قاعدةٍ؟'
      };
      var catKey = (q.category || q.sci || q.scienceKey || '').toString();
      /* سلسلةُ الأولويةِ (عقدُ الصفِّ §٢): تلميحا الصفِّ أولًا، ثم أولُ جملةِ الشرحِ إن
         لم تُسلّمِ الجوابَ، ثم إضاءةُ الفئةِ — ولا يسمّي أيُّها الجوابَ أبدًا */
      var _V = window.FaseehBankValidator || null;
      var _ans = q.ct || q.correct_text || ((Array.isArray(q.options) && typeof q.answer === 'number' && q.answer >= 0 && q.answer < q.options.length) ? q.options[q.answer] : '');
      /* صفٌّ موسومٌ كاشفًا: لا تلميحَ من الصفِّ ولا من الشرحِ ولا نصَّ عامًّا بديلًا */
      var _flagged = [q.hint1, q.hint, q.hint2, q.hint_2].some(function (h) {
        return h && hintHidden(q, h);
      });
      var _free = function _free(h) {
        return !!h && !_flagged && !hintHidden(q, h) && (!_V || _V.revealFree(h, _ans));
      };
      /* تلميحانِ على التوالي (تدقيقُ ٦٫٠٠): صفوفُ البنكِ تحملُ hint وhint2 — وكان الزرُّ
         يُعطَّلُ بعدَ الأولِ فيمنعُ الثاني أبدًا، وكان يقرأُ hint1 غيرَ الموجودِ */
      /* ١٫٢٠: انقلابُ السلّم — قِيس أن hint يُسلِّم الجوابَ ٨٤٫٧٪ وhint2 ٦٤٫٦٪،
         فالأنفعُ تقديمُ الأقلِّ كشفًا أوّلًا. صار hint2 أوّلًا ثم hint. */
      var _h1 = [q.hint2, q.hint_2].filter(_free)[0] || '';
      var _h2 = [q.hint1, q.hint].filter(_free)[0] || '';
      var _fs = _V ? _V.firstSentence(q.explain || q.explanation || '') : q.explain || q.explanation || '';
      /* صفٌّ موسومٌ كاشفًا: لا نصَّ عامًّا بديلًا أصلًا — يُخفى التلميحُ ويُعطَّلُ الزرُّ */
      var _fb1 = (_free(_fs) ? _fs : '') || (_flagged ? '' : HINT_BY_CAT[catKey]) || (_flagged ? '' : 'راجِعْ قاعدةَ الدرسِ المرتبطةِ بهذا النوعِ — وامنحْ كلَّ خيارٍ فرصةَ تفكيرٍ');
      /* لا بديلَ ثابتًا للتلميحِ الثاني: إمّا نصُّ الصفِّ وإمّا لا تلميح (٦٫٠٣٫٤) */
      var hintTxt = session.hintStep === 1 ? _h1 || _h2 || _fb1 : _h2 || _h1;
      /* لا فقاعةَ فارغة: إن لم يكن ثمّة نصٌّ فلا إضاءةَ تُعرَض */
      if (!hintTxt) return;
      var _hintLabel = session.hintStep === 1 ? 'إضاءةٌ دونَ حلٍّ' : 'إضاءةٌ أعمق';
      var box = document.getElementById('gFeedbackBox');
      box.classList.remove('hidden');
      box.innerHTML = "<div class=\"g-hint-peek\">\uD83D\uDCA1 <b>".concat(_hintLabel, ":</b> ").concat(esc(hintTxt), "</div>");
    });
    btn5050.addEventListener('click', function () {
      if (session.answered || session.used5050) return;
      if (gState.dirhams < 15) {
        window.toast && window.toast('تحتاج ١٥ نقطةً لاستشارة الخليل 🪙');
        return;
      }
      var wrongBtns = _toConsumableArray(document.querySelectorAll('.g-opt-btn[data-ok="0"]:not(.eliminated)'));
      if (wrongBtns.length < 2) {
        window.toast && window.toast('لا تتوافر خيارات كافية للحذف هنا');
        return;
      }
      gState.dirhams -= 15;
      saveGameState();
      session.used5050 = true;
      btn5050.disabled = true;
      FaseehAudio.play('tap');
      shuffle(wrongBtns).slice(0, 2).forEach(function (b) {
        b.classList.add('eliminated');
        b.disabled = true;
      });
    });
    btnFreeze.addEventListener('click', function () {
      if (session.answered || session.timerFrozen) return;
      if (gState.dirhams < 10) {
        window.toast && window.toast('تحتاج ١٠ نقاط لتجميد الوقت 🪙');
        return;
      }
      gState.dirhams -= 10;
      saveGameState();
      session.timerFrozen = true;
      btnFreeze.disabled = true;
      FaseehAudio.play('tap');
      var tEl = document.getElementById('gTimerVal');
      if (tEl) tEl.textContent = '❄️ متوقّف';
    });
  }
  function renderQuestionBody(q) {
    /* ٢٢٦: تُفرَّغُ المنطقةُ الحيّةُ قبلَ كلِّ سؤالٍ لينطقَ قارئُ الشاشةِ النتيجةَ الجديدة */
    _announce('');
    var body = document.getElementById('gInteractiveBody');
    if (!body) return;

    // 1. سُلَّم المراتب
    if (q.kind === 'ladder') {
      var _drawLadder = function drawLadder() {
        body.innerHTML = "\n          <div class=\"g-manuscript-box\">\n            <div class=\"g-ladder-title\">\uD83C\uDFDB\uFE0F ".concat(esc(q.title), "</div>\n            <h2 class=\"g-prompt-text\">").concat(esc(q.prompt), "</h2>\n          </div>\n          <div class=\"g-ladder-slots\">\n            ").concat([0, 1, 2, 3].map(function (slotIdx) {
          var picked = session.ladderPicked[slotIdx];
          var label = slotIdx === 0 ? '١ (الأدنى)' : slotIdx === 3 ? '٤ (الأعلى)' : String(slotIdx + 1);
          return "<div class=\"g-slot ".concat(picked ? 'filled' : '', "\" data-slot=\"").concat(slotIdx, "\">\n                <span class=\"g-slot-num\">").concat(label, "</span>\n                <span class=\"g-slot-word\">").concat(picked ? esc(picked.text) : 'اضغط بطاقةً بالأسفل...', "</span>\n                ").concat(picked && !session.answered ? '<span>↩</span>' : '', "\n              </div>");
        }).join(''), "\n          </div>\n          <div class=\"g-ladder-pool\">\n            ").concat(q._shuffledTiles.map(function (t, ti) {
          var used = session.ladderPicked.some(function (p) {
            return p.origIdx === t.origIdx;
          });
          return "<button class=\"g-tile-btn ".concat(used ? 'used' : '', "\" data-ti=\"").concat(ti, "\" ").concat(used || session.answered ? 'disabled' : '', ">").concat(esc(t.text), "</button>");
        }).join(''), "\n          </div>\n          <button class=\"g-confirm-btn ").concat(session.ladderPicked.length === 4 ? 'ready' : '', "\" id=\"ladderCheckBtn\" ").concat(session.ladderPicked.length < 4 || session.answered ? 'disabled' : '', ">\u2696\uFE0F \u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0633\u064F\u0644\u064E\u0651\u0645 \u0627\u0644\u0645\u0631\u0627\u062A\u0628</button>\n        ");
        body.querySelectorAll('.g-tile-btn').forEach(function (btn) {
          return btn.addEventListener('click', function () {
            if (session.answered || session.ladderPicked.length >= 4) return;
            FaseehAudio.play('tap');
            session.ladderPicked.push(q._shuffledTiles[+btn.dataset.ti]);
            _drawLadder();
          });
        });
        body.querySelectorAll('.g-slot.filled').forEach(function (sl) {
          return sl.addEventListener('click', function () {
            if (session.answered) return;
            FaseehAudio.play('tap');
            session.ladderPicked.splice(+sl.dataset.slot, 1);
            _drawLadder();
          });
        });
        var chk = document.getElementById('ladderCheckBtn');
        if (chk) chk.addEventListener('click', function () {
          var allOk = session.ladderPicked.every(function (item, i) {
            return item.origIdx === i;
          });
          body.querySelectorAll('.g-slot').forEach(function (sl, i) {
            return sl.classList.add(session.ladderPicked[i].origIdx === i ? 'slot-ok' : 'slot-bad');
          });
          resolveTurn(allOk, allOk ? 'ترتيبٌ بيانيٌّ مُحكَم على سَنَن البلغاء!' : "\u0627\u0644\u062A\u0631\u062A\u064A\u0628\u064F \u0627\u0644\u0641\u0635\u064A\u062D: ".concat(q.ordered.join(' ⟵ ')));
        });
      };
      _drawLadder();
      return;
    }

    // 2. معمار الجمل ونظم البلغاء (بناء الجملة من بلاطات مبعثرة)
    if (q.kind === 'architect') {
      var nToks = q.tokens.length;
      var _drawArch = function drawArch() {
        body.innerHTML = "\n          <div class=\"g-manuscript-box\">\n            <h2 class=\"g-prompt-text\">\uD83E\uDDE9 ".concat(esc(q.prompt), "</h2>\n          </div>\n          <div class=\"g-mihrab-verse\" style=\"min-height:68px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;\">\n            ").concat(session.architectPicked.length ? session.architectPicked.map(function (p, idx) {
          return "<button class=\"g-radar-word\" data-rem=\"".concat(idx, "\" style=\"background:var(--gold-bg);border-color:var(--gold);\">").concat(esc(p.text), " \u21A9</button>");
        }).join('') : '<span style="font-size:13px;color:var(--muted);">اضغط الكلمات بالأسفل لترتيب النَّظم البليغ...</span>', "\n          </div>\n          <div class=\"g-token-radar\" style=\"margin-bottom:10px;\">\n            ").concat(q._shuffledArch.map(function (t, ti) {
          var used = session.architectPicked.some(function (p) {
            return p.origIdx === t.origIdx;
          });
          return "<button class=\"g-tile-btn ".concat(used ? 'used' : '', "\" style=\"padding:7px 14px;\" data-ti=\"").concat(ti, "\" ").concat(used || session.answered ? 'disabled' : '', ">").concat(esc(t.text), "</button>");
        }).join(''), "\n          </div>\n          <button class=\"g-confirm-btn ").concat(session.architectPicked.length === nToks ? 'ready' : '', "\" id=\"archCheckBtn\" ").concat(session.architectPicked.length < nToks || session.answered ? 'disabled' : '', ">\uD83C\uDFDB\uFE0F \u0627\u0639\u062A\u0645\u0627\u062F \u0628\u0646\u0627\u0621 \u0627\u0644\u062C\u0645\u0644\u0629</button>\n        ");
        body.querySelectorAll('[data-ti]').forEach(function (btn) {
          return btn.addEventListener('click', function () {
            if (session.answered) return;
            FaseehAudio.play('tap');
            session.architectPicked.push(q._shuffledArch[+btn.dataset.ti]);
            _drawArch();
          });
        });
        body.querySelectorAll('[data-rem]').forEach(function (btn) {
          return btn.addEventListener('click', function () {
            if (session.answered) return;
            FaseehAudio.play('tap');
            session.architectPicked.splice(+btn.dataset.rem, 1);
            _drawArch();
          });
        });
        var chk = document.getElementById('archCheckBtn');
        if (chk) chk.addEventListener('click', function () {
          var ok = session.architectPicked.map(function (p) {
            return p.text;
          }).join(' ') === q.tokens.join(' ');
          resolveTurn(ok, ok ? 'نَظْمٌ فصيحٌ بليغٌ على جادّة عبد القاهر الجرجاني!' : "\u0627\u0644\u0646\u064E\u0651\u0638\u0645\u064F \u0627\u0644\u0641\u0635\u064A\u062D: \xAB".concat(q.tokens.join(' '), "\xBB"));
        });
      };
      _drawArch();
      return;
    }

    // 3. محراب الإعراب
    if (q.kind === 'harakat') {
      var _drawHarakat = function drawHarakat() {
        var shownWord = session.answered ? q.targetVocalized : session.chosenSign ? q.targetVocalized : q.targetBase + '؟';
        body.innerHTML = "\n          <div class=\"g-mihrab-verse\">\n            <button class=\"g-speak-mini\" id=\"gSpeakVerse\">\uD83D\uDD0A</button>\n            <div class=\"g-verse-calligraphy\">".concat(esc(q.before), "<span class=\"g-target-token ").concat(session.chosenSign ? 'stamped' : '', "\">").concat(esc(shownWord), "</span>").concat(esc(q.after), "</div>\n          </div>\n          <div class=\"g-step-indicator\">\n            <span class=\"g-step-dot ").concat(session.harakatStep === 1 ? 'active' : 'done', "\">\u0661. \u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0636\u0628\u0637</span>\n            <span class=\"g-step-dot ").concat(session.harakatStep === 2 ? 'active' : '', "\">\u0662. \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0625\u0639\u0631\u0627\u0628\u064A</span>\n          </div>\n          ").concat(session.harakatStep === 1 ? "\n            <div class=\"g-seal-grid\">".concat(q._shuffledSigns.map(function (s, idx) {
          return "<button class=\"g-opt-btn g-seal-btn\" data-idx=\"".concat(idx, "\" data-ok=\"").concat(s.isCorrect ? '1' : '0', "\">").concat(esc(s.text), "</button>");
        }).join(''), "</div>\n          ") : "\n            <div class=\"g-opts-stack\">".concat(q._shuffledRoles.map(function (r, idx) {
          return "<button class=\"g-opt-btn\" data-idx=\"".concat(idx, "\" data-ok=\"").concat(r.isCorrect ? '1' : '0', "\">").concat(esc(r.text), "</button>");
        }).join(''), "</div>\n          "), "\n        ");
        document.getElementById('gSpeakVerse').addEventListener('click', function () {
          return window.speak && window.speak(q.before + q.targetVocalized + q.after);
        });
        body.querySelectorAll('.g-opt-btn').forEach(function (btn) {
          return btn.addEventListener('click', function () {
            if (session.answered) return;
            var ok = btn.dataset.ok === '1';
            if (session.harakatStep === 1) {
              if (ok) {
                FaseehAudio.play('tap');
                session.chosenSign = q.sign;
                session.harakatStep = 2;
                _drawHarakat();
              } else {
                btn.classList.add('wrong');
                resolveTurn(false, "\u0627\u0644\u0639\u0644\u0627\u0645\u0629\u064F \u0627\u0644\u0635\u062D\u064A\u062D\u0629: \xAB".concat(q.sign, "\xBB (").concat(q.targetVocalized, ") \u2014 ").concat(q.role, "."));
              }
            } else {
              btn.classList.add(ok ? 'correct' : 'wrong');
              resolveTurn(ok, ok ? "\u0625\u0639\u0631\u0627\u0628\u064C \u0648\u0636\u0628\u0637\u064C \u0645\u062A\u0643\u0627\u0645\u0644: \xAB".concat(q.targetVocalized, "\xBB \u2014 ").concat(q.role, "!") : "\u0627\u0644\u0645\u0648\u0642\u0639\u064F \u0627\u0644\u0625\u0639\u0631\u0627\u0628\u064A\u0651 \u0627\u0644\u0635\u062D\u064A\u062D: ".concat(q.role, "."));
            }
          });
        });
      };
      _drawHarakat();
      return;
    }

    // 4. قناص اللحن
    if (q.kind === 'sniper') {
      var _drawSniper = function drawSniper() {
        body.innerHTML = "\n          <div class=\"g-sniper-box\">\n            <div class=\"g-sniper-hint\">".concat(session.sniperSpotted ? "\uD83C\uDFAF \u0623\u0635\u0628\u062A\u064E \u0645\u0648\u0636\u0639 \u0627\u0644\u0644\u062D\u0646 \u0641\u064A <b>\xAB".concat(esc(q.words[q.badIndex]), "\xBB</b>! \u0627\u062E\u062A\u0631 \u0627\u0644\u0635\u0648\u0627\u0628:") : '🔍 اضغطْ على الكلمة التي يختبئ فيها اللحن:', "</div>\n            <div class=\"g-token-radar\">\n              ").concat(q.words.map(function (w, wi) {
          return "<button class=\"g-radar-word ".concat(session.sniperSpotted && wi === q.badIndex ? 'locked-bad' : '', "\" data-wi=\"").concat(wi, "\" ").concat(session.sniperSpotted || session.answered ? 'disabled' : '', ">").concat(esc(w), "</button>");
        }).join(' '), "\n            </div>\n          </div>\n          ").concat(session.sniperSpotted ? "<div class=\"g-opts-stack\">".concat(q._shuffledFixes.map(function (fx, idx) {
          return "<button class=\"g-opt-btn\" data-idx=\"".concat(idx, "\" data-ok=\"").concat(fx.isCorrect ? '1' : '0', "\">\u2728 ").concat(esc(fx.text), "</button>");
        }).join(''), "</div>") : '', "\n        ");
        body.querySelectorAll('.g-radar-word').forEach(function (wBtn) {
          return wBtn.addEventListener('click', function () {
            if (session.answered || session.sniperSpotted) return;
            if (+wBtn.dataset.wi === q.badIndex) {
              FaseehAudio.play('sniper');
              /* بلا نصِّ تصويبٍ موثوقٍ: لا خطوةَ ثانيةَ — الإصابةُ نفسُها هي الحلُّ */
              if (!q._shuffledFixes || !q._shuffledFixes.length) {
                resolveTurn(true, 'إصابةُ موضعِ اللحنِ بدقّةٍ! 🎯');
                return;
              }
              session.sniperSpotted = true;
              _drawSniper();
            } else {
              FaseehAudio.play('wrong');
              wBtn.classList.add('safe-flash');
              /* ١٫٣: الكلمةُ تُعطَّلُ بعد أولِ نقرةٍ فلا يُخصَمُ الوقتُ مرّاتٍ لنقرةٍ مكرّرة */
              if (wBtn.dataset.penalized === '1') return;
              wBtn.dataset.penalized = '1';
              wBtn.disabled = true;
              session.timeLeft = Math.max(2, session.timeLeft - 4);
              window.toast && window.toast("\xAB".concat(q.words[+wBtn.dataset.wi], "\xBB \u0641\u0635\u064A\u062D\u0629\u064C \u0633\u0644\u064A\u0645\u0629! (-\u0664 \u062B\u0648\u0627\u0646\u064D)"));
            }
          });
        });
        body.querySelectorAll('.g-opt-btn').forEach(function (btn) {
          return btn.addEventListener('click', function () {
            if (session.answered) return;
            var ok = btn.dataset.ok === '1';
            btn.classList.add(ok ? 'correct' : 'wrong');
            var _fixTxt = ((q._shuffledFixes || []).find(function (f) {
              return f.isCorrect;
            }) || {}).text || '';
            resolveTurn(ok, ok ? 'إصابةُ قنّاصٍ نحويّ ماهر! 🎯' : "\u0627\u0644\u062A\u0635\u0648\u064A\u0628\u064F \u0627\u0644\u0641\u0635\u064A\u062D: \xAB".concat(_fixTxt, "\xBB."));
          });
        });
      };
      _drawSniper();
      return;
    }

    // 5. مطرقة الصرف ومصنع الاشتقاق
    if (q.kind === 'forge') {
      body.innerHTML = "\n        <div class=\"g-forge-anvil\">\n          <div class=\"g-scale-svg\">\u2696\uFE0F</div>\n          <div class=\"g-forge-word\">".concat(esc(q.word), "</div>\n          <h2 class=\"g-prompt-text\">").concat(esc(q.question), "</h2>\n        </div>\n        <div class=\"g-opts-stack\">\n          ").concat((q._preparedOpts || []).map(function (opt, idx) {
        return "<button class=\"g-opt-btn\" data-idx=\"".concat(idx, "\" data-ok=\"").concat(opt.isCorrect ? '1' : '0', "\">").concat(optLetter(idx)).concat(esc(opt.text), "</button>");
      }).join(''), "\n        </div>\n      ");
      bindStandardMcqButtons(body, 'anvil');
      return;
    }

    // 6. النطق الإعرابي الحيّ في مقام سيبويه
    if (q.kind === 'voice_irab') {
      body.innerHTML = "\n        <div class=\"g-mihrab-verse\">\n          <button class=\"g-speak-mini\" id=\"gSpeakBoss\">\uD83D\uDD0A</button>\n          <div class=\"g-verse-calligraphy\">".concat(esc(q.verse), "</div>\n          <p class=\"g-voice-note\">\uD83C\uDF99\uFE0F ").concat(esc(q.focusNote), "</p>\n          <button class=\"g-voice-mic-btn\" id=\"gBossMicBtn\">\uD83C\uDFA4 \u0627\u0646\u0637\u0642\u0650 \u0627\u0644\u0628\u064A\u062A\u064E \u0628\u0635\u0648\u062A\u0643 (\u0645\u0643\u0627\u0641\u0623\u0629 \u0645\u0636\u0627\u0639\u0641\u0629!)</button>\n          <div id=\"gVoiceStatus\" class=\"g-voice-status\"></div>\n        </div>\n        <p class=\"g-sub-prompt\">\u0623\u0648 \u0623\u062C\u0628\u0652 \u0639\u0646 \u0633\u0624\u0627\u0644\u0650 \u0627\u0644\u062A\u062D\u0642\u064A\u0642 \u0627\u0644\u0625\u0639\u0631\u0627\u0628\u064A:</p>\n        <p class=\"g-prompt-text\" style=\"margin:4px 0 10px;font-weight:800;\">").concat(esc(q.backupQ), "</h2>\n        <div class=\"g-opts-stack\">\n          ").concat(q._shuffledBackup.map(function (opt, idx) {
        return "<button class=\"g-opt-btn\" data-idx=\"".concat(idx, "\" data-ok=\"").concat(opt.isCorrect ? '1' : '0', "\">").concat(esc(opt.text), "</button>");
      }).join(''), "\n        </div>\n      ");
      document.getElementById('gSpeakBoss').addEventListener('click', function () {
        return window.speak && window.speak(q.verse);
      });
      var micBtn = document.getElementById('gBossMicBtn');
      micBtn.addEventListener('click', function () {
        if (session.answered || !window.startAppSpeechRecognition) return;
        session.timerFrozen = true;
        micBtn.classList.add('listening');
        micBtn.textContent = '🔴 أستمع إلى إنشادك الفصيح...';
        window.startAppSpeechRecognition({
          onResult: function onResult(spoken, alts) {
            micBtn.classList.remove('listening');
            var targetObjs = q.verse.split(/\s+/).filter(Boolean).map(function (raw) {
              return {
                raw: raw,
                norm: window.FaseehAI.normAr(raw)
              };
            });
            var aligned = window.FaseehAI.PhoneticsEngine.alignReading(targetObjs, spoken, alts);
            var ratio = (aligned.correct + aligned.makhrajWarn * 0.65) / Math.max(1, targetObjs.length);
            var stEl = document.getElementById('gVoiceStatus');
            if (stEl) stEl.textContent = "\u0633\u0645\u0639\u062A\u064F: \xAB".concat(spoken, "\xBB (").concat(arNum(Math.round(ratio * 100)), "\u066A)");
            if (ratio >= 0.58) {
              session.score += 30;
              resolveTurn(true, "\uD83C\uDF1F \u0646\u0637\u0642\u064C \u0641\u0635\u064A\u062D\u064C \u0628\u0644\u064A\u063A (".concat(Math.round(ratio * 100), "%)!"));
            } else {
              micBtn.textContent = '🎤 أعِدِ المحاولة أو أجب بالأسفل';
              session.timerFrozen = false;
            }
          },
          onError: function onError() {
            micBtn.classList.remove('listening');
            micBtn.textContent = '🎤 أجب عن المسألة بالأسفل';
            session.timerFrozen = false;
          }
        });
      });
      bindStandardMcqButtons(body);
      return;
    }

    // 7. الاختيار العلمي المحقّق (أصول • فروق • بلاغة • عروض • إملاء)
    body.innerHTML = "\n      ".concat(session.meta && session.meta.lead ? "<p class=\"g-sub-prompt\" style=\"margin:0 0 7px;font-weight:800;\">".concat(esc(session.meta.lead), "</p>") : '', "\n      <div class=\"g-manuscript-box\"><h2 class=\"g-prompt-text\">").concat(esc(q.prompt), "</h2></div>\n      <div class=\"g-opts-stack\">\n        ").concat((q._preparedOpts || []).map(function (opt, idx) {
      return "<button class=\"g-opt-btn\" data-idx=\"".concat(idx, "\" data-ok=\"").concat(opt.isCorrect ? '1' : '0', "\">").concat(optLetter(idx)).concat(esc(opt.text), "</button>");
    }).join(''), "\n      </div>\n    ");
    bindStandardMcqButtons(body);
  }
  function bindStandardMcqButtons(container, customSfx) {
    container.querySelectorAll('.g-opt-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (session.answered) return;
        var ok = btn.dataset.ok === '1';
        btn.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) {
          var rightBtn = container.querySelector('.g-opt-btn[data-ok="1"]');
          if (rightBtn) rightBtn.classList.add('correct');
        } else if (customSfx) {
          FaseehAudio.play(customSfx);
        }
        resolveTurn(ok, ok ? 'إصابةٌ محقَّقةٌ على جادّة الصواب!' : 'تأمّلْ وجهَ الصوابِ في بطاقة التحقيق العلمي:');
      });
    });
  }
  /* ٦٫٤ — أدواتُ حمايةٍ لمسارِ حسمِ الإجابة */
  function _safeRankTitle() {
    try {
      return _getRankInfo(gState.correct).current.title;
    } catch (e) {
      return '';
    }
  }
  function _noteErr(e, where) {
    try {
      if (window.faseehLogError) window.faseehLogError(e, 'games:' + where);
    } catch (_) {}
    try {
      if (window.console && console.warn) console.warn('[faseeh] ' + where, e);
    } catch (_) {}
  }
  /* ٢٢٦: إعلانُ النتيجةِ لقارئِ الشاشةِ — الإشارةُ كانت اللونَ وحدَه */
  function _liveBox() {
    var box = document.getElementById('gLive');
    if (box) return box;
    try {
      var host = document.getElementById('gameBody') || document.querySelector('.g-body') || document.querySelector('#screen-games') || document.body;
      box = document.createElement('div');
      box.id = 'gLive';
      box.setAttribute('aria-live', 'polite');
      box.setAttribute('aria-atomic', 'true');
      box.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;';
      host.appendChild(box);
    } catch (e) { return null; }
    return box;
  }
  function _announce(msg) {
    try {
      var box = _liveBox();
      if (!box) return;
      box.textContent = '';
      if (msg) setTimeout(function () { try { box.textContent = msg; } catch (e) {} }, 60);
    } catch (e) {}
  }
  function _plain(html) {
    try { var d = document.createElement('div'); d.innerHTML = String(html || ''); return (d.textContent || '').replace(/\s+/g, ' ').trim(); } catch (e) { return ''; }
  }
  function resolveTurn(ok, headline) {
    if (!session || session.answered) return;
    session.answered = true;
    /* ٢٢٦: النطقُ الصريحُ بالصحِّ والغلطِ قبلَ أيِّ أثرٍ جانبيّ */
    var _right = '';
    try {
      var _q0 = (session && session.deck && session.deck[session.idx]) || null;
      if (_q0) _right = _plain(_q0.ct || _q0.correct_text || '');
    } catch (e) {}
    /* ٢٢٧: «الصوابُ» هو نصُّ الخيارِ الصحيحِ نفسِه، لا شرحُه */
    _announce(ok ? 'إجابةٌ صحيحة.' : ('إجابةٌ خاطئة.' + (_right ? ' الصوابُ: ' + _right + '.' : (headline ? ' ' + _plain(headline) : ''))));
    /* ٢٢٦: الخياراتُ المعطَّلةُ تُوسَمُ aria-disabled — كانَ التعطيلُ بلا إعلانٍ للقارئ */
    var _markDisabled = function () {
      try {
        document.querySelectorAll('.g-opt-btn, .g-radar-word').forEach(function (b) {
          if (b.disabled) b.setAttribute('aria-disabled', 'true');
        });
      } catch (e) {}
    };
    _markDisabled();
    setTimeout(_markDisabled, 120);
    setTimeout(_markDisabled, 400);
    clearSessionTimer();
    var q = session.deck[session.idx];
    /* ٦٫٤ — الإجابةُ تُحسَمُ أوّلًا: كلُّ أثرٍ جانبيٍّ (قياسٌ، تتبّعٌ، صوتٌ، حفظٌ) في حمايته وحدَه،
       فلا يُسقِطُ خطؤُه حسمَ السؤالِ ولا زرَّ «التالي». (عيبُ ٦٫٤: كانَ المؤقّتُ يقفُ بلا صح/غلط
       ولا زرِّ تالٍ حينَ يرمي أحدُ هذه النداءات.) */
    var oldRank = _safeRankTitle();
    var newRank = oldRank;
    var leveledUp = false;
    var mult = 1;
    try {
      recordMastery(q._sci || session.meta.scienceKey, ok);
    } catch (e) {
      _noteErr(e, 'mastery');
    }
    try {
      recordAnswer603(q, ok);
      /* ١١٨: تغذيةُ طابورِ المراجعةِ من كلِّ لعبة */
      try { if (window.FaseehAccounts && FaseehAccounts.recordResult) FaseehAccounts.recordResult(session && session.gameId || 'game', q && q.id, !!ok); } catch (e) {}
    } catch (e) {
      _noteErr(e, 'record');
    }
    try {
      if (window.FaseehSeen) window.FaseehSeen.mark(q);
    } catch (e) {
      _noteErr(e, 'seen');
    }
    try {
      if (window.FaseehReview && window.FaseehReview.updateBadge) window.FaseehReview.updateBadge();
    } catch (e) {
      _noteErr(e, 'review');
    }
    try {
      if (ok) {
        session.correctCount++;
        session.combo++;
        gState.streak++;
        if (gState.streak > gState.bestStreak) gState.bestStreak = gState.streak;
        mult = Math.min(3, 1 + Math.floor((session.combo - 1) / 2));
        var gainedXp = (20 + (q.tier || 1) * 10) * mult;
        session.score += gainedXp;
        gState.xp += gainedXp;
        gState.correct = (gState.correct || 0) + 1;
        gState.dirhams += 6 + mult * 3;
      } else {
        session.combo = 0;
        gState.streak = 0;
        if (session.hearts !== null) session.hearts--;
      }
    } catch (e) {
      _noteErr(e, 'score');
    }
    try {
      if (ok) {
        if (session.combo >= 3) FaseehAudio.play('combo');else FaseehAudio.play('correct');
      } else {
        FaseehAudio.play('wrong');
      }
    } catch (e) {
      _noteErr(e, 'audio');
    }
    try {
      newRank = _safeRankTitle();
      leveledUp = !!newRank && newRank !== oldRank;
      if (leveledUp) setTimeout(function () {
        try {
          FaseehAudio.play('levelup');
        } catch (e) {}
      }, 380);
    } catch (e) {
      _noteErr(e, 'rank');
    }
    try {
      saveGameState();
    } catch (e) {
      _noteErr(e, 'save');
    }
    try {
      document.querySelectorAll('#gInteractiveBody button:not(.g-speak-mini), #gLifelines button').forEach(function (b) {
        b.disabled = true;
      });
    } catch (e) {
      _noteErr(e, 'disable');
    }
    var fb = document.getElementById('gFeedbackBox');
    if (fb) {
      fb.classList.remove('hidden');
      try {
      fb.innerHTML = "\n        <div class=\"g-scholarly-card ".concat(ok ? 'ok' : 'bad', "\">\n          <div class=\"g-sc-head\">").concat(ok ? '✅ ' : '📖 ').concat(esc(headline), "</div>\n          ").concat(leveledUp ? "<div class=\"g-rankup-alert\">\u0627\u0631\u062A\u0642\u064A\u062A\u064E \u0625\u0644\u0649: <b>".concat(esc(newRank), "</b></div>") : '', "\n          <div class=\"g-sc-explain\"><b>\uD83D\uDCDC \u0628\u0637\u0627\u0642\u0629\u064F \u0627\u0644\u062A\u062D\u0642\u064A\u0642\u0650 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0644:</b><br>").concat(esc(q.explain != null ? q.explain : q.explanation), "</div>\n          ").concat(q.source ? "<div class=\"g-src\" style=\"margin-top:6px;font-size:13px;color:var(--ink-2,#5a4634);\"><b>\uD83D\uDCD5 \u0627\u0644\u0645\u0635\u062F\u0631\u064F:</b> ".concat(esc(q.source), "</div>") : '', "\n          ").concat(function () {
        /* 6.03: لا خانةَ شاهدٍ إن لم يكن للصفِّ شاهدٌ فعلًا — لا عنوانٌ بلا محتوى ولا مربّعٌ فارغ */
        var s = q.shahid,
          t = '';
        try {
          if (window.FaseehBankValidator && FaseehBankValidator.shahidText) t = FaseehBankValidator.shahidText(s) || '';
        } catch (e) {}
        if (!t && s) {
          if (typeof s === 'string') t = s.trim();else t = ['text', 'author', 'context'].map(function (k) {
            return s[k] ? String(s[k]).trim() : '';
          }).filter(Boolean).join(' — ');
        }
        if (!t) return '';
        var ctx = s && _typeof(s) === 'object' && s.context ? String(s.context).trim() : '';
        return '<div class="g-shahid" style="margin-top:4px;font-size:13px;color:var(--ink-2,#5a4634);"><b>📜 الشاهدُ:</b> ' + esc(t) + (ctx && t.indexOf(ctx) < 0 ? ' — <i>' + esc(ctx) + '</i>' : '') + '</div>';
      }(), "\n          <button class=\"g-next-btn\" id=\"gNextTurnBtn\">\n            ").concat(session.idx + 1 >= session.deck.length || session.hearts !== null && session.hearts <= 0 ? '🏁 عرضُ حصيلةِ الجولة' : 'المسألةُ التالية ←', "\n          </button>\n        </div>\n      ");
      document.getElementById('gNextTurnBtn').addEventListener('click', function (ev) {
        /* ٦٫٠٣٫٩: نقرةٌ واحدةٌ لكلِّ سؤال — النقرُ المزدوجُ كان يتخطّى سؤالًا كاملًا */
        var btn = ev.currentTarget;
        if (!btn || btn.dataset.advancing === '1') return;
        btn.dataset.advancing = '1';
        btn.disabled = true;
        btn.style.pointerEvents = 'none';
        var key = questionKey(session.idx);
        if (session.lastAdvanceKey === key) return; /* طلبٌ ثانٍ للسؤالِ نفسِه لا يُقدِّم */
        session.lastAdvanceKey = key;
        FaseehAudio.play('tap');
        session.idx++;
        _announce('');
        renderActiveQuestion();
      });
      } catch (e) {
        /* بطاقةٌ احتياطيّةٌ: لا يبقى السؤالُ بلا حسمٍ ولا زرِّ تالٍ */
        _noteErr(e, 'card');
        try {
          var endOfDeck = session.idx + 1 >= session.deck.length || session.hearts !== null && session.hearts <= 0;
          fb.innerHTML = '<div class="g-scholarly-card ' + (ok ? 'ok' : 'bad') + '"><div class="g-sc-head">' + (ok ? '✅ إجابةٌ صحيحة' : '📖 الإجابةُ الصحيحةُ مُبيَّنةٌ في الخيارِ المُلوَّنِ') + '</div><button class="g-next-btn" id="gNextTurnBtn">' + (endOfDeck ? '🏁 عرضُ حصيلةِ الجولة' : 'المسألةُ التالية ←') + '</button></div>';
          document.getElementById('gNextTurnBtn').addEventListener('click', function (ev2) {
            var b2 = ev2.currentTarget;
            if (!b2 || b2.dataset.advancing === '1') return;
            b2.dataset.advancing = '1';
            b2.disabled = true;
            if (endOfDeck) {
              session.idx++;
              renderSessionSummary();
            } else {
              session.idx++;
              _announce('');
              renderActiveQuestion();
            }
          });
        } catch (e2) {
          _noteErr(e2, 'card-fallback');
        }
      }
      fb.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }
  function renderSessionSummary() {
    clearSessionTimer();
    var root = document.getElementById('gamesRoot');
    if (!root || !session) return;
    gState.gamesPlayed++;
    var total = session.gameId === 'blitz' ? Math.max(1, session.idx) : session.deck.length;
    var pct = total ? Math.round(session.correctCount / total * 100) : 0;
    if (total > 0 && window.FaseehAccounts && window.FaseehAccounts.activeId()) {
      window.FaseehAccounts.update(function (profile) { profile.stats.lastRoundPercent = pct; });
    }
    var wonSibawayh = session.gameId === 'sibawayh' && session.hearts > 0 && session.idx >= total;
    if (wonSibawayh) {
      gState.clearedBosses++;
      gState.dirhams += 50;
    }
    saveGameState();
    if (pct >= 60 || wonSibawayh) FaseehAudio.play('victory');
    var rk = _getRankInfo(gState.correct);
    /* ١٥٦: عدّادُ ما بقِيَ في القسمِ — يشجّعُ الطفلَ على العودةِ ويُعلِنُ النفاد */
    var _remSec = session.meta && (session.meta.scienceKey || session.meta.id) || session.gameId;
    var _remLeft = -1;
    try { if (window.FaseehSeen && FaseehSeen.sectionRemaining) _remLeft = FaseehSeen.sectionRemaining(_remSec); } catch (e) { _remLeft = -1; }
    var remainLine = _remLeft > 0
      ? '📚 بقِيَ ' + arNum(_remLeft) + ' سؤالًا في هذا القسم'
      : (_remLeft === 0 ? '🎉 أتممتَ أسئلةَ هذا القسمِ كلَّها — نبدأُ من جديدٍ حينَ تشاء' : '');
    root.innerHTML = "\n      <div class=\"g-summary-card theme-".concat(session.meta.theme, "\">\n        <div class=\"g-sum-crown\">").concat(wonSibawayh ? '👑' : pct >= 80 ? '🏆' : '📜', "</div>\n        <h2>").concat(wonSibawayh ? 'ظَفِرْتَ بِمُنَاظَرَةِ سِيبَوَيْه!' : 'اكتملتْ جولةُ ' + esc(session.meta.title), "</h2>\n        <div class=\"g-sum-pct\">").concat(arNum(pct > 0 ? pct : 0), "\u066A</div>\n        <p class=\"g-sum-sub\">").concat(arAnswerLine(session.correctCount, total), " \u2022 \u062D\u0635\u062F\u062A\u064E <b>+").concat(arNum(session.score), "</b> \u0646\u0642\u0637\u0629 \u0628\u064A\u0627\u0646</p>" + (remainLine ? '<p class="g-sum-sub" id="gSumRemain" style="font-weight:900;">' + remainLine + '</p>' : '') + "\n        <div class=\"g-sum-rankbox\">\n          <span>").concat(rk.current.icon, " \u0645\u0642\u0627\u0645\u064F\u0643: <b>").concat(esc(rk.current.title), "</b></span>\n          <span>\uD83E\uDE99 \u0631\u0635\u064A\u062F\u064F\u0643: <b>").concat(arNum(gState.dirhams), "</b> \u0646\u0642\u0637\u0629</span>\n        </div>\n        <div class=\"g-sum-actions\">\n          <button class=\"g-confirm-btn ready\" id=\"gReplayBtn\">\uD83D\uDD04 \u062C\u0648\u0644\u0629\u064C \u062C\u062F\u064A\u062F\u0629\u064C \u0628\u0645\u0633\u0627\u0626\u0644\u064E \u0645\u062E\u062A\u0644\u0641\u0629</button>\n          <button class=\"g-back-lobby-btn\" id=\"gBackLobbyBtn\">\uD83C\uDFDB\uFE0F \u0627\u0644\u0639\u0648\u062F\u0629\u064F \u0625\u0644\u0649 \u0645\u064A\u062F\u0627\u0646\u0650 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 (").concat(arNum(lobbyCardCount()), " \u0644\u0639\u0628\u0629)</button>\n        </div>\n      </div>\n    ");
    var gid = session.gameId;
    document.getElementById('gReplayBtn').addEventListener('click', function () {
      FaseehAudio.play('tap');
      startGame(gid);
    });
    document.getElementById('gBackLobbyBtn').addEventListener('click', function () {
      FaseehAudio.play('tap');
      renderLobby();
    });
  }

  /* ============================================================
     الإبلاغُ عن خطأٍ في السؤال (code 44) — زرٌّ عائمٌ واحدٌ لكلِّ أنواعِ الأسئلة
     لا يُرسَلُ شيءٌ إلّا بضغطةِ «إرسال»، ولا مرّتينِ للسؤالِ نفسِه في الجلسة.
     ============================================================ */
  function currentQuestion() {
    try {
      if (!session || !session.deck) return null;
      var q = session.deck[session.idx];
      return q && q.id ? q : null;
    } catch (e) {
      return null;
    }
  }
  function mountReportBtn() {
    var root = document.getElementById('gamesRoot');
    if (!root) return;
    var q = currentQuestion();
    var existing = document.getElementById('gReportFloat');
    /* لا زرَّ في اللوبي ولا في شاشةِ النتيجة */
    /* 6.02.3: لا يظهرُ وهو فوقَ زرِّ «المسألة التالية» — كان يغطّي طرفَه في نتيجةِ السؤال */
    if (!q || root.querySelector('.g-summary-card') || root.querySelector('.g-lobby') || root.querySelector('.g-game-card') || root.querySelector('#gNextTurnBtn')) {
      if (existing) existing.remove();
      return;
    }
    if (existing) {
      if (existing.dataset.qid !== String(q.id)) {
        existing.dataset.qid = String(q.id);
        paintReportBtn(existing, q);
      }
      return;
    }
    var btn = document.createElement('button');
    btn.id = 'gReportFloat';
    btn.dataset.qid = String(q.id);
    btn.title = 'أبلِغْ عن خطأ في السؤال';
    /* ٦٫٠٢ (مراجعةُ ١٧ ديسمبر): الزرُّ العائمُ «أبلغ عن خطأ» كان حبّةً بيضاءَ في الوضعِ الليليّ */
    /* ١٫٢٠: الألوانُ أصنافٌ لا قيمٌ محسوبةٌ هنا — فتبدّلُ مع الوضعِ بعدَ فتحِ الشاشة */
    btn.classList.add('rep-btn');
    btn.style.cssText = 'position:fixed;inset-inline-end:10px;bottom:132px;z-index:40;border-radius:999px;padding:6px 12px;font-family:inherit;font-size:12px;' + 'font-weight:700;box-shadow:0 3px 10px rgba(0,0,0,.10);cursor:pointer;';
    btn.textContent = '⚑ أبلِغْ عن خطأ';
    btn.addEventListener('click', function () {
      var cur = currentQuestion() || q;
      if (!window.FaseehReport) return;
      FaseehReport.open({
        id: cur.id,
        prompt: cur.prompt,
        options: (cur.options || []).map(function (o) {
          return typeof o === 'string' ? o : o && (o.text || o.label) || '';
        }),
        onDone: function onDone() {
          return paintReportBtn(btn, cur);
        }
      });
    });
    var arenaTop = document.querySelector('.g-arena-top');
    if (arenaTop) {
      /* ٦٫٠٣٫١٢: كانَ الزرُّ عائمًا فيغطّي أوّلَ بطاقةِ مساعدةٍ أسفلَ السؤال — صارَ في ترويسةِ الميدان */
      btn.classList.add('rep-inline');
      btn.style.cssText = 'position:static;flex:0 0 auto;margin-inline-start:auto;padding:5px 9px;border-radius:11px;' + 'font-family:inherit;font-size:12px;font-weight:800;cursor:pointer;';
      arenaTop.appendChild(btn);
    } else {
      document.body.appendChild(btn);
    }
    paintReportBtn(btn, q);
  }
  function paintReportBtn(btn, q) {
    if (!btn || !q) return;
    /* الوضعُ الليليُّ يُحسَبُ عندَ كلِّ رسمٍ لا عندَ الإنشاءِ فقط (مراجعةُ ١٧ ديسمبر) */
    /* ١٫٢٠: لا لونَ يُحسَبُ عندَ الإنشاء — الألوانُ أصنافٌ في CSS ولها نسخةُ html.night،
       فيتبدّلُ الزرُّ مع تبديلِ الوضعِ بعدَ فتحِ الشاشةِ لا قبلَها. */
    if (window.FaseehReport && FaseehReport.alreadySent(q.id)) {
      btn.textContent = '✓ أُرسل البلاغ';
      btn.disabled = true;
      btn.classList.add('rep-sent');
    } else {
      btn.textContent = '⚑ أبلِغْ عن خطأ';
      btn.disabled = false;
      btn.classList.remove('rep-sent');
    }
  }

  /* يُعادُ تركيبُه بعدَ كلِّ رسمٍ للسؤال (كلُّ الرسّاماتِ تُعيدُ بناءَ gamesRoot) */
  (function watchGameRoot() {
    var start = function start() {
      var root = document.getElementById('gamesRoot');
      if (!root || typeof MutationObserver === 'undefined') return;
      var obs = new MutationObserver(function () {
        try {
          mountReportBtn();
        } catch (e) {}
      });
      obs.observe(root, {
        childList: true,
        subtree: true
      });
      mountReportBtn();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);else start();
  })();
  window.FaseehGames = {
    HIDDEN_HINTS: HIDDEN_HINTS,
    getSession: function getSession() {
      return session;
    },
    renderLobby: renderLobby,
    startGame: startGame,
    gameCount: function gameCount() {
      /* ٢٨١ (إصلاح): رقمٌ واحدٌ يطابقُ ما يراه المستخدمُ في اللوبي. كانَ يُرجِعُ تعريفاتِ
         الألعابِ (٣٥) بينما اللوبي يعرضُ ٣٠ لأنّ خمسًا مجمّعتُها صفرٌ في المستوى الحالي. */
      try {
        if (typeof _lastLobbyCards === 'number' && _lastLobbyCards > 0) return _lastLobbyCards;
        /* _poolOf معرَّفةٌ داخلَ رسمِ اللوبي وحدَه — لا تُرى من هنا، وكان نداؤها يرمي
           فيسقطُ الرقمُ إلى ٣٥. تُحسَبُ المجمّعةُ هنا بالمنطقِ نفسِه. */
        var FQF = window.FaseehQuestionFactory;
        var _n = playableMeta().filter(function (gm) {
          try {
            if (gm.scienceKey === 'all') {
              var B = window.FaseehImportedBank || {};
              var tot = 0;
              Object.keys(B).forEach(function (x) { tot += (B[x] || []).length; });
              return tot > 0;
            }
            return (!FQF || !FQF.countPool) ? true : FQF.countPool(gm.scienceKey) > 0;
          } catch (e) { return true; }
        }).length;
        if (_n > 0) return _n;
      } catch (e) {}
      return playableMeta().length;
    },
    visibleIds: function visibleIds() {
      return playableMeta().map(function (g) {
        return g.id;
      });
    },
    getState: function getState() {
      return gState;
    },
    getRankInfo: function getRankInfo() {
      return _getRankInfo(gState.correct);
    },
    rankLadder: function rankLadder() {
      return RANKS.map(function (r) {
        return {
          min: r.min,
          title: r.title,
          icon: r.icon
        };
      });
    },
    rankTitle: function rankTitle() {
      return _getRankInfo(gState.correct).current.title;
    },
    masteryPct: masteryPct,
    isPlaying: function isPlaying() {
      return !!session;
    },
    exitToLobby: renderLobby,
    Audio: FaseehAudio
  };
})();
/* ٢٨١: حلقةُ آخرِ ٢٠ خطأً في الوحدةِ الحرجةِ هذه — تُعرَضُ في شاشةِ التشخيصِ وتُرسَلُ مع بلاغِ الخطأ.
   لا تُخزَّنُ على القرصِ ولا تُرسَلُ وحدَها، ولا تُغيّرُ سلوكَ أيِّ catch. */
(function () {
  try {
    window.FASEEH_ERRORS = window.FASEEH_ERRORS || [];
    if (!window.faseehLogError) window.faseehLogError = function (mod, at, e) {
      try {
        window.FASEEH_ERRORS.push({ t: Date.now(), mod: mod, at: at, msg: String((e && e.message) || e).slice(0, 200) });
        if (window.FASEEH_ERRORS.length > 20) window.FASEEH_ERRORS.shift();
      } catch (_) {}
    };
  } catch (e) {}
})();

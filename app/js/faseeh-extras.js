function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/* ============================================================
   فَصِيح — المَزَايَا الإِضَافِيَّةُ (Extras)
   التحدي اليومي • المراجعة الذكية • الإملاء الصوتي • القصص المصوّرة
   شهادات الإتمام • الوضع الليلي • لوحة الصدارة
   ============================================================ */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;'
      }[c];
    });
  }
  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }
  function speak(text, rate) {
    try {
      if (window.AndroidBridge && window.AndroidBridge.speakWithRate) {
        window.AndroidBridge.speakWithRate(text, rate || 0.85);
        return;
      }
      if ('speechSynthesis' in window) {
        var u = new SpeechSynthesisUtterance(text);
        u.lang = 'ar-SA';
        u.rate = rate || 0.85;
        var v = speechSynthesis.getVoices().find(function (x) {
          return /ar/i.test(x.lang);
        });
        if (v) u.voice = v;
        speechSynthesis.cancel();
        speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  /* ---------- ١) القصصُ والمقاماتُ المصوّرة (١٣+) ---------- */
  var STORIES_OLD = [{
    id: 'khalil',
    title: 'الخَلِيلُ وَنَقَّارُ النُّحَاس',
    img: 'img/story-khalil.jpg',
    age: 't13',
    intro: 'حكايةٌ عن اكتشاف الخليل بن أحمد لعلم العروض من إيقاع نقر النحاس في سوق البصرة.',
    scenes: [{
      text: 'بينما كان الخليل يمرّ بسوق النحاسين، سمع دقّاتِ المطارق: «دَنْ دَنْ / دَنْ دَنْ» إيقاعًا منتظمًا.',
      question: 'ماذا استلهم الخليل من نقر النحاس؟',
      choices: ['أوزان الشعر (العروض)', 'صياغة الذهب', 'خطّ المصحف'],
      answer: 0,
      explain: 'من إيقاع المطارق استنبط الخليل علم «العروض» وقايس أوزان الشعر على دقّ النحاس.'
    }, {
      text: 'قال الخليل: «لو شئتُ لأتيتُكم بكلامٍ لا يعرفه العرب ولا العجم!» ثم صاغ أوزانًا لم تُسمع من قبل.',
      question: 'ما دلالة قوله «لا يعرفه العرب ولا العجم»؟',
      choices: ['براعةُ الاشتقاق الصرفيّ', 'جهلُ الأمم', 'هجاءُ اللغات'],
      answer: 0,
      explain: 'أراد أن الصرف يتيح صيغًا جديدة على القياس الصحيح.'
    }, {
      text: 'أثبت الخليل أن للشعر «ميزانًا» كميزان الذهب، فقاس التفعيلات فوزنها.',
      question: 'لماذا شبّه العروضَ بميزان الذهب؟',
      choices: ['للدقة والضبط', 'للزينة', 'للوزن الحرفيّ'],
      answer: 0,
      explain: 'الميزان يضبط الحروف والحركات كما يضبط الذهب.'
    }]
  }, {
    id: 'sibawayh',
    title: 'مُنَاظَرَةُ سِيبَوَيْه',
    img: 'img/story-sibawayh.jpg',
    age: 't18',
    intro: 'أعظم نحاة العربية يجلسون في مجلس البصرة لحلّ لغزٍ نحويّ ببراهين الإعراب.',
    scenes: [{
      text: 'سأل أستاذ: «ما إعرابُ (زيدٌ عاقلٌ)؟» فقال النحاة: زيدٌ مبتدأ مرفوع، وعاقلٌ خبر مرفوع.',
      question: 'علامة رفع «عاقلٌ»؟',
      choices: ['الضمة', 'الفتحة', 'الكسرة'],
      answer: 0,
      explain: 'الخبر المفرد يُرفع بالضمة.'
    }, {
      text: 'قال سيبويه: «العربيةُ تُعرف بالإعراب لا بالاشتقاق وحده.» فأقام الدليل من كلام العرب.',
      question: 'بمَ تميّز سيبويه النحو؟',
      choices: ['الدليل والقياس', 'الحفظ وحده', 'الشعر فقط'],
      answer: 0,
      explain: 'أسس المنهج الاستدلالي في النحو.'
    }, {
      text: 'انتهت المناظرة بأن رفع الحاضرون قدرَ العربية، وسمّوا كتابه «الكتاب».',
      question: 'لماذا لقّبوا كتابه «الكتاب»؟',
      choices: ['لأنه الأصل الجامع', 'لقصره', 'لرخصه'],
      answer: 0,
      explain: 'لأنه أصلٌ جامعٌ لقواعد النحو.'
    }]
  }, {
    id: 'andalus',
    title: 'أَنْدَلُسُ القَصِيدَة',
    img: 'img/story-andalus.jpg',
    age: 't18',
    intro: 'شاعرٌ أندلسيّ يقف عند نافورة القرطبة ليلمع له بيتٌ من البلاغة.',
    scenes: [{
      text: 'قال: «الماءُ يهمسُ للوردِ بِسِرِّ الصَّبَاحِ» — فوصف الماء كأنه إنسان.',
      question: 'أي بلاغةٍ هنا؟',
      choices: ['استعارة مكنية', 'طباق', 'جناس'],
      answer: 0,
      explain: 'نُسب الإهماس (فعل الإنسان) للماء مجازًا.'
    }, {
      text: 'ثم قال: «لا سَقْيَ كَسَقْيِ الغَمَامِ» — ليؤكد الفضل بأسلوب القصر.',
      question: 'أداةُ القصر؟',
      choices: ['لا... إلا (الاستثناء)', 'إنّ', 'قد'],
      answer: 0,
      explain: 'تركيب «لا» النافية + «إلا» يفيد القصر.'
    }, {
      text: 'ختم القصيدة: «والأَنْدَلُسُ بَاقِيَةٌ فِي الحَرْفِ وَالنَّغَمِ».',
      question: 'الخلود هنا بأي معنى؟',
      choices: ['في اللغة والفن', 'في الحجر', 'في المال'],
      answer: 0,
      explain: 'الخلود الحضاري يبقى في الإبداع.'
    }]
  }, {
    id: 'juha',
    title: 'جُحَا وَالقَاضِي الحَكِيم',
    img: 'img/story-juha.jpg',
    age: 't13',
    intro: 'موقفٌ ظريفٌ يبيّن فصاحةَ الحكمةِ في الإيجاز.',
    scenes: [{
      text: 'قال القاضي لجحا: «اختصر، فالخطبةُ قصيرةٌ بقدر العقل!»',
      question: 'الحكمةُ من قوله؟',
      choices: ['الإيجازُ بقدر العقل', 'الإطالةُ', 'الصمت'],
      answer: 0,
      explain: 'الإيجاز المفيد علامة الفصاحة.'
    }, {
      text: 'أجاب جحا بكلمةٍ واحدةٍ فأضحك القاضي وأقنعه.',
      question: 'أي لسانٍ أولى بالحكمة؟',
      choices: ['اللسان الموجز', 'اللسان الطويل', 'اللسان الخالي'],
      answer: 0,
      explain: 'الكلمة الموزونة أبلغ من الخطبة.'
    }, {
      text: 'كتب القاضي في الحكم: «وفصيح القول ما قلّ ودلّ».',
      question: 'معنى «قلّ ودلّ»؟',
      choices: ['قليلٌ يكفي للدلالة', 'كثيرٌ مبهم', 'لا شيء'],
      answer: 0,
      explain: 'القليل الدالّ أبلغ من الكثير.'
    }]
  }];

  /* ---------- المجموعة الموسَّعة: نوادر الأدب العربي • أشعار راسخة • قصص مسلية ---------- */
  var STORIES_MORE = [/* ===== نوادر الأدب العربي ===== */
  {
    id: 'ashbash',
    cat: 'novelty',
    emoji: '📜',
    age: 't13',
    title: 'أشبشُ حاكي الشُّعَراء',
    intro: 'من نوادر القضاة الفُصحاء: قاضي البصرة أشبشُ أخو شريك يوم اتُّهُم بأنه يردِّد الأبياتَ دون فهم.',
    scenes: [{
      text: 'اتَّهَم حارِسُ القاضي أشبشَ بأنه ليس بشاعر، وإنّما يُحاكي الشُّعَراءَ، فاستدعى أشبشُ الشعراءَ وسألَهم: أيُّ شيءٍ أفصحُ في الشِّعر؟',
      question: 'ما الَّتي اتُّهُمَ بها أشبش؟',
      choices: ['أن يردِّدَ أشعارَ الآخرينَ دون أن يفهمَ معناها', 'أن يُنسبَ نفسَه إلى قبيلةٍ غيرِ قبيلتِه', 'أن يطوِّلَ الجُملَ في فتواه'],
      answer: 0,
      explain: 'الشِّعرُ ليس حفظًا بل معنى ونَظَمًا؛ فمن حفظَ الأبياتَ دون فهمٍ فهو راوٍ لا شاعر.'
    }, {
      text: 'قال أشبش: «أشرِفُ أشرِفُ...» فزَعَزَعَهم، ثم قال لطلبته: «نحنُ نشعُرُ حتى يُخرَ أنفُنا من مَنهَلِ الماء!»',
      question: 'أيِّ جودةٍ في الشِّعرِ يشيرُ إليها قولُه «حتى يُخرَ أنفُنا»؟',
      choices: ['دِقَّةُ المعنى حتى يستدِقَّ أواخرُ البيت', 'كثرةُ القوافي المتقاربة', 'طُولُ القصيدة'],
      answer: 0,
      explain: 'أراد أن الشِّعرَ الفصيحَ يدقُّ معناه حتى يصيرَ خِتامُه أرقَّ من خريرِ الماء — فدقَّةُ المعنى علامةُ الأدب.'
    }, {
      text: 'ضحك الشعراءُ وقال بعضُهم: فصاحةُ القاضي أبلغُ من فصاحةِ الشاعر؛ لأنَّ مَقالتَه جاءت في نَفَسٍ واحد.',
      question: 'أي قاعدةٍ بلاغيةٍ استُخلصت من مقالته؟',
      choices: ['الإيجازُ المُفيدُ أبلغُ من الرفادة', 'الشِّعرُ أجودُ من المنثور دائمًا', 'الطِّوالُ خيرُ من القِصار'],
      answer: 0,
      explain: '«وفصيحُ القولِ ما قلَّ ودَلَّ» — فالإيجازُ بلاغةٌ كاملة، والكثيرُ من الكلام علامةُ العيّ.'
    }]
  }, {
    id: 'mutannabi-sufi',
    cat: 'novelty',
    emoji: '📜',
    age: 't18',
    title: 'المتنبيُّ والمتَّصوف',
    intro: 'الرواية المشهورة من نوادر المتنبي في سؤال المال وجواب المتَّصوف الكريم.',
    scenes: [{
      text: 'قصد المتنبي رجلًا من المتَّصوفة يسألُه عن حاجةٍ مالية، فقال له المتَّصوف: كم تحتاجُ؟ فأخبرَه بخمسةِ آلاف.',
      question: 'ما فضيلةُ المتَّصوف الظاهرة من أول سؤال؟',
      choices: ['الكرمُ وحسنُ الاستبشار', 'الجشعُ والطَّلب', 'التبرمُ والقِلة'],
      answer: 0,
      explain: 'لم يعدُه المتَّصوفُ سائلًا بل حاجتَه، وقلَّةُ الحاجة أصلُ الكفوف — فأحسنَ الاستقبال.'
    }, {
      text: 'قال المتَّصوف: لو أتيتُك بها فماذا تقولُ فيَّ؟ قال المتنبي: أقولُ: فلانٌ يجمعُ المالَ ولا يُعطي؛ فقال: وأنا لو أتيتُكَ بها لأخذتُكَ من يدِ الخَلق.',
      question: 'ما الدرسُ الأدبيُّ من الجواب؟',
      choices: ['الكرمُ الحقيقيُّ لا يُقيَّدُ بشروطٍ ولا مُبالغةٍ مذلَّة', 'المالُ أساسُ الكرم', 'الشاعرُ لا يحتاجُ ذِكرًا'],
      answer: 0,
      explain: 'المتَّصوف جمعَ بين النفع والحياء؛ فأراد العطاءَ الذي لا يُذلُّ الطالبَ ولا يُشعلُ نفسَ المانع.'
    }, {
      text: 'سكت المتنبي قليلًا ثم قال: هذا كلامٌ فصيحٌ من رجلٍ ليس بشاعر!',
      question: 'ما القاعدةُ التي تُبرِّر فصاحتَه؟',
      choices: ['الحكمةُ ضالُّ المؤمنِ أينما وَجَدها', 'الفصاحةُ لا تكونُ إلا من حفظ الأشعار', 'المنثورُ لا يكونُ بليغًا أبدًا'],
      answer: 0,
      explain: 'الفصاحةُ فطرةٌ ورياضة، والحكمةُ تُجمعُ من كل مكان — فليست حِكرًا على الشُّعَراء.'
    }]
  }, {
    id: 'blind-lame',
    cat: 'novelty',
    emoji: '📜',
    age: 't13',
    title: 'الأعمى والعَرَج',
    intro: 'حكايةٌ من نوادر الحكمة عن ضُيُوع الطريقِ وتَكامُل الرجلين.',
    scenes: [{
      text: 'ضَلَّ الأعمى والعَرَجُ الطريقَ في ليالٍ ظلماء، فقال الأعمى: عِني بعينِك، وقال العَرَج: اِمشي بقدمِك.',
      question: 'ما طاقتُا كلٍّ منهما؟',
      choices: ['الأعمى مشيٌ بلا عين، والعَرَج عينٌ بلا مشي', 'كلاهما مشيٌ وعين', 'كلاهما بلا شيء'],
      answer: 0,
      explain: 'الأعمى يُحسِنُ المشيَ والعَرَجُ يُحسِنُ النظر — وكلٌّ منهما ناقصٌ بمفرده.'
    }, {
      text: 'قال العَرَج: إني أُشِرُ لك بالطريقِ، وقال الأعمى: وأنا أحملُكَ على ظهري فتُشِرُ مِن فوقي.',
      question: 'أي مبدأٍ أظهرَا في اجتماعهما؟',
      choices: ['التَّكامُل والتعاون', 'المُنافسة والغلبة', 'الاستقلال المُطلق'],
      answer: 0,
      explain: 'الناقصان إذا تعاونَا استتمَّا — وهذا سرُّ التعاون بين المكملات في كل شيء.'
    }, {
      text: 'وصلَا إلى بلدٍ آمن، وأصبحت حكايتُهما مثلًا يُضربُ في التعاون.',
      question: 'ما المعنى المُستخلص؟',
      choices: ['العونُ المُتبادلُ يكملُ ما يفتقدُه كلٌّ من الآخر', 'أن تعزِلَ نفسَك عن الناس', 'أن تُفرِطَ في الاعتماد على غيرِك'],
      answer: 0,
      explain: 'العربية تجمعُ بين الاستقلال في الطَّلَب والتَّكامُل في التنفيذ — وهذا مِفتاحُ الحضارات.'
    }]
  }, {
    id: 'shaibub',
    cat: 'novelty',
    emoji: '📜',
    age: 't18',
    title: 'شِيبُوب من أشرار العرب',
    intro: 'من نوادر اللصوص الفُضحاء المذكورة في «الأغاني» وكتب أخبار أشرار العرب.',
    scenes: [{
      text: 'دخل شِيبُوبُ المسجدَ متلوِّفًا بين السُّفوف، فأشكَّ الرجلُ في أمرِه وصلى بجانبِه.',
      question: 'مَن شِيبُوب؟',
      choices: ['من أشرار العرب المذكورين في أخبار الفُضحاء', 'قاضٍ مشهور في البصرة', 'من الشعراء الذين أسلموا'],
      answer: 0,
      explain: 'أشرارُ العرب سُجِّلت أخبارُهم في كتب الأدب — لا للاقتداء بل لفهم فَرَدَ النَّفس وحيلةِ الماكر.'
    }, {
      text: 'فلما انصرفَ الرجلُ وجدَ نَعَلَيه مأخوذتَين! فقال: هذا هو الذي يُتَلفِّفُ من أجلِ السَّرقة.',
      question: 'ما فائدةُ الخُبرة الرِّقابية في الأخبار؟',
      choices: ['أن يُنتبِهَك الحَدَثُ إلى علاماتٍ دقيقةٍ تُميِّزُ النِّية', 'أن يُشِيعَ المجرمون', 'أن يُبَيِّنَ أخلاق الفُقَهاء'],
      answer: 0,
      explain: 'أخبارُ أشرار العرب عُدَّت مدرسةً في قراءة العلامات — فالأدبُ يُدِرِّبُ على الحيطة.'
    }, {
      text: 'قال الأدباء: نُشرت أخبارُهم مع فصاحةِ كلامِهم لِما فيها من فَرَدٍ وعِبرة.',
      question: 'ما السببُ في نَشْر أخبار أشرار العرب؟',
      choices: ['الاستفادةُ من فصاحةِ الكلامِ وإن كان صاحبُه فاسدًا', 'التفاخرُ بالسَّرقة', 'حُبُّ الصحابة'],
      answer: 0,
      explain: 'الأدبُ العربي نقل فصاحةَ الصالحين والفاسقين معًا — فصدقُ النقل وصفاءُ العِبرة أهمُّ من مُثاليَّة الناس.'
    }]
  }, {
    id: 'joha-donkey',
    cat: 'novelty',
    emoji: '📜',
    age: 't13',
    title: 'جُحَا والحمارُ ورأي الناس',
    intro: 'حكاية مَن أراد أن يُرضي الناسَ كلَّهم، من نوادر الحُكَماء المشهورة.',
    scenes: [{
      text: 'خرج جُحَا وابنُه على حمارٍ؛ فقال المُعتبِرون: هما قاسِيان على الحمار الذي يُحمِلهما.',
      question: 'ما نَقدُ الناس في المرحلة الأولى؟',
      choices: ['إرهاقُ الحمار بحِملِهما معًا', 'المشيُ على الأقدام', 'الكلامُ في الطريق'],
      answer: 0,
      explain: 'رأيُ الناس المُخْتَلِف لا يُلغي الحق — فأبدَلَا رأيَهم الأول بغيرِه ظنًّا أنهم سيُرضونه.'
    }, {
      text: 'فنَزَلَ الابنُ وأبقَى الأبَ ركابًا؛ فقال آخرون: يُذلُّ الأبُ ابنَه ويُتعبُه السَّير!',
      question: 'على أي مبدأٍ اعتُمدَ هذا النَّقد؟',
      choices: ['كِبارُ السِّنِّ يستحقون التكريمَ والخِدمة', 'الصِّغار أحقُّ بالركوب', 'لا نَقدٍ في المرحلة الثانية'],
      answer: 0,
      explain: 'أظهرت العربية مبدأ «كِبار السِّنِّ مَقدَّمون» — فحُمِلَ الرأي الجديد على مخالفةِ هذا المبدأ.'
    }, {
      text: 'ثم حَمَلا الحمارَ على أعناقِهما؛ فقال الناس: هذا يُعِبُ الحمارَ! فقال جُحَا: مَن أرادَ أن يُرضي الناسَ كلَّهم فليحملوا الحمارَ هم بينهم!',
      question: 'ما الدرسُ النهائي؟',
      choices: ['المهمُّ موافقةُ الحقِّ لا موافقةُ كل رأيٍ عابر', 'طاعةُ الناس في كل شيء', 'تركُ الحمارِ وأكلُه'],
      answer: 0,
      explain: '«لَن تُرضِي الناسَ أجمعين» — فالمُهمُّ موافقةُ الحقِّ، ولا غِنى عن رأي الناس بلا ميزان.'
    }]
  }, /* ===== أشعار ===== */
  {
    id: 'mutannabi-khayl',
    cat: 'poetry',
    emoji: '🪶',
    age: 't18',
    title: 'المتنبي: الخيلُ والليلُ والبيداء',
    intro: 'من قصيدة مدح سيف الدولة في حلب؛ بيتٌ صار مثلًا في ثقة الشاعر بنفسه.',
    scenes: [{
      text: 'قال المتنبي في بلاط سيف الدولة: «الخيلُ والليلُ والبيداءُ تعرِّفني / والسيفُ والرمحُ والقِرطاسُ والقلم».',
      question: 'ما المُعطيات التي تستدلُّ بها على تعرُّفِ الناس له؟',
      choices: ['مُجالسةُ الأسيافِ والفرسانِ والقِرطاس', 'حُبُّ القوافي فقط', 'كثرةُ الرحلات التجارية'],
      answer: 0,
      explain: 'البيت يجمع الشجاعةَ (الخيل والليل) والعلمَ (القرطاس والقلم) — فثقةُ المتنبي بنفسه مبنيةٌ على مُتكاملِ الفضائل.'
    }, {
      text: 'قال النقاد: مِحْوَرُ القصيدة أن المتنبي يُعرِّفُ نفسَه قبلَ أن يُمدِحَ أحدًا.',
      question: 'ما فنُّ القصيدة؟',
      choices: ['الثناءُ على النفس (التوجيه الذاتي)', 'هجاءُ سيف الدولة', 'رثاءُ أبِيه'],
      answer: 0,
      explain: 'المتنبي أشهرُ من قام بالتوجيه الذاتي في الشِّعر العربي — فجعل من نفسِه عنوانَ القصيدة.'
    }, {
      text: 'قال سيف الدولة: هذا شاعرٌ لن يُضاهيَه أحد، وأعطاه وَفقًا عظيمًا.',
      question: 'ما خُلاصة الموقف؟',
      choices: ['البلاطُ الحمداني جمعَ بين السِّياسةِ والأدبِ فأزهرَ الشِّعر', 'الشِّعرُ لا يُكافَأ', 'سيف الدولة شاعرٌ أيضًا'],
      answer: 0,
      explain: 'بلاطُ حلب جمع بين السِّياسة والشِّعر — وهذا كان سببًا في ازدهار الأدب في القرن الرابع.'
    }]
  }, {
    id: 'khansa-sakhr',
    cat: 'poetry',
    emoji: '🪶',
    age: 't13',
    title: 'الخُنْساءُ تَرثي صَخرًا',
    intro: 'أشهرُ رثاءٍ في تاريخ العربية؛ من قصيدتها «وإنَّ صخرًا لَمولانا وسيِّدُنا».',
    scenes: [{
      text: 'بعد مقتل أخيها صخرٍ، قالت الخُنساءُ: «وإنَّ صخرًا لَمولانا وسيِّدُنا / وإنَّ صخرًا إذا نشتو لَنَحَّارُ».',
      question: 'من صخرُ في الرثاء؟',
      choices: ['أخو الخُنساء الذي قُتل في حادثٍ مؤلم', 'عشيقُها المشهور', 'أبوها الذي هاجَر'],
      answer: 0,
      explain: 'الخُنساء رثت أخاها صخرًا وأخاها معاوية، وكانت أشهرَ من رثى في العربية.'
    }, {
      text: 'قالت في موضعٍ آخر بيانَ مدى الحزن: «مَن يَبْكِ أمثالَ صخرٍ يومَ يجتمعون».',
      question: 'أي فنٍّ تُعتبر الخُنساء فيه أشهرَ النساء؟',
      choices: ['رثاءُ الإخوةِ بفصاحةٍ راسخة', 'وصفُ الخمور', 'المديحُ للملوك'],
      answer: 0,
      explain: 'الخُنساء أشهرُ شاعرةٍ في الرثاء العربي — وقد أعجب عمرُ بن الخطاب برثائها لصخر.'
    }, {
      text: 'قال النقاد: فصاحتُها في الرثاء أرقُّ من فصاحةِ كثيرٍ من الرجال لأنها صدقُ حزنٍ حقيقي.',
      question: 'ما الذي يَمُنحُ الرثاءَ قوَّتَه؟',
      choices: ['صدقُ الحزنِ ووفاءُ المفقود', 'طولُ القصيدة', 'كثرةُ القوافي'],
      answer: 0,
      explain: 'الرثاء يقوم على صدقِ الحزن لا على صنعتِه — ولهذا صارت الخُنساء مثلًا في الرثاء الأدبي.'
    }]
  }, {
    id: 'buhturi-khawarnaq',
    cat: 'poetry',
    emoji: '🪶',
    age: 't18',
    title: 'البُحتُري وقصرُ الخَوَرنَق',
    intro: 'قصيدة الكامل «على قصرٍ المحرَّقةُ لبناه» في وصف قصر النُّعمان العجيب.',
    scenes: [{
      text: 'بنى النُّعمانُ بن المُنذِر قصرًا فاخرًا يُسمَّى الخَوَرنَق، فوصفَه البُحتُري بقصيدتِه: «على قصرٍ المحرَّقةُ لبناه».',
      question: 'مَن أمرَ ببناء الخَوَرنَق؟',
      choices: ['النُّعمانُ بن المُنذِر ملكُ الحِيرة', 'كسرى أنو شيروان', 'الحارثُ بن جبلة'],
      answer: 0,
      explain: 'الخَوَرنَق كان من عجائب الدنيا عند العرب — وبُني بيد معماريٍّ أجير، وحكيته وثَّقها الشعر.'
    }, {
      text: 'وصف البُحتُري في القصيدة رسوماتِ الحيطانِ وصورَ الملوكِ ومشاهِدَ الصِّيدِ على الجدران.',
      question: 'ما فنُّ القصيدة؟',
      choices: ['الوصف المُتَّسِع الدَّقيق للبنيان', 'المديحُ التقليدي', 'الهجاءُ السَّاخر'],
      answer: 0,
      explain: 'البُحتُري أشهرُ واصفٍ في العربية؛ وقصيدتُه هذه أعظمُ نموذجٍ للوصف المُتَّسع الدَّقيق.'
    }, {
      text: 'قال النقاد: القصيدةُ حُفِظت حين ضاعَ القصرُ — فالشِّعرُ ذاكرةُ الأمة.',
      question: 'ما الدرس الأدبي؟',
      choices: ['الشِّعرُ يُحفظُ ما يَضيعُ من التراث المادّي', 'القُصورُ أدَّى إلى الشِّعر', 'النُّعمان شاعرٌ أيضًا'],
      answer: 0,
      explain: 'ضاعَ الخَوَرنَق وبقيت القصيدة التي تُترجِمُه — فالنَّص الأدبي أطولُ عمرًا من الحجر.'
    }]
  }, {
    id: 'abufiras-arak',
    cat: 'poetry',
    emoji: '🪶',
    age: 't18',
    title: 'أبو فِراس: أراكَ عَصِيَّ الدَّمع',
    intro: 'قصيدة الأسر التي كتبها أبو فِراس الحمداني في أسرِه بالروم.',
    scenes: [{
      text: 'أُسِرَ أبو فِراس الحمداني في الروم، فقال قصيدتَه الشهيرة: «أراكَ عَصِيَّ الدَّمعِ شيمتُكَ الصَّبرُ».',
      question: 'ما موضوع القصيدة؟',
      choices: ['الأسرُ والحزنُ والشوقُ إلى الحُرية', 'المديحُ للقيصر', 'الحماسةُ الحربية فقط'],
      answer: 0,
      explain: 'القصيدة تُعرف بقصيدة الأسر، وفيها صوّرت معاناة الأسير وشوقُه إلى وطنِه وحُرِّيته.'
    }, {
      text: 'قال فيها: «إنَّ الحُرَّ الخُلُقَ لا يُثنيهِ / سُجنٌ يُعِيقُ بهِ والقُيودُ».',
      question: 'ما الحكمة من هذا البيت؟',
      choices: ['الحُريةُ روحٌ لا تُقيدُها الأغلاق', 'السَّجن يُعلِّم العلم', 'القيود تُعدِّل الخُلُق'],
      answer: 0,
      explain: 'الحُرية بمعناها الروحي (كَرَمُ الخُلُق) لا تُنقصها الأغلاق — ولهذا قُرئت حتى اليوم.'
    }, {
      text: 'عاد أبو فِراس من أسرِه فصار أميرًا على المُسلمين في حلب.',
      question: 'أي مُحتوى أدبيٍّ من قصيدته؟',
      choices: ['الجمعُ بين رقَّةِ الحزنِ وقوَّةِ الشِّعر', 'المبالغةُ في الكلام', 'كثرةُ الأسفار'],
      answer: 0,
      explain: 'قصيدتُه جمعت الرثاء والوصف والحزنَ معًا — وهي أشهرُ قصيدةٍ في قصائد الأسر العربية.'
    }]
  }, {
    id: 'ibnzaydun-ada',
    cat: 'poetry',
    emoji: '🪶',
    age: 't18',
    title: 'ابن زَيدون وعُلَّى: النُّونِيَّة',
    intro: 'أشهرُ قصةٍ غَراميةٍ في الأدب الأندلسي، وقصيدة النَّونية الموثقة.',
    scenes: [{
      text: 'أحبَّ ابنُ زيدون في قرطبة عُلَّى بنتَ المُعَتْمِد، وقد ضاقت بهما السِّياسة، فقال: «أضحى التَّنائي بديلًا مِن تَدانينا / ونابَ عن طيبِ لُقيانا تَجافينا».',
      question: 'أين جرت القصة؟',
      choices: ['الأندلس (قرطبة)', 'بغداد', 'القاهرة'],
      answer: 0,
      explain: 'ابنُ زَيدون شاعرُ قرطبة، وعُلَّى من أسرة المُعتَمِد الحكمي — فجمعتْهما الأدبيةُ والسياسة.'
    }, {
      text: 'وصف ابن زَيدون في القصيدة اللَّيلَ والنَّجومَ والقمرَ دليلًا على الشوقِ الحزين.',
      question: 'أي أسلوبٍ يُميِّز القصيدة؟',
      choices: ['الوصف المُخَيَّل المُدَمَج بالحزن', 'التكرارُ والقافية فقط', 'الرثاءُ للملوك'],
      answer: 0,
      explain: 'الوصف عند ابن زَيدون يمتزجُ بالخيالِ والمشاعر — فالأندلسيون أخلطوا الحزنَ بالطبيعة.'
    }, {
      text: 'بقيت القصيدة عصيةَ النسيان، وصارت عُلَّى وابنُ زَيدون مثلًا في الحُب الأندلسي.',
      question: 'أي دلالةٍ منها على مكانة الأدب الأندلسي؟',
      choices: ['الأندلس جمعت الشِّعرَ والحُبَّ والسِّياسة', 'الأدب الأندلسي منقولٌ فقط', 'لا أدبَ في الأندلس'],
      answer: 0,
      explain: 'الأندلس أثمرت قصصًا وشعرًا يجمع الحبَّ والعِبَر — وقصيدة ابن زَيدون من أعلى قممها.'
    }]
  }, /* ===== قصص مُسلِّية ===== */
  {
    id: 'kalila-lion-bull',
    cat: 'fun',
    emoji: '🎭',
    age: 't13',
    title: 'الأسدُ والثور (كَليلة ودِمنة)',
    intro: 'أشهرُ حكايةٍ في كليلة ودِمنة عن الفتنةِ التي تُفرِّقُ الأصدقاء.',
    scenes: [{
      text: 'ملكَ الأسدُ، وأحبَّ الثورَ صديقَه، فماكَرَه دِمْنَةُ ابنُ أختِه، وقال: إنَّ الثور يَطامَرُ عليك.',
      question: 'مَن دِمْنة؟',
      choices: ['ابنُ أختِ الأسد الماكِر المُتقوِّل', 'الثورُ صديقُ الأسد', 'فيلُ الوادي'],
      answer: 0,
      explain: 'دِمْنة رمزُ المُفتَرى الماكِر في الكتاب — ووقعتُه أولُ خطبةِ الفتنة بين الصديقين.'
    }, {
      text: 'قال الأسد للثور: لِمَ تخوِّفُك الغُممُ؟ فألحَّ دِمْنةُ على الأسد حتى صار الشكُّ بين الصديقين.',
      question: 'ما الذي أفسدَ الصداقة؟',
      choices: ['الكلامُ الماكِر المُختلط بالحُقائق', 'الصمتُ المطوَّل', 'السفر'],
      answer: 0,
      explain: 'الكلام الماكِر يُغرِسُ الشكَّ — والشكُّ يُنهي أقوى الصداقات.'
    }, {
      text: 'قال المُصنِّف: أفسدتِ الفتنةُ ما بين الأصدقاءِ من لسانِ ماكِرٍ واحد.',
      question: 'ما المُضِلُّ للفرد المُستهدف؟',
      choices: ['الاستصباحُ بلا ميزان', 'الصمت', 'السفر'],
      answer: 0,
      explain: 'كليلة ودِمنة كتابٌ في فَنِّ المخادعة؛ والوصية: لا تُصدِّقَ كلَ قائلٍ بلا ميزان.'
    }]
  }, {
    id: 'kalila-owls-crows',
    cat: 'fun',
    emoji: '🎭',
    age: 't13',
    title: 'البوم والغربان',
    intro: 'حكاية الحرب والحيلة بين طائرَي اللَّيل والنَّهار في كليلة ودِمنة.',
    scenes: [{
      text: 'تعادَّتِ البُومُ والغربانُ حربًا، وخسر الغربانُ في البداية لأنَّ البُومَ تهجمُ ليلًا حين لا تُبصِرُها الغربانُ.',
      question: 'لِمَ خسر الغربان؟',
      choices: ['لأن البوم يهجم وقتًا لا يبصر الغربان فيه', 'لأن الغربان قلَّت جُنودُها', 'لأن البوم أضعف'],
      answer: 0,
      explain: 'النصر في القتال يعتمد على الزمان والمكان — فالغربان ضَعُفوا لأنهم قاتلوا في وقت ضعفهم.'
    }, {
      text: 'قال الكاهن للملك الغراب: أرسِل غرابًا مُتَمَرِّدًا يُخدِعُ البومَ ويُحرقُ عُشَّها بالنار مُوقَتًا.',
      question: 'أي نوعٍ من الحيلة؟',
      choices: ['استخبارُ نقاط ضعف العدو والحيلة عليه', 'الاستسلام', 'تركُ القتال'],
      answer: 0,
      explain: 'الحيلة الشرعية في الحرب تقوم على دراسة الضعف — فلا نصر بلا مُخطط.'
    }, {
      text: 'أحرق الغربانُ مساكن البوم فانتصرت القبيلة، وقال الكاهن: هذا ثمن البُغي.',
      question: 'ما المُضِلُّ للنصر النهائي؟',
      choices: ['العلمُ بأوقات الضعف والمخطط السليم', 'العنف المُتَشدِّد', 'الهُروب'],
      answer: 0,
      explain: 'الحكمة الحربية في كليلة: العقلُ قبل القوة — ولهذا قُرئت في بلاطات الملوك.'
    }]
  }, {
    id: 'kalila-burzuyah',
    cat: 'fun',
    emoji: '🎭',
    age: 't13',
    title: 'برزُوِيه الطبيب الحكيم',
    intro: 'من مُقدِّمة كليلة ودِمنة: الطبيب الذي سافر بحثًا عن كتاب الحكمة.',
    scenes: [{
      text: 'قال ملك الفُرس أنوشِروان لطبيبه برزُوِيه: إن في الهند كتابًا يَشمل الحكمة، فاِمضِ فاِنتزِعْه.',
      question: 'من برزُوِيه؟',
      choices: ['الطبيب الحكيم المُرسَل لانتزاع الكتاب', 'ملك الفُرس', 'الملك الهندي'],
      answer: 0,
      explain: 'برزُوِيه من أشهر أطباء الفرس — وقد وثَّقت المُقدِّمة رحلتَه إلى الهند بتفاصيل أدبية.'
    }, {
      text: 'سافر برزُوِيه بين المدن والحُكَماء، ونقل علومًا من الهند إلى الفُرس ثم إلى العربية.',
      question: 'ما الفائدة الأدبية من الرحلة؟',
      choices: ['نقلُ الحكمة بين الأمم وترجمةُ الكتب', 'ترجمةُ الأشعار فقط', 'السفر للتجارة'],
      answer: 0,
      explain: 'كليلة ودِمنة ترجمةٌ عن الهندية إلى الفارسية ثم العربية — فحُفِظت الحكمة بلسان العرب.'
    }, {
      text: 'قال برزُوِيه: الحكمة تُجمَع من كل مكان ولا يمنعها حدٌّ.',
      question: 'ما المُضِلُّ للنقل؟',
      choices: ['الحكمة ضالُّ المؤمن أينما وجدها', 'العلم ملكُ مدينةٍ واحدة', 'الهند أول العلم وآخره'],
      answer: 0,
      explain: 'افتتح ابن المُقفَّع مُقدِّمتَه بفكرةٍ سامية: نقلُ الحكمة ليس عَيبًا بل فضيلة.'
    }]
  }, {
    id: 'hamama-hisham',
    cat: 'fun',
    emoji: '🎭',
    age: 't13',
    title: 'هشامُ بن عبد الملك والصيَّاد',
    intro: 'الإطار المُسَلِّي المشهور في مُقدِّمة «الحُمامة المُطَوَّقة» لابن المُنقِّذ.',
    scenes: [{
      text: 'خرج الخليفة هشامُ بن عبد الملك على الصَّيد مع صيَّادٍ يُوَلِّي شاهينَه، وضاع الطائرُ من بين الأيدي.',
      question: 'من ضاع منه؟',
      choices: ['شاهينُ الصَّيد', 'حصانُ الخليفة', 'خاتمُه'],
      answer: 0,
      explain: 'الشاهين رمزُ الشرف عند العرب، وضِياعُه بدايةُ القصة التي تَرِد على العجوز الحكيمة.'
    }, {
      text: 'دخل الصياد بيتًا على الطريق ليأخذ طائرًا، فأُصيب في فكرِه بكلامٍ بليغٍ من عجوزٍ حكيمة.',
      question: 'أي جنسٍ من الأدب؟',
      choices: ['الحكمة المُدمَجة في القصة', 'الشِّعر المَقصود', 'النثر التقليدي الجاف'],
      answer: 0,
      explain: 'ابن المُنقِّذ أدخل الحكمة في القصة المُسلِّية — وهذا أسلوب الحُمامة المُطَوَّقة في الجمع بين الاثنين.'
    }, {
      text: 'خرج الخليفة من القصة بحكمةٍ يُحكيها في مُجالسه، وأصبح إطارُ القصة أشهرَ من الكتاب نفسه.',
      question: 'أي دلالةٍ منها للقصة؟',
      choices: ['القصة المُسلِّية تُترجم إلى حكمة سُلُوكية', 'الصَّيد هواية فقط', 'العجوز قاضية'],
      answer: 0,
      explain: 'الحُمامة المُطَوَّقة كتابٌ أدبي يُقرأ كقصص مُتتالية يُستخرج منها العِبر السُّلُوكية — وهذا سرُّ جاذبيتها.'
    }]
  }, {
    id: 'kalila-monkey-croc',
    cat: 'fun',
    emoji: '🎭',
    age: 't13',
    title: 'القِرد والتِّمساح',
    intro: 'حكاية صديقةِ القلب والخُدَعة، من كليلة ودِمنة.',
    scenes: [{
      text: 'صادق التِّمساح قِردًا على شواطئ النهر، ووفد عليه بالفاكهة، ثم أراد أن يُقلِّع قلبَه لصاحب المُلك.',
      question: 'من الذي كاد يُهلك القِرد؟',
      choices: ['التِّمساح المُتظاهرُ بالصداقة', 'أسدُ الغاب', 'عقابُ السماء'],
      answer: 0,
      explain: 'التِّمساح خدع القِرد بدعوة الصداقة ثم أفشا سرَّه — فالصداقة ليست وسيلةَ نصب.'
    }, {
      text: 'قال القِرد: قلبُك يا صاحبَ النَّهر أغلى من الجواهر، ولا يُؤكل؛ فأخرجَه ذلك من النهر بذكاءٍ بليغ.',
      question: 'أي فضيلةٍ أظهرها القِرد؟',
      choices: ['الحيلة السليمة في مواجهة المكر المُحيط', 'الكذب للخُلُق', 'الجُرأة في الشِّعر'],
      answer: 0,
      explain: 'الحيلة في مواجهة الخُدعة ليست عَيبًا بل إنقاذ — فقد أثبت القِرد أن العقل نصر المُهَدَّد.'
    }, {
      text: 'قال المُصنِّف: الصداقة التي بُنيت على الخُدعة تنتهي بالخُدعة.',
      question: 'ما الدرس؟',
      choices: ['لا تدخل في صداقةٍ مِمَّن بدأها بكذب', 'القِرد أذكى من التِّمساح دائمًا', 'النهر مكانُ الخُدع'],
      answer: 0,
      explain: 'الكتاب يُعلِّم الصغير والكبير: الصداقة تُبنى على الحق، والخادع يُحاصر صاحبَه في النهاية.'
    }]
  }];

  /* المجموعة المُدمَجة: الكلاسيك القديمة (تُضاف لها الفئة والرمز) + الموسَّعة */
  var STORIES = [].concat(_toConsumableArray(STORIES_OLD.map(function (s2) {
    return _objectSpread(_objectSpread({}, s2), {}, {
      cat: s2.cat || 'classic',
      emoji: s2.emoji || '🏛'
    });
  })), STORIES_MORE);
  /* ---------- شهاداتُ الإتمام (HTML/CSS — لا Canvas) ----------
     ٦٫٠٣٫٩: كان الرسمُ بالـcanvas يُبعثر التشكيلَ فوق الحروف («شَهَادَةُ إِتْمَام») ويطبع
     undefined ويضع إيموجي في خطٍّ لا يحمله. الآن الشهادةُ عنصرُ HTML/CSS يشكّله WebView صحيحًا،
     والتصديرُ للصورةِ يتمُّ بتصويرِ ذلك العنصرِ نفسِه (SVG foreignObject ⟶ canvas). */
  var CERT_CSS = ['.cert-sheet{width:1000px;max-width:100%;background:linear-gradient(135deg,#0b3d2c,#0f5a3f);', 'border:10px solid #d4af37;box-sizing:border-box;padding:32px 36px;text-align:center;', 'color:#fff;font-family:"Amiri",serif;direction:rtl;}', '.cert-kicker{color:#d4af37;font-size:min(52px,12.5vw);font-weight:400;line-height:2.2;letter-spacing:.01em;}', '.cert-sub{color:#d4af37;font-size:min(34px,9vw);font-weight:400;margin-top:2px;line-height:2;}', '.cert-name{font-size:min(40px,8vw);margin-top:44px;line-height:1.9;white-space:nowrap;}', '.cert-body{color:#cfe9d8;font-size:30px;margin-top:26px;line-height:1.9;}', '.cert-score{color:#cfe9d8;font-size:30px;margin-top:10px;line-height:1.9;}', '.cert-meta{color:#a9d8bd;font-size:24px;margin-top:34px;line-height:1.9;}', '.cert-foot{color:#d4af37;font-size:20px;margin-top:40px;}'].join('');

  /* أنماطُ الشهادةِ تُحقَنُ في الصفحةِ مرّةً واحدة، وإلّا عُرضت بلا تنسيقٍ وقِيسَ ارتفاعُها خطأً */
  function ensureCertCss() {
    try {
      if (document.getElementById('certCss6039')) return;
      var st = document.createElement('style');
      st.id = 'certCss6039';
      st.textContent = CERT_CSS;
      document.head.appendChild(st);
    } catch (e) {}
  }
  function certDateAr(d) {
    try {
      var x = d || new Date();
      return x.toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (e) {
      return 'اليوم';
    }
  }
  function arDigits(v) {
    try {
      if (typeof arNumV5 === 'function') return arNumV5(v);
    } catch (e) {}
    return String(v).replace(/[0-9]/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[+d];
    });
  }
  function certVersionAr() {
    var v = '';
    try {
      v = window.FaseehVersionName && window.FaseehVersionName() || '';
    } catch (e) {}
    if (!v) return '';
    return v.replace(/\./g, '٫').replace(/[0-9]/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[+d];
    });
  }

  /* الشهادةُ عنصرُ DOM — لا رسمَ بالـcanvas */
  function renderCertificateHTML(profile, data) {
    profile = profile || {};
    data = data || {};
    ensureCertCss();
    var wrap = document.createElement('div');
    wrap.className = 'cert-sheet';
    wrap.setAttribute('dir', 'rtl');
    wrap.setAttribute('role', 'img');
    wrap.setAttribute('aria-label', 'شهادة إتمام من تطبيق فصيح');
    var name = String(profile.name || '').trim() || 'الطالب';
    var gameTitle = String(data.gameTitle || '').trim() || 'ميدان علوم العربية';
    var rank = String(data.rank || '').trim() || 'المقام الأول';
    var score = typeof data.score === 'number' && data.score >= 0 && data.score <= 100 && Math.floor(data.score) === data.score ? data.score : null;
    var ver = certVersionAr();
    wrap.innerHTML = '<div class="cert-kicker">شَهَادَةُ إِتْمَام</div>' + '<div class="cert-sub">تَطْبِيقُ فَصِيحِ العَرَبِيَّة</div>' + '<div class="cert-name">يُشْهَدُ أَنَّ ' + esc(name) + '</div>' + '<div class="cert-body">أَتَمَّ ' + esc(gameTitle) + ' بِمَرْتَبَةِ «' + esc(rank) + '»</div>' + (score === null ? '' : '<div class="cert-score">بِدَرَجَةِ إِتْقَانٍ ' + arDigits(score) + '٪</div>') + '<div class="cert-meta">التَّارِيخُ: ' + esc(certDateAr(data.date)) + '</div>' + '<div class="cert-foot">فَصِيح' + (ver ? ' ' + ver : '') + ' — تعليمُ العربيةِ الفصحى لِلْأَعْمَارِ مِنْ ١٣ سَنَةً وَأَكْثَر</div>';
    return wrap;
  }

  /* تصويرُ العنصرِ إلى صورة: نُسخِرُه داخل SVG ثم نرسمُه في canvas */
  function certificateToCanvas(el, cb) {
    var clone = null;
    try {
      /* ٦٫٠٣٫٩: كان القياسُ من عرضِ العنصرِ في الشاشة (٣٢٠px) فخرجت الصورةُ مكبَّرةً مقتطعة.
         الآن نُصدِّرُ بعرضٍ ثابتٍ ١٠٠٠px ونقيسُ الارتفاعَ من نسخةٍ مخفيّةٍ بعرضِ التصدير. */
      clone = el.cloneNode(true);
      clone.style.width = '1000px';
      clone.style.maxWidth = 'none';
      clone.style.position = 'fixed';
      clone.style.top = '-20000px';
      clone.style.right = '0';
      clone.style.zIndex = '-1';
      document.body.appendChild(clone);
      var rect = clone.getBoundingClientRect();
      var w = 1000;
      /* ٦٫٠٣٫٩: الارتفاعُ من المحتوى نفسِه (scrollHeight) لا من صندوقٍ قد يزيدُ عنه، فلا شريطَ أبيض */
      var h = Math.max(320, Math.ceil(Math.max(rect.height || 0, clone.scrollHeight || 0)));
      /* نُزيلُ الإخفاءَ عن النسخةِ قبلَ التسلسل، وإلّا رُسمت خارجَ الإطارِ فخرجت الصورةُ بيضاء */
      clone.style.position = 'static';
      clone.style.top = '0';
      clone.style.right = 'auto';
      clone.style.zIndex = 'auto';
      /* الغلافُ والإطارُ يملآن الإطارَ كلَّه، فلا يبقى شريطٌ أبيضُ أسفلَ الصورة */
      var html = '<div xmlns="http://www.w3.org/1999/xhtml" dir="rtl" style="height:100%;margin:0">' + '<style>' + CERT_CSS + ' .cert-sheet{height:100%;box-sizing:border-box;margin:0;}</style>' + clone.outerHTML + '</div>';
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '">' + '<foreignObject x="0" y="0" width="100%" height="100%">' + html + '</foreignObject></svg>';
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas');
        c.width = w * 2;
        c.height = h * 2;
        var x = c.getContext('2d');
        x.scale(2, 2);
        x.drawImage(img, 0, 0);
        if (clone && clone.parentNode) clone.parentNode.removeChild(clone);
        cb(c);
      };
      img.onerror = function () {
        if (clone && clone.parentNode) clone.parentNode.removeChild(clone);
        cb(null);
      };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    } catch (e) {
      if (clone && clone.parentNode) clone.parentNode.removeChild(clone);
      cb(null);
    }
  }

  /* تُبقى للتوافق: تُرجع عنصرَ الشهادة (HTML) لا canvas */
  function renderCertificateCanvas(profile, data) {
    return renderCertificateHTML(profile, data);
  }

  /* ---------- التحدي اليومي ---------- */
  function getDailyChallenge() {
    var p = window.FaseehAccounts.active();
    // تحقّقُ من التحديِ المحفوظِ: إن كانت معرّفاتُ ألعابِهِ تالفةً (undefined من إصلاحِ #1) يُعادُ توليدُهُ
    var saved = p.daily.lastChallenge;
    if (saved && saved.date === todayStr() && Array.isArray(saved.gameIds) && saved.gameIds.length && saved.gameIds.every(function (g) {
      return g;
    })) return saved;
    // اختر ٣ أسئلة عشوائية من البنك
    var picks = [];
    /* ١٦٦: في مستوى الأطفالِ كانتِ القائمةُ أقسامَ الكبارِ فلا يجدُ الطفلُ سؤالًا واحدًا
       («تعذّر تحميلُ أسئلةِ اليوم»). الآنَ تُبنى من أقسامِ مستواه. */
    var isKids = false;
    try {
      var _br = window.FaseehBankRemote;
      isKids = (_br && _br.currentLevel ? String(_br.currentLevel()) : '') === 'أطفال';
      if (!isKids) {
        var _a = window.FaseehAccounts && FaseehAccounts.active ? FaseehAccounts.active() : null;
        if (_a && _a.ageTier === 'tkids') isKids = true;
      }
    } catch (e0) {}
    var games = isKids ? ['kid_wt', 'kid_sl', 'kid_gr', 'kid_im', 'kid_rd']
      : ['furuq', 'irab', 'sarf', 'balagha', 'arud', 'imla', 'usul', 'derive', 'nazm'];
    var FQF = window.FaseehQuestionFactory;
    var rng = Math.random() * 1e9 | 0;
    var guard = 0;
    while (picks.length < 3 && guard < 200) {
      guard++;
      var g = games[(rng + guard) % games.length];
      var pool = FQF.buildPool(g).filter(function (q) {
        return q.kind === 'mcq' && Array.isArray(q.options);
      });
      if (pool.length) picks.push({
        q: pool[(rng + guard * 97) % pool.length],
        game: g
      });
    }
    // معرّفُ اللعبةِ من حلقةِ الاختيارِ نفسِها — صفوفُ البنكِ لا تحملُ حقلَ game (إصلاحُ #1 الحرج)
    var chal = {
      date: todayStr(),
      questions: picks.map(function (x) {
        return x.q.id;
      }),
      gameIds: picks.map(function (x) {
        return x.game;
      }),
      done: false,
      score: 0
    };
    p.daily.lastChallenge = chal;
    window.FaseehAccounts.update(function () {});
    return chal;
  }
  function recordDaily(score) {
    var p = window.FaseehAccounts.active();
    var last = p.daily.lastDate;
    if (last === todayStr()) {
      p.daily.streak = p.daily.streak;
    } else {
      var y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      p.daily.streak = last === y ? p.daily.streak + 1 : 1;
      p.daily.lastDate = todayStr();
    }
    /* ٢٢٣: «أفضل سلسلة» ما كانت تتحدّثُ مع أوّلِ سلسلةٍ فتبقى ٠ — تُشتَقُّ من السلسلةِ بعد كلِّ زيادة */
    try {
      if (!p.stats) p.stats = {};
      var _bs = Number(p.stats.bestStreak) || 0;
      if ((Number(p.daily.streak) || 0) > _bs) p.stats.bestStreak = Number(p.daily.streak) || 0;
    } catch (e) {}
    /* ١٠٩: أسئلةُ التحدّي اليوميِّ كانت لا تُحتسَبُ في العدّادِ المحلّيِّ فتبقى «الأسئلة ٠» */
    try {
      if (window.FaseehLocalStats) {
        var ch = p.daily.lastChallenge;
        var total = ch && ch.questions && ch.questions.length ? ch.questions.length : 3;
        var okn = Math.max(0, Math.min(total, Number(score) || 0));
        var sec = ch && ch.gameIds && ch.gameIds[0] ? ch.gameIds[0] : 'mix';
        for (var i = 0; i < total; i++) FaseehLocalStats.answer(sec, i < okn);
      }
    } catch (e) {}
    // قد يكونُ التحدي مُسِحَ أو لم يُبنَ (حسابٌ جديد) — لا NPE
    if (p.daily.lastChallenge) {
      p.daily.lastChallenge.done = true;
      p.daily.lastChallenge.score = score;
    }
    window.FaseehAccounts.update(function () {});
    return p.daily.streak;
  }

  /* ---------- الإملاء الصوتي ---------- */
  var DICTATION_WORDS = ['العِلْمُ', 'الْمَعْرِفَةُ', 'الْحِكْمَةُ', 'الْبَيَانُ', 'الْفَصَاحَةُ', 'الْبَلَاغَةُ', 'النَّحْوُ', 'الصَّرْفُ', 'الْمُشْتَقُّ', 'الْجُمْلَةُ', 'الْمُبْتَدَأُ', 'الْخَبَرُ', 'الْفَاعِلُ', 'الْمَفْعُولُ', 'الْمَضَافُ', 'الْمَجْرُورُ', 'الرَّسْتُ', 'الطَّوِيلُ', 'الْبَسِيطُ', 'الْكَامِلُ', 'الْوَافِرُ', 'الرَّجَزُ', 'الْمُتَقَارِبُ', 'الِاسْتِعَارَةُ', 'التَّشْبِيهُ', 'الطِّبَاقُ', 'الْجِنَاسُ', 'الْكِنَايَةُ', 'الْمَجَازُ', 'قَرَأَ', 'كَتَبَ', 'عَلِمَ', 'حَفِظَ', 'فَهِمَ', 'نَظَرَ', 'ذَهَبَ', 'رَجَعَ'];
  var DICTATION_SENTENCES = ['الْعِلْمُ نُورٌ يَهْدِي صَاحِبَهُ.', 'الْبَيَانُ زِينَةُ الْكَلَامِ.', 'رَتَّلِ الْقُرْآنَ تَرْتِيلًا.', 'أَحْسِنْ إِلَى مَنْ صَنَعْتَ إِلَيْهِ.', 'الصَّبْرُ مِفْتَاحُ الْفَرَجِ.'];

  /* ---------- لوحة الصدارة ---------- */
  function localLeaderboard() {
    var store = window.FaseehAccounts;
    return store.list().map(function (p) {
      return {
        name: p.name,
        avatar: p.avatar,
        score: store.get(p.id).stats.xp + store.get(p.id).stats.blitzBest * 5,
        streak: store.get(p.id).stats.bestStreak
      };
    }).sort(function (a, b) {
      return b.score - a.score;
    });
  }
  window.FaseehExtras = {
    renderCertificateHTML: renderCertificateHTML,
    certificateToCanvas: certificateToCanvas,
    STORIES: STORIES,
    DICTATION_WORDS: DICTATION_WORDS,
    DICTATION_SENTENCES: DICTATION_SENTENCES,
    esc: esc,
    todayStr: todayStr,
    speak: speak,
    getDailyChallenge: getDailyChallenge,
    recordDaily: recordDaily,
    renderCertificateCanvas: renderCertificateCanvas,
    localLeaderboard: localLeaderboard,
    // درجات/مراتب مشتركة
    RANKS: window.FaseehRankLadder && window.FaseehRankLadder.length ? window.FaseehRankLadder.map(function (r) {
      return {
        min: r.min,
        title: r.title,
        icon: r.icon
      };
    }) : [{
      min: 0,
      title: 'مقام الأَلِف'
    }],
    rankFor: function rankFor(correct) {
      var cur = this.RANKS[0];
      var _iterator = _createForOfIteratorHelper(this.RANKS),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var r = _step.value;
          if (correct >= r.min) cur = r;
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return cur.title;
    }
  };
})();
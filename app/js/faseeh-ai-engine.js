/* ============================================================
   محرك «فصيح» للذكاء الاصطناعي اللغوي المدمج (Faseeh On-Device AI v3.0)
   يعمل محليًّا بالكامل داخل التطبيق دون حاجة للإنترنت:
   1. الشبكة العصبية اللغوية (Neural Register & Intent MLP)
   2. المحلل الصرفي ومستخرج الجذور والأوزان والإعلال (SarfEngine)
   3. المحرك النحوي والمعرب الآلي وكاشف اللحن (NahwEngine)
   4. محوّل اللهجات التركيبي والصرفي (DialectTransformer)
   5. محرك المحاذاة الصوتية ومخارج الحروف (PhoneticsEngine)
   6. المعلم الذكي المحاور ذو الذاكرة التكيفية (HiwarTutor)
   ============================================================ */

(function(){
  'use strict';

  const CORPUS = window.FASEEH_CORPUS || {};
  /* النموذجُ العصبيُّ يُحمَّلُ بعدَ أولِ رسمٍ (5.16): نقرأُه وقتَ الاستخدامِ لا وقتَ التحميل،
     فإن لم يصلْ بعدُ سلكنا المسارَ البديلَ كما كان يفعلُ لو غابَ النموذجُ أصلًا */
  function neural(){ return (typeof window !== 'undefined' && window.FASEEH_NEURAL) || null; }

  function normAr(t){
    return String(t || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/[^\u0621-\u064A\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function stripHarakatKeepLetters(t){
    return String(t || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[^\u0621-\u064A\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // FNV-1a 32-bit مطابق تمامًا لتدريب بايثون
  function fnv1a(str, mod){
    let h = 2166136261 >>> 0;
    for(let i = 0; i < str.length; i++){
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h % mod;
  }

  /* ==========================================================
     1. الشبكة العصبية المحلية (Sparse MLP Forward Pass < 0.2ms)
     ========================================================== */
  const NeuralCore = {
    predict(text){
      const NEURAL = neural();
      if(!NEURAL || !NEURAL.W1){
        return { fushaProb: 0.75, intent: 'daily_life', confidence: 0.5 };
      }
      const dim = NEURAL.dim;
      const hidden = NEURAL.hidden;
      const clean = normAr(text);
      if(!clean) return { fushaProb: 0.5, intent: 'greeting', confidence: 0.5 };

      // استخراج متناثر (Sparse Map) لسرعة فائقة
      const feats = new Map();
      const addFeat = (key, val) => {
        const idx = fnv1a(key, dim);
        feats.set(idx, (feats.get(idx) || 0) + val);
      };

      const s = '^' + clean + '$';
      for(const n of [2, 3, 4]){
        for(let i = 0; i <= s.length - n; i++){
          addFeat('c:' + s.slice(i, i + n), 1.0);
        }
      }
      const words = clean.split(' ').filter(Boolean);
      for(const w of words){
        addFeat('w:' + w, 1.8);
        if(w.length >= 3){
          addFeat('p:' + w.slice(0, 2), 0.9);
          addFeat('s:' + w.slice(-2), 0.9);
        }
      }

      let normSq = 0;
      feats.forEach(v => { normSq += v * v; });
      const invNorm = normSq > 0 ? 1.0 / Math.sqrt(normSq) : 1.0;

      // الطبقة الخفية H1 = ReLU(X * W1 + b1)
      const H1 = new Float32Array(hidden);
      for(let j = 0; j < hidden; j++) H1[j] = NEURAL.b1[j];

      feats.forEach((rawVal, idx) => {
        const val = rawVal * invNorm;
        const row = NEURAL.W1[idx];
        for(let j = 0; j < hidden; j++){
          H1[j] += val * row[j];
        }
      });

      for(let j = 0; j < hidden; j++){
        if(H1[j] < 0) H1[j] = 0;
      }

      // مخرج الفصاحة (Register Sigmoid)
      let regLogit = NEURAL.b_reg;
      for(let j = 0; j < hidden; j++) regLogit += H1[j] * NEURAL.W_reg[j];
      const fushaProb = 1.0 / (1.0 + Math.exp(-regLogit));

      // مخرج القصد الدلالي (Intent Softmax)
      const numIntents = NEURAL.intents.length;
      const logits = new Float32Array(numIntents);
      let maxL = -1e9;
      for(let k = 0; k < numIntents; k++){
        let sum = NEURAL.b_int[k];
        for(let j = 0; j < hidden; j++) sum += H1[j] * NEURAL.W_int[j][k];
        logits[k] = sum;
        if(sum > maxL) maxL = sum;
      }
      let expSum = 0;
      let bestK = 0, bestP = -1;
      for(let k = 0; k < numIntents; k++){
        logits[k] = Math.exp(logits[k] - maxL);
        expSum += logits[k];
      }
      for(let k = 0; k < numIntents; k++){
        const p = logits[k] / (expSum || 1);
        if(p > bestP){ bestP = p; bestK = k; }
      }

      return {
        fushaProb,
        intent: NEURAL.intents[bestK],
        confidence: bestP
      };
    }
  };

  /* ==========================================================
     2. المحلل الصرفي ومستخرج الجذور والأوزان والإعلال (SarfEngine)
     ========================================================== */
  const SPECIAL_SARF = {
    'ق':       {word:'قِ', root:'و - ق - ي', wazn:'عِ', type:'فعل أمر مبني على حذف حرف العلّة', ilal:'حُذفت فاؤه (الواو) كحذفها في المضارع «يَقِي»، وحُذفت لامه (الياء) للبناء على حذف حرف العلّة، فبقي حرفٌ واحدٌ هو عين الكلمة!'},
    'ع':       {word:'عِ', root:'و - ع - ي', wazn:'عِ', type:'فعل أمر من اللفيف المفروق (وعى)', ilal:'حُذفت الواو والياء فبقيت العين مكسورةً على وزن «عِ».'},
    'ف':       {word:'فِ', root:'و - ف - ي', wazn:'عِ', type:'فعل أمر من اللفيف المفروق (وفى)', ilal:'حُذفت فاء الكلمة ولامها فوزنُه الصرفي «عِ».'},
    'صله':     {word:'صِلَةٌ', root:'و - ص - ل', wazn:'عِلَةٌ', type:'مصدر قياسي للمثال الواوي', ilal:'أصلها «وِصْلٌ»، حُذفت فاء الكلمة (الواو) وعُوِّضت عنها تاء التأنيث في آخره فوزنها «عِلَة».'},
    'سمه':     {word:'سِمَةٌ', root:'و - س - م', wazn:'عِلَةٌ', type:'مصدر محذوف الفاء معوَّض التاء', ilal:'حُذفت الواو الأولى من (وسم) وعُوِّضت بالتاء المربوطة، فوزنها «عِلَة».'},
    'هبه':     {word:'هِبَةٌ', root:'و - ه - ب', wazn:'عِلَةٌ', type:'مصدر محذوف الفاء', ilal:'حُذفت الواو من أوله وعُوِّض عنها بالتاء في آخره.'},
    'ثقه':     {word:'ثِقَةٌ', root:'و - ث - ق', wazn:'عِلَةٌ', type:'مصدر محذوف الفاء', ilal:'أصلها (وِثْق)، حُذفت الواو وعُوِّضت التاء فصارت على وزن «عِلَة».'},
    'اتصل':    {word:'اتَّصَلَ', root:'و - ص - ل', wazn:'افْتَعَلَ', type:'فعل ماضٍ خماسي مزيد بالهمزة والتاء', ilal:'إبدالٌ صرفي: أصلها «اوْتَصَلَ»، أُبدلت الواو تاءً ثم أُدغمت في تاء الافتعال فصارت «اتَّصَلَ»!'},
    'اتصال':   {word:'اتِّصَالٌ', root:'و - ص - ل', wazn:'افْتِعَالٌ', type:'مصدر قياسي للخماسي', ilal:'أصلها «اوْتِصَال»، أُبدلت الواو تاءً وأُدغمت في تاء الافتعال.'},
    'اتحد':    {word:'اتَّحَدَ', root:'و - ح - د', wazn:'افْتَعَلَ', type:'فعل خماسي مزيد', ilal:'أصلها «اوْتَحَدَ»، أُبدلت الواو تاءً وأُدغمت في تاء الافتعال.'},
    'اتحاد':   {word:'اتِّحَادٌ', root:'و - ح - د', wazn:'افْتِعَالٌ', type:'مصدر خماسي', ilal:'أُبدلت فاء الكلمة (الواو) تاءً وأُدغمت في تاء الافتعال.'},
    'اتفق':    {word:'اتَّفَقَ', root:'و - ف - ق', wazn:'افْتَعَلَ', type:'فعل خماسي مزيد', ilal:'أصلها «اوْتَفَقَ» من الوفاق، أُبدلت الواو تاءً وأُدغمت.'},
    'اتقي':    {word:'اتَّقَى', root:'و - ق - ي', wazn:'افْتَعَلَ', type:'فعل خماسي من اللفيف المفروق', ilal:'أصلها «اوْتَقَيَ»؛ أُبدلت الواو تاءً وأُدغمت، وقُلبت الياء ألفًا لتحرّكها وانفتاح ما قبلها.'},
    'اضطرب':   {word:'اضْطَرَبَ', root:'ض - ر - ب', wazn:'افْتَعَلَ', type:'فعل خماسي مزيد', ilal:'إبدال تاء الافتعال طاءً! أصلها «اضْتَرَبَ»، ولَمّا وقعت التاء بعد حرف إطباق (الضاد) أُبدلت طاءً لتجانس التفخيم.'},
    'اضطراب':  {word:'اضْطِرَابٌ', root:'ض - ر - ب', wazn:'افْتِعَالٌ', type:'مصدر خماسي', ilal:'أُبدلت تاء الافتعال طاءً لوقوعها إثر الضاد المطبقة، ويبقى الميزان الصرفي «افْتِعَال» على الأصل!'},
    'اصطبر':   {word:'اصْطَبَرَ', root:'ص - ب - ر', wazn:'افْتَعَلَ', type:'فعل خماسي مزيد', ilal:'أُبدلت تاء الافتعال طاءً بعد الصاد المطبقة، ووزنه «افْتَعَلَ».'},
    'اصطفي':   {word:'اصْطَفَى', root:'ص - ف - و', wazn:'افْتَعَلَ', type:'فعل خماسي ناقص', ilal:'أُبدلت تاء الافتعال طاءً بعد الصاد، وقُلبت الواو المتطرفة ألفًا.'},
    'مصطفي':   {word:'مُصْطَفًى', root:'ص - ف - و', wazn:'مُفْتَعَلٌ', type:'اسم مفعول من الخماسي', ilal:'فيه إبدال التاء طاءً بعد الصاد، وإعلال بالقلب في آخره.'},
    'ازدهر':   {word:'ازْدَهَرَ', root:'ز - ه - ر', wazn:'افْتَعَلَ', type:'فعل خماسي مزيد', ilal:'إبدال تاء الافتعال دالًا مجهورة لوقوعها بعد الزاي المجهورة (أصلها ازْتَهَرَ)، ووزنها «افْتَعَلَ»!'},
    'ازدحم':   {word:'ازْدَحَمَ', root:'ز - ح - م', wazn:'افْتَعَلَ', type:'فعل خماسي مزيد', ilal:'أُبدلت تاء الافتعال دالًا بعد الزاي، والميزان «افْتَعَلَ».'},
    'استقام':  {word:'اسْتَقَامَ', root:'ق - و - م', wazn:'اسْتَفْعَلَ', type:'فعل سداسي أجوف', ilal:'إعلال بالنقل والقلب: أصلها «اسْتَقْوَمَ»، نُقلت فتحة الواو إلى القاف الساكنة ثم قُلبت الواو ألفًا.'},
    'استقامه': {word:'اسْتِقَامَةٌ', root:'ق - و - م', wazn:'اسْتِفَالَةٌ (أو اسْتِفْعَلَةٌ)', type:'مصدر السداسي الأجوف', ilal:'حُذفت إحدى الألفين لالتقاء الساكنين وعُوِّض عنها بتاء التأنيث في آخره.'},
    'استطاع':  {word:'اسْتَطَاعَ', root:'ط - و - ع', wazn:'اسْتَفْعَلَ', type:'فعل سداسي أجوف', ilal:'أصلها «اسْتَطْوَعَ»، نُقلت حركة الواو إلى الطاء فقُلبت ألفًا.'},
    'قال':     {word:'قَالَ', root:'ق - و - ل', wazn:'فَعَلَ', type:'فعل ماضٍ ثلاثي أجوف واوي', ilal:'إعلال بالقلب: أصلها «قَوَلَ»، تحرّكت الواو وانفتح ما قبلها فقُلبت ألفًا.'},
    'باع':     {word:'بَاعَ', root:'ب - ي - ع', wazn:'فَعَلَ', type:'فعل ماضٍ ثلاثي أجوف يائي', ilal:'أصلها «بَيَعَ»، تحرّكت الياء وانفتح ما قبلها فقُلبت ألفًا.'},
    'قل':      {word:'قُلْ', root:'ق - و - ل', wazn:'فُلْ', type:'فعل أمر من الأجوف', ilal:'إعلال بالحذف: حُذفت عين الكلمة (الواو) لالتقاء الساكنين فصار وزنها «فُلْ»!'},
    'بع':      {word:'بِعْ', root:'ب - ي - ع', wazn:'فِلْ', type:'فعل أمر من الأجوف اليائي', ilal:'حُذفت عين الكلمة لالتقاء الساكنين فوزنها «فِلْ».'},
    'مبيع':    {word:'مَبِيعٌ', root:'ب - ي - ع', wazn:'مَفِيلٌ (أو مَفْعُلٌ)', type:'اسم مفعول من الثلاثي الأجوف', ilal:'أصلها «مَبْيُوع»، نُقلت حركة الياء إلى الباء الساكنة وحُذفت واو مفعول (عند سيبويه) لالتقاء الساكنين!'},
    'مقول':    {word:'مَقُولٌ', root:'ق - و - ل', wazn:'مَفُولٌ (أو مَفْعُلٌ)', type:'اسم مفعول من قال', ilal:'أصلها «مَقْوُول»، نُقلت ضمّة الواو إلى القاف وحُذفت إحدى الواوين لالتقاء الساكنين.'},
    'مصون':    {word:'مَصُونٌ', root:'ص - و - ن', wazn:'مَفُولٌ', type:'اسم مفعول من صان', ilal:'أصلها «مَصْوُون»، جرى فيها إعلالٌ بالنقل والحذف، ولا يُقال مَصْيُون ولا مُصان!'},
    'مدين':    {word:'مَدِينٌ', root:'د - ي - ن', wazn:'مَفِيلٌ', type:'اسم مفعول من دان يدين', ilal:'أصلها «مَدْيُون»، أُعلّت بالنقل والحذف فصارت «مَدِين».'},
    'ميزان':   {word:'مِيزَانٌ', root:'و - ز - ن', wazn:'مِفْعَالٌ', type:'اسم آلة قياسي', ilal:'إعلال بالقلب: أصلها «مِوْزَان»، سكنت الواو وانكسر ما قبلها فقُلبت ياءً!'},
    'ميعاد':   {word:'مِيعَادٌ', root:'و - ع - د', wazn:'مِفْعَالٌ', type:'اسم زمان / صيغة مفعال', ilal:'أصلها «مِوْعَاد»، قُلبت الواو الساكنة ياءً لانكسار الميم قبلها.'},
    'تراث':    {word:'تُرَاثٌ', root:'و - ر - ث', wazn:'فُعَالٌ', type:'اسم بمعنى الموروث', ilal:'إبدالٌ بديع: أصلها «وُرَاث» بالواو المضمومة، فأُبدلت فاء الكلمة (الواو) تاءً!'},
    'تقوي':    {word:'تَقْوَى', root:'و - ق - ي', wazn:'فَعْلَى', type:'اسم مصدر', ilal:'أصلها «وَقْوَى»، أُبدلت الواو الأولى تاءً تمييزًا بين الاسم والصفة (كزيارة وتُخَمة).'},
    'تخمه':    {word:'تُخَمَةٌ', root:'و - خ - م', wazn:'فُعَلَةٌ', type:'اسم من الوَخامة', ilal:'أصلها «وُخَمَة»، أُبدلت الواو تاءً.'},
    'اشياء':   {word:'أَشْيَاءُ', root:'ش - ي - أ', wazn:'لَفْعَاءُ', type:'اسم جمع ممنوع من الصرف', ilal:'عند الخليل وسيبويه: أصلها «شَيْئَاء» على فَعْلاء، فتقدّمت لام الكلمة (الهمزة) على الفاء (قلب مكاني) فصارت «أَشْيَاء» على وزن «لَفْعَاء» ولذلك مُنعت من الصرف!'},
    'جاه':     {word:'جَاهٌ', root:'و - ج - ه', wazn:'عَفْلٌ', type:'اسم ذو قلب مكاني', ilal:'من روائع القلب المكاني: أصلها «وَجْه»، تقدّمت العين (الجيم) على الفاء (الواو) فصارت «جَوَه» ثم قُلبت الواو ألفًا فصارت «جَاه» على وزن «عَفْل»!'},
    'حادي':    {word:'حَادٍ (الحَادِي)', root:'و - ح - د', wazn:'عَالِفٌ', type:'اسم فاعل ذو قلب مكاني', ilal:'مقلوبٌ من «وَاحِد»! تقدّمت الحاء (العين) على الواو (الفاء) وتأخّرت الدال إلى موضع الواو وقُلبت الواو المتطرفة ياءً، فوزنُه «عَالِف»!'},
    'اراء':    {word:'آرَاءٌ', root:'ر - أ - ي', wazn:'أَعْفَالٌ', type:'جمع تكسير ذو قلب مكاني', ilal:'جمع رأي؛ أصلها «أَرْآي»، حدث فيها قلبٌ مكاني بتقديم الهمزة (العين) على الراء (الفاء) فوزنها «أَعْفَال».'},
    'ماء':     {word:'مَاءٌ', root:'م - و - ه', wazn:'فَعَلٌ', type:'اسم ثلاثي أُعلّ وأُبدل', ilal:'أصلها «مَوَهٌ» (بدليل جمعها على أَمْواه ومِياه وتصغيرها مُوَيْه)، قُلبت الواو ألفًا ثم أُبدلت الهاء المتطرفة همزة!'},
    'سماء':    {word:'سَمَاءٌ', root:'س - م - و', wazn:'فَعَالٌ', type:'اسم ممدود منقلب الهمزة', ilal:'أصلها «سَمَاوٌ» من السُّمُوّ، تطرّفت الواو بعد ألفٍ زائدة فقُلبت همزة.'},
    'بناء':    {word:'بِنَاءٌ', root:'ب - ن - ي', wazn:'فِعَالٌ', type:'مصدر / اسم ممدود منقلب الهمزة', ilal:'أصلها «بِنَايٌ» من بنى يبني، تطرّفت الياء إثر ألفٍ زائدة فقُلبت همزة.'},
    'صحراء':   {word:'صَحْرَاءُ', root:'ص - ح - ر', wazn:'فَعْلَاءُ', type:'اسم مختوم بألف التأنيث الممدودة (ممنوع من الصرف)', ilal:'همزتُه زائدة للتأنيث؛ ولذا تُقلب واوًا عند التثنية والنسب فنقول: «صَحْرَاوَان، صَحْرَاوِيّ»!'},
    'مستشفي':  {word:'مُسْتَشْفًى', root:'ش - ف - ي', wazn:'مُسْتَفْعَلٌ', type:'اسم مكان من السداسي (استشفى)', ilal:'قُلبت الياء المتطرفة ألفًا لتحرّكها وانفتاح ما قبلها، ويُنوَّن بتنوين التمكين.'}
  };

  // قوالب الميزان الصرفي القياسية (مرتبة من الأطول إلى الأقصر)
  const MORPH_PATTERNS = [
    {re:/^است(.)(.)(.)ت?$/, wazn:'اسْتَفْعَلَ', type:'فعل ماضٍ سداسي مزيد بـ (ا، س، ت)'},
    {re:/^است(.)(.)ا(.)$/, wazn:'اسْتِفْعَالٌ', type:'مصدر قياسي للفعل السداسي'},
    {re:/^مست(.)(.)(.)$/, wazn:'مُسْتَفْعِلٌ / مُسْتَفْعَلٌ', type:'اسم فاعل أو مفعول من السداسي'},
    {re:/^ا(.)ت(.)(.)ت?$/, wazn:'افْتَعَلَ', type:'فعل ماضٍ خماسي مزيد بالهمزة والتاء'},
    {re:/^ا(.)ت(.)ا(.)$/, wazn:'افْتِعَالٌ', type:'مصدر قياسي للخماسي (افتعل)'},
    {re:/^م(.)ت(.)(.)$/, wazn:'مُفْتَعِلٌ / مُفْتَعَلٌ', type:'مشتق (اسم فاعل/مفعول) من الخماسي'},
    {re:/^ان(.)(.)(.)$/, wazn:'انْفَعَلَ', type:'فعل ماضٍ خماسي يفيد المطاوعة'},
    {re:/^ان(.)(.)ا(.)$/, wazn:'انْفِعَالٌ', type:'مصدر خماسي قياسي'},
    {re:/^من(.)(.)(.)$/, wazn:'مُنْفَعِلٌ', type:'اسم فاعل من (انفعل)'},
    {re:/^ت(.)ا(.)(.)$/, wazn:'تَفَاعَلَ / تَفَاعُلٌ', type:'فعل أو مصدر خماسي يفيد المشاركة أو التدرّج'},
    {re:/^مت(.)ا(.)(.)$/, wazn:'مُتَفَاعِلٌ', type:'اسم فاعل من (تفاعل)'},
    {re:/^م(.)ا(.)له$/, wazn:'مُفَاعَلَةٌ', type:'مصدر قياسي للرباعي (فاعل)'},
    {re:/^ت(.)(.)ي(.)$/, wazn:'تَفْعِيلٌ', type:'مصدر قياسي للرباعي المضعّف العين (فعَّل)'},
    {re:/^ا(.)(.)ا(.)$/, wazn:'إِفْعَالٌ / أَفْعَالٌ', type:'مصدر رباعي (إفعال) أو جمع تكسير قِلّة (أفعال)'},
    {re:/^م(.)ا(.)ي(.)$/, wazn:'مَفَاعِيلُ', type:'صيغة منتهى الجموع (ممنوع من الصرف)'},
    {re:/^م(.)ا(.)(.)$/, wazn:'مَفَاعِلُ / مُفَاعِلٌ', type:'صيغة منتهى الجموع أو اسم فاعل من (فاعل)'},
    {re:/^(.)وا(.)(.)$/, wazn:'فَوَاعِلُ', type:'صيغة منتهى الجموع (ممنوع من الصرف)'},
    {re:/^(.)(.)ا[يئ](.)$/, wazn:'فَعَائِلُ', type:'صيغة منتهى الجموع (ممنوع من الصرف)'},
    {re:/^م(.)(.)ول$/, wazn:'مَفْعُولٌ', type:'اسم مفعول قياسي من الفعل الثلاثي'},
    {re:/^م(.)(.)ال$/, wazn:'مِفْعَالٌ', type:'صيغة مبالغة أو اسم آلة قياسي'},
    {re:/^(.)ا(.)(.)$/, wazn:'فَاعِلٌ / فَاعَلَ', type:'اسم فاعل من الثلاثي (أو فعل رباعي مشاركة)'},
    {re:/^(.)(.)ي(.)$/, wazn:'فَعِيلٌ', type:'صفة مشبّهة أو صيغة مبالغة'},
    {re:/^(.)(.)ول$/, wazn:'فَعُولٌ / فُعُولٌ', type:'صيغة مبالغة (بفتح الفاء) أو جمع تكسير/مصدر (بضمّها)'},
    {re:/^م(.)(.)له$/, wazn:'مَفْعَلَةٌ / مِفْعَلَةٌ', type:'اسم مكان ذو كثرة أو اسم آلة'},
    {re:/^م(.)(.)(.)$/, wazn:'مَفْعَلٌ / مِفْعَلٌ / مُفْعِلٌ', type:'اسم زمان/مكان، أو اسم آلة، أو اسم فاعل رباعي'},
    {re:/^ا(.)(.)(.)$/, wazn:'أَفْعَلُ / أَفْعَلَ', type:'اسم تفضيل/صفة (ممنوع من الصرف) أو فعل رباعي متعدٍّ بالهمزة'},
    {re:/^يست(.)(.)(.)$/, wazn:'يَسْتَفْعِلُ', type:'فعل مضارع سداسي'},
    {re:/^ي(.)ت(.)(.)$/, wazn:'يَفْتَعِلُ', type:'فعل مضارع خماسي'},
    {re:/^يت(.)ا(.)(.)$/, wazn:'يَتَفَاعَلُ', type:'فعل مضارع خماسي للمشاركة'},
    {re:/^[يتنأ](.)(.)(.)$/, wazn:'يَفْعَلُ / يَفْعِلُ / يَفْعُلُ', type:'فعل مضارع ثلاثي'},
    {re:/^(.)(.)ا(.)$/, wazn:'فَعَالٌ / فِعَالٌ / فَعَّالٌ', type:'مصدر، أو جمع تكسير، أو صيغة مبالغة (فعّال)'},
    {re:/^(.)(.)(.)$/, wazn:'فَعَلَ / فَعْلٌ / فَعِلٌ', type:'ثلاثي مجرّد (أصل الاشتقاق العربي)'}
  ];

  const SarfEngine = {
    lookupRootInfo(r3){
      if(!r3) return null;
      const cleanR = r3.replace(/[\s\-]/g, '');
      const variants = [
        cleanR,
        cleanR.replace(/ا/g, 'أ'),
        cleanR.replace(/ا/g, 'و'),
        cleanR.replace(/ا/g, 'ي')
      ];
      const NEURAL = neural();   // وقتَ الاستخدامِ لأنّ النموذجَ يصلُ متأخّرًا (5.16)
      for(const v of variants){
        if(CORPUS.ROOTS_DB && CORPUS.ROOTS_DB[v]) return CORPUS.ROOTS_DB[v];
        if(NEURAL && NEURAL.EXTENDED_ROOTS && NEURAL.EXTENDED_ROOTS[v]){
          return {
            root: v.split('').join(' - '),
            origin: NEURAL.EXTENDED_ROOTS[v],
            bab: 'ثلاثي أصيل في معاجم العربية'
          };
        }
      }
      return null;
    },

    stripAffixes(rawWord){
      let w = normAr(rawWord).split(' ')[0] || '';
      const orig = w;
      let prefix = '', suffix = '';

      const prefixes = ['وال','فال','بال','كال','لل','ال','وس','فس','س'];
      for(const p of prefixes){
        if(w.startsWith(p) && w.length - p.length >= 3){
          prefix = p;
          w = w.slice(p.length);
          break;
        }
      }
      if(!prefix && (w.startsWith('و') || w.startsWith('ف') || w.startsWith('ب') || w.startsWith('ل')) && w.length >= 5){
        prefix = w[0];
        w = w.slice(1);
      }

      const suffixes = ['كموها','هما','كم','هم','هن','ها','نا','ني','ون','ين','ات','ان','تان','تين'];
      for(const s of suffixes){
        if(w.endsWith(s) && w.length - s.length >= 3){
          suffix = s;
          w = w.slice(0, -s.length);
          break;
        }
      }
      if(!suffix && (w.endsWith('ه') || w.endsWith('ك') || w.endsWith('ي')) && w.length >= 4){
        // لا نحذف التاء المربوطة إن كانت جزءًا من صيغة مثل مفعلة/استقامة إلا بعد الفحص
        if(!SPECIAL_SARF[w]){
          suffix = w.slice(-1);
          w = w.slice(0, -1);
        }
      }
      return { stem: w, prefix, suffix, orig };
    },

    analyzeWord(rawWord){
      const displayWord = String(rawWord || '').trim().replace(/[،؛؟.!«»"()]/g, '');
      const fullNorm = normAr(displayWord);
      if(!fullNorm) return null;

      // فحص الكلمات الخاصة ذات الإعلال والإبدال والقلب أولًا (سواء مع أل أو بدونها)
      const bareNoAl = fullNorm.startsWith('ال') && fullNorm.length > 3 ? fullNorm.slice(2) : fullNorm;
      if(SPECIAL_SARF[fullNorm] || SPECIAL_SARF[bareNoAl]){
        const sp = SPECIAL_SARF[fullNorm] || SPECIAL_SARF[bareNoAl];
        const rootKey = sp.root.replace(/[\s\-]/g, '');
        const rootInfo = this.lookupRootInfo(rootKey);
        return {
          word: displayWord,
          stem: sp.word,
          root: sp.root,
          wazn: sp.wazn,
          type: sp.type,
          ilal: sp.ilal,
          originMeaning: rootInfo ? rootInfo.origin : 'أصلٌ عربيّ فصيح يدور معناه حول دلالة مادّته المعجمية.',
          derivatives: rootInfo && rootInfo.derivatives ? rootInfo.derivatives : null
        };
      }

      const { stem, prefix, suffix } = this.stripAffixes(displayWord);
      if(SPECIAL_SARF[stem]){
        const sp = SPECIAL_SARF[stem];
        const rootKey = sp.root.replace(/[\s\-]/g, '');
        const rootInfo = this.lookupRootInfo(rootKey);
        return {
          word: displayWord,
          stem: sp.word,
          affixes: (prefix ? `سابقة (${prefix}) ` : '') + (suffix ? `لاحقة (${suffix})` : ''),
          root: sp.root,
          wazn: sp.wazn,
          type: sp.type,
          ilal: sp.ilal,
          originMeaning: rootInfo ? rootInfo.origin : ''
        };
      }

      for(const pat of MORPH_PATTERNS){
        const m = stem.match(pat.re);
        if(m && m.length >= 4){
          let r1 = m[1], r2 = m[2], r3 = m[3];
          // معالجة الأجوف والناقص المحتمل
          let ilalNote = 'كلمة سالمة الأصول جارية على القياس الصرفي المطّرد.';
          if(r2 === 'ا'){
            const tryW = this.lookupRootInfo(r1 + 'و' + r3);
            const tryY = this.lookupRootInfo(r1 + 'ي' + r3);
            if(tryW){ r2 = 'و'; ilalNote = 'إعلال بالقلب: أصل الألف واوٌ تحرّكت وانفتح ما قبلها فقُلبت ألفًا.'; }
            else if(tryY){ r2 = 'ي'; ilalNote = 'إعلال بالقلب: أصل الألف ياءٌ تحرّكت وانفتح ما قبلها فقُلبت ألفًا.'; }
          }
          if(r3 === 'ا' || r3 === 'ي'){
            const tryW = this.lookupRootInfo(r1 + r2 + 'و');
            if(tryW && r3 === 'ا'){ r3 = 'و'; ilalNote = 'إعلال بالقلب في لام الكلمة المعتلّة.'; }
          }
          const rKey = r1 + r2 + r3;
          const rInfo = this.lookupRootInfo(rKey);
          return {
            word: displayWord,
            stem,
            affixes: (prefix || suffix) ? [prefix && `سابقة: «${prefix}»`, suffix && `لاحقة: «${suffix}»`].filter(Boolean).join(' • ') : 'مجرّدة من السوابق واللواحق الإعرابية',
            root: `${r1} - ${r2} - ${r3}`,
            wazn: pat.wazn,
            type: pat.type,
            ilal: ilalNote,
            originMeaning: rInfo ? rInfo.origin : 'جذرٌ عربيّ ثلاثيّ تتفرّع منه المشتقات القياسية على سَنَن العرب.',
            derivatives: rInfo && rInfo.derivatives ? rInfo.derivatives : null
          };
        }
      }

      // احتياطي للرباعي والأسماء المبنية والحروف
      const particles = {
        'في':'حرف جرّ مبني على السكون يفيد الظرفية المكانية أو الزمانية.',
        'من':'حرف جرّ مبني على السكون يفيد ابتداء الغاية أو التبعيض أو البيان.',
        'الي':'حرف جرّ مبني على السكون يفيد انتهاء الغاية.',
        'علي':'حرف جرّ مبني على السكون يفيد الاستعلاء الحقيقي أو المجازي.',
        'عن':'حرف جرّ مبني على السكون يفيد المجاوزة والبدلية.',
        'ان':'حرفٌ ناسخ مشبّه بالفعل (إنّ/أنّ) أو حرف مصدري ونصب (أنْ) أو حرف شرط جازم (إنْ) بحسب ضبطه وسياقه.',
        'كان':'فعلٌ ماضٍ ناقص ناسخ من الجذر (ك - و - ن)، يرفع المبتدأ اسمًا له وينصب الخبر.',
        'لم':'حرفُ نفيٍ وجزمٍ وقلبٍ يختصّ بالفعل المضارع فيقلب زمنه إلى الماضي.',
        'لن':'حرفُ نفيٍ ونصبٍ واستقبالٍ يختصّ بالفعل المضارع.',
        'قد':'حرف تحقيقٍ مع الماضي، وتقليلٍ أو توقّعٍ مع المضارع.',
        'لا':'ترد نافيةً للجنس، أو ناهيةً جازمة، أو عاطفة، أو نافيةً للفعل بحسب السياق.',
        'ما':'ترد استفهاميةً، أو موصولةً، أو شرطيةً جازمة، أو تعجبيةً، أو نافيةً حجازية عاملة عمل ليس!'
      };
      if(particles[fullNorm]){
        return {
          word: displayWord,
          stem: displayWord,
          root: 'حرف / أداة معنًى (لا يدخله التصريف)',
          wazn: 'مبنيّ على حركته السماعية',
          type: 'من حروف المعاني وأدوات الربط والإسناد',
          ilal: particles[fullNorm],
          originMeaning: 'حروف المعاني وأسماء الإشارة والموصولات مبنيّةٌ لا يدخلها الميزان الصرفي عند جمهور الصرفيين.'
        };
      }

      const rGuess = stem.slice(0, 4).split('').join(' - ');
      const rInfo = this.lookupRootInfo(stem.slice(0, 4));
      return {
        word: displayWord,
        stem,
        root: rGuess,
        wazn: stem.length === 4 ? 'فَعْلَلَ / فَعْلَلٌ (رباعي)' : 'صيغة اسمية معرَبة',
        type: stem.length === 4 ? 'مجرّد رباعي أو ملحق به' : 'اسم معرَب متصرّف',
        ilal: 'تُردّ حروف الزيادة (سألتمونيها) لمعرفة موضعه في المعجم.',
        originMeaning: rInfo ? rInfo.origin : 'لفظٌ يجري على أقيسة العربية في الإعراب والاشتقاق.'
      };
    }
  };

  /* ==========================================================
     3. المحرك النحوي والمعرب الآلي وكاشف اللحن (NahwEngine)
     ========================================================== */
  const INNA_SISTERS = new Set(['ان','كأن','كانما','لكن','ليت','لعل']);
  const KANA_SISTERS = new Set(['كان','اصبح','اضحي','امسي','ظل','بات','صار','ليس','مازال','مابرح']);
  const HARF_JARR    = new Set(['من','الي','عن','علي','في','رب','حتي','منذ','مذ']);
  const JAWZIM       = new Set(['لم','لما']);
  const NAWASIB      = new Set(['لن','كي','لكي']);

  const NahwEngine = {
    // كشف الأخطاء النحوية والصرفية والأسلوبية في جملة المستخدم
    detectSyntaxAndStyleErrors(text){
      const clean = ' ' + normAr(text) + ' ';
      const findings = [];

      // 1. فحص موسوعة اللحن النحوي والأسلوبي
      if(CORPUS.LAHN_RULES){
        for(const rule of CORPUS.LAHN_RULES){
          if(clean.includes(' ' + normAr(rule.pattern).trim()) || clean.includes(normAr(rule.pattern))){
            findings.push({
              said: rule.bad,
              fusha: rule.good,
              science: rule.science,
              why: rule.why
            });
          }
        }
      }

      // 2. فحص علامات الإعراب الفرعية بالتحليل التركيبي الحيّ (جمع المذكر السالم، الأسماء الخمسة، الأفعال الخمسة)
      const tokens = normAr(text).split(' ').filter(Boolean);
      for(let i = 0; i < tokens.length - 1; i++){
        const cur = tokens[i], nxt = tokens[i + 1];
        // أداةُ النسخِ الأصليةُ تُحفظُ في التصحيحِ — لا تُستبدَلُ بـ«إنَّ» دائمًا (تدقيقُ #9)
        const SISTER_LABEL = { 'ان': 'إنَّ', 'لكن': 'لكنَّ', 'ليت': 'ليتَ', 'لعل': 'لعلَّ' };
        const sisterOut = SISTER_LABEL[cur] || 'إنَّ';

        // إنّ + جمع مذكر سالم بالواو أو اسم من الأسماء الخمسة بالواو
        if((cur === 'ان' || cur === 'لكن' || cur === 'ليت' || cur === 'لعل') && nxt.length >= 5){
          if(nxt.endsWith('ون') && !['عيون','فنون','ظنون','سنون','قرون','شؤون','كون','لون','عون'].includes(nxt)){
            const fixed = nxt.slice(0, -2) + 'ين';
            findings.push({
              said: cur + ' ' + nxt,
              fusha: sisterOut + ' ' + fixed,
              science: 'النحو (نصب اسم إنّ بالياء)',
              why: `اسم «${cur}» منصوب، وجمع المذكر السالم يُنصب بالياء نيابةً عن الفتحة فنقول: «${fixed}»!`
            });
          }
          if(['ابوك','اخوك','حموك','ذو'].includes(nxt)){
            const fixed = nxt === 'ذو' ? 'ذا' : nxt.replace('و', 'ا');
            findings.push({
              said: cur + ' ' + nxt,
              fusha: sisterOut + ' ' + fixed,
              science: 'النحو (الأسماء الخمسة)',
              why: 'الأسماء الخمسة تُنصب بالألف نيابةً عن الفتحة (وتُرفع بالواو وتُجرّ بالياء)؛ واسم «إنّ» منصوب!'
            });
          }
        }

        // كان + جمع مذكر سالم بالياء في موضع الاسم المباشر
        if(KANA_SISTERS.has(cur) && nxt.length >= 5 && nxt.startsWith('ال') && nxt.endsWith('ين') && !['المساكين','الشياطين','البساتين','القوانين','الميادين','الرياحين'].includes(nxt)){
          const fixed = nxt.slice(0, -2) + 'ون';
          findings.push({
            said: cur + ' ' + nxt,
            fusha: cur + ' ' + fixed,
            science: 'النحو (رفع اسم كان بالواو)',
            why: `اسم «${cur}» مرفوع، وجمع المذكر السالم يُرفع بالواو فنقول: «${fixed}»!`
          });
        }

        // حرف جر + جمع مذكر سالم بالواو أو اسم من الأسماء الخمسة بالواو/الألف
        if(HARF_JARR.has(cur)){
          if(nxt.length >= 5 && nxt.endsWith('ون') && !['عيون','فنون','ظنون','قرون','شؤون','كون','لون'].includes(nxt)){
            const fixed = nxt.slice(0, -2) + 'ين';
            findings.push({
              said: cur + ' ' + nxt,
              fusha: cur + ' ' + fixed,
              science: 'النحو (الجرّ بالياء)',
              why: 'الاسم المجرور إذا كان جمع مذكر سالمًا يُجرّ بالياء نيابةً عن الكسرة!'
            });
          }
          if(['ابوك','اباك','اخوك','اخاك','ذو','ذا'].includes(nxt)){
            const fixed = nxt.startsWith('ذ') ? 'ذي' : nxt.replace(/[وا]/, 'ي');
            findings.push({
              said: cur + ' ' + nxt,
              fusha: cur + ' ' + fixed,
              science: 'النحو (جرّ الأسماء الخمسة)',
              why: `الأسماء الخمسة تُجرّ بالياء بعد حرف الجرّ فنقول: «${cur} ${fixed}».`
            });
          }
        }

        // لم / لن + الأفعال الخمسة بثبوت النون (لم يذهبون ❌ -> لم يذهبوا ✅)
        if((JAWZIM.has(cur) || NAWASIB.has(cur)) && /^[يت][^\s]{2,}ون$/.test(nxt)){
          const stemV = nxt.slice(0, -2) + 'وا';
          const mode = JAWZIM.has(cur) ? 'مجزوم' : 'منصوب';
          findings.push({
            said: cur + ' ' + nxt,
            fusha: cur + ' ' + stemV,
            science: 'النحو (الأفعال الخمسة)',
            why: `الفعل المضارع «${nxt}» من الأفعال الخمسة، وهو هنا ${mode} بـ «${cur}» وعلامته حذف النون مع وضع ألف التفريق: «${stemV}»!`
          });
        }

        // لم + مضارع معتل الآخر دون حذف حرف العلة (لم يدعو / لم يرمي / لم يسعى)
        if(JAWZIM.has(cur) && ['يدعو','يرجو','يسمو','ينمو','يرمي','يمشي','يقضي','يبني','يسعي','يرضي','يخشي'].includes(nxt)){
          const shortV = nxt.slice(0, -1);
          findings.push({
            said: cur + ' ' + nxt,
            fusha: cur + ' ' + shortV,
            science: 'النحو (جزم المعتلّ الآخر)',
            why: `المضارع المعتلّ الآخر يُجزم بحذف حرف العلّة من آخره فنقول: «${cur} ${shortV}»!`
          });
        }
      }

      // تكرار كلما ... كلما
      const kullamaCount = (clean.match(/ كلما /g) || []).length;
      if(kullamaCount >= 2){
        findings.push({
          said: 'كلّما ... كلّما ...',
          fusha: 'كلّما فعلتَ كذا، حَدَثَ كذا (دون تكرار كلّما)',
          science: 'النحو وأصول التراكيب',
          why: '«كُلَّمَا» أداة شرط غير جازمة تفيد التكرار، ولا تتكرّر في جواب الشرط في فصيح العرب (قال تعالى: كلّما دخل عليها زكريا المحراب وجد عندها رزقًا).'
        });
      }

      return findings;
    },

    // إعراب آلي تفصيلي للجمل العربية
    parseSentenceIrab(rawSentence){
      const words = String(rawSentence || '').trim().replace(/[،؛؟.!«»"]/g, '').split(/\s+/).filter(Boolean);
      if(!words.length) return [];
      const norms = words.map(normAr);
      const result = [];
      let state = 'START'; // START | AFTER_INNA | INNA_ISM_DONE | AFTER_KANA | KANA_ISM_DONE | AFTER_VERB | AFTER_SUBJ | AFTER_JARR | AFTER_JAZM | AFTER_NASB

      const isLikelyVerb = (nw, idx) => {
        if(HARF_JARR.has(nw) || INNA_SISTERS.has(nw) || KANA_SISTERS.has(nw) || JAWZIM.has(nw) || NAWASIB.has(nw)) return false;
        if(nw.startsWith('ال')) return false;
        if(idx === 0 && /^(است|ان|اجت|انت|ات|ت|ي|ن|اكتب|اقر|اصبر|اعلم|ذهب|قال|خرج|جاء|فاز|كتب|قرا|سافر|نهض|اشترك|تحدث)/.test(nw) && !['العلم','الكتاب','اللغه','الصدق','الانسان','انا','انت','نحن','هو','هي'].includes(nw)) return true;
        if(/^(يست|تست|ين|يت|تت|نست)/.test(nw)) return true;
        return false;
      };

      for(let i = 0; i < words.length; i++){
        const w = words[i];
        const nw = norms[i];

        if(HARF_JARR.has(nw)){
          result.push({ word: w, irab: 'حرفُ جرٍّ مبنيٌّ لا محلَّ له من الإعراب.' });
          state = 'AFTER_JARR';
          continue;
        }
        if(state === 'AFTER_JARR'){
          const mamnu = /^(مساجد|مصابيح|مفاتيح|مدارس|قواعد|صحراء|علماء|فضلاء)$/.test(nw);
          result.push({
            word: w,
            irab: mamnu
              ? 'اسمٌ مجرورٌ بحرف الجرّ، وعلامة جرّه الفتحةُ نيابةً عن الكسرة لأنّه ممنوعٌ من الصرف (مجرد من أل والإضافة).'
              : 'اسمٌ مجرورٌ بحرف الجرّ، وعلامة جرّه الكسرة الظاهرة (أو الياء إن كان مثنًّى أو جمع مذكر سالمًا أو من الأسماء الخمسة).'
          });
          state = 'IDLE';
          continue;
        }
        if(JAWZIM.has(nw)){
          result.push({ word: w, irab: 'حرفُ نفيٍ وجزمٍ وقلبٍ مبنيٌّ على السكون لا محلَّ له من الإعراب.' });
          state = 'AFTER_JAZM';
          continue;
        }
        if(state === 'AFTER_JAZM'){
          result.push({
            word: w,
            irab: nw.endsWith('وا')
              ? 'فعلٌ مضارعٌ مجزوم، وعلامة جزمه حذفُ النون لأنّه من الأفعال الخمسة، وواو الجماعة ضميرٌ متّصل في محلّ رفع فاعل.'
              : 'فعلٌ مضارعٌ مجزوم، وعلامة جزمه السكون الظاهر (أو حذف حرف العلّة إن كان معتلّ الآخر).'
          });
          state = 'AFTER_VERB';
          continue;
        }
        if(NAWASIB.has(nw)){
          result.push({ word: w, irab: 'حرفُ نصبٍ واستقبالٍ مبنيٌّ على السكون لا محلَّ له من الإعراب.' });
          state = 'AFTER_NASB';
          continue;
        }
        if(state === 'AFTER_NASB'){
          result.push({ word: w, irab: 'فعلٌ مضارعٌ منصوب، وعلامة نصبه الفتحة الظاهرة (أو حذف النون في الأفعال الخمسة).' });
          state = 'AFTER_VERB';
          continue;
        }
        if(INNA_SISTERS.has(nw)){
          result.push({ word: w, irab: 'حرفٌ ناسخٌ مشبّهٌ بالفعل، ينصب المبتدأ ويرفع الخبر، مبنيٌّ على الفتح.' });
          state = 'AFTER_INNA';
          continue;
        }
        if(state === 'AFTER_INNA'){
          result.push({ word: w, irab: 'اسمُ الحرفِ الناسخِ منصوبٌ، وعلامة نصبه الفتحة الظاهرة (أو الياء/الألف في المعرَب بالحروف).' });
          state = 'INNA_ISM_DONE';
          continue;
        }
        if(state === 'INNA_ISM_DONE'){
          if(isLikelyVerb(nw, i)){
            result.push({ word: w, irab: 'فعلٌ مضارعٌ مرفوعٌ بالضمّة، والفاعل ضميرٌ مستتر، والجملة الفعلية في محلّ رفع خبر الحرف الناسخ!' });
            state = 'AFTER_SUBJ';
          } else {
            result.push({ word: w, irab: 'خبرُ الحرفِ الناسخِ مرفوعٌ، وعلامة رفعه الضمّة الظاهرة.' });
            state = 'IDLE';
          }
          continue;
        }
        if(KANA_SISTERS.has(nw)){
          result.push({ word: w, irab: 'فعلٌ ماضٍ ناقصٌ ناسخٌ يرفع الاسم وينصب الخبر، مبنيٌّ على الفتح.' });
          state = 'AFTER_KANA';
          continue;
        }
        if(state === 'AFTER_KANA'){
          result.push({ word: w, irab: 'اسمُ الفعلِ الناسخِ مرفوعٌ، وعلامة رفعه الضمّة الظاهرة (أو الواو في جمع المذكر السالم والأسماء الخمسة).' });
          state = 'KANA_ISM_DONE';
          continue;
        }
        if(state === 'KANA_ISM_DONE'){
          result.push({ word: w, irab: 'خبرُ الفعلِ الناسخِ منصوبٌ، وعلامة نصبه الفتحة الظاهرة.' });
          state = 'IDLE';
          continue;
        }
        if(state === 'START'){
          if(isLikelyVerb(nw, i)){
            result.push({ word: w, irab: /^(ي|ت|ن)/.test(nw) ? 'فعلٌ مضارعٌ مرفوعٌ لتجرّده من الناصب والجازم، وعلامة رفعه الضمّة.' : 'فعلٌ ماضٍ (أو أمر) مبنيٌّ في صدارة الجملة الفعلية.' });
            state = 'AFTER_VERB';
          } else {
            result.push({ word: w, irab: ['انا','انت','نحن','هو','هي','هذا','هذه','هؤلاء','من'].includes(nw)
              ? 'اسمٌ مبنيٌّ في محلِّ رفعٍ مبتدأ.'
              : 'مبتدأٌ مرفوعٌ بالابتداء، وعلامة رفعه الضمّة الظاهرة.' });
            state = 'AFTER_MUBTADA';
          }
          continue;
        }
        if(state === 'AFTER_MUBTADA'){
          if(isLikelyVerb(nw, i)){
            result.push({ word: w, irab: 'فعلٌ والفاعل مستتر، والجملة الفعلية في محلِّ رفعٍ خبرُ المبتدأ.' });
            state = 'AFTER_SUBJ';
          } else if(nw.startsWith('ال') && norms[i - 1] && norms[i - 1].startsWith('ال')){
            result.push({ word: w, irab: 'نعتٌ (صفةٌ) للمبتدأ مرفوعٌ مثله، وعلامة رفعه الضمّة.' });
          } else if(!nw.startsWith('ال') && norms[i - 1] && !norms[i - 1].startsWith('ال') && i === 1){
            result.push({ word: w, irab: 'خبرُ المبتدأ مرفوعٌ وعلامة رفعه الضمّة الظاهرة.' });
            state = 'IDLE';
          } else {
            result.push({ word: w, irab: nw.startsWith('ال') ? 'مضافٌ إليه مجرورٌ بالكسرة (إن لم يتمّ المعنى) أو خبرٌ معرَّفٌ لإفادة القصر.' : 'خبرُ المبتدأ مرفوعٌ وعلامة رفعه الضمّة الظاهرة.' });
            if(!nw.startsWith('ال')) state = 'IDLE';
          }
          continue;
        }
        if(state === 'AFTER_VERB'){
          result.push({ word: w, irab: 'فاعلٌ مرفوعٌ وعلامة رفعه الضمّة الظاهرة (أو مفعولٌ به منصوب إن كان الفاعل ضميرًا مستترًا في الفعل).' });
          state = 'AFTER_SUBJ';
          continue;
        }
        if(state === 'AFTER_SUBJ'){
          result.push({ word: w, irab: nw.startsWith('ال') && norms[i - 1] && !norms[i - 1].startsWith('ال')
            ? 'مضافٌ إليه مجرورٌ بالكسرة الظاهرة (أو مفعولٌ به منصوب بالفتحة بحسب التعدّي).'
            : 'مفعولٌ به منصوبٌ (أو حالٌ/ظرفٌ منصوبٌ متمِّمٌ لمعنى الجملة الفعلية).' });
          state = 'IDLE';
          continue;
        }

        // بقية التوابع والمكملات
        if(nw === 'و' || w === 'وَ'){
          result.push({ word: w, irab: 'واو العطف (أو الاستئناف) حرفٌ مبنيٌّ على الفتح.' });
        } else if(nw.startsWith('ال') && norms[i - 1] && !norms[i - 1].startsWith('ال')){
          result.push({ word: w, irab: 'مضافٌ إليه مجرورٌ وعلامة جرّه الكسرة الظاهرة.' });
        } else if(nw.startsWith('ال') && norms[i - 1] && norms[i - 1].startsWith('ال')){
          result.push({ word: w, irab: 'نعتٌ (صفة) تابعٌ لما قبله في إعرابه رفعًا أو نصبًا أو جرًّا.' });
        } else {
          result.push({ word: w, irab: 'فضلةٌ متمِّمةٌ للمعنى (حالٌ، أو تمييزٌ، أو نعتٌ نكرةٌ تابعٌ لمنعوته).' });
        }
      }
      return result;
    }
  };

  /* ==========================================================
     4. محوّل اللهجات الصرفي والتركيبي (DialectTransformer)
     ========================================================== */
  const VERB_STEM_MAP = {
    'روح':'ذَهَبَ', 'يروح':'يَذْهَبُ', 'اروح':'أَذْهَبُ', 'نروح':'نَذْهَبُ', 'تروح':'تَذْهَبُ',
    'شوف':'رَأَى', 'يشوف':'يَرَى', 'اشوف':'أَرَى', 'نشوف':'نَرَى', 'تشوف':'تَرَى',
    'اعرف':'أَعْلَمُ', 'يعرف':'يَعْلَمُ', 'نعرف':'نَعْلَمُ', 'تعرف':'تَعْلَمُ',
    'احب':'أُحِبُّ', 'يحب':'يُحِبُّ', 'نحب':'نُحِبُّ', 'تحب':'تُحِبُّ',
    'اقول':'أَقُولُ', 'يقول':'يَقُولُ', 'نقول':'نَقُولُ', 'تقول':'تَقُولُ',
    'اعمل':'أَفْعَلُ', 'يعمل':'يَفْعَلُ', 'نعمل':'نَفْعَلُ', 'تعمل':'تَفْعَلُ',
    'اشتغل':'أَعْمَلُ', 'يشتغل':'يَعْمَلُ', 'نشتغل':'نَعْمَلُ', 'تشتغل':'تَعْمَلُ',
    'اتكلم':'أَتَحَدَّثُ', 'يتكلم':'يَتَحَدَّثُ', 'نتكلم':'نَتَحَدَّثُ', 'تتكلم':'تَتَحَدَّثُ',
    'اتعلم':'أَتَعَلَّمُ', 'يتعلم':'يَتَعَلَّمُ', 'نتعلم':'نَتَعَلَّمُ', 'تتعلم':'تَتَعَلَّمُ',
    'افهم':'أَفْهَمُ', 'يفهم':'يَفْهَمُ', 'نفهم':'نَفْهَمُ', 'تفهم':'تَفْهَمُ',
    'اكتب':'أَكْتُبُ', 'يكتب':'يَكْتُبُ', 'نكتب':'نَكْتُبُ', 'تكتب':'تَكْتُبُ',
    'اقرا':'أَقْرَأُ', 'يقرا':'يَقْرَأُ', 'نقرا':'نَقْرَأُ', 'تقرا':'تَقْرَأُ',
    'اذاكر':'أُذَاكِرُ', 'يذاكر':'يُذَاكِرُ', 'نذاكر':'نُذَاكِرُ', 'تذاكر':'تُذَاكِرُ',
    'احاول':'أُحَاوِلُ', 'يحاول':'يُحَاوِلُ', 'نحاول':'نُحَاوِلُ', 'تحاول':'تُحَاوِلُ'
  };

  const DialectTransformer = {
    // تفكيك الأفعال العامية المركّبة صرفيًّا (مثل: مابفهمش، هنروح، بتكلم، مارحتش)
    decomposeDialectWord(rawW){
      const nw = normAr(rawW);
      if(!nw || nw.length < 2) return null;

      // 0) قاعدة بيانات اللهجات المنظّمة: المداخلُ عاليةُ الثقةِ وحدَها تُقترَحُ افتراضيًّا،
      //    والمتوسطةُ لا تُفرَضُ على المستخدم. وهي المرجعُ الأوّلُ قبل المعجم القديم.
      const DDB = (typeof window !== 'undefined') ? window.FASEEH_DIALECT_DB : null;
      if(DDB && typeof DDB.suggest === 'function'){
        const dbSug = DDB.suggest(nw);
        // مدخلٌ لا يُغيّر النصَّ (فصيحٌ بذاتِه) لا يُعدّ تصحيحًا فلا يُعرض
        if(dbSug && dbSug.fusha !== String(rawW).trim()){
          return { said: rawW, fusha: dbSug.fusha, high: dbSug.high, why: dbSug.why, conf: dbSug.conf, reg: dbSug.reg };
        }
        // للكلمة مدخلٌ في القاعدة لكنه متوسطُ الثقة: لا يُفرَضُ افتراضيًّا،
        // ولا نعودُ إلى المعجمِ القديمِ فيها (القاعدةُ هي المرجعُ، والثقةُ تُحترَم).
        if(typeof DDB.lookupAll === 'function' && DDB.lookupAll(nw).length) return null;
      }

      // 1) البحث المباشر في معجم اللهجات (مع دعم واو العطف السابقة مثل: وعايز، ومش، ودلوقتي)
      if(CORPUS.DIALECT_LEXICON && CORPUS.DIALECT_LEXICON[nw]){
        return {
          said: rawW,
          fusha: CORPUS.DIALECT_LEXICON[nw].fusha.split('/')[0].trim(),
          high: (CORPUS.DIALECT_LEXICON[nw].high || CORPUS.DIALECT_LEXICON[nw].fusha).split('/')[0].trim(),
          why: CORPUS.DIALECT_LEXICON[nw].why
        };
      }
      if(nw.startsWith('و') && nw.length >= 3){
        // واوُ العطفِ مع قاعدةِ البياناتِ الجديدةِ أولًا (وعايز ← وأريد)
        if(DDB && typeof DDB.suggest === 'function'){
          const wSug = DDB.suggest(nw.slice(1));
          if(wSug){
            return { said: rawW, fusha: 'وَ' + wSug.fusha, high: 'وَ' + wSug.high, why: wSug.why, conf: wSug.conf, reg: wSug.reg };
          }
        }
        if(CORPUS.DIALECT_LEXICON && CORPUS.DIALECT_LEXICON[nw.slice(1)]){
          const sub = CORPUS.DIALECT_LEXICON[nw.slice(1)];
          return {
            said: rawW,
            fusha: 'وَ' + sub.fusha.split('/')[0].trim(),
            high: 'وَ' + (sub.high || sub.fusha).split('/')[0].trim(),
            why: sub.why
          };
        }
      }

      // 2) نفي المضارع المركب: ما + بـ + مضارع + ش (مابحبش، مابفهمش، مابعرفش)
      let m = nw.match(/^م[ا]?ب([ايتن][^\s]{2,})ش$/);
      if(m){
        const core = m[1];
        const mapped = VERB_STEM_MAP[core] || core;
        return {
          said: rawW,
          fusha: 'لَا ' + mapped,
          high: 'لَسْتُ مِمَّنْ ' + mapped,
          why: 'فكّكَ المحركُ البنيةَ العامية (ما + بـ + الفعل + ش) وحوّلها إلى نفي المضارع الفصيح بـ «لا».'
        };
      }

      // 3) نفي الماضي أو المضارع بـ (ما ... ش): ماعرفتش، ماقلتش، مارحتش، مفهمتش
      m = nw.match(/^م[ا]?([^\s]{2,})ش$/);
      if(m){
        let core = m[1];
        if(core === 'رحت') return { said: rawW, fusha: 'لَمْ أَذْهَبْ', high: 'مَا مَضَيْتُ', why: 'حُوِّل النفي الدارج (ما...ش) إلى «لَمْ» الجازمة مع الفعل الفصيح.' };
        if(core === 'قلتش' || core === 'قلت') return { said: rawW, fusha: 'لَمْ أَقُلْ', high: 'مَا تَفَوَّهْتُ', why: 'نفي الماضي القريب بـ «لم أقلْ» مع جزم الأجوف بالسكون وحذف الواو.' };
        if(core === 'عرفت') return { said: rawW, fusha: 'لَمْ أَعْلَمْ', high: 'عَزَبَ عَنْ عِلْمِي', why: 'استبدال النفي العامي بـ «لم أعلمْ».' };
        if(core === 'فهمت') return { said: rawW, fusha: 'لَمْ أَفْهَمْ', high: 'لَمْ أَسْتَوْعِبْ بَعْدُ', why: 'نفيٌ فصيح بـ «لم أفهمْ».' };
        if(core === 'شفت') return { said: rawW, fusha: 'لَمْ أَرَ', high: 'مَا أَبْصَرْتُ', why: 'جُزم المضارع المعتلّ بحذف حرف العلّة: «لم أَرَ»!' };
        if(VERB_STEM_MAP[core]){
          return { said: rawW, fusha: 'لَا ' + VERB_STEM_MAP[core], high: 'لَا ' + VERB_STEM_MAP[core], why: 'تخليص الفعل من شين النفي العامية.' };
        }
      }

      // 4) سابقة الاستقبال العامية (هـ / حـ + مضارع): هروح، هنعمل، حكتب، هحاول
      m = nw.match(/^[هح]([ايتن][^\s]{2,})$/);
      if(m && !['هذا','هذه','هناك','هنالك','هكذا'].includes(nw)){
        const core = m[1];
        if(VERB_STEM_MAP[core]){
          return {
            said: rawW,
            fusha: 'سَـ' + VERB_STEM_MAP[core],
            high: 'سَوْفَ ' + VERB_STEM_MAP[core],
            why: 'أُبدلت هاء/حاء الاستقبال العامية بسين الاستقبال الفصيحة «سَـ»!'
          };
        }
      }

      // 5) باء المضارعة المستمرّة في العامية المصرية والشامية: بكتب، بتكلم، بنحاول، بيشتغل
      if(nw.startsWith('ب') && nw.length >= 4 && !['بعض','بين','بلد','بحر','بيت','باب','بدايه','بالطبع','بصراحه','بالفعل','بسرعه','بقوه'].includes(nw)){
        let core = nw.slice(1);
        // في المصرية: "بكتب" أصلها "بـ + أكتب" حُذفت الهمزة!
        const tryAlef = 'ا' + core;
        if(VERB_STEM_MAP[core]){
          return {
            said: rawW,
            fusha: VERB_STEM_MAP[core],
            high: VERB_STEM_MAP[core],
            why: 'حُذفت باء الاستمرار العامية من صدر الفعل المضارع ليعود إلى الفصحى النقية.'
          };
        }
        if(VERB_STEM_MAP[tryAlef]){
          return {
            said: rawW,
            fusha: VERB_STEM_MAP[tryAlef],
            high: VERB_STEM_MAP[tryAlef],
            why: 'حُذفت باء المضارعة العامية وأُعيدت همزة المتكلّم المحذوفة إلى أول المضارع!'
          };
        }
      }

      return null;
    },

    transformText(rawText){
      if(!rawText || !rawText.trim()) return { modern:'', literary:'', corrections:[], lahn:[] };
      let text = rawText.trim();
      const normFull = normAr(text);
      const corrections = [];

      // 1. فحص العبارات الكاملة أولًا
      if(CORPUS.DIALECT_PHRASES){
        const sortedP = [...CORPUS.DIALECT_PHRASES].sort((a,b) => b.from.length - a.from.length);
        for(const p of sortedP){
          if(normFull === normAr(p.from)){
            return {
              modern: p.to,
              literary: p.high || p.to,
              corrections: [{ said: rawText, fusha: p.to, why: 'تحويل العبارة الدارجة المتكاملة إلى مقابلها العربي الفصيح.' }],
              lahn: []
            };
          }
        }
      }

      // 2. إعادة الترتيب النحوي لاسم الإشارة المؤخَّر في العامية: (الكتاب ده -> هذا الكتاب، القاعدة دي -> هذه القاعدة)
      const tokens = text.split(/\s+/).filter(Boolean);
      const reordered = [];
      for(let i = 0; i < tokens.length; i++){
        const curN = normAr(tokens[i]);
        const nxtN = i + 1 < tokens.length ? normAr(tokens[i + 1]) : '';
        if(curN.startsWith('ال') && ['ده','دا','دي','دول'].includes(nxtN)){
          const dem = nxtN === 'دي' ? 'هَذِهِ' : nxtN === 'دول' ? 'هَؤُلَاءِ' : 'هَذَا';
          reordered.push(dem, tokens[i]);
          corrections.push({
            said: tokens[i] + ' ' + tokens[i + 1],
            fusha: dem + ' ' + tokens[i],
            why: 'قاعدة نحوية تركيبية: اسم الإشارة في العربية الفصيحة يتقدّم على المشار إليه المعرّف بأل (يُعرب المشار إليه بدلًا مطابقًا) ولا يتأخّر عنه كما في العامية!'
          });
          i++; // تجاوز اسم الإشارة المؤخر
        } else {
          reordered.push(tokens[i]);
        }
      }

      // ٢٫٥ (٥٫٢٧ — قرارُ المالكِ): قاعدةُ الإرادةِ والمكانِ: «أريد + أنْ + الفعلُ المضارعُ المنصوب»
      // و«إلى» صريحةٌ قبلَ المكانِ بعدَ أفعالِ الذهابِ — من أعمالِ المصحِّحِ المحليِّ الحتميِّ
      {
        const WANT = ['اريد', 'نريد', 'ابغي', 'بدي', 'نود', 'عايز', 'عاوز'];
        const VERB_FIX = { 'اروح':'أذهب','اذهب':'أذهب','اسوي':'أنفذ','اشوف':'أرى','العب':'ألعب','اكتب':'أكتب','اقرا':'أقرأ','اتكلم':'أتكلّم','اجرب':'أجرّب','اشتري':'أشتري','اسمع':'أسمع','ارجع':'أعود','اضيف':'أضيف','اساعد':'أساعد','اسافر':'أسافر','اتغدى':'أتغدّى','اتعشى':'أتتعشّى','انام':'أنام','اقابل':'أقابل','اتفرج':'أتفرّج','اشتغل':'أشتغل','ادرس':'أدرس' };
        const MOTION = new Set(['اذهب','أذهبُ','اذهبَ','روح','اروح','سافر','أسافر','اسافر','عاد','أعود','ارجع','خرج','اتجه']);
        const PLACE = new Set(['الشغل','البيت','المكان','السوق','الجامعة','المدرسة','المستشفى','المكتب','النادي','المسجد','العمل','المصنع','المزرعة','النزهة']);
        const PLACE_FIX = { 'الشغل': 'العمل' };
        const isW = w => WANT.indexOf(normAr(w)) >= 0;
        /* همزةُ القطعِ أولَ الكلمةِ: انت→أنت، اين→أين، اريد→أريد (قرارُ المالكِ ٥٫٢٧) */
        const HAMZA_FIX = { 'اريد':'أريد', 'انت':'أنت', 'انتما':'أنتما', 'انتم':'أنتم', 'اين':'أين' };
        for (let i = 0; i < reordered.length; i++) {
          const hf = HAMZA_FIX[normAr(reordered[i])];
          if (hf && reordered[i] !== hf) { corrections.push({ said: reordered[i], fusha: hf, why: 'همزةُ القطعِ أولَ الكلمةِ.' }); reordered[i] = hf; }
          if (!isW(reordered[i])) continue;
          const nx = normAr(reordered[i + 1] || '');
          const fixed = VERB_FIX[nx];
          if (!fixed) continue;
          const saidVerb = reordered[i + 1];
          if (normAr(reordered[i + 2] || '') !== 'ان') reordered.splice(i + 1, 0, 'أن');
          reordered[i + 2] = fixed;
          corrections.push({ said: saidVerb, fusha: 'أنْ ' + fixed, why: 'بعدَ فعلِ الإرادةِ يأتي «أنْ» ثمُّ الفعلُ المضارعُ المنصوبُ (إرادةُ المستقبلِ).' });
          i += 2;
        }
        for (let i = 1; i < reordered.length; i++) {
          const w = normAr(reordered[i]);
          if (!PLACE.has(w)) continue;
          const prev = normAr(reordered[i - 1]);
          if (['في','من','الى','إلى','عن'].indexOf(prev) >= 0) continue;
          const afterVerb = MOTION.has(prev) || (VERB_FIX[prev] !== undefined && i >= 3 && isW(reordered[i - 4] || reordered[i - 3] || ''));
          if (!afterVerb) continue;
          const fixed = PLACE_FIX[w] || w;
          reordered.splice(i, 0, 'إلى');
          reordered[i + 1] = fixed;
          corrections.push({ said: String(w), fusha: 'إلى ' + fixed, why: 'تُصَرَّحُ «إلى» قبلَ المكانِ بعدَ أفعالِ الذهابِ، و«الشغلُ» في الفصحى «العملُ».' });
          i++;
        }
      }

      // 3. التحويل الصرفي والمعجمي كلمةً بكلمة
      const modernWords = [];
      const literaryWords = [];
      const seen = new Set();

      for(const tok of reordered){
        const dec = this.decomposeDialectWord(tok);
        if(dec){
          modernWords.push(dec.fusha);
          literaryWords.push(dec.high || dec.fusha);
          const k = normAr(tok);
          if(!seen.has(k)){
            seen.add(k);
            corrections.push({ said: tok, fusha: dec.fusha, why: dec.why });
          }
        } else {
          modernWords.push(tok);
          literaryWords.push(tok);
        }
      }

      let modern = modernWords.join(' ');
      let literary = literaryWords.join(' ');

      // تصحيح «أريد + مضارع» بإدخال «أن» المصدريّة الناصبة (مثل: أريد اقرا / أريد أتعلّم -> أريد أن أقرأ / أريد أن أتعلّم)
      modern = modern.replace(/(وَ?أُرِيدُ|وَ?نُرِيدُ)\s+([اأإيتنتَ][^\s]+)/g, (m, v1, v2) => {
        const nv2 = normAr(v2);
        if(nv2 === 'ان' || v2.startsWith('ال')) return m;
        const mappedV2 = VERB_STEM_MAP[nv2] || v2;
        return v1 + ' أَنْ ' + mappedV2;
      });
      literary = literary.replace(/(وَ?أَرُومُ|وَ?أَوَدُّ|وَ?أَبْتَغِي|وَ?نَبْتَغِي)\s+([اأإيتنتَ][^\s]+)/g, (m, v1, v2) => {
        const nv2 = normAr(v2);
        if(nv2 === 'ان' || v2.startsWith('ال')) return m;
        const mappedV2 = VERB_STEM_MAP[nv2] || v2;
        return v1 + ' أَنْ ' + mappedV2;
      });

      const lahn = NahwEngine.detectSyntaxAndStyleErrors(text);
      return { modern, literary, corrections, lahn };
    }
  };

  /* ==========================================================
     5. محرك المحاذاة الصوتية ومخارج الحروف (PhoneticsEngine)
     ========================================================== */
  // أزواج الإبدال الصوتي الشائع لتشخيص انحراف المخرج بدقة
  const PHONETIC_PAIRS = {
    'ث:س':'إبدال الثاء اللثوية سينًا صفيرية — أخرج طرف اللسان قليلًا بين الأسنان العليا والسفلى.',
    'ث:ت':'إبدال الثاء تاءً شديدة — دع النفَس يجري برخاوة بين طرف اللسان وأطراف الثنايا.',
    'ذ:ز':'إبدال الذال اللثوية زايًا صفيرية — أخرج طرف اللسان برفق مع جهر الصوت.',
    'ذ:د':'إبدال الذال دالًا شديدة — الذال حرفٌ رخو لثويّ يخرج فيه طرف اللسان.',
    'ظ:ض':'خلطٌ بين الظاء والضاد — الظاء يخرج فيها طرف اللسان، أمّا الضاد فمن حافة اللسان مع الأضراس العليا!',
    'ض:ظ':'خلطٌ بين الضاد والظاء — لا تُخرج طرف لسانك في الضاد أبدًا، بل اعتمد بحافة اللسان على الأضراس!',
    'ظ:ز':'إبدال الظاء المطبقة زايًا مرقّقة — أخرج طرف اللسان مع رفع أقصى اللسان للتفخيم.',
    'ض:د':'ترقيق الضاد حتّى صارت دالًا — فخِّم الضاد وأطبق وسط اللسان مع الاستطالة.',
    'ط:ت':'ترقيق الطاء حتّى أشبهت التاء — اجمع الاستعلاء والإطباق والجهر في الطاء.',
    'ت:ط':'تفخيم التاء المرقّقة حتّى صارت طاءً — رقِّق التاء واهمسها بلطف.',
    'ص:س':'ترقيق الصاد حتّى صارت سينًا — ارفع أقصى اللسان لتفخيم صفير الصاد.',
    'س:ص':'تفخيم السين المرقّقة لمجاورتها حرفًا مفخّمًا — حافظ على ترقيق السين دائمًا.',
    'ق:ا':'نطق القاف همزةً على الطريقة الدارجة — حقِّق القاف من أقصى اللسان مع الحنك الرخو!',
    'ق:ك':'ترقيق القاف وتقديم مخرجها إلى الكاف — ارجع بأقصى اللسان قليلًا مع الاستعلاء والجهر.',
    'ع:ا':'تسهيل العين حتّى أشبهت الهمزة — اضبط مخرج العين من وسط الحلق بصفاء.',
    'ح:ه':'إضعاف الحاء حتّى صارت هاءً — الحاء تخرج من وسط الحلق بحفيفٍ واضح.',
    'غ:خ':'همس الغين المجهورة حتّى صارت خاءً — الغين مجهورةٌ يهتزّ معها الوتران الصوتيان.'
  };

  const PhoneticsEngine = {
    phoneticDistance(targetNorm, spokenNorm){
      if(targetNorm === spokenNorm) return { dist: 0, diagnosis: null };
      const m = targetNorm.length, n = spokenNorm.length;
      if(!m || !n) return { dist: Math.max(m, n), diagnosis: null };

      // فحص تطابق الطول أو تقاربه لتشخيص إبدال المخرج الحرفي المباشر
      if(m === n){
        let diffs = 0;
        let diag = null;
        for(let i = 0; i < m; i++){
          if(targetNorm[i] !== spokenNorm[i]){
            diffs++;
            const pairKey = targetNorm[i] + ':' + spokenNorm[i];
            if(PHONETIC_PAIRS[pairKey]){
              diag = {
                targetLetter: targetNorm[i],
                spokenLetter: spokenNorm[i],
                note: PHONETIC_PAIRS[pairKey]
              };
            }
          }
        }
        if(diffs === 1 && diag){
          return { dist: 0.45, diagnosis: diag };
        }
      }

      // مسافة ليفنشتاين الموزونة صوتيًّا
      const dp = Array.from({length: m + 1}, () => new Float32Array(n + 1));
      for(let i = 0; i <= m; i++) dp[i][0] = i;
      for(let j = 0; j <= n; j++) dp[0][j] = j;
      let bestDiag = null;

      for(let i = 1; i <= m; i++){
        for(let j = 1; j <= n; j++){
          if(targetNorm[i - 1] === spokenNorm[j - 1]){
            dp[i][j] = dp[i - 1][j - 1];
          } else {
            const pk = targetNorm[i - 1] + ':' + spokenNorm[j - 1];
            const subCost = PHONETIC_PAIRS[pk] ? 0.45 : 1.0;
            if(PHONETIC_PAIRS[pk] && !bestDiag){
              bestDiag = { targetLetter: targetNorm[i - 1], spokenLetter: spokenNorm[j - 1], note: PHONETIC_PAIRS[pk] };
            }
            dp[i][j] = Math.min(
              dp[i - 1][j] + 1.0,
              dp[i][j - 1] + 1.0,
              dp[i - 1][j - 1] + subCost
            );
          }
        }
      }
      return { dist: dp[m][n], diagnosis: bestDiag };
    },

    // مقارنة النص المستهدف بجميع بدائل التعرف الصوتي (N-best Hypotheses)
    alignReading(targetWordsObjs, primaryTranscript, alternativesList){
      const hyps = [primaryTranscript, ...(alternativesList || [])].filter(Boolean);
      const normHypsTokens = hyps.map(h => normAr(h).split(' ').filter(Boolean));
      const recWords = normHypsTokens[0] || [];

      const nTarget = targetWordsObjs.length;
      const statuses = new Array(nTarget).fill(null); // 'correct' | 'makhraj' | 'wrong' | null
      const diagnostics = new Array(nTarget).fill(null);

      let ti = 0, correct = 0, makhrajWarn = 0, wrong = 0;

      for(let ri = 0; ri < recWords.length && ti < nTarget; ri++){
        const rw = recWords[ri];
        let matchedIdx = -1;
        let matchType = null;
        let matchDiag = null;

        // نبحث في نافذة صغيرة للأمام (حتّى 3 كلمات)
        for(let k = ti; k < Math.min(ti + 3, nTarget); k++){
          const tw = targetWordsObjs[k].norm;
          // هل طابقت في الفرضية الأولى أو في إحدى الفرضيات الصوتية البديلة في نفس الموضع؟
          let exactInAlt = (tw === rw);
          if(!exactInAlt && normHypsTokens.length > 1){
            for(let a = 1; a < normHypsTokens.length; a++){
              const altW = normHypsTokens[a][ri];
              if(altW === tw){ exactInAlt = true; break; }
            }
          }
          if(exactInAlt){
            matchedIdx = k; matchType = 'correct'; break;
          }
          const { dist, diagnosis } = this.phoneticDistance(tw, rw);
          if(dist <= 0.55 && tw.length >= 2){
            matchedIdx = k; matchType = 'makhraj';
            matchDiag = diagnosis || { targetLetter: tw[0], spokenLetter: rw[0], note: `سمعتُها «${rw}» بدل «${targetWordsObjs[k].raw}» — دقِّق في مخارج حروفها.` };
            break;
          }
        }

        if(matchedIdx >= 0){
          for(let k = ti; k < matchedIdx; k++){
            statuses[k] = 'wrong';
            wrong++;
          }
          statuses[matchedIdx] = matchType;
          if(matchType === 'correct') correct++;
          else {
            makhrajWarn++;
            diagnostics[matchedIdx] = { said: rw, target: targetWordsObjs[matchedIdx].raw, ...matchDiag };
          }
          ti = matchedIdx + 1;
        } else {
          // فحص المسافة الصوتية مع الكلمة الحالية مباشرة
          const { dist, diagnosis } = this.phoneticDistance(targetWordsObjs[ti].norm, rw);
          if(dist <= 1.0 && targetWordsObjs[ti].norm.length >= 4 && diagnosis){
            statuses[ti] = 'makhraj';
            makhrajWarn++;
            diagnostics[ti] = { said: rw, target: targetWordsObjs[ti].raw, ...diagnosis };
          } else {
            statuses[ti] = 'wrong';
            wrong++;
            if(diagnosis){
              diagnostics[ti] = { said: rw, target: targetWordsObjs[ti].raw, ...diagnosis };
            } else {
              diagnostics[ti] = { said: rw, target: targetWordsObjs[ti].raw, note: `نُطقت «${rw}» والصواب «${targetWordsObjs[ti].raw}».` };
            }
          }
          ti++;
        }
      }

      return { statuses, diagnostics, correct, makhrajWarn, wrong };
    }
  };

  /* ==========================================================
     6. المعلم الذكي المحاور المدمج (HiwarTutor — 100% On-Device AI)
     ========================================================== */
  const MEMORY_KEY = 'faseeh_learner_memory_v3';
  function loadMemory(){
    try{
      return Object.assign({ name:'', city:'', hobby:'', turns:0, topicIdx:0 }, JSON.parse(localStorage.getItem(MEMORY_KEY)) || {});
    }catch(e){ return { name:'', city:'', hobby:'', turns:0, topicIdx:0 }; }
  }
  function saveMemory(mem){
    try{ localStorage.setItem(MEMORY_KEY, JSON.stringify(mem)); }catch(e){}
  }

  const SOCRATIC_QUESTIONS = [
    { q:'لو سألتُكَ عن كتابٍ أو موقفٍ ترك في نفسك أثرًا عميقًا، فبِمَ تصفُه بلغةٍ مشرقة؟', hint:'جرّب استعمال الفعل «أَثَّرَ فِي...» لا «أثّر على»!' },
    { q:'صِفْ لي مدينتَك أو قريتَك وقتَ الصباح الباكر كأنّك ترسم لوحةً أدبية.', hint:'استعن بأوصاف مثل: نَسيمٌ عَليل، إشراقةٌ بَهيّة، سَكينة.' },
    { q:'ما المهارةُ أو العِلمُ الذي تطمحُ إلى إتقانه هذا العام؟ ولماذا اخترتَه؟', hint:'اربط الجملة بـ «لِأَنَّ» أو «حِرْصًا عَلَى».' },
    { q:'في رأيك، كيف نحافظُ على جمال العربية الفصيحة في عصر التقنية والرسائل السريعة؟', hint:'ابدأ بقولك: «أَرَى أَنَّ السبيلَ إلى ذلك...».' },
    { q:'حدِّثني عن فضيلةٍ تُكبِرُها في الناس، كالصدق أو الوفاء أو الحِلم عند الغضب.', hint:'استشهد بموقفٍ أو حكمةٍ موجزة.' },
    { q:'لو أردتَ أن تنصحَ صديقًا يتعلّم العربية حديثًا، فما الوصيّةُ الذهبية التي تهديها إليه؟', hint:'استعمل أسلوب الأمر اللطيف: «عَلَيْكَ بِـ...» أو «أُوصِيكَ أَنْ...».' },
    { q:'أيُّ فنون العربية أقربُ إلى قلبك: سِحْرُ الشعر، أم دقّةُ النحو، أم أسرارُ الصرف والاشتقاق؟', hint:'علِّل اختيارك بجملةٍ متماسكة.' }
  ];

  const HiwarTutor = {
    extractProfileFacts(text, mem){
      const n = normAr(text);
      let m = n.match(/اسمي\s+([^\s]+)/);
      if(m && m[1].length >= 2 && !['هو','في','من'].includes(m[1])) mem.name = m[1];
      m = n.match(/من\s+(مدينه\s+|محافظه\s+)?(القاهره|الاسكندريه|كفر الشيخ|فوه|دمشق|الرياض|بغداد|عمان|الرباط|تونس|الخرطوم|مصر|الشام|المغرب|العراق|اليمن|السعوديه)/);
      if(m) mem.city = m[2];
    },

    tryAnswerLinguisticQuestion(userText){
      const clean = normAr(userText);

      // أ) سؤال عن الفرق اللغوي بين كلمتين (علم أصول اللغة وفقهها)
      if((clean.includes('الفرق بين') || clean.includes('فرق بين')) && CORPUS.FURUQ_DB){
        for(const f of CORPUS.FURUQ_DB){
          const hitCount = f.keys.filter(k => clean.includes(normAr(k))).length;
          if(hitCount >= 1){
            return {
              type: 'scholarly_answer',
              badge: '📜 تحقيق في فقه اللغة والفروق اللغوية',
              body: `سؤالٌ رفيعٌ يدلّ على ذوقٍ لغويّ نبيل! إليك الفرق الدقيق بين **«${f.pair[0]}»** و**«${f.pair[1]}»**:\n\n${f.rule}\n\n💡 جرّب الآن أن تضع إحدى الكلمتين في جملةٍ من إنشائك حتّى ترسخ في مَلَكتك!`
            };
          }
        }
      }

      // ب) سؤال عن إعراب جملة
      if(clean.startsWith('اعرب') || clean.includes('ما اعراب') || clean.includes('اعراب جمله')){
        let targetSent = userText
          .replace(/^.*?(أعرب|اعرب|ما إعراب|ما اعراب|إعراب جملة|اعراب جمله)\s*[:：\-«"]?\s*/i, '')
          .replace(/[»"؟?]/g, '')
          .trim();
        /* ١٧٥: لا بطاقةَ إعرابٍ من المحرّكِ المدمجِ حتى يُتحقَّقَ من دقّتِه (قِيسَ ٥/١٠ جملًا) */
        if(false && targetSent.length >= 3){
          const parsed = NahwEngine.parseSentenceIrab(targetSent);
          if(parsed.length){
            const lines = parsed.map(p => `• **${p.word}**: ${p.irab}`).join('\n');
            return {
              type: 'scholarly_answer',
              badge: '⚖️ محراب الإعراب الآلي (المحرك النحوي المدمج)',
              body: `إليك التحليل الإعرابي التفصيلي لعبارة **«${targetSent}»**:\n\n${lines}\n\nأتودُّ أن تختبر نفسك في جملةٍ أخرى أو نواصل حوارنا؟`
            };
          }
        }
      }

      // ج) سؤال عن الوزن الصرفي أو الجذر أو التحليل الصرفي لكلمة
      if(clean.includes('وزن ') || clean.includes('الميزان الصرفي') || clean.includes('جذر ') || clean.includes('حلل كلمه') || clean.includes('اصل كلمه')){
        const stop = new Set(['ما','هو','هي','ايه','وزن','الميزان','الصرفي','لكلمه','كلمه','جذر','الجذر','الثلاثي','اللغوي','حلل','اصل','صرفيا','في','الصرف','اللغه','العربيه','وما','جذرها','وزنها']);
        const candidates = userText.replace(/[؟?!.:،"«»]/g, ' ').split(/\s+/).filter(w => {
          const nw = normAr(w);
          return nw && !stop.has(nw);
        });
        const targetWord = candidates[candidates.length - 1];
        if(targetWord){
          const sarf = SarfEngine.analyzeWord(targetWord);
          if(sarf){
            return {
              type: 'scholarly_answer',
              badge: '⚒️ الميزان الصرفي ومقاييس الجذور',
              body: `تحليل كلمة **«${sarf.word}»** في ميزان الصرف العربي:\n`
                + `• **الجذر اللغوي**: (${sarf.root})\n`
                + `• **الميزان الصرفي**: **${sarf.wazn}**\n`
                + `• **الباب والصيغة**: ${sarf.type}\n`
                + `• **الإعلال / الإبدال / الزوائد**: ${sarf.ilal}\n`
                + `• **أصل المعنى في مقاييس اللغة**: ${sarf.originMeaning}`
            };
          }
        }
      }

      // د) سؤال عن مخرج حرف معين أو طريقة نطقه
      if(clean.includes('مخرج') || clean.includes('كيف انطق حرف') || clean.includes('نطق حرف')){
        if(CORPUS.MAKHARIJ_DB){
          for(const [letter, info] of Object.entries(CORPUS.MAKHARIJ_DB)){
            if(clean.includes('حرف ال' + normAr(info.name.replace(/^ال/, ''))) || clean.includes(' ' + letter + ' ')){
              return {
                type: 'scholarly_answer',
                badge: '🎙️ مختبر الأصوات ومخارج الحروف',
                body: `بطاقة النطق الفصيح لحرف **${info.name} (${letter})**:\n`
                  + `• **المخرج الدقيق**: ${info.makhraj} (${info.zone}).\n`
                  + `• **صفاته الصوتية**: ${info.sifat.join(' • ')}.\n`
                  + `• **وصيّة الإتقان**: ${info.tip}\n`
                  + `• **كلمات للتمرين بصوتٍ عالٍ**: ${info.drill.slice(0, 5).join(' — ')}.`
              };
            }
          }
        }
      }

      return null;
    },

    generateReply(userText, userWeakLetters){
      const mem = loadMemory();
      mem.turns = (mem.turns || 0) + 1;
      this.extractProfileFacts(userText, mem);

      // 1. التحليل العصبي والصرفي والنحوي المتكامل للنص
      const neural = NeuralCore.predict(userText);
      const trans  = DialectTransformer.transformText(userText);
      const directQ = this.tryAnswerLinguisticQuestion(userText);

      // حساب درجة الفصاحة المركّبة (تجمع الشبكة العصبية + خلوّ الكلام من العامية واللحن)
      const wordCount = Math.max(1, normAr(userText).split(' ').filter(Boolean).length);
      const errorPenalty = (trans.corrections.length * 0.18) + (trans.lahn.length * 0.20);
      const rawScore = (neural.fushaProb * 0.55 + Math.max(0, 1 - errorPenalty) * 0.45);
      const fushaPercent = Math.max(12, Math.min(100, Math.round(rawScore * 100)));

      saveMemory(mem);

      // إذا كان سؤالًا علميًّا مباشرًا في النحو أو الصرف أو الفروق أو المخارج
      if(directQ){
        return {
          fushaPercent,
          intent: neural.intent,
          corrections: trans.corrections,
          lahn: trans.lahn,
          recastModern: trans.corrections.length ? trans.modern : null,
          recastLiterary: trans.corrections.length ? trans.literary : null,
          scholarlyCard: directQ,
          mainReply: null,
          followUp: null
        };
      }

      // 2. بناء ردّ المعلم الأبوي الودود بحسب قصد المتحدث (Intent) وسجلّه الشخصي
      const addr = mem.name ? `يا ${mem.name}` : 'يا صديقي النبيه';
      let opening = '';

      if(fushaPercent >= 88 && !trans.corrections.length && !trans.lahn.length){
        const highPraises = [
          `ما أبهى بيانَك ${addr}! عبارتك رصينةٌ تجري على سَنَن العرب الفصحاء.`,
          `أحسنتَ وأجدتَ ${addr}! ألفاظك نقيّةٌ وتراكيبك سليمةُ السبك.`,
          `لله درُّك ${addr}! هكذا يكون المنطقُ الفصيح المشرق.`
        ];
        opening = highPraises[mem.turns % highPraises.length];
      } else if(trans.corrections.length || trans.lahn.length){
        opening = `أحسنتَ التعبير عن فكرتك ${addr}! وكما يُرشِد الوالدُ ولدَه بحبٍّ ليشتدَّ عودُ بيانه، دعني أُهديك الصياغة الأفصح لما قلتَ:`;
      } else {
        opening = `جميلٌ ما ذكرتَه ${addr}! أسلوبك واضح، ويزداد إشراقًا كلّما أطلتَ النَّفَس في الجمل المركّبة.`;
      }

      // استجابة تفاعلية سياقية بحسب نيّة الكلام التي اكتشفتها الشبكة العصبية
      const intentReplies = {
        greeting: `وعليك السلامُ والرحمةُ والإكرام ${addr}! يسرّني غايةَ السرور أن نتحاور بالفصحى العذبة.${mem.city ? ' وتحيةٌ طيّبةٌ لأهل ' + mem.city + ' الكرام!' : ''}`,
        self_intro: `تشرّفتُ بمعرفتك ${addr}${mem.city ? ' وبأهل ' + mem.city : ''}! حبُّك للعربية خطوةٌ مباركة نحو إتقان أفصح اللغات وأغناها اشتقاقًا.`,
        work_study: `بارك الله في سعيك واجتهادك! إنّ الجمعَ بين إتقان العمل أو الدراسة وبين فصاحة اللسان يمنح المرءَ هيبةً وحضورًا وإقناعًا.`,
        hobby_reading: `نِعْمَ الهوايةُ ما اخترتَ! فمطالعةُ الأدب الرفيع والشعر الفصيح هي الرّافدُ الأعظم لتنمية السليقة اللغوية بلا تكلّف.`,
        family_friends: `حفظ اللهُ لك أهلَك وأحبابَك؛ والمحادثةُ اللطيفة مع المقرّبين فرصةٌ ذهبية لاستعمال مفردات الودّ الفصيحة.`,
        feelings_goals: `طُموحٌ نبيلٌ وهمّةٌ عالية! تذكّر قول المتنبي: «على قَدْرِ أهلِ العزمِ تأتي العزائمُ»، وبالمداومة اليسيرة ستغدو الفصحى طبعًا على لسانك.`,
        daily_life: `وصفُ تفاصيل اليوم بلغةٍ فصيحةٍ سَلِسة من أنجع التدريبات؛ لأنّه ينقل الفصحى من بطون الكتب إلى واقع الحياة الحيّة!`,
        gratitude: `على الرُّحبِ والسَّعة ${addr}! سعادتُنا الكبرى أن نراك ترتقي مدارجَ الفصاحة والبيان يومًا بعد يوم.`,
        confusion: `هوِّن عليك ${addr}؛ فكلُّ علمٍ يبدأ بمسألةٍ تستغلق ثم تنجلي بالمثال والتدريب. اسألني مباشرةً عن أي كلمةٍ أو قاعدةٍ وسأفصّلها لك تفصيلًا!`,
        ask_fasih: `نِعْمَ الطلب! انظر إلى بطاقة التصويب والارتقاء الأسلوبي أدناه لترى كيف تتحوّل العبارة إلى فصحى سلسةٍ وبليغة.`
      };

      const contextLine = intentReplies[neural.intent] || `حديثٌ شيّق ${addr}! تعبيرك ينمُّ عن فكرٍ مرتّب.`;

      // اختيار سؤال متابعة ذكي يستهدف الحروف أو القواعد التي يضعف فيها المتعلم
      let followUpObj = SOCRATIC_QUESTIONS[mem.topicIdx % SOCRATIC_QUESTIONS.length];
      mem.topicIdx = (mem.topicIdx || 0) + 1;
      saveMemory(mem);

      let weakPrompt = '';
      if(userWeakLetters && userWeakLetters.length){
        const topL = userWeakLetters[0];
        const mInfo = CORPUS.MAKHARIJ_DB && CORPUS.MAKHARIJ_DB[topL];
        if(mInfo){
          weakPrompt = `\n🎯 **تدريبٌ خفيّ لنقطة ضعفك (${mInfo.name})**: حاول في إجابتك القادمة أن توظّف كلمةً مثل «${mInfo.drill[0]}» أو «${mInfo.drill[1]}» بصوتك الواضح!`;
        }
      }

      return {
        fushaPercent,
        intent: neural.intent,
        corrections: trans.corrections,
        lahn: trans.lahn,
        recastModern: (trans.corrections.length || trans.lahn.length) ? trans.modern : null,
        recastLiterary: (trans.corrections.length || trans.lahn.length) ? trans.literary : null,
        scholarlyCard: null,
        mainReply: opening + '\n' + contextLine,
        followUp: `💬 **سؤالُ الحوار**: ${followUpObj.q}\n💡 *${followUpObj.hint}*${weakPrompt}`
      };
    }
  };

  window.FaseehAI = {
    normAr,
    stripHarakatKeepLetters,
    NeuralCore,
    SarfEngine,
    NahwEngine,
    DialectTransformer,
    PhoneticsEngine,
    HiwarTutor
  };
})();

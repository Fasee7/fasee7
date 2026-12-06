/* ============================================================
   فصيح ٤.٠ — بوصلة توجّهات المتعلّم + المحادثة السحابية الحيّة (أونلاين)
   + نظام التحديث الذكي المتجدّد للمحتوى (FaseehPersonaCloud)
   ============================================================ */

(function(){
  'use strict';

  const PERSONA_KEY = 'faseeh_persona_v4';
  const CLOUD_CFG_KEY = 'faseeh_cloud_cfg_v4';
  const DYN_CONTENT_KEY = 'faseeh_dyn_updates_v4';

  /* ---------- ١. تعريف المسارات والتوجّهات الفكرية واللغوية الخمسة ---------- */
  const ORIENTATIONS = {
    quran_turath: {
      id: 'quran_turath',
      icon: '🕌',
      title: 'التُّرَاثُ وَالبَيَانُ القُرْآنِيّ',
      short: 'قرآني وتراثي',
      desc: 'إتقانُ مخارج الحروف، تذوّقُ إعجاز البيان القرآني، الفقهُ والخطابةُ وعلومُ الأوائل.',
      keywords: ['قرآن','آية','سورة','تجويد','فقه','حديث','سنة','تراث','خطبة','منبر','إعجاز','تفسير','صحابة','مسجد','صلاة','دعاء','بيان','سيبويه','ابن جني','أصول'],
      gems: [
        '💎 دُرّة تراثية: قولُهم «أَفْصَحَ الصُّبْحُ» أي استبانَ ضوؤه وظهر، ومنه «أفصحَ الرجلُ» إذا بانَ كلامُه وسَلِم من اللحن.',
        '💎 دُرّة بيانية: في القرآنِ الكريم لا يقعُ «المَطَر» إلّا في سياق العذاب، ويقعُ «الغَيْث» في سياق الرحمة والإغاثة!'
      ],
      recGame: 'usul',
      nextStep: 'ركِّزْ على تحقيقِ حروفِ الإطباق والاستعلاء (ص، ض، ط، ظ) في القراءة الجهرية المتأنّية.'
    },
    adab_shir: {
      id: 'adab_shir',
      icon: '✒️',
      title: 'الأَدَبُ وَالشِّعْرُ وَالإِبْدَاع',
      short: 'أدبي وشعري',
      desc: 'تذوّقُ الشعرِ العربيّ وبحورِه، أسرارُ الاستعارة والبديع، والكتابةُ الأدبيةُ الرّفيعة.',
      keywords: ['شعر','قصيدة','بيت','قافية','بحر','متنبي','شوقي','أدب','رواية','قصة','بلاغة','استعارة','تشبيه','خيال','جمال','حب','ليل','شعور','كتابة','نثر'],
      gems: [
        '💎 دُرّة أدبية: «نَفَثَ اليَرَاعُ سِحْرًا حَلَالًا» — اليراعُ هو القلمُ المتَّخذُ من القصب، والسحرُ الحلالُ هو البيانُ البليغ!',
        '💎 دُرّة شعرية: قالَ المتنبي: «وَضَعُ النَّدَى فِي مَوْضِعِ السَّيْفِ بِالعُلَا ۞ مُضِرٌّ كَوَضْعِ السَّيْفِ فِي مَوْضِعِ النَّدَى».'
      ],
      recGame: 'balagha',
      nextStep: 'جَرِّبْ لعبةَ «ميزان الشعر وبحور الخليل» و«جواهر البلاغة» لتصقلَ أُذنَك الموسيقيةَ وذائقتَك البيانية.'
    },
    media_lead: {
      id: 'media_lead',
      icon: '🎙️',
      title: 'الإِعْلَامُ وَالخَطَابَةُ وَالقِيَادَة',
      short: 'إعلامي ومهني',
      desc: 'الفصاحةُ الإلقائيةُ أمامَ الجمهور، المناظراتُ، الإدارةُ، والمراسلاتُ الدبلوماسيةُ والرسمية.',
      keywords: ['عمل','شركة','وظيفة','إعلام','مذيع','خطابة','إلقاء','جمهور','مؤتمر','قيادة','إدارة','تفاوض','مشروع','اجتماع','سيرة','مقابلة','صحافة','رسمي','قرار','نجاح'],
      gems: [
        '💎 دُرّة قيادية: قلْ في مطلع حديثك الرسميّ: «يَطِيبُ لِي أَنْ أَسْتَهِلَّ حَدِيثِي بِـ...» بدلَ «حابب أبدأ كلامي بـ...».',
        '💎 دُرّة إعلامية: قلْ: «أَكَّدَ المُتَحَدِّثُ ضَرُورَةَ التَّعَاوُنِ» (بتعدية أكّد بنفسه دونَ حرفِ الجرّ على)!'
      ],
      recGame: 'sniper',
      nextStep: 'مارسْ حوارَ الإقناع والمناظرة في «المحادثة الحيّة» مع تفعيل «لوحة مفاتيح فصيح» في مراسلاتك المهنية.'
    },
    science_thought: {
      id: 'science_thought',
      icon: '🔬',
      title: 'العُلُومُ وَالتِّقْنِيَةُ وَالفِكْر',
      short: 'علمي وفكري',
      desc: 'التعبيرُ الدقيقُ بالعربيةِ الفصحى عن الذكاءِ الاصطناعيّ، الطبّ، الهندسة، الفلسفة، والتاريخ.',
      keywords: ['علم','تقنية','تكنولوجيا','ذكاء','اصطناعي','برمجة','حاسوب','طب','هندسة','فضاء','فيزياء','فلسفة','فكر','منطق','تاريخ','بحث','جامعة','دراسة','مستقبل','ابتكار'],
      gems: [
        '💎 دُرّة علمية: وضعتْ مجامعُ اللغةِ الفصيحةُ «الحَوْسَبَة» و«الخَوَارِزْمِيَّة» (نسبةً لمحمّد بن موسى الخوارزميّ!) و«التَّعَلُّمَ العَمِيق».',
        '💎 دُرّة فكرية: قلْ: «تَظَافَرَتِ الأَدِلَّةُ العِلْمِيَّةُ عَلَى هَذِهِ الفَرَضِيَّةِ» للدلالة على تعاضد البراهين.'
      ],
      recGame: 'nazm',
      nextStep: 'حاورِ المعلّمَ الذكيَّ أونلاين في موضوعٍ علميٍّ أو تقنيٍّ معقّدٍ وتدرَّبْ على تعريبِ مصطلحاته بطلاقة.'
    },
    daily_fluency: {
      id: 'daily_fluency',
      icon: '🌿',
      title: 'الطَّلَاقَةُ الحَيَاتِيَّةُ وَاليَوْمِيَّة',
      short: 'حياتي وتواصلي',
      desc: 'التحدّثُ بالفصحى البيضاءِ الرشيقةِ في المواقفِ اليومية، السفر، الأسرة، وتهذيبِ النفس.',
      keywords: ['يوم','صباح','مساء','سفر','طعام','قهوة','صديق','أهل','أسرة','بيت','سوق','رياضة','صحة','حياة','وقت','راحة','قراءة','هواية','مصر','بلد'],
      gems: [
        '💎 دُرّة يومية: بدلَ «إزّيك عامل إيه؟» قلْ بعفويةٍ لطيفة: «كَيْفَ حَالُكَ اليَوْمَ؟ أَرْجُو أَنْ تَكُونَ بِأَتَمِّ عَافِيَةٍ!».',
        '💎 دُرّة يومية: بدلَ «على فكرة أنا موافقك» قلْ: «بِالمُنَاسَبَةِ، أَنَا أُشَاطِرُكَ هَذَا الرَّأْيَ تَمَامًا!».'
      ],
      recGame: 'blitz',
      nextStep: 'تحدَّ نفسَك في «برق الفصاحة (٦٠ ثانية)» لرفع سرعة البديهة والتحوّل الفوريّ من العامية إلى الفصحى.'
    }
  };

  /* ---------- ٢. إدارة ملف التوجّهات المحفوظ ---------- */
  function defaultPersona(){
    return {
      userName: '',
      customGoal: '',
      preferredId: '', // إن اختار المستخدم مسارًا يدويًّا يُعطى أولوية إضافية
      scores: {
        quran_turath: 25,
        adab_shir: 20,
        media_lead: 20,
        science_thought: 20,
        daily_fluency: 25
      },
      interactions: 0,
      discoveredTopics: [],
      updatesCount: 0,
      lastUpdatedAt: null
    };
  }

  function loadPersona(){
    try{
      const raw = JSON.parse(localStorage.getItem(PERSONA_KEY));
      if(!raw) return defaultPersona();
      const p = Object.assign(defaultPersona(), raw);
      p.scores = Object.assign(defaultPersona().scores, raw.scores || {});
      return p;
    }catch(e){ return defaultPersona(); }
  }
  let persona = loadPersona();
  function savePersona(){
    try{ localStorage.setItem(PERSONA_KEY, JSON.stringify(persona)); }catch(e){}
  }

  /* ---------- ٣. إعدادات الاتّصال السحابي (أونلاين حيّ بدون مفتاح افتراضيًّا!) ---------- */
  function defaultCloudCfg(){
    return {
      mode: 'hybrid', // 'hybrid' (أونلاين + محلي) | 'offline' (محلي فقط)
      provider: 'pollinations', // 'pollinations' (مجاني فوري بلا مفتاح) | 'groq' | 'openrouter' | 'gemini' | 'openai'
      apiKey: '',
      customModel: '',
      manifestUrl: '' // رابط تحديث محتوى اختياري خارجي
    };
  }
  // تشفيرُ المفتاحِ عندَ التخزينِ (نقطةُ التدقيقِ السريعةِ ٣): عبرَ AndroidKeyStore (AES-GCM بعِتادِ الجهازِ) على التطبيقِ، وبصيغةٍ مُغَلِّفةٍ على الويب
  function encodeKey(plain){
    // التخزينُ عبرَ المخزنِ الآمنِ للجهازِ فقط (تدقيقُ الجولةِ الرابعةِ #3): بلا جسرٍ لا يُخزَّنُ المفتاحُ إطلاقًا
    plain = String(plain || '');
    if (!plain) return '';
    try {
      if (window.AndroidBridge && window.AndroidBridge.keystoreEncrypt) {
        const c = window.AndroidBridge.keystoreEncrypt(plain);
        if (c) return 'ks1:' + c;
      }
    } catch (e) {}
    return '';
  }
  function decodeKey(stored){
    const s = String(stored || '');
    if (!s) return '';
    if (s.indexOf('ks1:') === 0) {
      try {
        if (window.AndroidBridge && window.AndroidBridge.keystoreDecrypt) return window.AndroidBridge.keystoreDecrypt(s.slice(4)) || '';
      } catch (e) {}
      return '';
    }
    if (s.indexOf('x1:') === 0) return ''; // صيغةُ الاحتياطِ الضعيفةِ أُزيلتْ (تدقيقُ #3) — أيُّ مفتاحٍ قديمٍ يُهمَلُ
    return ''; // على المتصفحِ لا يُقرأُ مفتاحٌ مخزَّنٌ — يُدخِلُهُ المستخدمُ للجلسةِ فقط
  }
  function loadCloudCfg(){
    try{
      const raw = JSON.parse(localStorage.getItem(CLOUD_CFG_KEY) || '{}');
      if (raw && typeof raw.apiKey === 'string') raw.apiKey = decodeKey(raw.apiKey);
      return Object.assign(defaultCloudCfg(), raw);
    }catch(e){ return defaultCloudCfg(); }
  }
  let cloudCfg = loadCloudCfg();
  function saveCloudCfg(){
    try{
      // بلا جسرٍ (متصفحٌ خالص): المفتاحُ يبقى في الذاكرةِ للجلسةِ فقط ولا يُكتبُ في التخزينِ (تدقيقُ #3)
      const persist = Object.assign({}, cloudCfg, { apiKey: encodeKey(cloudCfg.apiKey || '') });
      localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(persist));
    }catch(e){}
  }

  /* ---------- ٤. المحتوى المخصَّص المتجدّد المحفوظ ---------- */
  function loadDynContent(){
    try{
      return Object.assign({ texts: [], questions: [], coachNotes: [] }, JSON.parse(localStorage.getItem(DYN_CONTENT_KEY) || '{}'));
    }catch(e){ return { texts: [], questions: [], coachNotes: [] }; }
  }
  let dynContent = loadDynContent();
  function saveDynContent(){
    try{ localStorage.setItem(DYN_CONTENT_KEY, JSON.stringify(dynContent)); }catch(e){}
  }

  /* ---------- ٥. تحليل رسالة المستخدم واستكشاف توجّهاته تلقائيًّا ---------- */
  function normSimple(s){
    return String(s || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  }

  function observeUserUtterance(text){
    if(!text || text.trim().length < 2) return;
    persona.interactions++;
    const n = normSimple(text);

    // استخلاص اسم المتعلّم إن عرّف بنفسه («اسمي أحمد» / «أنا سارة»)
    const nameMatch = text.match(/(?:اسمي|أدعى|ادعى)\s+([\u0621-\u064A]{2,14})/);
    if(nameMatch && nameMatch[1]){
      persona.userName = nameMatch[1];
    }

    Object.values(ORIENTATIONS).forEach(orObj => {
      let hits = 0;
      orObj.keywords.forEach(kw => {
        if(n.includes(normSimple(kw))){
          hits++;
          if(!persona.discoveredTopics.includes(kw)){
            persona.discoveredTopics = [kw, ...persona.discoveredTopics].slice(0, 12);
          }
        }
      });
      if(hits > 0){
        persona.scores[orObj.id] = Math.min(100, (persona.scores[orObj.id] || 20) + hits * 6);
      }
    });
    savePersona();
  }

  function recordActivity(orientId, delta){
    if(persona.scores[orientId] !== undefined){
      persona.scores[orientId] = Math.min(100, persona.scores[orientId] + (delta || 3));
      savePersona();
    }
  }

  function getDominantOrientation(){
    if(persona.preferredId && ORIENTATIONS[persona.preferredId]){
      return ORIENTATIONS[persona.preferredId];
    }
    let bestId = 'quran_turath', bestVal = -1;
    Object.entries(persona.scores).forEach(([k, v]) => {
      if(v > bestVal){ bestVal = v; bestId = k; }
    });
    return ORIENTATIONS[bestId] || ORIENTATIONS.quran_turath;
  }

  function getRankedOrientations(){
    const maxScore = Math.max(1, ...Object.values(persona.scores));
    return Object.values(ORIENTATIONS).map(o => ({
      ...o,
      rawScore: persona.scores[o.id] || 20,
      pct: Math.min(100, Math.round((persona.scores[o.id] || 20) / maxScore * 100)),
      isPreferred: persona.preferredId === o.id
    })).sort((a, b) => (b.isPreferred ? 1000 : b.rawScore) - (a.isPreferred ? 1000 : a.rawScore));
  }

  /* ---------- ٦. طبقة الشبكة الهجينة (Native Android Java Bridge + Browser Fetch) ---------- */
  let reqSeq = 0;
  const pendingNativeReqs = {};

  window.__onNativeCloudPost = function(reqId, ok, status, responseBody){
    const cb = pendingNativeReqs[reqId];
    if(!cb) return;
    delete pendingNativeReqs[reqId];
    if(ok && status >= 200 && status < 300){
      cb.resolve(responseBody);
    } else {
      cb.reject(new Error('HTTP ' + status + ': ' + (responseBody || '').slice(0, 140)));
    }
  };

  function postJsonUniversal(url, headersObj, bodyObj, timeoutMs){
    timeoutMs = timeoutMs || 18000;
    const bodyStr = JSON.stringify(bodyObj);

    // ١. إذا كان التطبيق يعمل داخل APK أندرويد ويوفّر الجسر الأصيل المستقرّ (بلا مشاكل CORS مطلقًا)
    if(window.AndroidBridge && typeof window.AndroidBridge.cloudPost === 'function'){
      return new Promise((resolve, reject) => {
        const reqId = 'req_' + (++reqSeq) + '_' + Date.now();
        const timer = setTimeout(() => {
          if(pendingNativeReqs[reqId]){
            delete pendingNativeReqs[reqId];
            reject(new Error('انتهت مهلة الاتصال السحابي'));
          }
        }, timeoutMs);
        pendingNativeReqs[reqId] = {
          resolve: (txt) => { clearTimeout(timer); resolve(txt); },
          reject: (err) => { clearTimeout(timer); reject(err); }
        };
        try{
          window.AndroidBridge.cloudPost(reqId, url, JSON.stringify(headersObj || {}), bodyStr);
        }catch(e){
          clearTimeout(timer);
          delete pendingNativeReqs[reqId];
          reject(e);
        }
      });
    }

    // ٢. في المتصفّح: نجرّب أولًا وكيل الخادم المحلي (/api/cloud-proxy) ثم الاتصال المباشر
    const directFetch = () => new Promise((resolve, reject) => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      fetch(url, {
        method: 'POST',
        headers: Object.assign({ 'Content-Type': 'application/json' }, headersObj || {}),
        body: bodyStr,
        signal: ctrl.signal
      }).then(async res => {
        clearTimeout(timer);
        const txt = await res.text();
        if(!res.ok) throw new Error('HTTP ' + res.status + ': ' + txt.slice(0, 220));
        resolve(txt);
      }).catch(err => {
        clearTimeout(timer);
        reject(err);
      });
    });

    if(typeof location !== 'undefined' && /^https?:$/.test(location.protocol) && proxyAvailable !== false){
      return new Promise((resolve, reject) => {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), timeoutMs);
        fetch('/api/cloud-proxy', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url, headers: headersObj || {}, body: bodyStr }),
          signal: ctrl.signal
        }).then(async res => {
          clearTimeout(timer);
          if(res.status === 404 || res.status === 405 || res.status === 501){
            proxyAvailable = false;
            return directFetch().then(resolve, reject);
          }
          proxyAvailable = true;
          const txt = await res.text();
          if(!res.ok) throw new Error('HTTP ' + res.status + ': ' + txt.slice(0, 220));
          resolve(txt);
        }).catch(err => { clearTimeout(timer); reject(err); });
      });
    }
    return directFetch();
  }
  let proxyAvailable = null;

  // إعادة المحاولة الذكية عند تجاوز حدّ الطلبات المجانية (Retry after Ns)
  async function postWithRetry(url, headersObj, bodyObj, timeoutMs, onWait){
    try{
      return await postJsonUniversal(url, headersObj, bodyObj, timeoutMs);
    }catch(err){
      const msg = String(err && err.message || '');
      const m = msg.match(/Retry after (\d+)\s*s/i);
      if((/HTTP (402|429)/.test(msg)) && m && +m[1] <= 40){
        const waitS = +m[1] + 1;
        if(onWait) onWait(waitS);
        await new Promise(r => setTimeout(r, waitS * 1000));
        return await postJsonUniversal(url, headersObj, bodyObj, timeoutMs);
      }
      throw err;
    }
  }

  function resolveProviderEndpoint(){
    const prov = cloudCfg.provider || 'pollinations';
    if(prov === 'groq'){
      return {
        url: 'https://api.groq.com/openai/v1/chat/completions',
        headers: { 'Authorization': 'Bearer ' + (cloudCfg.apiKey || '').trim() },
        model: cloudCfg.customModel || 'llama-3.3-70b-versatile',
        label: 'Groq Cloud'
      };
    }
    if(prov === 'openrouter'){
      return {
        url: 'https://openrouter.ai/api/v1/chat/completions',
        headers: { 'Authorization': 'Bearer ' + (cloudCfg.apiKey || '').trim() },
        model: cloudCfg.customModel || 'meta-llama/llama-3.3-70b-instruct:free',
        label: 'OpenRouter AI'
      };
    }
    if(prov === 'gemini'){
      return {
        url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
        headers: { 'Authorization': 'Bearer ' + (cloudCfg.apiKey || '').trim() },
        model: cloudCfg.customModel || 'gemini-2.5-flash',
        label: 'Google Gemini'
      };
    }
    if(prov === 'openai'){
      return {
        url: 'https://api.openai.com/v1/chat/completions',
        headers: { 'Authorization': 'Bearer ' + (cloudCfg.apiKey || '').trim() },
        model: cloudCfg.customModel || 'gpt-4o-mini',
        label: 'OpenAI'
      };
    }
    // الافتراضي المجاني الفوري بدون أي مفتاح! (ويقبل مفتاح Pollinations اختياريًّا لإزالة حدّ السرعة)
    return {
      url: 'https://text.pollinations.ai/openai',
      headers: cloudCfg.apiKey ? { 'Authorization': 'Bearer ' + cloudCfg.apiKey.trim() } : {},
      model: 'openai',
      label: 'سحابة فصيح الذكية (مباشر)'
    };
  }

  /* ---------- ٧. المحادثة السحابية الحيّة المدركة لتوجّهات المستخدم ---------- */
  async function chatOnlineWithTutor(userText, chatHistory, localAnalysis, weaknessHint, onWait){
    observeUserUtterance(userText);
    if(cloudCfg.mode === 'offline'){
      return { source: 'local', reply: localAnalysis.reply, recast: localAnalysis.recast, badge: '🧠 محرك فصيح المدمج (أوفلاين)' };
    }

    const dom = getDominantOrientation();
    const ep = resolveProviderEndpoint();
    if(cloudCfg.provider !== 'pollinations' && !cloudCfg.apiKey){
      // إن اختار مزوّدًا بمفتاح ولم يُدخل المفتاح بعد، نعود تلقائيًّا للسحابة المجانية الفورية
      ep.url = 'https://text.pollinations.ai/openai';
      ep.headers = {};
      ep.model = 'openai';
      ep.label = 'سحابة فصيح الذكية (مباشر)';
    }

    const localDiagNotes = [];
    if(localAnalysis && localAnalysis.recast && localAnalysis.recast !== userText){
      localDiagNotes.push('الصياغة الفصيحة المقترحة لعبارة المتعلم: «' + localAnalysis.recast + '»');
    }
    if(localAnalysis && localAnalysis.grammarFixes && localAnalysis.grammarFixes.length){
      localDiagNotes.push('ملاحظة نحوية رصدها المحلل المحلي: ' + localAnalysis.grammarFixes.map(g => g.rule).join(' | '));
    }

    const sysPrompt = [
      'أنتَ «المعلّمُ فصيح»، مربٍّ لغويٌّ عربيٌّ حكيمٌ ودودٌ واسعُ الاطّلاع في علوم العربية (النحو، الصرف، البلاغة، فقه اللغة، وأصولها).',
      persona.userName ? `اسمُ المتعلّم: «${persona.userName}» — نادِه بلطفٍ وتشجيع.` : '',
      `التوجّهُ الفكريُّ والاهتمامُ الأبرزُ للمتعلّم هو: «${dom.title}» (${dom.desc}).`,
      persona.customGoal ? `هدفُه الشخصيُّ المعلَن: «${persona.customGoal}».` : '',
      persona.discoveredTopics.length ? `مواضيعُ تستهويه ظهرت في حواراته: (${persona.discoveredTopics.slice(0, 6).join('، ')}).` : '',
      weaknessHint ? `نقاطُ ضعفه الصوتية المسجَّلة ليُراعيَها التدريب: (${weaknessHint}).` : '',
      localDiagNotes.length ? `تشخيصٌ مساعِد من المحلّل الصرفي المحلي لرسالته الحالية: ${localDiagNotes.join(' — ')}.` : '',
      'منهجُك التربويُّ الصارم:',
      '١. تحدَّثْ بعربيةٍ فصحى مشكولةٍ تشكيلًا واضحًا سليمًا (دون مبالغةٍ مُثقِلة)، بأسلوبٍ أبويٍّ مشجّعٍ غيرِ جافّ.',
      '٢. إن كان في كلامِ المتعلّم لفظةٌ عاميةٌ أو لحنٌ نحويّ، فأعِدْ صياغةَ معناه في مطلعِ ردِّك بصورةٍ طبيعيةٍ لطيفةٍ (بين قوسينِ مزدوجينِ «...») دون توبيخ، وإن سألَ سؤالًا علميًّا في النحو أو الصرف أو البلاغة فأجبْه إجابةً محقَّقةً شافيةً مع الشاهد.',
      '٣. اربطْ أمثلتَك وحوارَك بتوجّهِ المتعلّم («' + dom.short + '») لتنميةِ شغفِه وتوسيعِ ثروتِه اللفظية فيه.',
      '٤. اختمْ ردَّك دائمًا بسؤالٍ حواريٍّ ذكيٍّ واحدٍ يستحثُّه على النطقِ والتفكيرِ بالفصحى (اجعلِ الردَّ موجزًا غنيًّا بين ٣ إلى ٦ جمل).'
    ].filter(Boolean).join('\n');

    const recentMsgs = (chatHistory || []).slice(-6).map(m => ({
      role: m.who === 'user' ? 'user' : 'assistant',
      content: m.text
    }));
    if(!recentMsgs.length || recentMsgs[recentMsgs.length - 1].content !== userText){
      recentMsgs.push({ role: 'user', content: userText });
    }

    try{
      const rawTxt = await postWithRetry(ep.url, ep.headers, {
        model: ep.model,
        messages: [
          { role: 'system', content: sysPrompt },
          ...recentMsgs
        ],
        temperature: 0.7
      }, 25000, onWait);

      let aiReply = '';
      try{
        const parsed = JSON.parse(rawTxt);
        aiReply = (parsed.choices && parsed.choices[0] && parsed.choices[0].message && parsed.choices[0].message.content) || '';
      }catch(parseErr){
        // بعض البوابات قد تعيد نصًّا مباشرًا إن لم يكن JSON
        if(rawTxt && rawTxt.trim().length > 10 && !rawTxt.trim().startsWith('<')){
          aiReply = rawTxt.trim();
        }
      }

      aiReply = aiReply.trim();
      if(!aiReply) throw new Error('استجابة فارغة');

      return {
        source: 'cloud',
        reply: aiReply,
        recast: (localAnalysis && localAnalysis.hasAdjustment) ? localAnalysis.recast : null,
        badge: '🌐 ' + ep.label + ' • مخصّص لتوجّهك (' + dom.short + ')'
      };
    }catch(netErr){
      // سقوطٌ سلسٌ فوريٌّ للمحرّك العصبيّ المدمج دون أي انقطاع!
      return {
        source: 'local_fallback',
        reply: localAnalysis.reply,
        recast: localAnalysis.recast,
        badge: '🧠 المحرك المدمج (تعذّر الوصول للسحابة حاليًّا)'
      };
    }
  }

  /* ---------- ٧.ب. استدعاء سحابيّ عامّ لمهام التحرير اللغوي (تفصيح شريط الاقتراحات ونحوها) ---------- */
  async function cloudComplete(systemText, userText, timeoutMs, onWait){
    if(cloudCfg.mode === 'offline') throw new Error('الوضع المحلي مفعّل');
    const ep = resolveProviderEndpoint();
    if(cloudCfg.provider !== 'pollinations' && !cloudCfg.apiKey){
      ep.url = 'https://text.pollinations.ai/openai';
      ep.headers = {};
      ep.model = 'openai';
      ep.label = 'سحابة فصيح الذكية (مباشر)';
    }
    const rawTxt = await postWithRetry(ep.url, ep.headers, {
      model: ep.model,
      messages: [
        { role: 'system', content: systemText },
        { role: 'user', content: userText }
      ],
      temperature: 0.3
    }, timeoutMs || 22000, onWait);
    let out = '';
    try{
      const parsed = JSON.parse(rawTxt);
      out = (parsed.choices && parsed.choices[0] && parsed.choices[0].message && parsed.choices[0].message.content) || '';
    }catch(parseErr){
      if(rawTxt && rawTxt.trim().length > 5 && !rawTxt.trim().startsWith('<')) out = rawTxt.trim();
    }
    if(!out) throw new Error('استجابة سحابية فارغة');
    return { text: out, label: ep.label };
  }

  /* ---------- ٨. التحديث الذكي المتجدد للمحتوى (يولّد نصوصًا وألعابًا حسب توجّهات المستخدم!) ---------- */
  const OFFLINE_ORIENTATION_PACKS = {
    quran_turath: {
      text: {
        title: 'مِنْ رَوَائِعِ الإِعْجَازِ البَيَانِيِّ (مخصَّصٌ لتوجّهك التراثي)',
        level: 'تحديثٌ مخصّص • تراثي',
        focus: 'الضاد، الظاء، القاف، تحقيق الإعراب',
        text: 'تَأَمَّلْ دِقَّةَ اللِّسَانِ العَرَبِيِّ المُبِينِ حِينَ يُفَرِّقُ بَيْنَ الخُشُوعِ وَالخُضُوعِ؛ فَالخُشُوعُ سُكُونُ الجَوَارِحِ عَنْ إِجْلَالٍ وَمَهَابَةٍ فِي القَلْبِ، وَالبَيَانُ الحَقُّ نُورٌ يَقْذِفُهُ اللَّهُ فِي صَدْرِ مَنْ أَخْلَصَ النِّيَّةَ وَأَقَامَ مِيزَانَ الحُرُوفِ.'
      },
      questions: [
        {
          kind: 'mcq', tier: 2, _sci: 'usul',
          science: 'تحديثٌ مخصّص • فقه اللغة القرآني',
          prompt: 'ما الفرقُ الدلاليُّ الدقيقُ في الاستعمالِ القرآنيّ بين «الرِّيح» (بالإفراد) و«الرِّيَاح» (بالجمع) في الأغلب الأعمّ؟',
          options: [
            'تَرِدُ «الرِّيَاحُ» بالجمعِ في سياقِ الرَّحمةِ والبُشرى والغيث، وتَرِدُ «الرِّيحُ» بالإفرادِ في سياقِ الشدَّةِ والعذاب!',
            'لا فرقَ بينهما في السياق القرآني البتّة',
            'الرِّيحُ للنسيمِ العليلِ والرياحُ للعواصفِ المهلكة',
            'الرياحُ جمعُ قلّةٍ والريحُ جمعُ كثرة'
          ],
          answer: 0,
          explain: 'لطيفةٌ بيانيةٌ قرآنيةٌ شهيرةٌ نبّه عليها الثعالبيّ والراغبُ الأصفهانيّ: لأنّ رياحَ الرحمةِ تأتي متناسمةً من جهاتٍ متعدّدةٍ متلائمة، أمّا ريحُ العذابِ فتأتي عاصفةً من وجهةٍ واحدة!'
        }
      ],
      coachNote: 'تمّت إضافةُ نصٍّ تراثيٍّ مشكولٍ ومسألةٍ في الإعجازِ الدلاليّ القرآنيّ لتنميةِ مسارِك التراثيّ والقرآنيّ!'
    },
    adab_shir: {
      text: {
        title: 'سِحْرُ البَيَانِ فِي لَيْلِ الشُّعَرَاءِ (مخصَّصٌ لتوجّهك الأدبي)',
        level: 'تحديثٌ مخصّص • أدبي',
        focus: 'العين، الغين، الراء، الموسيقى الشعرية',
        text: 'إِذَا سَجَا اللَّيْلُ وَرَقَّ نَسِيمُ السَّحَرِ، أَرْهَفَ الشَّاعِرُ سَمْعَهُ لِهَمْسِ النُّجُومِ وَحَفِيفِ الأَغْصَانِ، فَصَاغَ مِنَ المَعَانِي الشَّارِدَةِ قَلَائِدَ مِنْ ذَهَبٍ تَبْقَى عَلَى جَبِينِ الدَّهْرِ خَالِدَةً لَا تَبْلَى.'
      },
      questions: [
        {
          kind: 'mcq', tier: 2, _sci: 'balagha',
          science: 'تحديثٌ مخصّص • أسرار البلاغة الشعرية',
          prompt: 'في قولِ امرئِ القيسِ يصفُ الليلَ:\nوَلَيْلٍ كَمَوْجِ البَحْرِ أَرْخَى سُدُولَهُ ۞ عَلَيَّ بِأَنْوَاعِ الهُمُومِ لِيَبْتَلِي\nبِمَ يُعْرَبُ الاسمُ المجرورُ «لَيْلٍ» بعدَ واوِ رُبَّ؟',
          options: [
            'مبتدأٌ مجرورٌ لفظًا بحرفِ الجرِّ الشبيهِ بالزائدِ (رُبَّ المحذوفة بعد الواو) مرفوعٌ محلًّا!',
            'اسمٌ معطوفٌ على محذوفٍ منصوب',
            'مفعولٌ معه مجرورٌ بالكسرة',
            'مضافٌ إليه بعد الواو'
          ],
          answer: 0,
          explain: 'شاهدٌ نحويٌّ وبلاغيٌّ عظيم! الواوُ هي «واوُ رُبَّ»، و«رُبَّ» حرفُ جرٍّ شبيهٌ بالزائدِ يجرُّ النكرةَ لفظًا ويبقى محلُّها الرفعَ على الابتداءِ (وخبرُه جملة «أرخى سدولَه»)!'
        }
      ],
      coachNote: 'تمّت إضافةُ لوحةٍ نثريةٍ شاعريةٍ ومسألةٍ في إعرابِ الشواهدِ الشعريةِ وبلاغتِها خصيصًا لذائقتك الأدبية!'
    },
    media_lead: {
      text: {
        title: 'هَيْبَةُ المِنَصَّةِ وَفَصَاحَةُ القَائِدِ (مخصَّصٌ لتوجّهك الإعلامي)',
        level: 'تحديثٌ مخصّص • إعلامي ومهني',
        focus: 'الجهارة الصوتية، الوقف والابتداء، سلامة التراكيب',
        text: 'إِنَّ البَلَاغَةَ فِي مَحَافِلِ القِيَادَةِ وَالإِعْلَامِ لَيْسَتْ تَزْوِيقًا لَفْظِيًّا فَحَسْبُ، بَلْ هِيَ قُدْرَةٌ عَلَى إِيصَالِ الفِكْرَةِ الحَاسِمَةِ بِأَوْجَزِ عِبَارَةٍ وَأَنْصَعِ حُجَّةٍ وَأَثْبَتِ جَنَانٍ أَمَامَ الجَمَاهِيرِ.'
      },
      questions: [
        {
          kind: 'mcq', tier: 2, _sci: 'usul',
          science: 'تحديثٌ مخصّص • فصحى الإعلام والقيادة',
          prompt: 'شاعَ في نشراتِ الأخبارِ قولُهم: «التقى الرئيسُ بـنظيرِه» و«أجابَ عَلى السؤالِ»؛ فما التَّعبيرُ الأفصحُ الأعلى في الاستعمالِ العربيّ الأصيل؟',
          options: [
            '«الْتَقَى الرَّئِيسُ نَظِيرَهُ» (بنصب المفعول مباشرةً دون الباء)، و«أَجَابَ عَنِ السُّؤَالِ» (بعن لا على)!',
            'إدخالُ حرفِ الجرّ «إلى» بعد التقى',
            'جزمُ الفعلِ الماضي بعد التقى',
            'تثنيةُ الفاعلِ وجوبًا في الفعلِ الماضي'
          ],
          answer: 0,
          explain: 'تحقيقٌ أسلوبيٌّ رفيعٌ للإعلاميين والخطباء: الفعلُ «التقى» في الفصيح العالي يتعدّى بنفسه («التقيتُ زيدًا»، ومنه قوله تعالى: يَوْمَ الْتَقَى الْجَمْعَانِ)، ويُقال «أجابَ عن السؤالِ» أي كشفَ عنه!'
        }
      ],
      coachNote: 'تمّ تزويدُ تطبيقك بنصٍّ خطابيٍّ إعلاميٍّ وتدريبٍ في تصحيحِ لغةِ الإعلامِ والمحافلِ الرسمية!'
    },
    science_thought: {
      text: {
        title: 'العَرَبِيَّةُ وَلُغَةُ الذَّكَاءِ الاصْطِنَاعِيِّ (مخصَّصٌ لتوجّهك العلمي)',
        level: 'تحديثٌ مخصّص • علمي وفكري',
        focus: 'الدقة المنطقية، المصطلحات العلمية، القاف والضاد',
        text: 'تَمْتَازُ اللُّغَةُ العَرَبِيَّةُ بِبِنْيَةٍ اشْتِقَاقِيَّةٍ رِيَاضِيَّةٍ مُدْهِشَةٍ؛ إِذْ تَتَوَلَّدُ مِنْ جِذْرٍ ثُلَاثِيٍّ وَاحِدٍ عَشَرَاتُ الصِّيَغِ القِيَاسِيَّةِ الدَّقِيقَةِ، مِمَّا يَجْعَلُهَا مِنْ أَغْنَى اللُّغَاتِ الإِنْسَانِيَّةِ قَابِلِيَّةً لِلْحَوْسَبَةِ وَالتَّمْثِيلِ الدَّلَالِيِّ.'
      },
      questions: [
        {
          kind: 'mcq', tier: 2, _sci: 'usul',
          science: 'تحديثٌ مخصّص • التعريب العلمي والمجامع',
          prompt: 'بأيِّ آليّةٍ من آليّاتِ «أصولِ اللغةِ العربية» صاغَ العلماءُ والمجامعُ كلماتٍ علميةً مثلَ «بَرْمَجَة» و«حَوْسَبَة» و«كَهْرُومِغْنَاطِيسِيّ»؟',
          options: [
            'بآليَّةِ «التَّعْرِيبِ القِيَاسِيِّ وَالاشتقاقِ الرُّباعيّ وَالنَّحْتِ العِلْمِيّ» الموافِق لأوزان العرب!',
            'بإلغاءِ الميزانِ الصرفيّ كلّيًّا',
            'باستعمالِ الألفاظِ الأعجميةِ دونَ إخضاعِها لقواعدِ العربية',
            'بالقلبِ المكانيّ السماعيّ فقط'
          ],
          answer: 0,
          explain: 'مرونةٌ عبقريةٌ في العربية! أُخضِعَتْ «بَرْنَامَج» لوزنِ الرباعيّ فاشتُقَّ منها «بَرْمَجَ يُبَرْمِجُ بَرْمَجَةً»، ومن «حاسوب» اشتُقَّت «حَوْسَبَة» على فَوْعَلَة، ونُحِتت «كهرومغناطيسي» للدلالة على التركيب العلمي المزدوج!'
        }
      ],
      coachNote: 'تمّ تحديثُ مكتبتك بنصٍّ علميٍّ حاسوبيٍّ مشكولٍ ومسألةٍ في فقهِ المصطلحِ العلميِّ المعاصر!'
    },
    daily_fluency: {
      text: {
        title: 'فَصَاحَةُ الصَّبَاحِ وَأُنْسُ الحَدِيثِ (مخصَّصٌ لطلاقتك اليومية)',
        level: 'تحديثٌ مخصّص • طلاقة يومية',
        focus: 'سلاسة النبر، الربط الصوتي، الذال والثاء',
        text: 'مَا أَجْمَلَ أَنْ يَبْدَأَ المَرْءُ يَوْمَهُ بِنَفْسٍ مُطْمَئِنَّةٍ وَكَلِمَةٍ طَيِّبَةٍ رَشِيقَةٍ؛ فَالفُصْحَى لَيْسَتْ لُغَةَ الكُتُبِ القَدِيمَةِ فَقَطْ، بَلْ هِيَ لِسَانٌ حَيٌّ دَافِئٌ يَتَّسِعُ لِابْتِسَامَةِ الصَّدِيقِ وَحَدِيثِ القَهْوَةِ وَمَوَاقِفِ الحَيَاةِ.'
      },
      questions: [
        {
          kind: 'mcq', tier: 1, _sci: 'usul',
          science: 'تحديثٌ مخصّص • فصحى الحياة اليومية',
          prompt: 'إذا أردتَ أن تعتذرَ لصديقٍ بلباقةٍ وفصاحةٍ عذبةٍ عن تأخُّرِك قليلًا، فأيُّ العباراتِ التاليةِ هي الأفصحُ والأدقُّ؟',
          options: [
            '«مَعْذِرَةً عَلَى إِبْطَائِي يَا صَدِيقِي، فَقَدْ حَبَسَنِي طَارِئٌ فِي الطَّرِيقِ!»',
            '«آسف على التأخير أصل الطريق كان زحمة خالص»',
            '«أعتذرُ منكَ بالتأخُّرِ الغيرِ مقصود»',
            '«سوفَ لن أتأخَّرُ مرَّةً ثانيةً»'
          ],
          answer: 0,
          explain: 'عبارةٌ رشيقةٌ فصيحةٌ خاليةٌ من العامية ومن الأخطاء الشائعة (مثل «الغير مقصود» أو «سوف لن» أو «أعتذر منك» بدَل «أعتذر إليك» أو «معذرةً»)!'
        }
      ],
      coachNote: 'تمّ توليدُ نصٍّ حياتيٍّ سلسٍ وتحدٍّ في الفصحى اليومية الرشيقة لتطوير طلاقتك التلقائية!'
    }
  };

  async function generatePersonalizedUpdate(weakLettersStr, onWait){
    const dom = getDominantOrientation();
    let addedText = null, addedQuestions = [], coachNote = '';
    let usedCloud = false;

    // ١. إن وُجد رابط تحديث خارجي (Manifest URL) نجربه أوّلًا
    if(cloudCfg.manifestUrl && cloudCfg.manifestUrl.startsWith('https:')){
      try{
        const res = await fetch(cloudCfg.manifestUrl);
        if(res.ok){
          const remoteJson = await res.json();
          if(remoteJson.readingText) addedText = remoteJson.readingText;
          if(Array.isArray(remoteJson.questions)) addedQuestions = remoteJson.questions;
          coachNote = remoteJson.note || 'تمّ جلبُ التحديثِ الخارجيِّ بنجاح!';
          usedCloud = true;
        }
      }catch(e){}
    }

    // ٢. التوليد السحابي الحيّ المخصّص لتوجّهات المستخدم ونقاط ضعفه عبر الذكاء الاصطناعي أونلاين!
    if(!addedText && cloudCfg.mode !== 'offline'){
      const ep = resolveProviderEndpoint();
      if(cloudCfg.provider !== 'pollinations' && !cloudCfg.apiKey){
        ep.url = 'https://text.pollinations.ai/openai'; ep.headers = {}; ep.model = 'openai';
      }
      const prompt = [
        'أنتَ مصمِّمُ مناهجَ لغويةٍ خبيرٌ في تطبيق «فصيح».',
        `ولِّدْ حزمةَ تحديثٍ تعليميةٍ عربيةٍ جديدةً مخصَّصةً لمتعلِّمٍ توجُّهُه الفكريُّ هو: «${dom.title}» (${dom.desc}).`,
        persona.customGoal ? `هدفُه الشخصي: «${persona.customGoal}».` : '',
        weakLettersStr ? `الحروفُ التي يحتاجُ لتكثيفِ التدريبِ على نطقها في نصّ القراءة: (${weakLettersStr}).` : '',
        'أعِدِ النتيجةَ بصيغة JSON نقيّةٍ فقط (دون أي نصّ خارج JSON) وفق الهيكل الآتي تمامًا:',
        '{',
        '  "readingText": {',
        '    "title": "عنوان النصّ المشكول",',
        '    "focus": "الحروف والمهارة المستهدفة",',
        '    "text": "فقرة عربية فصيحة بليغة مشكولة بالكامل بالحركات من 35 إلى 50 كلمة تدور حول توجّه المتعلم وتكثّف الحروف المستهدفة"',
        '  },',
        '  "question": {',
        '    "science": "النحو أو الصرف أو البلاغة أو أصول اللغة",',
        '    "prompt": "سؤال علمي دقيق عميق مستوحًى من نفس المجال",',
        '    "options": ["الخيار الصحيح الأول دائمًا هنا", "خيار خاطئ مقنع 1", "خيار خاطئ مقنع 2", "خيار خاطئ مقنع 3"],',
        '    "explain": "تعليل علمي وافٍ يشرح القاعدة والشاهد"',
        '  },',
        '  "coachNote": "رسالة تحفيزية قصيرة تخبر المتعلّم كيف ينمّي هذا التحديث توجّهه"',
        '}'
      ].filter(Boolean).join('\n');

      try{
        const raw = await postWithRetry(ep.url, ep.headers, {
          model: ep.model,
          messages: [
            { role: 'system', content: 'You output strictly valid UTF-8 JSON only without markdown fences.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.75
        }, 30000, onWait);

        let contentStr = raw;
        try{
          const outer = JSON.parse(raw);
          if(outer.choices && outer.choices[0] && outer.choices[0].message){
            contentStr = outer.choices[0].message.content;
          }
        }catch(e){}

        // استخلاص كائن JSON بأمان
        const firstBrace = contentStr.indexOf('{');
        const lastBrace = contentStr.lastIndexOf('}');
        if(firstBrace !== -1 && lastBrace > firstBrace){
          const j = JSON.parse(contentStr.slice(firstBrace, lastBrace + 1));
          if(j.readingText && j.readingText.text && j.readingText.text.length > 25){
            addedText = {
              id: Date.now(),
              title: '✨ ' + (j.readingText.title || 'نصٌّ سحابيٌّ مخصَّص'),
              level: 'تحديثٌ سحابيّ • ' + dom.short,
              focus: j.readingText.focus || dom.short,
              text: j.readingText.text
            };
            usedCloud = true;
          }
          if(j.question && j.question.prompt && Array.isArray(j.question.options) && j.question.options.length >= 3){
            addedQuestions.push({
              kind: 'mcq',
              tier: 2,
              _sci: (function(sc){ sc = normSimple(sc || ''); if(sc.includes('نحو') || sc.includes('اعراب')) return 'nahw'; if(sc.includes('صرف') || sc.includes('اشتقاق')) return 'sarf'; if(sc.includes('بلاغ') || sc.includes('عروض') || sc.includes('بيان')) return 'balagha'; return 'usul'; })(j.question.science),
              science: '☁️ تحديثٌ سحابيّ • ' + (j.question.science || dom.short),
              prompt: j.question.prompt,
              options: j.question.options.slice(0, 4),
              answer: 0,
              explain: j.question.explain || 'مسألةٌ مولَّدةٌ خصيصًا لتنميةِ توجّهك اللغويّ والفكريّ.'
            });
          }
          if(j.coachNote) coachNote = j.coachNote;
        }
      }catch(cloudGenErr){
        // ننتقل بسلاسة للحزمة الذكية المحلية إن تعذّر التوليد السحابي
      }
    }

    // ٣. احتياطي فوري مضمون ١٠٠٪ إن انقطع الإنترنت
    if(!addedText){
      const pack = OFFLINE_ORIENTATION_PACKS[dom.id] || OFFLINE_ORIENTATION_PACKS.quran_turath;
      addedText = Object.assign({ id: Date.now() }, pack.text);
      addedQuestions = pack.questions.map(q => Object.assign({}, q));
      coachNote = pack.coachNote;
    }

    // حفظ النصوص والتحديات المولَّدة ليستخدمها المتعلّم دائمًا
    const isDupText = dynContent.texts.some(t => t.text === addedText.text);
    if(!isDupText){
      dynContent.texts.unshift(addedText);
      dynContent.texts = dynContent.texts.slice(0, 15);
    }
    addedQuestions.forEach(q => {
      if(!dynContent.questions.some(old => old.prompt === q.prompt)){
        dynContent.questions.unshift(q);
      }
    });
    dynContent.questions = dynContent.questions.slice(0, 25);
    if(coachNote){
      dynContent.coachNotes.unshift({ date: new Date().toLocaleDateString('ar-EG'), note: coachNote, cloud: usedCloud });
      dynContent.coachNotes = dynContent.coachNotes.slice(0, 8);
    }
    saveDynContent();

    persona.updatesCount = (persona.updatesCount || 0) + 1;
    persona.lastUpdatedAt = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
    savePersona();

    if(window.FaseehGames && window.FaseehGames.Audio){
      window.FaseehGames.Audio.play('sync');
    }

    return {
      usedCloud,
      orientation: dom,
      addedText,
      addedQuestionsCount: addedQuestions.length,
      coachNote
    };
  }

  window.FaseehPersonaCloud = {
    ORIENTATIONS,
    getPersona: () => persona,
    setPreferredOrientation: (id) => { persona.preferredId = id; if(id && persona.scores[id] !== undefined) persona.scores[id] = Math.min(100, persona.scores[id] + 15); savePersona(); },
    setUserProfile: (name, goal) => { persona.userName = (name || '').trim(); persona.customGoal = (goal || '').trim(); savePersona(); },
    observeUserUtterance,
    recordActivity,
    getDominantOrientation,
    getRankedOrientations,
    getCloudConfig: () => cloudCfg,
    updateCloudConfig: (patch) => { Object.assign(cloudCfg, patch || {}); saveCloudCfg(); },
    chatOnlineWithTutor,
    cloudComplete,
    generatePersonalizedUpdate,
    getCustomTexts: () => dynContent.texts || [],
    getCustomQuestions: () => dynContent.questions || [],
    getCoachNotes: () => dynContent.coachNotes || []
  };
})();

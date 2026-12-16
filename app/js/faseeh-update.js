/* ============================================================
   فَصِيح — نظام فحص التحديثات (Update Checker)
   يتحقق من رابط موقع المطوّر (version.json) ويخطر المستخدم
   بوجود نسخة أحدث مع زر تحميل مباشر.
   إعدادات الرابط: نافذة «لمحة عن التطبيق» داخل التطبيق، أو
   عدّل DEFAULT_UPDATE_URL هنا ثم أعد البناء.
   ============================================================ */
(function () {
  'use strict';

  const LS_KEY = 'faseeh_update_url';
  const LS_LAST = 'faseeh_update_last';
  // ⬇️ بعد رفع الموقع ضع رابطه هنا (مثال: https://username.github.io/faseeh/version.json)
  const DEFAULT_UPDATE_URL = 'https://fasee7.github.io/fasee7/version.json';

  function getURL() {
    try { return (localStorage.getItem(LS_KEY) || DEFAULT_UPDATE_URL || '').trim(); }
    catch (e) { return DEFAULT_UPDATE_URL || ''; }
  }

  function appVersion() {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.appVersion === 'function') {
        return JSON.parse(window.AndroidBridge.appVersion() || '{}');
      }
    } catch (e) {}
    // لا رقمَ إصدارٍ مكتوبًا في الواجهة: البيانُ (AndroidManifest.xml) هو المصدرُ الوحيد،
    // والجسرُ الأصليُّ يقدّم نسخةَ APK الحقيقية. بلا جسرٍ (نسخةُ الويب) يبقى الرقمُ مجهولًا.
    return { code: 0, name: '' };
  }

  // جلب JSON عبر الجسر الأصيل (GET) أو fetch في الويب
  function fetchJSON(url) {
    return new Promise((resolve, reject) => {
      if (window.AndroidBridge && typeof window.AndroidBridge.cloudGet === 'function') {
        const reqId = 'upd_' + Date.now();
        window.__onNativeCloudPost = window.__onNativeCloudPost || function (rid, ok, status, body) {};
        const handler = (rid, ok, status, body) => {
          if (rid !== reqId) return;
          delete window.__updHandlers;
          if (ok) { try { resolve(JSON.parse(body)); } catch (e) { reject(e); } }
          else reject(new Error('HTTP ' + status));
        };
        // نربط عبر غلاف واحد
        const prev = window.__onNativeCloudPost;
        window.__onNativeCloudPost = function (rid, ok, status, body) {
          if (rid === reqId) { handler(rid, ok, status, body); if (prev) try { prev(rid, ok, status, body); } catch (e) {} }
          else if (prev) try { prev(rid, ok, status, body); } catch (e) {}
        };
        try { window.AndroidBridge.cloudGet(reqId, url, '{}'); }
        catch (e) { reject(e); }
        setTimeout(() => reject(new Error('timeout')), 15000);
        return;
      }
      fetch(url, { cache: 'no-store' })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(resolve, reject);
      setTimeout(() => reject(new Error('timeout')), 15000);
    });
  }

  function openURL(url) {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.openExternal === 'function') {
        window.AndroidBridge.openExternal(url); return;
      }
      window.open(url, '_blank');
    } catch (e) {}
  }

  function el(html) {
    // تدقيقٌ حرج: firstChild كان يُسقِطُ كلَّ جذرٍ بعدَ الأوّل (قالبٌ ذو جذرين ⇒ زرٌّ مفقود ⇒ TypeError).
    // الآن: جذرٌ واحد ⇒ العنصرُ نفسُه (السلوكُ القديم)، وأكثرُ من جذرٍ ⇒ قطعةٌ تحملُ الأبناءَ كلَّهم.
    const t = document.createElement('template');
    t.innerHTML = String(html == null ? '' : html).trim();
    const kids = t.content.children;
    if (kids.length <= 1) return t.content.firstElementChild || t.content.firstChild;
    return t.content;
  }

  /* ── تنظيفُ محتوى التحديثِ القادمِ من الإنترنت (تدقيقٌ أمنيٌّ ٥.١٢) ──
     نصوصُ version.json تُهرَّبُ HTMLَ ثم تُحوَّلُ الروابطُ — ولا تُقبلُ إلا https — فلا يُمكنُ
     لأيِّ محتوىٍ خارجيٍّ حقنُ أكوادٍ أو فتحُ مخططاتٍ غيرِ آمنة. */
  // التحقُّقُ البنيويُّ لملفِّ التحديثِ الواردِ من رابطٍ يحدّدهُ المستخدمُ: أنواعٌ وحدودٌ صارمةٌ ثم تهريبٌ عندَ العرضِ
  function validManifest(m) {
    if (!m || typeof m !== 'object' || Array.isArray(m)) return false;
    if (typeof m.versionCode !== 'number' || !Number.isInteger(m.versionCode) || m.versionCode < 0 || m.versionCode > 1000000) return false;
    if (typeof m.versionName !== 'string' || !/^[0-9.]{1,12}$/.test(m.versionName)) return false;
    if (m.notes !== undefined && m.notes !== null && typeof m.notes !== 'string') return false;
    if (m.notes && m.notes.length > 2000) return false;
    if (m.apkUrl !== undefined && m.apkUrl !== null && !/^https:\/\//i.test(String(m.apkUrl))) return false;
    if (m.minSupportedCode !== undefined && !Number.isInteger(Number(m.minSupportedCode))) return false;
    if (!/^https:\/\//i.test(m.apkUrl || '')) return false; // بندُ الخطرِ من مراجعةِ الجولةِ السادسةِ — رابطُ الـAPK https فقط
    return true;
  }

  function escHtml(x) {
    return String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function safeNotes(t) {
    let s = escHtml(String(t == null ? '' : t).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' '));
    s = s.replace(/(https:\/\/[^\s<>"']+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;">$1</a>');
    return s.replace(/\n/g, '<br>');
  }
  function safeURL(u) {
    const s = String(u == null ? '' : u).trim();
    return /^https:\/\//i.test(s) ? s : '';
  }
  function openAppUrl(m) {
    const u = safeURL(m && m.apkUrl);
    if (u) openURL(u);
  }

  function showUpdateSheet(manifest, current) {
    const sheet = el(`<div class="v5-overlay"><div class="v5-sheet update-sheet">
      <button class="v5-close">✕</button>
      <div class="upd-hero"><span class="upd-ic">🚀</span>
        <div><b>نسخة أحدث متاحة!</b><small>نسختك: ${escHtml(current.name) || '؟'} — الأحدث: ${escHtml(manifest.versionName) || '؟'}</small></div></div>
      ${manifest.notes ? `<p class="sub upd-notes">${safeNotes(manifest.notes)}</p>` : ''}
      <div class="dev-links">
        <button class="v5-btn gold" id="updGo">⬇️ تحميل النسخة الأحدث</button>
        <button class="v5-btn green" id="updLater">لاحقًا</button>
      </div>
    </div></div>`);
    document.body.appendChild(sheet);
    sheet.querySelector('.v5-close').addEventListener('click', () => sheet.remove());
    sheet.querySelector('#updLater').addEventListener('click', () => sheet.remove());
    sheet.querySelector('#updGo').addEventListener('click', () => {
      openAppUrl(manifest);
      sheet.remove();
    });
  }

  function showHomeBanner(manifest) {
    const home = document.getElementById('screen-home');
    if (!home || document.getElementById('updateBanner')) return;
    const anchor = home.querySelector('.stats-strip');
    if (!anchor) return;
    const b = el(`<div id="updateBanner" class="update-banner">
      <div><b>🚀 تحديث جديد متاح: ${escHtml(manifest.versionName) || ''}</b><small>${manifest.notes ? escHtml(String(manifest.notes).slice(0, 70)) : 'حمّل النسخة الأحدث الآن'}</small></div>
      <button class="db-btn">تحديث</button></div>`);
    home.insertBefore(b, anchor);
    b.querySelector('button').addEventListener('click', () => openAppUrl(manifest));
    b.addEventListener('click', e => { if (e.target.tagName !== 'BUTTON') openAppUrl(manifest); });
  }

  async function check(manual) {
    const url = getURL();
    if (url && !/^https:\/\//i.test(url)) { if (manual) window.toast && toast('⚠️ رابط التحديث يجب أن يكون https'); return null; } // تدقيقُ #4
    if (manual && !url) {
      window.toast && toast('⚠️ أضف رابط موقع التحديثات في «لمحة عن التطبيق» أولًا');
      return null;
    }
    if (!url) return null;
    let manifest;
    try {
      manifest = await fetchJSON(url);
      if (!validManifest(manifest)) { manifest = null; } // محتوىٌ بنيتهُ فاسدةٌ يُرفضُ كليًّا (نقطةُ التدقيقِ السريعةِ ٢)
      if (manifest) { try { localStorage.setItem(LS_LAST, String(Date.now())); } catch (e) {} } // التوقيتُ بعدَ نجاحِ الجلبِ لا قبلَه (تدقيقُ #17)
    }
    catch (e) {
      if (manual) window.toast && toast('☁️ تعذّر الوصول لخدمة التحديث — تحقق من الإنترنت');
      return null;
    }
    if (!manifest) { if (manual) window.toast && toast('⚠️ ملف التحديث ببنية غير صالحة — راجع رابط التحديثات'); return null; }
    const cur = appVersion();
    const curCode = parseInt(cur && cur.code, 10) || 0;
    const newCode = parseInt(manifest && manifest.versionCode, 10) || 0;
    // لا «تحديث متاح» إلا لنسخةٍ أحدثَ فعلًا: versionCode الوارد > المثبَّت، وإلا فلا إشعار (تدقيقُ فحص النسخة)
    /* بندُ المالكِ ٥٫٢٧٫١-أ: مقارنةٌ رقميةٌ صارمةٌ — ما دونَ نسخةِ التطبيقِ يُتجاهَلُ تمامًا بلا أيِّ شريطٍ،
       وما كانتْ نسخةُ التطبيقِ فيها مجهولةً (كودٌ ٠ في الويبِ أو قبلَ جاهوزيةِ الجسرِ) فلا إشعارَ أصلًا فلا إنذارٌ زائف */
    if (curCode > 0 && newCode > curCode) {
      showHomeBanner(manifest);
      // النافذةُ تُعرَضُ مرّةً واحدةً لكلِّ إصدارٍ فلا حلقةَ إشعارٍ مع كلِّ فحص (تدقيقُ فحص النسخة)
      const shownKey = 'faseeh_update_shown_' + newCode;
      let alreadyShown = false;
      try { alreadyShown = localStorage.getItem(shownKey) === '1'; } catch (e) {}
      if (!alreadyShown) {
        showUpdateSheet(manifest, cur);
        try { localStorage.setItem(shownKey, '1'); } catch (e) {}
      }
      return { update: true, manifest };
    }
    // لا تحديثَ فعليًّا: أزل أيَّ لافتةٍ باقيةٍ من فحصٍ سابقٍ ولا تعِد الإشعار
    const stale = document.getElementById('updateBanner');
    if (stale) stale.remove();
    if (manual) window.toast && toast('✅ التطبيق محدَّث لآخر نسخة (' + (manifest.versionName || cur.name) + ')');
    return { update: false, manifest };
  }

  function autoCheckIfNeeded() {
    const url = getURL();
    if (!url) return;
    let last = 0;
    try { last = parseInt(localStorage.getItem(LS_LAST) || '0', 10); } catch (e) {}
    const CHECK_EVERY_MS = 6 * 3600 * 1000; // كل ٦ ساعات كما هو موثَّق (تدقيقُ #17)
    if (Date.now() - last < CHECK_EVERY_MS) return;
    setTimeout(() => check(false), 3500);
  }

  window.FaseehUpdate = {
    check, getURL, setURL(u) { try { localStorage.setItem(LS_KEY, (u || '').trim()); } catch (e) {} },
    openURL, appVersion, autoCheckIfNeeded,
    _gate: (cur, neu) => (parseInt(cur, 10) > 0 && parseInt(neu, 10) > parseInt(cur, 10))
  };
})();

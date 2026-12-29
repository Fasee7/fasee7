function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/* =====================================================================
   فصيح — تحديثُ المحتوى داخلَ التطبيق (٦٫٠٣٫٥ · طلبُ حماده ١٨ ديسمبر)
   ---------------------------------------------------------------------
   الفكرة: التطبيقُ يحملُ الناشئينَ والقصصَ في أصولِه، وبقيّةُ المستوياتِ
   تُنزَّلُ عندَ الطلب. وهذا الملفُّ يُحدِّثُ الحزمَ وحدَها — لا التطبيقَ كلَّه —
   من بيانٍ على الموقع (content.json)، فلا حاجةَ لتحديثٍ من المتجرِ لكلِّ
   تصحيحِ سؤال.

   قواعدُ المالك:
   ١) الفحصُ صامتٌ مرّةً في اليومِ على الأكثر، ولا نافذةَ تفرضُ نفسَها.
   ٢) لا يُنزَّلُ إلّا ما تغيّرَ (بالمقارنةِ بالبصمة/عددِ الصفوفِ المحفوظة).
   ٣) لا يُحذَفُ القديمُ قبلَ أن يُتحقَّقَ من الجديد: تنزيلٌ باسمٍ مؤقّتٍ،
      فكٌّ إلى ملفٍّ للفحص، تحقُّقٌ من عددِ الصفوفِ وصلاحيّةِ الجسون، ثمّ
      فكٌّ إلى الاسمِ الحقيقيِّ (الميثودُ الأصليّةُ تكتبُ .part ثم تُعيدُ التسمية).
   ٤) إن انقطعَ النت في المنتصفِ بقيَ ما عندَه يعمل.
   ٥) ولا يُمسُّ ما في الأصول: التحديثُ يكتبُ في مجلَّدِ بياناتِ التطبيق.
   ===================================================================== */
(function () {
  'use strict';

  var BASE = typeof window !== 'undefined' && window.FASEEH_PACKS_BASE || 'https://fasee7.github.io/fasee7/banks/';
  var CONTENT_URL = typeof window !== 'undefined' && window.FASEEH_CONTENT_URL || BASE.replace(/banks\/?$/, 'content.json');
  var LS = 'faseeh_content_v1'; /* {version, checkedAt, updatedAt, packs:{id:{rows,md5}}} */
  var DAY = 24 * 3600 * 1000;
  function lsGet(k, d) {
    try {
      var v = localStorage.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch (e) {
      return d;
    }
  }
  function lsSet(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }
  function bridge() {
    return window.AndroidBridge || null;
  }
  function record() {
    var r = lsGet(LS, null);
    if (!r || _typeof(r) !== 'object') r = {
      version: '',
      checkedAt: 0,
      updatedAt: 0,
      packs: {}
    };
    if (!r.packs) r.packs = {};
    return r;
  }
  function save(r) {
    lsSet(LS, r);
  }

  /* ---------- قراءةُ البيان ---------- */
  function fetchManifest() {
    if (typeof fetch !== 'function') return Promise.resolve(null);
    /* ٢٥٣: البيانُ يُطلَبُ دائمًا. كان الحارسُ هنا يمنعُ الطلبَ كلَّه ما دامتْ حزمةٌ مشحونة،
       فحزمةٌ مشحونةٌ متقادمةٌ لا تشفى أبدًا. الحارسُ الآنَ لكلِّ ملفٍ وحدَه في diff(). */
    return fetch(CONTENT_URL, {
      cache: 'no-store'
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP_' + r.status);
      return r.json();
    }).then(function (j) {
      return j && j.packs ? j : null;
    }).catch(function () {
      return null;
    });
  }

  /* ما تغيّرَ فعلًا: الحزمُ التي بصمتُها أو عددُ صفوفِها يخالفُ المحفوظ */
  /* قاعدةُ صاحبِ المشروع: لا إصدارُ محتوى في أقلَّ من خمسةِ أيّام — إلّا بضغطةٍ صريحة */
  function tooSoon(manifest, rec, force) {
    if (force) return false;
    var days = Number(manifest && manifest.min_days_between || 5) || 5;
    var last = Number(rec && rec.updatedAt || 0) || 0;
    if (!last) return false;
    return Date.now() - last < days * DAY;
  }
  function diff(manifest, rec) {
    var out = [];
    var _EXP = [];
    /* ٢٨١: الحزمُ صارت تُنشَرُ بأسماءٍ جديدةٍ (bank-<bank>-<sha8>.json.gz) وملفاتُ ٢٨٠ باقيةٌ
       في مكانِها. البيانُ قد يحملُ الاسمَ القديمَ لبناءٍ آخر؛ فلا نُنزِّلُ إلّا ما يتوقّعُه
       هذا البناءُ نفسُه (من عدّاداتِه المخبوزة)، وإلّا نزلَ ملفُّ بناءٍ آخرَ ورُفضَ بالبصمة. */
    try {
      var _C = window.FASEEH_BANK_COUNTS || {};
      _EXP = (_C.packs || []).map(function (x) { return String(x.file || ''); });
    } catch (e) {}
    (manifest.packs || []).forEach(function (p) {
      if (!p || !p.file) return;
      if (_EXP.length && _EXP.indexOf(String(p.file)) < 0) return;
      /* ١٠٨: الحزمةُ المحزومةُ تغلب: لا يُنزَّلُ ملفٌّ من الموقعِ إن كانت المحزومةُ مثلَه في العددِ أو أكبر */
      try {
        var _B = window.__FASEEH_BUNDLED_PACK;
        if (_B && String(p.file).indexOf('bank-nashia') >= 0 && Number(p.rows || 0) <= Number(_B.rows || 0)) return;
      } catch (e) {}
      var had = rec.packs[p.id] || null;
      var same = had && String(had.md5 || '') === String(p.md5 || '') && Number(had.rows || 0) === Number(p.rows || 0);
      if (!same) out.push(p);
    });
    return out;
  }

  /* ---------- التحقُّقُ من حزمةٍ بعدَ فكِّها ---------- */
  function verifyJsonFile(relPath, expectRows) {
    return new Promise(function (resolve) {
      var B = bridge();
      if (!B || typeof B.bankTextChunks !== 'function') return resolve(false);
      var rid = 'cv' + Date.now();
      var text = '';
      var prevChunk = window.__onBankChunk,
        prevEnd = window.__onBankChunkEnd;
      window.__onBankChunk = function (ridIn, seq, piece) {
        if (ridIn !== rid) {
          if (prevChunk) prevChunk(ridIn, seq, piece);
          return;
        }
        text += piece;
      };
      window.__onBankChunkEnd = function (ridIn, totalSeq) {
        if (ridIn !== rid) {
          if (prevEnd) prevEnd(ridIn, totalSeq);
          return;
        }
        window.__onBankChunk = prevChunk;
        window.__onBankChunkEnd = prevEnd;
        if (totalSeq < 0) {
          text = '';
          return resolve(false);
        }
        var ok = false;
        try {
          var j = JSON.parse(text);
          var n = 0;
          for (var k in j) if (Object.prototype.hasOwnProperty.call(j, k) && Array.isArray(j[k])) n += j[k].length;
          ok = n > 0 && (!expectRows || n === Number(expectRows));
        } catch (e) {
          ok = false;
        }
        text = '';
        resolve(ok);
      };
      try {
        B.bankTextChunks(rid, relPath, 1048576);
      } catch (e) {
        resolve(false);
      }
    });
  }

  /* بصمةُ ملفٍّ عبرَ الجسرِ الأصليِّ (fileMd5) — بلا قراءةِ بايتاتٍ في الجافاسكربت */
  function md5Of(rel) {
    var B = bridge();
    return new Promise(function (resolve) {
      if (!B || typeof B.fileMd5 !== 'function') return resolve('');
      var rid = 'cm' + Date.now();
      var prev = window.__onFileMd5;
      window.__onFileMd5 = function (ridIn, hex) {
        if (ridIn !== rid) {
          if (prev) prev(ridIn, hex);
          return;
        }
        window.__onFileMd5 = prev;
        resolve(String(hex || ''));
      };
      try {
        B.fileMd5(rid, rel);
      } catch (e) {
        resolve('');
      }
    });
  }

  /* ---------- تنزيلُ حزمةٍ والتحقُّقُ منها ثمَّ تركيبُها ---------- */
  function downloadPack(p, onProgress) {
    var B = bridge();
    return new Promise(function (resolve) {
      if (!B || typeof B.bankGet !== 'function' || typeof B.gunzipLocal !== 'function') return resolve({
        ok: false,
        err: 'no-bridge'
      });
      var gzNew = 'packs/' + p.id + '.new.gz';
      var jsonCheck = 'packs/' + p.id + '.check.json';
      var jsonReal = 'packs/' + p.id + '.json';
      var rid = 'cd' + Date.now();
      var prevProg = window.__onBankProgress,
        prevDone = window.__onBankDone;
      window.__onBankProgress = function (ridIn, recv, total) {
        if (ridIn !== rid) {
          if (prevProg) prevProg(ridIn, recv, total);
          return;
        }
        if (onProgress) onProgress(total > 0 ? recv / total * 60 : 0);
      };
      window.__onBankDone = function (ridIn, ok, kind) {
        if (ridIn !== rid) {
          if (prevDone) prevDone(ridIn, ok, kind);
          return;
        }
        window.__onBankProgress = prevProg;
        window.__onBankDone = prevDone;
        if (!ok) return resolve({
          ok: false,
          err: kind || 'download'
        });
        if (onProgress) onProgress(70);
        var rid2 = 'cg' + Date.now();
        var prev2 = window.__onBankDone;
        window.__onBankDone = function (ridIn2, ok2, kind2) {
          if (ridIn2 !== rid2) {
            if (prev2) prev2(ridIn2, ok2, kind2);
            return;
          }
          window.__onBankDone = prev2;
          if (!ok2) {
            cleanup();
            return resolve({
              ok: false,
              err: kind2 || 'gunzip'
            });
          }
          /* ٦٫٠٣٫٦ (بندُ المراجع ٢د): بصمةُ الملفِّ المنزَّلِ تُقابَلُ ببصمةِ البيانِ قبلَ أيِّ استبدال */
          md5Of(gzNew).then(function (got) {
            if (p.md5 && String(got || '').toLowerCase() !== String(p.md5).toLowerCase()) {
              cleanup();
              return resolve({
                ok: false,
                err: 'md5'
              });
            }
            /* فحصُ الملفِّ المفكوكِ قبلَ أن نلمسَ الحقيقيّ */
            verifyJsonFile(jsonCheck, p.rows).then(function (good) {
              if (!good) {
                cleanup();
                return resolve({
                  ok: false,
                  err: 'verify'
                });
              }
              if (onProgress) onProgress(85);
              var rid3 = 'cs' + Date.now();
              var prev3 = window.__onBankDone;
              window.__onBankDone = function (ridIn3, ok3, kind3) {
                if (ridIn3 !== rid3) {
                  if (prev3) prev3(ridIn3, ok3, kind3);
                  return;
                }
                window.__onBankDone = prev3;
                cleanup();
                if (!ok3) return resolve({
                  ok: false,
                  err: kind3 || 'swap'
                });
                if (onProgress) onProgress(100);
                resolve({
                  ok: true,
                  rows: p.rows
                });
              };
              try {
                B.gunzipLocal(rid3, gzNew, jsonReal);
              } catch (e) {
                cleanup();
                resolve({
                  ok: false,
                  err: 'swap'
                });
              }
            });
          });
        };
        try {
          B.gunzipLocal(rid2, gzNew, jsonCheck);
        } catch (e) {
          cleanup();
          resolve({
            ok: false,
            err: 'gunzip'
          });
        }
      };
      function cleanup() {
        try {
          if (B.deletePack) {
            B.deletePack(gzNew);
            B.deletePack(jsonCheck);
          }
        } catch (e) {}
      }
      try {
        B.bankGet(rid, BASE + p.file.replace(/^banks\//, ''), gzNew);
      } catch (e) {
        resolve({
          ok: false,
          err: 'download'
        });
      }
    });
  }

  /* ---------- الواجهةُ العامّة ---------- */
  var listeners = [];
  function notify() {
    listeners.forEach(function (f) {
      try {
        f(state());
      } catch (e) {}
    });
  }
  function state() {
    var r = record();
    return {
      version: r.version || '',
      updatedAt: r.updatedAt || 0,
      checkedAt: r.checkedAt || 0,
      busy: !!busy,
      pending: pending || 0,
      message: message || '',
      available: available || 0,
      reachable: reachable
    };
  }
  var busy = false,
    pending = 0,
    message = '',
    available = 0,
    reachable = true;

  /* فحصٌ صامتٌ: مرّةً في اليومِ على الأكثر */
  function check(opts) {
    opts = opts || {};
    var r = record();
    /* ٦٫٠٣٫٧: الفحصُ الصامتُ كلَّ خمسةِ أيّامٍ (قرارُ حماده) — والضغطُ اليدويُّ يُجيزُ في أيِّ وقت */
    if (!opts.force && r.checkedAt && Date.now() - r.checkedAt < 5 * DAY) {
      available = diff(lsGet('faseeh_content_manifest_v1', {
        packs: []
      }), r).length;
      return Promise.resolve({
        skipped: true,
        available: available
      });
    }
    return fetchManifest().then(function (m) {
      r.checkedAt = Date.now();
      if (!m) {
        reachable = false;
        save(r);
        notify();
        return {
          ok: false,
          available: 0
        };
      }
      reachable = true;
      lsSet('faseeh_content_manifest_v1', m);
      var changed = diff(m, r);
      available = changed.length;
      save(r);
      notify();
      return {
        ok: true,
        available: changed.length,
        version: m.content_version || ''
      };
    });
  }

  /* التنفيذُ: ينزّلُ ما تغيّرَ وحدَه، حزمةً حزمة */
  function apply() {
    if (busy) return Promise.resolve({
      busy: true
    });
    var m = lsGet('faseeh_content_manifest_v1', null);
    var r = record();
    if (!m) {
      /* ٦٫٠٣٫٦ (بندُ المراجع ٢ب): محاولةٌ واحدةٌ ثمّ خروجٌ — لا حلقةَ apply/check */
      message = 'جارٍ الفحص…';
      notify();
      return check({
        force: true
      }).then(function (res) {
        var mm = lsGet('faseeh_content_manifest_v1', null);
        if (!mm) {
          message = 'تعذّرَ الفحصُ — الزرُّ أمامَك يُعيدُه.';
          notify();
          return {
            updated: 0,
            error: 'no-manifest'
          };
        }
        return applyInner(mm);
      });
    }
    return applyInner(m);
  }
  function applyInner(m) {
    var r = record();
    var changed = diff(m, r);
    /* ولا نُنزّلُ حزمةً هي نفسُها المضمونةُ في الحزمة (بصمةُ الأصول) */
    changed = changed.filter(function (p) {
      return !(p.bundled_md5 && p.bundled_md5 === p.md5);
    });
    /* ولا نُنزّلُ إلّا مستوياتِ المستخدم: مستواه الحاليُّ وما نزّله من قبل */
    var mine = {};
    try {
      var curLvl = localStorage.getItem('faseeh_level_v1') || '';
      if (curLvl) mine[curLvl] = 1;
      ['ناشئ', 'شباب', 'محب', 'متخصص'].forEach(function (L) {
        if (localStorage.getItem('faseeh_pack_done_' + L) === '1') mine[L] = 1;
      });
    } catch (e) {}
    if (Object.keys(mine).length) changed = changed.filter(function (p) {
      return !!mine[p.id];
    });
    if (!changed.length) {
      message = 'أنتَ على أحدثِ إصدارٍ من الأسئلة.';
      notify();
      return Promise.resolve({
        updated: 0
      });
    }
    /* الضغطُ اليدويُّ يُجيزُ التنزيلَ في أيِّ وقتٍ (قرارُ حماده) — وقاعدةُ الخمسةِ أيّامٍ تخصُّ التنزيلَ الصامتَ وحدَه، ولا صامتَ عندَنا */
    void tooSoon;
    busy = true;
    pending = changed.length;
    message = 'جارٍ التحديث…';
    notify();
    var done = 0,
      failed = 0;
    function next(i) {
      if (i >= changed.length) {
        busy = false;
        if (m.content_version) r.version = m.content_version;
        r.updatedAt = done ? Date.now() : r.updatedAt;
        save(r);
        /* ٦٫٠٣٫٦: أرقامٌ عربية-هندية وصياغةٌ فصيحة (بندُ المراجع ٥) */
        var arNum = function arNum(n) {
          return String(n).replace(/[0-9]/g, function (d) {
            return '٠١٢٣٤٥٦٧٨٩'[+d];
          });
        };
        /* تمييزُ العددِ على قواعدِ العربية: مفردٌ ومثنّى وجمعُ ٣–١٠ وما فوقَه تمييزٌ مفرد */
        var countAr = function countAr(n, one, two, few, many) {
          n = Number(n) || 0;
          if (n === 1) return one;
          if (n === 2) return two;
          if (n >= 3 && n <= 10) return arNum(n) + ' ' + few;
          return arNum(n) + ' ' + many;
        };
        var packsTxt = done === 0 ? 'لم تُحدَّثْ حزمةٌ' : 'حُدِّثت ' + countAr(done, 'حزمةٌ واحدة', 'حزمتان', 'حزمٍ', 'حزمةً');
        var failTxt = failed === 0 ? '' : ' وتعذّرت ' + countAr(failed, 'حزمةٌ واحدة', 'حزمتان', 'حزمٍ', 'حزمةً');
        message = packsTxt + failTxt + (done ? ' — ' + countAr(totalRows, 'سؤالٌ واحد', 'سؤالان', 'أسئلة', 'سؤالًا') + '.' : '.');
        pending = 0;
        notify();
        return {
          updated: done,
          failed: failed,
          rows: totalRows
        };
      }
      var p = changed[i];
      downloadPack(p, function (pct) {
        message = 'جارٍ تنزيلُ ' + p.id + '… ' + String(Math.round(pct)).replace(/[0-9]/g, function (d) {
          return '٠١٢٣٤٥٦٧٨٩'[+d];
        }) + '٪';
        notify();
      }).then(function (res) {
        if (res && res.ok) {
          done++;
          totalRows += Number(p.rows || 0);
          r.packs[p.id] = {
            rows: p.rows,
            md5: p.md5
          };
          save(r);
        } else failed++;
        next(i + 1);
      });
    }
    var totalRows = 0;
    next(0);
    return Promise.resolve({
      started: true
    });
  }
  function onState(f) {
    if (typeof f === 'function') listeners.push(f);
  }
  function lastUpdateText() {
    var r = record();
    if (!r.updatedAt) return 'لم يُحدَّثْ بعدُ';
    try {
      return new Date(r.updatedAt).toLocaleDateString('ar-EG', {
        day: 'numeric',
        month: 'long'
      });
    } catch (e) {
      return '';
    }
  }
  window.FaseehContentUpdate = {
    check: check,
    apply: apply,
    state: state,
    onState: onState,
    lastUpdateText: lastUpdateText,
    _debug: {
      diff: diff,
      record: record,
      url: CONTENT_URL,
      setManifest: function setManifest(m) {
        lsSet('faseeh_content_manifest_v1', m);
      }
    }
  };
})();
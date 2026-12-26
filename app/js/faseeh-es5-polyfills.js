/* فصيح ٦٫٠٣٫٩ — حشوُ الواجهاتِ الوقتيةِ لـES5
   يُحمَّلُ أوّلَ كلِّ شيءٍ قبلَ بقيّةِ سكربتاتِ التطبيق، حتى تعملَ الحزمةُ على WebView قديم.
   كلُّه ES5 خالص: لا سهمَ ولا قالبَ نصٍّ ولا let/const. */
(function () {
  'use strict';

  var A = Array.prototype,
    S = String.prototype,
    O = Object;
  if (!A.flat) {
    A.flat = function (depth) {
      var d = depth === undefined ? 1 : Number(depth);
      var out = [];
      (function walk(arr, lvl) {
        for (var i = 0; i < arr.length; i++) {
          var v = arr[i];
          if (lvl > 0 && O.prototype.toString.call(v) === '[object Array]') walk(v, lvl - 1);else out.push(v);
        }
      })(this, isFinite(d) ? d : 1);
      return out;
    };
  }
  if (!A.flatMap) {
    A.flatMap = function (fn, thisArg) {
      var out = [];
      for (var i = 0; i < this.length; i++) {
        var r = fn.call(thisArg, this[i], i, this);
        if (O.prototype.toString.call(r) === '[object Array]') {
          for (var j = 0; j < r.length; j++) out.push(r[j]);
        } else out.push(r);
      }
      return out;
    };
  }
  if (!A.includes) {
    A.includes = function (x, from) {
      var i = from === undefined ? 0 : Number(from);
      if (i < 0) i = Math.max(0, this.length + i);
      for (; i < this.length; i++) {
        if (this[i] === x || x !== x && this[i] !== this[i]) return true;
      }
      return false;
    };
  }
  if (!A.find) {
    A.find = function (fn, t) {
      for (var i = 0; i < this.length; i++) {
        if (fn.call(t, this[i], i, this)) return this[i];
      }
      return undefined;
    };
  }
  if (!A.findIndex) {
    A.findIndex = function (fn, t) {
      for (var i = 0; i < this.length; i++) {
        if (fn.call(t, this[i], i, this)) return i;
      }
      return -1;
    };
  }
  if (!A.fill) {
    A.fill = function (v, s, e) {
      var len = this.length;
      var i = s === undefined ? 0 : Number(s) < 0 ? Math.max(0, len + Number(s)) : Number(s);
      var j = e === undefined ? len : Number(e) < 0 ? Math.max(0, len + Number(e)) : Number(e);
      for (; i < j; i++) this[i] = v;
      return this;
    };
  }
  if (!A.from) {
    A.from = function (obj, fn, t) {
      var out = [];
      if (obj == null) return out;
      var len = obj.length >>> 0;
      for (var i = 0; i < len; i++) out.push(fn ? fn.call(t, obj[i], i) : obj[i]);
      return out;
    };
  }
  if (!A.of) {
    A.of = function () {
      return A.slice.call(arguments);
    };
  }
  if (!O.assign) {
    O.assign = function (t) {
      if (t == null) throw new TypeError('Object.assign: هدفٌ فارغ');
      var to = O(t);
      for (var i = 1; i < arguments.length; i++) {
        var s = arguments[i];
        if (s == null) continue;
        for (var k in s) {
          if (O.prototype.hasOwnProperty.call(s, k)) to[k] = s[k];
        }
      }
      return to;
    };
  }
  if (!O.entries) {
    O.entries = function (o) {
      var out = [];
      for (var k in o) {
        if (O.prototype.hasOwnProperty.call(o, k)) out.push([k, o[k]]);
      }
      return out;
    };
  }
  if (!O.values) {
    O.values = function (o) {
      var out = [];
      for (var k in o) {
        if (O.prototype.hasOwnProperty.call(o, k)) out.push(o[k]);
      }
      return out;
    };
  }
  if (!O.fromEntries) {
    O.fromEntries = function (it) {
      var out = {};
      for (var i = 0; i < it.length; i++) out[it[i][0]] = it[i][1];
      return out;
    };
  }
  if (!S.includes) {
    S.includes = function (x, from) {
      return this.indexOf(x, from || 0) !== -1;
    };
  }
  if (!S.startsWith) {
    S.startsWith = function (x, p) {
      p = p || 0;
      return this.substr(p, x.length) === x;
    };
  }
  if (!S.endsWith) {
    S.endsWith = function (x, l) {
      var s = String(this);
      var end = l === undefined ? s.length : Math.min(Number(l), s.length);
      return s.substring(end - x.length, end) === x;
    };
  }
  if (!S.repeat) {
    S.repeat = function (n) {
      var s = String(this),
        out = '';
      n = Number(n) || 0;
      for (var i = 0; i < n; i++) out += s;
      return out;
    };
  }
  if (!S.padStart) {
    S.padStart = function (len, pad) {
      var s = String(this);
      pad = pad === undefined ? ' ' : String(pad);
      while (s.length < len) s = pad + s;
      return s.length > len ? s.slice(s.length - len) : s;
    };
  }
  if (!S.padEnd) {
    S.padEnd = function (len, pad) {
      var s = String(this);
      pad = pad === undefined ? ' ' : String(pad);
      while (s.length < len) s = s + pad;
      return s.length > len ? s.slice(0, len) : s;
    };
  }
  if (!S.trimStart) {
    S.trimStart = function () {
      return String(this).replace(/^\s+/, '');
    };
  }
  if (!S.trimEnd) {
    S.trimEnd = function () {
      return String(this).replace(/\s+$/, '');
    };
  }
  if (!Number.isFinite) {
    Number.isFinite = function (v) {
      return typeof v === 'number' && isFinite(v);
    };
  }
  if (!Number.isInteger) {
    Number.isInteger = function (v) {
      return typeof v === 'number' && isFinite(v) && Math.floor(v) === v;
    };
  }
  if (!Number.isNaN) {
    Number.isNaN = function (v) {
      return typeof v === 'number' && v !== v;
    };
  }
  if (typeof Promise !== 'undefined' && !Promise.allSettled) {
    Promise.allSettled = function (list) {
      return Promise.all((list || []).map(function (p) {
        return Promise.resolve(p).then(function (v) {
          return {
            status: 'fulfilled',
            value: v
          };
        }, function (e) {
          return {
            status: 'rejected',
            reason: e
          };
        });
      }));
    };
  }
  if (typeof globalThis === 'undefined') {
    try {
      (function (g) {
        g.globalThis = g;
      })(Function('return this')());
    } catch (e) {}
  }
})();
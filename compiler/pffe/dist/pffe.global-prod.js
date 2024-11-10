var pffe = (function (exports, path$2, fs) {
  'use strict';
  function _interopDefaultLegacy(e) {
    return e && 'object' == typeof e && 'default' in e ? e : { default: e };
  }
  var path__default = _interopDefaultLegacy(path$2),
    fs__default = _interopDefaultLegacy(fs),
    commonjsGlobal =
      'undefined' != typeof globalThis
        ? globalThis
        : 'undefined' != typeof window
        ? window
        : 'undefined' != typeof global
        ? global
        : 'undefined' != typeof self
        ? self
        : {};
  function getDefaultExportFromCjs(e) {
    return e &&
      e.__esModule &&
      Object.prototype.hasOwnProperty.call(e, 'default')
      ? e.default
      : e;
  }
  var defineProperty$1 = { exports: {} },
    toPropertyKey = { exports: {} },
    _typeof = { exports: {} };
  !(function (e) {
    function t(r) {
      return (
        (e.exports = t =
          'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
            ? function (e) {
                return typeof e;
              }
            : function (e) {
                return e &&
                  'function' == typeof Symbol &&
                  e.constructor === Symbol &&
                  e !== Symbol.prototype
                  ? 'symbol'
                  : typeof e;
              }),
        (e.exports.__esModule = !0),
        (e.exports.default = e.exports),
        t(r)
      );
    }
    (e.exports = t),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(_typeof),
    getDefaultExportFromCjs(_typeof.exports);
  var toPrimitive = { exports: {} };
  !(function (e) {
    var t = _typeof.exports.default;
    (e.exports = function (e, r) {
      if ('object' != t(e) || !e) return e;
      var s = e[Symbol.toPrimitive];
      if (void 0 !== s) {
        var i = s.call(e, r || 'default');
        if ('object' != t(i)) return i;
        throw new TypeError('@@toPrimitive must return a primitive value.');
      }
      return ('string' === r ? String : Number)(e);
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(toPrimitive),
    getDefaultExportFromCjs(toPrimitive.exports),
    (function (e) {
      var t = _typeof.exports.default,
        r = toPrimitive.exports;
      (e.exports = function (e) {
        var s = r(e, 'string');
        return 'symbol' == t(s) ? s : s + '';
      }),
        (e.exports.__esModule = !0),
        (e.exports.default = e.exports);
    })(toPropertyKey),
    getDefaultExportFromCjs(toPropertyKey.exports),
    (function (e) {
      var t = toPropertyKey.exports;
      (e.exports = function (e, r, s) {
        return (
          (r = t(r)) in e
            ? Object.defineProperty(e, r, {
                value: s,
                enumerable: !0,
                configurable: !0,
                writable: !0
              })
            : (e[r] = s),
          e
        );
      }),
        (e.exports.__esModule = !0),
        (e.exports.default = e.exports);
    })(defineProperty$1);
  var _defineProperty = getDefaultExportFromCjs(defineProperty$1.exports),
    lodash = { exports: {} };
  /**
   * @license
   * Lodash <https://lodash.com/>
   * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
   * Released under MIT license <https://lodash.com/license>
   * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
   * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
   */
  !(function (e, t) {
    (function () {
      var r,
        s = 'Expected a function',
        i = '__lodash_hash_undefined__',
        n = '__lodash_placeholder__',
        a = 16,
        o = 32,
        c = 64,
        u = 128,
        p = 256,
        l = 1 / 0,
        h = 9007199254740991,
        d = NaN,
        f = 4294967295,
        m = [
          ['ary', u],
          ['bind', 1],
          ['bindKey', 2],
          ['curry', 8],
          ['curryRight', a],
          ['flip', 512],
          ['partial', o],
          ['partialRight', c],
          ['rearg', p]
        ],
        y = '[object Arguments]',
        g = '[object Array]',
        x = '[object Boolean]',
        A = '[object Date]',
        E = '[object Error]',
        P = '[object Function]',
        b = '[object GeneratorFunction]',
        v = '[object Map]',
        S = '[object Number]',
        T = '[object Object]',
        C = '[object Promise]',
        w = '[object RegExp]',
        _ = '[object Set]',
        I = '[object String]',
        k = '[object Symbol]',
        N = '[object WeakMap]',
        L = '[object ArrayBuffer]',
        O = '[object DataView]',
        R = '[object Float32Array]',
        D = '[object Float64Array]',
        F = '[object Int8Array]',
        M = '[object Int16Array]',
        $ = '[object Int32Array]',
        B = '[object Uint8Array]',
        H = '[object Uint8ClampedArray]',
        U = '[object Uint16Array]',
        j = '[object Uint32Array]',
        K = /\b__p \+= '';/g,
        W = /\b(__p \+=) '' \+/g,
        z = /(__e\(.*?\)|\b__t\)) \+\n'';/g,
        V = /&(?:amp|lt|gt|quot|#39);/g,
        G = /[&<>"']/g,
        q = RegExp(V.source),
        X = RegExp(G.source),
        J = /<%-([\s\S]+?)%>/g,
        Y = /<%([\s\S]+?)%>/g,
        Q = /<%=([\s\S]+?)%>/g,
        Z = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        ee = /^\w*$/,
        te =
          /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        re = /[\\^$.*+?()[\]{}|]/g,
        se = RegExp(re.source),
        ie = /^\s+/,
        ne = /\s/,
        ae = /\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/,
        oe = /\{\n\/\* \[wrapped with (.+)\] \*/,
        ce = /,? & /,
        ue = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,
        pe = /[()=,{}\[\]\/\s]/,
        le = /\\(\\)?/g,
        he = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g,
        de = /\w*$/,
        fe = /^[-+]0x[0-9a-f]+$/i,
        me = /^0b[01]+$/i,
        ye = /^\[object .+?Constructor\]$/,
        ge = /^0o[0-7]+$/i,
        xe = /^(?:0|[1-9]\d*)$/,
        Ae = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
        Ee = /($^)/,
        Pe = /['\n\r\u2028\u2029\\]/g,
        be = '\\ud800-\\udfff',
        ve = '\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff',
        Se = '\\u2700-\\u27bf',
        Te = 'a-z\\xdf-\\xf6\\xf8-\\xff',
        Ce = 'A-Z\\xc0-\\xd6\\xd8-\\xde',
        we = '\\ufe0e\\ufe0f',
        _e =
          '\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000',
        Ie = "['’]",
        ke = '[' + be + ']',
        Ne = '[' + _e + ']',
        Le = '[' + ve + ']',
        Oe = '\\d+',
        Re = '[' + Se + ']',
        De = '[' + Te + ']',
        Fe = '[^' + be + _e + Oe + Se + Te + Ce + ']',
        Me = '\\ud83c[\\udffb-\\udfff]',
        $e = '[^' + be + ']',
        Be = '(?:\\ud83c[\\udde6-\\uddff]){2}',
        He = '[\\ud800-\\udbff][\\udc00-\\udfff]',
        Ue = '[' + Ce + ']',
        je = '\\u200d',
        Ke = '(?:' + De + '|' + Fe + ')',
        We = '(?:' + Ue + '|' + Fe + ')',
        ze = "(?:['’](?:d|ll|m|re|s|t|ve))?",
        Ve = "(?:['’](?:D|LL|M|RE|S|T|VE))?",
        Ge = '(?:' + Le + '|' + Me + ')' + '?',
        qe = '[' + we + ']?',
        Xe =
          qe +
          Ge +
          ('(?:' + je + '(?:' + [$e, Be, He].join('|') + ')' + qe + Ge + ')*'),
        Je = '(?:' + [Re, Be, He].join('|') + ')' + Xe,
        Ye = '(?:' + [$e + Le + '?', Le, Be, He, ke].join('|') + ')',
        Qe = RegExp(Ie, 'g'),
        Ze = RegExp(Le, 'g'),
        et = RegExp(Me + '(?=' + Me + ')|' + Ye + Xe, 'g'),
        tt = RegExp(
          [
            Ue + '?' + De + '+' + ze + '(?=' + [Ne, Ue, '$'].join('|') + ')',
            We + '+' + Ve + '(?=' + [Ne, Ue + Ke, '$'].join('|') + ')',
            Ue + '?' + Ke + '+' + ze,
            Ue + '+' + Ve,
            '\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])',
            '\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])',
            Oe,
            Je
          ].join('|'),
          'g'
        ),
        rt = RegExp('[' + je + be + ve + we + ']'),
        st =
          /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,
        it = [
          'Array',
          'Buffer',
          'DataView',
          'Date',
          'Error',
          'Float32Array',
          'Float64Array',
          'Function',
          'Int8Array',
          'Int16Array',
          'Int32Array',
          'Map',
          'Math',
          'Object',
          'Promise',
          'RegExp',
          'Set',
          'String',
          'Symbol',
          'TypeError',
          'Uint8Array',
          'Uint8ClampedArray',
          'Uint16Array',
          'Uint32Array',
          'WeakMap',
          '_',
          'clearTimeout',
          'isFinite',
          'parseInt',
          'setTimeout'
        ],
        nt = -1,
        at = {};
      (at[R] =
        at[D] =
        at[F] =
        at[M] =
        at[$] =
        at[B] =
        at[H] =
        at[U] =
        at[j] =
          !0),
        (at[y] =
          at[g] =
          at[L] =
          at[x] =
          at[O] =
          at[A] =
          at[E] =
          at[P] =
          at[v] =
          at[S] =
          at[T] =
          at[w] =
          at[_] =
          at[I] =
          at[N] =
            !1);
      var ot = {};
      (ot[y] =
        ot[g] =
        ot[L] =
        ot[O] =
        ot[x] =
        ot[A] =
        ot[R] =
        ot[D] =
        ot[F] =
        ot[M] =
        ot[$] =
        ot[v] =
        ot[S] =
        ot[T] =
        ot[w] =
        ot[_] =
        ot[I] =
        ot[k] =
        ot[B] =
        ot[H] =
        ot[U] =
        ot[j] =
          !0),
        (ot[E] = ot[P] = ot[N] = !1);
      var ct = {
          '\\': '\\',
          "'": "'",
          '\n': 'n',
          '\r': 'r',
          '\u2028': 'u2028',
          '\u2029': 'u2029'
        },
        ut = parseFloat,
        pt = parseInt,
        lt =
          'object' == typeof commonjsGlobal &&
          commonjsGlobal &&
          commonjsGlobal.Object === Object &&
          commonjsGlobal,
        ht = 'object' == typeof self && self && self.Object === Object && self,
        dt = lt || ht || Function('return this')(),
        ft = t && !t.nodeType && t,
        mt = ft && e && !e.nodeType && e,
        yt = mt && mt.exports === ft,
        gt = yt && lt.process,
        xt = (function () {
          try {
            var e = mt && mt.require && mt.require('util').types;
            return e || (gt && gt.binding && gt.binding('util'));
          } catch (e) {}
        })(),
        At = xt && xt.isArrayBuffer,
        Et = xt && xt.isDate,
        Pt = xt && xt.isMap,
        bt = xt && xt.isRegExp,
        vt = xt && xt.isSet,
        St = xt && xt.isTypedArray;
      function Tt(e, t, r) {
        switch (r.length) {
          case 0:
            return e.call(t);
          case 1:
            return e.call(t, r[0]);
          case 2:
            return e.call(t, r[0], r[1]);
          case 3:
            return e.call(t, r[0], r[1], r[2]);
        }
        return e.apply(t, r);
      }
      function Ct(e, t, r, s) {
        for (var i = -1, n = null == e ? 0 : e.length; ++i < n; ) {
          var a = e[i];
          t(s, a, r(a), e);
        }
        return s;
      }
      function wt(e, t) {
        for (
          var r = -1, s = null == e ? 0 : e.length;
          ++r < s && !1 !== t(e[r], r, e);

        );
        return e;
      }
      function _t(e, t) {
        for (var r = null == e ? 0 : e.length; r-- && !1 !== t(e[r], r, e); );
        return e;
      }
      function It(e, t) {
        for (var r = -1, s = null == e ? 0 : e.length; ++r < s; )
          if (!t(e[r], r, e)) return !1;
        return !0;
      }
      function kt(e, t) {
        for (
          var r = -1, s = null == e ? 0 : e.length, i = 0, n = [];
          ++r < s;

        ) {
          var a = e[r];
          t(a, r, e) && (n[i++] = a);
        }
        return n;
      }
      function Nt(e, t) {
        return !!(null == e ? 0 : e.length) && Ut(e, t, 0) > -1;
      }
      function Lt(e, t, r) {
        for (var s = -1, i = null == e ? 0 : e.length; ++s < i; )
          if (r(t, e[s])) return !0;
        return !1;
      }
      function Ot(e, t) {
        for (var r = -1, s = null == e ? 0 : e.length, i = Array(s); ++r < s; )
          i[r] = t(e[r], r, e);
        return i;
      }
      function Rt(e, t) {
        for (var r = -1, s = t.length, i = e.length; ++r < s; ) e[i + r] = t[r];
        return e;
      }
      function Dt(e, t, r, s) {
        var i = -1,
          n = null == e ? 0 : e.length;
        for (s && n && (r = e[++i]); ++i < n; ) r = t(r, e[i], i, e);
        return r;
      }
      function Ft(e, t, r, s) {
        var i = null == e ? 0 : e.length;
        for (s && i && (r = e[--i]); i--; ) r = t(r, e[i], i, e);
        return r;
      }
      function Mt(e, t) {
        for (var r = -1, s = null == e ? 0 : e.length; ++r < s; )
          if (t(e[r], r, e)) return !0;
        return !1;
      }
      var $t = zt('length');
      function Bt(e, t, r) {
        var s;
        return (
          r(e, function (e, r, i) {
            if (t(e, r, i)) return (s = r), !1;
          }),
          s
        );
      }
      function Ht(e, t, r, s) {
        for (var i = e.length, n = r + (s ? 1 : -1); s ? n-- : ++n < i; )
          if (t(e[n], n, e)) return n;
        return -1;
      }
      function Ut(e, t, r) {
        return t == t
          ? (function (e, t, r) {
              var s = r - 1,
                i = e.length;
              for (; ++s < i; ) if (e[s] === t) return s;
              return -1;
            })(e, t, r)
          : Ht(e, Kt, r);
      }
      function jt(e, t, r, s) {
        for (var i = r - 1, n = e.length; ++i < n; ) if (s(e[i], t)) return i;
        return -1;
      }
      function Kt(e) {
        return e != e;
      }
      function Wt(e, t) {
        var r = null == e ? 0 : e.length;
        return r ? qt(e, t) / r : d;
      }
      function zt(e) {
        return function (t) {
          return null == t ? r : t[e];
        };
      }
      function Vt(e) {
        return function (t) {
          return null == e ? r : e[t];
        };
      }
      function Gt(e, t, r, s, i) {
        return (
          i(e, function (e, i, n) {
            r = s ? ((s = !1), e) : t(r, e, i, n);
          }),
          r
        );
      }
      function qt(e, t) {
        for (var s, i = -1, n = e.length; ++i < n; ) {
          var a = t(e[i]);
          a !== r && (s = s === r ? a : s + a);
        }
        return s;
      }
      function Xt(e, t) {
        for (var r = -1, s = Array(e); ++r < e; ) s[r] = t(r);
        return s;
      }
      function Jt(e) {
        return e ? e.slice(0, dr(e) + 1).replace(ie, '') : e;
      }
      function Yt(e) {
        return function (t) {
          return e(t);
        };
      }
      function Qt(e, t) {
        return Ot(t, function (t) {
          return e[t];
        });
      }
      function Zt(e, t) {
        return e.has(t);
      }
      function er(e, t) {
        for (var r = -1, s = e.length; ++r < s && Ut(t, e[r], 0) > -1; );
        return r;
      }
      function tr(e, t) {
        for (var r = e.length; r-- && Ut(t, e[r], 0) > -1; );
        return r;
      }
      var rr = Vt({
          À: 'A',
          Á: 'A',
          Â: 'A',
          Ã: 'A',
          Ä: 'A',
          Å: 'A',
          à: 'a',
          á: 'a',
          â: 'a',
          ã: 'a',
          ä: 'a',
          å: 'a',
          Ç: 'C',
          ç: 'c',
          Ð: 'D',
          ð: 'd',
          È: 'E',
          É: 'E',
          Ê: 'E',
          Ë: 'E',
          è: 'e',
          é: 'e',
          ê: 'e',
          ë: 'e',
          Ì: 'I',
          Í: 'I',
          Î: 'I',
          Ï: 'I',
          ì: 'i',
          í: 'i',
          î: 'i',
          ï: 'i',
          Ñ: 'N',
          ñ: 'n',
          Ò: 'O',
          Ó: 'O',
          Ô: 'O',
          Õ: 'O',
          Ö: 'O',
          Ø: 'O',
          ò: 'o',
          ó: 'o',
          ô: 'o',
          õ: 'o',
          ö: 'o',
          ø: 'o',
          Ù: 'U',
          Ú: 'U',
          Û: 'U',
          Ü: 'U',
          ù: 'u',
          ú: 'u',
          û: 'u',
          ü: 'u',
          Ý: 'Y',
          ý: 'y',
          ÿ: 'y',
          Æ: 'Ae',
          æ: 'ae',
          Þ: 'Th',
          þ: 'th',
          ß: 'ss',
          Ā: 'A',
          Ă: 'A',
          Ą: 'A',
          ā: 'a',
          ă: 'a',
          ą: 'a',
          Ć: 'C',
          Ĉ: 'C',
          Ċ: 'C',
          Č: 'C',
          ć: 'c',
          ĉ: 'c',
          ċ: 'c',
          č: 'c',
          Ď: 'D',
          Đ: 'D',
          ď: 'd',
          đ: 'd',
          Ē: 'E',
          Ĕ: 'E',
          Ė: 'E',
          Ę: 'E',
          Ě: 'E',
          ē: 'e',
          ĕ: 'e',
          ė: 'e',
          ę: 'e',
          ě: 'e',
          Ĝ: 'G',
          Ğ: 'G',
          Ġ: 'G',
          Ģ: 'G',
          ĝ: 'g',
          ğ: 'g',
          ġ: 'g',
          ģ: 'g',
          Ĥ: 'H',
          Ħ: 'H',
          ĥ: 'h',
          ħ: 'h',
          Ĩ: 'I',
          Ī: 'I',
          Ĭ: 'I',
          Į: 'I',
          İ: 'I',
          ĩ: 'i',
          ī: 'i',
          ĭ: 'i',
          į: 'i',
          ı: 'i',
          Ĵ: 'J',
          ĵ: 'j',
          Ķ: 'K',
          ķ: 'k',
          ĸ: 'k',
          Ĺ: 'L',
          Ļ: 'L',
          Ľ: 'L',
          Ŀ: 'L',
          Ł: 'L',
          ĺ: 'l',
          ļ: 'l',
          ľ: 'l',
          ŀ: 'l',
          ł: 'l',
          Ń: 'N',
          Ņ: 'N',
          Ň: 'N',
          Ŋ: 'N',
          ń: 'n',
          ņ: 'n',
          ň: 'n',
          ŋ: 'n',
          Ō: 'O',
          Ŏ: 'O',
          Ő: 'O',
          ō: 'o',
          ŏ: 'o',
          ő: 'o',
          Ŕ: 'R',
          Ŗ: 'R',
          Ř: 'R',
          ŕ: 'r',
          ŗ: 'r',
          ř: 'r',
          Ś: 'S',
          Ŝ: 'S',
          Ş: 'S',
          Š: 'S',
          ś: 's',
          ŝ: 's',
          ş: 's',
          š: 's',
          Ţ: 'T',
          Ť: 'T',
          Ŧ: 'T',
          ţ: 't',
          ť: 't',
          ŧ: 't',
          Ũ: 'U',
          Ū: 'U',
          Ŭ: 'U',
          Ů: 'U',
          Ű: 'U',
          Ų: 'U',
          ũ: 'u',
          ū: 'u',
          ŭ: 'u',
          ů: 'u',
          ű: 'u',
          ų: 'u',
          Ŵ: 'W',
          ŵ: 'w',
          Ŷ: 'Y',
          ŷ: 'y',
          Ÿ: 'Y',
          Ź: 'Z',
          Ż: 'Z',
          Ž: 'Z',
          ź: 'z',
          ż: 'z',
          ž: 'z',
          Ĳ: 'IJ',
          ĳ: 'ij',
          Œ: 'Oe',
          œ: 'oe',
          ŉ: "'n",
          ſ: 's'
        }),
        sr = Vt({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        });
      function ir(e) {
        return '\\' + ct[e];
      }
      function nr(e) {
        return rt.test(e);
      }
      function ar(e) {
        var t = -1,
          r = Array(e.size);
        return (
          e.forEach(function (e, s) {
            r[++t] = [s, e];
          }),
          r
        );
      }
      function or(e, t) {
        return function (r) {
          return e(t(r));
        };
      }
      function cr(e, t) {
        for (var r = -1, s = e.length, i = 0, a = []; ++r < s; ) {
          var o = e[r];
          (o !== t && o !== n) || ((e[r] = n), (a[i++] = r));
        }
        return a;
      }
      function ur(e) {
        var t = -1,
          r = Array(e.size);
        return (
          e.forEach(function (e) {
            r[++t] = e;
          }),
          r
        );
      }
      function pr(e) {
        var t = -1,
          r = Array(e.size);
        return (
          e.forEach(function (e) {
            r[++t] = [e, e];
          }),
          r
        );
      }
      function lr(e) {
        return nr(e)
          ? (function (e) {
              var t = (et.lastIndex = 0);
              for (; et.test(e); ) ++t;
              return t;
            })(e)
          : $t(e);
      }
      function hr(e) {
        return nr(e)
          ? (function (e) {
              return e.match(et) || [];
            })(e)
          : (function (e) {
              return e.split('');
            })(e);
      }
      function dr(e) {
        for (var t = e.length; t-- && ne.test(e.charAt(t)); );
        return t;
      }
      var fr = Vt({
        '&amp;': '&',
        '&lt;': '<',
        '&gt;': '>',
        '&quot;': '"',
        '&#39;': "'"
      });
      var mr = (function e(t) {
        var ne,
          be = (t =
            null == t ? dt : mr.defaults(dt.Object(), t, mr.pick(dt, it)))
            .Array,
          ve = t.Date,
          Se = t.Error,
          Te = t.Function,
          Ce = t.Math,
          we = t.Object,
          _e = t.RegExp,
          Ie = t.String,
          ke = t.TypeError,
          Ne = be.prototype,
          Le = Te.prototype,
          Oe = we.prototype,
          Re = t['__core-js_shared__'],
          De = Le.toString,
          Fe = Oe.hasOwnProperty,
          Me = 0,
          $e = (ne = /[^.]+$/.exec((Re && Re.keys && Re.keys.IE_PROTO) || ''))
            ? 'Symbol(src)_1.' + ne
            : '',
          Be = Oe.toString,
          He = De.call(we),
          Ue = dt._,
          je = _e(
            '^' +
              De.call(Fe)
                .replace(re, '\\$&')
                .replace(
                  /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
                  '$1.*?'
                ) +
              '$'
          ),
          Ke = yt ? t.Buffer : r,
          We = t.Symbol,
          ze = t.Uint8Array,
          Ve = Ke ? Ke.allocUnsafe : r,
          Ge = or(we.getPrototypeOf, we),
          qe = we.create,
          Xe = Oe.propertyIsEnumerable,
          Je = Ne.splice,
          Ye = We ? We.isConcatSpreadable : r,
          et = We ? We.iterator : r,
          rt = We ? We.toStringTag : r,
          ct = (function () {
            try {
              var e = hn(we, 'defineProperty');
              return e({}, '', {}), e;
            } catch (e) {}
          })(),
          lt = t.clearTimeout !== dt.clearTimeout && t.clearTimeout,
          ht = ve && ve.now !== dt.Date.now && ve.now,
          ft = t.setTimeout !== dt.setTimeout && t.setTimeout,
          mt = Ce.ceil,
          gt = Ce.floor,
          xt = we.getOwnPropertySymbols,
          $t = Ke ? Ke.isBuffer : r,
          Vt = t.isFinite,
          yr = Ne.join,
          gr = or(we.keys, we),
          xr = Ce.max,
          Ar = Ce.min,
          Er = ve.now,
          Pr = t.parseInt,
          br = Ce.random,
          vr = Ne.reverse,
          Sr = hn(t, 'DataView'),
          Tr = hn(t, 'Map'),
          Cr = hn(t, 'Promise'),
          wr = hn(t, 'Set'),
          _r = hn(t, 'WeakMap'),
          Ir = hn(we, 'create'),
          kr = _r && new _r(),
          Nr = {},
          Lr = $n(Sr),
          Or = $n(Tr),
          Rr = $n(Cr),
          Dr = $n(wr),
          Fr = $n(_r),
          Mr = We ? We.prototype : r,
          $r = Mr ? Mr.valueOf : r,
          Br = Mr ? Mr.toString : r;
        function Hr(e) {
          if (to(e) && !Wa(e) && !(e instanceof Wr)) {
            if (e instanceof Kr) return e;
            if (Fe.call(e, '__wrapped__')) return Bn(e);
          }
          return new Kr(e);
        }
        var Ur = (function () {
          function e() {}
          return function (t) {
            if (!eo(t)) return {};
            if (qe) return qe(t);
            e.prototype = t;
            var s = new e();
            return (e.prototype = r), s;
          };
        })();
        function jr() {}
        function Kr(e, t) {
          (this.__wrapped__ = e),
            (this.__actions__ = []),
            (this.__chain__ = !!t),
            (this.__index__ = 0),
            (this.__values__ = r);
        }
        function Wr(e) {
          (this.__wrapped__ = e),
            (this.__actions__ = []),
            (this.__dir__ = 1),
            (this.__filtered__ = !1),
            (this.__iteratees__ = []),
            (this.__takeCount__ = f),
            (this.__views__ = []);
        }
        function zr(e) {
          var t = -1,
            r = null == e ? 0 : e.length;
          for (this.clear(); ++t < r; ) {
            var s = e[t];
            this.set(s[0], s[1]);
          }
        }
        function Vr(e) {
          var t = -1,
            r = null == e ? 0 : e.length;
          for (this.clear(); ++t < r; ) {
            var s = e[t];
            this.set(s[0], s[1]);
          }
        }
        function Gr(e) {
          var t = -1,
            r = null == e ? 0 : e.length;
          for (this.clear(); ++t < r; ) {
            var s = e[t];
            this.set(s[0], s[1]);
          }
        }
        function qr(e) {
          var t = -1,
            r = null == e ? 0 : e.length;
          for (this.__data__ = new Gr(); ++t < r; ) this.add(e[t]);
        }
        function Xr(e) {
          var t = (this.__data__ = new Vr(e));
          this.size = t.size;
        }
        function Jr(e, t) {
          var r = Wa(e),
            s = !r && Ka(e),
            i = !r && !s && qa(e),
            n = !r && !s && !i && uo(e),
            a = r || s || i || n,
            o = a ? Xt(e.length, Ie) : [],
            c = o.length;
          for (var u in e)
            (!t && !Fe.call(e, u)) ||
              (a &&
                ('length' == u ||
                  (i && ('offset' == u || 'parent' == u)) ||
                  (n &&
                    ('buffer' == u ||
                      'byteLength' == u ||
                      'byteOffset' == u)) ||
                  An(u, c))) ||
              o.push(u);
          return o;
        }
        function Yr(e) {
          var t = e.length;
          return t ? e[qs(0, t - 1)] : r;
        }
        function Qr(e, t) {
          return Dn(Ii(e), os(t, 0, e.length));
        }
        function Zr(e) {
          return Dn(Ii(e));
        }
        function es(e, t, s) {
          ((s !== r && !Ha(e[t], s)) || (s === r && !(t in e))) && ns(e, t, s);
        }
        function ts(e, t, s) {
          var i = e[t];
          (Fe.call(e, t) && Ha(i, s) && (s !== r || t in e)) || ns(e, t, s);
        }
        function rs(e, t) {
          for (var r = e.length; r--; ) if (Ha(e[r][0], t)) return r;
          return -1;
        }
        function ss(e, t, r, s) {
          return (
            hs(e, function (e, i, n) {
              t(s, e, r(e), n);
            }),
            s
          );
        }
        function is(e, t) {
          return e && ki(t, Lo(t), e);
        }
        function ns(e, t, r) {
          '__proto__' == t && ct
            ? ct(e, t, {
                configurable: !0,
                enumerable: !0,
                value: r,
                writable: !0
              })
            : (e[t] = r);
        }
        function as(e, t) {
          for (var s = -1, i = t.length, n = be(i), a = null == e; ++s < i; )
            n[s] = a ? r : wo(e, t[s]);
          return n;
        }
        function os(e, t, s) {
          return (
            e == e &&
              (s !== r && (e = e <= s ? e : s),
              t !== r && (e = e >= t ? e : t)),
            e
          );
        }
        function cs(e, t, s, i, n, a) {
          var o,
            c = 1 & t,
            u = 2 & t,
            p = 4 & t;
          if ((s && (o = n ? s(e, i, n, a) : s(e)), o !== r)) return o;
          if (!eo(e)) return e;
          var l = Wa(e);
          if (l) {
            if (
              ((o = (function (e) {
                var t = e.length,
                  r = new e.constructor(t);
                t &&
                  'string' == typeof e[0] &&
                  Fe.call(e, 'index') &&
                  ((r.index = e.index), (r.input = e.input));
                return r;
              })(e)),
              !c)
            )
              return Ii(e, o);
          } else {
            var h = mn(e),
              d = h == P || h == b;
            if (qa(e)) return vi(e, c);
            if (h == T || h == y || (d && !n)) {
              if (((o = u || d ? {} : gn(e)), !c))
                return u
                  ? (function (e, t) {
                      return ki(e, fn(e), t);
                    })(
                      e,
                      (function (e, t) {
                        return e && ki(t, Oo(t), e);
                      })(o, e)
                    )
                  : (function (e, t) {
                      return ki(e, dn(e), t);
                    })(e, is(o, e));
            } else {
              if (!ot[h]) return n ? e : {};
              o = (function (e, t, r) {
                var s = e.constructor;
                switch (t) {
                  case L:
                    return Si(e);
                  case x:
                  case A:
                    return new s(+e);
                  case O:
                    return (function (e, t) {
                      var r = t ? Si(e.buffer) : e.buffer;
                      return new e.constructor(r, e.byteOffset, e.byteLength);
                    })(e, r);
                  case R:
                  case D:
                  case F:
                  case M:
                  case $:
                  case B:
                  case H:
                  case U:
                  case j:
                    return Ti(e, r);
                  case v:
                    return new s();
                  case S:
                  case I:
                    return new s(e);
                  case w:
                    return (function (e) {
                      var t = new e.constructor(e.source, de.exec(e));
                      return (t.lastIndex = e.lastIndex), t;
                    })(e);
                  case _:
                    return new s();
                  case k:
                    return (i = e), $r ? we($r.call(i)) : {};
                }
                var i;
              })(e, h, c);
            }
          }
          a || (a = new Xr());
          var f = a.get(e);
          if (f) return f;
          a.set(e, o),
            ao(e)
              ? e.forEach(function (r) {
                  o.add(cs(r, t, s, r, e, a));
                })
              : ro(e) &&
                e.forEach(function (r, i) {
                  o.set(i, cs(r, t, s, i, e, a));
                });
          var m = l ? r : (p ? (u ? nn : sn) : u ? Oo : Lo)(e);
          return (
            wt(m || e, function (r, i) {
              m && (r = e[(i = r)]), ts(o, i, cs(r, t, s, i, e, a));
            }),
            o
          );
        }
        function us(e, t, s) {
          var i = s.length;
          if (null == e) return !i;
          for (e = we(e); i--; ) {
            var n = s[i],
              a = t[n],
              o = e[n];
            if ((o === r && !(n in e)) || !a(o)) return !1;
          }
          return !0;
        }
        function ps(e, t, i) {
          if ('function' != typeof e) throw new ke(s);
          return Nn(function () {
            e.apply(r, i);
          }, t);
        }
        function ls(e, t, r, s) {
          var i = -1,
            n = Nt,
            a = !0,
            o = e.length,
            c = [],
            u = t.length;
          if (!o) return c;
          r && (t = Ot(t, Yt(r))),
            s
              ? ((n = Lt), (a = !1))
              : t.length >= 200 && ((n = Zt), (a = !1), (t = new qr(t)));
          e: for (; ++i < o; ) {
            var p = e[i],
              l = null == r ? p : r(p);
            if (((p = s || 0 !== p ? p : 0), a && l == l)) {
              for (var h = u; h--; ) if (t[h] === l) continue e;
              c.push(p);
            } else n(t, l, s) || c.push(p);
          }
          return c;
        }
        (Hr.templateSettings = {
          escape: J,
          evaluate: Y,
          interpolate: Q,
          variable: '',
          imports: { _: Hr }
        }),
          (Hr.prototype = jr.prototype),
          (Hr.prototype.constructor = Hr),
          (Kr.prototype = Ur(jr.prototype)),
          (Kr.prototype.constructor = Kr),
          (Wr.prototype = Ur(jr.prototype)),
          (Wr.prototype.constructor = Wr),
          (zr.prototype.clear = function () {
            (this.__data__ = Ir ? Ir(null) : {}), (this.size = 0);
          }),
          (zr.prototype.delete = function (e) {
            var t = this.has(e) && delete this.__data__[e];
            return (this.size -= t ? 1 : 0), t;
          }),
          (zr.prototype.get = function (e) {
            var t = this.__data__;
            if (Ir) {
              var s = t[e];
              return s === i ? r : s;
            }
            return Fe.call(t, e) ? t[e] : r;
          }),
          (zr.prototype.has = function (e) {
            var t = this.__data__;
            return Ir ? t[e] !== r : Fe.call(t, e);
          }),
          (zr.prototype.set = function (e, t) {
            var s = this.__data__;
            return (
              (this.size += this.has(e) ? 0 : 1),
              (s[e] = Ir && t === r ? i : t),
              this
            );
          }),
          (Vr.prototype.clear = function () {
            (this.__data__ = []), (this.size = 0);
          }),
          (Vr.prototype.delete = function (e) {
            var t = this.__data__,
              r = rs(t, e);
            return (
              !(r < 0) &&
              (r == t.length - 1 ? t.pop() : Je.call(t, r, 1), --this.size, !0)
            );
          }),
          (Vr.prototype.get = function (e) {
            var t = this.__data__,
              s = rs(t, e);
            return s < 0 ? r : t[s][1];
          }),
          (Vr.prototype.has = function (e) {
            return rs(this.__data__, e) > -1;
          }),
          (Vr.prototype.set = function (e, t) {
            var r = this.__data__,
              s = rs(r, e);
            return s < 0 ? (++this.size, r.push([e, t])) : (r[s][1] = t), this;
          }),
          (Gr.prototype.clear = function () {
            (this.size = 0),
              (this.__data__ = {
                hash: new zr(),
                map: new (Tr || Vr)(),
                string: new zr()
              });
          }),
          (Gr.prototype.delete = function (e) {
            var t = pn(this, e).delete(e);
            return (this.size -= t ? 1 : 0), t;
          }),
          (Gr.prototype.get = function (e) {
            return pn(this, e).get(e);
          }),
          (Gr.prototype.has = function (e) {
            return pn(this, e).has(e);
          }),
          (Gr.prototype.set = function (e, t) {
            var r = pn(this, e),
              s = r.size;
            return r.set(e, t), (this.size += r.size == s ? 0 : 1), this;
          }),
          (qr.prototype.add = qr.prototype.push =
            function (e) {
              return this.__data__.set(e, i), this;
            }),
          (qr.prototype.has = function (e) {
            return this.__data__.has(e);
          }),
          (Xr.prototype.clear = function () {
            (this.__data__ = new Vr()), (this.size = 0);
          }),
          (Xr.prototype.delete = function (e) {
            var t = this.__data__,
              r = t.delete(e);
            return (this.size = t.size), r;
          }),
          (Xr.prototype.get = function (e) {
            return this.__data__.get(e);
          }),
          (Xr.prototype.has = function (e) {
            return this.__data__.has(e);
          }),
          (Xr.prototype.set = function (e, t) {
            var r = this.__data__;
            if (r instanceof Vr) {
              var s = r.__data__;
              if (!Tr || s.length < 199)
                return s.push([e, t]), (this.size = ++r.size), this;
              r = this.__data__ = new Gr(s);
            }
            return r.set(e, t), (this.size = r.size), this;
          });
        var hs = Oi(Es),
          ds = Oi(Ps, !0);
        function fs(e, t) {
          var r = !0;
          return (
            hs(e, function (e, s, i) {
              return (r = !!t(e, s, i));
            }),
            r
          );
        }
        function ms(e, t, s) {
          for (var i = -1, n = e.length; ++i < n; ) {
            var a = e[i],
              o = t(a);
            if (null != o && (c === r ? o == o && !co(o) : s(o, c)))
              var c = o,
                u = a;
          }
          return u;
        }
        function ys(e, t) {
          var r = [];
          return (
            hs(e, function (e, s, i) {
              t(e, s, i) && r.push(e);
            }),
            r
          );
        }
        function gs(e, t, r, s, i) {
          var n = -1,
            a = e.length;
          for (r || (r = xn), i || (i = []); ++n < a; ) {
            var o = e[n];
            t > 0 && r(o)
              ? t > 1
                ? gs(o, t - 1, r, s, i)
                : Rt(i, o)
              : s || (i[i.length] = o);
          }
          return i;
        }
        var xs = Ri(),
          As = Ri(!0);
        function Es(e, t) {
          return e && xs(e, t, Lo);
        }
        function Ps(e, t) {
          return e && As(e, t, Lo);
        }
        function bs(e, t) {
          return kt(t, function (t) {
            return Ya(e[t]);
          });
        }
        function vs(e, t) {
          for (var s = 0, i = (t = Ai(t, e)).length; null != e && s < i; )
            e = e[Mn(t[s++])];
          return s && s == i ? e : r;
        }
        function Ss(e, t, r) {
          var s = t(e);
          return Wa(e) ? s : Rt(s, r(e));
        }
        function Ts(e) {
          return null == e
            ? e === r
              ? '[object Undefined]'
              : '[object Null]'
            : rt && rt in we(e)
            ? (function (e) {
                var t = Fe.call(e, rt),
                  s = e[rt];
                try {
                  e[rt] = r;
                  var i = !0;
                } catch (e) {}
                var n = Be.call(e);
                i && (t ? (e[rt] = s) : delete e[rt]);
                return n;
              })(e)
            : (function (e) {
                return Be.call(e);
              })(e);
        }
        function Cs(e, t) {
          return e > t;
        }
        function ws(e, t) {
          return null != e && Fe.call(e, t);
        }
        function _s(e, t) {
          return null != e && t in we(e);
        }
        function Is(e, t, s) {
          for (
            var i = s ? Lt : Nt,
              n = e[0].length,
              a = e.length,
              o = a,
              c = be(a),
              u = 1 / 0,
              p = [];
            o--;

          ) {
            var l = e[o];
            o && t && (l = Ot(l, Yt(t))),
              (u = Ar(l.length, u)),
              (c[o] =
                !s && (t || (n >= 120 && l.length >= 120))
                  ? new qr(o && l)
                  : r);
          }
          l = e[0];
          var h = -1,
            d = c[0];
          e: for (; ++h < n && p.length < u; ) {
            var f = l[h],
              m = t ? t(f) : f;
            if (((f = s || 0 !== f ? f : 0), !(d ? Zt(d, m) : i(p, m, s)))) {
              for (o = a; --o; ) {
                var y = c[o];
                if (!(y ? Zt(y, m) : i(e[o], m, s))) continue e;
              }
              d && d.push(m), p.push(f);
            }
          }
          return p;
        }
        function ks(e, t, s) {
          var i = null == (e = _n(e, (t = Ai(t, e)))) ? e : e[Mn(Jn(t))];
          return null == i ? r : Tt(i, e, s);
        }
        function Ns(e) {
          return to(e) && Ts(e) == y;
        }
        function Ls(e, t, s, i, n) {
          return (
            e === t ||
            (null == e || null == t || (!to(e) && !to(t))
              ? e != e && t != t
              : (function (e, t, s, i, n, a) {
                  var o = Wa(e),
                    c = Wa(t),
                    u = o ? g : mn(e),
                    p = c ? g : mn(t),
                    l = (u = u == y ? T : u) == T,
                    h = (p = p == y ? T : p) == T,
                    d = u == p;
                  if (d && qa(e)) {
                    if (!qa(t)) return !1;
                    (o = !0), (l = !1);
                  }
                  if (d && !l)
                    return (
                      a || (a = new Xr()),
                      o || uo(e)
                        ? tn(e, t, s, i, n, a)
                        : (function (e, t, r, s, i, n, a) {
                            switch (r) {
                              case O:
                                if (
                                  e.byteLength != t.byteLength ||
                                  e.byteOffset != t.byteOffset
                                )
                                  return !1;
                                (e = e.buffer), (t = t.buffer);
                              case L:
                                return !(
                                  e.byteLength != t.byteLength ||
                                  !n(new ze(e), new ze(t))
                                );
                              case x:
                              case A:
                              case S:
                                return Ha(+e, +t);
                              case E:
                                return (
                                  e.name == t.name && e.message == t.message
                                );
                              case w:
                              case I:
                                return e == t + '';
                              case v:
                                var o = ar;
                              case _:
                                var c = 1 & s;
                                if ((o || (o = ur), e.size != t.size && !c))
                                  return !1;
                                var u = a.get(e);
                                if (u) return u == t;
                                (s |= 2), a.set(e, t);
                                var p = tn(o(e), o(t), s, i, n, a);
                                return a.delete(e), p;
                              case k:
                                if ($r) return $r.call(e) == $r.call(t);
                            }
                            return !1;
                          })(e, t, u, s, i, n, a)
                    );
                  if (!(1 & s)) {
                    var f = l && Fe.call(e, '__wrapped__'),
                      m = h && Fe.call(t, '__wrapped__');
                    if (f || m) {
                      var P = f ? e.value() : e,
                        b = m ? t.value() : t;
                      return a || (a = new Xr()), n(P, b, s, i, a);
                    }
                  }
                  if (!d) return !1;
                  return (
                    a || (a = new Xr()),
                    (function (e, t, s, i, n, a) {
                      var o = 1 & s,
                        c = sn(e),
                        u = c.length,
                        p = sn(t),
                        l = p.length;
                      if (u != l && !o) return !1;
                      var h = u;
                      for (; h--; ) {
                        var d = c[h];
                        if (!(o ? d in t : Fe.call(t, d))) return !1;
                      }
                      var f = a.get(e),
                        m = a.get(t);
                      if (f && m) return f == t && m == e;
                      var y = !0;
                      a.set(e, t), a.set(t, e);
                      var g = o;
                      for (; ++h < u; ) {
                        var x = e[(d = c[h])],
                          A = t[d];
                        if (i)
                          var E = o ? i(A, x, d, t, e, a) : i(x, A, d, e, t, a);
                        if (!(E === r ? x === A || n(x, A, s, i, a) : E)) {
                          y = !1;
                          break;
                        }
                        g || (g = 'constructor' == d);
                      }
                      if (y && !g) {
                        var P = e.constructor,
                          b = t.constructor;
                        P == b ||
                          !('constructor' in e) ||
                          !('constructor' in t) ||
                          ('function' == typeof P &&
                            P instanceof P &&
                            'function' == typeof b &&
                            b instanceof b) ||
                          (y = !1);
                      }
                      return a.delete(e), a.delete(t), y;
                    })(e, t, s, i, n, a)
                  );
                })(e, t, s, i, Ls, n))
          );
        }
        function Os(e, t, s, i) {
          var n = s.length,
            a = n,
            o = !i;
          if (null == e) return !a;
          for (e = we(e); n--; ) {
            var c = s[n];
            if (o && c[2] ? c[1] !== e[c[0]] : !(c[0] in e)) return !1;
          }
          for (; ++n < a; ) {
            var u = (c = s[n])[0],
              p = e[u],
              l = c[1];
            if (o && c[2]) {
              if (p === r && !(u in e)) return !1;
            } else {
              var h = new Xr();
              if (i) var d = i(p, l, u, e, t, h);
              if (!(d === r ? Ls(l, p, 3, i, h) : d)) return !1;
            }
          }
          return !0;
        }
        function Rs(e) {
          return (
            !(!eo(e) || ((t = e), $e && $e in t)) &&
            (Ya(e) ? je : ye).test($n(e))
          );
          var t;
        }
        function Ds(e) {
          return 'function' == typeof e
            ? e
            : null == e
            ? ic
            : 'object' == typeof e
            ? Wa(e)
              ? Us(e[0], e[1])
              : Hs(e)
            : dc(e);
        }
        function Fs(e) {
          if (!Sn(e)) return gr(e);
          var t = [];
          for (var r in we(e)) Fe.call(e, r) && 'constructor' != r && t.push(r);
          return t;
        }
        function Ms(e) {
          if (!eo(e))
            return (function (e) {
              var t = [];
              if (null != e) for (var r in we(e)) t.push(r);
              return t;
            })(e);
          var t = Sn(e),
            r = [];
          for (var s in e)
            ('constructor' != s || (!t && Fe.call(e, s))) && r.push(s);
          return r;
        }
        function $s(e, t) {
          return e < t;
        }
        function Bs(e, t) {
          var r = -1,
            s = Va(e) ? be(e.length) : [];
          return (
            hs(e, function (e, i, n) {
              s[++r] = t(e, i, n);
            }),
            s
          );
        }
        function Hs(e) {
          var t = ln(e);
          return 1 == t.length && t[0][2]
            ? Cn(t[0][0], t[0][1])
            : function (r) {
                return r === e || Os(r, e, t);
              };
        }
        function Us(e, t) {
          return Pn(e) && Tn(t)
            ? Cn(Mn(e), t)
            : function (s) {
                var i = wo(s, e);
                return i === r && i === t ? _o(s, e) : Ls(t, i, 3);
              };
        }
        function js(e, t, s, i, n) {
          e !== t &&
            xs(
              t,
              function (a, o) {
                if ((n || (n = new Xr()), eo(a)))
                  !(function (e, t, s, i, n, a, o) {
                    var c = In(e, s),
                      u = In(t, s),
                      p = o.get(u);
                    if (p) return void es(e, s, p);
                    var l = a ? a(c, u, s + '', e, t, o) : r,
                      h = l === r;
                    if (h) {
                      var d = Wa(u),
                        f = !d && qa(u),
                        m = !d && !f && uo(u);
                      (l = u),
                        d || f || m
                          ? Wa(c)
                            ? (l = c)
                            : Ga(c)
                            ? (l = Ii(c))
                            : f
                            ? ((h = !1), (l = vi(u, !0)))
                            : m
                            ? ((h = !1), (l = Ti(u, !0)))
                            : (l = [])
                          : io(u) || Ka(u)
                          ? ((l = c),
                            Ka(c)
                              ? (l = xo(c))
                              : (eo(c) && !Ya(c)) || (l = gn(u)))
                          : (h = !1);
                    }
                    h && (o.set(u, l), n(l, u, i, a, o), o.delete(u));
                    es(e, s, l);
                  })(e, t, o, s, js, i, n);
                else {
                  var c = i ? i(In(e, o), a, o + '', e, t, n) : r;
                  c === r && (c = a), es(e, o, c);
                }
              },
              Oo
            );
        }
        function Ks(e, t) {
          var s = e.length;
          if (s) return An((t += t < 0 ? s : 0), s) ? e[t] : r;
        }
        function Ws(e, t, r) {
          t = t.length
            ? Ot(t, function (e) {
                return Wa(e)
                  ? function (t) {
                      return vs(t, 1 === e.length ? e[0] : e);
                    }
                  : e;
              })
            : [ic];
          var s = -1;
          t = Ot(t, Yt(un()));
          var i = Bs(e, function (e, r, i) {
            var n = Ot(t, function (t) {
              return t(e);
            });
            return { criteria: n, index: ++s, value: e };
          });
          return (function (e, t) {
            var r = e.length;
            for (e.sort(t); r--; ) e[r] = e[r].value;
            return e;
          })(i, function (e, t) {
            return (function (e, t, r) {
              var s = -1,
                i = e.criteria,
                n = t.criteria,
                a = i.length,
                o = r.length;
              for (; ++s < a; ) {
                var c = Ci(i[s], n[s]);
                if (c) return s >= o ? c : c * ('desc' == r[s] ? -1 : 1);
              }
              return e.index - t.index;
            })(e, t, r);
          });
        }
        function zs(e, t, r) {
          for (var s = -1, i = t.length, n = {}; ++s < i; ) {
            var a = t[s],
              o = vs(e, a);
            r(o, a) && Zs(n, Ai(a, e), o);
          }
          return n;
        }
        function Vs(e, t, r, s) {
          var i = s ? jt : Ut,
            n = -1,
            a = t.length,
            o = e;
          for (e === t && (t = Ii(t)), r && (o = Ot(e, Yt(r))); ++n < a; )
            for (
              var c = 0, u = t[n], p = r ? r(u) : u;
              (c = i(o, p, c, s)) > -1;

            )
              o !== e && Je.call(o, c, 1), Je.call(e, c, 1);
          return e;
        }
        function Gs(e, t) {
          for (var r = e ? t.length : 0, s = r - 1; r--; ) {
            var i = t[r];
            if (r == s || i !== n) {
              var n = i;
              An(i) ? Je.call(e, i, 1) : li(e, i);
            }
          }
          return e;
        }
        function qs(e, t) {
          return e + gt(br() * (t - e + 1));
        }
        function Xs(e, t) {
          var r = '';
          if (!e || t < 1 || t > h) return r;
          do {
            t % 2 && (r += e), (t = gt(t / 2)) && (e += e);
          } while (t);
          return r;
        }
        function Js(e, t) {
          return Ln(wn(e, t, ic), e + '');
        }
        function Ys(e) {
          return Yr(Uo(e));
        }
        function Qs(e, t) {
          var r = Uo(e);
          return Dn(r, os(t, 0, r.length));
        }
        function Zs(e, t, s, i) {
          if (!eo(e)) return e;
          for (
            var n = -1, a = (t = Ai(t, e)).length, o = a - 1, c = e;
            null != c && ++n < a;

          ) {
            var u = Mn(t[n]),
              p = s;
            if ('__proto__' === u || 'constructor' === u || 'prototype' === u)
              return e;
            if (n != o) {
              var l = c[u];
              (p = i ? i(l, u, c) : r) === r &&
                (p = eo(l) ? l : An(t[n + 1]) ? [] : {});
            }
            ts(c, u, p), (c = c[u]);
          }
          return e;
        }
        var ei = kr
            ? function (e, t) {
                return kr.set(e, t), e;
              }
            : ic,
          ti = ct
            ? function (e, t) {
                return ct(e, 'toString', {
                  configurable: !0,
                  enumerable: !1,
                  value: tc(t),
                  writable: !0
                });
              }
            : ic;
        function ri(e) {
          return Dn(Uo(e));
        }
        function si(e, t, r) {
          var s = -1,
            i = e.length;
          t < 0 && (t = -t > i ? 0 : i + t),
            (r = r > i ? i : r) < 0 && (r += i),
            (i = t > r ? 0 : (r - t) >>> 0),
            (t >>>= 0);
          for (var n = be(i); ++s < i; ) n[s] = e[s + t];
          return n;
        }
        function ii(e, t) {
          var r;
          return (
            hs(e, function (e, s, i) {
              return !(r = t(e, s, i));
            }),
            !!r
          );
        }
        function ni(e, t, r) {
          var s = 0,
            i = null == e ? s : e.length;
          if ('number' == typeof t && t == t && i <= 2147483647) {
            for (; s < i; ) {
              var n = (s + i) >>> 1,
                a = e[n];
              null !== a && !co(a) && (r ? a <= t : a < t)
                ? (s = n + 1)
                : (i = n);
            }
            return i;
          }
          return ai(e, t, ic, r);
        }
        function ai(e, t, s, i) {
          var n = 0,
            a = null == e ? 0 : e.length;
          if (0 === a) return 0;
          for (
            var o = (t = s(t)) != t, c = null === t, u = co(t), p = t === r;
            n < a;

          ) {
            var l = gt((n + a) / 2),
              h = s(e[l]),
              d = h !== r,
              f = null === h,
              m = h == h,
              y = co(h);
            if (o) var g = i || m;
            else
              g = p
                ? m && (i || d)
                : c
                ? m && d && (i || !f)
                : u
                ? m && d && !f && (i || !y)
                : !f && !y && (i ? h <= t : h < t);
            g ? (n = l + 1) : (a = l);
          }
          return Ar(a, 4294967294);
        }
        function oi(e, t) {
          for (var r = -1, s = e.length, i = 0, n = []; ++r < s; ) {
            var a = e[r],
              o = t ? t(a) : a;
            if (!r || !Ha(o, c)) {
              var c = o;
              n[i++] = 0 === a ? 0 : a;
            }
          }
          return n;
        }
        function ci(e) {
          return 'number' == typeof e ? e : co(e) ? d : +e;
        }
        function ui(e) {
          if ('string' == typeof e) return e;
          if (Wa(e)) return Ot(e, ui) + '';
          if (co(e)) return Br ? Br.call(e) : '';
          var t = e + '';
          return '0' == t && 1 / e == -1 / 0 ? '-0' : t;
        }
        function pi(e, t, r) {
          var s = -1,
            i = Nt,
            n = e.length,
            a = !0,
            o = [],
            c = o;
          if (r) (a = !1), (i = Lt);
          else if (n >= 200) {
            var u = t ? null : Xi(e);
            if (u) return ur(u);
            (a = !1), (i = Zt), (c = new qr());
          } else c = t ? [] : o;
          e: for (; ++s < n; ) {
            var p = e[s],
              l = t ? t(p) : p;
            if (((p = r || 0 !== p ? p : 0), a && l == l)) {
              for (var h = c.length; h--; ) if (c[h] === l) continue e;
              t && c.push(l), o.push(p);
            } else i(c, l, r) || (c !== o && c.push(l), o.push(p));
          }
          return o;
        }
        function li(e, t) {
          return null == (e = _n(e, (t = Ai(t, e)))) || delete e[Mn(Jn(t))];
        }
        function hi(e, t, r, s) {
          return Zs(e, t, r(vs(e, t)), s);
        }
        function di(e, t, r, s) {
          for (
            var i = e.length, n = s ? i : -1;
            (s ? n-- : ++n < i) && t(e[n], n, e);

          );
          return r
            ? si(e, s ? 0 : n, s ? n + 1 : i)
            : si(e, s ? n + 1 : 0, s ? i : n);
        }
        function fi(e, t) {
          var r = e;
          return (
            r instanceof Wr && (r = r.value()),
            Dt(
              t,
              function (e, t) {
                return t.func.apply(t.thisArg, Rt([e], t.args));
              },
              r
            )
          );
        }
        function mi(e, t, r) {
          var s = e.length;
          if (s < 2) return s ? pi(e[0]) : [];
          for (var i = -1, n = be(s); ++i < s; )
            for (var a = e[i], o = -1; ++o < s; )
              o != i && (n[i] = ls(n[i] || a, e[o], t, r));
          return pi(gs(n, 1), t, r);
        }
        function yi(e, t, s) {
          for (var i = -1, n = e.length, a = t.length, o = {}; ++i < n; ) {
            var c = i < a ? t[i] : r;
            s(o, e[i], c);
          }
          return o;
        }
        function gi(e) {
          return Ga(e) ? e : [];
        }
        function xi(e) {
          return 'function' == typeof e ? e : ic;
        }
        function Ai(e, t) {
          return Wa(e) ? e : Pn(e, t) ? [e] : Fn(Ao(e));
        }
        var Ei = Js;
        function Pi(e, t, s) {
          var i = e.length;
          return (s = s === r ? i : s), !t && s >= i ? e : si(e, t, s);
        }
        var bi =
          lt ||
          function (e) {
            return dt.clearTimeout(e);
          };
        function vi(e, t) {
          if (t) return e.slice();
          var r = e.length,
            s = Ve ? Ve(r) : new e.constructor(r);
          return e.copy(s), s;
        }
        function Si(e) {
          var t = new e.constructor(e.byteLength);
          return new ze(t).set(new ze(e)), t;
        }
        function Ti(e, t) {
          var r = t ? Si(e.buffer) : e.buffer;
          return new e.constructor(r, e.byteOffset, e.length);
        }
        function Ci(e, t) {
          if (e !== t) {
            var s = e !== r,
              i = null === e,
              n = e == e,
              a = co(e),
              o = t !== r,
              c = null === t,
              u = t == t,
              p = co(t);
            if (
              (!c && !p && !a && e > t) ||
              (a && o && u && !c && !p) ||
              (i && o && u) ||
              (!s && u) ||
              !n
            )
              return 1;
            if (
              (!i && !a && !p && e < t) ||
              (p && s && n && !i && !a) ||
              (c && s && n) ||
              (!o && n) ||
              !u
            )
              return -1;
          }
          return 0;
        }
        function wi(e, t, r, s) {
          for (
            var i = -1,
              n = e.length,
              a = r.length,
              o = -1,
              c = t.length,
              u = xr(n - a, 0),
              p = be(c + u),
              l = !s;
            ++o < c;

          )
            p[o] = t[o];
          for (; ++i < a; ) (l || i < n) && (p[r[i]] = e[i]);
          for (; u--; ) p[o++] = e[i++];
          return p;
        }
        function _i(e, t, r, s) {
          for (
            var i = -1,
              n = e.length,
              a = -1,
              o = r.length,
              c = -1,
              u = t.length,
              p = xr(n - o, 0),
              l = be(p + u),
              h = !s;
            ++i < p;

          )
            l[i] = e[i];
          for (var d = i; ++c < u; ) l[d + c] = t[c];
          for (; ++a < o; ) (h || i < n) && (l[d + r[a]] = e[i++]);
          return l;
        }
        function Ii(e, t) {
          var r = -1,
            s = e.length;
          for (t || (t = be(s)); ++r < s; ) t[r] = e[r];
          return t;
        }
        function ki(e, t, s, i) {
          var n = !s;
          s || (s = {});
          for (var a = -1, o = t.length; ++a < o; ) {
            var c = t[a],
              u = i ? i(s[c], e[c], c, s, e) : r;
            u === r && (u = e[c]), n ? ns(s, c, u) : ts(s, c, u);
          }
          return s;
        }
        function Ni(e, t) {
          return function (r, s) {
            var i = Wa(r) ? Ct : ss,
              n = t ? t() : {};
            return i(r, e, un(s, 2), n);
          };
        }
        function Li(e) {
          return Js(function (t, s) {
            var i = -1,
              n = s.length,
              a = n > 1 ? s[n - 1] : r,
              o = n > 2 ? s[2] : r;
            for (
              a = e.length > 3 && 'function' == typeof a ? (n--, a) : r,
                o && En(s[0], s[1], o) && ((a = n < 3 ? r : a), (n = 1)),
                t = we(t);
              ++i < n;

            ) {
              var c = s[i];
              c && e(t, c, i, a);
            }
            return t;
          });
        }
        function Oi(e, t) {
          return function (r, s) {
            if (null == r) return r;
            if (!Va(r)) return e(r, s);
            for (
              var i = r.length, n = t ? i : -1, a = we(r);
              (t ? n-- : ++n < i) && !1 !== s(a[n], n, a);

            );
            return r;
          };
        }
        function Ri(e) {
          return function (t, r, s) {
            for (var i = -1, n = we(t), a = s(t), o = a.length; o--; ) {
              var c = a[e ? o : ++i];
              if (!1 === r(n[c], c, n)) break;
            }
            return t;
          };
        }
        function Di(e) {
          return function (t) {
            var s = nr((t = Ao(t))) ? hr(t) : r,
              i = s ? s[0] : t.charAt(0),
              n = s ? Pi(s, 1).join('') : t.slice(1);
            return i[e]() + n;
          };
        }
        function Fi(e) {
          return function (t) {
            return Dt(Qo(Wo(t).replace(Qe, '')), e, '');
          };
        }
        function Mi(e) {
          return function () {
            var t = arguments;
            switch (t.length) {
              case 0:
                return new e();
              case 1:
                return new e(t[0]);
              case 2:
                return new e(t[0], t[1]);
              case 3:
                return new e(t[0], t[1], t[2]);
              case 4:
                return new e(t[0], t[1], t[2], t[3]);
              case 5:
                return new e(t[0], t[1], t[2], t[3], t[4]);
              case 6:
                return new e(t[0], t[1], t[2], t[3], t[4], t[5]);
              case 7:
                return new e(t[0], t[1], t[2], t[3], t[4], t[5], t[6]);
            }
            var r = Ur(e.prototype),
              s = e.apply(r, t);
            return eo(s) ? s : r;
          };
        }
        function $i(e) {
          return function (t, s, i) {
            var n = we(t);
            if (!Va(t)) {
              var a = un(s, 3);
              (t = Lo(t)),
                (s = function (e) {
                  return a(n[e], e, n);
                });
            }
            var o = e(t, s, i);
            return o > -1 ? n[a ? t[o] : o] : r;
          };
        }
        function Bi(e) {
          return rn(function (t) {
            var i = t.length,
              n = i,
              a = Kr.prototype.thru;
            for (e && t.reverse(); n--; ) {
              var o = t[n];
              if ('function' != typeof o) throw new ke(s);
              if (a && !c && 'wrapper' == on(o)) var c = new Kr([], !0);
            }
            for (n = c ? n : i; ++n < i; ) {
              var u = on((o = t[n])),
                p = 'wrapper' == u ? an(o) : r;
              c =
                p && bn(p[0]) && 424 == p[1] && !p[4].length && 1 == p[9]
                  ? c[on(p[0])].apply(c, p[3])
                  : 1 == o.length && bn(o)
                  ? c[u]()
                  : c.thru(o);
            }
            return function () {
              var e = arguments,
                r = e[0];
              if (c && 1 == e.length && Wa(r)) return c.plant(r).value();
              for (var s = 0, n = i ? t[s].apply(this, e) : r; ++s < i; )
                n = t[s].call(this, n);
              return n;
            };
          });
        }
        function Hi(e, t, s, i, n, a, o, c, p, l) {
          var h = t & u,
            d = 1 & t,
            f = 2 & t,
            m = 24 & t,
            y = 512 & t,
            g = f ? r : Mi(e);
          return function u() {
            for (var x = arguments.length, A = be(x), E = x; E--; )
              A[E] = arguments[E];
            if (m)
              var P = cn(u),
                b = (function (e, t) {
                  for (var r = e.length, s = 0; r--; ) e[r] === t && ++s;
                  return s;
                })(A, P);
            if (
              (i && (A = wi(A, i, n, m)),
              a && (A = _i(A, a, o, m)),
              (x -= b),
              m && x < l)
            ) {
              var v = cr(A, P);
              return Gi(e, t, Hi, u.placeholder, s, A, v, c, p, l - x);
            }
            var S = d ? s : this,
              T = f ? S[e] : e;
            return (
              (x = A.length),
              c
                ? (A = (function (e, t) {
                    var s = e.length,
                      i = Ar(t.length, s),
                      n = Ii(e);
                    for (; i--; ) {
                      var a = t[i];
                      e[i] = An(a, s) ? n[a] : r;
                    }
                    return e;
                  })(A, c))
                : y && x > 1 && A.reverse(),
              h && p < x && (A.length = p),
              this && this !== dt && this instanceof u && (T = g || Mi(T)),
              T.apply(S, A)
            );
          };
        }
        function Ui(e, t) {
          return function (r, s) {
            return (function (e, t, r, s) {
              return (
                Es(e, function (e, i, n) {
                  t(s, r(e), i, n);
                }),
                s
              );
            })(r, e, t(s), {});
          };
        }
        function ji(e, t) {
          return function (s, i) {
            var n;
            if (s === r && i === r) return t;
            if ((s !== r && (n = s), i !== r)) {
              if (n === r) return i;
              'string' == typeof s || 'string' == typeof i
                ? ((s = ui(s)), (i = ui(i)))
                : ((s = ci(s)), (i = ci(i))),
                (n = e(s, i));
            }
            return n;
          };
        }
        function Ki(e) {
          return rn(function (t) {
            return (
              (t = Ot(t, Yt(un()))),
              Js(function (r) {
                var s = this;
                return e(t, function (e) {
                  return Tt(e, s, r);
                });
              })
            );
          });
        }
        function Wi(e, t) {
          var s = (t = t === r ? ' ' : ui(t)).length;
          if (s < 2) return s ? Xs(t, e) : t;
          var i = Xs(t, mt(e / lr(t)));
          return nr(t) ? Pi(hr(i), 0, e).join('') : i.slice(0, e);
        }
        function zi(e) {
          return function (t, s, i) {
            return (
              i && 'number' != typeof i && En(t, s, i) && (s = i = r),
              (t = fo(t)),
              s === r ? ((s = t), (t = 0)) : (s = fo(s)),
              (function (e, t, r, s) {
                for (
                  var i = -1, n = xr(mt((t - e) / (r || 1)), 0), a = be(n);
                  n--;

                )
                  (a[s ? n : ++i] = e), (e += r);
                return a;
              })(t, s, (i = i === r ? (t < s ? 1 : -1) : fo(i)), e)
            );
          };
        }
        function Vi(e) {
          return function (t, r) {
            return (
              ('string' == typeof t && 'string' == typeof r) ||
                ((t = go(t)), (r = go(r))),
              e(t, r)
            );
          };
        }
        function Gi(e, t, s, i, n, a, u, p, l, h) {
          var d = 8 & t;
          (t |= d ? o : c), 4 & (t &= ~(d ? c : o)) || (t &= -4);
          var f = [
              e,
              t,
              n,
              d ? a : r,
              d ? u : r,
              d ? r : a,
              d ? r : u,
              p,
              l,
              h
            ],
            m = s.apply(r, f);
          return bn(e) && kn(m, f), (m.placeholder = i), On(m, e, t);
        }
        function qi(e) {
          var t = Ce[e];
          return function (e, r) {
            if (((e = go(e)), (r = null == r ? 0 : Ar(mo(r), 292)) && Vt(e))) {
              var s = (Ao(e) + 'e').split('e');
              return +(
                (s = (Ao(t(s[0] + 'e' + (+s[1] + r))) + 'e').split('e'))[0] +
                'e' +
                (+s[1] - r)
              );
            }
            return t(e);
          };
        }
        var Xi =
          wr && 1 / ur(new wr([, -0]))[1] == l
            ? function (e) {
                return new wr(e);
              }
            : uc;
        function Ji(e) {
          return function (t) {
            var r = mn(t);
            return r == v
              ? ar(t)
              : r == _
              ? pr(t)
              : (function (e, t) {
                  return Ot(t, function (t) {
                    return [t, e[t]];
                  });
                })(t, e(t));
          };
        }
        function Yi(e, t, i, l, h, d, f, m) {
          var y = 2 & t;
          if (!y && 'function' != typeof e) throw new ke(s);
          var g = l ? l.length : 0;
          if (
            (g || ((t &= -97), (l = h = r)),
            (f = f === r ? f : xr(mo(f), 0)),
            (m = m === r ? m : mo(m)),
            (g -= h ? h.length : 0),
            t & c)
          ) {
            var x = l,
              A = h;
            l = h = r;
          }
          var E = y ? r : an(e),
            P = [e, t, i, l, h, x, A, d, f, m];
          if (
            (E &&
              (function (e, t) {
                var r = e[1],
                  s = t[1],
                  i = r | s,
                  a = i < 131,
                  o =
                    (s == u && 8 == r) ||
                    (s == u && r == p && e[7].length <= t[8]) ||
                    (384 == s && t[7].length <= t[8] && 8 == r);
                if (!a && !o) return e;
                1 & s && ((e[2] = t[2]), (i |= 1 & r ? 0 : 4));
                var c = t[3];
                if (c) {
                  var l = e[3];
                  (e[3] = l ? wi(l, c, t[4]) : c),
                    (e[4] = l ? cr(e[3], n) : t[4]);
                }
                (c = t[5]) &&
                  ((l = e[5]),
                  (e[5] = l ? _i(l, c, t[6]) : c),
                  (e[6] = l ? cr(e[5], n) : t[6]));
                (c = t[7]) && (e[7] = c);
                s & u && (e[8] = null == e[8] ? t[8] : Ar(e[8], t[8]));
                null == e[9] && (e[9] = t[9]);
                (e[0] = t[0]), (e[1] = i);
              })(P, E),
            (e = P[0]),
            (t = P[1]),
            (i = P[2]),
            (l = P[3]),
            (h = P[4]),
            !(m = P[9] = P[9] === r ? (y ? 0 : e.length) : xr(P[9] - g, 0)) &&
              24 & t &&
              (t &= -25),
            t && 1 != t)
          )
            b =
              8 == t || t == a
                ? (function (e, t, s) {
                    var i = Mi(e);
                    return function n() {
                      for (
                        var a = arguments.length, o = be(a), c = a, u = cn(n);
                        c--;

                      )
                        o[c] = arguments[c];
                      var p =
                        a < 3 && o[0] !== u && o[a - 1] !== u ? [] : cr(o, u);
                      return (a -= p.length) < s
                        ? Gi(e, t, Hi, n.placeholder, r, o, p, r, r, s - a)
                        : Tt(
                            this && this !== dt && this instanceof n ? i : e,
                            this,
                            o
                          );
                    };
                  })(e, t, m)
                : (t != o && 33 != t) || h.length
                ? Hi.apply(r, P)
                : (function (e, t, r, s) {
                    var i = 1 & t,
                      n = Mi(e);
                    return function t() {
                      for (
                        var a = -1,
                          o = arguments.length,
                          c = -1,
                          u = s.length,
                          p = be(u + o),
                          l = this && this !== dt && this instanceof t ? n : e;
                        ++c < u;

                      )
                        p[c] = s[c];
                      for (; o--; ) p[c++] = arguments[++a];
                      return Tt(l, i ? r : this, p);
                    };
                  })(e, t, i, l);
          else
            var b = (function (e, t, r) {
              var s = 1 & t,
                i = Mi(e);
              return function t() {
                return (this && this !== dt && this instanceof t ? i : e).apply(
                  s ? r : this,
                  arguments
                );
              };
            })(e, t, i);
          return On((E ? ei : kn)(b, P), e, t);
        }
        function Qi(e, t, s, i) {
          return e === r || (Ha(e, Oe[s]) && !Fe.call(i, s)) ? t : e;
        }
        function Zi(e, t, s, i, n, a) {
          return (
            eo(e) && eo(t) && (a.set(t, e), js(e, t, r, Zi, a), a.delete(t)), e
          );
        }
        function en(e) {
          return io(e) ? r : e;
        }
        function tn(e, t, s, i, n, a) {
          var o = 1 & s,
            c = e.length,
            u = t.length;
          if (c != u && !(o && u > c)) return !1;
          var p = a.get(e),
            l = a.get(t);
          if (p && l) return p == t && l == e;
          var h = -1,
            d = !0,
            f = 2 & s ? new qr() : r;
          for (a.set(e, t), a.set(t, e); ++h < c; ) {
            var m = e[h],
              y = t[h];
            if (i) var g = o ? i(y, m, h, t, e, a) : i(m, y, h, e, t, a);
            if (g !== r) {
              if (g) continue;
              d = !1;
              break;
            }
            if (f) {
              if (
                !Mt(t, function (e, t) {
                  if (!Zt(f, t) && (m === e || n(m, e, s, i, a)))
                    return f.push(t);
                })
              ) {
                d = !1;
                break;
              }
            } else if (m !== y && !n(m, y, s, i, a)) {
              d = !1;
              break;
            }
          }
          return a.delete(e), a.delete(t), d;
        }
        function rn(e) {
          return Ln(wn(e, r, zn), e + '');
        }
        function sn(e) {
          return Ss(e, Lo, dn);
        }
        function nn(e) {
          return Ss(e, Oo, fn);
        }
        var an = kr
          ? function (e) {
              return kr.get(e);
            }
          : uc;
        function on(e) {
          for (
            var t = e.name + '', r = Nr[t], s = Fe.call(Nr, t) ? r.length : 0;
            s--;

          ) {
            var i = r[s],
              n = i.func;
            if (null == n || n == e) return i.name;
          }
          return t;
        }
        function cn(e) {
          return (Fe.call(Hr, 'placeholder') ? Hr : e).placeholder;
        }
        function un() {
          var e = Hr.iteratee || nc;
          return (
            (e = e === nc ? Ds : e),
            arguments.length ? e(arguments[0], arguments[1]) : e
          );
        }
        function pn(e, t) {
          var r,
            s,
            i = e.__data__;
          return (
            'string' == (s = typeof (r = t)) ||
            'number' == s ||
            'symbol' == s ||
            'boolean' == s
              ? '__proto__' !== r
              : null === r
          )
            ? i['string' == typeof t ? 'string' : 'hash']
            : i.map;
        }
        function ln(e) {
          for (var t = Lo(e), r = t.length; r--; ) {
            var s = t[r],
              i = e[s];
            t[r] = [s, i, Tn(i)];
          }
          return t;
        }
        function hn(e, t) {
          var s = (function (e, t) {
            return null == e ? r : e[t];
          })(e, t);
          return Rs(s) ? s : r;
        }
        var dn = xt
            ? function (e) {
                return null == e
                  ? []
                  : ((e = we(e)),
                    kt(xt(e), function (t) {
                      return Xe.call(e, t);
                    }));
              }
            : yc,
          fn = xt
            ? function (e) {
                for (var t = []; e; ) Rt(t, dn(e)), (e = Ge(e));
                return t;
              }
            : yc,
          mn = Ts;
        function yn(e, t, r) {
          for (var s = -1, i = (t = Ai(t, e)).length, n = !1; ++s < i; ) {
            var a = Mn(t[s]);
            if (!(n = null != e && r(e, a))) break;
            e = e[a];
          }
          return n || ++s != i
            ? n
            : !!(i = null == e ? 0 : e.length) &&
                Za(i) &&
                An(a, i) &&
                (Wa(e) || Ka(e));
        }
        function gn(e) {
          return 'function' != typeof e.constructor || Sn(e) ? {} : Ur(Ge(e));
        }
        function xn(e) {
          return Wa(e) || Ka(e) || !!(Ye && e && e[Ye]);
        }
        function An(e, t) {
          var r = typeof e;
          return (
            !!(t = null == t ? h : t) &&
            ('number' == r || ('symbol' != r && xe.test(e))) &&
            e > -1 &&
            e % 1 == 0 &&
            e < t
          );
        }
        function En(e, t, r) {
          if (!eo(r)) return !1;
          var s = typeof t;
          return (
            !!('number' == s
              ? Va(r) && An(t, r.length)
              : 'string' == s && t in r) && Ha(r[t], e)
          );
        }
        function Pn(e, t) {
          if (Wa(e)) return !1;
          var r = typeof e;
          return (
            !(
              'number' != r &&
              'symbol' != r &&
              'boolean' != r &&
              null != e &&
              !co(e)
            ) ||
            ee.test(e) ||
            !Z.test(e) ||
            (null != t && e in we(t))
          );
        }
        function bn(e) {
          var t = on(e),
            r = Hr[t];
          if ('function' != typeof r || !(t in Wr.prototype)) return !1;
          if (e === r) return !0;
          var s = an(r);
          return !!s && e === s[0];
        }
        ((Sr && mn(new Sr(new ArrayBuffer(1))) != O) ||
          (Tr && mn(new Tr()) != v) ||
          (Cr && mn(Cr.resolve()) != C) ||
          (wr && mn(new wr()) != _) ||
          (_r && mn(new _r()) != N)) &&
          (mn = function (e) {
            var t = Ts(e),
              s = t == T ? e.constructor : r,
              i = s ? $n(s) : '';
            if (i)
              switch (i) {
                case Lr:
                  return O;
                case Or:
                  return v;
                case Rr:
                  return C;
                case Dr:
                  return _;
                case Fr:
                  return N;
              }
            return t;
          });
        var vn = Re ? Ya : gc;
        function Sn(e) {
          var t = e && e.constructor;
          return e === (('function' == typeof t && t.prototype) || Oe);
        }
        function Tn(e) {
          return e == e && !eo(e);
        }
        function Cn(e, t) {
          return function (s) {
            return null != s && s[e] === t && (t !== r || e in we(s));
          };
        }
        function wn(e, t, s) {
          return (
            (t = xr(t === r ? e.length - 1 : t, 0)),
            function () {
              for (
                var r = arguments, i = -1, n = xr(r.length - t, 0), a = be(n);
                ++i < n;

              )
                a[i] = r[t + i];
              i = -1;
              for (var o = be(t + 1); ++i < t; ) o[i] = r[i];
              return (o[t] = s(a)), Tt(e, this, o);
            }
          );
        }
        function _n(e, t) {
          return t.length < 2 ? e : vs(e, si(t, 0, -1));
        }
        function In(e, t) {
          if (
            ('constructor' !== t || 'function' != typeof e[t]) &&
            '__proto__' != t
          )
            return e[t];
        }
        var kn = Rn(ei),
          Nn =
            ft ||
            function (e, t) {
              return dt.setTimeout(e, t);
            },
          Ln = Rn(ti);
        function On(e, t, r) {
          var s = t + '';
          return Ln(
            e,
            (function (e, t) {
              var r = t.length;
              if (!r) return e;
              var s = r - 1;
              return (
                (t[s] = (r > 1 ? '& ' : '') + t[s]),
                (t = t.join(r > 2 ? ', ' : ' ')),
                e.replace(ae, '{\n/* [wrapped with ' + t + '] */\n')
              );
            })(
              s,
              (function (e, t) {
                return (
                  wt(m, function (r) {
                    var s = '_.' + r[0];
                    t & r[1] && !Nt(e, s) && e.push(s);
                  }),
                  e.sort()
                );
              })(
                (function (e) {
                  var t = e.match(oe);
                  return t ? t[1].split(ce) : [];
                })(s),
                r
              )
            )
          );
        }
        function Rn(e) {
          var t = 0,
            s = 0;
          return function () {
            var i = Er(),
              n = 16 - (i - s);
            if (((s = i), n > 0)) {
              if (++t >= 800) return arguments[0];
            } else t = 0;
            return e.apply(r, arguments);
          };
        }
        function Dn(e, t) {
          var s = -1,
            i = e.length,
            n = i - 1;
          for (t = t === r ? i : t; ++s < t; ) {
            var a = qs(s, n),
              o = e[a];
            (e[a] = e[s]), (e[s] = o);
          }
          return (e.length = t), e;
        }
        var Fn = (function (e) {
          var t = Ra(e, function (e) {
              return 500 === r.size && r.clear(), e;
            }),
            r = t.cache;
          return t;
        })(function (e) {
          var t = [];
          return (
            46 === e.charCodeAt(0) && t.push(''),
            e.replace(te, function (e, r, s, i) {
              t.push(s ? i.replace(le, '$1') : r || e);
            }),
            t
          );
        });
        function Mn(e) {
          if ('string' == typeof e || co(e)) return e;
          var t = e + '';
          return '0' == t && 1 / e == -1 / 0 ? '-0' : t;
        }
        function $n(e) {
          if (null != e) {
            try {
              return De.call(e);
            } catch (e) {}
            try {
              return e + '';
            } catch (e) {}
          }
          return '';
        }
        function Bn(e) {
          if (e instanceof Wr) return e.clone();
          var t = new Kr(e.__wrapped__, e.__chain__);
          return (
            (t.__actions__ = Ii(e.__actions__)),
            (t.__index__ = e.__index__),
            (t.__values__ = e.__values__),
            t
          );
        }
        var Hn = Js(function (e, t) {
            return Ga(e) ? ls(e, gs(t, 1, Ga, !0)) : [];
          }),
          Un = Js(function (e, t) {
            var s = Jn(t);
            return (
              Ga(s) && (s = r), Ga(e) ? ls(e, gs(t, 1, Ga, !0), un(s, 2)) : []
            );
          }),
          jn = Js(function (e, t) {
            var s = Jn(t);
            return Ga(s) && (s = r), Ga(e) ? ls(e, gs(t, 1, Ga, !0), r, s) : [];
          });
        function Kn(e, t, r) {
          var s = null == e ? 0 : e.length;
          if (!s) return -1;
          var i = null == r ? 0 : mo(r);
          return i < 0 && (i = xr(s + i, 0)), Ht(e, un(t, 3), i);
        }
        function Wn(e, t, s) {
          var i = null == e ? 0 : e.length;
          if (!i) return -1;
          var n = i - 1;
          return (
            s !== r && ((n = mo(s)), (n = s < 0 ? xr(i + n, 0) : Ar(n, i - 1))),
            Ht(e, un(t, 3), n, !0)
          );
        }
        function zn(e) {
          return (null == e ? 0 : e.length) ? gs(e, 1) : [];
        }
        function Vn(e) {
          return e && e.length ? e[0] : r;
        }
        var Gn = Js(function (e) {
            var t = Ot(e, gi);
            return t.length && t[0] === e[0] ? Is(t) : [];
          }),
          qn = Js(function (e) {
            var t = Jn(e),
              s = Ot(e, gi);
            return (
              t === Jn(s) ? (t = r) : s.pop(),
              s.length && s[0] === e[0] ? Is(s, un(t, 2)) : []
            );
          }),
          Xn = Js(function (e) {
            var t = Jn(e),
              s = Ot(e, gi);
            return (
              (t = 'function' == typeof t ? t : r) && s.pop(),
              s.length && s[0] === e[0] ? Is(s, r, t) : []
            );
          });
        function Jn(e) {
          var t = null == e ? 0 : e.length;
          return t ? e[t - 1] : r;
        }
        var Yn = Js(Qn);
        function Qn(e, t) {
          return e && e.length && t && t.length ? Vs(e, t) : e;
        }
        var Zn = rn(function (e, t) {
          var r = null == e ? 0 : e.length,
            s = as(e, t);
          return (
            Gs(
              e,
              Ot(t, function (e) {
                return An(e, r) ? +e : e;
              }).sort(Ci)
            ),
            s
          );
        });
        function ea(e) {
          return null == e ? e : vr.call(e);
        }
        var ta = Js(function (e) {
            return pi(gs(e, 1, Ga, !0));
          }),
          ra = Js(function (e) {
            var t = Jn(e);
            return Ga(t) && (t = r), pi(gs(e, 1, Ga, !0), un(t, 2));
          }),
          sa = Js(function (e) {
            var t = Jn(e);
            return (
              (t = 'function' == typeof t ? t : r), pi(gs(e, 1, Ga, !0), r, t)
            );
          });
        function ia(e) {
          if (!e || !e.length) return [];
          var t = 0;
          return (
            (e = kt(e, function (e) {
              if (Ga(e)) return (t = xr(e.length, t)), !0;
            })),
            Xt(t, function (t) {
              return Ot(e, zt(t));
            })
          );
        }
        function na(e, t) {
          if (!e || !e.length) return [];
          var s = ia(e);
          return null == t
            ? s
            : Ot(s, function (e) {
                return Tt(t, r, e);
              });
        }
        var aa = Js(function (e, t) {
            return Ga(e) ? ls(e, t) : [];
          }),
          oa = Js(function (e) {
            return mi(kt(e, Ga));
          }),
          ca = Js(function (e) {
            var t = Jn(e);
            return Ga(t) && (t = r), mi(kt(e, Ga), un(t, 2));
          }),
          ua = Js(function (e) {
            var t = Jn(e);
            return (t = 'function' == typeof t ? t : r), mi(kt(e, Ga), r, t);
          }),
          pa = Js(ia);
        var la = Js(function (e) {
          var t = e.length,
            s = t > 1 ? e[t - 1] : r;
          return (s = 'function' == typeof s ? (e.pop(), s) : r), na(e, s);
        });
        function ha(e) {
          var t = Hr(e);
          return (t.__chain__ = !0), t;
        }
        function da(e, t) {
          return t(e);
        }
        var fa = rn(function (e) {
          var t = e.length,
            s = t ? e[0] : 0,
            i = this.__wrapped__,
            n = function (t) {
              return as(t, e);
            };
          return !(t > 1 || this.__actions__.length) && i instanceof Wr && An(s)
            ? ((i = i.slice(s, +s + (t ? 1 : 0))).__actions__.push({
                func: da,
                args: [n],
                thisArg: r
              }),
              new Kr(i, this.__chain__).thru(function (e) {
                return t && !e.length && e.push(r), e;
              }))
            : this.thru(n);
        });
        var ma = Ni(function (e, t, r) {
          Fe.call(e, r) ? ++e[r] : ns(e, r, 1);
        });
        var ya = $i(Kn),
          ga = $i(Wn);
        function xa(e, t) {
          return (Wa(e) ? wt : hs)(e, un(t, 3));
        }
        function Aa(e, t) {
          return (Wa(e) ? _t : ds)(e, un(t, 3));
        }
        var Ea = Ni(function (e, t, r) {
          Fe.call(e, r) ? e[r].push(t) : ns(e, r, [t]);
        });
        var Pa = Js(function (e, t, r) {
            var s = -1,
              i = 'function' == typeof t,
              n = Va(e) ? be(e.length) : [];
            return (
              hs(e, function (e) {
                n[++s] = i ? Tt(t, e, r) : ks(e, t, r);
              }),
              n
            );
          }),
          ba = Ni(function (e, t, r) {
            ns(e, r, t);
          });
        function va(e, t) {
          return (Wa(e) ? Ot : Bs)(e, un(t, 3));
        }
        var Sa = Ni(
          function (e, t, r) {
            e[r ? 0 : 1].push(t);
          },
          function () {
            return [[], []];
          }
        );
        var Ta = Js(function (e, t) {
            if (null == e) return [];
            var r = t.length;
            return (
              r > 1 && En(e, t[0], t[1])
                ? (t = [])
                : r > 2 && En(t[0], t[1], t[2]) && (t = [t[0]]),
              Ws(e, gs(t, 1), [])
            );
          }),
          Ca =
            ht ||
            function () {
              return dt.Date.now();
            };
        function wa(e, t, s) {
          return (
            (t = s ? r : t),
            (t = e && null == t ? e.length : t),
            Yi(e, u, r, r, r, r, t)
          );
        }
        function _a(e, t) {
          var i;
          if ('function' != typeof t) throw new ke(s);
          return (
            (e = mo(e)),
            function () {
              return (
                --e > 0 && (i = t.apply(this, arguments)), e <= 1 && (t = r), i
              );
            }
          );
        }
        var Ia = Js(function (e, t, r) {
            var s = 1;
            if (r.length) {
              var i = cr(r, cn(Ia));
              s |= o;
            }
            return Yi(e, s, t, r, i);
          }),
          ka = Js(function (e, t, r) {
            var s = 3;
            if (r.length) {
              var i = cr(r, cn(ka));
              s |= o;
            }
            return Yi(t, s, e, r, i);
          });
        function Na(e, t, i) {
          var n,
            a,
            o,
            c,
            u,
            p,
            l = 0,
            h = !1,
            d = !1,
            f = !0;
          if ('function' != typeof e) throw new ke(s);
          function m(t) {
            var s = n,
              i = a;
            return (n = a = r), (l = t), (c = e.apply(i, s));
          }
          function y(e) {
            var s = e - p;
            return p === r || s >= t || s < 0 || (d && e - l >= o);
          }
          function g() {
            var e = Ca();
            if (y(e)) return x(e);
            u = Nn(
              g,
              (function (e) {
                var r = t - (e - p);
                return d ? Ar(r, o - (e - l)) : r;
              })(e)
            );
          }
          function x(e) {
            return (u = r), f && n ? m(e) : ((n = a = r), c);
          }
          function A() {
            var e = Ca(),
              s = y(e);
            if (((n = arguments), (a = this), (p = e), s)) {
              if (u === r)
                return (function (e) {
                  return (l = e), (u = Nn(g, t)), h ? m(e) : c;
                })(p);
              if (d) return bi(u), (u = Nn(g, t)), m(p);
            }
            return u === r && (u = Nn(g, t)), c;
          }
          return (
            (t = go(t) || 0),
            eo(i) &&
              ((h = !!i.leading),
              (o = (d = 'maxWait' in i) ? xr(go(i.maxWait) || 0, t) : o),
              (f = 'trailing' in i ? !!i.trailing : f)),
            (A.cancel = function () {
              u !== r && bi(u), (l = 0), (n = p = a = u = r);
            }),
            (A.flush = function () {
              return u === r ? c : x(Ca());
            }),
            A
          );
        }
        var La = Js(function (e, t) {
            return ps(e, 1, t);
          }),
          Oa = Js(function (e, t, r) {
            return ps(e, go(t) || 0, r);
          });
        function Ra(e, t) {
          if ('function' != typeof e || (null != t && 'function' != typeof t))
            throw new ke(s);
          var r = function () {
            var s = arguments,
              i = t ? t.apply(this, s) : s[0],
              n = r.cache;
            if (n.has(i)) return n.get(i);
            var a = e.apply(this, s);
            return (r.cache = n.set(i, a) || n), a;
          };
          return (r.cache = new (Ra.Cache || Gr)()), r;
        }
        function Da(e) {
          if ('function' != typeof e) throw new ke(s);
          return function () {
            var t = arguments;
            switch (t.length) {
              case 0:
                return !e.call(this);
              case 1:
                return !e.call(this, t[0]);
              case 2:
                return !e.call(this, t[0], t[1]);
              case 3:
                return !e.call(this, t[0], t[1], t[2]);
            }
            return !e.apply(this, t);
          };
        }
        Ra.Cache = Gr;
        var Fa = Ei(function (e, t) {
            var r = (t =
              1 == t.length && Wa(t[0])
                ? Ot(t[0], Yt(un()))
                : Ot(gs(t, 1), Yt(un()))).length;
            return Js(function (s) {
              for (var i = -1, n = Ar(s.length, r); ++i < n; )
                s[i] = t[i].call(this, s[i]);
              return Tt(e, this, s);
            });
          }),
          Ma = Js(function (e, t) {
            var s = cr(t, cn(Ma));
            return Yi(e, o, r, t, s);
          }),
          $a = Js(function (e, t) {
            var s = cr(t, cn($a));
            return Yi(e, c, r, t, s);
          }),
          Ba = rn(function (e, t) {
            return Yi(e, p, r, r, r, t);
          });
        function Ha(e, t) {
          return e === t || (e != e && t != t);
        }
        var Ua = Vi(Cs),
          ja = Vi(function (e, t) {
            return e >= t;
          }),
          Ka = Ns(
            (function () {
              return arguments;
            })()
          )
            ? Ns
            : function (e) {
                return to(e) && Fe.call(e, 'callee') && !Xe.call(e, 'callee');
              },
          Wa = be.isArray,
          za = At
            ? Yt(At)
            : function (e) {
                return to(e) && Ts(e) == L;
              };
        function Va(e) {
          return null != e && Za(e.length) && !Ya(e);
        }
        function Ga(e) {
          return to(e) && Va(e);
        }
        var qa = $t || gc,
          Xa = Et
            ? Yt(Et)
            : function (e) {
                return to(e) && Ts(e) == A;
              };
        function Ja(e) {
          if (!to(e)) return !1;
          var t = Ts(e);
          return (
            t == E ||
            '[object DOMException]' == t ||
            ('string' == typeof e.message &&
              'string' == typeof e.name &&
              !io(e))
          );
        }
        function Ya(e) {
          if (!eo(e)) return !1;
          var t = Ts(e);
          return (
            t == P ||
            t == b ||
            '[object AsyncFunction]' == t ||
            '[object Proxy]' == t
          );
        }
        function Qa(e) {
          return 'number' == typeof e && e == mo(e);
        }
        function Za(e) {
          return 'number' == typeof e && e > -1 && e % 1 == 0 && e <= h;
        }
        function eo(e) {
          var t = typeof e;
          return null != e && ('object' == t || 'function' == t);
        }
        function to(e) {
          return null != e && 'object' == typeof e;
        }
        var ro = Pt
          ? Yt(Pt)
          : function (e) {
              return to(e) && mn(e) == v;
            };
        function so(e) {
          return 'number' == typeof e || (to(e) && Ts(e) == S);
        }
        function io(e) {
          if (!to(e) || Ts(e) != T) return !1;
          var t = Ge(e);
          if (null === t) return !0;
          var r = Fe.call(t, 'constructor') && t.constructor;
          return 'function' == typeof r && r instanceof r && De.call(r) == He;
        }
        var no = bt
          ? Yt(bt)
          : function (e) {
              return to(e) && Ts(e) == w;
            };
        var ao = vt
          ? Yt(vt)
          : function (e) {
              return to(e) && mn(e) == _;
            };
        function oo(e) {
          return 'string' == typeof e || (!Wa(e) && to(e) && Ts(e) == I);
        }
        function co(e) {
          return 'symbol' == typeof e || (to(e) && Ts(e) == k);
        }
        var uo = St
          ? Yt(St)
          : function (e) {
              return to(e) && Za(e.length) && !!at[Ts(e)];
            };
        var po = Vi($s),
          lo = Vi(function (e, t) {
            return e <= t;
          });
        function ho(e) {
          if (!e) return [];
          if (Va(e)) return oo(e) ? hr(e) : Ii(e);
          if (et && e[et])
            return (function (e) {
              for (var t, r = []; !(t = e.next()).done; ) r.push(t.value);
              return r;
            })(e[et]());
          var t = mn(e);
          return (t == v ? ar : t == _ ? ur : Uo)(e);
        }
        function fo(e) {
          return e
            ? (e = go(e)) === l || e === -1 / 0
              ? 17976931348623157e292 * (e < 0 ? -1 : 1)
              : e == e
              ? e
              : 0
            : 0 === e
            ? e
            : 0;
        }
        function mo(e) {
          var t = fo(e),
            r = t % 1;
          return t == t ? (r ? t - r : t) : 0;
        }
        function yo(e) {
          return e ? os(mo(e), 0, f) : 0;
        }
        function go(e) {
          if ('number' == typeof e) return e;
          if (co(e)) return d;
          if (eo(e)) {
            var t = 'function' == typeof e.valueOf ? e.valueOf() : e;
            e = eo(t) ? t + '' : t;
          }
          if ('string' != typeof e) return 0 === e ? e : +e;
          e = Jt(e);
          var r = me.test(e);
          return r || ge.test(e)
            ? pt(e.slice(2), r ? 2 : 8)
            : fe.test(e)
            ? d
            : +e;
        }
        function xo(e) {
          return ki(e, Oo(e));
        }
        function Ao(e) {
          return null == e ? '' : ui(e);
        }
        var Eo = Li(function (e, t) {
            if (Sn(t) || Va(t)) ki(t, Lo(t), e);
            else for (var r in t) Fe.call(t, r) && ts(e, r, t[r]);
          }),
          Po = Li(function (e, t) {
            ki(t, Oo(t), e);
          }),
          bo = Li(function (e, t, r, s) {
            ki(t, Oo(t), e, s);
          }),
          vo = Li(function (e, t, r, s) {
            ki(t, Lo(t), e, s);
          }),
          So = rn(as);
        var To = Js(function (e, t) {
            e = we(e);
            var s = -1,
              i = t.length,
              n = i > 2 ? t[2] : r;
            for (n && En(t[0], t[1], n) && (i = 1); ++s < i; )
              for (var a = t[s], o = Oo(a), c = -1, u = o.length; ++c < u; ) {
                var p = o[c],
                  l = e[p];
                (l === r || (Ha(l, Oe[p]) && !Fe.call(e, p))) && (e[p] = a[p]);
              }
            return e;
          }),
          Co = Js(function (e) {
            return e.push(r, Zi), Tt(Do, r, e);
          });
        function wo(e, t, s) {
          var i = null == e ? r : vs(e, t);
          return i === r ? s : i;
        }
        function _o(e, t) {
          return null != e && yn(e, t, _s);
        }
        var Io = Ui(function (e, t, r) {
            null != t && 'function' != typeof t.toString && (t = Be.call(t)),
              (e[t] = r);
          }, tc(ic)),
          ko = Ui(function (e, t, r) {
            null != t && 'function' != typeof t.toString && (t = Be.call(t)),
              Fe.call(e, t) ? e[t].push(r) : (e[t] = [r]);
          }, un),
          No = Js(ks);
        function Lo(e) {
          return Va(e) ? Jr(e) : Fs(e);
        }
        function Oo(e) {
          return Va(e) ? Jr(e, !0) : Ms(e);
        }
        var Ro = Li(function (e, t, r) {
            js(e, t, r);
          }),
          Do = Li(function (e, t, r, s) {
            js(e, t, r, s);
          }),
          Fo = rn(function (e, t) {
            var r = {};
            if (null == e) return r;
            var s = !1;
            (t = Ot(t, function (t) {
              return (t = Ai(t, e)), s || (s = t.length > 1), t;
            })),
              ki(e, nn(e), r),
              s && (r = cs(r, 7, en));
            for (var i = t.length; i--; ) li(r, t[i]);
            return r;
          });
        var Mo = rn(function (e, t) {
          return null == e
            ? {}
            : (function (e, t) {
                return zs(e, t, function (t, r) {
                  return _o(e, r);
                });
              })(e, t);
        });
        function $o(e, t) {
          if (null == e) return {};
          var r = Ot(nn(e), function (e) {
            return [e];
          });
          return (
            (t = un(t)),
            zs(e, r, function (e, r) {
              return t(e, r[0]);
            })
          );
        }
        var Bo = Ji(Lo),
          Ho = Ji(Oo);
        function Uo(e) {
          return null == e ? [] : Qt(e, Lo(e));
        }
        var jo = Fi(function (e, t, r) {
          return (t = t.toLowerCase()), e + (r ? Ko(t) : t);
        });
        function Ko(e) {
          return Yo(Ao(e).toLowerCase());
        }
        function Wo(e) {
          return (e = Ao(e)) && e.replace(Ae, rr).replace(Ze, '');
        }
        var zo = Fi(function (e, t, r) {
            return e + (r ? '-' : '') + t.toLowerCase();
          }),
          Vo = Fi(function (e, t, r) {
            return e + (r ? ' ' : '') + t.toLowerCase();
          }),
          Go = Di('toLowerCase');
        var qo = Fi(function (e, t, r) {
          return e + (r ? '_' : '') + t.toLowerCase();
        });
        var Xo = Fi(function (e, t, r) {
          return e + (r ? ' ' : '') + Yo(t);
        });
        var Jo = Fi(function (e, t, r) {
            return e + (r ? ' ' : '') + t.toUpperCase();
          }),
          Yo = Di('toUpperCase');
        function Qo(e, t, s) {
          return (
            (e = Ao(e)),
            (t = s ? r : t) === r
              ? (function (e) {
                  return st.test(e);
                })(e)
                ? (function (e) {
                    return e.match(tt) || [];
                  })(e)
                : (function (e) {
                    return e.match(ue) || [];
                  })(e)
              : e.match(t) || []
          );
        }
        var Zo = Js(function (e, t) {
            try {
              return Tt(e, r, t);
            } catch (e) {
              return Ja(e) ? e : new Se(e);
            }
          }),
          ec = rn(function (e, t) {
            return (
              wt(t, function (t) {
                (t = Mn(t)), ns(e, t, Ia(e[t], e));
              }),
              e
            );
          });
        function tc(e) {
          return function () {
            return e;
          };
        }
        var rc = Bi(),
          sc = Bi(!0);
        function ic(e) {
          return e;
        }
        function nc(e) {
          return Ds('function' == typeof e ? e : cs(e, 1));
        }
        var ac = Js(function (e, t) {
            return function (r) {
              return ks(r, e, t);
            };
          }),
          oc = Js(function (e, t) {
            return function (r) {
              return ks(e, r, t);
            };
          });
        function cc(e, t, r) {
          var s = Lo(t),
            i = bs(t, s);
          null != r ||
            (eo(t) && (i.length || !s.length)) ||
            ((r = t), (t = e), (e = this), (i = bs(t, Lo(t))));
          var n = !(eo(r) && 'chain' in r && !r.chain),
            a = Ya(e);
          return (
            wt(i, function (r) {
              var s = t[r];
              (e[r] = s),
                a &&
                  (e.prototype[r] = function () {
                    var t = this.__chain__;
                    if (n || t) {
                      var r = e(this.__wrapped__);
                      return (
                        (r.__actions__ = Ii(this.__actions__)).push({
                          func: s,
                          args: arguments,
                          thisArg: e
                        }),
                        (r.__chain__ = t),
                        r
                      );
                    }
                    return s.apply(e, Rt([this.value()], arguments));
                  });
            }),
            e
          );
        }
        function uc() {}
        var pc = Ki(Ot),
          lc = Ki(It),
          hc = Ki(Mt);
        function dc(e) {
          return Pn(e)
            ? zt(Mn(e))
            : (function (e) {
                return function (t) {
                  return vs(t, e);
                };
              })(e);
        }
        var fc = zi(),
          mc = zi(!0);
        function yc() {
          return [];
        }
        function gc() {
          return !1;
        }
        var xc = ji(function (e, t) {
            return e + t;
          }, 0),
          Ac = qi('ceil'),
          Ec = ji(function (e, t) {
            return e / t;
          }, 1),
          Pc = qi('floor');
        var bc,
          vc = ji(function (e, t) {
            return e * t;
          }, 1),
          Sc = qi('round'),
          Tc = ji(function (e, t) {
            return e - t;
          }, 0);
        return (
          (Hr.after = function (e, t) {
            if ('function' != typeof t) throw new ke(s);
            return (
              (e = mo(e)),
              function () {
                if (--e < 1) return t.apply(this, arguments);
              }
            );
          }),
          (Hr.ary = wa),
          (Hr.assign = Eo),
          (Hr.assignIn = Po),
          (Hr.assignInWith = bo),
          (Hr.assignWith = vo),
          (Hr.at = So),
          (Hr.before = _a),
          (Hr.bind = Ia),
          (Hr.bindAll = ec),
          (Hr.bindKey = ka),
          (Hr.castArray = function () {
            if (!arguments.length) return [];
            var e = arguments[0];
            return Wa(e) ? e : [e];
          }),
          (Hr.chain = ha),
          (Hr.chunk = function (e, t, s) {
            t = (s ? En(e, t, s) : t === r) ? 1 : xr(mo(t), 0);
            var i = null == e ? 0 : e.length;
            if (!i || t < 1) return [];
            for (var n = 0, a = 0, o = be(mt(i / t)); n < i; )
              o[a++] = si(e, n, (n += t));
            return o;
          }),
          (Hr.compact = function (e) {
            for (
              var t = -1, r = null == e ? 0 : e.length, s = 0, i = [];
              ++t < r;

            ) {
              var n = e[t];
              n && (i[s++] = n);
            }
            return i;
          }),
          (Hr.concat = function () {
            var e = arguments.length;
            if (!e) return [];
            for (var t = be(e - 1), r = arguments[0], s = e; s--; )
              t[s - 1] = arguments[s];
            return Rt(Wa(r) ? Ii(r) : [r], gs(t, 1));
          }),
          (Hr.cond = function (e) {
            var t = null == e ? 0 : e.length,
              r = un();
            return (
              (e = t
                ? Ot(e, function (e) {
                    if ('function' != typeof e[1]) throw new ke(s);
                    return [r(e[0]), e[1]];
                  })
                : []),
              Js(function (r) {
                for (var s = -1; ++s < t; ) {
                  var i = e[s];
                  if (Tt(i[0], this, r)) return Tt(i[1], this, r);
                }
              })
            );
          }),
          (Hr.conforms = function (e) {
            return (function (e) {
              var t = Lo(e);
              return function (r) {
                return us(r, e, t);
              };
            })(cs(e, 1));
          }),
          (Hr.constant = tc),
          (Hr.countBy = ma),
          (Hr.create = function (e, t) {
            var r = Ur(e);
            return null == t ? r : is(r, t);
          }),
          (Hr.curry = function e(t, s, i) {
            var n = Yi(t, 8, r, r, r, r, r, (s = i ? r : s));
            return (n.placeholder = e.placeholder), n;
          }),
          (Hr.curryRight = function e(t, s, i) {
            var n = Yi(t, a, r, r, r, r, r, (s = i ? r : s));
            return (n.placeholder = e.placeholder), n;
          }),
          (Hr.debounce = Na),
          (Hr.defaults = To),
          (Hr.defaultsDeep = Co),
          (Hr.defer = La),
          (Hr.delay = Oa),
          (Hr.difference = Hn),
          (Hr.differenceBy = Un),
          (Hr.differenceWith = jn),
          (Hr.drop = function (e, t, s) {
            var i = null == e ? 0 : e.length;
            return i
              ? si(e, (t = s || t === r ? 1 : mo(t)) < 0 ? 0 : t, i)
              : [];
          }),
          (Hr.dropRight = function (e, t, s) {
            var i = null == e ? 0 : e.length;
            return i
              ? si(e, 0, (t = i - (t = s || t === r ? 1 : mo(t))) < 0 ? 0 : t)
              : [];
          }),
          (Hr.dropRightWhile = function (e, t) {
            return e && e.length ? di(e, un(t, 3), !0, !0) : [];
          }),
          (Hr.dropWhile = function (e, t) {
            return e && e.length ? di(e, un(t, 3), !0) : [];
          }),
          (Hr.fill = function (e, t, s, i) {
            var n = null == e ? 0 : e.length;
            return n
              ? (s && 'number' != typeof s && En(e, t, s) && ((s = 0), (i = n)),
                (function (e, t, s, i) {
                  var n = e.length;
                  for (
                    (s = mo(s)) < 0 && (s = -s > n ? 0 : n + s),
                      (i = i === r || i > n ? n : mo(i)) < 0 && (i += n),
                      i = s > i ? 0 : yo(i);
                    s < i;

                  )
                    e[s++] = t;
                  return e;
                })(e, t, s, i))
              : [];
          }),
          (Hr.filter = function (e, t) {
            return (Wa(e) ? kt : ys)(e, un(t, 3));
          }),
          (Hr.flatMap = function (e, t) {
            return gs(va(e, t), 1);
          }),
          (Hr.flatMapDeep = function (e, t) {
            return gs(va(e, t), l);
          }),
          (Hr.flatMapDepth = function (e, t, s) {
            return (s = s === r ? 1 : mo(s)), gs(va(e, t), s);
          }),
          (Hr.flatten = zn),
          (Hr.flattenDeep = function (e) {
            return (null == e ? 0 : e.length) ? gs(e, l) : [];
          }),
          (Hr.flattenDepth = function (e, t) {
            return (null == e ? 0 : e.length)
              ? gs(e, (t = t === r ? 1 : mo(t)))
              : [];
          }),
          (Hr.flip = function (e) {
            return Yi(e, 512);
          }),
          (Hr.flow = rc),
          (Hr.flowRight = sc),
          (Hr.fromPairs = function (e) {
            for (var t = -1, r = null == e ? 0 : e.length, s = {}; ++t < r; ) {
              var i = e[t];
              s[i[0]] = i[1];
            }
            return s;
          }),
          (Hr.functions = function (e) {
            return null == e ? [] : bs(e, Lo(e));
          }),
          (Hr.functionsIn = function (e) {
            return null == e ? [] : bs(e, Oo(e));
          }),
          (Hr.groupBy = Ea),
          (Hr.initial = function (e) {
            return (null == e ? 0 : e.length) ? si(e, 0, -1) : [];
          }),
          (Hr.intersection = Gn),
          (Hr.intersectionBy = qn),
          (Hr.intersectionWith = Xn),
          (Hr.invert = Io),
          (Hr.invertBy = ko),
          (Hr.invokeMap = Pa),
          (Hr.iteratee = nc),
          (Hr.keyBy = ba),
          (Hr.keys = Lo),
          (Hr.keysIn = Oo),
          (Hr.map = va),
          (Hr.mapKeys = function (e, t) {
            var r = {};
            return (
              (t = un(t, 3)),
              Es(e, function (e, s, i) {
                ns(r, t(e, s, i), e);
              }),
              r
            );
          }),
          (Hr.mapValues = function (e, t) {
            var r = {};
            return (
              (t = un(t, 3)),
              Es(e, function (e, s, i) {
                ns(r, s, t(e, s, i));
              }),
              r
            );
          }),
          (Hr.matches = function (e) {
            return Hs(cs(e, 1));
          }),
          (Hr.matchesProperty = function (e, t) {
            return Us(e, cs(t, 1));
          }),
          (Hr.memoize = Ra),
          (Hr.merge = Ro),
          (Hr.mergeWith = Do),
          (Hr.method = ac),
          (Hr.methodOf = oc),
          (Hr.mixin = cc),
          (Hr.negate = Da),
          (Hr.nthArg = function (e) {
            return (
              (e = mo(e)),
              Js(function (t) {
                return Ks(t, e);
              })
            );
          }),
          (Hr.omit = Fo),
          (Hr.omitBy = function (e, t) {
            return $o(e, Da(un(t)));
          }),
          (Hr.once = function (e) {
            return _a(2, e);
          }),
          (Hr.orderBy = function (e, t, s, i) {
            return null == e
              ? []
              : (Wa(t) || (t = null == t ? [] : [t]),
                Wa((s = i ? r : s)) || (s = null == s ? [] : [s]),
                Ws(e, t, s));
          }),
          (Hr.over = pc),
          (Hr.overArgs = Fa),
          (Hr.overEvery = lc),
          (Hr.overSome = hc),
          (Hr.partial = Ma),
          (Hr.partialRight = $a),
          (Hr.partition = Sa),
          (Hr.pick = Mo),
          (Hr.pickBy = $o),
          (Hr.property = dc),
          (Hr.propertyOf = function (e) {
            return function (t) {
              return null == e ? r : vs(e, t);
            };
          }),
          (Hr.pull = Yn),
          (Hr.pullAll = Qn),
          (Hr.pullAllBy = function (e, t, r) {
            return e && e.length && t && t.length ? Vs(e, t, un(r, 2)) : e;
          }),
          (Hr.pullAllWith = function (e, t, s) {
            return e && e.length && t && t.length ? Vs(e, t, r, s) : e;
          }),
          (Hr.pullAt = Zn),
          (Hr.range = fc),
          (Hr.rangeRight = mc),
          (Hr.rearg = Ba),
          (Hr.reject = function (e, t) {
            return (Wa(e) ? kt : ys)(e, Da(un(t, 3)));
          }),
          (Hr.remove = function (e, t) {
            var r = [];
            if (!e || !e.length) return r;
            var s = -1,
              i = [],
              n = e.length;
            for (t = un(t, 3); ++s < n; ) {
              var a = e[s];
              t(a, s, e) && (r.push(a), i.push(s));
            }
            return Gs(e, i), r;
          }),
          (Hr.rest = function (e, t) {
            if ('function' != typeof e) throw new ke(s);
            return Js(e, (t = t === r ? t : mo(t)));
          }),
          (Hr.reverse = ea),
          (Hr.sampleSize = function (e, t, s) {
            return (
              (t = (s ? En(e, t, s) : t === r) ? 1 : mo(t)),
              (Wa(e) ? Qr : Qs)(e, t)
            );
          }),
          (Hr.set = function (e, t, r) {
            return null == e ? e : Zs(e, t, r);
          }),
          (Hr.setWith = function (e, t, s, i) {
            return (
              (i = 'function' == typeof i ? i : r),
              null == e ? e : Zs(e, t, s, i)
            );
          }),
          (Hr.shuffle = function (e) {
            return (Wa(e) ? Zr : ri)(e);
          }),
          (Hr.slice = function (e, t, s) {
            var i = null == e ? 0 : e.length;
            return i
              ? (s && 'number' != typeof s && En(e, t, s)
                  ? ((t = 0), (s = i))
                  : ((t = null == t ? 0 : mo(t)), (s = s === r ? i : mo(s))),
                si(e, t, s))
              : [];
          }),
          (Hr.sortBy = Ta),
          (Hr.sortedUniq = function (e) {
            return e && e.length ? oi(e) : [];
          }),
          (Hr.sortedUniqBy = function (e, t) {
            return e && e.length ? oi(e, un(t, 2)) : [];
          }),
          (Hr.split = function (e, t, s) {
            return (
              s && 'number' != typeof s && En(e, t, s) && (t = s = r),
              (s = s === r ? f : s >>> 0)
                ? (e = Ao(e)) &&
                  ('string' == typeof t || (null != t && !no(t))) &&
                  !(t = ui(t)) &&
                  nr(e)
                  ? Pi(hr(e), 0, s)
                  : e.split(t, s)
                : []
            );
          }),
          (Hr.spread = function (e, t) {
            if ('function' != typeof e) throw new ke(s);
            return (
              (t = null == t ? 0 : xr(mo(t), 0)),
              Js(function (r) {
                var s = r[t],
                  i = Pi(r, 0, t);
                return s && Rt(i, s), Tt(e, this, i);
              })
            );
          }),
          (Hr.tail = function (e) {
            var t = null == e ? 0 : e.length;
            return t ? si(e, 1, t) : [];
          }),
          (Hr.take = function (e, t, s) {
            return e && e.length
              ? si(e, 0, (t = s || t === r ? 1 : mo(t)) < 0 ? 0 : t)
              : [];
          }),
          (Hr.takeRight = function (e, t, s) {
            var i = null == e ? 0 : e.length;
            return i
              ? si(e, (t = i - (t = s || t === r ? 1 : mo(t))) < 0 ? 0 : t, i)
              : [];
          }),
          (Hr.takeRightWhile = function (e, t) {
            return e && e.length ? di(e, un(t, 3), !1, !0) : [];
          }),
          (Hr.takeWhile = function (e, t) {
            return e && e.length ? di(e, un(t, 3)) : [];
          }),
          (Hr.tap = function (e, t) {
            return t(e), e;
          }),
          (Hr.throttle = function (e, t, r) {
            var i = !0,
              n = !0;
            if ('function' != typeof e) throw new ke(s);
            return (
              eo(r) &&
                ((i = 'leading' in r ? !!r.leading : i),
                (n = 'trailing' in r ? !!r.trailing : n)),
              Na(e, t, { leading: i, maxWait: t, trailing: n })
            );
          }),
          (Hr.thru = da),
          (Hr.toArray = ho),
          (Hr.toPairs = Bo),
          (Hr.toPairsIn = Ho),
          (Hr.toPath = function (e) {
            return Wa(e) ? Ot(e, Mn) : co(e) ? [e] : Ii(Fn(Ao(e)));
          }),
          (Hr.toPlainObject = xo),
          (Hr.transform = function (e, t, r) {
            var s = Wa(e),
              i = s || qa(e) || uo(e);
            if (((t = un(t, 4)), null == r)) {
              var n = e && e.constructor;
              r = i ? (s ? new n() : []) : eo(e) && Ya(n) ? Ur(Ge(e)) : {};
            }
            return (
              (i ? wt : Es)(e, function (e, s, i) {
                return t(r, e, s, i);
              }),
              r
            );
          }),
          (Hr.unary = function (e) {
            return wa(e, 1);
          }),
          (Hr.union = ta),
          (Hr.unionBy = ra),
          (Hr.unionWith = sa),
          (Hr.uniq = function (e) {
            return e && e.length ? pi(e) : [];
          }),
          (Hr.uniqBy = function (e, t) {
            return e && e.length ? pi(e, un(t, 2)) : [];
          }),
          (Hr.uniqWith = function (e, t) {
            return (
              (t = 'function' == typeof t ? t : r),
              e && e.length ? pi(e, r, t) : []
            );
          }),
          (Hr.unset = function (e, t) {
            return null == e || li(e, t);
          }),
          (Hr.unzip = ia),
          (Hr.unzipWith = na),
          (Hr.update = function (e, t, r) {
            return null == e ? e : hi(e, t, xi(r));
          }),
          (Hr.updateWith = function (e, t, s, i) {
            return (
              (i = 'function' == typeof i ? i : r),
              null == e ? e : hi(e, t, xi(s), i)
            );
          }),
          (Hr.values = Uo),
          (Hr.valuesIn = function (e) {
            return null == e ? [] : Qt(e, Oo(e));
          }),
          (Hr.without = aa),
          (Hr.words = Qo),
          (Hr.wrap = function (e, t) {
            return Ma(xi(t), e);
          }),
          (Hr.xor = oa),
          (Hr.xorBy = ca),
          (Hr.xorWith = ua),
          (Hr.zip = pa),
          (Hr.zipObject = function (e, t) {
            return yi(e || [], t || [], ts);
          }),
          (Hr.zipObjectDeep = function (e, t) {
            return yi(e || [], t || [], Zs);
          }),
          (Hr.zipWith = la),
          (Hr.entries = Bo),
          (Hr.entriesIn = Ho),
          (Hr.extend = Po),
          (Hr.extendWith = bo),
          cc(Hr, Hr),
          (Hr.add = xc),
          (Hr.attempt = Zo),
          (Hr.camelCase = jo),
          (Hr.capitalize = Ko),
          (Hr.ceil = Ac),
          (Hr.clamp = function (e, t, s) {
            return (
              s === r && ((s = t), (t = r)),
              s !== r && (s = (s = go(s)) == s ? s : 0),
              t !== r && (t = (t = go(t)) == t ? t : 0),
              os(go(e), t, s)
            );
          }),
          (Hr.clone = function (e) {
            return cs(e, 4);
          }),
          (Hr.cloneDeep = function (e) {
            return cs(e, 5);
          }),
          (Hr.cloneDeepWith = function (e, t) {
            return cs(e, 5, (t = 'function' == typeof t ? t : r));
          }),
          (Hr.cloneWith = function (e, t) {
            return cs(e, 4, (t = 'function' == typeof t ? t : r));
          }),
          (Hr.conformsTo = function (e, t) {
            return null == t || us(e, t, Lo(t));
          }),
          (Hr.deburr = Wo),
          (Hr.defaultTo = function (e, t) {
            return null == e || e != e ? t : e;
          }),
          (Hr.divide = Ec),
          (Hr.endsWith = function (e, t, s) {
            (e = Ao(e)), (t = ui(t));
            var i = e.length,
              n = (s = s === r ? i : os(mo(s), 0, i));
            return (s -= t.length) >= 0 && e.slice(s, n) == t;
          }),
          (Hr.eq = Ha),
          (Hr.escape = function (e) {
            return (e = Ao(e)) && X.test(e) ? e.replace(G, sr) : e;
          }),
          (Hr.escapeRegExp = function (e) {
            return (e = Ao(e)) && se.test(e) ? e.replace(re, '\\$&') : e;
          }),
          (Hr.every = function (e, t, s) {
            var i = Wa(e) ? It : fs;
            return s && En(e, t, s) && (t = r), i(e, un(t, 3));
          }),
          (Hr.find = ya),
          (Hr.findIndex = Kn),
          (Hr.findKey = function (e, t) {
            return Bt(e, un(t, 3), Es);
          }),
          (Hr.findLast = ga),
          (Hr.findLastIndex = Wn),
          (Hr.findLastKey = function (e, t) {
            return Bt(e, un(t, 3), Ps);
          }),
          (Hr.floor = Pc),
          (Hr.forEach = xa),
          (Hr.forEachRight = Aa),
          (Hr.forIn = function (e, t) {
            return null == e ? e : xs(e, un(t, 3), Oo);
          }),
          (Hr.forInRight = function (e, t) {
            return null == e ? e : As(e, un(t, 3), Oo);
          }),
          (Hr.forOwn = function (e, t) {
            return e && Es(e, un(t, 3));
          }),
          (Hr.forOwnRight = function (e, t) {
            return e && Ps(e, un(t, 3));
          }),
          (Hr.get = wo),
          (Hr.gt = Ua),
          (Hr.gte = ja),
          (Hr.has = function (e, t) {
            return null != e && yn(e, t, ws);
          }),
          (Hr.hasIn = _o),
          (Hr.head = Vn),
          (Hr.identity = ic),
          (Hr.includes = function (e, t, r, s) {
            (e = Va(e) ? e : Uo(e)), (r = r && !s ? mo(r) : 0);
            var i = e.length;
            return (
              r < 0 && (r = xr(i + r, 0)),
              oo(e) ? r <= i && e.indexOf(t, r) > -1 : !!i && Ut(e, t, r) > -1
            );
          }),
          (Hr.indexOf = function (e, t, r) {
            var s = null == e ? 0 : e.length;
            if (!s) return -1;
            var i = null == r ? 0 : mo(r);
            return i < 0 && (i = xr(s + i, 0)), Ut(e, t, i);
          }),
          (Hr.inRange = function (e, t, s) {
            return (
              (t = fo(t)),
              s === r ? ((s = t), (t = 0)) : (s = fo(s)),
              (function (e, t, r) {
                return e >= Ar(t, r) && e < xr(t, r);
              })((e = go(e)), t, s)
            );
          }),
          (Hr.invoke = No),
          (Hr.isArguments = Ka),
          (Hr.isArray = Wa),
          (Hr.isArrayBuffer = za),
          (Hr.isArrayLike = Va),
          (Hr.isArrayLikeObject = Ga),
          (Hr.isBoolean = function (e) {
            return !0 === e || !1 === e || (to(e) && Ts(e) == x);
          }),
          (Hr.isBuffer = qa),
          (Hr.isDate = Xa),
          (Hr.isElement = function (e) {
            return to(e) && 1 === e.nodeType && !io(e);
          }),
          (Hr.isEmpty = function (e) {
            if (null == e) return !0;
            if (
              Va(e) &&
              (Wa(e) ||
                'string' == typeof e ||
                'function' == typeof e.splice ||
                qa(e) ||
                uo(e) ||
                Ka(e))
            )
              return !e.length;
            var t = mn(e);
            if (t == v || t == _) return !e.size;
            if (Sn(e)) return !Fs(e).length;
            for (var r in e) if (Fe.call(e, r)) return !1;
            return !0;
          }),
          (Hr.isEqual = function (e, t) {
            return Ls(e, t);
          }),
          (Hr.isEqualWith = function (e, t, s) {
            var i = (s = 'function' == typeof s ? s : r) ? s(e, t) : r;
            return i === r ? Ls(e, t, r, s) : !!i;
          }),
          (Hr.isError = Ja),
          (Hr.isFinite = function (e) {
            return 'number' == typeof e && Vt(e);
          }),
          (Hr.isFunction = Ya),
          (Hr.isInteger = Qa),
          (Hr.isLength = Za),
          (Hr.isMap = ro),
          (Hr.isMatch = function (e, t) {
            return e === t || Os(e, t, ln(t));
          }),
          (Hr.isMatchWith = function (e, t, s) {
            return (s = 'function' == typeof s ? s : r), Os(e, t, ln(t), s);
          }),
          (Hr.isNaN = function (e) {
            return so(e) && e != +e;
          }),
          (Hr.isNative = function (e) {
            if (vn(e))
              throw new Se(
                'Unsupported core-js use. Try https://npms.io/search?q=ponyfill.'
              );
            return Rs(e);
          }),
          (Hr.isNil = function (e) {
            return null == e;
          }),
          (Hr.isNull = function (e) {
            return null === e;
          }),
          (Hr.isNumber = so),
          (Hr.isObject = eo),
          (Hr.isObjectLike = to),
          (Hr.isPlainObject = io),
          (Hr.isRegExp = no),
          (Hr.isSafeInteger = function (e) {
            return Qa(e) && e >= -9007199254740991 && e <= h;
          }),
          (Hr.isSet = ao),
          (Hr.isString = oo),
          (Hr.isSymbol = co),
          (Hr.isTypedArray = uo),
          (Hr.isUndefined = function (e) {
            return e === r;
          }),
          (Hr.isWeakMap = function (e) {
            return to(e) && mn(e) == N;
          }),
          (Hr.isWeakSet = function (e) {
            return to(e) && '[object WeakSet]' == Ts(e);
          }),
          (Hr.join = function (e, t) {
            return null == e ? '' : yr.call(e, t);
          }),
          (Hr.kebabCase = zo),
          (Hr.last = Jn),
          (Hr.lastIndexOf = function (e, t, s) {
            var i = null == e ? 0 : e.length;
            if (!i) return -1;
            var n = i;
            return (
              s !== r && (n = (n = mo(s)) < 0 ? xr(i + n, 0) : Ar(n, i - 1)),
              t == t
                ? (function (e, t, r) {
                    for (var s = r + 1; s--; ) if (e[s] === t) return s;
                    return s;
                  })(e, t, n)
                : Ht(e, Kt, n, !0)
            );
          }),
          (Hr.lowerCase = Vo),
          (Hr.lowerFirst = Go),
          (Hr.lt = po),
          (Hr.lte = lo),
          (Hr.max = function (e) {
            return e && e.length ? ms(e, ic, Cs) : r;
          }),
          (Hr.maxBy = function (e, t) {
            return e && e.length ? ms(e, un(t, 2), Cs) : r;
          }),
          (Hr.mean = function (e) {
            return Wt(e, ic);
          }),
          (Hr.meanBy = function (e, t) {
            return Wt(e, un(t, 2));
          }),
          (Hr.min = function (e) {
            return e && e.length ? ms(e, ic, $s) : r;
          }),
          (Hr.minBy = function (e, t) {
            return e && e.length ? ms(e, un(t, 2), $s) : r;
          }),
          (Hr.stubArray = yc),
          (Hr.stubFalse = gc),
          (Hr.stubObject = function () {
            return {};
          }),
          (Hr.stubString = function () {
            return '';
          }),
          (Hr.stubTrue = function () {
            return !0;
          }),
          (Hr.multiply = vc),
          (Hr.nth = function (e, t) {
            return e && e.length ? Ks(e, mo(t)) : r;
          }),
          (Hr.noConflict = function () {
            return dt._ === this && (dt._ = Ue), this;
          }),
          (Hr.noop = uc),
          (Hr.now = Ca),
          (Hr.pad = function (e, t, r) {
            e = Ao(e);
            var s = (t = mo(t)) ? lr(e) : 0;
            if (!t || s >= t) return e;
            var i = (t - s) / 2;
            return Wi(gt(i), r) + e + Wi(mt(i), r);
          }),
          (Hr.padEnd = function (e, t, r) {
            e = Ao(e);
            var s = (t = mo(t)) ? lr(e) : 0;
            return t && s < t ? e + Wi(t - s, r) : e;
          }),
          (Hr.padStart = function (e, t, r) {
            e = Ao(e);
            var s = (t = mo(t)) ? lr(e) : 0;
            return t && s < t ? Wi(t - s, r) + e : e;
          }),
          (Hr.parseInt = function (e, t, r) {
            return (
              r || null == t ? (t = 0) : t && (t = +t),
              Pr(Ao(e).replace(ie, ''), t || 0)
            );
          }),
          (Hr.random = function (e, t, s) {
            if (
              (s && 'boolean' != typeof s && En(e, t, s) && (t = s = r),
              s === r &&
                ('boolean' == typeof t
                  ? ((s = t), (t = r))
                  : 'boolean' == typeof e && ((s = e), (e = r))),
              e === r && t === r
                ? ((e = 0), (t = 1))
                : ((e = fo(e)), t === r ? ((t = e), (e = 0)) : (t = fo(t))),
              e > t)
            ) {
              var i = e;
              (e = t), (t = i);
            }
            if (s || e % 1 || t % 1) {
              var n = br();
              return Ar(e + n * (t - e + ut('1e-' + ((n + '').length - 1))), t);
            }
            return qs(e, t);
          }),
          (Hr.reduce = function (e, t, r) {
            var s = Wa(e) ? Dt : Gt,
              i = arguments.length < 3;
            return s(e, un(t, 4), r, i, hs);
          }),
          (Hr.reduceRight = function (e, t, r) {
            var s = Wa(e) ? Ft : Gt,
              i = arguments.length < 3;
            return s(e, un(t, 4), r, i, ds);
          }),
          (Hr.repeat = function (e, t, s) {
            return (t = (s ? En(e, t, s) : t === r) ? 1 : mo(t)), Xs(Ao(e), t);
          }),
          (Hr.replace = function () {
            var e = arguments,
              t = Ao(e[0]);
            return e.length < 3 ? t : t.replace(e[1], e[2]);
          }),
          (Hr.result = function (e, t, s) {
            var i = -1,
              n = (t = Ai(t, e)).length;
            for (n || ((n = 1), (e = r)); ++i < n; ) {
              var a = null == e ? r : e[Mn(t[i])];
              a === r && ((i = n), (a = s)), (e = Ya(a) ? a.call(e) : a);
            }
            return e;
          }),
          (Hr.round = Sc),
          (Hr.runInContext = e),
          (Hr.sample = function (e) {
            return (Wa(e) ? Yr : Ys)(e);
          }),
          (Hr.size = function (e) {
            if (null == e) return 0;
            if (Va(e)) return oo(e) ? lr(e) : e.length;
            var t = mn(e);
            return t == v || t == _ ? e.size : Fs(e).length;
          }),
          (Hr.snakeCase = qo),
          (Hr.some = function (e, t, s) {
            var i = Wa(e) ? Mt : ii;
            return s && En(e, t, s) && (t = r), i(e, un(t, 3));
          }),
          (Hr.sortedIndex = function (e, t) {
            return ni(e, t);
          }),
          (Hr.sortedIndexBy = function (e, t, r) {
            return ai(e, t, un(r, 2));
          }),
          (Hr.sortedIndexOf = function (e, t) {
            var r = null == e ? 0 : e.length;
            if (r) {
              var s = ni(e, t);
              if (s < r && Ha(e[s], t)) return s;
            }
            return -1;
          }),
          (Hr.sortedLastIndex = function (e, t) {
            return ni(e, t, !0);
          }),
          (Hr.sortedLastIndexBy = function (e, t, r) {
            return ai(e, t, un(r, 2), !0);
          }),
          (Hr.sortedLastIndexOf = function (e, t) {
            if (null == e ? 0 : e.length) {
              var r = ni(e, t, !0) - 1;
              if (Ha(e[r], t)) return r;
            }
            return -1;
          }),
          (Hr.startCase = Xo),
          (Hr.startsWith = function (e, t, r) {
            return (
              (e = Ao(e)),
              (r = null == r ? 0 : os(mo(r), 0, e.length)),
              (t = ui(t)),
              e.slice(r, r + t.length) == t
            );
          }),
          (Hr.subtract = Tc),
          (Hr.sum = function (e) {
            return e && e.length ? qt(e, ic) : 0;
          }),
          (Hr.sumBy = function (e, t) {
            return e && e.length ? qt(e, un(t, 2)) : 0;
          }),
          (Hr.template = function (e, t, s) {
            var i = Hr.templateSettings;
            s && En(e, t, s) && (t = r), (e = Ao(e)), (t = bo({}, t, i, Qi));
            var n,
              a,
              o = bo({}, t.imports, i.imports, Qi),
              c = Lo(o),
              u = Qt(o, c),
              p = 0,
              l = t.interpolate || Ee,
              h = "__p += '",
              d = _e(
                (t.escape || Ee).source +
                  '|' +
                  l.source +
                  '|' +
                  (l === Q ? he : Ee).source +
                  '|' +
                  (t.evaluate || Ee).source +
                  '|$',
                'g'
              ),
              f =
                '//# sourceURL=' +
                (Fe.call(t, 'sourceURL')
                  ? (t.sourceURL + '').replace(/\s/g, ' ')
                  : 'lodash.templateSources[' + ++nt + ']') +
                '\n';
            e.replace(d, function (t, r, s, i, o, c) {
              return (
                s || (s = i),
                (h += e.slice(p, c).replace(Pe, ir)),
                r && ((n = !0), (h += "' +\n__e(" + r + ") +\n'")),
                o && ((a = !0), (h += "';\n" + o + ";\n__p += '")),
                s &&
                  (h += "' +\n((__t = (" + s + ")) == null ? '' : __t) +\n'"),
                (p = c + t.length),
                t
              );
            }),
              (h += "';\n");
            var m = Fe.call(t, 'variable') && t.variable;
            if (m) {
              if (pe.test(m))
                throw new Se(
                  'Invalid `variable` option passed into `_.template`'
                );
            } else h = 'with (obj) {\n' + h + '\n}\n';
            (h = (a ? h.replace(K, '') : h).replace(W, '$1').replace(z, '$1;')),
              (h =
                'function(' +
                (m || 'obj') +
                ') {\n' +
                (m ? '' : 'obj || (obj = {});\n') +
                "var __t, __p = ''" +
                (n ? ', __e = _.escape' : '') +
                (a
                  ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n"
                  : ';\n') +
                h +
                'return __p\n}');
            var y = Zo(function () {
              return Te(c, f + 'return ' + h).apply(r, u);
            });
            if (((y.source = h), Ja(y))) throw y;
            return y;
          }),
          (Hr.times = function (e, t) {
            if ((e = mo(e)) < 1 || e > h) return [];
            var r = f,
              s = Ar(e, f);
            (t = un(t)), (e -= f);
            for (var i = Xt(s, t); ++r < e; ) t(r);
            return i;
          }),
          (Hr.toFinite = fo),
          (Hr.toInteger = mo),
          (Hr.toLength = yo),
          (Hr.toLower = function (e) {
            return Ao(e).toLowerCase();
          }),
          (Hr.toNumber = go),
          (Hr.toSafeInteger = function (e) {
            return e ? os(mo(e), -9007199254740991, h) : 0 === e ? e : 0;
          }),
          (Hr.toString = Ao),
          (Hr.toUpper = function (e) {
            return Ao(e).toUpperCase();
          }),
          (Hr.trim = function (e, t, s) {
            if ((e = Ao(e)) && (s || t === r)) return Jt(e);
            if (!e || !(t = ui(t))) return e;
            var i = hr(e),
              n = hr(t);
            return Pi(i, er(i, n), tr(i, n) + 1).join('');
          }),
          (Hr.trimEnd = function (e, t, s) {
            if ((e = Ao(e)) && (s || t === r)) return e.slice(0, dr(e) + 1);
            if (!e || !(t = ui(t))) return e;
            var i = hr(e);
            return Pi(i, 0, tr(i, hr(t)) + 1).join('');
          }),
          (Hr.trimStart = function (e, t, s) {
            if ((e = Ao(e)) && (s || t === r)) return e.replace(ie, '');
            if (!e || !(t = ui(t))) return e;
            var i = hr(e);
            return Pi(i, er(i, hr(t))).join('');
          }),
          (Hr.truncate = function (e, t) {
            var s = 30,
              i = '...';
            if (eo(t)) {
              var n = 'separator' in t ? t.separator : n;
              (s = 'length' in t ? mo(t.length) : s),
                (i = 'omission' in t ? ui(t.omission) : i);
            }
            var a = (e = Ao(e)).length;
            if (nr(e)) {
              var o = hr(e);
              a = o.length;
            }
            if (s >= a) return e;
            var c = s - lr(i);
            if (c < 1) return i;
            var u = o ? Pi(o, 0, c).join('') : e.slice(0, c);
            if (n === r) return u + i;
            if ((o && (c += u.length - c), no(n))) {
              if (e.slice(c).search(n)) {
                var p,
                  l = u;
                for (
                  n.global || (n = _e(n.source, Ao(de.exec(n)) + 'g')),
                    n.lastIndex = 0;
                  (p = n.exec(l));

                )
                  var h = p.index;
                u = u.slice(0, h === r ? c : h);
              }
            } else if (e.indexOf(ui(n), c) != c) {
              var d = u.lastIndexOf(n);
              d > -1 && (u = u.slice(0, d));
            }
            return u + i;
          }),
          (Hr.unescape = function (e) {
            return (e = Ao(e)) && q.test(e) ? e.replace(V, fr) : e;
          }),
          (Hr.uniqueId = function (e) {
            var t = ++Me;
            return Ao(e) + t;
          }),
          (Hr.upperCase = Jo),
          (Hr.upperFirst = Yo),
          (Hr.each = xa),
          (Hr.eachRight = Aa),
          (Hr.first = Vn),
          cc(
            Hr,
            ((bc = {}),
            Es(Hr, function (e, t) {
              Fe.call(Hr.prototype, t) || (bc[t] = e);
            }),
            bc),
            { chain: !1 }
          ),
          (Hr.VERSION = '4.17.21'),
          wt(
            [
              'bind',
              'bindKey',
              'curry',
              'curryRight',
              'partial',
              'partialRight'
            ],
            function (e) {
              Hr[e].placeholder = Hr;
            }
          ),
          wt(['drop', 'take'], function (e, t) {
            (Wr.prototype[e] = function (s) {
              s = s === r ? 1 : xr(mo(s), 0);
              var i = this.__filtered__ && !t ? new Wr(this) : this.clone();
              return (
                i.__filtered__
                  ? (i.__takeCount__ = Ar(s, i.__takeCount__))
                  : i.__views__.push({
                      size: Ar(s, f),
                      type: e + (i.__dir__ < 0 ? 'Right' : '')
                    }),
                i
              );
            }),
              (Wr.prototype[e + 'Right'] = function (t) {
                return this.reverse()[e](t).reverse();
              });
          }),
          wt(['filter', 'map', 'takeWhile'], function (e, t) {
            var r = t + 1,
              s = 1 == r || 3 == r;
            Wr.prototype[e] = function (e) {
              var t = this.clone();
              return (
                t.__iteratees__.push({ iteratee: un(e, 3), type: r }),
                (t.__filtered__ = t.__filtered__ || s),
                t
              );
            };
          }),
          wt(['head', 'last'], function (e, t) {
            var r = 'take' + (t ? 'Right' : '');
            Wr.prototype[e] = function () {
              return this[r](1).value()[0];
            };
          }),
          wt(['initial', 'tail'], function (e, t) {
            var r = 'drop' + (t ? '' : 'Right');
            Wr.prototype[e] = function () {
              return this.__filtered__ ? new Wr(this) : this[r](1);
            };
          }),
          (Wr.prototype.compact = function () {
            return this.filter(ic);
          }),
          (Wr.prototype.find = function (e) {
            return this.filter(e).head();
          }),
          (Wr.prototype.findLast = function (e) {
            return this.reverse().find(e);
          }),
          (Wr.prototype.invokeMap = Js(function (e, t) {
            return 'function' == typeof e
              ? new Wr(this)
              : this.map(function (r) {
                  return ks(r, e, t);
                });
          })),
          (Wr.prototype.reject = function (e) {
            return this.filter(Da(un(e)));
          }),
          (Wr.prototype.slice = function (e, t) {
            e = mo(e);
            var s = this;
            return s.__filtered__ && (e > 0 || t < 0)
              ? new Wr(s)
              : (e < 0 ? (s = s.takeRight(-e)) : e && (s = s.drop(e)),
                t !== r &&
                  (s = (t = mo(t)) < 0 ? s.dropRight(-t) : s.take(t - e)),
                s);
          }),
          (Wr.prototype.takeRightWhile = function (e) {
            return this.reverse().takeWhile(e).reverse();
          }),
          (Wr.prototype.toArray = function () {
            return this.take(f);
          }),
          Es(Wr.prototype, function (e, t) {
            var s = /^(?:filter|find|map|reject)|While$/.test(t),
              i = /^(?:head|last)$/.test(t),
              n = Hr[i ? 'take' + ('last' == t ? 'Right' : '') : t],
              a = i || /^find/.test(t);
            n &&
              (Hr.prototype[t] = function () {
                var t = this.__wrapped__,
                  o = i ? [1] : arguments,
                  c = t instanceof Wr,
                  u = o[0],
                  p = c || Wa(t),
                  l = function (e) {
                    var t = n.apply(Hr, Rt([e], o));
                    return i && h ? t[0] : t;
                  };
                p &&
                  s &&
                  'function' == typeof u &&
                  1 != u.length &&
                  (c = p = !1);
                var h = this.__chain__,
                  d = !!this.__actions__.length,
                  f = a && !h,
                  m = c && !d;
                if (!a && p) {
                  t = m ? t : new Wr(this);
                  var y = e.apply(t, o);
                  return (
                    y.__actions__.push({ func: da, args: [l], thisArg: r }),
                    new Kr(y, h)
                  );
                }
                return f && m
                  ? e.apply(this, o)
                  : ((y = this.thru(l)),
                    f ? (i ? y.value()[0] : y.value()) : y);
              });
          }),
          wt(
            ['pop', 'push', 'shift', 'sort', 'splice', 'unshift'],
            function (e) {
              var t = Ne[e],
                r = /^(?:push|sort|unshift)$/.test(e) ? 'tap' : 'thru',
                s = /^(?:pop|shift)$/.test(e);
              Hr.prototype[e] = function () {
                var e = arguments;
                if (s && !this.__chain__) {
                  var i = this.value();
                  return t.apply(Wa(i) ? i : [], e);
                }
                return this[r](function (r) {
                  return t.apply(Wa(r) ? r : [], e);
                });
              };
            }
          ),
          Es(Wr.prototype, function (e, t) {
            var r = Hr[t];
            if (r) {
              var s = r.name + '';
              Fe.call(Nr, s) || (Nr[s] = []), Nr[s].push({ name: t, func: r });
            }
          }),
          (Nr[Hi(r, 2).name] = [{ name: 'wrapper', func: r }]),
          (Wr.prototype.clone = function () {
            var e = new Wr(this.__wrapped__);
            return (
              (e.__actions__ = Ii(this.__actions__)),
              (e.__dir__ = this.__dir__),
              (e.__filtered__ = this.__filtered__),
              (e.__iteratees__ = Ii(this.__iteratees__)),
              (e.__takeCount__ = this.__takeCount__),
              (e.__views__ = Ii(this.__views__)),
              e
            );
          }),
          (Wr.prototype.reverse = function () {
            if (this.__filtered__) {
              var e = new Wr(this);
              (e.__dir__ = -1), (e.__filtered__ = !0);
            } else (e = this.clone()).__dir__ *= -1;
            return e;
          }),
          (Wr.prototype.value = function () {
            var e = this.__wrapped__.value(),
              t = this.__dir__,
              r = Wa(e),
              s = t < 0,
              i = r ? e.length : 0,
              n = (function (e, t, r) {
                var s = -1,
                  i = r.length;
                for (; ++s < i; ) {
                  var n = r[s],
                    a = n.size;
                  switch (n.type) {
                    case 'drop':
                      e += a;
                      break;
                    case 'dropRight':
                      t -= a;
                      break;
                    case 'take':
                      t = Ar(t, e + a);
                      break;
                    case 'takeRight':
                      e = xr(e, t - a);
                  }
                }
                return { start: e, end: t };
              })(0, i, this.__views__),
              a = n.start,
              o = n.end,
              c = o - a,
              u = s ? o : a - 1,
              p = this.__iteratees__,
              l = p.length,
              h = 0,
              d = Ar(c, this.__takeCount__);
            if (!r || (!s && i == c && d == c)) return fi(e, this.__actions__);
            var f = [];
            e: for (; c-- && h < d; ) {
              for (var m = -1, y = e[(u += t)]; ++m < l; ) {
                var g = p[m],
                  x = g.iteratee,
                  A = g.type,
                  E = x(y);
                if (2 == A) y = E;
                else if (!E) {
                  if (1 == A) continue e;
                  break e;
                }
              }
              f[h++] = y;
            }
            return f;
          }),
          (Hr.prototype.at = fa),
          (Hr.prototype.chain = function () {
            return ha(this);
          }),
          (Hr.prototype.commit = function () {
            return new Kr(this.value(), this.__chain__);
          }),
          (Hr.prototype.next = function () {
            this.__values__ === r && (this.__values__ = ho(this.value()));
            var e = this.__index__ >= this.__values__.length;
            return {
              done: e,
              value: e ? r : this.__values__[this.__index__++]
            };
          }),
          (Hr.prototype.plant = function (e) {
            for (var t, s = this; s instanceof jr; ) {
              var i = Bn(s);
              (i.__index__ = 0),
                (i.__values__ = r),
                t ? (n.__wrapped__ = i) : (t = i);
              var n = i;
              s = s.__wrapped__;
            }
            return (n.__wrapped__ = e), t;
          }),
          (Hr.prototype.reverse = function () {
            var e = this.__wrapped__;
            if (e instanceof Wr) {
              var t = e;
              return (
                this.__actions__.length && (t = new Wr(this)),
                (t = t.reverse()).__actions__.push({
                  func: da,
                  args: [ea],
                  thisArg: r
                }),
                new Kr(t, this.__chain__)
              );
            }
            return this.thru(ea);
          }),
          (Hr.prototype.toJSON =
            Hr.prototype.valueOf =
            Hr.prototype.value =
              function () {
                return fi(this.__wrapped__, this.__actions__);
              }),
          (Hr.prototype.first = Hr.prototype.head),
          et &&
            (Hr.prototype[et] = function () {
              return this;
            }),
          Hr
        );
      })();
      mt ? (((mt.exports = mr)._ = mr), (ft._ = mr)) : (dt._ = mr);
    }).call(commonjsGlobal);
  })(lodash, lodash.exports);
  var pffe_config = {
      inputFile: './index.pffe',
      outputFile: 'dist/pffe.peggy',
      extensions: ['.pffe'],
      cleans: !0,
      filter: [],
      treeshake: !0
    },
    lib = {};
  function _objectWithoutPropertiesLoose(e, t) {
    if (null == e) return {};
    var r = {};
    for (var s in e)
      if ({}.hasOwnProperty.call(e, s)) {
        if (t.includes(s)) continue;
        r[s] = e[s];
      }
    return r;
  }
  Object.defineProperty(lib, '__esModule', { value: !0 });
  class Position {
    constructor(e, t, r) {
      (this.line = void 0),
        (this.column = void 0),
        (this.index = void 0),
        (this.line = e),
        (this.column = t),
        (this.index = r);
    }
  }
  class SourceLocation {
    constructor(e, t) {
      (this.start = void 0),
        (this.end = void 0),
        (this.filename = void 0),
        (this.identifierName = void 0),
        (this.start = e),
        (this.end = t);
    }
  }
  function createPositionWithColumnOffset(e, t) {
    const { line: r, column: s, index: i } = e;
    return new Position(r, s + t, i + t);
  }
  const code = 'BABEL_PARSER_SOURCETYPE_MODULE_REQUIRED';
  var ModuleErrors = {
    ImportMetaOutsideModule: {
      message: 'import.meta may appear only with \'sourceType: "module"\'',
      code: code
    },
    ImportOutsideModule: {
      message:
        "'import' and 'export' may appear only with 'sourceType: \"module\"'",
      code: code
    }
  };
  const NodeDescriptions = {
      ArrayPattern: 'array destructuring pattern',
      AssignmentExpression: 'assignment expression',
      AssignmentPattern: 'assignment expression',
      ArrowFunctionExpression: 'arrow function expression',
      ConditionalExpression: 'conditional expression',
      CatchClause: 'catch clause',
      ForOfStatement: 'for-of statement',
      ForInStatement: 'for-in statement',
      ForStatement: 'for-loop',
      FormalParameters: 'function parameter list',
      Identifier: 'identifier',
      ImportSpecifier: 'import specifier',
      ImportDefaultSpecifier: 'import default specifier',
      ImportNamespaceSpecifier: 'import namespace specifier',
      ObjectPattern: 'object destructuring pattern',
      ParenthesizedExpression: 'parenthesized expression',
      RestElement: 'rest element',
      UpdateExpression: {
        true: 'prefix operation',
        false: 'postfix operation'
      },
      VariableDeclarator: 'variable declaration',
      YieldExpression: 'yield expression'
    },
    toNodeDescription = e =>
      'UpdateExpression' === e.type
        ? NodeDescriptions.UpdateExpression[`${e.prefix}`]
        : NodeDescriptions[e.type];
  var StandardErrors = {
      AccessorIsGenerator: ({ kind: e }) => `A ${e}ter cannot be a generator.`,
      ArgumentsInClass:
        "'arguments' is only allowed in functions and class methods.",
      AsyncFunctionInSingleStatementContext:
        'Async functions can only be declared at the top level or inside a block.',
      AwaitBindingIdentifier:
        "Can not use 'await' as identifier inside an async function.",
      AwaitBindingIdentifierInStaticBlock:
        "Can not use 'await' as identifier inside a static block.",
      AwaitExpressionFormalParameter:
        "'await' is not allowed in async function parameters.",
      AwaitUsingNotInAsyncContext:
        "'await using' is only allowed within async functions and at the top levels of modules.",
      AwaitNotInAsyncContext:
        "'await' is only allowed within async functions and at the top levels of modules.",
      AwaitNotInAsyncFunction:
        "'await' is only allowed within async functions.",
      BadGetterArity: "A 'get' accessor must not have any formal parameters.",
      BadSetterArity:
        "A 'set' accessor must have exactly one formal parameter.",
      BadSetterRestParameter:
        "A 'set' accessor function argument must not be a rest parameter.",
      ConstructorClassField:
        "Classes may not have a field named 'constructor'.",
      ConstructorClassPrivateField:
        "Classes may not have a private field named '#constructor'.",
      ConstructorIsAccessor: 'Class constructor may not be an accessor.',
      ConstructorIsAsync: "Constructor can't be an async function.",
      ConstructorIsGenerator: "Constructor can't be a generator.",
      DeclarationMissingInitializer: ({ kind: e }) =>
        `Missing initializer in ${e} declaration.`,
      DecoratorArgumentsOutsideParentheses:
        "Decorator arguments must be moved inside parentheses: use '@(decorator(args))' instead of '@(decorator)(args)'.",
      DecoratorBeforeExport:
        "Decorators must be placed *before* the 'export' keyword. Remove the 'decoratorsBeforeExport: true' option to use the 'export @decorator class {}' syntax.",
      DecoratorsBeforeAfterExport:
        "Decorators can be placed *either* before or after the 'export' keyword, but not in both locations at the same time.",
      DecoratorConstructor:
        "Decorators can't be used with a constructor. Did you mean '@dec class { ... }'?",
      DecoratorExportClass:
        "Decorators must be placed *after* the 'export' keyword. Remove the 'decoratorsBeforeExport: false' option to use the '@decorator export class {}' syntax.",
      DecoratorSemicolon: 'Decorators must not be followed by a semicolon.',
      DecoratorStaticBlock: "Decorators can't be used with a static block.",
      DeferImportRequiresNamespace:
        'Only `import defer * as x from "./module"` is valid.',
      DeletePrivateField: 'Deleting a private field is not allowed.',
      DestructureNamedImport:
        'ES2015 named imports do not destructure. Use another statement for destructuring after the import.',
      DuplicateConstructor: 'Duplicate constructor in the same class.',
      DuplicateDefaultExport: 'Only one default export allowed per module.',
      DuplicateExport: ({ exportName: e }) =>
        `\`${e}\` has already been exported. Exported identifiers must be unique.`,
      DuplicateProto: 'Redefinition of __proto__ property.',
      DuplicateRegExpFlags: 'Duplicate regular expression flag.',
      DynamicImportPhaseRequiresImportExpressions: ({ phase: e }) =>
        `'import.${e}(...)' can only be parsed when using the 'createImportExpressions' option.`,
      ElementAfterRest: 'Rest element must be last element.',
      EscapedCharNotAnIdentifier: 'Invalid Unicode escape.',
      ExportBindingIsString: ({ localName: e, exportName: t }) =>
        `A string literal cannot be used as an exported binding without \`from\`.\n- Did you mean \`export { '${e}' as '${t}' } from 'some-module'\`?`,
      ExportDefaultFromAsIdentifier:
        "'from' is not allowed as an identifier after 'export default'.",
      ForInOfLoopInitializer: ({ type: e }) =>
        `'${
          'ForInStatement' === e ? 'for-in' : 'for-of'
        }' loop variable declaration may not have an initializer.`,
      ForInUsing: "For-in loop may not start with 'using' declaration.",
      ForOfAsync: "The left-hand side of a for-of loop may not be 'async'.",
      ForOfLet: "The left-hand side of a for-of loop may not start with 'let'.",
      GeneratorInSingleStatementContext:
        'Generators can only be declared at the top level or inside a block.',
      IllegalBreakContinue: ({ type: e }) =>
        `Unsyntactic ${'BreakStatement' === e ? 'break' : 'continue'}.`,
      IllegalLanguageModeDirective:
        "Illegal 'use strict' directive in function with non-simple parameter list.",
      IllegalReturn: "'return' outside of function.",
      ImportAttributesUseAssert:
        'The `assert` keyword in import attributes is deprecated and it has been replaced by the `with` keyword. You can enable the `deprecatedAssertSyntax: true` option in the import attributes plugin to suppress this error.',
      ImportBindingIsString: ({ importName: e }) =>
        `A string literal cannot be used as an imported binding.\n- Did you mean \`import { "${e}" as foo }\`?`,
      ImportCallArgumentTrailingComma:
        'Trailing comma is disallowed inside import(...) arguments.',
      ImportCallArity: ({ maxArgumentCount: e }) =>
        `\`import()\` requires exactly ${
          1 === e ? 'one argument' : 'one or two arguments'
        }.`,
      ImportCallNotNewExpression: 'Cannot use new with import(...).',
      ImportCallSpreadArgument: '`...` is not allowed in `import()`.',
      ImportJSONBindingNotDefault:
        'A JSON module can only be imported with `default`.',
      ImportReflectionHasAssertion: '`import module x` cannot have assertions.',
      ImportReflectionNotBinding:
        'Only `import module x from "./module"` is valid.',
      IncompatibleRegExpUVFlags:
        "The 'u' and 'v' regular expression flags cannot be enabled at the same time.",
      InvalidBigIntLiteral: 'Invalid BigIntLiteral.',
      InvalidCodePoint: 'Code point out of bounds.',
      InvalidCoverInitializedName: 'Invalid shorthand property initializer.',
      InvalidDecimal: 'Invalid decimal.',
      InvalidDigit: ({ radix: e }) => `Expected number in radix ${e}.`,
      InvalidEscapeSequence: 'Bad character escape sequence.',
      InvalidEscapeSequenceTemplate: 'Invalid escape sequence in template.',
      InvalidEscapedReservedWord: ({ reservedWord: e }) =>
        `Escape sequence in keyword ${e}.`,
      InvalidIdentifier: ({ identifierName: e }) => `Invalid identifier ${e}.`,
      InvalidLhs: ({ ancestor: e }) =>
        `Invalid left-hand side in ${toNodeDescription(e)}.`,
      InvalidLhsBinding: ({ ancestor: e }) =>
        `Binding invalid left-hand side in ${toNodeDescription(e)}.`,
      InvalidLhsOptionalChaining: ({ ancestor: e }) =>
        `Invalid optional chaining in the left-hand side of ${toNodeDescription(
          e
        )}.`,
      InvalidNumber: 'Invalid number.',
      InvalidOrMissingExponent:
        "Floating-point numbers require a valid exponent after the 'e'.",
      InvalidOrUnexpectedToken: ({ unexpected: e }) =>
        `Unexpected character '${e}'.`,
      InvalidParenthesizedAssignment:
        'Invalid parenthesized assignment pattern.',
      InvalidPrivateFieldResolution: ({ identifierName: e }) =>
        `Private name #${e} is not defined.`,
      InvalidPropertyBindingPattern: 'Binding member expression.',
      InvalidRecordProperty:
        'Only properties and spread elements are allowed in record definitions.',
      InvalidRestAssignmentPattern: "Invalid rest operator's argument.",
      LabelRedeclaration: ({ labelName: e }) =>
        `Label '${e}' is already declared.`,
      LetInLexicalBinding: "'let' is disallowed as a lexically bound name.",
      LineTerminatorBeforeArrow: "No line break is allowed before '=>'.",
      MalformedRegExpFlags: 'Invalid regular expression flag.',
      MissingClassName: 'A class name is required.',
      MissingEqInAssignment:
        "Only '=' operator can be used for specifying default value.",
      MissingSemicolon: 'Missing semicolon.',
      MissingPlugin: ({ missingPlugin: e }) =>
        `This experimental syntax requires enabling the parser plugin: ${e
          .map(e => JSON.stringify(e))
          .join(', ')}.`,
      MissingOneOfPlugins: ({ missingPlugin: e }) =>
        `This experimental syntax requires enabling one of the following parser plugin(s): ${e
          .map(e => JSON.stringify(e))
          .join(', ')}.`,
      MissingUnicodeEscape: 'Expecting Unicode escape sequence \\uXXXX.',
      MixingCoalesceWithLogical:
        'Nullish coalescing operator(??) requires parens when mixing with logical operators.',
      ModuleAttributeDifferentFromType:
        'The only accepted module attribute is `type`.',
      ModuleAttributeInvalidValue:
        'Only string literals are allowed as module attribute values.',
      ModuleAttributesWithDuplicateKeys: ({ key: e }) =>
        `Duplicate key "${e}" is not allowed in module attributes.`,
      ModuleExportNameHasLoneSurrogate: ({ surrogateCharCode: e }) =>
        `An export name cannot include a lone surrogate, found '\\u${e.toString(
          16
        )}'.`,
      ModuleExportUndefined: ({ localName: e }) =>
        `Export '${e}' is not defined.`,
      MultipleDefaultsInSwitch: 'Multiple default clauses.',
      NewlineAfterThrow: 'Illegal newline after throw.',
      NoCatchOrFinally: 'Missing catch or finally clause.',
      NumberIdentifier: 'Identifier directly after number.',
      NumericSeparatorInEscapeSequence:
        'Numeric separators are not allowed inside unicode escape sequences or hex escape sequences.',
      ObsoleteAwaitStar:
        "'await*' has been removed from the async functions proposal. Use Promise.all() instead.",
      OptionalChainingNoNew:
        'Constructors in/after an Optional Chain are not allowed.',
      OptionalChainingNoTemplate:
        'Tagged Template Literals are not allowed in optionalChain.',
      OverrideOnConstructor:
        "'override' modifier cannot appear on a constructor declaration.",
      ParamDupe: 'Argument name clash.',
      PatternHasAccessor: "Object pattern can't contain getter or setter.",
      PatternHasMethod: "Object pattern can't contain methods.",
      PrivateInExpectedIn: ({ identifierName: e }) =>
        `Private names are only allowed in property accesses (\`obj.#${e}\`) or in \`in\` expressions (\`#${e} in obj\`).`,
      PrivateNameRedeclaration: ({ identifierName: e }) =>
        `Duplicate private name #${e}.`,
      RecordExpressionBarIncorrectEndSyntaxType:
        "Record expressions ending with '|}' are only allowed when the 'syntaxType' option of the 'recordAndTuple' plugin is set to 'bar'.",
      RecordExpressionBarIncorrectStartSyntaxType:
        "Record expressions starting with '{|' are only allowed when the 'syntaxType' option of the 'recordAndTuple' plugin is set to 'bar'.",
      RecordExpressionHashIncorrectStartSyntaxType:
        "Record expressions starting with '#{' are only allowed when the 'syntaxType' option of the 'recordAndTuple' plugin is set to 'hash'.",
      RecordNoProto: "'__proto__' is not allowed in Record expressions.",
      RestTrailingComma: 'Unexpected trailing comma after rest element.',
      SloppyFunction:
        'In non-strict mode code, functions can only be declared at top level or inside a block.',
      SloppyFunctionAnnexB:
        'In non-strict mode code, functions can only be declared at top level, inside a block, or as the body of an if statement.',
      SourcePhaseImportRequiresDefault:
        'Only `import source x from "./module"` is valid.',
      StaticPrototype: 'Classes may not have static property named prototype.',
      SuperNotAllowed:
        "`super()` is only valid inside a class constructor of a subclass. Maybe a typo in the method name ('constructor') or not extending another class?",
      SuperPrivateField: "Private fields can't be accessed on super.",
      TrailingDecorator: 'Decorators must be attached to a class element.',
      TupleExpressionBarIncorrectEndSyntaxType:
        "Tuple expressions ending with '|]' are only allowed when the 'syntaxType' option of the 'recordAndTuple' plugin is set to 'bar'.",
      TupleExpressionBarIncorrectStartSyntaxType:
        "Tuple expressions starting with '[|' are only allowed when the 'syntaxType' option of the 'recordAndTuple' plugin is set to 'bar'.",
      TupleExpressionHashIncorrectStartSyntaxType:
        "Tuple expressions starting with '#[' are only allowed when the 'syntaxType' option of the 'recordAndTuple' plugin is set to 'hash'.",
      UnexpectedArgumentPlaceholder: 'Unexpected argument placeholder.',
      UnexpectedAwaitAfterPipelineBody:
        'Unexpected "await" after pipeline body; await must have parentheses in minimal proposal.',
      UnexpectedDigitAfterHash: 'Unexpected digit after hash token.',
      UnexpectedImportExport:
        "'import' and 'export' may only appear at the top level.",
      UnexpectedKeyword: ({ keyword: e }) => `Unexpected keyword '${e}'.`,
      UnexpectedLeadingDecorator:
        'Leading decorators must be attached to a class declaration.',
      UnexpectedLexicalDeclaration:
        'Lexical declaration cannot appear in a single-statement context.',
      UnexpectedNewTarget:
        '`new.target` can only be used in functions or class properties.',
      UnexpectedNumericSeparator:
        'A numeric separator is only allowed between two digits.',
      UnexpectedPrivateField: 'Unexpected private name.',
      UnexpectedReservedWord: ({ reservedWord: e }) =>
        `Unexpected reserved word '${e}'.`,
      UnexpectedSuper: "'super' is only allowed in object methods and classes.",
      UnexpectedToken: ({ expected: e, unexpected: t }) =>
        `Unexpected token${t ? ` '${t}'.` : ''}${e ? `, expected "${e}"` : ''}`,
      UnexpectedTokenUnaryExponentiation:
        'Illegal expression. Wrap left hand side or entire exponentiation in parentheses.',
      UnexpectedUsingDeclaration:
        'Using declaration cannot appear in the top level when source type is `script`.',
      UnsupportedBind: 'Binding should be performed on object property.',
      UnsupportedDecoratorExport:
        'A decorated export must export a class declaration.',
      UnsupportedDefaultExport:
        'Only expressions, functions or classes are allowed as the `default` export.',
      UnsupportedImport:
        '`import` can only be used in `import()` or `import.meta`.',
      UnsupportedMetaProperty: ({ target: e, onlyValidPropertyName: t }) =>
        `The only valid meta property for ${e} is ${e}.${t}.`,
      UnsupportedParameterDecorator:
        'Decorators cannot be used to decorate parameters.',
      UnsupportedPropertyDecorator:
        'Decorators cannot be used to decorate object literal properties.',
      UnsupportedSuper:
        "'super' can only be used with function calls (i.e. super()) or in property accesses (i.e. super.prop or super[prop]).",
      UnterminatedComment: 'Unterminated comment.',
      UnterminatedRegExp: 'Unterminated regular expression.',
      UnterminatedString: 'Unterminated string constant.',
      UnterminatedTemplate: 'Unterminated template.',
      UsingDeclarationExport: 'Using declaration cannot be exported.',
      UsingDeclarationHasBindingPattern:
        'Using declaration cannot have destructuring patterns.',
      VarRedeclaration: ({ identifierName: e }) =>
        `Identifier '${e}' has already been declared.`,
      YieldBindingIdentifier:
        "Can not use 'yield' as identifier inside a generator.",
      YieldInParameter: 'Yield expression is not allowed in formal parameters.',
      ZeroDigitNumericSeparator:
        'Numeric separator can not be used after leading 0.'
    },
    StrictModeErrors = {
      StrictDelete: 'Deleting local variable in strict mode.',
      StrictEvalArguments: ({ referenceName: e }) =>
        `Assigning to '${e}' in strict mode.`,
      StrictEvalArgumentsBinding: ({ bindingName: e }) =>
        `Binding '${e}' in strict mode.`,
      StrictFunction:
        'In strict mode code, functions can only be declared at top level or inside a block.',
      StrictNumericEscape:
        "The only valid numeric escape in strict mode is '\\0'.",
      StrictOctalLiteral:
        'Legacy octal literals are not allowed in strict mode.',
      StrictWith: "'with' in strict mode."
    };
  const UnparenthesizedPipeBodyDescriptions = new Set([
    'ArrowFunctionExpression',
    'AssignmentExpression',
    'ConditionalExpression',
    'YieldExpression'
  ]);
  var PipelineOperatorErrors = {
    PipeBodyIsTighter:
      'Unexpected yield after pipeline body; any yield expression acting as Hack-style pipe body must be parenthesized due to its loose operator precedence.',
    PipeTopicRequiresHackPipes:
      'Topic reference is used, but the pipelineOperator plugin was not passed a "proposal": "hack" or "smart" option.',
    PipeTopicUnbound:
      'Topic reference is unbound; it must be inside a pipe body.',
    PipeTopicUnconfiguredToken: ({ token: e }) =>
      `Invalid topic token ${e}. In order to use ${e} as a topic reference, the pipelineOperator plugin must be configured with { "proposal": "hack", "topicToken": "${e}" }.`,
    PipeTopicUnused:
      'Hack-style pipe body does not contain a topic reference; Hack-style pipes must use topic at least once.',
    PipeUnparenthesizedBody: ({ type: e }) =>
      `Hack-style pipe body cannot be an unparenthesized ${toNodeDescription({
        type: e
      })}; please wrap it in parentheses.`,
    PipelineBodyNoArrow:
      'Unexpected arrow "=>" after pipeline body; arrow function in pipeline body must be parenthesized.',
    PipelineBodySequenceExpression:
      'Pipeline body may not be a comma-separated sequence expression.',
    PipelineHeadSequenceExpression:
      'Pipeline head should not be a comma-separated sequence expression.',
    PipelineTopicUnused:
      'Pipeline is in topic style but does not use topic reference.',
    PrimaryTopicNotAllowed:
      'Topic reference was used in a lexical context without topic binding.',
    PrimaryTopicRequiresSmartPipeline:
      'Topic reference is used, but the pipelineOperator plugin was not passed a "proposal": "hack" or "smart" option.'
  };
  const _excluded = ['message'];
  function defineHidden(e, t, r) {
    Object.defineProperty(e, t, { enumerable: !1, configurable: !0, value: r });
  }
  function toParseErrorConstructor({
    toMessage: e,
    code: t,
    reasonCode: r,
    syntaxPlugin: s
  }) {
    const i = 'MissingPlugin' === r || 'MissingOneOfPlugins' === r;
    {
      const e = {
        AccessorCannotDeclareThisParameter: 'AccesorCannotDeclareThisParameter',
        AccessorCannotHaveTypeParameters: 'AccesorCannotHaveTypeParameters',
        ConstInitializerMustBeStringOrNumericLiteralOrLiteralEnumReference:
          'ConstInitiailizerMustBeStringOrNumericLiteralOrLiteralEnumReference',
        SetAccessorCannotHaveOptionalParameter:
          'SetAccesorCannotHaveOptionalParameter',
        SetAccessorCannotHaveRestParameter: 'SetAccesorCannotHaveRestParameter',
        SetAccessorCannotHaveReturnType: 'SetAccesorCannotHaveReturnType'
      };
      e[r] && (r = e[r]);
    }
    return function n(a, o) {
      const c = new SyntaxError();
      return (
        (c.code = t),
        (c.reasonCode = r),
        (c.loc = a),
        (c.pos = a.index),
        (c.syntaxPlugin = s),
        i && (c.missingPlugin = o.missingPlugin),
        defineHidden(c, 'clone', function (e = {}) {
          var t;
          const { line: r, column: s, index: i } = null != (t = e.loc) ? t : a;
          return n(new Position(r, s, i), Object.assign({}, o, e.details));
        }),
        defineHidden(c, 'details', o),
        Object.defineProperty(c, 'message', {
          configurable: !0,
          get() {
            const t = `${e(o)} (${a.line}:${a.column})`;
            return (this.message = t), t;
          },
          set(e) {
            Object.defineProperty(this, 'message', { value: e, writable: !0 });
          }
        }),
        c
      );
    };
  }
  function ParseErrorEnum(e, t) {
    if (Array.isArray(e)) return t => ParseErrorEnum(t, e[0]);
    const r = {};
    for (const s of Object.keys(e)) {
      const i = e[s],
        n =
          'string' == typeof i
            ? { message: () => i }
            : 'function' == typeof i
            ? { message: i }
            : i,
        { message: a } = n,
        o = _objectWithoutPropertiesLoose(n, _excluded),
        c = 'string' == typeof a ? () => a : a;
      r[s] = toParseErrorConstructor(
        Object.assign(
          { code: 'BABEL_PARSER_SYNTAX_ERROR', reasonCode: s, toMessage: c },
          t ? { syntaxPlugin: t } : {},
          o
        )
      );
    }
    return r;
  }
  const Errors = Object.assign(
      {},
      ParseErrorEnum(ModuleErrors),
      ParseErrorEnum(StandardErrors),
      ParseErrorEnum(StrictModeErrors),
      ParseErrorEnum`pipelineOperator`(PipelineOperatorErrors)
    ),
    { defineProperty: defineProperty } = Object,
    toUnenumerable = (e, t) => {
      e && defineProperty(e, t, { enumerable: !1, value: e[t] });
    };
  function toESTreeLocation(e) {
    return (
      toUnenumerable(e.loc.start, 'index'),
      toUnenumerable(e.loc.end, 'index'),
      e
    );
  }
  var estree = e =>
    class extends e {
      parse() {
        const e = toESTreeLocation(super.parse());
        return (
          this.options.tokens && (e.tokens = e.tokens.map(toESTreeLocation)), e
        );
      }
      parseRegExpLiteral({ pattern: e, flags: t }) {
        let r = null;
        try {
          r = new RegExp(e, t);
        } catch (e) {}
        const s = this.estreeParseLiteral(r);
        return (s.regex = { pattern: e, flags: t }), s;
      }
      parseBigIntLiteral(e) {
        let t;
        try {
          t = BigInt(e);
        } catch (e) {
          t = null;
        }
        const r = this.estreeParseLiteral(t);
        return (r.bigint = String(r.value || e)), r;
      }
      parseDecimalLiteral(e) {
        const t = this.estreeParseLiteral(null);
        return (t.decimal = String(t.value || e)), t;
      }
      estreeParseLiteral(e) {
        return this.parseLiteral(e, 'Literal');
      }
      parseStringLiteral(e) {
        return this.estreeParseLiteral(e);
      }
      parseNumericLiteral(e) {
        return this.estreeParseLiteral(e);
      }
      parseNullLiteral() {
        return this.estreeParseLiteral(null);
      }
      parseBooleanLiteral(e) {
        return this.estreeParseLiteral(e);
      }
      directiveToStmt(e) {
        const t = e.value;
        delete e.value,
          (t.type = 'Literal'),
          (t.raw = t.extra.raw),
          (t.value = t.extra.expressionValue);
        const r = e;
        return (
          (r.type = 'ExpressionStatement'),
          (r.expression = t),
          (r.directive = t.extra.rawValue),
          delete t.extra,
          r
        );
      }
      initFunction(e, t) {
        super.initFunction(e, t), (e.expression = !1);
      }
      checkDeclaration(e) {
        null != e && this.isObjectProperty(e)
          ? this.checkDeclaration(e.value)
          : super.checkDeclaration(e);
      }
      getObjectOrClassMethodParams(e) {
        return e.value.params;
      }
      isValidDirective(e) {
        var t;
        return (
          'ExpressionStatement' === e.type &&
          'Literal' === e.expression.type &&
          'string' == typeof e.expression.value &&
          !(null != (t = e.expression.extra) && t.parenthesized)
        );
      }
      parseBlockBody(e, t, r, s, i) {
        super.parseBlockBody(e, t, r, s, i);
        const n = e.directives.map(e => this.directiveToStmt(e));
        (e.body = n.concat(e.body)), delete e.directives;
      }
      pushClassMethod(e, t, r, s, i, n) {
        this.parseMethod(t, r, s, i, n, 'ClassMethod', !0),
          t.typeParameters &&
            ((t.value.typeParameters = t.typeParameters),
            delete t.typeParameters),
          e.body.push(t);
      }
      parsePrivateName() {
        const e = super.parsePrivateName();
        return this.getPluginOption('estree', 'classFeatures')
          ? this.convertPrivateNameToPrivateIdentifier(e)
          : e;
      }
      convertPrivateNameToPrivateIdentifier(e) {
        const t = super.getPrivateNameSV(e);
        return delete e.id, (e.name = t), (e.type = 'PrivateIdentifier'), e;
      }
      isPrivateName(e) {
        return this.getPluginOption('estree', 'classFeatures')
          ? 'PrivateIdentifier' === e.type
          : super.isPrivateName(e);
      }
      getPrivateNameSV(e) {
        return this.getPluginOption('estree', 'classFeatures')
          ? e.name
          : super.getPrivateNameSV(e);
      }
      parseLiteral(e, t) {
        const r = super.parseLiteral(e, t);
        return (r.raw = r.extra.raw), delete r.extra, r;
      }
      parseFunctionBody(e, t, r = !1) {
        super.parseFunctionBody(e, t, r),
          (e.expression = 'BlockStatement' !== e.body.type);
      }
      parseMethod(e, t, r, s, i, n, a = !1) {
        let o = this.startNode();
        return (
          (o.kind = e.kind),
          (o = super.parseMethod(o, t, r, s, i, n, a)),
          (o.type = 'FunctionExpression'),
          delete o.kind,
          (e.value = o),
          'ClassPrivateMethod' === n && (e.computed = !1),
          this.finishNode(e, 'MethodDefinition')
        );
      }
      nameIsConstructor(e) {
        return 'Literal' === e.type
          ? 'constructor' === e.value
          : super.nameIsConstructor(e);
      }
      parseClassProperty(...e) {
        const t = super.parseClassProperty(...e);
        return this.getPluginOption('estree', 'classFeatures')
          ? ((t.type = 'PropertyDefinition'), t)
          : t;
      }
      parseClassPrivateProperty(...e) {
        const t = super.parseClassPrivateProperty(...e);
        return this.getPluginOption('estree', 'classFeatures')
          ? ((t.type = 'PropertyDefinition'), (t.computed = !1), t)
          : t;
      }
      parseObjectMethod(e, t, r, s, i) {
        const n = super.parseObjectMethod(e, t, r, s, i);
        return (
          n &&
            ((n.type = 'Property'),
            'method' === n.kind && (n.kind = 'init'),
            (n.shorthand = !1)),
          n
        );
      }
      parseObjectProperty(e, t, r, s) {
        const i = super.parseObjectProperty(e, t, r, s);
        return i && ((i.kind = 'init'), (i.type = 'Property')), i;
      }
      isValidLVal(e, t, r) {
        return 'Property' === e ? 'value' : super.isValidLVal(e, t, r);
      }
      isAssignable(e, t) {
        return null != e && this.isObjectProperty(e)
          ? this.isAssignable(e.value, t)
          : super.isAssignable(e, t);
      }
      toAssignable(e, t = !1) {
        if (null != e && this.isObjectProperty(e)) {
          const { key: r, value: s } = e;
          this.isPrivateName(r) &&
            this.classScope.usePrivateName(
              this.getPrivateNameSV(r),
              r.loc.start
            ),
            this.toAssignable(s, t);
        } else super.toAssignable(e, t);
      }
      toAssignableObjectExpressionProp(e, t, r) {
        'Property' !== e.type || ('get' !== e.kind && 'set' !== e.kind)
          ? 'Property' === e.type && e.method
            ? this.raise(Errors.PatternHasMethod, e.key)
            : super.toAssignableObjectExpressionProp(e, t, r)
          : this.raise(Errors.PatternHasAccessor, e.key);
      }
      finishCallExpression(e, t) {
        const r = super.finishCallExpression(e, t);
        if ('Import' === r.callee.type) {
          var s, i;
          if (
            ((r.type = 'ImportExpression'),
            (r.source = r.arguments[0]),
            this.hasPlugin('importAttributes') ||
              this.hasPlugin('importAssertions'))
          )
            (r.options = null != (s = r.arguments[1]) ? s : null),
              (r.attributes = null != (i = r.arguments[1]) ? i : null);
          delete r.arguments, delete r.callee;
        }
        return r;
      }
      toReferencedArguments(e) {
        'ImportExpression' !== e.type && super.toReferencedArguments(e);
      }
      parseExport(e, t) {
        const r = this.state.lastTokStartLoc,
          s = super.parseExport(e, t);
        switch (s.type) {
          case 'ExportAllDeclaration':
            s.exported = null;
            break;
          case 'ExportNamedDeclaration':
            1 === s.specifiers.length &&
              'ExportNamespaceSpecifier' === s.specifiers[0].type &&
              ((s.type = 'ExportAllDeclaration'),
              (s.exported = s.specifiers[0].exported),
              delete s.specifiers);
          case 'ExportDefaultDeclaration': {
            var i;
            const { declaration: e } = s;
            'ClassDeclaration' === (null == e ? void 0 : e.type) &&
              (null == (i = e.decorators) ? void 0 : i.length) > 0 &&
              e.start === s.start &&
              this.resetStartLocation(s, r);
          }
        }
        return s;
      }
      parseSubscript(e, t, r, s) {
        const i = super.parseSubscript(e, t, r, s);
        if (s.optionalChainMember) {
          if (
            (('OptionalMemberExpression' !== i.type &&
              'OptionalCallExpression' !== i.type) ||
              (i.type = i.type.substring(8)),
            s.stop)
          ) {
            const e = this.startNodeAtNode(i);
            return (e.expression = i), this.finishNode(e, 'ChainExpression');
          }
        } else
          ('MemberExpression' !== i.type && 'CallExpression' !== i.type) ||
            (i.optional = !1);
        return i;
      }
      isOptionalMemberExpression(e) {
        return 'ChainExpression' === e.type
          ? 'MemberExpression' === e.expression.type
          : super.isOptionalMemberExpression(e);
      }
      hasPropertyAsPrivateName(e) {
        return (
          'ChainExpression' === e.type && (e = e.expression),
          super.hasPropertyAsPrivateName(e)
        );
      }
      isObjectProperty(e) {
        return 'Property' === e.type && 'init' === e.kind && !e.method;
      }
      isObjectMethod(e) {
        return (
          'Property' === e.type &&
          (e.method || 'get' === e.kind || 'set' === e.kind)
        );
      }
      finishNodeAt(e, t, r) {
        return toESTreeLocation(super.finishNodeAt(e, t, r));
      }
      resetStartLocation(e, t) {
        super.resetStartLocation(e, t), toESTreeLocation(e);
      }
      resetEndLocation(e, t = this.state.lastTokEndLoc) {
        super.resetEndLocation(e, t), toESTreeLocation(e);
      }
    };
  class TokContext {
    constructor(e, t) {
      (this.token = void 0),
        (this.preserveSpace = void 0),
        (this.token = e),
        (this.preserveSpace = !!t);
    }
  }
  const types = {
    brace: new TokContext('{'),
    j_oTag: new TokContext('<tag'),
    j_cTag: new TokContext('</tag'),
    j_expr: new TokContext('<tag>...</tag>', !0)
  };
  types.template = new TokContext('`', !0);
  const beforeExpr = !0,
    startsExpr = !0,
    isLoop = !0,
    isAssign = !0,
    prefix = !0,
    postfix = !0;
  class ExportedTokenType {
    constructor(e, t = {}) {
      (this.label = void 0),
        (this.keyword = void 0),
        (this.beforeExpr = void 0),
        (this.startsExpr = void 0),
        (this.rightAssociative = void 0),
        (this.isLoop = void 0),
        (this.isAssign = void 0),
        (this.prefix = void 0),
        (this.postfix = void 0),
        (this.binop = void 0),
        (this.label = e),
        (this.keyword = t.keyword),
        (this.beforeExpr = !!t.beforeExpr),
        (this.startsExpr = !!t.startsExpr),
        (this.rightAssociative = !!t.rightAssociative),
        (this.isLoop = !!t.isLoop),
        (this.isAssign = !!t.isAssign),
        (this.prefix = !!t.prefix),
        (this.postfix = !!t.postfix),
        (this.binop = null != t.binop ? t.binop : null),
        (this.updateContext = null);
    }
  }
  const keywords$1 = new Map();
  function createKeyword(e, t = {}) {
    t.keyword = e;
    const r = createToken(e, t);
    return keywords$1.set(e, r), r;
  }
  function createBinop(e, t) {
    return createToken(e, { beforeExpr: beforeExpr, binop: t });
  }
  let tokenTypeCounter = -1;
  const tokenTypes = [],
    tokenLabels = [],
    tokenBinops = [],
    tokenBeforeExprs = [],
    tokenStartsExprs = [],
    tokenPrefixes = [];
  function createToken(e, t = {}) {
    var r, s, i, n;
    return (
      ++tokenTypeCounter,
      tokenLabels.push(e),
      tokenBinops.push(null != (r = t.binop) ? r : -1),
      tokenBeforeExprs.push(null != (s = t.beforeExpr) && s),
      tokenStartsExprs.push(null != (i = t.startsExpr) && i),
      tokenPrefixes.push(null != (n = t.prefix) && n),
      tokenTypes.push(new ExportedTokenType(e, t)),
      tokenTypeCounter
    );
  }
  function createKeywordLike(e, t = {}) {
    var r, s, i, n;
    return (
      ++tokenTypeCounter,
      keywords$1.set(e, tokenTypeCounter),
      tokenLabels.push(e),
      tokenBinops.push(null != (r = t.binop) ? r : -1),
      tokenBeforeExprs.push(null != (s = t.beforeExpr) && s),
      tokenStartsExprs.push(null != (i = t.startsExpr) && i),
      tokenPrefixes.push(null != (n = t.prefix) && n),
      tokenTypes.push(new ExportedTokenType('name', t)),
      tokenTypeCounter
    );
  }
  const tt = {
    bracketL: createToken('[', {
      beforeExpr: beforeExpr,
      startsExpr: startsExpr
    }),
    bracketHashL: createToken('#[', {
      beforeExpr: beforeExpr,
      startsExpr: startsExpr
    }),
    bracketBarL: createToken('[|', {
      beforeExpr: beforeExpr,
      startsExpr: startsExpr
    }),
    bracketR: createToken(']'),
    bracketBarR: createToken('|]'),
    braceL: createToken('{', {
      beforeExpr: beforeExpr,
      startsExpr: startsExpr
    }),
    braceBarL: createToken('{|', {
      beforeExpr: beforeExpr,
      startsExpr: startsExpr
    }),
    braceHashL: createToken('#{', {
      beforeExpr: beforeExpr,
      startsExpr: startsExpr
    }),
    braceR: createToken('}'),
    braceBarR: createToken('|}'),
    parenL: createToken('(', {
      beforeExpr: beforeExpr,
      startsExpr: startsExpr
    }),
    parenR: createToken(')'),
    comma: createToken(',', { beforeExpr: beforeExpr }),
    semi: createToken(';', { beforeExpr: beforeExpr }),
    colon: createToken(':', { beforeExpr: beforeExpr }),
    doubleColon: createToken('::', { beforeExpr: beforeExpr }),
    dot: createToken('.'),
    question: createToken('?', { beforeExpr: beforeExpr }),
    questionDot: createToken('?.'),
    arrow: createToken('=>', { beforeExpr: beforeExpr }),
    template: createToken('template'),
    ellipsis: createToken('...', { beforeExpr: beforeExpr }),
    backQuote: createToken('`', { startsExpr: startsExpr }),
    dollarBraceL: createToken('${', {
      beforeExpr: beforeExpr,
      startsExpr: startsExpr
    }),
    templateTail: createToken('...`', { startsExpr: startsExpr }),
    templateNonTail: createToken('...${', {
      beforeExpr: beforeExpr,
      startsExpr: startsExpr
    }),
    at: createToken('@'),
    hash: createToken('#', { startsExpr: startsExpr }),
    interpreterDirective: createToken('#!...'),
    eq: createToken('=', { beforeExpr: beforeExpr, isAssign: isAssign }),
    assign: createToken('_=', { beforeExpr: beforeExpr, isAssign: isAssign }),
    slashAssign: createToken('_=', {
      beforeExpr: beforeExpr,
      isAssign: isAssign
    }),
    xorAssign: createToken('_=', {
      beforeExpr: beforeExpr,
      isAssign: isAssign
    }),
    moduloAssign: createToken('_=', {
      beforeExpr: beforeExpr,
      isAssign: isAssign
    }),
    incDec: createToken('++/--', {
      prefix: prefix,
      postfix: postfix,
      startsExpr: startsExpr
    }),
    bang: createToken('!', {
      beforeExpr: beforeExpr,
      prefix: prefix,
      startsExpr: startsExpr
    }),
    tilde: createToken('~', {
      beforeExpr: beforeExpr,
      prefix: prefix,
      startsExpr: startsExpr
    }),
    doubleCaret: createToken('^^', { startsExpr: startsExpr }),
    doubleAt: createToken('@@', { startsExpr: startsExpr }),
    pipeline: createBinop('|>', 0),
    nullishCoalescing: createBinop('??', 1),
    logicalOR: createBinop('||', 1),
    logicalAND: createBinop('&&', 2),
    bitwiseOR: createBinop('|', 3),
    bitwiseXOR: createBinop('^', 4),
    bitwiseAND: createBinop('&', 5),
    equality: createBinop('==/!=/===/!==', 6),
    lt: createBinop('</>/<=/>=', 7),
    gt: createBinop('</>/<=/>=', 7),
    relational: createBinop('</>/<=/>=', 7),
    bitShift: createBinop('<</>>/>>>', 8),
    bitShiftL: createBinop('<</>>/>>>', 8),
    bitShiftR: createBinop('<</>>/>>>', 8),
    plusMin: createToken('+/-', {
      beforeExpr: beforeExpr,
      binop: 9,
      prefix: prefix,
      startsExpr: startsExpr
    }),
    modulo: createToken('%', { binop: 10, startsExpr: startsExpr }),
    star: createToken('*', { binop: 10 }),
    slash: createBinop('/', 10),
    exponent: createToken('**', {
      beforeExpr: beforeExpr,
      binop: 11,
      rightAssociative: !0
    }),
    _in: createKeyword('in', { beforeExpr: beforeExpr, binop: 7 }),
    _instanceof: createKeyword('instanceof', {
      beforeExpr: beforeExpr,
      binop: 7
    }),
    _break: createKeyword('break'),
    _case: createKeyword('case', { beforeExpr: beforeExpr }),
    _catch: createKeyword('catch'),
    _continue: createKeyword('continue'),
    _debugger: createKeyword('debugger'),
    _default: createKeyword('default', { beforeExpr: beforeExpr }),
    _else: createKeyword('else', { beforeExpr: beforeExpr }),
    _finally: createKeyword('finally'),
    _function: createKeyword('function', { startsExpr: startsExpr }),
    _if: createKeyword('if'),
    _return: createKeyword('return', { beforeExpr: beforeExpr }),
    _switch: createKeyword('switch'),
    _throw: createKeyword('throw', {
      beforeExpr: beforeExpr,
      prefix: prefix,
      startsExpr: startsExpr
    }),
    _try: createKeyword('try'),
    _var: createKeyword('var'),
    _const: createKeyword('const'),
    _with: createKeyword('with'),
    _new: createKeyword('new', {
      beforeExpr: beforeExpr,
      startsExpr: startsExpr
    }),
    _this: createKeyword('this', { startsExpr: startsExpr }),
    _super: createKeyword('super', { startsExpr: startsExpr }),
    _class: createKeyword('class', { startsExpr: startsExpr }),
    _extends: createKeyword('extends', { beforeExpr: beforeExpr }),
    _export: createKeyword('export'),
    _import: createKeyword('import', { startsExpr: startsExpr }),
    _null: createKeyword('null', { startsExpr: startsExpr }),
    _true: createKeyword('true', { startsExpr: startsExpr }),
    _false: createKeyword('false', { startsExpr: startsExpr }),
    _typeof: createKeyword('typeof', {
      beforeExpr: beforeExpr,
      prefix: prefix,
      startsExpr: startsExpr
    }),
    _void: createKeyword('void', {
      beforeExpr: beforeExpr,
      prefix: prefix,
      startsExpr: startsExpr
    }),
    _delete: createKeyword('delete', {
      beforeExpr: beforeExpr,
      prefix: prefix,
      startsExpr: startsExpr
    }),
    _do: createKeyword('do', { isLoop: isLoop, beforeExpr: beforeExpr }),
    _for: createKeyword('for', { isLoop: isLoop }),
    _while: createKeyword('while', { isLoop: isLoop }),
    _as: createKeywordLike('as', { startsExpr: startsExpr }),
    _assert: createKeywordLike('assert', { startsExpr: startsExpr }),
    _async: createKeywordLike('async', { startsExpr: startsExpr }),
    _await: createKeywordLike('await', { startsExpr: startsExpr }),
    _defer: createKeywordLike('defer', { startsExpr: startsExpr }),
    _from: createKeywordLike('from', { startsExpr: startsExpr }),
    _get: createKeywordLike('get', { startsExpr: startsExpr }),
    _let: createKeywordLike('let', { startsExpr: startsExpr }),
    _meta: createKeywordLike('meta', { startsExpr: startsExpr }),
    _of: createKeywordLike('of', { startsExpr: startsExpr }),
    _sent: createKeywordLike('sent', { startsExpr: startsExpr }),
    _set: createKeywordLike('set', { startsExpr: startsExpr }),
    _source: createKeywordLike('source', { startsExpr: startsExpr }),
    _static: createKeywordLike('static', { startsExpr: startsExpr }),
    _using: createKeywordLike('using', { startsExpr: startsExpr }),
    _yield: createKeywordLike('yield', { startsExpr: startsExpr }),
    _asserts: createKeywordLike('asserts', { startsExpr: startsExpr }),
    _checks: createKeywordLike('checks', { startsExpr: startsExpr }),
    _exports: createKeywordLike('exports', { startsExpr: startsExpr }),
    _global: createKeywordLike('global', { startsExpr: startsExpr }),
    _implements: createKeywordLike('implements', { startsExpr: startsExpr }),
    _intrinsic: createKeywordLike('intrinsic', { startsExpr: startsExpr }),
    _infer: createKeywordLike('infer', { startsExpr: startsExpr }),
    _is: createKeywordLike('is', { startsExpr: startsExpr }),
    _mixins: createKeywordLike('mixins', { startsExpr: startsExpr }),
    _proto: createKeywordLike('proto', { startsExpr: startsExpr }),
    _require: createKeywordLike('require', { startsExpr: startsExpr }),
    _satisfies: createKeywordLike('satisfies', { startsExpr: startsExpr }),
    _keyof: createKeywordLike('keyof', { startsExpr: startsExpr }),
    _readonly: createKeywordLike('readonly', { startsExpr: startsExpr }),
    _unique: createKeywordLike('unique', { startsExpr: startsExpr }),
    _abstract: createKeywordLike('abstract', { startsExpr: startsExpr }),
    _declare: createKeywordLike('declare', { startsExpr: startsExpr }),
    _enum: createKeywordLike('enum', { startsExpr: startsExpr }),
    _module: createKeywordLike('module', { startsExpr: startsExpr }),
    _namespace: createKeywordLike('namespace', { startsExpr: startsExpr }),
    _interface: createKeywordLike('interface', { startsExpr: startsExpr }),
    _type: createKeywordLike('type', { startsExpr: startsExpr }),
    _opaque: createKeywordLike('opaque', { startsExpr: startsExpr }),
    name: createToken('name', { startsExpr: startsExpr }),
    string: createToken('string', { startsExpr: startsExpr }),
    num: createToken('num', { startsExpr: startsExpr }),
    bigint: createToken('bigint', { startsExpr: startsExpr }),
    decimal: createToken('decimal', { startsExpr: startsExpr }),
    regexp: createToken('regexp', { startsExpr: startsExpr }),
    privateName: createToken('#name', { startsExpr: startsExpr }),
    eof: createToken('eof'),
    jsxName: createToken('jsxName'),
    jsxText: createToken('jsxText', { beforeExpr: !0 }),
    jsxTagStart: createToken('jsxTagStart', { startsExpr: !0 }),
    jsxTagEnd: createToken('jsxTagEnd'),
    placeholder: createToken('%%', { startsExpr: !0 })
  };
  function tokenIsIdentifier(e) {
    return e >= 93 && e <= 132;
  }
  function tokenKeywordOrIdentifierIsKeyword(e) {
    return e <= 92;
  }
  function tokenIsKeywordOrIdentifier(e) {
    return e >= 58 && e <= 132;
  }
  function tokenIsLiteralPropertyName(e) {
    return e >= 58 && e <= 136;
  }
  function tokenComesBeforeExpression(e) {
    return tokenBeforeExprs[e];
  }
  function tokenCanStartExpression(e) {
    return tokenStartsExprs[e];
  }
  function tokenIsAssignment(e) {
    return e >= 29 && e <= 33;
  }
  function tokenIsFlowInterfaceOrTypeOrOpaque(e) {
    return e >= 129 && e <= 131;
  }
  function tokenIsLoop(e) {
    return e >= 90 && e <= 92;
  }
  function tokenIsKeyword(e) {
    return e >= 58 && e <= 92;
  }
  function tokenIsOperator(e) {
    return e >= 39 && e <= 59;
  }
  function tokenIsPostfix(e) {
    return 34 === e;
  }
  function tokenIsPrefix(e) {
    return tokenPrefixes[e];
  }
  function tokenIsTSTypeOperator(e) {
    return e >= 121 && e <= 123;
  }
  function tokenIsTSDeclarationStart(e) {
    return e >= 124 && e <= 130;
  }
  function tokenLabelName(e) {
    return tokenLabels[e];
  }
  function tokenOperatorPrecedence(e) {
    return tokenBinops[e];
  }
  function tokenIsRightAssociative(e) {
    return 57 === e;
  }
  function tokenIsTemplate(e) {
    return e >= 24 && e <= 25;
  }
  function getExportedToken(e) {
    return tokenTypes[e];
  }
  (tokenTypes[8].updateContext = e => {
    e.pop();
  }),
    (tokenTypes[5].updateContext =
      tokenTypes[7].updateContext =
      tokenTypes[23].updateContext =
        e => {
          e.push(types.brace);
        }),
    (tokenTypes[22].updateContext = e => {
      e[e.length - 1] === types.template ? e.pop() : e.push(types.template);
    }),
    (tokenTypes[142].updateContext = e => {
      e.push(types.j_expr, types.j_oTag);
    });
  let nonASCIIidentifierStartChars =
      'ªµºÀ-ÖØ-öø-ˁˆ-ˑˠ-ˤˬˮͰ-ʹͶͷͺ-ͽͿΆΈ-ΊΌΎ-ΡΣ-ϵϷ-ҁҊ-ԯԱ-Ֆՙՠ-ֈא-תׯ-ײؠ-يٮٯٱ-ۓەۥۦۮۯۺ-ۼۿܐܒ-ܯݍ-ޥޱߊ-ߪߴߵߺࠀ-ࠕࠚࠤࠨࡀ-ࡘࡠ-ࡪࡰ-ࢇࢉ-ࢎࢠ-ࣉऄ-हऽॐक़-ॡॱ-ঀঅ-ঌএঐও-নপ-রলশ-হঽৎড়ঢ়য়-ৡৰৱৼਅ-ਊਏਐਓ-ਨਪ-ਰਲਲ਼ਵਸ਼ਸਹਖ਼-ੜਫ਼ੲ-ੴઅ-ઍએ-ઑઓ-નપ-રલળવ-હઽૐૠૡૹଅ-ଌଏଐଓ-ନପ-ରଲଳଵ-ହଽଡ଼ଢ଼ୟ-ୡୱஃஅ-ஊஎ-ஐஒ-கஙசஜஞடணதந-பம-ஹௐఅ-ఌఎ-ఐఒ-నప-హఽౘ-ౚౝౠౡಀಅ-ಌಎ-ಐಒ-ನಪ-ಳವ-ಹಽೝೞೠೡೱೲഄ-ഌഎ-ഐഒ-ഺഽൎൔ-ൖൟ-ൡൺ-ൿඅ-ඖක-නඳ-රලව-ෆก-ะาำเ-ๆກຂຄຆ-ຊຌ-ຣລວ-ະາຳຽເ-ໄໆໜ-ໟༀཀ-ཇཉ-ཬྈ-ྌက-ဪဿၐ-ၕၚ-ၝၡၥၦၮ-ၰၵ-ႁႎႠ-ჅჇჍა-ჺჼ-ቈቊ-ቍቐ-ቖቘቚ-ቝበ-ኈኊ-ኍነ-ኰኲ-ኵኸ-ኾዀዂ-ዅወ-ዖዘ-ጐጒ-ጕጘ-ፚᎀ-ᎏᎠ-Ᏽᏸ-ᏽᐁ-ᙬᙯ-ᙿᚁ-ᚚᚠ-ᛪᛮ-ᛸᜀ-ᜑᜟ-ᜱᝀ-ᝑᝠ-ᝬᝮ-ᝰក-ឳៗៜᠠ-ᡸᢀ-ᢨᢪᢰ-ᣵᤀ-ᤞᥐ-ᥭᥰ-ᥴᦀ-ᦫᦰ-ᧉᨀ-ᨖᨠ-ᩔᪧᬅ-ᬳᭅ-ᭌᮃ-ᮠᮮᮯᮺ-ᯥᰀ-ᰣᱍ-ᱏᱚ-ᱽᲀ-ᲈᲐ-ᲺᲽ-Ჿᳩ-ᳬᳮ-ᳳᳵᳶᳺᴀ-ᶿḀ-ἕἘ-Ἕἠ-ὅὈ-Ὅὐ-ὗὙὛὝὟ-ώᾀ-ᾴᾶ-ᾼιῂ-ῄῆ-ῌῐ-ΐῖ-Ίῠ-Ῥῲ-ῴῶ-ῼⁱⁿₐ-ₜℂℇℊ-ℓℕ℘-ℝℤΩℨK-ℹℼ-ℿⅅ-ⅉⅎⅠ-ↈⰀ-ⳤⳫ-ⳮⳲⳳⴀ-ⴥⴧⴭⴰ-ⵧⵯⶀ-ⶖⶠ-ⶦⶨ-ⶮⶰ-ⶶⶸ-ⶾⷀ-ⷆⷈ-ⷎⷐ-ⷖⷘ-ⷞ々-〇〡-〩〱-〵〸-〼ぁ-ゖ゛-ゟァ-ヺー-ヿㄅ-ㄯㄱ-ㆎㆠ-ㆿㇰ-ㇿ㐀-䶿一-ꒌꓐ-ꓽꔀ-ꘌꘐ-ꘟꘪꘫꙀ-ꙮꙿ-ꚝꚠ-ꛯꜗ-ꜟꜢ-ꞈꞋ-ꟊꟐꟑꟓꟕ-ꟙꟲ-ꠁꠃ-ꠅꠇ-ꠊꠌ-ꠢꡀ-ꡳꢂ-ꢳꣲ-ꣷꣻꣽꣾꤊ-ꤥꤰ-ꥆꥠ-ꥼꦄ-ꦲꧏꧠ-ꧤꧦ-ꧯꧺ-ꧾꨀ-ꨨꩀ-ꩂꩄ-ꩋꩠ-ꩶꩺꩾ-ꪯꪱꪵꪶꪹ-ꪽꫀꫂꫛ-ꫝꫠ-ꫪꫲ-ꫴꬁ-ꬆꬉ-ꬎꬑ-ꬖꬠ-ꬦꬨ-ꬮꬰ-ꭚꭜ-ꭩꭰ-ꯢ가-힣ힰ-ퟆퟋ-ퟻ豈-舘並-龎ﬀ-ﬆﬓ-ﬗיִײַ-ﬨשׁ-זּטּ-לּמּנּסּףּפּצּ-ﮱﯓ-ﴽﵐ-ﶏﶒ-ﷇﷰ-ﷻﹰ-ﹴﹶ-ﻼＡ-Ｚａ-ｚｦ-ﾾￂ-ￇￊ-ￏￒ-ￗￚ-ￜ',
    nonASCIIidentifierChars =
      '‌‍·̀-ͯ·҃-֑҇-ׇֽֿׁׂׅׄؐ-ًؚ-٩ٰۖ-ۜ۟-۪ۤۧۨ-ۭ۰-۹ܑܰ-݊ަ-ް߀-߉߫-߽߳ࠖ-࠙ࠛ-ࠣࠥ-ࠧࠩ-࡙࠭-࡛࢘-࢟࣊-ࣣ࣡-ःऺ-़ा-ॏ॑-ॗॢॣ०-९ঁ-ঃ়া-ৄেৈো-্ৗৢৣ০-৯৾ਁ-ਃ਼ਾ-ੂੇੈੋ-੍ੑ੦-ੱੵઁ-ઃ઼ા-ૅે-ૉો-્ૢૣ૦-૯ૺ-૿ଁ-ଃ଼ା-ୄେୈୋ-୍୕-ୗୢୣ୦-୯ஂா-ூெ-ைொ-்ௗ௦-௯ఀ-ఄ఼ా-ౄె-ైొ-్ౕౖౢౣ౦-౯ಁ-ಃ಼ಾ-ೄೆ-ೈೊ-್ೕೖೢೣ೦-೯ೳഀ-ഃ഻഼ാ-ൄെ-ൈൊ-്ൗൢൣ൦-൯ඁ-ඃ්ා-ුූෘ-ෟ෦-෯ෲෳัิ-ฺ็-๎๐-๙ັິ-ຼ່-໎໐-໙༘༙༠-༩༹༵༷༾༿ཱ-྄྆྇ྍ-ྗྙ-ྼ࿆ါ-ှ၀-၉ၖ-ၙၞ-ၠၢ-ၤၧ-ၭၱ-ၴႂ-ႍႏ-ႝ፝-፟፩-፱ᜒ-᜕ᜲ-᜴ᝒᝓᝲᝳ឴-៓៝០-៩᠋-᠍᠏-᠙ᢩᤠ-ᤫᤰ-᤻᥆-᥏᧐-᧚ᨗ-ᨛᩕ-ᩞ᩠-᩿᩼-᪉᪐-᪙᪰-᪽ᪿ-ᫎᬀ-ᬄ᬴-᭄᭐-᭙᭫-᭳ᮀ-ᮂᮡ-ᮭ᮰-᮹᯦-᯳ᰤ-᰷᱀-᱉᱐-᱙᳐-᳔᳒-᳨᳭᳴᳷-᳹᷀-᷿‌‍‿⁀⁔⃐-⃥⃜⃡-⃰⳯-⵿⳱ⷠ-〪ⷿ-゙゚〯・꘠-꘩꙯ꙴ-꙽ꚞꚟ꛰꛱ꠂ꠆ꠋꠣ-ꠧ꠬ꢀꢁꢴ-ꣅ꣐-꣙꣠-꣱ꣿ-꤉ꤦ-꤭ꥇ-꥓ꦀ-ꦃ꦳-꧀꧐-꧙ꧥ꧰-꧹ꨩ-ꨶꩃꩌꩍ꩐-꩙ꩻ-ꩽꪰꪲ-ꪴꪷꪸꪾ꪿꫁ꫫ-ꫯꫵ꫶ꯣ-ꯪ꯬꯭꯰-꯹ﬞ︀-️︠-︯︳︴﹍-﹏０-９＿･';
  const nonASCIIidentifierStart = new RegExp(
      '[' + nonASCIIidentifierStartChars + ']'
    ),
    nonASCIIidentifier = new RegExp(
      '[' + nonASCIIidentifierStartChars + nonASCIIidentifierChars + ']'
    );
  nonASCIIidentifierStartChars = nonASCIIidentifierChars = null;
  const astralIdentifierStartCodes = [
      0, 11, 2, 25, 2, 18, 2, 1, 2, 14, 3, 13, 35, 122, 70, 52, 268, 28, 4, 48,
      48, 31, 14, 29, 6, 37, 11, 29, 3, 35, 5, 7, 2, 4, 43, 157, 19, 35, 5, 35,
      5, 39, 9, 51, 13, 10, 2, 14, 2, 6, 2, 1, 2, 10, 2, 14, 2, 6, 2, 1, 68,
      310, 10, 21, 11, 7, 25, 5, 2, 41, 2, 8, 70, 5, 3, 0, 2, 43, 2, 1, 4, 0, 3,
      22, 11, 22, 10, 30, 66, 18, 2, 1, 11, 21, 11, 25, 71, 55, 7, 1, 65, 0, 16,
      3, 2, 2, 2, 28, 43, 28, 4, 28, 36, 7, 2, 27, 28, 53, 11, 21, 11, 18, 14,
      17, 111, 72, 56, 50, 14, 50, 14, 35, 349, 41, 7, 1, 79, 28, 11, 0, 9, 21,
      43, 17, 47, 20, 28, 22, 13, 52, 58, 1, 3, 0, 14, 44, 33, 24, 27, 35, 30,
      0, 3, 0, 9, 34, 4, 0, 13, 47, 15, 3, 22, 0, 2, 0, 36, 17, 2, 24, 20, 1,
      64, 6, 2, 0, 2, 3, 2, 14, 2, 9, 8, 46, 39, 7, 3, 1, 3, 21, 2, 6, 2, 1, 2,
      4, 4, 0, 19, 0, 13, 4, 159, 52, 19, 3, 21, 2, 31, 47, 21, 1, 2, 0, 185,
      46, 42, 3, 37, 47, 21, 0, 60, 42, 14, 0, 72, 26, 38, 6, 186, 43, 117, 63,
      32, 7, 3, 0, 3, 7, 2, 1, 2, 23, 16, 0, 2, 0, 95, 7, 3, 38, 17, 0, 2, 0,
      29, 0, 11, 39, 8, 0, 22, 0, 12, 45, 20, 0, 19, 72, 264, 8, 2, 36, 18, 0,
      50, 29, 113, 6, 2, 1, 2, 37, 22, 0, 26, 5, 2, 1, 2, 31, 15, 0, 328, 18,
      16, 0, 2, 12, 2, 33, 125, 0, 80, 921, 103, 110, 18, 195, 2637, 96, 16,
      1071, 18, 5, 4026, 582, 8634, 568, 8, 30, 18, 78, 18, 29, 19, 47, 17, 3,
      32, 20, 6, 18, 689, 63, 129, 74, 6, 0, 67, 12, 65, 1, 2, 0, 29, 6135, 9,
      1237, 43, 8, 8936, 3, 2, 6, 2, 1, 2, 290, 16, 0, 30, 2, 3, 0, 15, 3, 9,
      395, 2309, 106, 6, 12, 4, 8, 8, 9, 5991, 84, 2, 70, 2, 1, 3, 0, 3, 1, 3,
      3, 2, 11, 2, 0, 2, 6, 2, 64, 2, 3, 3, 7, 2, 6, 2, 27, 2, 3, 2, 4, 2, 0, 4,
      6, 2, 339, 3, 24, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30,
      2, 24, 2, 7, 1845, 30, 7, 5, 262, 61, 147, 44, 11, 6, 17, 0, 322, 29, 19,
      43, 485, 27, 757, 6, 2, 3, 2, 1, 2, 14, 2, 196, 60, 67, 8, 0, 1205, 3, 2,
      26, 2, 1, 2, 0, 3, 0, 2, 9, 2, 3, 2, 0, 2, 0, 7, 0, 5, 0, 2, 0, 2, 0, 2,
      2, 2, 1, 2, 0, 3, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 1, 2, 0, 3, 3, 2, 6, 2, 3,
      2, 3, 2, 0, 2, 9, 2, 16, 6, 2, 2, 4, 2, 16, 4421, 42719, 33, 4153, 7, 221,
      3, 5761, 15, 7472, 16, 621, 2467, 541, 1507, 4938, 6, 4191
    ],
    astralIdentifierCodes = [
      509, 0, 227, 0, 150, 4, 294, 9, 1368, 2, 2, 1, 6, 3, 41, 2, 5, 0, 166, 1,
      574, 3, 9, 9, 370, 1, 81, 2, 71, 10, 50, 3, 123, 2, 54, 14, 32, 10, 3, 1,
      11, 3, 46, 10, 8, 0, 46, 9, 7, 2, 37, 13, 2, 9, 6, 1, 45, 0, 13, 2, 49,
      13, 9, 3, 2, 11, 83, 11, 7, 0, 3, 0, 158, 11, 6, 9, 7, 3, 56, 1, 2, 6, 3,
      1, 3, 2, 10, 0, 11, 1, 3, 6, 4, 4, 193, 17, 10, 9, 5, 0, 82, 19, 13, 9,
      214, 6, 3, 8, 28, 1, 83, 16, 16, 9, 82, 12, 9, 9, 84, 14, 5, 9, 243, 14,
      166, 9, 71, 5, 2, 1, 3, 3, 2, 0, 2, 1, 13, 9, 120, 6, 3, 6, 4, 0, 29, 9,
      41, 6, 2, 3, 9, 0, 10, 10, 47, 15, 406, 7, 2, 7, 17, 9, 57, 21, 2, 13,
      123, 5, 4, 0, 2, 1, 2, 6, 2, 0, 9, 9, 49, 4, 2, 1, 2, 4, 9, 9, 330, 3, 10,
      1, 2, 0, 49, 6, 4, 4, 14, 9, 5351, 0, 7, 14, 13835, 9, 87, 9, 39, 4, 60,
      6, 26, 9, 1014, 0, 2, 54, 8, 3, 82, 0, 12, 1, 19628, 1, 4706, 45, 3, 22,
      543, 4, 4, 5, 9, 7, 3, 6, 31, 3, 149, 2, 1418, 49, 513, 54, 5, 49, 9, 0,
      15, 0, 23, 4, 2, 14, 1361, 6, 2, 16, 3, 6, 2, 1, 2, 4, 101, 0, 161, 6, 10,
      9, 357, 0, 62, 13, 499, 13, 983, 6, 110, 6, 6, 9, 4759, 9, 787719, 239
    ];
  function isInAstralSet(e, t) {
    let r = 65536;
    for (let s = 0, i = t.length; s < i; s += 2) {
      if (((r += t[s]), r > e)) return !1;
      if (((r += t[s + 1]), r >= e)) return !0;
    }
    return !1;
  }
  function isIdentifierStart(e) {
    return e < 65
      ? 36 === e
      : e <= 90 ||
          (e < 97
            ? 95 === e
            : e <= 122 ||
              (e <= 65535
                ? e >= 170 &&
                  nonASCIIidentifierStart.test(String.fromCharCode(e))
                : isInAstralSet(e, astralIdentifierStartCodes)));
  }
  function isIdentifierChar(e) {
    return e < 48
      ? 36 === e
      : e < 58 ||
          (!(e < 65) &&
            (e <= 90 ||
              (e < 97
                ? 95 === e
                : e <= 122 ||
                  (e <= 65535
                    ? e >= 170 &&
                      nonASCIIidentifier.test(String.fromCharCode(e))
                    : isInAstralSet(e, astralIdentifierStartCodes) ||
                      isInAstralSet(e, astralIdentifierCodes)))));
  }
  const reservedWords$1 = {
      keyword: [
        'break',
        'case',
        'catch',
        'continue',
        'debugger',
        'default',
        'do',
        'else',
        'finally',
        'for',
        'function',
        'if',
        'return',
        'switch',
        'throw',
        'try',
        'var',
        'const',
        'while',
        'with',
        'new',
        'this',
        'super',
        'class',
        'extends',
        'export',
        'import',
        'null',
        'true',
        'false',
        'in',
        'instanceof',
        'typeof',
        'void',
        'delete'
      ],
      strict: [
        'implements',
        'interface',
        'let',
        'package',
        'private',
        'protected',
        'public',
        'static',
        'yield'
      ],
      strictBind: ['eval', 'arguments']
    },
    keywords = new Set(reservedWords$1.keyword),
    reservedWordsStrictSet = new Set(reservedWords$1.strict),
    reservedWordsStrictBindSet = new Set(reservedWords$1.strictBind);
  function isReservedWord(e, t) {
    return (t && 'await' === e) || 'enum' === e;
  }
  function isStrictReservedWord(e, t) {
    return isReservedWord(e, t) || reservedWordsStrictSet.has(e);
  }
  function isStrictBindOnlyReservedWord(e) {
    return reservedWordsStrictBindSet.has(e);
  }
  function isStrictBindReservedWord(e, t) {
    return isStrictReservedWord(e, t) || isStrictBindOnlyReservedWord(e);
  }
  function isKeyword(e) {
    return keywords.has(e);
  }
  function isIteratorStart(e, t, r) {
    return 64 === e && 64 === t && isIdentifierStart(r);
  }
  const reservedWordLikeSet = new Set([
    'break',
    'case',
    'catch',
    'continue',
    'debugger',
    'default',
    'do',
    'else',
    'finally',
    'for',
    'function',
    'if',
    'return',
    'switch',
    'throw',
    'try',
    'var',
    'const',
    'while',
    'with',
    'new',
    'this',
    'super',
    'class',
    'extends',
    'export',
    'import',
    'null',
    'true',
    'false',
    'in',
    'instanceof',
    'typeof',
    'void',
    'delete',
    'implements',
    'interface',
    'let',
    'package',
    'private',
    'protected',
    'public',
    'static',
    'yield',
    'eval',
    'arguments',
    'enum',
    'await'
  ]);
  function canBeReservedWord(e) {
    return reservedWordLikeSet.has(e);
  }
  class Scope {
    constructor(e) {
      (this.flags = 0),
        (this.names = new Map()),
        (this.firstLexicalName = ''),
        (this.flags = e);
    }
  }
  class ScopeHandler {
    constructor(e, t) {
      (this.parser = void 0),
        (this.scopeStack = []),
        (this.inModule = void 0),
        (this.undefinedExports = new Map()),
        (this.parser = e),
        (this.inModule = t);
    }
    get inTopLevel() {
      return (1 & this.currentScope().flags) > 0;
    }
    get inFunction() {
      return (2 & this.currentVarScopeFlags()) > 0;
    }
    get allowSuper() {
      return (16 & this.currentThisScopeFlags()) > 0;
    }
    get allowDirectSuper() {
      return (32 & this.currentThisScopeFlags()) > 0;
    }
    get inClass() {
      return (64 & this.currentThisScopeFlags()) > 0;
    }
    get inClassAndNotInNonArrowFunction() {
      const e = this.currentThisScopeFlags();
      return (64 & e) > 0 && !(2 & e);
    }
    get inStaticBlock() {
      for (let e = this.scopeStack.length - 1; ; e--) {
        const { flags: t } = this.scopeStack[e];
        if (128 & t) return !0;
        if (451 & t) return !1;
      }
    }
    get inNonArrowFunction() {
      return (2 & this.currentThisScopeFlags()) > 0;
    }
    get treatFunctionsAsVar() {
      return this.treatFunctionsAsVarInScope(this.currentScope());
    }
    createScope(e) {
      return new Scope(e);
    }
    enter(e) {
      this.scopeStack.push(this.createScope(e));
    }
    exit() {
      return this.scopeStack.pop().flags;
    }
    treatFunctionsAsVarInScope(e) {
      return !!(130 & e.flags || (!this.parser.inModule && 1 & e.flags));
    }
    declareName(e, t, r) {
      let s = this.currentScope();
      if (8 & t || 16 & t) {
        this.checkRedeclarationInScope(s, e, t, r);
        let i = s.names.get(e) || 0;
        16 & t
          ? (i |= 4)
          : (s.firstLexicalName || (s.firstLexicalName = e), (i |= 2)),
          s.names.set(e, i),
          8 & t && this.maybeExportDefined(s, e);
      } else if (4 & t)
        for (
          let i = this.scopeStack.length - 1;
          i >= 0 &&
          ((s = this.scopeStack[i]),
          this.checkRedeclarationInScope(s, e, t, r),
          s.names.set(e, 1 | (s.names.get(e) || 0)),
          this.maybeExportDefined(s, e),
          !(387 & s.flags));
          --i
        );
      this.parser.inModule && 1 & s.flags && this.undefinedExports.delete(e);
    }
    maybeExportDefined(e, t) {
      this.parser.inModule && 1 & e.flags && this.undefinedExports.delete(t);
    }
    checkRedeclarationInScope(e, t, r, s) {
      this.isRedeclaredInScope(e, t, r) &&
        this.parser.raise(Errors.VarRedeclaration, s, { identifierName: t });
    }
    isRedeclaredInScope(e, t, r) {
      if (!(1 & r)) return !1;
      if (8 & r) return e.names.has(t);
      const s = e.names.get(t);
      return 16 & r
        ? (2 & s) > 0 || (!this.treatFunctionsAsVarInScope(e) && (1 & s) > 0)
        : ((2 & s) > 0 && !(8 & e.flags && e.firstLexicalName === t)) ||
            (!this.treatFunctionsAsVarInScope(e) && (4 & s) > 0);
    }
    checkLocalExport(e) {
      const { name: t } = e;
      this.scopeStack[0].names.has(t) ||
        this.undefinedExports.set(t, e.loc.start);
    }
    currentScope() {
      return this.scopeStack[this.scopeStack.length - 1];
    }
    currentVarScopeFlags() {
      for (let e = this.scopeStack.length - 1; ; e--) {
        const { flags: t } = this.scopeStack[e];
        if (387 & t) return t;
      }
    }
    currentThisScopeFlags() {
      for (let e = this.scopeStack.length - 1; ; e--) {
        const { flags: t } = this.scopeStack[e];
        if (451 & t && !(4 & t)) return t;
      }
    }
  }
  class FlowScope extends Scope {
    constructor(...e) {
      super(...e), (this.declareFunctions = new Set());
    }
  }
  class FlowScopeHandler extends ScopeHandler {
    createScope(e) {
      return new FlowScope(e);
    }
    declareName(e, t, r) {
      const s = this.currentScope();
      if (2048 & t)
        return (
          this.checkRedeclarationInScope(s, e, t, r),
          this.maybeExportDefined(s, e),
          void s.declareFunctions.add(e)
        );
      super.declareName(e, t, r);
    }
    isRedeclaredInScope(e, t, r) {
      if (super.isRedeclaredInScope(e, t, r)) return !0;
      if (2048 & r && !e.declareFunctions.has(t)) {
        const r = e.names.get(t);
        return (4 & r) > 0 || (2 & r) > 0;
      }
      return !1;
    }
    checkLocalExport(e) {
      this.scopeStack[0].declareFunctions.has(e.name) ||
        super.checkLocalExport(e);
    }
  }
  class BaseParser {
    constructor() {
      (this.sawUnambiguousESM = !1), (this.ambiguousScriptDifferentAst = !1);
    }
    hasPlugin(e) {
      if ('string' == typeof e) return this.plugins.has(e);
      {
        const [t, r] = e;
        if (!this.hasPlugin(t)) return !1;
        const s = this.plugins.get(t);
        for (const e of Object.keys(r))
          if ((null == s ? void 0 : s[e]) !== r[e]) return !1;
        return !0;
      }
    }
    getPluginOption(e, t) {
      var r;
      return null == (r = this.plugins.get(e)) ? void 0 : r[t];
    }
  }
  function setTrailingComments(e, t) {
    void 0 === e.trailingComments
      ? (e.trailingComments = t)
      : e.trailingComments.unshift(...t);
  }
  function setLeadingComments(e, t) {
    void 0 === e.leadingComments
      ? (e.leadingComments = t)
      : e.leadingComments.unshift(...t);
  }
  function setInnerComments(e, t) {
    void 0 === e.innerComments
      ? (e.innerComments = t)
      : e.innerComments.unshift(...t);
  }
  function adjustInnerComments(e, t, r) {
    let s = null,
      i = t.length;
    for (; null === s && i > 0; ) s = t[--i];
    null === s || s.start > r.start
      ? setInnerComments(e, r.comments)
      : setTrailingComments(s, r.comments);
  }
  class CommentsParser extends BaseParser {
    addComment(e) {
      this.filename && (e.loc.filename = this.filename);
      const { commentsLen: t } = this.state;
      this.comments.length !== t && (this.comments.length = t),
        this.comments.push(e),
        this.state.commentsLen++;
    }
    processComment(e) {
      const { commentStack: t } = this.state,
        r = t.length;
      if (0 === r) return;
      let s = r - 1;
      const i = t[s];
      i.start === e.end && ((i.leadingNode = e), s--);
      const { start: n } = e;
      for (; s >= 0; s--) {
        const r = t[s],
          i = r.end;
        if (!(i > n)) {
          i === n && (r.trailingNode = e);
          break;
        }
        (r.containingNode = e), this.finalizeComment(r), t.splice(s, 1);
      }
    }
    finalizeComment(e) {
      const { comments: t } = e;
      if (null !== e.leadingNode || null !== e.trailingNode)
        null !== e.leadingNode && setTrailingComments(e.leadingNode, t),
          null !== e.trailingNode && setLeadingComments(e.trailingNode, t);
      else {
        const { containingNode: r, start: s } = e;
        if (44 === this.input.charCodeAt(s - 1))
          switch (r.type) {
            case 'ObjectExpression':
            case 'ObjectPattern':
            case 'RecordExpression':
              adjustInnerComments(r, r.properties, e);
              break;
            case 'CallExpression':
            case 'OptionalCallExpression':
              adjustInnerComments(r, r.arguments, e);
              break;
            case 'FunctionDeclaration':
            case 'FunctionExpression':
            case 'ArrowFunctionExpression':
            case 'ObjectMethod':
            case 'ClassMethod':
            case 'ClassPrivateMethod':
              adjustInnerComments(r, r.params, e);
              break;
            case 'ArrayExpression':
            case 'ArrayPattern':
            case 'TupleExpression':
              adjustInnerComments(r, r.elements, e);
              break;
            case 'ExportNamedDeclaration':
            case 'ImportDeclaration':
              adjustInnerComments(r, r.specifiers, e);
              break;
            default:
              setInnerComments(r, t);
          }
        else setInnerComments(r, t);
      }
    }
    finalizeRemainingComments() {
      const { commentStack: e } = this.state;
      for (let t = e.length - 1; t >= 0; t--) this.finalizeComment(e[t]);
      this.state.commentStack = [];
    }
    resetPreviousNodeTrailingComments(e) {
      const { commentStack: t } = this.state,
        { length: r } = t;
      if (0 === r) return;
      const s = t[r - 1];
      s.leadingNode === e && (s.leadingNode = null);
    }
    resetPreviousIdentifierLeadingComments(e) {
      const { commentStack: t } = this.state,
        { length: r } = t;
      0 !== r &&
        (t[r - 1].trailingNode === e
          ? (t[r - 1].trailingNode = null)
          : r >= 2 &&
            t[r - 2].trailingNode === e &&
            (t[r - 2].trailingNode = null));
    }
    takeSurroundingComments(e, t, r) {
      const { commentStack: s } = this.state,
        i = s.length;
      if (0 === i) return;
      let n = i - 1;
      for (; n >= 0; n--) {
        const i = s[n],
          a = i.end;
        if (i.start === r) i.leadingNode = e;
        else if (a === t) i.trailingNode = e;
        else if (a < t) break;
      }
    }
  }
  const lineBreak = /\r\n|[\r\n\u2028\u2029]/,
    lineBreakG = new RegExp(lineBreak.source, 'g');
  function isNewLine(e) {
    switch (e) {
      case 10:
      case 13:
      case 8232:
      case 8233:
        return !0;
      default:
        return !1;
    }
  }
  function hasNewLine(e, t, r) {
    for (let s = t; s < r; s++) if (isNewLine(e.charCodeAt(s))) return !0;
    return !1;
  }
  const skipWhiteSpace = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g,
    skipWhiteSpaceInLine = /(?:[^\S\n\r\u2028\u2029]|\/\/.*|\/\*.*?\*\/)*/g;
  function isWhitespace(e) {
    switch (e) {
      case 9:
      case 11:
      case 12:
      case 32:
      case 160:
      case 5760:
      case 8192:
      case 8193:
      case 8194:
      case 8195:
      case 8196:
      case 8197:
      case 8198:
      case 8199:
      case 8200:
      case 8201:
      case 8202:
      case 8239:
      case 8287:
      case 12288:
      case 65279:
        return !0;
      default:
        return !1;
    }
  }
  class State {
    constructor() {
      (this.flags = 1024),
        (this.curLine = void 0),
        (this.lineStart = void 0),
        (this.startLoc = void 0),
        (this.endLoc = void 0),
        (this.errors = []),
        (this.potentialArrowAt = -1),
        (this.noArrowAt = []),
        (this.noArrowParamsConversionAt = []),
        (this.topicContext = {
          maxNumOfResolvableTopics: 0,
          maxTopicIndex: null
        }),
        (this.labels = []),
        (this.commentsLen = 0),
        (this.commentStack = []),
        (this.pos = 0),
        (this.type = 139),
        (this.value = null),
        (this.start = 0),
        (this.end = 0),
        (this.lastTokEndLoc = null),
        (this.lastTokStartLoc = null),
        (this.context = [types.brace]),
        (this.firstInvalidTemplateEscapePos = null),
        (this.strictErrors = new Map()),
        (this.tokensLength = 0);
    }
    get strict() {
      return (1 & this.flags) > 0;
    }
    set strict(e) {
      e ? (this.flags |= 1) : (this.flags &= -2);
    }
    init({ strictMode: e, sourceType: t, startLine: r, startColumn: s }) {
      (this.strict = !1 !== e && (!0 === e || 'module' === t)),
        (this.curLine = r),
        (this.lineStart = -s),
        (this.startLoc = this.endLoc = new Position(r, s, 0));
    }
    get maybeInArrowParameters() {
      return (2 & this.flags) > 0;
    }
    set maybeInArrowParameters(e) {
      e ? (this.flags |= 2) : (this.flags &= -3);
    }
    get inType() {
      return (4 & this.flags) > 0;
    }
    set inType(e) {
      e ? (this.flags |= 4) : (this.flags &= -5);
    }
    get noAnonFunctionType() {
      return (8 & this.flags) > 0;
    }
    set noAnonFunctionType(e) {
      e ? (this.flags |= 8) : (this.flags &= -9);
    }
    get hasFlowComment() {
      return (16 & this.flags) > 0;
    }
    set hasFlowComment(e) {
      e ? (this.flags |= 16) : (this.flags &= -17);
    }
    get isAmbientContext() {
      return (32 & this.flags) > 0;
    }
    set isAmbientContext(e) {
      e ? (this.flags |= 32) : (this.flags &= -33);
    }
    get inAbstractClass() {
      return (64 & this.flags) > 0;
    }
    set inAbstractClass(e) {
      e ? (this.flags |= 64) : (this.flags &= -65);
    }
    get inDisallowConditionalTypesContext() {
      return (128 & this.flags) > 0;
    }
    set inDisallowConditionalTypesContext(e) {
      e ? (this.flags |= 128) : (this.flags &= -129);
    }
    get soloAwait() {
      return (256 & this.flags) > 0;
    }
    set soloAwait(e) {
      e ? (this.flags |= 256) : (this.flags &= -257);
    }
    get inFSharpPipelineDirectBody() {
      return (512 & this.flags) > 0;
    }
    set inFSharpPipelineDirectBody(e) {
      e ? (this.flags |= 512) : (this.flags &= -513);
    }
    get canStartJSXElement() {
      return (1024 & this.flags) > 0;
    }
    set canStartJSXElement(e) {
      e ? (this.flags |= 1024) : (this.flags &= -1025);
    }
    get containsEsc() {
      return (2048 & this.flags) > 0;
    }
    set containsEsc(e) {
      e ? (this.flags |= 2048) : (this.flags &= -2049);
    }
    get hasTopLevelAwait() {
      return (4096 & this.flags) > 0;
    }
    set hasTopLevelAwait(e) {
      e ? (this.flags |= 4096) : (this.flags &= -4097);
    }
    curPosition() {
      return new Position(this.curLine, this.pos - this.lineStart, this.pos);
    }
    clone() {
      const e = new State();
      return (
        (e.flags = this.flags),
        (e.curLine = this.curLine),
        (e.lineStart = this.lineStart),
        (e.startLoc = this.startLoc),
        (e.endLoc = this.endLoc),
        (e.errors = this.errors.slice()),
        (e.potentialArrowAt = this.potentialArrowAt),
        (e.noArrowAt = this.noArrowAt.slice()),
        (e.noArrowParamsConversionAt = this.noArrowParamsConversionAt.slice()),
        (e.topicContext = this.topicContext),
        (e.labels = this.labels.slice()),
        (e.commentsLen = this.commentsLen),
        (e.commentStack = this.commentStack.slice()),
        (e.pos = this.pos),
        (e.type = this.type),
        (e.value = this.value),
        (e.start = this.start),
        (e.end = this.end),
        (e.lastTokEndLoc = this.lastTokEndLoc),
        (e.lastTokStartLoc = this.lastTokStartLoc),
        (e.context = this.context.slice()),
        (e.firstInvalidTemplateEscapePos = this.firstInvalidTemplateEscapePos),
        (e.strictErrors = this.strictErrors),
        (e.tokensLength = this.tokensLength),
        e
      );
    }
  }
  var _isDigit = function (e) {
    return e >= 48 && e <= 57;
  };
  const forbiddenNumericSeparatorSiblings = {
      decBinOct: new Set([46, 66, 69, 79, 95, 98, 101, 111]),
      hex: new Set([46, 88, 95, 120])
    },
    isAllowedNumericSeparatorSibling = {
      bin: e => 48 === e || 49 === e,
      oct: e => e >= 48 && e <= 55,
      dec: e => e >= 48 && e <= 57,
      hex: e =>
        (e >= 48 && e <= 57) || (e >= 65 && e <= 70) || (e >= 97 && e <= 102)
    };
  function readStringContents(e, t, r, s, i, n) {
    const a = r,
      o = s,
      c = i;
    let u = '',
      p = null,
      l = r;
    const { length: h } = t;
    for (;;) {
      if (r >= h) {
        n.unterminated(a, o, c), (u += t.slice(l, r));
        break;
      }
      const d = t.charCodeAt(r);
      if (isStringEnd(e, d, t, r)) {
        u += t.slice(l, r);
        break;
      }
      if (92 === d) {
        u += t.slice(l, r);
        const a = readEscapedChar(t, r, s, i, 'template' === e, n);
        null !== a.ch || p
          ? (u += a.ch)
          : (p = { pos: r, lineStart: s, curLine: i }),
          ({ pos: r, lineStart: s, curLine: i } = a),
          (l = r);
      } else
        8232 === d || 8233 === d
          ? (++i, (s = ++r))
          : 10 === d || 13 === d
          ? 'template' === e
            ? ((u += t.slice(l, r) + '\n'),
              ++r,
              13 === d && 10 === t.charCodeAt(r) && ++r,
              ++i,
              (l = s = r))
            : n.unterminated(a, o, c)
          : ++r;
    }
    return {
      pos: r,
      str: u,
      firstInvalidLoc: p,
      lineStart: s,
      curLine: i,
      containsInvalid: !!p
    };
  }
  function isStringEnd(e, t, r, s) {
    return 'template' === e
      ? 96 === t || (36 === t && 123 === r.charCodeAt(s + 1))
      : t === ('double' === e ? 34 : 39);
  }
  function readEscapedChar(e, t, r, s, i, n) {
    const a = !i;
    t++;
    const o = e => ({ pos: t, ch: e, lineStart: r, curLine: s }),
      c = e.charCodeAt(t++);
    switch (c) {
      case 110:
        return o('\n');
      case 114:
        return o('\r');
      case 120: {
        let i;
        return (
          ({ code: i, pos: t } = readHexChar(e, t, r, s, 2, !1, a, n)),
          o(null === i ? null : String.fromCharCode(i))
        );
      }
      case 117: {
        let i;
        return (
          ({ code: i, pos: t } = readCodePoint(e, t, r, s, a, n)),
          o(null === i ? null : String.fromCodePoint(i))
        );
      }
      case 116:
        return o('\t');
      case 98:
        return o('\b');
      case 118:
        return o('\v');
      case 102:
        return o('\f');
      case 13:
        10 === e.charCodeAt(t) && ++t;
      case 10:
        (r = t), ++s;
      case 8232:
      case 8233:
        return o('');
      case 56:
      case 57:
        if (i) return o(null);
        n.strictNumericEscape(t - 1, r, s);
      default:
        if (c >= 48 && c <= 55) {
          const a = t - 1;
          let c = /^[0-7]+/.exec(e.slice(a, t + 2))[0],
            u = parseInt(c, 8);
          u > 255 && ((c = c.slice(0, -1)), (u = parseInt(c, 8))),
            (t += c.length - 1);
          const p = e.charCodeAt(t);
          if ('0' !== c || 56 === p || 57 === p) {
            if (i) return o(null);
            n.strictNumericEscape(a, r, s);
          }
          return o(String.fromCharCode(u));
        }
        return o(String.fromCharCode(c));
    }
  }
  function readHexChar(e, t, r, s, i, n, a, o) {
    const c = t;
    let u;
    return (
      ({ n: u, pos: t } = readInt(e, t, r, s, 16, i, n, !1, o, !a)),
      null === u && (a ? o.invalidEscapeSequence(c, r, s) : (t = c - 1)),
      { code: u, pos: t }
    );
  }
  function readInt(e, t, r, s, i, n, a, o, c, u) {
    const p = t,
      l =
        16 === i
          ? forbiddenNumericSeparatorSiblings.hex
          : forbiddenNumericSeparatorSiblings.decBinOct,
      h =
        16 === i
          ? isAllowedNumericSeparatorSibling.hex
          : 10 === i
          ? isAllowedNumericSeparatorSibling.dec
          : 8 === i
          ? isAllowedNumericSeparatorSibling.oct
          : isAllowedNumericSeparatorSibling.bin;
    let d = !1,
      f = 0;
    for (let p = 0, m = null == n ? 1 / 0 : n; p < m; ++p) {
      const n = e.charCodeAt(t);
      let p;
      if (95 !== n || 'bail' === o) {
        if (
          ((p =
            n >= 97
              ? n - 97 + 10
              : n >= 65
              ? n - 65 + 10
              : _isDigit(n)
              ? n - 48
              : 1 / 0),
          p >= i)
        ) {
          if (p <= 9 && u) return { n: null, pos: t };
          if (p <= 9 && c.invalidDigit(t, r, s, i)) p = 0;
          else {
            if (!a) break;
            (p = 0), (d = !0);
          }
        }
        ++t, (f = f * i + p);
      } else {
        const i = e.charCodeAt(t - 1),
          n = e.charCodeAt(t + 1);
        if (o) {
          if (Number.isNaN(n) || !h(n) || l.has(i) || l.has(n)) {
            if (u) return { n: null, pos: t };
            c.unexpectedNumericSeparator(t, r, s);
          }
        } else {
          if (u) return { n: null, pos: t };
          c.numericSeparatorInEscapeSequence(t, r, s);
        }
        ++t;
      }
    }
    return t === p || (null != n && t - p !== n) || d
      ? { n: null, pos: t }
      : { n: f, pos: t };
  }
  function readCodePoint(e, t, r, s, i, n) {
    let a;
    if (123 === e.charCodeAt(t)) {
      if (
        (++t,
        ({ code: a, pos: t } = readHexChar(
          e,
          t,
          r,
          s,
          e.indexOf('}', t) - t,
          !0,
          i,
          n
        )),
        ++t,
        null !== a && a > 1114111)
      ) {
        if (!i) return { code: null, pos: t };
        n.invalidCodePoint(t, r, s);
      }
    } else ({ code: a, pos: t } = readHexChar(e, t, r, s, 4, !1, i, n));
    return { code: a, pos: t };
  }
  function buildPosition(e, t, r) {
    return new Position(r, e - t, e);
  }
  const VALID_REGEX_FLAGS = new Set([103, 109, 115, 105, 121, 117, 100, 118]);
  class Token {
    constructor(e) {
      (this.type = e.type),
        (this.value = e.value),
        (this.start = e.start),
        (this.end = e.end),
        (this.loc = new SourceLocation(e.startLoc, e.endLoc));
    }
  }
  class Tokenizer extends CommentsParser {
    constructor(e, t) {
      super(),
        (this.isLookahead = void 0),
        (this.tokens = []),
        (this.errorHandlers_readInt = {
          invalidDigit: (e, t, r, s) =>
            !!this.options.errorRecovery &&
            (this.raise(Errors.InvalidDigit, buildPosition(e, t, r), {
              radix: s
            }),
            !0),
          numericSeparatorInEscapeSequence: this.errorBuilder(
            Errors.NumericSeparatorInEscapeSequence
          ),
          unexpectedNumericSeparator: this.errorBuilder(
            Errors.UnexpectedNumericSeparator
          )
        }),
        (this.errorHandlers_readCodePoint = Object.assign(
          {},
          this.errorHandlers_readInt,
          {
            invalidEscapeSequence: this.errorBuilder(
              Errors.InvalidEscapeSequence
            ),
            invalidCodePoint: this.errorBuilder(Errors.InvalidCodePoint)
          }
        )),
        (this.errorHandlers_readStringContents_string = Object.assign(
          {},
          this.errorHandlers_readCodePoint,
          {
            strictNumericEscape: (e, t, r) => {
              this.recordStrictModeErrors(
                Errors.StrictNumericEscape,
                buildPosition(e, t, r)
              );
            },
            unterminated: (e, t, r) => {
              throw this.raise(
                Errors.UnterminatedString,
                buildPosition(e - 1, t, r)
              );
            }
          }
        )),
        (this.errorHandlers_readStringContents_template = Object.assign(
          {},
          this.errorHandlers_readCodePoint,
          {
            strictNumericEscape: this.errorBuilder(Errors.StrictNumericEscape),
            unterminated: (e, t, r) => {
              throw this.raise(
                Errors.UnterminatedTemplate,
                buildPosition(e, t, r)
              );
            }
          }
        )),
        (this.state = new State()),
        this.state.init(e),
        (this.input = t),
        (this.length = t.length),
        (this.comments = []),
        (this.isLookahead = !1);
    }
    pushToken(e) {
      (this.tokens.length = this.state.tokensLength),
        this.tokens.push(e),
        ++this.state.tokensLength;
    }
    next() {
      this.checkKeywordEscapes(),
        this.options.tokens && this.pushToken(new Token(this.state)),
        (this.state.lastTokEndLoc = this.state.endLoc),
        (this.state.lastTokStartLoc = this.state.startLoc),
        this.nextToken();
    }
    eat(e) {
      return !!this.match(e) && (this.next(), !0);
    }
    match(e) {
      return this.state.type === e;
    }
    createLookaheadState(e) {
      return {
        pos: e.pos,
        value: null,
        type: e.type,
        start: e.start,
        end: e.end,
        context: [this.curContext()],
        inType: e.inType,
        startLoc: e.startLoc,
        lastTokEndLoc: e.lastTokEndLoc,
        curLine: e.curLine,
        lineStart: e.lineStart,
        curPosition: e.curPosition
      };
    }
    lookahead() {
      const e = this.state;
      (this.state = this.createLookaheadState(e)),
        (this.isLookahead = !0),
        this.nextToken(),
        (this.isLookahead = !1);
      const t = this.state;
      return (this.state = e), t;
    }
    nextTokenStart() {
      return this.nextTokenStartSince(this.state.pos);
    }
    nextTokenStartSince(e) {
      return (
        (skipWhiteSpace.lastIndex = e),
        skipWhiteSpace.test(this.input) ? skipWhiteSpace.lastIndex : e
      );
    }
    lookaheadCharCode() {
      return this.input.charCodeAt(this.nextTokenStart());
    }
    nextTokenInLineStart() {
      return this.nextTokenInLineStartSince(this.state.pos);
    }
    nextTokenInLineStartSince(e) {
      return (
        (skipWhiteSpaceInLine.lastIndex = e),
        skipWhiteSpaceInLine.test(this.input)
          ? skipWhiteSpaceInLine.lastIndex
          : e
      );
    }
    lookaheadInLineCharCode() {
      return this.input.charCodeAt(this.nextTokenInLineStart());
    }
    codePointAtPos(e) {
      let t = this.input.charCodeAt(e);
      if (55296 == (64512 & t) && ++e < this.input.length) {
        const r = this.input.charCodeAt(e);
        56320 == (64512 & r) && (t = 65536 + ((1023 & t) << 10) + (1023 & r));
      }
      return t;
    }
    setStrict(e) {
      (this.state.strict = e),
        e &&
          (this.state.strictErrors.forEach(([e, t]) => this.raise(e, t)),
          this.state.strictErrors.clear());
    }
    curContext() {
      return this.state.context[this.state.context.length - 1];
    }
    nextToken() {
      this.skipSpace(),
        (this.state.start = this.state.pos),
        this.isLookahead || (this.state.startLoc = this.state.curPosition()),
        this.state.pos >= this.length
          ? this.finishToken(139)
          : this.getTokenFromCode(this.codePointAtPos(this.state.pos));
    }
    skipBlockComment(e) {
      let t;
      this.isLookahead || (t = this.state.curPosition());
      const r = this.state.pos,
        s = this.input.indexOf(e, r + 2);
      if (-1 === s)
        throw this.raise(Errors.UnterminatedComment, this.state.curPosition());
      for (
        this.state.pos = s + e.length, lineBreakG.lastIndex = r + 2;
        lineBreakG.test(this.input) && lineBreakG.lastIndex <= s;

      )
        ++this.state.curLine, (this.state.lineStart = lineBreakG.lastIndex);
      if (this.isLookahead) return;
      const i = {
        type: 'CommentBlock',
        value: this.input.slice(r + 2, s),
        start: r,
        end: s + e.length,
        loc: new SourceLocation(t, this.state.curPosition())
      };
      return this.options.tokens && this.pushToken(i), i;
    }
    skipLineComment(e) {
      const t = this.state.pos;
      let r;
      this.isLookahead || (r = this.state.curPosition());
      let s = this.input.charCodeAt((this.state.pos += e));
      if (this.state.pos < this.length)
        for (; !isNewLine(s) && ++this.state.pos < this.length; )
          s = this.input.charCodeAt(this.state.pos);
      if (this.isLookahead) return;
      const i = this.state.pos,
        n = {
          type: 'CommentLine',
          value: this.input.slice(t + e, i),
          start: t,
          end: i,
          loc: new SourceLocation(r, this.state.curPosition())
        };
      return this.options.tokens && this.pushToken(n), n;
    }
    skipSpace() {
      const e = this.state.pos,
        t = [];
      e: for (; this.state.pos < this.length; ) {
        const r = this.input.charCodeAt(this.state.pos);
        switch (r) {
          case 32:
          case 160:
          case 9:
            ++this.state.pos;
            break;
          case 13:
            10 === this.input.charCodeAt(this.state.pos + 1) &&
              ++this.state.pos;
          case 10:
          case 8232:
          case 8233:
            ++this.state.pos,
              ++this.state.curLine,
              (this.state.lineStart = this.state.pos);
            break;
          case 47:
            switch (this.input.charCodeAt(this.state.pos + 1)) {
              case 42: {
                const e = this.skipBlockComment('*/');
                void 0 !== e &&
                  (this.addComment(e), this.options.attachComment && t.push(e));
                break;
              }
              case 47: {
                const e = this.skipLineComment(2);
                void 0 !== e &&
                  (this.addComment(e), this.options.attachComment && t.push(e));
                break;
              }
              default:
                break e;
            }
            break;
          default:
            if (isWhitespace(r)) ++this.state.pos;
            else if (45 === r && !this.inModule && this.options.annexB) {
              const r = this.state.pos;
              if (
                45 !== this.input.charCodeAt(r + 1) ||
                62 !== this.input.charCodeAt(r + 2) ||
                !(0 === e || this.state.lineStart > e)
              )
                break e;
              {
                const e = this.skipLineComment(3);
                void 0 !== e &&
                  (this.addComment(e), this.options.attachComment && t.push(e));
              }
            } else {
              if (60 !== r || this.inModule || !this.options.annexB) break e;
              {
                const e = this.state.pos;
                if (
                  33 !== this.input.charCodeAt(e + 1) ||
                  45 !== this.input.charCodeAt(e + 2) ||
                  45 !== this.input.charCodeAt(e + 3)
                )
                  break e;
                {
                  const e = this.skipLineComment(4);
                  void 0 !== e &&
                    (this.addComment(e),
                    this.options.attachComment && t.push(e));
                }
              }
            }
        }
      }
      if (t.length > 0) {
        const r = {
          start: e,
          end: this.state.pos,
          comments: t,
          leadingNode: null,
          trailingNode: null,
          containingNode: null
        };
        this.state.commentStack.push(r);
      }
    }
    finishToken(e, t) {
      (this.state.end = this.state.pos),
        (this.state.endLoc = this.state.curPosition());
      const r = this.state.type;
      (this.state.type = e),
        (this.state.value = t),
        this.isLookahead || this.updateContext(r);
    }
    replaceToken(e) {
      (this.state.type = e), this.updateContext();
    }
    readToken_numberSign() {
      if (0 === this.state.pos && this.readToken_interpreter()) return;
      const e = this.state.pos + 1,
        t = this.codePointAtPos(e);
      if (t >= 48 && t <= 57)
        throw this.raise(
          Errors.UnexpectedDigitAfterHash,
          this.state.curPosition()
        );
      if (123 === t || (91 === t && this.hasPlugin('recordAndTuple'))) {
        if (
          (this.expectPlugin('recordAndTuple'),
          'bar' === this.getPluginOption('recordAndTuple', 'syntaxType'))
        )
          throw this.raise(
            123 === t
              ? Errors.RecordExpressionHashIncorrectStartSyntaxType
              : Errors.TupleExpressionHashIncorrectStartSyntaxType,
            this.state.curPosition()
          );
        (this.state.pos += 2),
          123 === t ? this.finishToken(7) : this.finishToken(1);
      } else
        isIdentifierStart(t)
          ? (++this.state.pos, this.finishToken(138, this.readWord1(t)))
          : 92 === t
          ? (++this.state.pos, this.finishToken(138, this.readWord1()))
          : this.finishOp(27, 1);
    }
    readToken_dot() {
      const e = this.input.charCodeAt(this.state.pos + 1);
      e >= 48 && e <= 57
        ? this.readNumber(!0)
        : 46 === e && 46 === this.input.charCodeAt(this.state.pos + 2)
        ? ((this.state.pos += 3), this.finishToken(21))
        : (++this.state.pos, this.finishToken(16));
    }
    readToken_slash() {
      61 === this.input.charCodeAt(this.state.pos + 1)
        ? this.finishOp(31, 2)
        : this.finishOp(56, 1);
    }
    readToken_interpreter() {
      if (0 !== this.state.pos || this.length < 2) return !1;
      let e = this.input.charCodeAt(this.state.pos + 1);
      if (33 !== e) return !1;
      const t = this.state.pos;
      for (
        this.state.pos += 1;
        !isNewLine(e) && ++this.state.pos < this.length;

      )
        e = this.input.charCodeAt(this.state.pos);
      const r = this.input.slice(t + 2, this.state.pos);
      return this.finishToken(28, r), !0;
    }
    readToken_mult_modulo(e) {
      let t = 42 === e ? 55 : 54,
        r = 1,
        s = this.input.charCodeAt(this.state.pos + 1);
      42 === e &&
        42 === s &&
        (r++, (s = this.input.charCodeAt(this.state.pos + 2)), (t = 57)),
        61 !== s || this.state.inType || (r++, (t = 37 === e ? 33 : 30)),
        this.finishOp(t, r);
    }
    readToken_pipe_amp(e) {
      const t = this.input.charCodeAt(this.state.pos + 1);
      if (t !== e) {
        if (124 === e) {
          if (62 === t) return void this.finishOp(39, 2);
          if (this.hasPlugin('recordAndTuple') && 125 === t) {
            if ('bar' !== this.getPluginOption('recordAndTuple', 'syntaxType'))
              throw this.raise(
                Errors.RecordExpressionBarIncorrectEndSyntaxType,
                this.state.curPosition()
              );
            return (this.state.pos += 2), void this.finishToken(9);
          }
          if (this.hasPlugin('recordAndTuple') && 93 === t) {
            if ('bar' !== this.getPluginOption('recordAndTuple', 'syntaxType'))
              throw this.raise(
                Errors.TupleExpressionBarIncorrectEndSyntaxType,
                this.state.curPosition()
              );
            return (this.state.pos += 2), void this.finishToken(4);
          }
        }
        61 !== t ? this.finishOp(124 === e ? 43 : 45, 1) : this.finishOp(30, 2);
      } else
        61 === this.input.charCodeAt(this.state.pos + 2)
          ? this.finishOp(30, 3)
          : this.finishOp(124 === e ? 41 : 42, 2);
    }
    readToken_caret() {
      const e = this.input.charCodeAt(this.state.pos + 1);
      if (61 !== e || this.state.inType)
        if (
          94 === e &&
          this.hasPlugin([
            'pipelineOperator',
            { proposal: 'hack', topicToken: '^^' }
          ])
        ) {
          this.finishOp(37, 2);
          94 === this.input.codePointAt(this.state.pos) && this.unexpected();
        } else this.finishOp(44, 1);
      else this.finishOp(32, 2);
    }
    readToken_atSign() {
      64 === this.input.charCodeAt(this.state.pos + 1) &&
      this.hasPlugin([
        'pipelineOperator',
        { proposal: 'hack', topicToken: '@@' }
      ])
        ? this.finishOp(38, 2)
        : this.finishOp(26, 1);
    }
    readToken_plus_min(e) {
      const t = this.input.charCodeAt(this.state.pos + 1);
      t !== e
        ? 61 === t
          ? this.finishOp(30, 2)
          : this.finishOp(53, 1)
        : this.finishOp(34, 2);
    }
    readToken_lt() {
      const { pos: e } = this.state,
        t = this.input.charCodeAt(e + 1);
      if (60 === t)
        return 61 === this.input.charCodeAt(e + 2)
          ? void this.finishOp(30, 3)
          : void this.finishOp(51, 2);
      61 !== t ? this.finishOp(47, 1) : this.finishOp(49, 2);
    }
    readToken_gt() {
      const { pos: e } = this.state,
        t = this.input.charCodeAt(e + 1);
      if (62 === t) {
        const t = 62 === this.input.charCodeAt(e + 2) ? 3 : 2;
        return 61 === this.input.charCodeAt(e + t)
          ? void this.finishOp(30, t + 1)
          : void this.finishOp(52, t);
      }
      61 !== t ? this.finishOp(48, 1) : this.finishOp(49, 2);
    }
    readToken_eq_excl(e) {
      const t = this.input.charCodeAt(this.state.pos + 1);
      if (61 !== t)
        return 61 === e && 62 === t
          ? ((this.state.pos += 2), void this.finishToken(19))
          : void this.finishOp(61 === e ? 29 : 35, 1);
      this.finishOp(
        46,
        61 === this.input.charCodeAt(this.state.pos + 2) ? 3 : 2
      );
    }
    readToken_question() {
      const e = this.input.charCodeAt(this.state.pos + 1),
        t = this.input.charCodeAt(this.state.pos + 2);
      63 === e
        ? 61 === t
          ? this.finishOp(30, 3)
          : this.finishOp(40, 2)
        : 46 !== e || (t >= 48 && t <= 57)
        ? (++this.state.pos, this.finishToken(17))
        : ((this.state.pos += 2), this.finishToken(18));
    }
    getTokenFromCode(e) {
      switch (e) {
        case 46:
          return void this.readToken_dot();
        case 40:
          return ++this.state.pos, void this.finishToken(10);
        case 41:
          return ++this.state.pos, void this.finishToken(11);
        case 59:
          return ++this.state.pos, void this.finishToken(13);
        case 44:
          return ++this.state.pos, void this.finishToken(12);
        case 91:
          if (
            this.hasPlugin('recordAndTuple') &&
            124 === this.input.charCodeAt(this.state.pos + 1)
          ) {
            if ('bar' !== this.getPluginOption('recordAndTuple', 'syntaxType'))
              throw this.raise(
                Errors.TupleExpressionBarIncorrectStartSyntaxType,
                this.state.curPosition()
              );
            (this.state.pos += 2), this.finishToken(2);
          } else ++this.state.pos, this.finishToken(0);
          return;
        case 93:
          return ++this.state.pos, void this.finishToken(3);
        case 123:
          if (
            this.hasPlugin('recordAndTuple') &&
            124 === this.input.charCodeAt(this.state.pos + 1)
          ) {
            if ('bar' !== this.getPluginOption('recordAndTuple', 'syntaxType'))
              throw this.raise(
                Errors.RecordExpressionBarIncorrectStartSyntaxType,
                this.state.curPosition()
              );
            (this.state.pos += 2), this.finishToken(6);
          } else ++this.state.pos, this.finishToken(5);
          return;
        case 125:
          return ++this.state.pos, void this.finishToken(8);
        case 58:
          return void (this.hasPlugin('functionBind') &&
          58 === this.input.charCodeAt(this.state.pos + 1)
            ? this.finishOp(15, 2)
            : (++this.state.pos, this.finishToken(14)));
        case 63:
          return void this.readToken_question();
        case 96:
          return void this.readTemplateToken();
        case 48: {
          const e = this.input.charCodeAt(this.state.pos + 1);
          if (120 === e || 88 === e) return void this.readRadixNumber(16);
          if (111 === e || 79 === e) return void this.readRadixNumber(8);
          if (98 === e || 66 === e) return void this.readRadixNumber(2);
        }
        case 49:
        case 50:
        case 51:
        case 52:
        case 53:
        case 54:
        case 55:
        case 56:
        case 57:
          return void this.readNumber(!1);
        case 34:
        case 39:
          return void this.readString(e);
        case 47:
          return void this.readToken_slash();
        case 37:
        case 42:
          return void this.readToken_mult_modulo(e);
        case 124:
        case 38:
          return void this.readToken_pipe_amp(e);
        case 94:
          return void this.readToken_caret();
        case 43:
        case 45:
          return void this.readToken_plus_min(e);
        case 60:
          return void this.readToken_lt();
        case 62:
          return void this.readToken_gt();
        case 61:
        case 33:
          return void this.readToken_eq_excl(e);
        case 126:
          return void this.finishOp(36, 1);
        case 64:
          return void this.readToken_atSign();
        case 35:
          return void this.readToken_numberSign();
        case 92:
          return void this.readWord();
        default:
          if (isIdentifierStart(e)) return void this.readWord(e);
      }
      throw this.raise(
        Errors.InvalidOrUnexpectedToken,
        this.state.curPosition(),
        { unexpected: String.fromCodePoint(e) }
      );
    }
    finishOp(e, t) {
      const r = this.input.slice(this.state.pos, this.state.pos + t);
      (this.state.pos += t), this.finishToken(e, r);
    }
    readRegexp() {
      const e = this.state.startLoc,
        t = this.state.start + 1;
      let r,
        s,
        { pos: i } = this.state;
      for (; ; ++i) {
        if (i >= this.length)
          throw this.raise(
            Errors.UnterminatedRegExp,
            createPositionWithColumnOffset(e, 1)
          );
        const t = this.input.charCodeAt(i);
        if (isNewLine(t))
          throw this.raise(
            Errors.UnterminatedRegExp,
            createPositionWithColumnOffset(e, 1)
          );
        if (r) r = !1;
        else {
          if (91 === t) s = !0;
          else if (93 === t && s) s = !1;
          else if (47 === t && !s) break;
          r = 92 === t;
        }
      }
      const n = this.input.slice(t, i);
      ++i;
      let a = '';
      const o = () => createPositionWithColumnOffset(e, i + 2 - t);
      for (; i < this.length; ) {
        const e = this.codePointAtPos(i),
          t = String.fromCharCode(e);
        if (VALID_REGEX_FLAGS.has(e))
          118 === e
            ? a.includes('u') &&
              this.raise(Errors.IncompatibleRegExpUVFlags, o())
            : 117 === e &&
              a.includes('v') &&
              this.raise(Errors.IncompatibleRegExpUVFlags, o()),
            a.includes(t) && this.raise(Errors.DuplicateRegExpFlags, o());
        else {
          if (!isIdentifierChar(e) && 92 !== e) break;
          this.raise(Errors.MalformedRegExpFlags, o());
        }
        ++i, (a += t);
      }
      (this.state.pos = i), this.finishToken(137, { pattern: n, flags: a });
    }
    readInt(e, t, r = !1, s = !0) {
      const { n: i, pos: n } = readInt(
        this.input,
        this.state.pos,
        this.state.lineStart,
        this.state.curLine,
        e,
        t,
        r,
        s,
        this.errorHandlers_readInt,
        !1
      );
      return (this.state.pos = n), i;
    }
    readRadixNumber(e) {
      const t = this.state.curPosition();
      let r = !1;
      this.state.pos += 2;
      const s = this.readInt(e);
      null == s &&
        this.raise(Errors.InvalidDigit, createPositionWithColumnOffset(t, 2), {
          radix: e
        });
      const i = this.input.charCodeAt(this.state.pos);
      if (110 === i) ++this.state.pos, (r = !0);
      else if (109 === i) throw this.raise(Errors.InvalidDecimal, t);
      if (isIdentifierStart(this.codePointAtPos(this.state.pos)))
        throw this.raise(Errors.NumberIdentifier, this.state.curPosition());
      if (r) {
        const e = this.input
          .slice(t.index, this.state.pos)
          .replace(/[_n]/g, '');
        this.finishToken(135, e);
      } else this.finishToken(134, s);
    }
    readNumber(e) {
      const t = this.state.pos,
        r = this.state.curPosition();
      let s = !1,
        i = !1,
        n = !1,
        a = !1,
        o = !1;
      e ||
        null !== this.readInt(10) ||
        this.raise(Errors.InvalidNumber, this.state.curPosition());
      const c = this.state.pos - t >= 2 && 48 === this.input.charCodeAt(t);
      if (c) {
        const e = this.input.slice(t, this.state.pos);
        if (
          (this.recordStrictModeErrors(Errors.StrictOctalLiteral, r),
          !this.state.strict)
        ) {
          const t = e.indexOf('_');
          t > 0 &&
            this.raise(
              Errors.ZeroDigitNumericSeparator,
              createPositionWithColumnOffset(r, t)
            );
        }
        o = c && !/[89]/.test(e);
      }
      let u = this.input.charCodeAt(this.state.pos);
      if (
        (46 !== u ||
          o ||
          (++this.state.pos,
          this.readInt(10),
          (s = !0),
          (u = this.input.charCodeAt(this.state.pos))),
        (69 !== u && 101 !== u) ||
          o ||
          ((u = this.input.charCodeAt(++this.state.pos)),
          (43 !== u && 45 !== u) || ++this.state.pos,
          null === this.readInt(10) &&
            this.raise(Errors.InvalidOrMissingExponent, r),
          (s = !0),
          (a = !0),
          (u = this.input.charCodeAt(this.state.pos))),
        110 === u &&
          ((s || c) && this.raise(Errors.InvalidBigIntLiteral, r),
          ++this.state.pos,
          (i = !0)),
        109 === u &&
          (this.expectPlugin('decimal', this.state.curPosition()),
          (a || c) && this.raise(Errors.InvalidDecimal, r),
          ++this.state.pos,
          (n = !0)),
        isIdentifierStart(this.codePointAtPos(this.state.pos)))
      )
        throw this.raise(Errors.NumberIdentifier, this.state.curPosition());
      const p = this.input.slice(t, this.state.pos).replace(/[_mn]/g, '');
      if (i) return void this.finishToken(135, p);
      if (n) return void this.finishToken(136, p);
      const l = o ? parseInt(p, 8) : parseFloat(p);
      this.finishToken(134, l);
    }
    readCodePoint(e) {
      const { code: t, pos: r } = readCodePoint(
        this.input,
        this.state.pos,
        this.state.lineStart,
        this.state.curLine,
        e,
        this.errorHandlers_readCodePoint
      );
      return (this.state.pos = r), t;
    }
    readString(e) {
      const {
        str: t,
        pos: r,
        curLine: s,
        lineStart: i
      } = readStringContents(
        34 === e ? 'double' : 'single',
        this.input,
        this.state.pos + 1,
        this.state.lineStart,
        this.state.curLine,
        this.errorHandlers_readStringContents_string
      );
      (this.state.pos = r + 1),
        (this.state.lineStart = i),
        (this.state.curLine = s),
        this.finishToken(133, t);
    }
    readTemplateContinuation() {
      this.match(8) || this.unexpected(null, 8),
        this.state.pos--,
        this.readTemplateToken();
    }
    readTemplateToken() {
      const e = this.input[this.state.pos],
        {
          str: t,
          firstInvalidLoc: r,
          pos: s,
          curLine: i,
          lineStart: n
        } = readStringContents(
          'template',
          this.input,
          this.state.pos + 1,
          this.state.lineStart,
          this.state.curLine,
          this.errorHandlers_readStringContents_template
        );
      (this.state.pos = s + 1),
        (this.state.lineStart = n),
        (this.state.curLine = i),
        r &&
          (this.state.firstInvalidTemplateEscapePos = new Position(
            r.curLine,
            r.pos - r.lineStart,
            r.pos
          )),
        96 === this.input.codePointAt(s)
          ? this.finishToken(24, r ? null : e + t + '`')
          : (this.state.pos++, this.finishToken(25, r ? null : e + t + '${'));
    }
    recordStrictModeErrors(e, t) {
      const r = t.index;
      this.state.strict && !this.state.strictErrors.has(r)
        ? this.raise(e, t)
        : this.state.strictErrors.set(r, [e, t]);
    }
    readWord1(e) {
      this.state.containsEsc = !1;
      let t = '';
      const r = this.state.pos;
      let s = this.state.pos;
      for (
        void 0 !== e && (this.state.pos += e <= 65535 ? 1 : 2);
        this.state.pos < this.length;

      ) {
        const e = this.codePointAtPos(this.state.pos);
        if (isIdentifierChar(e)) this.state.pos += e <= 65535 ? 1 : 2;
        else {
          if (92 !== e) break;
          {
            (this.state.containsEsc = !0),
              (t += this.input.slice(s, this.state.pos));
            const e = this.state.curPosition(),
              i = this.state.pos === r ? isIdentifierStart : isIdentifierChar;
            if (117 !== this.input.charCodeAt(++this.state.pos)) {
              this.raise(Errors.MissingUnicodeEscape, this.state.curPosition()),
                (s = this.state.pos - 1);
              continue;
            }
            ++this.state.pos;
            const n = this.readCodePoint(!0);
            null !== n &&
              (i(n) || this.raise(Errors.EscapedCharNotAnIdentifier, e),
              (t += String.fromCodePoint(n))),
              (s = this.state.pos);
          }
        }
      }
      return t + this.input.slice(s, this.state.pos);
    }
    readWord(e) {
      const t = this.readWord1(e),
        r = keywords$1.get(t);
      void 0 !== r
        ? this.finishToken(r, tokenLabelName(r))
        : this.finishToken(132, t);
    }
    checkKeywordEscapes() {
      const { type: e } = this.state;
      tokenIsKeyword(e) &&
        this.state.containsEsc &&
        this.raise(Errors.InvalidEscapedReservedWord, this.state.startLoc, {
          reservedWord: tokenLabelName(e)
        });
    }
    raise(e, t, r = {}) {
      const s = e(t instanceof Position ? t : t.loc.start, r);
      if (!this.options.errorRecovery) throw s;
      return this.isLookahead || this.state.errors.push(s), s;
    }
    raiseOverwrite(e, t, r = {}) {
      const s = t instanceof Position ? t : t.loc.start,
        i = s.index,
        n = this.state.errors;
      for (let t = n.length - 1; t >= 0; t--) {
        const a = n[t];
        if (a.loc.index === i) return (n[t] = e(s, r));
        if (a.loc.index < i) break;
      }
      return this.raise(e, t, r);
    }
    updateContext(e) {}
    unexpected(e, t) {
      throw this.raise(
        Errors.UnexpectedToken,
        null != e ? e : this.state.startLoc,
        { expected: t ? tokenLabelName(t) : null }
      );
    }
    expectPlugin(e, t) {
      if (this.hasPlugin(e)) return !0;
      throw this.raise(
        Errors.MissingPlugin,
        null != t ? t : this.state.startLoc,
        { missingPlugin: [e] }
      );
    }
    expectOnePlugin(e) {
      if (!e.some(e => this.hasPlugin(e)))
        throw this.raise(Errors.MissingOneOfPlugins, this.state.startLoc, {
          missingPlugin: e
        });
    }
    errorBuilder(e) {
      return (t, r, s) => {
        this.raise(e, buildPosition(t, r, s));
      };
    }
  }
  class ClassScope {
    constructor() {
      (this.privateNames = new Set()),
        (this.loneAccessors = new Map()),
        (this.undefinedPrivateNames = new Map());
    }
  }
  class ClassScopeHandler {
    constructor(e) {
      (this.parser = void 0),
        (this.stack = []),
        (this.undefinedPrivateNames = new Map()),
        (this.parser = e);
    }
    current() {
      return this.stack[this.stack.length - 1];
    }
    enter() {
      this.stack.push(new ClassScope());
    }
    exit() {
      const e = this.stack.pop(),
        t = this.current();
      for (const [r, s] of Array.from(e.undefinedPrivateNames))
        t
          ? t.undefinedPrivateNames.has(r) || t.undefinedPrivateNames.set(r, s)
          : this.parser.raise(Errors.InvalidPrivateFieldResolution, s, {
              identifierName: r
            });
    }
    declarePrivateName(e, t, r) {
      const {
        privateNames: s,
        loneAccessors: i,
        undefinedPrivateNames: n
      } = this.current();
      let a = s.has(e);
      if (3 & t) {
        const r = a && i.get(e);
        if (r) {
          (a = (3 & r) === (3 & t) || (4 & r) !== (4 & t)), a || i.delete(e);
        } else a || i.set(e, t);
      }
      a &&
        this.parser.raise(Errors.PrivateNameRedeclaration, r, {
          identifierName: e
        }),
        s.add(e),
        n.delete(e);
    }
    usePrivateName(e, t) {
      let r;
      for (r of this.stack) if (r.privateNames.has(e)) return;
      r
        ? r.undefinedPrivateNames.set(e, t)
        : this.parser.raise(Errors.InvalidPrivateFieldResolution, t, {
            identifierName: e
          });
    }
  }
  class ExpressionScope {
    constructor(e = 0) {
      this.type = e;
    }
    canBeArrowParameterDeclaration() {
      return 2 === this.type || 1 === this.type;
    }
    isCertainlyParameterDeclaration() {
      return 3 === this.type;
    }
  }
  class ArrowHeadParsingScope extends ExpressionScope {
    constructor(e) {
      super(e), (this.declarationErrors = new Map());
    }
    recordDeclarationError(e, t) {
      const r = t.index;
      this.declarationErrors.set(r, [e, t]);
    }
    clearDeclarationError(e) {
      this.declarationErrors.delete(e);
    }
    iterateErrors(e) {
      this.declarationErrors.forEach(e);
    }
  }
  class ExpressionScopeHandler {
    constructor(e) {
      (this.parser = void 0),
        (this.stack = [new ExpressionScope()]),
        (this.parser = e);
    }
    enter(e) {
      this.stack.push(e);
    }
    exit() {
      this.stack.pop();
    }
    recordParameterInitializerError(e, t) {
      const r = t.loc.start,
        { stack: s } = this;
      let i = s.length - 1,
        n = s[i];
      for (; !n.isCertainlyParameterDeclaration(); ) {
        if (!n.canBeArrowParameterDeclaration()) return;
        n.recordDeclarationError(e, r), (n = s[--i]);
      }
      this.parser.raise(e, r);
    }
    recordArrowParameterBindingError(e, t) {
      const { stack: r } = this,
        s = r[r.length - 1],
        i = t.loc.start;
      if (s.isCertainlyParameterDeclaration()) this.parser.raise(e, i);
      else {
        if (!s.canBeArrowParameterDeclaration()) return;
        s.recordDeclarationError(e, i);
      }
    }
    recordAsyncArrowParametersError(e) {
      const { stack: t } = this;
      let r = t.length - 1,
        s = t[r];
      for (; s.canBeArrowParameterDeclaration(); )
        2 === s.type &&
          s.recordDeclarationError(Errors.AwaitBindingIdentifier, e),
          (s = t[--r]);
    }
    validateAsPattern() {
      const { stack: e } = this,
        t = e[e.length - 1];
      t.canBeArrowParameterDeclaration() &&
        t.iterateErrors(([t, r]) => {
          this.parser.raise(t, r);
          let s = e.length - 2,
            i = e[s];
          for (; i.canBeArrowParameterDeclaration(); )
            i.clearDeclarationError(r.index), (i = e[--s]);
        });
    }
  }
  function newParameterDeclarationScope() {
    return new ExpressionScope(3);
  }
  function newArrowHeadScope() {
    return new ArrowHeadParsingScope(1);
  }
  function newAsyncArrowScope() {
    return new ArrowHeadParsingScope(2);
  }
  function newExpressionScope() {
    return new ExpressionScope();
  }
  class ProductionParameterHandler {
    constructor() {
      this.stacks = [];
    }
    enter(e) {
      this.stacks.push(e);
    }
    exit() {
      this.stacks.pop();
    }
    currentFlags() {
      return this.stacks[this.stacks.length - 1];
    }
    get hasAwait() {
      return (2 & this.currentFlags()) > 0;
    }
    get hasYield() {
      return (1 & this.currentFlags()) > 0;
    }
    get hasReturn() {
      return (4 & this.currentFlags()) > 0;
    }
    get hasIn() {
      return (8 & this.currentFlags()) > 0;
    }
  }
  function functionFlags(e, t) {
    return (e ? 2 : 0) | (t ? 1 : 0);
  }
  class UtilParser extends Tokenizer {
    addExtra(e, t, r, s = !0) {
      if (!e) return;
      let { extra: i } = e;
      null == i && ((i = {}), (e.extra = i)),
        s
          ? (i[t] = r)
          : Object.defineProperty(i, t, { enumerable: s, value: r });
    }
    isContextual(e) {
      return this.state.type === e && !this.state.containsEsc;
    }
    isUnparsedContextual(e, t) {
      const r = e + t.length;
      if (this.input.slice(e, r) === t) {
        const e = this.input.charCodeAt(r);
        return !(isIdentifierChar(e) || 55296 == (64512 & e));
      }
      return !1;
    }
    isLookaheadContextual(e) {
      const t = this.nextTokenStart();
      return this.isUnparsedContextual(t, e);
    }
    eatContextual(e) {
      return !!this.isContextual(e) && (this.next(), !0);
    }
    expectContextual(e, t) {
      if (!this.eatContextual(e)) {
        if (null != t) throw this.raise(t, this.state.startLoc);
        this.unexpected(null, e);
      }
    }
    canInsertSemicolon() {
      return this.match(139) || this.match(8) || this.hasPrecedingLineBreak();
    }
    hasPrecedingLineBreak() {
      return hasNewLine(
        this.input,
        this.state.lastTokEndLoc.index,
        this.state.start
      );
    }
    hasFollowingLineBreak() {
      return hasNewLine(this.input, this.state.end, this.nextTokenStart());
    }
    isLineTerminator() {
      return this.eat(13) || this.canInsertSemicolon();
    }
    semicolon(e = !0) {
      (e ? this.isLineTerminator() : this.eat(13)) ||
        this.raise(Errors.MissingSemicolon, this.state.lastTokEndLoc);
    }
    expect(e, t) {
      this.eat(e) || this.unexpected(t, e);
    }
    tryParse(e, t = this.state.clone()) {
      const r = { node: null };
      try {
        const s = e((e = null) => {
          throw ((r.node = e), r);
        });
        if (this.state.errors.length > t.errors.length) {
          const e = this.state;
          return (
            (this.state = t),
            (this.state.tokensLength = e.tokensLength),
            {
              node: s,
              error: e.errors[t.errors.length],
              thrown: !1,
              aborted: !1,
              failState: e
            }
          );
        }
        return {
          node: s,
          error: null,
          thrown: !1,
          aborted: !1,
          failState: null
        };
      } catch (e) {
        const s = this.state;
        if (((this.state = t), e instanceof SyntaxError))
          return {
            node: null,
            error: e,
            thrown: !0,
            aborted: !1,
            failState: s
          };
        if (e === r)
          return {
            node: r.node,
            error: null,
            thrown: !1,
            aborted: !0,
            failState: s
          };
        throw e;
      }
    }
    checkExpressionErrors(e, t) {
      if (!e) return !1;
      const {
        shorthandAssignLoc: r,
        doubleProtoLoc: s,
        privateKeyLoc: i,
        optionalParametersLoc: n
      } = e;
      if (!t) return !!(r || s || n || i);
      null != r && this.raise(Errors.InvalidCoverInitializedName, r),
        null != s && this.raise(Errors.DuplicateProto, s),
        null != i && this.raise(Errors.UnexpectedPrivateField, i),
        null != n && this.unexpected(n);
    }
    isLiteralPropertyName() {
      return tokenIsLiteralPropertyName(this.state.type);
    }
    isPrivateName(e) {
      return 'PrivateName' === e.type;
    }
    getPrivateNameSV(e) {
      return e.id.name;
    }
    hasPropertyAsPrivateName(e) {
      return (
        ('MemberExpression' === e.type ||
          'OptionalMemberExpression' === e.type) &&
        this.isPrivateName(e.property)
      );
    }
    isObjectProperty(e) {
      return 'ObjectProperty' === e.type;
    }
    isObjectMethod(e) {
      return 'ObjectMethod' === e.type;
    }
    initializeScopes(e = 'module' === this.options.sourceType) {
      const t = this.state.labels;
      this.state.labels = [];
      const r = this.exportedIdentifiers;
      this.exportedIdentifiers = new Set();
      const s = this.inModule;
      this.inModule = e;
      const i = this.scope,
        n = this.getScopeHandler();
      this.scope = new n(this, e);
      const a = this.prodParam;
      this.prodParam = new ProductionParameterHandler();
      const o = this.classScope;
      this.classScope = new ClassScopeHandler(this);
      const c = this.expressionScope;
      return (
        (this.expressionScope = new ExpressionScopeHandler(this)),
        () => {
          (this.state.labels = t),
            (this.exportedIdentifiers = r),
            (this.inModule = s),
            (this.scope = i),
            (this.prodParam = a),
            (this.classScope = o),
            (this.expressionScope = c);
        }
      );
    }
    enterInitialScopes() {
      let e = 0;
      this.inModule && (e |= 2), this.scope.enter(1), this.prodParam.enter(e);
    }
    checkDestructuringPrivate(e) {
      const { privateKeyLoc: t } = e;
      null !== t && this.expectPlugin('destructuringPrivate', t);
    }
  }
  class ExpressionErrors {
    constructor() {
      (this.shorthandAssignLoc = null),
        (this.doubleProtoLoc = null),
        (this.privateKeyLoc = null),
        (this.optionalParametersLoc = null);
    }
  }
  class Node {
    constructor(e, t, r) {
      (this.type = ''),
        (this.start = t),
        (this.end = 0),
        (this.loc = new SourceLocation(r)),
        null != e && e.options.ranges && (this.range = [t, 0]),
        null != e && e.filename && (this.loc.filename = e.filename);
    }
  }
  const NodePrototype = Node.prototype;
  function clonePlaceholder(e) {
    return cloneIdentifier(e);
  }
  function cloneIdentifier(e) {
    const {
        type: t,
        start: r,
        end: s,
        loc: i,
        range: n,
        extra: a,
        name: o
      } = e,
      c = Object.create(NodePrototype);
    return (
      (c.type = t),
      (c.start = r),
      (c.end = s),
      (c.loc = i),
      (c.range = n),
      (c.extra = a),
      (c.name = o),
      'Placeholder' === t && (c.expectedNode = e.expectedNode),
      c
    );
  }
  function cloneStringLiteral(e) {
    const { type: t, start: r, end: s, loc: i, range: n, extra: a } = e;
    if ('Placeholder' === t) return clonePlaceholder(e);
    const o = Object.create(NodePrototype);
    return (
      (o.type = t),
      (o.start = r),
      (o.end = s),
      (o.loc = i),
      (o.range = n),
      void 0 !== e.raw ? (o.raw = e.raw) : (o.extra = a),
      (o.value = e.value),
      o
    );
  }
  NodePrototype.__clone = function () {
    const e = new Node(void 0, this.start, this.loc.start),
      t = Object.keys(this);
    for (let r = 0, s = t.length; r < s; r++) {
      const s = t[r];
      'leadingComments' !== s &&
        'trailingComments' !== s &&
        'innerComments' !== s &&
        (e[s] = this[s]);
    }
    return e;
  };
  class NodeUtils extends UtilParser {
    startNode() {
      const e = this.state.startLoc;
      return new Node(this, e.index, e);
    }
    startNodeAt(e) {
      return new Node(this, e.index, e);
    }
    startNodeAtNode(e) {
      return this.startNodeAt(e.loc.start);
    }
    finishNode(e, t) {
      return this.finishNodeAt(e, t, this.state.lastTokEndLoc);
    }
    finishNodeAt(e, t, r) {
      return (
        (e.type = t),
        (e.end = r.index),
        (e.loc.end = r),
        this.options.ranges && (e.range[1] = r.index),
        this.options.attachComment && this.processComment(e),
        e
      );
    }
    resetStartLocation(e, t) {
      (e.start = t.index),
        (e.loc.start = t),
        this.options.ranges && (e.range[0] = t.index);
    }
    resetEndLocation(e, t = this.state.lastTokEndLoc) {
      (e.end = t.index),
        (e.loc.end = t),
        this.options.ranges && (e.range[1] = t.index);
    }
    resetStartLocationFromNode(e, t) {
      this.resetStartLocation(e, t.loc.start);
    }
  }
  const reservedTypes = new Set([
      '_',
      'any',
      'bool',
      'boolean',
      'empty',
      'extends',
      'false',
      'interface',
      'mixed',
      'null',
      'number',
      'static',
      'string',
      'true',
      'typeof',
      'void'
    ]),
    FlowErrors = ParseErrorEnum`flow`({
      AmbiguousConditionalArrow:
        'Ambiguous expression: wrap the arrow functions in parentheses to disambiguate.',
      AmbiguousDeclareModuleKind:
        'Found both `declare module.exports` and `declare export` in the same module. Modules can only have 1 since they are either an ES module or they are a CommonJS module.',
      AssignReservedType: ({ reservedType: e }) =>
        `Cannot overwrite reserved type ${e}.`,
      DeclareClassElement:
        'The `declare` modifier can only appear on class fields.',
      DeclareClassFieldInitializer:
        'Initializers are not allowed in fields with the `declare` modifier.',
      DuplicateDeclareModuleExports:
        'Duplicate `declare module.exports` statement.',
      EnumBooleanMemberNotInitialized: ({ memberName: e, enumName: t }) =>
        `Boolean enum members need to be initialized. Use either \`${e} = true,\` or \`${e} = false,\` in enum \`${t}\`.`,
      EnumDuplicateMemberName: ({ memberName: e, enumName: t }) =>
        `Enum member names need to be unique, but the name \`${e}\` has already been used before in enum \`${t}\`.`,
      EnumInconsistentMemberValues: ({ enumName: e }) =>
        `Enum \`${e}\` has inconsistent member initializers. Either use no initializers, or consistently use literals (either booleans, numbers, or strings) for all member initializers.`,
      EnumInvalidExplicitType: ({ invalidEnumType: e, enumName: t }) =>
        `Enum type \`${e}\` is not valid. Use one of \`boolean\`, \`number\`, \`string\`, or \`symbol\` in enum \`${t}\`.`,
      EnumInvalidExplicitTypeUnknownSupplied: ({ enumName: e }) =>
        `Supplied enum type is not valid. Use one of \`boolean\`, \`number\`, \`string\`, or \`symbol\` in enum \`${e}\`.`,
      EnumInvalidMemberInitializerPrimaryType: ({
        enumName: e,
        memberName: t,
        explicitType: r
      }) =>
        `Enum \`${e}\` has type \`${r}\`, so the initializer of \`${t}\` needs to be a ${r} literal.`,
      EnumInvalidMemberInitializerSymbolType: ({
        enumName: e,
        memberName: t
      }) =>
        `Symbol enum members cannot be initialized. Use \`${t},\` in enum \`${e}\`.`,
      EnumInvalidMemberInitializerUnknownType: ({
        enumName: e,
        memberName: t
      }) =>
        `The enum member initializer for \`${t}\` needs to be a literal (either a boolean, number, or string) in enum \`${e}\`.`,
      EnumInvalidMemberName: ({ enumName: e, memberName: t, suggestion: r }) =>
        `Enum member names cannot start with lowercase 'a' through 'z'. Instead of using \`${t}\`, consider using \`${r}\`, in enum \`${e}\`.`,
      EnumNumberMemberNotInitialized: ({ enumName: e, memberName: t }) =>
        `Number enum members need to be initialized, e.g. \`${t} = 1\` in enum \`${e}\`.`,
      EnumStringMemberInconsistentlyInitialized: ({ enumName: e }) =>
        `String enum members need to consistently either all use initializers, or use no initializers, in enum \`${e}\`.`,
      GetterMayNotHaveThisParam: 'A getter cannot have a `this` parameter.',
      ImportReflectionHasImportType:
        'An `import module` declaration can not use `type` or `typeof` keyword.',
      ImportTypeShorthandOnlyInPureImport:
        'The `type` and `typeof` keywords on named imports can only be used on regular `import` statements. It cannot be used with `import type` or `import typeof` statements.',
      InexactInsideExact:
        'Explicit inexact syntax cannot appear inside an explicit exact object type.',
      InexactInsideNonObject:
        'Explicit inexact syntax cannot appear in class or interface definitions.',
      InexactVariance: 'Explicit inexact syntax cannot have variance.',
      InvalidNonTypeImportInDeclareModule:
        'Imports within a `declare module` body must always be `import type` or `import typeof`.',
      MissingTypeParamDefault:
        'Type parameter declaration needs a default, since a preceding type parameter declaration has a default.',
      NestedDeclareModule:
        '`declare module` cannot be used inside another `declare module`.',
      NestedFlowComment:
        'Cannot have a flow comment inside another flow comment.',
      PatternIsOptional: Object.assign(
        {
          message:
            'A binding pattern parameter cannot be optional in an implementation signature.'
        },
        { reasonCode: 'OptionalBindingPattern' }
      ),
      SetterMayNotHaveThisParam: 'A setter cannot have a `this` parameter.',
      SpreadVariance: 'Spread properties cannot have variance.',
      ThisParamAnnotationRequired:
        'A type annotation is required for the `this` parameter.',
      ThisParamBannedInConstructor:
        "Constructors cannot have a `this` parameter; constructors don't bind `this` like other functions.",
      ThisParamMayNotBeOptional: 'The `this` parameter cannot be optional.',
      ThisParamMustBeFirst:
        'The `this` parameter must be the first function parameter.',
      ThisParamNoDefault: 'The `this` parameter may not have a default value.',
      TypeBeforeInitializer:
        'Type annotations must come before default assignments, e.g. instead of `age = 25: number` use `age: number = 25`.',
      TypeCastInPattern:
        'The type cast expression is expected to be wrapped with parenthesis.',
      UnexpectedExplicitInexactInObject:
        'Explicit inexact syntax must appear at the end of an inexact object.',
      UnexpectedReservedType: ({ reservedType: e }) =>
        `Unexpected reserved type ${e}.`,
      UnexpectedReservedUnderscore:
        '`_` is only allowed as a type argument to call or new.',
      UnexpectedSpaceBetweenModuloChecks:
        'Spaces between `%` and `checks` are not allowed here.',
      UnexpectedSpreadType:
        'Spread operator cannot appear in class or interface definitions.',
      UnexpectedSubtractionOperand:
        'Unexpected token, expected "number" or "bigint".',
      UnexpectedTokenAfterTypeParameter:
        'Expected an arrow function after this type parameter declaration.',
      UnexpectedTypeParameterBeforeAsyncArrowFunction:
        'Type parameters must come after the async keyword, e.g. instead of `<T> async () => {}`, use `async <T>() => {}`.',
      UnsupportedDeclareExportKind: ({
        unsupportedExportKind: e,
        suggestion: t
      }) => `\`declare export ${e}\` is not supported. Use \`${t}\` instead.`,
      UnsupportedStatementInDeclareModule:
        'Only declares and type imports are allowed inside declare module.',
      UnterminatedFlowComment: 'Unterminated flow-comment.'
    });
  function isEsModuleType(e) {
    return (
      'DeclareExportAllDeclaration' === e.type ||
      ('DeclareExportDeclaration' === e.type &&
        (!e.declaration ||
          ('TypeAlias' !== e.declaration.type &&
            'InterfaceDeclaration' !== e.declaration.type)))
    );
  }
  function hasTypeImportKind(e) {
    return 'type' === e.importKind || 'typeof' === e.importKind;
  }
  const exportSuggestions = {
    const: 'declare export var',
    let: 'declare export var',
    type: 'export type',
    interface: 'export interface'
  };
  function partition(e, t) {
    const r = [],
      s = [];
    for (let i = 0; i < e.length; i++) (t(e[i], i, e) ? r : s).push(e[i]);
    return [r, s];
  }
  const FLOW_PRAGMA_REGEX = /\*?\s*@((?:no)?flow)\b/;
  var flow = e =>
    class extends e {
      constructor(...e) {
        super(...e), (this.flowPragma = void 0);
      }
      getScopeHandler() {
        return FlowScopeHandler;
      }
      shouldParseTypes() {
        return (
          this.getPluginOption('flow', 'all') || 'flow' === this.flowPragma
        );
      }
      shouldParseEnums() {
        return !!this.getPluginOption('flow', 'enums');
      }
      finishToken(e, t) {
        133 !== e &&
          13 !== e &&
          28 !== e &&
          void 0 === this.flowPragma &&
          (this.flowPragma = null),
          super.finishToken(e, t);
      }
      addComment(e) {
        if (void 0 === this.flowPragma) {
          const t = FLOW_PRAGMA_REGEX.exec(e.value);
          if (t)
            if ('flow' === t[1]) this.flowPragma = 'flow';
            else {
              if ('noflow' !== t[1]) throw new Error('Unexpected flow pragma');
              this.flowPragma = 'noflow';
            }
          else;
        }
        super.addComment(e);
      }
      flowParseTypeInitialiser(e) {
        const t = this.state.inType;
        (this.state.inType = !0), this.expect(e || 14);
        const r = this.flowParseType();
        return (this.state.inType = t), r;
      }
      flowParsePredicate() {
        const e = this.startNode(),
          t = this.state.startLoc;
        return (
          this.next(),
          this.expectContextual(110),
          this.state.lastTokStartLoc.index > t.index + 1 &&
            this.raise(FlowErrors.UnexpectedSpaceBetweenModuloChecks, t),
          this.eat(10)
            ? ((e.value = super.parseExpression()),
              this.expect(11),
              this.finishNode(e, 'DeclaredPredicate'))
            : this.finishNode(e, 'InferredPredicate')
        );
      }
      flowParseTypeAndPredicateInitialiser() {
        const e = this.state.inType;
        (this.state.inType = !0), this.expect(14);
        let t = null,
          r = null;
        return (
          this.match(54)
            ? ((this.state.inType = e), (r = this.flowParsePredicate()))
            : ((t = this.flowParseType()),
              (this.state.inType = e),
              this.match(54) && (r = this.flowParsePredicate())),
          [t, r]
        );
      }
      flowParseDeclareClass(e) {
        return (
          this.next(),
          this.flowParseInterfaceish(e, !0),
          this.finishNode(e, 'DeclareClass')
        );
      }
      flowParseDeclareFunction(e) {
        this.next();
        const t = (e.id = this.parseIdentifier()),
          r = this.startNode(),
          s = this.startNode();
        this.match(47)
          ? (r.typeParameters = this.flowParseTypeParameterDeclaration())
          : (r.typeParameters = null),
          this.expect(10);
        const i = this.flowParseFunctionTypeParams();
        return (
          (r.params = i.params),
          (r.rest = i.rest),
          (r.this = i._this),
          this.expect(11),
          ([r.returnType, e.predicate] =
            this.flowParseTypeAndPredicateInitialiser()),
          (s.typeAnnotation = this.finishNode(r, 'FunctionTypeAnnotation')),
          (t.typeAnnotation = this.finishNode(s, 'TypeAnnotation')),
          this.resetEndLocation(t),
          this.semicolon(),
          this.scope.declareName(e.id.name, 2048, e.id.loc.start),
          this.finishNode(e, 'DeclareFunction')
        );
      }
      flowParseDeclare(e, t) {
        return this.match(80)
          ? this.flowParseDeclareClass(e)
          : this.match(68)
          ? this.flowParseDeclareFunction(e)
          : this.match(74)
          ? this.flowParseDeclareVariable(e)
          : this.eatContextual(127)
          ? this.match(16)
            ? this.flowParseDeclareModuleExports(e)
            : (t &&
                this.raise(
                  FlowErrors.NestedDeclareModule,
                  this.state.lastTokStartLoc
                ),
              this.flowParseDeclareModule(e))
          : this.isContextual(130)
          ? this.flowParseDeclareTypeAlias(e)
          : this.isContextual(131)
          ? this.flowParseDeclareOpaqueType(e)
          : this.isContextual(129)
          ? this.flowParseDeclareInterface(e)
          : this.match(82)
          ? this.flowParseDeclareExportDeclaration(e, t)
          : void this.unexpected();
      }
      flowParseDeclareVariable(e) {
        return (
          this.next(),
          (e.id = this.flowParseTypeAnnotatableIdentifier(!0)),
          this.scope.declareName(e.id.name, 5, e.id.loc.start),
          this.semicolon(),
          this.finishNode(e, 'DeclareVariable')
        );
      }
      flowParseDeclareModule(e) {
        this.scope.enter(0),
          this.match(133)
            ? (e.id = super.parseExprAtom())
            : (e.id = this.parseIdentifier());
        const t = (e.body = this.startNode()),
          r = (t.body = []);
        for (this.expect(5); !this.match(8); ) {
          let e = this.startNode();
          this.match(83)
            ? (this.next(),
              this.isContextual(130) ||
                this.match(87) ||
                this.raise(
                  FlowErrors.InvalidNonTypeImportInDeclareModule,
                  this.state.lastTokStartLoc
                ),
              super.parseImport(e))
            : (this.expectContextual(
                125,
                FlowErrors.UnsupportedStatementInDeclareModule
              ),
              (e = this.flowParseDeclare(e, !0))),
            r.push(e);
        }
        this.scope.exit(), this.expect(8), this.finishNode(t, 'BlockStatement');
        let s = null,
          i = !1;
        return (
          r.forEach(e => {
            isEsModuleType(e)
              ? ('CommonJS' === s &&
                  this.raise(FlowErrors.AmbiguousDeclareModuleKind, e),
                (s = 'ES'))
              : 'DeclareModuleExports' === e.type &&
                (i && this.raise(FlowErrors.DuplicateDeclareModuleExports, e),
                'ES' === s &&
                  this.raise(FlowErrors.AmbiguousDeclareModuleKind, e),
                (s = 'CommonJS'),
                (i = !0));
          }),
          (e.kind = s || 'CommonJS'),
          this.finishNode(e, 'DeclareModule')
        );
      }
      flowParseDeclareExportDeclaration(e, t) {
        if ((this.expect(82), this.eat(65)))
          return (
            this.match(68) || this.match(80)
              ? (e.declaration = this.flowParseDeclare(this.startNode()))
              : ((e.declaration = this.flowParseType()), this.semicolon()),
            (e.default = !0),
            this.finishNode(e, 'DeclareExportDeclaration')
          );
        if (
          this.match(75) ||
          this.isLet() ||
          ((this.isContextual(130) || this.isContextual(129)) && !t)
        ) {
          const e = this.state.value;
          throw this.raise(
            FlowErrors.UnsupportedDeclareExportKind,
            this.state.startLoc,
            { unsupportedExportKind: e, suggestion: exportSuggestions[e] }
          );
        }
        return this.match(74) ||
          this.match(68) ||
          this.match(80) ||
          this.isContextual(131)
          ? ((e.declaration = this.flowParseDeclare(this.startNode())),
            (e.default = !1),
            this.finishNode(e, 'DeclareExportDeclaration'))
          : this.match(55) ||
            this.match(5) ||
            this.isContextual(129) ||
            this.isContextual(130) ||
            this.isContextual(131)
          ? ('ExportNamedDeclaration' ===
              (e = this.parseExport(e, null)).type &&
              ((e.type = 'ExportDeclaration'),
              (e.default = !1),
              delete e.exportKind),
            (e.type = 'Declare' + e.type),
            e)
          : void this.unexpected();
      }
      flowParseDeclareModuleExports(e) {
        return (
          this.next(),
          this.expectContextual(111),
          (e.typeAnnotation = this.flowParseTypeAnnotation()),
          this.semicolon(),
          this.finishNode(e, 'DeclareModuleExports')
        );
      }
      flowParseDeclareTypeAlias(e) {
        this.next();
        const t = this.flowParseTypeAlias(e);
        return (t.type = 'DeclareTypeAlias'), t;
      }
      flowParseDeclareOpaqueType(e) {
        this.next();
        const t = this.flowParseOpaqueType(e, !0);
        return (t.type = 'DeclareOpaqueType'), t;
      }
      flowParseDeclareInterface(e) {
        return (
          this.next(),
          this.flowParseInterfaceish(e, !1),
          this.finishNode(e, 'DeclareInterface')
        );
      }
      flowParseInterfaceish(e, t) {
        if (
          ((e.id = this.flowParseRestrictedIdentifier(!t, !0)),
          this.scope.declareName(e.id.name, t ? 17 : 8201, e.id.loc.start),
          this.match(47)
            ? (e.typeParameters = this.flowParseTypeParameterDeclaration())
            : (e.typeParameters = null),
          (e.extends = []),
          this.eat(81))
        )
          do {
            e.extends.push(this.flowParseInterfaceExtends());
          } while (!t && this.eat(12));
        if (t) {
          if (((e.implements = []), (e.mixins = []), this.eatContextual(117)))
            do {
              e.mixins.push(this.flowParseInterfaceExtends());
            } while (this.eat(12));
          if (this.eatContextual(113))
            do {
              e.implements.push(this.flowParseInterfaceExtends());
            } while (this.eat(12));
        }
        e.body = this.flowParseObjectType({
          allowStatic: t,
          allowExact: !1,
          allowSpread: !1,
          allowProto: t,
          allowInexact: !1
        });
      }
      flowParseInterfaceExtends() {
        const e = this.startNode();
        return (
          (e.id = this.flowParseQualifiedTypeIdentifier()),
          this.match(47)
            ? (e.typeParameters = this.flowParseTypeParameterInstantiation())
            : (e.typeParameters = null),
          this.finishNode(e, 'InterfaceExtends')
        );
      }
      flowParseInterface(e) {
        return (
          this.flowParseInterfaceish(e, !1),
          this.finishNode(e, 'InterfaceDeclaration')
        );
      }
      checkNotUnderscore(e) {
        '_' === e &&
          this.raise(
            FlowErrors.UnexpectedReservedUnderscore,
            this.state.startLoc
          );
      }
      checkReservedType(e, t, r) {
        reservedTypes.has(e) &&
          this.raise(
            r
              ? FlowErrors.AssignReservedType
              : FlowErrors.UnexpectedReservedType,
            t,
            { reservedType: e }
          );
      }
      flowParseRestrictedIdentifier(e, t) {
        return (
          this.checkReservedType(this.state.value, this.state.startLoc, t),
          this.parseIdentifier(e)
        );
      }
      flowParseTypeAlias(e) {
        return (
          (e.id = this.flowParseRestrictedIdentifier(!1, !0)),
          this.scope.declareName(e.id.name, 8201, e.id.loc.start),
          this.match(47)
            ? (e.typeParameters = this.flowParseTypeParameterDeclaration())
            : (e.typeParameters = null),
          (e.right = this.flowParseTypeInitialiser(29)),
          this.semicolon(),
          this.finishNode(e, 'TypeAlias')
        );
      }
      flowParseOpaqueType(e, t) {
        return (
          this.expectContextual(130),
          (e.id = this.flowParseRestrictedIdentifier(!0, !0)),
          this.scope.declareName(e.id.name, 8201, e.id.loc.start),
          this.match(47)
            ? (e.typeParameters = this.flowParseTypeParameterDeclaration())
            : (e.typeParameters = null),
          (e.supertype = null),
          this.match(14) && (e.supertype = this.flowParseTypeInitialiser(14)),
          (e.impltype = null),
          t || (e.impltype = this.flowParseTypeInitialiser(29)),
          this.semicolon(),
          this.finishNode(e, 'OpaqueType')
        );
      }
      flowParseTypeParameter(e = !1) {
        const t = this.state.startLoc,
          r = this.startNode(),
          s = this.flowParseVariance(),
          i = this.flowParseTypeAnnotatableIdentifier();
        return (
          (r.name = i.name),
          (r.variance = s),
          (r.bound = i.typeAnnotation),
          this.match(29)
            ? (this.eat(29), (r.default = this.flowParseType()))
            : e && this.raise(FlowErrors.MissingTypeParamDefault, t),
          this.finishNode(r, 'TypeParameter')
        );
      }
      flowParseTypeParameterDeclaration() {
        const e = this.state.inType,
          t = this.startNode();
        (t.params = []),
          (this.state.inType = !0),
          this.match(47) || this.match(142) ? this.next() : this.unexpected();
        let r = !1;
        do {
          const e = this.flowParseTypeParameter(r);
          t.params.push(e),
            e.default && (r = !0),
            this.match(48) || this.expect(12);
        } while (!this.match(48));
        return (
          this.expect(48),
          (this.state.inType = e),
          this.finishNode(t, 'TypeParameterDeclaration')
        );
      }
      flowParseTypeParameterInstantiation() {
        const e = this.startNode(),
          t = this.state.inType;
        (e.params = []), (this.state.inType = !0), this.expect(47);
        const r = this.state.noAnonFunctionType;
        for (this.state.noAnonFunctionType = !1; !this.match(48); )
          e.params.push(this.flowParseType()),
            this.match(48) || this.expect(12);
        return (
          (this.state.noAnonFunctionType = r),
          this.expect(48),
          (this.state.inType = t),
          this.finishNode(e, 'TypeParameterInstantiation')
        );
      }
      flowParseTypeParameterInstantiationCallOrNew() {
        const e = this.startNode(),
          t = this.state.inType;
        for (
          e.params = [], this.state.inType = !0, this.expect(47);
          !this.match(48);

        )
          e.params.push(this.flowParseTypeOrImplicitInstantiation()),
            this.match(48) || this.expect(12);
        return (
          this.expect(48),
          (this.state.inType = t),
          this.finishNode(e, 'TypeParameterInstantiation')
        );
      }
      flowParseInterfaceType() {
        const e = this.startNode();
        if ((this.expectContextual(129), (e.extends = []), this.eat(81)))
          do {
            e.extends.push(this.flowParseInterfaceExtends());
          } while (this.eat(12));
        return (
          (e.body = this.flowParseObjectType({
            allowStatic: !1,
            allowExact: !1,
            allowSpread: !1,
            allowProto: !1,
            allowInexact: !1
          })),
          this.finishNode(e, 'InterfaceTypeAnnotation')
        );
      }
      flowParseObjectPropertyKey() {
        return this.match(134) || this.match(133)
          ? super.parseExprAtom()
          : this.parseIdentifier(!0);
      }
      flowParseObjectTypeIndexer(e, t, r) {
        return (
          (e.static = t),
          14 === this.lookahead().type
            ? ((e.id = this.flowParseObjectPropertyKey()),
              (e.key = this.flowParseTypeInitialiser()))
            : ((e.id = null), (e.key = this.flowParseType())),
          this.expect(3),
          (e.value = this.flowParseTypeInitialiser()),
          (e.variance = r),
          this.finishNode(e, 'ObjectTypeIndexer')
        );
      }
      flowParseObjectTypeInternalSlot(e, t) {
        return (
          (e.static = t),
          (e.id = this.flowParseObjectPropertyKey()),
          this.expect(3),
          this.expect(3),
          this.match(47) || this.match(10)
            ? ((e.method = !0),
              (e.optional = !1),
              (e.value = this.flowParseObjectTypeMethodish(
                this.startNodeAt(e.loc.start)
              )))
            : ((e.method = !1),
              this.eat(17) && (e.optional = !0),
              (e.value = this.flowParseTypeInitialiser())),
          this.finishNode(e, 'ObjectTypeInternalSlot')
        );
      }
      flowParseObjectTypeMethodish(e) {
        for (
          e.params = [],
            e.rest = null,
            e.typeParameters = null,
            e.this = null,
            this.match(47) &&
              (e.typeParameters = this.flowParseTypeParameterDeclaration()),
            this.expect(10),
            this.match(78) &&
              ((e.this = this.flowParseFunctionTypeParam(!0)),
              (e.this.name = null),
              this.match(11) || this.expect(12));
          !this.match(11) && !this.match(21);

        )
          e.params.push(this.flowParseFunctionTypeParam(!1)),
            this.match(11) || this.expect(12);
        return (
          this.eat(21) && (e.rest = this.flowParseFunctionTypeParam(!1)),
          this.expect(11),
          (e.returnType = this.flowParseTypeInitialiser()),
          this.finishNode(e, 'FunctionTypeAnnotation')
        );
      }
      flowParseObjectTypeCallProperty(e, t) {
        const r = this.startNode();
        return (
          (e.static = t),
          (e.value = this.flowParseObjectTypeMethodish(r)),
          this.finishNode(e, 'ObjectTypeCallProperty')
        );
      }
      flowParseObjectType({
        allowStatic: e,
        allowExact: t,
        allowSpread: r,
        allowProto: s,
        allowInexact: i
      }) {
        const n = this.state.inType;
        this.state.inType = !0;
        const a = this.startNode();
        let o, c;
        (a.callProperties = []),
          (a.properties = []),
          (a.indexers = []),
          (a.internalSlots = []);
        let u = !1;
        for (
          t && this.match(6)
            ? (this.expect(6), (o = 9), (c = !0))
            : (this.expect(5), (o = 8), (c = !1)),
            a.exact = c;
          !this.match(o);

        ) {
          let t = !1,
            n = null,
            o = null;
          const p = this.startNode();
          if (s && this.isContextual(118)) {
            const t = this.lookahead();
            14 !== t.type &&
              17 !== t.type &&
              (this.next(), (n = this.state.startLoc), (e = !1));
          }
          if (e && this.isContextual(106)) {
            const e = this.lookahead();
            14 !== e.type && 17 !== e.type && (this.next(), (t = !0));
          }
          const l = this.flowParseVariance();
          if (this.eat(0))
            null != n && this.unexpected(n),
              this.eat(0)
                ? (l && this.unexpected(l.loc.start),
                  a.internalSlots.push(
                    this.flowParseObjectTypeInternalSlot(p, t)
                  ))
                : a.indexers.push(this.flowParseObjectTypeIndexer(p, t, l));
          else if (this.match(10) || this.match(47))
            null != n && this.unexpected(n),
              l && this.unexpected(l.loc.start),
              a.callProperties.push(this.flowParseObjectTypeCallProperty(p, t));
          else {
            let e = 'init';
            if (this.isContextual(99) || this.isContextual(104)) {
              tokenIsLiteralPropertyName(this.lookahead().type) &&
                ((e = this.state.value), this.next());
            }
            const s = this.flowParseObjectTypeProperty(
              p,
              t,
              n,
              l,
              e,
              r,
              null != i ? i : !c
            );
            null === s
              ? ((u = !0), (o = this.state.lastTokStartLoc))
              : a.properties.push(s);
          }
          this.flowObjectTypeSemicolon(),
            !o ||
              this.match(8) ||
              this.match(9) ||
              this.raise(FlowErrors.UnexpectedExplicitInexactInObject, o);
        }
        this.expect(o), r && (a.inexact = u);
        const p = this.finishNode(a, 'ObjectTypeAnnotation');
        return (this.state.inType = n), p;
      }
      flowParseObjectTypeProperty(e, t, r, s, i, n, a) {
        if (this.eat(21)) {
          return this.match(12) ||
            this.match(13) ||
            this.match(8) ||
            this.match(9)
            ? (n
                ? a ||
                  this.raise(
                    FlowErrors.InexactInsideExact,
                    this.state.lastTokStartLoc
                  )
                : this.raise(
                    FlowErrors.InexactInsideNonObject,
                    this.state.lastTokStartLoc
                  ),
              s && this.raise(FlowErrors.InexactVariance, s),
              null)
            : (n ||
                this.raise(
                  FlowErrors.UnexpectedSpreadType,
                  this.state.lastTokStartLoc
                ),
              null != r && this.unexpected(r),
              s && this.raise(FlowErrors.SpreadVariance, s),
              (e.argument = this.flowParseType()),
              this.finishNode(e, 'ObjectTypeSpreadProperty'));
        }
        {
          (e.key = this.flowParseObjectPropertyKey()),
            (e.static = t),
            (e.proto = null != r),
            (e.kind = i);
          let a = !1;
          return (
            this.match(47) || this.match(10)
              ? ((e.method = !0),
                null != r && this.unexpected(r),
                s && this.unexpected(s.loc.start),
                (e.value = this.flowParseObjectTypeMethodish(
                  this.startNodeAt(e.loc.start)
                )),
                ('get' !== i && 'set' !== i) ||
                  this.flowCheckGetterSetterParams(e),
                !n &&
                  'constructor' === e.key.name &&
                  e.value.this &&
                  this.raise(
                    FlowErrors.ThisParamBannedInConstructor,
                    e.value.this
                  ))
              : ('init' !== i && this.unexpected(),
                (e.method = !1),
                this.eat(17) && (a = !0),
                (e.value = this.flowParseTypeInitialiser()),
                (e.variance = s)),
            (e.optional = a),
            this.finishNode(e, 'ObjectTypeProperty')
          );
        }
      }
      flowCheckGetterSetterParams(e) {
        const t = 'get' === e.kind ? 0 : 1,
          r = e.value.params.length + (e.value.rest ? 1 : 0);
        e.value.this &&
          this.raise(
            'get' === e.kind
              ? FlowErrors.GetterMayNotHaveThisParam
              : FlowErrors.SetterMayNotHaveThisParam,
            e.value.this
          ),
          r !== t &&
            this.raise(
              'get' === e.kind ? Errors.BadGetterArity : Errors.BadSetterArity,
              e
            ),
          'set' === e.kind &&
            e.value.rest &&
            this.raise(Errors.BadSetterRestParameter, e);
      }
      flowObjectTypeSemicolon() {
        this.eat(13) ||
          this.eat(12) ||
          this.match(8) ||
          this.match(9) ||
          this.unexpected();
      }
      flowParseQualifiedTypeIdentifier(e, t) {
        null != e || (e = this.state.startLoc);
        let r = t || this.flowParseRestrictedIdentifier(!0);
        for (; this.eat(16); ) {
          const t = this.startNodeAt(e);
          (t.qualification = r),
            (t.id = this.flowParseRestrictedIdentifier(!0)),
            (r = this.finishNode(t, 'QualifiedTypeIdentifier'));
        }
        return r;
      }
      flowParseGenericType(e, t) {
        const r = this.startNodeAt(e);
        return (
          (r.typeParameters = null),
          (r.id = this.flowParseQualifiedTypeIdentifier(e, t)),
          this.match(47) &&
            (r.typeParameters = this.flowParseTypeParameterInstantiation()),
          this.finishNode(r, 'GenericTypeAnnotation')
        );
      }
      flowParseTypeofType() {
        const e = this.startNode();
        return (
          this.expect(87),
          (e.argument = this.flowParsePrimaryType()),
          this.finishNode(e, 'TypeofTypeAnnotation')
        );
      }
      flowParseTupleType() {
        const e = this.startNode();
        for (
          e.types = [], this.expect(0);
          this.state.pos < this.length &&
          !this.match(3) &&
          (e.types.push(this.flowParseType()), !this.match(3));

        )
          this.expect(12);
        return this.expect(3), this.finishNode(e, 'TupleTypeAnnotation');
      }
      flowParseFunctionTypeParam(e) {
        let t = null,
          r = !1,
          s = null;
        const i = this.startNode(),
          n = this.lookahead(),
          a = 78 === this.state.type;
        return (
          14 === n.type || 17 === n.type
            ? (a && !e && this.raise(FlowErrors.ThisParamMustBeFirst, i),
              (t = this.parseIdentifier(a)),
              this.eat(17) &&
                ((r = !0),
                a && this.raise(FlowErrors.ThisParamMayNotBeOptional, i)),
              (s = this.flowParseTypeInitialiser()))
            : (s = this.flowParseType()),
          (i.name = t),
          (i.optional = r),
          (i.typeAnnotation = s),
          this.finishNode(i, 'FunctionTypeParam')
        );
      }
      reinterpretTypeAsFunctionTypeParam(e) {
        const t = this.startNodeAt(e.loc.start);
        return (
          (t.name = null),
          (t.optional = !1),
          (t.typeAnnotation = e),
          this.finishNode(t, 'FunctionTypeParam')
        );
      }
      flowParseFunctionTypeParams(e = []) {
        let t = null,
          r = null;
        for (
          this.match(78) &&
          ((r = this.flowParseFunctionTypeParam(!0)),
          (r.name = null),
          this.match(11) || this.expect(12));
          !this.match(11) && !this.match(21);

        )
          e.push(this.flowParseFunctionTypeParam(!1)),
            this.match(11) || this.expect(12);
        return (
          this.eat(21) && (t = this.flowParseFunctionTypeParam(!1)),
          { params: e, rest: t, _this: r }
        );
      }
      flowIdentToTypeAnnotation(e, t, r) {
        switch (r.name) {
          case 'any':
            return this.finishNode(t, 'AnyTypeAnnotation');
          case 'bool':
          case 'boolean':
            return this.finishNode(t, 'BooleanTypeAnnotation');
          case 'mixed':
            return this.finishNode(t, 'MixedTypeAnnotation');
          case 'empty':
            return this.finishNode(t, 'EmptyTypeAnnotation');
          case 'number':
            return this.finishNode(t, 'NumberTypeAnnotation');
          case 'string':
            return this.finishNode(t, 'StringTypeAnnotation');
          case 'symbol':
            return this.finishNode(t, 'SymbolTypeAnnotation');
          default:
            return (
              this.checkNotUnderscore(r.name), this.flowParseGenericType(e, r)
            );
        }
      }
      flowParsePrimaryType() {
        const e = this.state.startLoc,
          t = this.startNode();
        let r,
          s,
          i = !1;
        const n = this.state.noAnonFunctionType;
        switch (this.state.type) {
          case 5:
            return this.flowParseObjectType({
              allowStatic: !1,
              allowExact: !1,
              allowSpread: !0,
              allowProto: !1,
              allowInexact: !0
            });
          case 6:
            return this.flowParseObjectType({
              allowStatic: !1,
              allowExact: !0,
              allowSpread: !0,
              allowProto: !1,
              allowInexact: !1
            });
          case 0:
            return (
              (this.state.noAnonFunctionType = !1),
              (s = this.flowParseTupleType()),
              (this.state.noAnonFunctionType = n),
              s
            );
          case 47: {
            const e = this.startNode();
            return (
              (e.typeParameters = this.flowParseTypeParameterDeclaration()),
              this.expect(10),
              (r = this.flowParseFunctionTypeParams()),
              (e.params = r.params),
              (e.rest = r.rest),
              (e.this = r._this),
              this.expect(11),
              this.expect(19),
              (e.returnType = this.flowParseType()),
              this.finishNode(e, 'FunctionTypeAnnotation')
            );
          }
          case 10: {
            const e = this.startNode();
            if ((this.next(), !this.match(11) && !this.match(21)))
              if (tokenIsIdentifier(this.state.type) || this.match(78)) {
                const e = this.lookahead().type;
                i = 17 !== e && 14 !== e;
              } else i = !0;
            if (i) {
              if (
                ((this.state.noAnonFunctionType = !1),
                (s = this.flowParseType()),
                (this.state.noAnonFunctionType = n),
                this.state.noAnonFunctionType ||
                  !(
                    this.match(12) ||
                    (this.match(11) && 19 === this.lookahead().type)
                  ))
              )
                return this.expect(11), s;
              this.eat(12);
            }
            return (
              (r = s
                ? this.flowParseFunctionTypeParams([
                    this.reinterpretTypeAsFunctionTypeParam(s)
                  ])
                : this.flowParseFunctionTypeParams()),
              (e.params = r.params),
              (e.rest = r.rest),
              (e.this = r._this),
              this.expect(11),
              this.expect(19),
              (e.returnType = this.flowParseType()),
              (e.typeParameters = null),
              this.finishNode(e, 'FunctionTypeAnnotation')
            );
          }
          case 133:
            return this.parseLiteral(
              this.state.value,
              'StringLiteralTypeAnnotation'
            );
          case 85:
          case 86:
            return (
              (t.value = this.match(85)),
              this.next(),
              this.finishNode(t, 'BooleanLiteralTypeAnnotation')
            );
          case 53:
            if ('-' === this.state.value) {
              if ((this.next(), this.match(134)))
                return this.parseLiteralAtNode(
                  -this.state.value,
                  'NumberLiteralTypeAnnotation',
                  t
                );
              if (this.match(135))
                return this.parseLiteralAtNode(
                  -this.state.value,
                  'BigIntLiteralTypeAnnotation',
                  t
                );
              throw this.raise(
                FlowErrors.UnexpectedSubtractionOperand,
                this.state.startLoc
              );
            }
            return void this.unexpected();
          case 134:
            return this.parseLiteral(
              this.state.value,
              'NumberLiteralTypeAnnotation'
            );
          case 135:
            return this.parseLiteral(
              this.state.value,
              'BigIntLiteralTypeAnnotation'
            );
          case 88:
            return this.next(), this.finishNode(t, 'VoidTypeAnnotation');
          case 84:
            return this.next(), this.finishNode(t, 'NullLiteralTypeAnnotation');
          case 78:
            return this.next(), this.finishNode(t, 'ThisTypeAnnotation');
          case 55:
            return this.next(), this.finishNode(t, 'ExistsTypeAnnotation');
          case 87:
            return this.flowParseTypeofType();
          default:
            if (tokenIsKeyword(this.state.type)) {
              const e = tokenLabelName(this.state.type);
              return this.next(), super.createIdentifier(t, e);
            }
            if (tokenIsIdentifier(this.state.type))
              return this.isContextual(129)
                ? this.flowParseInterfaceType()
                : this.flowIdentToTypeAnnotation(e, t, this.parseIdentifier());
        }
        this.unexpected();
      }
      flowParsePostfixType() {
        const e = this.state.startLoc;
        let t = this.flowParsePrimaryType(),
          r = !1;
        for (
          ;
          (this.match(0) || this.match(18)) && !this.canInsertSemicolon();

        ) {
          const s = this.startNodeAt(e),
            i = this.eat(18);
          (r = r || i),
            this.expect(0),
            !i && this.match(3)
              ? ((s.elementType = t),
                this.next(),
                (t = this.finishNode(s, 'ArrayTypeAnnotation')))
              : ((s.objectType = t),
                (s.indexType = this.flowParseType()),
                this.expect(3),
                r
                  ? ((s.optional = i),
                    (t = this.finishNode(s, 'OptionalIndexedAccessType')))
                  : (t = this.finishNode(s, 'IndexedAccessType')));
        }
        return t;
      }
      flowParsePrefixType() {
        const e = this.startNode();
        return this.eat(17)
          ? ((e.typeAnnotation = this.flowParsePrefixType()),
            this.finishNode(e, 'NullableTypeAnnotation'))
          : this.flowParsePostfixType();
      }
      flowParseAnonFunctionWithoutParens() {
        const e = this.flowParsePrefixType();
        if (!this.state.noAnonFunctionType && this.eat(19)) {
          const t = this.startNodeAt(e.loc.start);
          return (
            (t.params = [this.reinterpretTypeAsFunctionTypeParam(e)]),
            (t.rest = null),
            (t.this = null),
            (t.returnType = this.flowParseType()),
            (t.typeParameters = null),
            this.finishNode(t, 'FunctionTypeAnnotation')
          );
        }
        return e;
      }
      flowParseIntersectionType() {
        const e = this.startNode();
        this.eat(45);
        const t = this.flowParseAnonFunctionWithoutParens();
        for (e.types = [t]; this.eat(45); )
          e.types.push(this.flowParseAnonFunctionWithoutParens());
        return 1 === e.types.length
          ? t
          : this.finishNode(e, 'IntersectionTypeAnnotation');
      }
      flowParseUnionType() {
        const e = this.startNode();
        this.eat(43);
        const t = this.flowParseIntersectionType();
        for (e.types = [t]; this.eat(43); )
          e.types.push(this.flowParseIntersectionType());
        return 1 === e.types.length
          ? t
          : this.finishNode(e, 'UnionTypeAnnotation');
      }
      flowParseType() {
        const e = this.state.inType;
        this.state.inType = !0;
        const t = this.flowParseUnionType();
        return (this.state.inType = e), t;
      }
      flowParseTypeOrImplicitInstantiation() {
        if (132 === this.state.type && '_' === this.state.value) {
          const e = this.state.startLoc,
            t = this.parseIdentifier();
          return this.flowParseGenericType(e, t);
        }
        return this.flowParseType();
      }
      flowParseTypeAnnotation() {
        const e = this.startNode();
        return (
          (e.typeAnnotation = this.flowParseTypeInitialiser()),
          this.finishNode(e, 'TypeAnnotation')
        );
      }
      flowParseTypeAnnotatableIdentifier(e) {
        const t = e
          ? this.parseIdentifier()
          : this.flowParseRestrictedIdentifier();
        return (
          this.match(14) &&
            ((t.typeAnnotation = this.flowParseTypeAnnotation()),
            this.resetEndLocation(t)),
          t
        );
      }
      typeCastToParameter(e) {
        return (
          (e.expression.typeAnnotation = e.typeAnnotation),
          this.resetEndLocation(e.expression, e.typeAnnotation.loc.end),
          e.expression
        );
      }
      flowParseVariance() {
        let e = null;
        return this.match(53)
          ? ((e = this.startNode()),
            '+' === this.state.value ? (e.kind = 'plus') : (e.kind = 'minus'),
            this.next(),
            this.finishNode(e, 'Variance'))
          : e;
      }
      parseFunctionBody(e, t, r = !1) {
        t
          ? this.forwardNoArrowParamsConversionAt(e, () =>
              super.parseFunctionBody(e, !0, r)
            )
          : super.parseFunctionBody(e, !1, r);
      }
      parseFunctionBodyAndFinish(e, t, r = !1) {
        if (this.match(14)) {
          const t = this.startNode();
          ([t.typeAnnotation, e.predicate] =
            this.flowParseTypeAndPredicateInitialiser()),
            (e.returnType = t.typeAnnotation
              ? this.finishNode(t, 'TypeAnnotation')
              : null);
        }
        return super.parseFunctionBodyAndFinish(e, t, r);
      }
      parseStatementLike(e) {
        if (this.state.strict && this.isContextual(129)) {
          if (tokenIsKeywordOrIdentifier(this.lookahead().type)) {
            const e = this.startNode();
            return this.next(), this.flowParseInterface(e);
          }
        } else if (this.shouldParseEnums() && this.isContextual(126)) {
          const e = this.startNode();
          return this.next(), this.flowParseEnumDeclaration(e);
        }
        const t = super.parseStatementLike(e);
        return (
          void 0 !== this.flowPragma ||
            this.isValidDirective(t) ||
            (this.flowPragma = null),
          t
        );
      }
      parseExpressionStatement(e, t, r) {
        if ('Identifier' === t.type)
          if ('declare' === t.name) {
            if (
              this.match(80) ||
              tokenIsIdentifier(this.state.type) ||
              this.match(68) ||
              this.match(74) ||
              this.match(82)
            )
              return this.flowParseDeclare(e);
          } else if (tokenIsIdentifier(this.state.type)) {
            if ('interface' === t.name) return this.flowParseInterface(e);
            if ('type' === t.name) return this.flowParseTypeAlias(e);
            if ('opaque' === t.name) return this.flowParseOpaqueType(e, !1);
          }
        return super.parseExpressionStatement(e, t, r);
      }
      shouldParseExportDeclaration() {
        const { type: e } = this.state;
        return tokenIsFlowInterfaceOrTypeOrOpaque(e) ||
          (this.shouldParseEnums() && 126 === e)
          ? !this.state.containsEsc
          : super.shouldParseExportDeclaration();
      }
      isExportDefaultSpecifier() {
        const { type: e } = this.state;
        return tokenIsFlowInterfaceOrTypeOrOpaque(e) ||
          (this.shouldParseEnums() && 126 === e)
          ? this.state.containsEsc
          : super.isExportDefaultSpecifier();
      }
      parseExportDefaultExpression() {
        if (this.shouldParseEnums() && this.isContextual(126)) {
          const e = this.startNode();
          return this.next(), this.flowParseEnumDeclaration(e);
        }
        return super.parseExportDefaultExpression();
      }
      parseConditional(e, t, r) {
        if (!this.match(17)) return e;
        if (this.state.maybeInArrowParameters) {
          const t = this.lookaheadCharCode();
          if (44 === t || 61 === t || 58 === t || 41 === t)
            return this.setOptionalParametersError(r), e;
        }
        this.expect(17);
        const s = this.state.clone(),
          i = this.state.noArrowAt,
          n = this.startNodeAt(t);
        let { consequent: a, failed: o } = this.tryParseConditionalConsequent(),
          [c, u] = this.getArrowLikeExpressions(a);
        if (o || u.length > 0) {
          const e = [...i];
          if (u.length > 0) {
            (this.state = s), (this.state.noArrowAt = e);
            for (let t = 0; t < u.length; t++) e.push(u[t].start);
            ({ consequent: a, failed: o } =
              this.tryParseConditionalConsequent()),
              ([c, u] = this.getArrowLikeExpressions(a));
          }
          o &&
            c.length > 1 &&
            this.raise(FlowErrors.AmbiguousConditionalArrow, s.startLoc),
            o &&
              1 === c.length &&
              ((this.state = s),
              e.push(c[0].start),
              (this.state.noArrowAt = e),
              ({ consequent: a, failed: o } =
                this.tryParseConditionalConsequent()));
        }
        return (
          this.getArrowLikeExpressions(a, !0),
          (this.state.noArrowAt = i),
          this.expect(14),
          (n.test = e),
          (n.consequent = a),
          (n.alternate = this.forwardNoArrowParamsConversionAt(n, () =>
            this.parseMaybeAssign(void 0, void 0)
          )),
          this.finishNode(n, 'ConditionalExpression')
        );
      }
      tryParseConditionalConsequent() {
        this.state.noArrowParamsConversionAt.push(this.state.start);
        const e = this.parseMaybeAssignAllowIn(),
          t = !this.match(14);
        return (
          this.state.noArrowParamsConversionAt.pop(),
          { consequent: e, failed: t }
        );
      }
      getArrowLikeExpressions(e, t) {
        const r = [e],
          s = [];
        for (; 0 !== r.length; ) {
          const e = r.pop();
          'ArrowFunctionExpression' === e.type &&
          'BlockStatement' !== e.body.type
            ? (e.typeParameters || !e.returnType
                ? this.finishArrowValidation(e)
                : s.push(e),
              r.push(e.body))
            : 'ConditionalExpression' === e.type &&
              (r.push(e.consequent), r.push(e.alternate));
        }
        return t
          ? (s.forEach(e => this.finishArrowValidation(e)), [s, []])
          : partition(s, e => e.params.every(e => this.isAssignable(e, !0)));
      }
      finishArrowValidation(e) {
        var t;
        this.toAssignableList(
          e.params,
          null == (t = e.extra) ? void 0 : t.trailingCommaLoc,
          !1
        ),
          this.scope.enter(6),
          super.checkParams(e, !1, !0),
          this.scope.exit();
      }
      forwardNoArrowParamsConversionAt(e, t) {
        let r;
        return (
          this.state.noArrowParamsConversionAt.includes(e.start)
            ? (this.state.noArrowParamsConversionAt.push(this.state.start),
              (r = t()),
              this.state.noArrowParamsConversionAt.pop())
            : (r = t()),
          r
        );
      }
      parseParenItem(e, t) {
        const r = super.parseParenItem(e, t);
        if (
          (this.eat(17) && ((r.optional = !0), this.resetEndLocation(e)),
          this.match(14))
        ) {
          const e = this.startNodeAt(t);
          return (
            (e.expression = r),
            (e.typeAnnotation = this.flowParseTypeAnnotation()),
            this.finishNode(e, 'TypeCastExpression')
          );
        }
        return r;
      }
      assertModuleNodeAllowed(e) {
        ('ImportDeclaration' === e.type &&
          ('type' === e.importKind || 'typeof' === e.importKind)) ||
          ('ExportNamedDeclaration' === e.type && 'type' === e.exportKind) ||
          ('ExportAllDeclaration' === e.type && 'type' === e.exportKind) ||
          super.assertModuleNodeAllowed(e);
      }
      parseExportDeclaration(e) {
        if (this.isContextual(130)) {
          e.exportKind = 'type';
          const t = this.startNode();
          return (
            this.next(),
            this.match(5)
              ? ((e.specifiers = this.parseExportSpecifiers(!0)),
                super.parseExportFrom(e),
                null)
              : this.flowParseTypeAlias(t)
          );
        }
        if (this.isContextual(131)) {
          e.exportKind = 'type';
          const t = this.startNode();
          return this.next(), this.flowParseOpaqueType(t, !1);
        }
        if (this.isContextual(129)) {
          e.exportKind = 'type';
          const t = this.startNode();
          return this.next(), this.flowParseInterface(t);
        }
        if (this.shouldParseEnums() && this.isContextual(126)) {
          e.exportKind = 'value';
          const t = this.startNode();
          return this.next(), this.flowParseEnumDeclaration(t);
        }
        return super.parseExportDeclaration(e);
      }
      eatExportStar(e) {
        return (
          !!super.eatExportStar(e) ||
          (!(!this.isContextual(130) || 55 !== this.lookahead().type) &&
            ((e.exportKind = 'type'), this.next(), this.next(), !0))
        );
      }
      maybeParseExportNamespaceSpecifier(e) {
        const { startLoc: t } = this.state,
          r = super.maybeParseExportNamespaceSpecifier(e);
        return r && 'type' === e.exportKind && this.unexpected(t), r;
      }
      parseClassId(e, t, r) {
        super.parseClassId(e, t, r),
          this.match(47) &&
            (e.typeParameters = this.flowParseTypeParameterDeclaration());
      }
      parseClassMember(e, t, r) {
        const { startLoc: s } = this.state;
        if (this.isContextual(125)) {
          if (super.parseClassMemberFromModifier(e, t)) return;
          t.declare = !0;
        }
        super.parseClassMember(e, t, r),
          t.declare &&
            ('ClassProperty' !== t.type &&
            'ClassPrivateProperty' !== t.type &&
            'PropertyDefinition' !== t.type
              ? this.raise(FlowErrors.DeclareClassElement, s)
              : t.value &&
                this.raise(FlowErrors.DeclareClassFieldInitializer, t.value));
      }
      isIterator(e) {
        return 'iterator' === e || 'asyncIterator' === e;
      }
      readIterator() {
        const e = super.readWord1(),
          t = '@@' + e;
        (this.isIterator(e) && this.state.inType) ||
          this.raise(Errors.InvalidIdentifier, this.state.curPosition(), {
            identifierName: t
          }),
          this.finishToken(132, t);
      }
      getTokenFromCode(e) {
        const t = this.input.charCodeAt(this.state.pos + 1);
        123 === e && 124 === t
          ? this.finishOp(6, 2)
          : !this.state.inType || (62 !== e && 60 !== e)
          ? this.state.inType && 63 === e
            ? 46 === t
              ? this.finishOp(18, 2)
              : this.finishOp(17, 1)
            : isIteratorStart(e, t, this.input.charCodeAt(this.state.pos + 2))
            ? ((this.state.pos += 2), this.readIterator())
            : super.getTokenFromCode(e)
          : this.finishOp(62 === e ? 48 : 47, 1);
      }
      isAssignable(e, t) {
        return 'TypeCastExpression' === e.type
          ? this.isAssignable(e.expression, t)
          : super.isAssignable(e, t);
      }
      toAssignable(e, t = !1) {
        t ||
          'AssignmentExpression' !== e.type ||
          'TypeCastExpression' !== e.left.type ||
          (e.left = this.typeCastToParameter(e.left)),
          super.toAssignable(e, t);
      }
      toAssignableList(e, t, r) {
        for (let t = 0; t < e.length; t++) {
          const r = e[t];
          'TypeCastExpression' === (null == r ? void 0 : r.type) &&
            (e[t] = this.typeCastToParameter(r));
        }
        super.toAssignableList(e, t, r);
      }
      toReferencedList(e, t) {
        for (let s = 0; s < e.length; s++) {
          var r;
          const i = e[s];
          !i ||
            'TypeCastExpression' !== i.type ||
            (null != (r = i.extra) && r.parenthesized) ||
            (!(e.length > 1) && t) ||
            this.raise(FlowErrors.TypeCastInPattern, i.typeAnnotation);
        }
        return e;
      }
      parseArrayLike(e, t, r, s) {
        const i = super.parseArrayLike(e, t, r, s);
        return (
          t &&
            !this.state.maybeInArrowParameters &&
            this.toReferencedList(i.elements),
          i
        );
      }
      isValidLVal(e, t, r) {
        return 'TypeCastExpression' === e || super.isValidLVal(e, t, r);
      }
      parseClassProperty(e) {
        return (
          this.match(14) && (e.typeAnnotation = this.flowParseTypeAnnotation()),
          super.parseClassProperty(e)
        );
      }
      parseClassPrivateProperty(e) {
        return (
          this.match(14) && (e.typeAnnotation = this.flowParseTypeAnnotation()),
          super.parseClassPrivateProperty(e)
        );
      }
      isClassMethod() {
        return this.match(47) || super.isClassMethod();
      }
      isClassProperty() {
        return this.match(14) || super.isClassProperty();
      }
      isNonstaticConstructor(e) {
        return !this.match(14) && super.isNonstaticConstructor(e);
      }
      pushClassMethod(e, t, r, s, i, n) {
        if (
          (t.variance && this.unexpected(t.variance.loc.start),
          delete t.variance,
          this.match(47) &&
            (t.typeParameters = this.flowParseTypeParameterDeclaration()),
          super.pushClassMethod(e, t, r, s, i, n),
          t.params && i)
        ) {
          const e = t.params;
          e.length > 0 &&
            this.isThisParam(e[0]) &&
            this.raise(FlowErrors.ThisParamBannedInConstructor, t);
        } else if ('MethodDefinition' === t.type && i && t.value.params) {
          const e = t.value.params;
          e.length > 0 &&
            this.isThisParam(e[0]) &&
            this.raise(FlowErrors.ThisParamBannedInConstructor, t);
        }
      }
      pushClassPrivateMethod(e, t, r, s) {
        t.variance && this.unexpected(t.variance.loc.start),
          delete t.variance,
          this.match(47) &&
            (t.typeParameters = this.flowParseTypeParameterDeclaration()),
          super.pushClassPrivateMethod(e, t, r, s);
      }
      parseClassSuper(e) {
        if (
          (super.parseClassSuper(e),
          e.superClass &&
            this.match(47) &&
            (e.superTypeParameters =
              this.flowParseTypeParameterInstantiation()),
          this.isContextual(113))
        ) {
          this.next();
          const t = (e.implements = []);
          do {
            const e = this.startNode();
            (e.id = this.flowParseRestrictedIdentifier(!0)),
              this.match(47)
                ? (e.typeParameters =
                    this.flowParseTypeParameterInstantiation())
                : (e.typeParameters = null),
              t.push(this.finishNode(e, 'ClassImplements'));
          } while (this.eat(12));
        }
      }
      checkGetterSetterParams(e) {
        super.checkGetterSetterParams(e);
        const t = this.getObjectOrClassMethodParams(e);
        if (t.length > 0) {
          const r = t[0];
          this.isThisParam(r) && 'get' === e.kind
            ? this.raise(FlowErrors.GetterMayNotHaveThisParam, r)
            : this.isThisParam(r) &&
              this.raise(FlowErrors.SetterMayNotHaveThisParam, r);
        }
      }
      parsePropertyNamePrefixOperator(e) {
        e.variance = this.flowParseVariance();
      }
      parseObjPropValue(e, t, r, s, i, n, a) {
        let o;
        e.variance && this.unexpected(e.variance.loc.start),
          delete e.variance,
          this.match(47) &&
            !n &&
            ((o = this.flowParseTypeParameterDeclaration()),
            this.match(10) || this.unexpected());
        const c = super.parseObjPropValue(e, t, r, s, i, n, a);
        return o && ((c.value || c).typeParameters = o), c;
      }
      parseAssignableListItemTypes(e) {
        return (
          this.eat(17) &&
            ('Identifier' !== e.type &&
              this.raise(FlowErrors.PatternIsOptional, e),
            this.isThisParam(e) &&
              this.raise(FlowErrors.ThisParamMayNotBeOptional, e),
            (e.optional = !0)),
          this.match(14)
            ? (e.typeAnnotation = this.flowParseTypeAnnotation())
            : this.isThisParam(e) &&
              this.raise(FlowErrors.ThisParamAnnotationRequired, e),
          this.match(29) &&
            this.isThisParam(e) &&
            this.raise(FlowErrors.ThisParamNoDefault, e),
          this.resetEndLocation(e),
          e
        );
      }
      parseMaybeDefault(e, t) {
        const r = super.parseMaybeDefault(e, t);
        return (
          'AssignmentPattern' === r.type &&
            r.typeAnnotation &&
            r.right.start < r.typeAnnotation.start &&
            this.raise(FlowErrors.TypeBeforeInitializer, r.typeAnnotation),
          r
        );
      }
      checkImportReflection(e) {
        super.checkImportReflection(e),
          e.module &&
            'value' !== e.importKind &&
            this.raise(
              FlowErrors.ImportReflectionHasImportType,
              e.specifiers[0].loc.start
            );
      }
      parseImportSpecifierLocal(e, t, r) {
        (t.local = hasTypeImportKind(e)
          ? this.flowParseRestrictedIdentifier(!0, !0)
          : this.parseIdentifier()),
          e.specifiers.push(this.finishImportSpecifier(t, r));
      }
      isPotentialImportPhase(e) {
        if (super.isPotentialImportPhase(e)) return !0;
        if (this.isContextual(130)) {
          if (!e) return !0;
          const t = this.lookaheadCharCode();
          return 123 === t || 42 === t;
        }
        return !e && this.isContextual(87);
      }
      applyImportPhase(e, t, r, s) {
        if ((super.applyImportPhase(e, t, r, s), t)) {
          if (!r && this.match(65)) return;
          e.exportKind = 'type' === r ? r : 'value';
        } else
          'type' === r && this.match(55) && this.unexpected(),
            (e.importKind = 'type' === r || 'typeof' === r ? r : 'value');
      }
      parseImportSpecifier(e, t, r, s, i) {
        const n = e.imported;
        let a = null;
        'Identifier' === n.type &&
          ('type' === n.name
            ? (a = 'type')
            : 'typeof' === n.name && (a = 'typeof'));
        let o = !1;
        if (this.isContextual(93) && !this.isLookaheadContextual('as')) {
          const t = this.parseIdentifier(!0);
          null === a || tokenIsKeywordOrIdentifier(this.state.type)
            ? ((e.imported = n),
              (e.importKind = null),
              (e.local = this.parseIdentifier()))
            : ((e.imported = t),
              (e.importKind = a),
              (e.local = cloneIdentifier(t)));
        } else {
          if (null !== a && tokenIsKeywordOrIdentifier(this.state.type))
            (e.imported = this.parseIdentifier(!0)), (e.importKind = a);
          else {
            if (t)
              throw this.raise(Errors.ImportBindingIsString, e, {
                importName: n.value
              });
            (e.imported = n), (e.importKind = null);
          }
          this.eatContextual(93)
            ? (e.local = this.parseIdentifier())
            : ((o = !0), (e.local = cloneIdentifier(e.imported)));
        }
        const c = hasTypeImportKind(e);
        return (
          r &&
            c &&
            this.raise(FlowErrors.ImportTypeShorthandOnlyInPureImport, e),
          (r || c) &&
            this.checkReservedType(e.local.name, e.local.loc.start, !0),
          !o ||
            r ||
            c ||
            this.checkReservedWord(e.local.name, e.loc.start, !0, !0),
          this.finishImportSpecifier(e, 'ImportSpecifier')
        );
      }
      parseBindingAtom() {
        return 78 === this.state.type
          ? this.parseIdentifier(!0)
          : super.parseBindingAtom();
      }
      parseFunctionParams(e, t) {
        const r = e.kind;
        'get' !== r &&
          'set' !== r &&
          this.match(47) &&
          (e.typeParameters = this.flowParseTypeParameterDeclaration()),
          super.parseFunctionParams(e, t);
      }
      parseVarId(e, t) {
        super.parseVarId(e, t),
          this.match(14) &&
            ((e.id.typeAnnotation = this.flowParseTypeAnnotation()),
            this.resetEndLocation(e.id));
      }
      parseAsyncArrowFromCallExpression(e, t) {
        if (this.match(14)) {
          const t = this.state.noAnonFunctionType;
          (this.state.noAnonFunctionType = !0),
            (e.returnType = this.flowParseTypeAnnotation()),
            (this.state.noAnonFunctionType = t);
        }
        return super.parseAsyncArrowFromCallExpression(e, t);
      }
      shouldParseAsyncArrow() {
        return this.match(14) || super.shouldParseAsyncArrow();
      }
      parseMaybeAssign(e, t) {
        var r;
        let s,
          i = null;
        if (this.hasPlugin('jsx') && (this.match(142) || this.match(47))) {
          if (
            ((i = this.state.clone()),
            (s = this.tryParse(() => super.parseMaybeAssign(e, t), i)),
            !s.error)
          )
            return s.node;
          const { context: r } = this.state,
            n = r[r.length - 1];
          (n !== types.j_oTag && n !== types.j_expr) || r.pop();
        }
        if ((null != (r = s) && r.error) || this.match(47)) {
          var n, a;
          let r;
          i = i || this.state.clone();
          const o = this.tryParse(s => {
            var i;
            r = this.flowParseTypeParameterDeclaration();
            const n = this.forwardNoArrowParamsConversionAt(r, () => {
              const s = super.parseMaybeAssign(e, t);
              return this.resetStartLocationFromNode(s, r), s;
            });
            null != (i = n.extra) && i.parenthesized && s();
            const a = this.maybeUnwrapTypeCastExpression(n);
            return (
              'ArrowFunctionExpression' !== a.type && s(),
              (a.typeParameters = r),
              this.resetStartLocationFromNode(a, r),
              n
            );
          }, i);
          let c = null;
          if (
            o.node &&
            'ArrowFunctionExpression' ===
              this.maybeUnwrapTypeCastExpression(o.node).type
          ) {
            if (!o.error && !o.aborted)
              return (
                o.node.async &&
                  this.raise(
                    FlowErrors.UnexpectedTypeParameterBeforeAsyncArrowFunction,
                    r
                  ),
                o.node
              );
            c = o.node;
          }
          if (null != (n = s) && n.node)
            return (this.state = s.failState), s.node;
          if (c) return (this.state = o.failState), c;
          if (null != (a = s) && a.thrown) throw s.error;
          if (o.thrown) throw o.error;
          throw this.raise(FlowErrors.UnexpectedTokenAfterTypeParameter, r);
        }
        return super.parseMaybeAssign(e, t);
      }
      parseArrow(e) {
        if (this.match(14)) {
          const t = this.tryParse(() => {
            const t = this.state.noAnonFunctionType;
            this.state.noAnonFunctionType = !0;
            const r = this.startNode();
            return (
              ([r.typeAnnotation, e.predicate] =
                this.flowParseTypeAndPredicateInitialiser()),
              (this.state.noAnonFunctionType = t),
              this.canInsertSemicolon() && this.unexpected(),
              this.match(19) || this.unexpected(),
              r
            );
          });
          if (t.thrown) return null;
          t.error && (this.state = t.failState),
            (e.returnType = t.node.typeAnnotation
              ? this.finishNode(t.node, 'TypeAnnotation')
              : null);
        }
        return super.parseArrow(e);
      }
      shouldParseArrow(e) {
        return this.match(14) || super.shouldParseArrow(e);
      }
      setArrowFunctionParameters(e, t) {
        this.state.noArrowParamsConversionAt.includes(e.start)
          ? (e.params = t)
          : super.setArrowFunctionParameters(e, t);
      }
      checkParams(e, t, r, s = !0) {
        if (!r || !this.state.noArrowParamsConversionAt.includes(e.start)) {
          for (let t = 0; t < e.params.length; t++)
            this.isThisParam(e.params[t]) &&
              t > 0 &&
              this.raise(FlowErrors.ThisParamMustBeFirst, e.params[t]);
          super.checkParams(e, t, r, s);
        }
      }
      parseParenAndDistinguishExpression(e) {
        return super.parseParenAndDistinguishExpression(
          e && !this.state.noArrowAt.includes(this.state.start)
        );
      }
      parseSubscripts(e, t, r) {
        if (
          'Identifier' === e.type &&
          'async' === e.name &&
          this.state.noArrowAt.includes(t.index)
        ) {
          this.next();
          const r = this.startNodeAt(t);
          (r.callee = e),
            (r.arguments = super.parseCallExpressionArguments(11, !1)),
            (e = this.finishNode(r, 'CallExpression'));
        } else if (
          'Identifier' === e.type &&
          'async' === e.name &&
          this.match(47)
        ) {
          const s = this.state.clone(),
            i = this.tryParse(
              e => this.parseAsyncArrowWithTypeParameters(t) || e(),
              s
            );
          if (!i.error && !i.aborted) return i.node;
          const n = this.tryParse(() => super.parseSubscripts(e, t, r), s);
          if (n.node && !n.error) return n.node;
          if (i.node) return (this.state = i.failState), i.node;
          if (n.node) return (this.state = n.failState), n.node;
          throw i.error || n.error;
        }
        return super.parseSubscripts(e, t, r);
      }
      parseSubscript(e, t, r, s) {
        if (this.match(18) && this.isLookaheadToken_lt()) {
          if (((s.optionalChainMember = !0), r)) return (s.stop = !0), e;
          this.next();
          const i = this.startNodeAt(t);
          return (
            (i.callee = e),
            (i.typeArguments = this.flowParseTypeParameterInstantiation()),
            this.expect(10),
            (i.arguments = this.parseCallExpressionArguments(11, !1)),
            (i.optional = !0),
            this.finishCallExpression(i, !0)
          );
        }
        if (!r && this.shouldParseTypes() && this.match(47)) {
          const r = this.startNodeAt(t);
          r.callee = e;
          const i = this.tryParse(
            () => (
              (r.typeArguments =
                this.flowParseTypeParameterInstantiationCallOrNew()),
              this.expect(10),
              (r.arguments = super.parseCallExpressionArguments(11, !1)),
              s.optionalChainMember && (r.optional = !1),
              this.finishCallExpression(r, s.optionalChainMember)
            )
          );
          if (i.node) return i.error && (this.state = i.failState), i.node;
        }
        return super.parseSubscript(e, t, r, s);
      }
      parseNewCallee(e) {
        super.parseNewCallee(e);
        let t = null;
        this.shouldParseTypes() &&
          this.match(47) &&
          (t = this.tryParse(() =>
            this.flowParseTypeParameterInstantiationCallOrNew()
          ).node),
          (e.typeArguments = t);
      }
      parseAsyncArrowWithTypeParameters(e) {
        const t = this.startNodeAt(e);
        if ((this.parseFunctionParams(t, !1), this.parseArrow(t)))
          return super.parseArrowExpression(t, void 0, !0);
      }
      readToken_mult_modulo(e) {
        const t = this.input.charCodeAt(this.state.pos + 1);
        if (42 === e && 47 === t && this.state.hasFlowComment)
          return (
            (this.state.hasFlowComment = !1),
            (this.state.pos += 2),
            void this.nextToken()
          );
        super.readToken_mult_modulo(e);
      }
      readToken_pipe_amp(e) {
        const t = this.input.charCodeAt(this.state.pos + 1);
        124 !== e || 125 !== t
          ? super.readToken_pipe_amp(e)
          : this.finishOp(9, 2);
      }
      parseTopLevel(e, t) {
        const r = super.parseTopLevel(e, t);
        return (
          this.state.hasFlowComment &&
            this.raise(
              FlowErrors.UnterminatedFlowComment,
              this.state.curPosition()
            ),
          r
        );
      }
      skipBlockComment() {
        if (!this.hasPlugin('flowComments') || !this.skipFlowComment())
          return super.skipBlockComment(
            this.state.hasFlowComment ? '*-/' : '*/'
          );
        {
          if (this.state.hasFlowComment)
            throw this.raise(FlowErrors.NestedFlowComment, this.state.startLoc);
          this.hasFlowCommentCompletion();
          const e = this.skipFlowComment();
          e && ((this.state.pos += e), (this.state.hasFlowComment = !0));
        }
      }
      skipFlowComment() {
        const { pos: e } = this.state;
        let t = 2;
        for (; [32, 9].includes(this.input.charCodeAt(e + t)); ) t++;
        const r = this.input.charCodeAt(t + e),
          s = this.input.charCodeAt(t + e + 1);
        return 58 === r && 58 === s
          ? t + 2
          : 'flow-include' === this.input.slice(t + e, t + e + 12)
          ? t + 12
          : 58 === r && 58 !== s && t;
      }
      hasFlowCommentCompletion() {
        if (-1 === this.input.indexOf('*/', this.state.pos))
          throw this.raise(
            Errors.UnterminatedComment,
            this.state.curPosition()
          );
      }
      flowEnumErrorBooleanMemberNotInitialized(
        e,
        { enumName: t, memberName: r }
      ) {
        this.raise(FlowErrors.EnumBooleanMemberNotInitialized, e, {
          memberName: r,
          enumName: t
        });
      }
      flowEnumErrorInvalidMemberInitializer(e, t) {
        return this.raise(
          t.explicitType
            ? 'symbol' === t.explicitType
              ? FlowErrors.EnumInvalidMemberInitializerSymbolType
              : FlowErrors.EnumInvalidMemberInitializerPrimaryType
            : FlowErrors.EnumInvalidMemberInitializerUnknownType,
          e,
          t
        );
      }
      flowEnumErrorNumberMemberNotInitialized(e, t) {
        this.raise(FlowErrors.EnumNumberMemberNotInitialized, e, t);
      }
      flowEnumErrorStringMemberInconsistentlyInitialized(e, t) {
        this.raise(FlowErrors.EnumStringMemberInconsistentlyInitialized, e, t);
      }
      flowEnumMemberInit() {
        const e = this.state.startLoc,
          t = () => this.match(12) || this.match(8);
        switch (this.state.type) {
          case 134: {
            const r = this.parseNumericLiteral(this.state.value);
            return t()
              ? { type: 'number', loc: r.loc.start, value: r }
              : { type: 'invalid', loc: e };
          }
          case 133: {
            const r = this.parseStringLiteral(this.state.value);
            return t()
              ? { type: 'string', loc: r.loc.start, value: r }
              : { type: 'invalid', loc: e };
          }
          case 85:
          case 86: {
            const r = this.parseBooleanLiteral(this.match(85));
            return t()
              ? { type: 'boolean', loc: r.loc.start, value: r }
              : { type: 'invalid', loc: e };
          }
          default:
            return { type: 'invalid', loc: e };
        }
      }
      flowEnumMemberRaw() {
        const e = this.state.startLoc;
        return {
          id: this.parseIdentifier(!0),
          init: this.eat(29)
            ? this.flowEnumMemberInit()
            : { type: 'none', loc: e }
        };
      }
      flowEnumCheckExplicitTypeMismatch(e, t, r) {
        const { explicitType: s } = t;
        null !== s &&
          s !== r &&
          this.flowEnumErrorInvalidMemberInitializer(e, t);
      }
      flowEnumMembers({ enumName: e, explicitType: t }) {
        const r = new Set(),
          s = {
            booleanMembers: [],
            numberMembers: [],
            stringMembers: [],
            defaultedMembers: []
          };
        let i = !1;
        for (; !this.match(8); ) {
          if (this.eat(21)) {
            i = !0;
            break;
          }
          const n = this.startNode(),
            { id: a, init: o } = this.flowEnumMemberRaw(),
            c = a.name;
          if ('' === c) continue;
          /^[a-z]/.test(c) &&
            this.raise(FlowErrors.EnumInvalidMemberName, a, {
              memberName: c,
              suggestion: c[0].toUpperCase() + c.slice(1),
              enumName: e
            }),
            r.has(c) &&
              this.raise(FlowErrors.EnumDuplicateMemberName, a, {
                memberName: c,
                enumName: e
              }),
            r.add(c);
          const u = { enumName: e, explicitType: t, memberName: c };
          switch (((n.id = a), o.type)) {
            case 'boolean':
              this.flowEnumCheckExplicitTypeMismatch(o.loc, u, 'boolean'),
                (n.init = o.value),
                s.booleanMembers.push(this.finishNode(n, 'EnumBooleanMember'));
              break;
            case 'number':
              this.flowEnumCheckExplicitTypeMismatch(o.loc, u, 'number'),
                (n.init = o.value),
                s.numberMembers.push(this.finishNode(n, 'EnumNumberMember'));
              break;
            case 'string':
              this.flowEnumCheckExplicitTypeMismatch(o.loc, u, 'string'),
                (n.init = o.value),
                s.stringMembers.push(this.finishNode(n, 'EnumStringMember'));
              break;
            case 'invalid':
              throw this.flowEnumErrorInvalidMemberInitializer(o.loc, u);
            case 'none':
              switch (t) {
                case 'boolean':
                  this.flowEnumErrorBooleanMemberNotInitialized(o.loc, u);
                  break;
                case 'number':
                  this.flowEnumErrorNumberMemberNotInitialized(o.loc, u);
                  break;
                default:
                  s.defaultedMembers.push(
                    this.finishNode(n, 'EnumDefaultedMember')
                  );
              }
          }
          this.match(8) || this.expect(12);
        }
        return { members: s, hasUnknownMembers: i };
      }
      flowEnumStringMembers(e, t, { enumName: r }) {
        if (0 === e.length) return t;
        if (0 === t.length) return e;
        if (t.length > e.length) {
          for (const t of e)
            this.flowEnumErrorStringMemberInconsistentlyInitialized(t, {
              enumName: r
            });
          return t;
        }
        for (const e of t)
          this.flowEnumErrorStringMemberInconsistentlyInitialized(e, {
            enumName: r
          });
        return e;
      }
      flowEnumParseExplicitType({ enumName: e }) {
        if (!this.eatContextual(102)) return null;
        if (!tokenIsIdentifier(this.state.type))
          throw this.raise(
            FlowErrors.EnumInvalidExplicitTypeUnknownSupplied,
            this.state.startLoc,
            { enumName: e }
          );
        const { value: t } = this.state;
        return (
          this.next(),
          'boolean' !== t &&
            'number' !== t &&
            'string' !== t &&
            'symbol' !== t &&
            this.raise(
              FlowErrors.EnumInvalidExplicitType,
              this.state.startLoc,
              { enumName: e, invalidEnumType: t }
            ),
          t
        );
      }
      flowEnumBody(e, t) {
        const r = t.name,
          s = t.loc.start,
          i = this.flowEnumParseExplicitType({ enumName: r });
        this.expect(5);
        const { members: n, hasUnknownMembers: a } = this.flowEnumMembers({
          enumName: r,
          explicitType: i
        });
        switch (((e.hasUnknownMembers = a), i)) {
          case 'boolean':
            return (
              (e.explicitType = !0),
              (e.members = n.booleanMembers),
              this.expect(8),
              this.finishNode(e, 'EnumBooleanBody')
            );
          case 'number':
            return (
              (e.explicitType = !0),
              (e.members = n.numberMembers),
              this.expect(8),
              this.finishNode(e, 'EnumNumberBody')
            );
          case 'string':
            return (
              (e.explicitType = !0),
              (e.members = this.flowEnumStringMembers(
                n.stringMembers,
                n.defaultedMembers,
                { enumName: r }
              )),
              this.expect(8),
              this.finishNode(e, 'EnumStringBody')
            );
          case 'symbol':
            return (
              (e.members = n.defaultedMembers),
              this.expect(8),
              this.finishNode(e, 'EnumSymbolBody')
            );
          default: {
            const t = () => (
              (e.members = []),
              this.expect(8),
              this.finishNode(e, 'EnumStringBody')
            );
            e.explicitType = !1;
            const i = n.booleanMembers.length,
              a = n.numberMembers.length,
              o = n.stringMembers.length,
              c = n.defaultedMembers.length;
            if (i || a || o || c) {
              if (i || a) {
                if (!a && !o && i >= c) {
                  for (const e of n.defaultedMembers)
                    this.flowEnumErrorBooleanMemberNotInitialized(e.loc.start, {
                      enumName: r,
                      memberName: e.id.name
                    });
                  return (
                    (e.members = n.booleanMembers),
                    this.expect(8),
                    this.finishNode(e, 'EnumBooleanBody')
                  );
                }
                if (!i && !o && a >= c) {
                  for (const e of n.defaultedMembers)
                    this.flowEnumErrorNumberMemberNotInitialized(e.loc.start, {
                      enumName: r,
                      memberName: e.id.name
                    });
                  return (
                    (e.members = n.numberMembers),
                    this.expect(8),
                    this.finishNode(e, 'EnumNumberBody')
                  );
                }
                return (
                  this.raise(FlowErrors.EnumInconsistentMemberValues, s, {
                    enumName: r
                  }),
                  t()
                );
              }
              return (
                (e.members = this.flowEnumStringMembers(
                  n.stringMembers,
                  n.defaultedMembers,
                  { enumName: r }
                )),
                this.expect(8),
                this.finishNode(e, 'EnumStringBody')
              );
            }
            return t();
          }
        }
      }
      flowParseEnumDeclaration(e) {
        const t = this.parseIdentifier();
        return (
          (e.id = t),
          (e.body = this.flowEnumBody(this.startNode(), t)),
          this.finishNode(e, 'EnumDeclaration')
        );
      }
      isLookaheadToken_lt() {
        const e = this.nextTokenStart();
        if (60 === this.input.charCodeAt(e)) {
          const t = this.input.charCodeAt(e + 1);
          return 60 !== t && 61 !== t;
        }
        return !1;
      }
      maybeUnwrapTypeCastExpression(e) {
        return 'TypeCastExpression' === e.type ? e.expression : e;
      }
    };
  const entities = {
      __proto__: null,
      quot: '"',
      amp: '&',
      apos: "'",
      lt: '<',
      gt: '>',
      nbsp: ' ',
      iexcl: '¡',
      cent: '¢',
      pound: '£',
      curren: '¤',
      yen: '¥',
      brvbar: '¦',
      sect: '§',
      uml: '¨',
      copy: '©',
      ordf: 'ª',
      laquo: '«',
      not: '¬',
      shy: '­',
      reg: '®',
      macr: '¯',
      deg: '°',
      plusmn: '±',
      sup2: '²',
      sup3: '³',
      acute: '´',
      micro: 'µ',
      para: '¶',
      middot: '·',
      cedil: '¸',
      sup1: '¹',
      ordm: 'º',
      raquo: '»',
      frac14: '¼',
      frac12: '½',
      frac34: '¾',
      iquest: '¿',
      Agrave: 'À',
      Aacute: 'Á',
      Acirc: 'Â',
      Atilde: 'Ã',
      Auml: 'Ä',
      Aring: 'Å',
      AElig: 'Æ',
      Ccedil: 'Ç',
      Egrave: 'È',
      Eacute: 'É',
      Ecirc: 'Ê',
      Euml: 'Ë',
      Igrave: 'Ì',
      Iacute: 'Í',
      Icirc: 'Î',
      Iuml: 'Ï',
      ETH: 'Ð',
      Ntilde: 'Ñ',
      Ograve: 'Ò',
      Oacute: 'Ó',
      Ocirc: 'Ô',
      Otilde: 'Õ',
      Ouml: 'Ö',
      times: '×',
      Oslash: 'Ø',
      Ugrave: 'Ù',
      Uacute: 'Ú',
      Ucirc: 'Û',
      Uuml: 'Ü',
      Yacute: 'Ý',
      THORN: 'Þ',
      szlig: 'ß',
      agrave: 'à',
      aacute: 'á',
      acirc: 'â',
      atilde: 'ã',
      auml: 'ä',
      aring: 'å',
      aelig: 'æ',
      ccedil: 'ç',
      egrave: 'è',
      eacute: 'é',
      ecirc: 'ê',
      euml: 'ë',
      igrave: 'ì',
      iacute: 'í',
      icirc: 'î',
      iuml: 'ï',
      eth: 'ð',
      ntilde: 'ñ',
      ograve: 'ò',
      oacute: 'ó',
      ocirc: 'ô',
      otilde: 'õ',
      ouml: 'ö',
      divide: '÷',
      oslash: 'ø',
      ugrave: 'ù',
      uacute: 'ú',
      ucirc: 'û',
      uuml: 'ü',
      yacute: 'ý',
      thorn: 'þ',
      yuml: 'ÿ',
      OElig: 'Œ',
      oelig: 'œ',
      Scaron: 'Š',
      scaron: 'š',
      Yuml: 'Ÿ',
      fnof: 'ƒ',
      circ: 'ˆ',
      tilde: '˜',
      Alpha: 'Α',
      Beta: 'Β',
      Gamma: 'Γ',
      Delta: 'Δ',
      Epsilon: 'Ε',
      Zeta: 'Ζ',
      Eta: 'Η',
      Theta: 'Θ',
      Iota: 'Ι',
      Kappa: 'Κ',
      Lambda: 'Λ',
      Mu: 'Μ',
      Nu: 'Ν',
      Xi: 'Ξ',
      Omicron: 'Ο',
      Pi: 'Π',
      Rho: 'Ρ',
      Sigma: 'Σ',
      Tau: 'Τ',
      Upsilon: 'Υ',
      Phi: 'Φ',
      Chi: 'Χ',
      Psi: 'Ψ',
      Omega: 'Ω',
      alpha: 'α',
      beta: 'β',
      gamma: 'γ',
      delta: 'δ',
      epsilon: 'ε',
      zeta: 'ζ',
      eta: 'η',
      theta: 'θ',
      iota: 'ι',
      kappa: 'κ',
      lambda: 'λ',
      mu: 'μ',
      nu: 'ν',
      xi: 'ξ',
      omicron: 'ο',
      pi: 'π',
      rho: 'ρ',
      sigmaf: 'ς',
      sigma: 'σ',
      tau: 'τ',
      upsilon: 'υ',
      phi: 'φ',
      chi: 'χ',
      psi: 'ψ',
      omega: 'ω',
      thetasym: 'ϑ',
      upsih: 'ϒ',
      piv: 'ϖ',
      ensp: ' ',
      emsp: ' ',
      thinsp: ' ',
      zwnj: '‌',
      zwj: '‍',
      lrm: '‎',
      rlm: '‏',
      ndash: '–',
      mdash: '—',
      lsquo: '‘',
      rsquo: '’',
      sbquo: '‚',
      ldquo: '“',
      rdquo: '”',
      bdquo: '„',
      dagger: '†',
      Dagger: '‡',
      bull: '•',
      hellip: '…',
      permil: '‰',
      prime: '′',
      Prime: '″',
      lsaquo: '‹',
      rsaquo: '›',
      oline: '‾',
      frasl: '⁄',
      euro: '€',
      image: 'ℑ',
      weierp: '℘',
      real: 'ℜ',
      trade: '™',
      alefsym: 'ℵ',
      larr: '←',
      uarr: '↑',
      rarr: '→',
      darr: '↓',
      harr: '↔',
      crarr: '↵',
      lArr: '⇐',
      uArr: '⇑',
      rArr: '⇒',
      dArr: '⇓',
      hArr: '⇔',
      forall: '∀',
      part: '∂',
      exist: '∃',
      empty: '∅',
      nabla: '∇',
      isin: '∈',
      notin: '∉',
      ni: '∋',
      prod: '∏',
      sum: '∑',
      minus: '−',
      lowast: '∗',
      radic: '√',
      prop: '∝',
      infin: '∞',
      ang: '∠',
      and: '∧',
      or: '∨',
      cap: '∩',
      cup: '∪',
      int: '∫',
      there4: '∴',
      sim: '∼',
      cong: '≅',
      asymp: '≈',
      ne: '≠',
      equiv: '≡',
      le: '≤',
      ge: '≥',
      sub: '⊂',
      sup: '⊃',
      nsub: '⊄',
      sube: '⊆',
      supe: '⊇',
      oplus: '⊕',
      otimes: '⊗',
      perp: '⊥',
      sdot: '⋅',
      lceil: '⌈',
      rceil: '⌉',
      lfloor: '⌊',
      rfloor: '⌋',
      lang: '〈',
      rang: '〉',
      loz: '◊',
      spades: '♠',
      clubs: '♣',
      hearts: '♥',
      diams: '♦'
    },
    JsxErrors = ParseErrorEnum`jsx`({
      AttributeIsEmpty:
        'JSX attributes must only be assigned a non-empty expression.',
      MissingClosingTagElement: ({ openingTagName: e }) =>
        `Expected corresponding JSX closing tag for <${e}>.`,
      MissingClosingTagFragment:
        'Expected corresponding JSX closing tag for <>.',
      UnexpectedSequenceExpression:
        'Sequence expressions cannot be directly nested inside JSX. Did you mean to wrap it in parentheses (...)?',
      UnexpectedToken: ({ unexpected: e, HTMLEntity: t }) =>
        `Unexpected token \`${e}\`. Did you mean \`${t}\` or \`{'${e}'}\`?`,
      UnsupportedJsxValue:
        'JSX value should be either an expression or a quoted JSX text.',
      UnterminatedJsxContent: 'Unterminated JSX contents.',
      UnwrappedAdjacentJSXElements:
        'Adjacent JSX elements must be wrapped in an enclosing tag. Did you want a JSX fragment <>...</>?'
    });
  function isFragment(e) {
    return (
      !!e &&
      ('JSXOpeningFragment' === e.type || 'JSXClosingFragment' === e.type)
    );
  }
  function getQualifiedJSXName(e) {
    if ('JSXIdentifier' === e.type) return e.name;
    if ('JSXNamespacedName' === e.type)
      return e.namespace.name + ':' + e.name.name;
    if ('JSXMemberExpression' === e.type)
      return (
        getQualifiedJSXName(e.object) + '.' + getQualifiedJSXName(e.property)
      );
    throw new Error('Node had unexpected type: ' + e.type);
  }
  var jsx = e =>
    class extends e {
      jsxReadToken() {
        let e = '',
          t = this.state.pos;
        for (;;) {
          if (this.state.pos >= this.length)
            throw this.raise(
              JsxErrors.UnterminatedJsxContent,
              this.state.startLoc
            );
          const r = this.input.charCodeAt(this.state.pos);
          switch (r) {
            case 60:
            case 123:
              return this.state.pos === this.state.start
                ? void (60 === r && this.state.canStartJSXElement
                    ? (++this.state.pos, this.finishToken(142))
                    : super.getTokenFromCode(r))
                : ((e += this.input.slice(t, this.state.pos)),
                  void this.finishToken(141, e));
            case 38:
              (e += this.input.slice(t, this.state.pos)),
                (e += this.jsxReadEntity()),
                (t = this.state.pos);
              break;
            default:
              isNewLine(r)
                ? ((e += this.input.slice(t, this.state.pos)),
                  (e += this.jsxReadNewLine(!0)),
                  (t = this.state.pos))
                : ++this.state.pos;
          }
        }
      }
      jsxReadNewLine(e) {
        const t = this.input.charCodeAt(this.state.pos);
        let r;
        return (
          ++this.state.pos,
          13 === t && 10 === this.input.charCodeAt(this.state.pos)
            ? (++this.state.pos, (r = e ? '\n' : '\r\n'))
            : (r = String.fromCharCode(t)),
          ++this.state.curLine,
          (this.state.lineStart = this.state.pos),
          r
        );
      }
      jsxReadString(e) {
        let t = '',
          r = ++this.state.pos;
        for (;;) {
          if (this.state.pos >= this.length)
            throw this.raise(Errors.UnterminatedString, this.state.startLoc);
          const s = this.input.charCodeAt(this.state.pos);
          if (s === e) break;
          38 === s
            ? ((t += this.input.slice(r, this.state.pos)),
              (t += this.jsxReadEntity()),
              (r = this.state.pos))
            : isNewLine(s)
            ? ((t += this.input.slice(r, this.state.pos)),
              (t += this.jsxReadNewLine(!1)),
              (r = this.state.pos))
            : ++this.state.pos;
        }
        (t += this.input.slice(r, this.state.pos++)), this.finishToken(133, t);
      }
      jsxReadEntity() {
        const e = ++this.state.pos;
        if (35 === this.codePointAtPos(this.state.pos)) {
          ++this.state.pos;
          let e = 10;
          120 === this.codePointAtPos(this.state.pos) &&
            ((e = 16), ++this.state.pos);
          const t = this.readInt(e, void 0, !1, 'bail');
          if (null !== t && 59 === this.codePointAtPos(this.state.pos))
            return ++this.state.pos, String.fromCodePoint(t);
        } else {
          let t = 0,
            r = !1;
          for (
            ;
            t++ < 10 &&
            this.state.pos < this.length &&
            !(r = 59 === this.codePointAtPos(this.state.pos));

          )
            ++this.state.pos;
          if (r) {
            const t = this.input.slice(e, this.state.pos),
              r = entities[t];
            if ((++this.state.pos, r)) return r;
          }
        }
        return (this.state.pos = e), '&';
      }
      jsxReadWord() {
        let e;
        const t = this.state.pos;
        do {
          e = this.input.charCodeAt(++this.state.pos);
        } while (isIdentifierChar(e) || 45 === e);
        this.finishToken(140, this.input.slice(t, this.state.pos));
      }
      jsxParseIdentifier() {
        const e = this.startNode();
        return (
          this.match(140)
            ? (e.name = this.state.value)
            : tokenIsKeyword(this.state.type)
            ? (e.name = tokenLabelName(this.state.type))
            : this.unexpected(),
          this.next(),
          this.finishNode(e, 'JSXIdentifier')
        );
      }
      jsxParseNamespacedName() {
        const e = this.state.startLoc,
          t = this.jsxParseIdentifier();
        if (!this.eat(14)) return t;
        const r = this.startNodeAt(e);
        return (
          (r.namespace = t),
          (r.name = this.jsxParseIdentifier()),
          this.finishNode(r, 'JSXNamespacedName')
        );
      }
      jsxParseElementName() {
        const e = this.state.startLoc;
        let t = this.jsxParseNamespacedName();
        if ('JSXNamespacedName' === t.type) return t;
        for (; this.eat(16); ) {
          const r = this.startNodeAt(e);
          (r.object = t),
            (r.property = this.jsxParseIdentifier()),
            (t = this.finishNode(r, 'JSXMemberExpression'));
        }
        return t;
      }
      jsxParseAttributeValue() {
        let e;
        switch (this.state.type) {
          case 5:
            return (
              (e = this.startNode()),
              this.setContext(types.brace),
              this.next(),
              (e = this.jsxParseExpressionContainer(e, types.j_oTag)),
              'JSXEmptyExpression' === e.expression.type &&
                this.raise(JsxErrors.AttributeIsEmpty, e),
              e
            );
          case 142:
          case 133:
            return this.parseExprAtom();
          default:
            throw this.raise(
              JsxErrors.UnsupportedJsxValue,
              this.state.startLoc
            );
        }
      }
      jsxParseEmptyExpression() {
        const e = this.startNodeAt(this.state.lastTokEndLoc);
        return this.finishNodeAt(e, 'JSXEmptyExpression', this.state.startLoc);
      }
      jsxParseSpreadChild(e) {
        return (
          this.next(),
          (e.expression = this.parseExpression()),
          this.setContext(types.j_expr),
          (this.state.canStartJSXElement = !0),
          this.expect(8),
          this.finishNode(e, 'JSXSpreadChild')
        );
      }
      jsxParseExpressionContainer(e, t) {
        if (this.match(8)) e.expression = this.jsxParseEmptyExpression();
        else {
          const t = this.parseExpression();
          e.expression = t;
        }
        return (
          this.setContext(t),
          (this.state.canStartJSXElement = !0),
          this.expect(8),
          this.finishNode(e, 'JSXExpressionContainer')
        );
      }
      jsxParseAttribute() {
        const e = this.startNode();
        return this.match(5)
          ? (this.setContext(types.brace),
            this.next(),
            this.expect(21),
            (e.argument = this.parseMaybeAssignAllowIn()),
            this.setContext(types.j_oTag),
            (this.state.canStartJSXElement = !0),
            this.expect(8),
            this.finishNode(e, 'JSXSpreadAttribute'))
          : ((e.name = this.jsxParseNamespacedName()),
            (e.value = this.eat(29) ? this.jsxParseAttributeValue() : null),
            this.finishNode(e, 'JSXAttribute'));
      }
      jsxParseOpeningElementAt(e) {
        const t = this.startNodeAt(e);
        return this.eat(143)
          ? this.finishNode(t, 'JSXOpeningFragment')
          : ((t.name = this.jsxParseElementName()),
            this.jsxParseOpeningElementAfterName(t));
      }
      jsxParseOpeningElementAfterName(e) {
        const t = [];
        for (; !this.match(56) && !this.match(143); )
          t.push(this.jsxParseAttribute());
        return (
          (e.attributes = t),
          (e.selfClosing = this.eat(56)),
          this.expect(143),
          this.finishNode(e, 'JSXOpeningElement')
        );
      }
      jsxParseClosingElementAt(e) {
        const t = this.startNodeAt(e);
        return this.eat(143)
          ? this.finishNode(t, 'JSXClosingFragment')
          : ((t.name = this.jsxParseElementName()),
            this.expect(143),
            this.finishNode(t, 'JSXClosingElement'));
      }
      jsxParseElementAt(e) {
        const t = this.startNodeAt(e),
          r = [],
          s = this.jsxParseOpeningElementAt(e);
        let i = null;
        if (!s.selfClosing) {
          e: for (;;)
            switch (this.state.type) {
              case 142:
                if (((e = this.state.startLoc), this.next(), this.eat(56))) {
                  i = this.jsxParseClosingElementAt(e);
                  break e;
                }
                r.push(this.jsxParseElementAt(e));
                break;
              case 141:
                r.push(this.parseLiteral(this.state.value, 'JSXText'));
                break;
              case 5: {
                const e = this.startNode();
                this.setContext(types.brace),
                  this.next(),
                  this.match(21)
                    ? r.push(this.jsxParseSpreadChild(e))
                    : r.push(this.jsxParseExpressionContainer(e, types.j_expr));
                break;
              }
              default:
                this.unexpected();
            }
          isFragment(s) && !isFragment(i) && null !== i
            ? this.raise(JsxErrors.MissingClosingTagFragment, i)
            : !isFragment(s) && isFragment(i)
            ? this.raise(JsxErrors.MissingClosingTagElement, i, {
                openingTagName: getQualifiedJSXName(s.name)
              })
            : isFragment(s) ||
              isFragment(i) ||
              (getQualifiedJSXName(i.name) !== getQualifiedJSXName(s.name) &&
                this.raise(JsxErrors.MissingClosingTagElement, i, {
                  openingTagName: getQualifiedJSXName(s.name)
                }));
        }
        if (
          (isFragment(s)
            ? ((t.openingFragment = s), (t.closingFragment = i))
            : ((t.openingElement = s), (t.closingElement = i)),
          (t.children = r),
          this.match(47))
        )
          throw this.raise(
            JsxErrors.UnwrappedAdjacentJSXElements,
            this.state.startLoc
          );
        return isFragment(s)
          ? this.finishNode(t, 'JSXFragment')
          : this.finishNode(t, 'JSXElement');
      }
      jsxParseElement() {
        const e = this.state.startLoc;
        return this.next(), this.jsxParseElementAt(e);
      }
      setContext(e) {
        const { context: t } = this.state;
        t[t.length - 1] = e;
      }
      parseExprAtom(e) {
        return this.match(142)
          ? this.jsxParseElement()
          : this.match(47) && 33 !== this.input.charCodeAt(this.state.pos)
          ? (this.replaceToken(142), this.jsxParseElement())
          : super.parseExprAtom(e);
      }
      skipSpace() {
        this.curContext().preserveSpace || super.skipSpace();
      }
      getTokenFromCode(e) {
        const t = this.curContext();
        if (t !== types.j_expr) {
          if (t === types.j_oTag || t === types.j_cTag) {
            if (isIdentifierStart(e)) return void this.jsxReadWord();
            if (62 === e) return ++this.state.pos, void this.finishToken(143);
            if ((34 === e || 39 === e) && t === types.j_oTag)
              return void this.jsxReadString(e);
          }
          if (
            60 === e &&
            this.state.canStartJSXElement &&
            33 !== this.input.charCodeAt(this.state.pos + 1)
          )
            return ++this.state.pos, void this.finishToken(142);
          super.getTokenFromCode(e);
        } else this.jsxReadToken();
      }
      updateContext(e) {
        const { context: t, type: r } = this.state;
        if (56 === r && 142 === e)
          t.splice(-2, 2, types.j_cTag), (this.state.canStartJSXElement = !1);
        else if (142 === r) t.push(types.j_oTag);
        else if (143 === r) {
          const r = t[t.length - 1];
          (r === types.j_oTag && 56 === e) || r === types.j_cTag
            ? (t.pop(),
              (this.state.canStartJSXElement =
                t[t.length - 1] === types.j_expr))
            : (this.setContext(types.j_expr),
              (this.state.canStartJSXElement = !0));
        } else this.state.canStartJSXElement = tokenComesBeforeExpression(r);
      }
    };
  class TypeScriptScope extends Scope {
    constructor(...e) {
      super(...e), (this.tsNames = new Map());
    }
  }
  class TypeScriptScopeHandler extends ScopeHandler {
    constructor(...e) {
      super(...e), (this.importsStack = []);
    }
    createScope(e) {
      return this.importsStack.push(new Set()), new TypeScriptScope(e);
    }
    enter(e) {
      256 === e && this.importsStack.push(new Set()), super.enter(e);
    }
    exit() {
      const e = super.exit();
      return 256 === e && this.importsStack.pop(), e;
    }
    hasImport(e, t) {
      const r = this.importsStack.length;
      if (this.importsStack[r - 1].has(e)) return !0;
      if (!t && r > 1)
        for (let t = 0; t < r - 1; t++)
          if (this.importsStack[t].has(e)) return !0;
      return !1;
    }
    declareName(e, t, r) {
      if (4096 & t)
        return (
          this.hasImport(e, !0) &&
            this.parser.raise(Errors.VarRedeclaration, r, {
              identifierName: e
            }),
          void this.importsStack[this.importsStack.length - 1].add(e)
        );
      const s = this.currentScope();
      let i = s.tsNames.get(e) || 0;
      if (1024 & t)
        return this.maybeExportDefined(s, e), void s.tsNames.set(e, 16 | i);
      super.declareName(e, t, r),
        2 & t &&
          (1 & t ||
            (this.checkRedeclarationInScope(s, e, t, r),
            this.maybeExportDefined(s, e)),
          (i |= 1)),
        256 & t && (i |= 2),
        512 & t && (i |= 4),
        128 & t && (i |= 8),
        i && s.tsNames.set(e, i);
    }
    isRedeclaredInScope(e, t, r) {
      const s = e.tsNames.get(t);
      if ((2 & s) > 0) {
        if (256 & r) {
          return !!(512 & r) !== (4 & s) > 0;
        }
        return !0;
      }
      return 128 & r && (8 & s) > 0
        ? !!(2 & e.names.get(t)) && !!(1 & r)
        : !!(2 & r && (1 & s) > 0) || super.isRedeclaredInScope(e, t, r);
    }
    checkLocalExport(e) {
      const { name: t } = e;
      if (this.hasImport(t)) return;
      for (let e = this.scopeStack.length - 1; e >= 0; e--) {
        const r = this.scopeStack[e].tsNames.get(t);
        if ((1 & r) > 0 || (16 & r) > 0) return;
      }
      super.checkLocalExport(e);
    }
  }
  const unwrapParenthesizedExpression = e =>
    'ParenthesizedExpression' === e.type
      ? unwrapParenthesizedExpression(e.expression)
      : e;
  class LValParser extends NodeUtils {
    toAssignable(e, t = !1) {
      var r, s;
      let i;
      switch (
        (('ParenthesizedExpression' === e.type ||
          (null != (r = e.extra) && r.parenthesized)) &&
          ((i = unwrapParenthesizedExpression(e)),
          t
            ? 'Identifier' === i.type
              ? this.expressionScope.recordArrowParameterBindingError(
                  Errors.InvalidParenthesizedAssignment,
                  e
                )
              : 'MemberExpression' === i.type ||
                this.isOptionalMemberExpression(i) ||
                this.raise(Errors.InvalidParenthesizedAssignment, e)
            : this.raise(Errors.InvalidParenthesizedAssignment, e)),
        e.type)
      ) {
        case 'Identifier':
        case 'ObjectPattern':
        case 'ArrayPattern':
        case 'AssignmentPattern':
        case 'RestElement':
          break;
        case 'ObjectExpression':
          e.type = 'ObjectPattern';
          for (let r = 0, s = e.properties.length, i = s - 1; r < s; r++) {
            var n;
            const s = e.properties[r],
              a = r === i;
            this.toAssignableObjectExpressionProp(s, a, t),
              a &&
                'RestElement' === s.type &&
                null != (n = e.extra) &&
                n.trailingCommaLoc &&
                this.raise(Errors.RestTrailingComma, e.extra.trailingCommaLoc);
          }
          break;
        case 'ObjectProperty': {
          const { key: r, value: s } = e;
          this.isPrivateName(r) &&
            this.classScope.usePrivateName(
              this.getPrivateNameSV(r),
              r.loc.start
            ),
            this.toAssignable(s, t);
          break;
        }
        case 'SpreadElement':
          throw new Error(
            "Internal @babel/parser error (this is a bug, please report it). SpreadElement should be converted by .toAssignable's caller."
          );
        case 'ArrayExpression':
          (e.type = 'ArrayPattern'),
            this.toAssignableList(
              e.elements,
              null == (s = e.extra) ? void 0 : s.trailingCommaLoc,
              t
            );
          break;
        case 'AssignmentExpression':
          '=' !== e.operator &&
            this.raise(Errors.MissingEqInAssignment, e.left.loc.end),
            (e.type = 'AssignmentPattern'),
            delete e.operator,
            this.toAssignable(e.left, t);
          break;
        case 'ParenthesizedExpression':
          this.toAssignable(i, t);
      }
    }
    toAssignableObjectExpressionProp(e, t, r) {
      if ('ObjectMethod' === e.type)
        this.raise(
          'get' === e.kind || 'set' === e.kind
            ? Errors.PatternHasAccessor
            : Errors.PatternHasMethod,
          e.key
        );
      else if ('SpreadElement' === e.type) {
        e.type = 'RestElement';
        const s = e.argument;
        this.checkToRestConversion(s, !1),
          this.toAssignable(s, r),
          t || this.raise(Errors.RestTrailingComma, e);
      } else this.toAssignable(e, r);
    }
    toAssignableList(e, t, r) {
      const s = e.length - 1;
      for (let i = 0; i <= s; i++) {
        const n = e[i];
        if (n) {
          if ('SpreadElement' === n.type) {
            n.type = 'RestElement';
            const e = n.argument;
            this.checkToRestConversion(e, !0), this.toAssignable(e, r);
          } else this.toAssignable(n, r);
          'RestElement' === n.type &&
            (i < s
              ? this.raise(Errors.RestTrailingComma, n)
              : t && this.raise(Errors.RestTrailingComma, t));
        }
      }
    }
    isAssignable(e, t) {
      switch (e.type) {
        case 'Identifier':
        case 'ObjectPattern':
        case 'ArrayPattern':
        case 'AssignmentPattern':
        case 'RestElement':
          return !0;
        case 'ObjectExpression': {
          const t = e.properties.length - 1;
          return e.properties.every(
            (e, r) =>
              'ObjectMethod' !== e.type &&
              (r === t || 'SpreadElement' !== e.type) &&
              this.isAssignable(e)
          );
        }
        case 'ObjectProperty':
          return this.isAssignable(e.value);
        case 'SpreadElement':
          return this.isAssignable(e.argument);
        case 'ArrayExpression':
          return e.elements.every(e => null === e || this.isAssignable(e));
        case 'AssignmentExpression':
          return '=' === e.operator;
        case 'ParenthesizedExpression':
          return this.isAssignable(e.expression);
        case 'MemberExpression':
        case 'OptionalMemberExpression':
          return !t;
        default:
          return !1;
      }
    }
    toReferencedList(e, t) {
      return e;
    }
    toReferencedListDeep(e, t) {
      this.toReferencedList(e, t);
      for (const t of e)
        'ArrayExpression' === (null == t ? void 0 : t.type) &&
          this.toReferencedListDeep(t.elements);
    }
    parseSpread(e) {
      const t = this.startNode();
      return (
        this.next(),
        (t.argument = this.parseMaybeAssignAllowIn(e, void 0)),
        this.finishNode(t, 'SpreadElement')
      );
    }
    parseRestBinding() {
      const e = this.startNode();
      return (
        this.next(),
        (e.argument = this.parseBindingAtom()),
        this.finishNode(e, 'RestElement')
      );
    }
    parseBindingAtom() {
      switch (this.state.type) {
        case 0: {
          const e = this.startNode();
          return (
            this.next(),
            (e.elements = this.parseBindingList(3, 93, 1)),
            this.finishNode(e, 'ArrayPattern')
          );
        }
        case 5:
          return this.parseObjectLike(8, !0);
      }
      return this.parseIdentifier();
    }
    parseBindingList(e, t, r) {
      const s = 1 & r,
        i = [];
      let n = !0;
      for (; !this.eat(e); )
        if ((n ? (n = !1) : this.expect(12), s && this.match(12))) i.push(null);
        else {
          if (this.eat(e)) break;
          if (this.match(21)) {
            if (
              (i.push(
                this.parseAssignableListItemTypes(this.parseRestBinding(), r)
              ),
              !this.checkCommaAfterRest(t))
            ) {
              this.expect(e);
              break;
            }
          } else {
            const e = [];
            for (
              this.match(26) &&
              this.hasPlugin('decorators') &&
              this.raise(
                Errors.UnsupportedParameterDecorator,
                this.state.startLoc
              );
              this.match(26);

            )
              e.push(this.parseDecorator());
            i.push(this.parseAssignableListItem(r, e));
          }
        }
      return i;
    }
    parseBindingRestProperty(e) {
      return (
        this.next(),
        (e.argument = this.parseIdentifier()),
        this.checkCommaAfterRest(125),
        this.finishNode(e, 'RestElement')
      );
    }
    parseBindingProperty() {
      const { type: e, startLoc: t } = this.state;
      if (21 === e) return this.parseBindingRestProperty(this.startNode());
      const r = this.startNode();
      return (
        138 === e
          ? (this.expectPlugin('destructuringPrivate', t),
            this.classScope.usePrivateName(this.state.value, t),
            (r.key = this.parsePrivateName()))
          : this.parsePropertyName(r),
        (r.method = !1),
        this.parseObjPropValue(r, t, !1, !1, !0, !1)
      );
    }
    parseAssignableListItem(e, t) {
      const r = this.parseMaybeDefault();
      this.parseAssignableListItemTypes(r, e);
      const s = this.parseMaybeDefault(r.loc.start, r);
      return t.length && (r.decorators = t), s;
    }
    parseAssignableListItemTypes(e, t) {
      return e;
    }
    parseMaybeDefault(e, t) {
      var r;
      if (
        (null != e || (e = this.state.startLoc),
        (t = null != (r = t) ? r : this.parseBindingAtom()),
        !this.eat(29))
      )
        return t;
      const s = this.startNodeAt(e);
      return (
        (s.left = t),
        (s.right = this.parseMaybeAssignAllowIn()),
        this.finishNode(s, 'AssignmentPattern')
      );
    }
    isValidLVal(e, t, r) {
      switch (e) {
        case 'AssignmentPattern':
          return 'left';
        case 'RestElement':
          return 'argument';
        case 'ObjectProperty':
          return 'value';
        case 'ParenthesizedExpression':
          return 'expression';
        case 'ArrayPattern':
          return 'elements';
        case 'ObjectPattern':
          return 'properties';
      }
      return !1;
    }
    isOptionalMemberExpression(e) {
      return 'OptionalMemberExpression' === e.type;
    }
    checkLVal(e, t, r = 64, s = !1, i = !1, n = !1) {
      var a;
      const o = e.type;
      if (this.isObjectMethod(e)) return;
      const c = this.isOptionalMemberExpression(e);
      if (c || 'MemberExpression' === o)
        return (
          c &&
            (this.expectPlugin('optionalChainingAssign', e.loc.start),
            'AssignmentExpression' !== t.type &&
              this.raise(Errors.InvalidLhsOptionalChaining, e, {
                ancestor: t
              })),
          void (64 !== r && this.raise(Errors.InvalidPropertyBindingPattern, e))
        );
      if ('Identifier' === o) {
        this.checkIdentifier(e, r, i);
        const { name: t } = e;
        return void (
          s && (s.has(t) ? this.raise(Errors.ParamDupe, e) : s.add(t))
        );
      }
      const u = this.isValidLVal(
        o,
        !(n || (null != (a = e.extra) && a.parenthesized)) &&
          'AssignmentExpression' === t.type,
        r
      );
      if (!0 === u) return;
      if (!1 === u) {
        const s = 64 === r ? Errors.InvalidLhs : Errors.InvalidLhsBinding;
        return void this.raise(s, e, { ancestor: t });
      }
      let p, l;
      'string' == typeof u
        ? ((p = u), (l = 'ParenthesizedExpression' === o))
        : ([p, l] = u);
      const h = 'ArrayPattern' === o || 'ObjectPattern' === o ? { type: o } : t,
        d = e[p];
      if (Array.isArray(d))
        for (const e of d) e && this.checkLVal(e, h, r, s, i, l);
      else d && this.checkLVal(d, h, r, s, i, l);
    }
    checkIdentifier(e, t, r = !1) {
      this.state.strict &&
        (r
          ? isStrictBindReservedWord(e.name, this.inModule)
          : isStrictBindOnlyReservedWord(e.name)) &&
        (64 === t
          ? this.raise(Errors.StrictEvalArguments, e, { referenceName: e.name })
          : this.raise(Errors.StrictEvalArgumentsBinding, e, {
              bindingName: e.name
            })),
        8192 & t &&
          'let' === e.name &&
          this.raise(Errors.LetInLexicalBinding, e),
        64 & t || this.declareNameFromIdentifier(e, t);
    }
    declareNameFromIdentifier(e, t) {
      this.scope.declareName(e.name, t, e.loc.start);
    }
    checkToRestConversion(e, t) {
      switch (e.type) {
        case 'ParenthesizedExpression':
          this.checkToRestConversion(e.expression, t);
          break;
        case 'Identifier':
        case 'MemberExpression':
          break;
        case 'ArrayExpression':
        case 'ObjectExpression':
          if (t) break;
        default:
          this.raise(Errors.InvalidRestAssignmentPattern, e);
      }
    }
    checkCommaAfterRest(e) {
      return (
        !!this.match(12) &&
        (this.raise(
          this.lookaheadCharCode() === e
            ? Errors.RestTrailingComma
            : Errors.ElementAfterRest,
          this.state.startLoc
        ),
        !0)
      );
    }
  }
  function nonNull(e) {
    if (null == e) throw new Error(`Unexpected ${e} value.`);
    return e;
  }
  function assert(e) {
    if (!e) throw new Error('Assert fail');
  }
  const TSErrors = ParseErrorEnum`typescript`({
    AbstractMethodHasImplementation: ({ methodName: e }) =>
      `Method '${e}' cannot have an implementation because it is marked abstract.`,
    AbstractPropertyHasInitializer: ({ propertyName: e }) =>
      `Property '${e}' cannot have an initializer because it is marked abstract.`,
    AccessorCannotBeOptional:
      "An 'accessor' property cannot be declared optional.",
    AccessorCannotDeclareThisParameter:
      "'get' and 'set' accessors cannot declare 'this' parameters.",
    AccessorCannotHaveTypeParameters:
      'An accessor cannot have type parameters.',
    ClassMethodHasDeclare: "Class methods cannot have the 'declare' modifier.",
    ClassMethodHasReadonly:
      "Class methods cannot have the 'readonly' modifier.",
    ConstInitializerMustBeStringOrNumericLiteralOrLiteralEnumReference:
      "A 'const' initializer in an ambient context must be a string or numeric literal or literal enum reference.",
    ConstructorHasTypeParameters:
      'Type parameters cannot appear on a constructor declaration.',
    DeclareAccessor: ({ kind: e }) => `'declare' is not allowed in ${e}ters.`,
    DeclareClassFieldHasInitializer:
      'Initializers are not allowed in ambient contexts.',
    DeclareFunctionHasImplementation:
      'An implementation cannot be declared in ambient contexts.',
    DuplicateAccessibilityModifier: ({ modifier: e }) =>
      'Accessibility modifier already seen.',
    DuplicateModifier: ({ modifier: e }) => `Duplicate modifier: '${e}'.`,
    EmptyHeritageClauseType: ({ token: e }) => `'${e}' list cannot be empty.`,
    EmptyTypeArguments: 'Type argument list cannot be empty.',
    EmptyTypeParameters: 'Type parameter list cannot be empty.',
    ExpectedAmbientAfterExportDeclare:
      "'export declare' must be followed by an ambient declaration.",
    ImportAliasHasImportType: "An import alias can not use 'import type'.",
    ImportReflectionHasImportType:
      'An `import module` declaration can not use `type` modifier',
    IncompatibleModifiers: ({ modifiers: e }) =>
      `'${e[0]}' modifier cannot be used with '${e[1]}' modifier.`,
    IndexSignatureHasAbstract:
      "Index signatures cannot have the 'abstract' modifier.",
    IndexSignatureHasAccessibility: ({ modifier: e }) =>
      `Index signatures cannot have an accessibility modifier ('${e}').`,
    IndexSignatureHasDeclare:
      "Index signatures cannot have the 'declare' modifier.",
    IndexSignatureHasOverride:
      "'override' modifier cannot appear on an index signature.",
    IndexSignatureHasStatic:
      "Index signatures cannot have the 'static' modifier.",
    InitializerNotAllowedInAmbientContext:
      'Initializers are not allowed in ambient contexts.',
    InvalidModifierOnTypeMember: ({ modifier: e }) =>
      `'${e}' modifier cannot appear on a type member.`,
    InvalidModifierOnTypeParameter: ({ modifier: e }) =>
      `'${e}' modifier cannot appear on a type parameter.`,
    InvalidModifierOnTypeParameterPositions: ({ modifier: e }) =>
      `'${e}' modifier can only appear on a type parameter of a class, interface or type alias.`,
    InvalidModifiersOrder: ({ orderedModifiers: e }) =>
      `'${e[0]}' modifier must precede '${e[1]}' modifier.`,
    InvalidPropertyAccessAfterInstantiationExpression:
      'Invalid property access after an instantiation expression. You can either wrap the instantiation expression in parentheses, or delete the type arguments.',
    InvalidTupleMemberLabel:
      'Tuple members must be labeled with a simple identifier.',
    MissingInterfaceName:
      "'interface' declarations must be followed by an identifier.",
    NonAbstractClassHasAbstractMethod:
      'Abstract methods can only appear within an abstract class.',
    NonClassMethodPropertyHasAbstractModifer:
      "'abstract' modifier can only appear on a class, method, or property declaration.",
    OptionalTypeBeforeRequired:
      'A required element cannot follow an optional element.',
    OverrideNotInSubClass:
      "This member cannot have an 'override' modifier because its containing class does not extend another class.",
    PatternIsOptional:
      'A binding pattern parameter cannot be optional in an implementation signature.',
    PrivateElementHasAbstract:
      "Private elements cannot have the 'abstract' modifier.",
    PrivateElementHasAccessibility: ({ modifier: e }) =>
      `Private elements cannot have an accessibility modifier ('${e}').`,
    ReadonlyForMethodSignature:
      "'readonly' modifier can only appear on a property declaration or index signature.",
    ReservedArrowTypeParam:
      'This syntax is reserved in files with the .mts or .cts extension. Add a trailing comma, as in `<T,>() => ...`.',
    ReservedTypeAssertion:
      'This syntax is reserved in files with the .mts or .cts extension. Use an `as` expression instead.',
    SetAccessorCannotHaveOptionalParameter:
      "A 'set' accessor cannot have an optional parameter.",
    SetAccessorCannotHaveRestParameter:
      "A 'set' accessor cannot have rest parameter.",
    SetAccessorCannotHaveReturnType:
      "A 'set' accessor cannot have a return type annotation.",
    SingleTypeParameterWithoutTrailingComma: ({ typeParameterName: e }) =>
      `Single type parameter ${e} should have a trailing comma. Example usage: <${e},>.`,
    StaticBlockCannotHaveModifier:
      'Static class blocks cannot have any modifier.',
    TupleOptionalAfterType:
      'A labeled tuple optional element must be declared using a question mark after the name and before the colon (`name?: type`), rather than after the type (`name: type?`).',
    TypeAnnotationAfterAssign:
      'Type annotations must come before default assignments, e.g. instead of `age = 25: number` use `age: number = 25`.',
    TypeImportCannotSpecifyDefaultAndNamed:
      'A type-only import can specify a default import or named bindings, but not both.',
    TypeModifierIsUsedInTypeExports:
      "The 'type' modifier cannot be used on a named export when 'export type' is used on its export statement.",
    TypeModifierIsUsedInTypeImports:
      "The 'type' modifier cannot be used on a named import when 'import type' is used on its import statement.",
    UnexpectedParameterModifier:
      'A parameter property is only allowed in a constructor implementation.',
    UnexpectedReadonly:
      "'readonly' type modifier is only permitted on array and tuple literal types.",
    UnexpectedTypeAnnotation: 'Did not expect a type annotation here.',
    UnexpectedTypeCastInParameter:
      'Unexpected type cast in parameter position.',
    UnsupportedImportTypeArgument:
      'Argument in a type import must be a string literal.',
    UnsupportedParameterPropertyKind:
      'A parameter property may not be declared using a binding pattern.',
    UnsupportedSignatureParameterKind: ({ type: e }) =>
      `Name in a signature must be an Identifier, ObjectPattern or ArrayPattern, instead got ${e}.`
  });
  function keywordTypeFromName(e) {
    switch (e) {
      case 'any':
        return 'TSAnyKeyword';
      case 'boolean':
        return 'TSBooleanKeyword';
      case 'bigint':
        return 'TSBigIntKeyword';
      case 'never':
        return 'TSNeverKeyword';
      case 'number':
        return 'TSNumberKeyword';
      case 'object':
        return 'TSObjectKeyword';
      case 'string':
        return 'TSStringKeyword';
      case 'symbol':
        return 'TSSymbolKeyword';
      case 'undefined':
        return 'TSUndefinedKeyword';
      case 'unknown':
        return 'TSUnknownKeyword';
      default:
        return;
    }
  }
  function tsIsAccessModifier(e) {
    return 'private' === e || 'public' === e || 'protected' === e;
  }
  function tsIsVarianceAnnotations(e) {
    return 'in' === e || 'out' === e;
  }
  var typescript = e =>
    class extends e {
      constructor(...e) {
        super(...e),
          (this.tsParseInOutModifiers = this.tsParseModifiers.bind(this, {
            allowedModifiers: ['in', 'out'],
            disallowedModifiers: [
              'const',
              'public',
              'private',
              'protected',
              'readonly',
              'declare',
              'abstract',
              'override'
            ],
            errorTemplate: TSErrors.InvalidModifierOnTypeParameter
          })),
          (this.tsParseConstModifier = this.tsParseModifiers.bind(this, {
            allowedModifiers: ['const'],
            disallowedModifiers: ['in', 'out'],
            errorTemplate: TSErrors.InvalidModifierOnTypeParameterPositions
          })),
          (this.tsParseInOutConstModifiers = this.tsParseModifiers.bind(this, {
            allowedModifiers: ['in', 'out', 'const'],
            disallowedModifiers: [
              'public',
              'private',
              'protected',
              'readonly',
              'declare',
              'abstract',
              'override'
            ],
            errorTemplate: TSErrors.InvalidModifierOnTypeParameter
          }));
      }
      getScopeHandler() {
        return TypeScriptScopeHandler;
      }
      tsIsIdentifier() {
        return tokenIsIdentifier(this.state.type);
      }
      tsTokenCanFollowModifier() {
        return (
          this.match(0) ||
          this.match(5) ||
          this.match(55) ||
          this.match(21) ||
          this.match(138) ||
          this.isLiteralPropertyName()
        );
      }
      tsNextTokenOnSameLineAndCanFollowModifier() {
        return (
          this.next(),
          !this.hasPrecedingLineBreak() && this.tsTokenCanFollowModifier()
        );
      }
      tsNextTokenCanFollowModifier() {
        return this.match(106)
          ? (this.next(), this.tsTokenCanFollowModifier())
          : this.tsNextTokenOnSameLineAndCanFollowModifier();
      }
      tsParseModifier(e, t) {
        if (
          !tokenIsIdentifier(this.state.type) &&
          58 !== this.state.type &&
          75 !== this.state.type
        )
          return;
        const r = this.state.value;
        if (e.includes(r)) {
          if (t && this.tsIsStartOfStaticBlocks()) return;
          if (this.tsTryParse(this.tsNextTokenCanFollowModifier.bind(this)))
            return r;
        }
      }
      tsParseModifiers(
        {
          allowedModifiers: e,
          disallowedModifiers: t,
          stopOnStartOfClassStaticBlock: r,
          errorTemplate: s = TSErrors.InvalidModifierOnTypeMember
        },
        i
      ) {
        const n = (e, t, r, s) => {
            t === r &&
              i[s] &&
              this.raise(TSErrors.InvalidModifiersOrder, e, {
                orderedModifiers: [r, s]
              });
          },
          a = (e, t, r, s) => {
            ((i[r] && t === s) || (i[s] && t === r)) &&
              this.raise(TSErrors.IncompatibleModifiers, e, {
                modifiers: [r, s]
              });
          };
        for (;;) {
          const { startLoc: o } = this.state,
            c = this.tsParseModifier(e.concat(null != t ? t : []), r);
          if (!c) break;
          tsIsAccessModifier(c)
            ? i.accessibility
              ? this.raise(TSErrors.DuplicateAccessibilityModifier, o, {
                  modifier: c
                })
              : (n(o, c, c, 'override'),
                n(o, c, c, 'static'),
                n(o, c, c, 'readonly'),
                (i.accessibility = c))
            : tsIsVarianceAnnotations(c)
            ? (i[c] &&
                this.raise(TSErrors.DuplicateModifier, o, { modifier: c }),
              (i[c] = !0),
              n(o, c, 'in', 'out'))
            : (hasOwnProperty.call(i, c)
                ? this.raise(TSErrors.DuplicateModifier, o, { modifier: c })
                : (n(o, c, 'static', 'readonly'),
                  n(o, c, 'static', 'override'),
                  n(o, c, 'override', 'readonly'),
                  n(o, c, 'abstract', 'override'),
                  a(o, c, 'declare', 'override'),
                  a(o, c, 'static', 'abstract')),
              (i[c] = !0)),
            null != t && t.includes(c) && this.raise(s, o, { modifier: c });
        }
      }
      tsIsListTerminator(e) {
        switch (e) {
          case 'EnumMembers':
          case 'TypeMembers':
            return this.match(8);
          case 'HeritageClauseElement':
            return this.match(5);
          case 'TupleElementTypes':
            return this.match(3);
          case 'TypeParametersOrArguments':
            return this.match(48);
        }
      }
      tsParseList(e, t) {
        const r = [];
        for (; !this.tsIsListTerminator(e); ) r.push(t());
        return r;
      }
      tsParseDelimitedList(e, t, r) {
        return nonNull(this.tsParseDelimitedListWorker(e, t, !0, r));
      }
      tsParseDelimitedListWorker(e, t, r, s) {
        const i = [];
        let n = -1;
        for (; !this.tsIsListTerminator(e); ) {
          n = -1;
          const s = t();
          if (null == s) return;
          if ((i.push(s), !this.eat(12))) {
            if (this.tsIsListTerminator(e)) break;
            return void (r && this.expect(12));
          }
          n = this.state.lastTokStartLoc.index;
        }
        return s && (s.value = n), i;
      }
      tsParseBracketedList(e, t, r, s, i) {
        s || (r ? this.expect(0) : this.expect(47));
        const n = this.tsParseDelimitedList(e, t, i);
        return r ? this.expect(3) : this.expect(48), n;
      }
      tsParseImportType() {
        const e = this.startNode();
        return (
          this.expect(83),
          this.expect(10),
          this.match(133) ||
            this.raise(
              TSErrors.UnsupportedImportTypeArgument,
              this.state.startLoc
            ),
          (e.argument = super.parseExprAtom()),
          (this.hasPlugin('importAttributes') ||
            this.hasPlugin('importAssertions')) &&
            (e.options = null),
          this.eat(12) &&
            (this.expectImportAttributesPlugin(),
            this.match(11) ||
              ((e.options = super.parseMaybeAssignAllowIn()), this.eat(12))),
          this.expect(11),
          this.eat(16) && (e.qualifier = this.tsParseEntityName()),
          this.match(47) && (e.typeParameters = this.tsParseTypeArguments()),
          this.finishNode(e, 'TSImportType')
        );
      }
      tsParseEntityName(e = !0) {
        let t = this.parseIdentifier(e);
        for (; this.eat(16); ) {
          const r = this.startNodeAtNode(t);
          (r.left = t),
            (r.right = this.parseIdentifier(e)),
            (t = this.finishNode(r, 'TSQualifiedName'));
        }
        return t;
      }
      tsParseTypeReference() {
        const e = this.startNode();
        return (
          (e.typeName = this.tsParseEntityName()),
          !this.hasPrecedingLineBreak() &&
            this.match(47) &&
            (e.typeParameters = this.tsParseTypeArguments()),
          this.finishNode(e, 'TSTypeReference')
        );
      }
      tsParseThisTypePredicate(e) {
        this.next();
        const t = this.startNodeAtNode(e);
        return (
          (t.parameterName = e),
          (t.typeAnnotation = this.tsParseTypeAnnotation(!1)),
          (t.asserts = !1),
          this.finishNode(t, 'TSTypePredicate')
        );
      }
      tsParseThisTypeNode() {
        const e = this.startNode();
        return this.next(), this.finishNode(e, 'TSThisType');
      }
      tsParseTypeQuery() {
        const e = this.startNode();
        return (
          this.expect(87),
          this.match(83)
            ? (e.exprName = this.tsParseImportType())
            : (e.exprName = this.tsParseEntityName()),
          !this.hasPrecedingLineBreak() &&
            this.match(47) &&
            (e.typeParameters = this.tsParseTypeArguments()),
          this.finishNode(e, 'TSTypeQuery')
        );
      }
      tsParseTypeParameter(e) {
        const t = this.startNode();
        return (
          e(t),
          (t.name = this.tsParseTypeParameterName()),
          (t.constraint = this.tsEatThenParseType(81)),
          (t.default = this.tsEatThenParseType(29)),
          this.finishNode(t, 'TSTypeParameter')
        );
      }
      tsTryParseTypeParameters(e) {
        if (this.match(47)) return this.tsParseTypeParameters(e);
      }
      tsParseTypeParameters(e) {
        const t = this.startNode();
        this.match(47) || this.match(142) ? this.next() : this.unexpected();
        const r = { value: -1 };
        return (
          (t.params = this.tsParseBracketedList(
            'TypeParametersOrArguments',
            this.tsParseTypeParameter.bind(this, e),
            !1,
            !0,
            r
          )),
          0 === t.params.length && this.raise(TSErrors.EmptyTypeParameters, t),
          -1 !== r.value && this.addExtra(t, 'trailingComma', r.value),
          this.finishNode(t, 'TSTypeParameterDeclaration')
        );
      }
      tsFillSignature(e, t) {
        const r = 19 === e,
          s = 'typeAnnotation';
        (t.typeParameters = this.tsTryParseTypeParameters(
          this.tsParseConstModifier
        )),
          this.expect(10),
          (t.parameters = this.tsParseBindingListForSignature()),
          (r || this.match(e)) &&
            (t[s] = this.tsParseTypeOrTypePredicateAnnotation(e));
      }
      tsParseBindingListForSignature() {
        const e = super.parseBindingList(11, 41, 2);
        for (const t of e) {
          const { type: e } = t;
          ('AssignmentPattern' !== e && 'TSParameterProperty' !== e) ||
            this.raise(TSErrors.UnsupportedSignatureParameterKind, t, {
              type: e
            });
        }
        return e;
      }
      tsParseTypeMemberSemicolon() {
        this.eat(12) || this.isLineTerminator() || this.expect(13);
      }
      tsParseSignatureMember(e, t) {
        return (
          this.tsFillSignature(14, t),
          this.tsParseTypeMemberSemicolon(),
          this.finishNode(t, e)
        );
      }
      tsIsUnambiguouslyIndexSignature() {
        return (
          this.next(),
          !!tokenIsIdentifier(this.state.type) && (this.next(), this.match(14))
        );
      }
      tsTryParseIndexSignature(e) {
        if (
          !this.match(0) ||
          !this.tsLookAhead(this.tsIsUnambiguouslyIndexSignature.bind(this))
        )
          return;
        this.expect(0);
        const t = this.parseIdentifier();
        (t.typeAnnotation = this.tsParseTypeAnnotation()),
          this.resetEndLocation(t),
          this.expect(3),
          (e.parameters = [t]);
        const r = this.tsTryParseTypeAnnotation();
        return (
          r && (e.typeAnnotation = r),
          this.tsParseTypeMemberSemicolon(),
          this.finishNode(e, 'TSIndexSignature')
        );
      }
      tsParsePropertyOrMethodSignature(e, t) {
        this.eat(17) && (e.optional = !0);
        const r = e;
        if (this.match(10) || this.match(47)) {
          t && this.raise(TSErrors.ReadonlyForMethodSignature, e);
          const s = r;
          s.kind &&
            this.match(47) &&
            this.raise(
              TSErrors.AccessorCannotHaveTypeParameters,
              this.state.curPosition()
            ),
            this.tsFillSignature(14, s),
            this.tsParseTypeMemberSemicolon();
          const i = 'parameters',
            n = 'typeAnnotation';
          if ('get' === s.kind)
            s[i].length > 0 &&
              (this.raise(Errors.BadGetterArity, this.state.curPosition()),
              this.isThisParam(s[i][0]) &&
                this.raise(
                  TSErrors.AccessorCannotDeclareThisParameter,
                  this.state.curPosition()
                ));
          else if ('set' === s.kind) {
            if (1 !== s[i].length)
              this.raise(Errors.BadSetterArity, this.state.curPosition());
            else {
              const e = s[i][0];
              this.isThisParam(e) &&
                this.raise(
                  TSErrors.AccessorCannotDeclareThisParameter,
                  this.state.curPosition()
                ),
                'Identifier' === e.type &&
                  e.optional &&
                  this.raise(
                    TSErrors.SetAccessorCannotHaveOptionalParameter,
                    this.state.curPosition()
                  ),
                'RestElement' === e.type &&
                  this.raise(
                    TSErrors.SetAccessorCannotHaveRestParameter,
                    this.state.curPosition()
                  );
            }
            s[n] && this.raise(TSErrors.SetAccessorCannotHaveReturnType, s[n]);
          } else s.kind = 'method';
          return this.finishNode(s, 'TSMethodSignature');
        }
        {
          const e = r;
          t && (e.readonly = !0);
          const s = this.tsTryParseTypeAnnotation();
          return (
            s && (e.typeAnnotation = s),
            this.tsParseTypeMemberSemicolon(),
            this.finishNode(e, 'TSPropertySignature')
          );
        }
      }
      tsParseTypeMember() {
        const e = this.startNode();
        if (this.match(10) || this.match(47))
          return this.tsParseSignatureMember('TSCallSignatureDeclaration', e);
        if (this.match(77)) {
          const t = this.startNode();
          return (
            this.next(),
            this.match(10) || this.match(47)
              ? this.tsParseSignatureMember(
                  'TSConstructSignatureDeclaration',
                  e
                )
              : ((e.key = this.createIdentifier(t, 'new')),
                this.tsParsePropertyOrMethodSignature(e, !1))
          );
        }
        this.tsParseModifiers(
          {
            allowedModifiers: ['readonly'],
            disallowedModifiers: [
              'declare',
              'abstract',
              'private',
              'protected',
              'public',
              'static',
              'override'
            ]
          },
          e
        );
        const t = this.tsTryParseIndexSignature(e);
        return (
          t ||
          (super.parsePropertyName(e),
          e.computed ||
            'Identifier' !== e.key.type ||
            ('get' !== e.key.name && 'set' !== e.key.name) ||
            !this.tsTokenCanFollowModifier() ||
            ((e.kind = e.key.name), super.parsePropertyName(e)),
          this.tsParsePropertyOrMethodSignature(e, !!e.readonly))
        );
      }
      tsParseTypeLiteral() {
        const e = this.startNode();
        return (
          (e.members = this.tsParseObjectTypeMembers()),
          this.finishNode(e, 'TSTypeLiteral')
        );
      }
      tsParseObjectTypeMembers() {
        this.expect(5);
        const e = this.tsParseList(
          'TypeMembers',
          this.tsParseTypeMember.bind(this)
        );
        return this.expect(8), e;
      }
      tsIsStartOfMappedType() {
        return (
          this.next(),
          this.eat(53)
            ? this.isContextual(122)
            : (this.isContextual(122) && this.next(),
              !!this.match(0) &&
                (this.next(),
                !!this.tsIsIdentifier() && (this.next(), this.match(58))))
        );
      }
      tsParseMappedType() {
        const e = this.startNode();
        this.expect(5),
          this.match(53)
            ? ((e.readonly = this.state.value),
              this.next(),
              this.expectContextual(122))
            : this.eatContextual(122) && (e.readonly = !0),
          this.expect(0);
        {
          const t = this.startNode();
          (t.name = this.tsParseTypeParameterName()),
            (t.constraint = this.tsExpectThenParseType(58)),
            (e.typeParameter = this.finishNode(t, 'TSTypeParameter'));
        }
        return (
          (e.nameType = this.eatContextual(93) ? this.tsParseType() : null),
          this.expect(3),
          this.match(53)
            ? ((e.optional = this.state.value), this.next(), this.expect(17))
            : this.eat(17) && (e.optional = !0),
          (e.typeAnnotation = this.tsTryParseType()),
          this.semicolon(),
          this.expect(8),
          this.finishNode(e, 'TSMappedType')
        );
      }
      tsParseTupleType() {
        const e = this.startNode();
        e.elementTypes = this.tsParseBracketedList(
          'TupleElementTypes',
          this.tsParseTupleElementType.bind(this),
          !0,
          !1
        );
        let t = !1;
        return (
          e.elementTypes.forEach(e => {
            const { type: r } = e;
            !t ||
              'TSRestType' === r ||
              'TSOptionalType' === r ||
              ('TSNamedTupleMember' === r && e.optional) ||
              this.raise(TSErrors.OptionalTypeBeforeRequired, e),
              t ||
                (t =
                  ('TSNamedTupleMember' === r && e.optional) ||
                  'TSOptionalType' === r);
          }),
          this.finishNode(e, 'TSTupleType')
        );
      }
      tsParseTupleElementType() {
        const { startLoc: e } = this.state,
          t = this.eat(21);
        let r, s, i, n;
        const a = tokenIsKeywordOrIdentifier(this.state.type)
          ? this.lookaheadCharCode()
          : null;
        if (58 === a)
          (r = !0),
            (i = !1),
            (s = this.parseIdentifier(!0)),
            this.expect(14),
            (n = this.tsParseType());
        else if (63 === a) {
          i = !0;
          const e = this.state.startLoc,
            t = this.state.value,
            a = this.tsParseNonArrayType();
          58 === this.lookaheadCharCode()
            ? ((r = !0),
              (s = this.createIdentifier(this.startNodeAt(e), t)),
              this.expect(17),
              this.expect(14),
              (n = this.tsParseType()))
            : ((r = !1), (n = a), this.expect(17));
        } else (n = this.tsParseType()), (i = this.eat(17)), (r = this.eat(14));
        if (r) {
          let e;
          s
            ? ((e = this.startNodeAtNode(s)),
              (e.optional = i),
              (e.label = s),
              (e.elementType = n),
              this.eat(17) &&
                ((e.optional = !0),
                this.raise(
                  TSErrors.TupleOptionalAfterType,
                  this.state.lastTokStartLoc
                )))
            : ((e = this.startNodeAtNode(n)),
              (e.optional = i),
              this.raise(TSErrors.InvalidTupleMemberLabel, n),
              (e.label = n),
              (e.elementType = this.tsParseType())),
            (n = this.finishNode(e, 'TSNamedTupleMember'));
        } else if (i) {
          const e = this.startNodeAtNode(n);
          (e.typeAnnotation = n), (n = this.finishNode(e, 'TSOptionalType'));
        }
        if (t) {
          const t = this.startNodeAt(e);
          (t.typeAnnotation = n), (n = this.finishNode(t, 'TSRestType'));
        }
        return n;
      }
      tsParseParenthesizedType() {
        const e = this.startNode();
        return (
          this.expect(10),
          (e.typeAnnotation = this.tsParseType()),
          this.expect(11),
          this.finishNode(e, 'TSParenthesizedType')
        );
      }
      tsParseFunctionOrConstructorType(e, t) {
        const r = this.startNode();
        return (
          'TSConstructorType' === e &&
            ((r.abstract = !!t), t && this.next(), this.next()),
          this.tsInAllowConditionalTypesContext(() =>
            this.tsFillSignature(19, r)
          ),
          this.finishNode(r, e)
        );
      }
      tsParseLiteralTypeNode() {
        const e = this.startNode();
        switch (this.state.type) {
          case 134:
          case 135:
          case 133:
          case 85:
          case 86:
            e.literal = super.parseExprAtom();
            break;
          default:
            this.unexpected();
        }
        return this.finishNode(e, 'TSLiteralType');
      }
      tsParseTemplateLiteralType() {
        const e = this.startNode();
        return (
          (e.literal = super.parseTemplate(!1)),
          this.finishNode(e, 'TSLiteralType')
        );
      }
      parseTemplateSubstitution() {
        return this.state.inType
          ? this.tsParseType()
          : super.parseTemplateSubstitution();
      }
      tsParseThisTypeOrThisTypePredicate() {
        const e = this.tsParseThisTypeNode();
        return this.isContextual(116) && !this.hasPrecedingLineBreak()
          ? this.tsParseThisTypePredicate(e)
          : e;
      }
      tsParseNonArrayType() {
        switch (this.state.type) {
          case 133:
          case 134:
          case 135:
          case 85:
          case 86:
            return this.tsParseLiteralTypeNode();
          case 53:
            if ('-' === this.state.value) {
              const e = this.startNode(),
                t = this.lookahead();
              return (
                134 !== t.type && 135 !== t.type && this.unexpected(),
                (e.literal = this.parseMaybeUnary()),
                this.finishNode(e, 'TSLiteralType')
              );
            }
            break;
          case 78:
            return this.tsParseThisTypeOrThisTypePredicate();
          case 87:
            return this.tsParseTypeQuery();
          case 83:
            return this.tsParseImportType();
          case 5:
            return this.tsLookAhead(this.tsIsStartOfMappedType.bind(this))
              ? this.tsParseMappedType()
              : this.tsParseTypeLiteral();
          case 0:
            return this.tsParseTupleType();
          case 10:
            return this.tsParseParenthesizedType();
          case 25:
          case 24:
            return this.tsParseTemplateLiteralType();
          default: {
            const { type: e } = this.state;
            if (tokenIsIdentifier(e) || 88 === e || 84 === e) {
              const t =
                88 === e
                  ? 'TSVoidKeyword'
                  : 84 === e
                  ? 'TSNullKeyword'
                  : keywordTypeFromName(this.state.value);
              if (void 0 !== t && 46 !== this.lookaheadCharCode()) {
                const e = this.startNode();
                return this.next(), this.finishNode(e, t);
              }
              return this.tsParseTypeReference();
            }
          }
        }
        this.unexpected();
      }
      tsParseArrayTypeOrHigher() {
        let e = this.tsParseNonArrayType();
        for (; !this.hasPrecedingLineBreak() && this.eat(0); )
          if (this.match(3)) {
            const t = this.startNodeAtNode(e);
            (t.elementType = e),
              this.expect(3),
              (e = this.finishNode(t, 'TSArrayType'));
          } else {
            const t = this.startNodeAtNode(e);
            (t.objectType = e),
              (t.indexType = this.tsParseType()),
              this.expect(3),
              (e = this.finishNode(t, 'TSIndexedAccessType'));
          }
        return e;
      }
      tsParseTypeOperator() {
        const e = this.startNode(),
          t = this.state.value;
        return (
          this.next(),
          (e.operator = t),
          (e.typeAnnotation = this.tsParseTypeOperatorOrHigher()),
          'readonly' === t && this.tsCheckTypeAnnotationForReadOnly(e),
          this.finishNode(e, 'TSTypeOperator')
        );
      }
      tsCheckTypeAnnotationForReadOnly(e) {
        switch (e.typeAnnotation.type) {
          case 'TSTupleType':
          case 'TSArrayType':
            return;
          default:
            this.raise(TSErrors.UnexpectedReadonly, e);
        }
      }
      tsParseInferType() {
        const e = this.startNode();
        this.expectContextual(115);
        const t = this.startNode();
        return (
          (t.name = this.tsParseTypeParameterName()),
          (t.constraint = this.tsTryParse(() =>
            this.tsParseConstraintForInferType()
          )),
          (e.typeParameter = this.finishNode(t, 'TSTypeParameter')),
          this.finishNode(e, 'TSInferType')
        );
      }
      tsParseConstraintForInferType() {
        if (this.eat(81)) {
          const e = this.tsInDisallowConditionalTypesContext(() =>
            this.tsParseType()
          );
          if (this.state.inDisallowConditionalTypesContext || !this.match(17))
            return e;
        }
      }
      tsParseTypeOperatorOrHigher() {
        return tokenIsTSTypeOperator(this.state.type) && !this.state.containsEsc
          ? this.tsParseTypeOperator()
          : this.isContextual(115)
          ? this.tsParseInferType()
          : this.tsInAllowConditionalTypesContext(() =>
              this.tsParseArrayTypeOrHigher()
            );
      }
      tsParseUnionOrIntersectionType(e, t, r) {
        const s = this.startNode(),
          i = this.eat(r),
          n = [];
        do {
          n.push(t());
        } while (this.eat(r));
        return 1 !== n.length || i
          ? ((s.types = n), this.finishNode(s, e))
          : n[0];
      }
      tsParseIntersectionTypeOrHigher() {
        return this.tsParseUnionOrIntersectionType(
          'TSIntersectionType',
          this.tsParseTypeOperatorOrHigher.bind(this),
          45
        );
      }
      tsParseUnionTypeOrHigher() {
        return this.tsParseUnionOrIntersectionType(
          'TSUnionType',
          this.tsParseIntersectionTypeOrHigher.bind(this),
          43
        );
      }
      tsIsStartOfFunctionType() {
        return (
          !!this.match(47) ||
          (this.match(10) &&
            this.tsLookAhead(
              this.tsIsUnambiguouslyStartOfFunctionType.bind(this)
            ))
        );
      }
      tsSkipParameterStart() {
        if (tokenIsIdentifier(this.state.type) || this.match(78))
          return this.next(), !0;
        if (this.match(5)) {
          const { errors: e } = this.state,
            t = e.length;
          try {
            return this.parseObjectLike(8, !0), e.length === t;
          } catch (e) {
            return !1;
          }
        }
        if (this.match(0)) {
          this.next();
          const { errors: e } = this.state,
            t = e.length;
          try {
            return super.parseBindingList(3, 93, 1), e.length === t;
          } catch (e) {
            return !1;
          }
        }
        return !1;
      }
      tsIsUnambiguouslyStartOfFunctionType() {
        if ((this.next(), this.match(11) || this.match(21))) return !0;
        if (this.tsSkipParameterStart()) {
          if (
            this.match(14) ||
            this.match(12) ||
            this.match(17) ||
            this.match(29)
          )
            return !0;
          if (this.match(11) && (this.next(), this.match(19))) return !0;
        }
        return !1;
      }
      tsParseTypeOrTypePredicateAnnotation(e) {
        return this.tsInType(() => {
          const t = this.startNode();
          this.expect(e);
          const r = this.startNode(),
            s = !!this.tsTryParse(this.tsParseTypePredicateAsserts.bind(this));
          if (s && this.match(78)) {
            let e = this.tsParseThisTypeOrThisTypePredicate();
            return (
              'TSThisType' === e.type
                ? ((r.parameterName = e),
                  (r.asserts = !0),
                  (r.typeAnnotation = null),
                  (e = this.finishNode(r, 'TSTypePredicate')))
                : (this.resetStartLocationFromNode(e, r), (e.asserts = !0)),
              (t.typeAnnotation = e),
              this.finishNode(t, 'TSTypeAnnotation')
            );
          }
          const i =
            this.tsIsIdentifier() &&
            this.tsTryParse(this.tsParseTypePredicatePrefix.bind(this));
          if (!i)
            return s
              ? ((r.parameterName = this.parseIdentifier()),
                (r.asserts = s),
                (r.typeAnnotation = null),
                (t.typeAnnotation = this.finishNode(r, 'TSTypePredicate')),
                this.finishNode(t, 'TSTypeAnnotation'))
              : this.tsParseTypeAnnotation(!1, t);
          const n = this.tsParseTypeAnnotation(!1);
          return (
            (r.parameterName = i),
            (r.typeAnnotation = n),
            (r.asserts = s),
            (t.typeAnnotation = this.finishNode(r, 'TSTypePredicate')),
            this.finishNode(t, 'TSTypeAnnotation')
          );
        });
      }
      tsTryParseTypeOrTypePredicateAnnotation() {
        if (this.match(14))
          return this.tsParseTypeOrTypePredicateAnnotation(14);
      }
      tsTryParseTypeAnnotation() {
        if (this.match(14)) return this.tsParseTypeAnnotation();
      }
      tsTryParseType() {
        return this.tsEatThenParseType(14);
      }
      tsParseTypePredicatePrefix() {
        const e = this.parseIdentifier();
        if (this.isContextual(116) && !this.hasPrecedingLineBreak())
          return this.next(), e;
      }
      tsParseTypePredicateAsserts() {
        if (109 !== this.state.type) return !1;
        const e = this.state.containsEsc;
        return (
          this.next(),
          !(!tokenIsIdentifier(this.state.type) && !this.match(78)) &&
            (e &&
              this.raise(
                Errors.InvalidEscapedReservedWord,
                this.state.lastTokStartLoc,
                { reservedWord: 'asserts' }
              ),
            !0)
        );
      }
      tsParseTypeAnnotation(e = !0, t = this.startNode()) {
        return (
          this.tsInType(() => {
            e && this.expect(14), (t.typeAnnotation = this.tsParseType());
          }),
          this.finishNode(t, 'TSTypeAnnotation')
        );
      }
      tsParseType() {
        assert(this.state.inType);
        const e = this.tsParseNonConditionalType();
        if (
          this.state.inDisallowConditionalTypesContext ||
          this.hasPrecedingLineBreak() ||
          !this.eat(81)
        )
          return e;
        const t = this.startNodeAtNode(e);
        return (
          (t.checkType = e),
          (t.extendsType = this.tsInDisallowConditionalTypesContext(() =>
            this.tsParseNonConditionalType()
          )),
          this.expect(17),
          (t.trueType = this.tsInAllowConditionalTypesContext(() =>
            this.tsParseType()
          )),
          this.expect(14),
          (t.falseType = this.tsInAllowConditionalTypesContext(() =>
            this.tsParseType()
          )),
          this.finishNode(t, 'TSConditionalType')
        );
      }
      isAbstractConstructorSignature() {
        return this.isContextual(124) && 77 === this.lookahead().type;
      }
      tsParseNonConditionalType() {
        return this.tsIsStartOfFunctionType()
          ? this.tsParseFunctionOrConstructorType('TSFunctionType')
          : this.match(77)
          ? this.tsParseFunctionOrConstructorType('TSConstructorType')
          : this.isAbstractConstructorSignature()
          ? this.tsParseFunctionOrConstructorType('TSConstructorType', !0)
          : this.tsParseUnionTypeOrHigher();
      }
      tsParseTypeAssertion() {
        this.getPluginOption('typescript', 'disallowAmbiguousJSXLike') &&
          this.raise(TSErrors.ReservedTypeAssertion, this.state.startLoc);
        const e = this.startNode();
        return (
          (e.typeAnnotation = this.tsInType(
            () => (
              this.next(),
              this.match(75) ? this.tsParseTypeReference() : this.tsParseType()
            )
          )),
          this.expect(48),
          (e.expression = this.parseMaybeUnary()),
          this.finishNode(e, 'TSTypeAssertion')
        );
      }
      tsParseHeritageClause(e) {
        const t = this.state.startLoc,
          r = this.tsParseDelimitedList('HeritageClauseElement', () => {
            const e = this.startNode();
            return (
              (e.expression = this.tsParseEntityName()),
              this.match(47) &&
                (e.typeParameters = this.tsParseTypeArguments()),
              this.finishNode(e, 'TSExpressionWithTypeArguments')
            );
          });
        return (
          r.length ||
            this.raise(TSErrors.EmptyHeritageClauseType, t, { token: e }),
          r
        );
      }
      tsParseInterfaceDeclaration(e, t = {}) {
        if (this.hasFollowingLineBreak()) return null;
        this.expectContextual(129),
          t.declare && (e.declare = !0),
          tokenIsIdentifier(this.state.type)
            ? ((e.id = this.parseIdentifier()), this.checkIdentifier(e.id, 130))
            : ((e.id = null),
              this.raise(TSErrors.MissingInterfaceName, this.state.startLoc)),
          (e.typeParameters = this.tsTryParseTypeParameters(
            this.tsParseInOutConstModifiers
          )),
          this.eat(81) && (e.extends = this.tsParseHeritageClause('extends'));
        const r = this.startNode();
        return (
          (r.body = this.tsInType(this.tsParseObjectTypeMembers.bind(this))),
          (e.body = this.finishNode(r, 'TSInterfaceBody')),
          this.finishNode(e, 'TSInterfaceDeclaration')
        );
      }
      tsParseTypeAliasDeclaration(e) {
        return (
          (e.id = this.parseIdentifier()),
          this.checkIdentifier(e.id, 2),
          (e.typeAnnotation = this.tsInType(() => {
            if (
              ((e.typeParameters = this.tsTryParseTypeParameters(
                this.tsParseInOutModifiers
              )),
              this.expect(29),
              this.isContextual(114) && 16 !== this.lookahead().type)
            ) {
              const e = this.startNode();
              return this.next(), this.finishNode(e, 'TSIntrinsicKeyword');
            }
            return this.tsParseType();
          })),
          this.semicolon(),
          this.finishNode(e, 'TSTypeAliasDeclaration')
        );
      }
      tsInNoContext(e) {
        const t = this.state.context;
        this.state.context = [t[0]];
        try {
          return e();
        } finally {
          this.state.context = t;
        }
      }
      tsInType(e) {
        const t = this.state.inType;
        this.state.inType = !0;
        try {
          return e();
        } finally {
          this.state.inType = t;
        }
      }
      tsInDisallowConditionalTypesContext(e) {
        const t = this.state.inDisallowConditionalTypesContext;
        this.state.inDisallowConditionalTypesContext = !0;
        try {
          return e();
        } finally {
          this.state.inDisallowConditionalTypesContext = t;
        }
      }
      tsInAllowConditionalTypesContext(e) {
        const t = this.state.inDisallowConditionalTypesContext;
        this.state.inDisallowConditionalTypesContext = !1;
        try {
          return e();
        } finally {
          this.state.inDisallowConditionalTypesContext = t;
        }
      }
      tsEatThenParseType(e) {
        if (this.match(e)) return this.tsNextThenParseType();
      }
      tsExpectThenParseType(e) {
        return this.tsInType(() => (this.expect(e), this.tsParseType()));
      }
      tsNextThenParseType() {
        return this.tsInType(() => (this.next(), this.tsParseType()));
      }
      tsParseEnumMember() {
        const e = this.startNode();
        return (
          (e.id = this.match(133)
            ? super.parseStringLiteral(this.state.value)
            : this.parseIdentifier(!0)),
          this.eat(29) && (e.initializer = super.parseMaybeAssignAllowIn()),
          this.finishNode(e, 'TSEnumMember')
        );
      }
      tsParseEnumDeclaration(e, t = {}) {
        return (
          t.const && (e.const = !0),
          t.declare && (e.declare = !0),
          this.expectContextual(126),
          (e.id = this.parseIdentifier()),
          this.checkIdentifier(e.id, e.const ? 8971 : 8459),
          this.expect(5),
          (e.members = this.tsParseDelimitedList(
            'EnumMembers',
            this.tsParseEnumMember.bind(this)
          )),
          this.expect(8),
          this.finishNode(e, 'TSEnumDeclaration')
        );
      }
      tsParseModuleBlock() {
        const e = this.startNode();
        return (
          this.scope.enter(0),
          this.expect(5),
          super.parseBlockOrModuleBlockBody((e.body = []), void 0, !0, 8),
          this.scope.exit(),
          this.finishNode(e, 'TSModuleBlock')
        );
      }
      tsParseModuleOrNamespaceDeclaration(e, t = !1) {
        if (
          ((e.id = this.parseIdentifier()),
          t || this.checkIdentifier(e.id, 1024),
          this.eat(16))
        ) {
          const t = this.startNode();
          this.tsParseModuleOrNamespaceDeclaration(t, !0), (e.body = t);
        } else
          this.scope.enter(256),
            this.prodParam.enter(0),
            (e.body = this.tsParseModuleBlock()),
            this.prodParam.exit(),
            this.scope.exit();
        return this.finishNode(e, 'TSModuleDeclaration');
      }
      tsParseAmbientExternalModuleDeclaration(e) {
        return (
          this.isContextual(112)
            ? ((e.global = !0), (e.id = this.parseIdentifier()))
            : this.match(133)
            ? (e.id = super.parseStringLiteral(this.state.value))
            : this.unexpected(),
          this.match(5)
            ? (this.scope.enter(256),
              this.prodParam.enter(0),
              (e.body = this.tsParseModuleBlock()),
              this.prodParam.exit(),
              this.scope.exit())
            : this.semicolon(),
          this.finishNode(e, 'TSModuleDeclaration')
        );
      }
      tsParseImportEqualsDeclaration(e, t, r) {
        (e.isExport = r || !1),
          (e.id = t || this.parseIdentifier()),
          this.checkIdentifier(e.id, 4096),
          this.expect(29);
        const s = this.tsParseModuleReference();
        return (
          'type' === e.importKind &&
            'TSExternalModuleReference' !== s.type &&
            this.raise(TSErrors.ImportAliasHasImportType, s),
          (e.moduleReference = s),
          this.semicolon(),
          this.finishNode(e, 'TSImportEqualsDeclaration')
        );
      }
      tsIsExternalModuleReference() {
        return this.isContextual(119) && 40 === this.lookaheadCharCode();
      }
      tsParseModuleReference() {
        return this.tsIsExternalModuleReference()
          ? this.tsParseExternalModuleReference()
          : this.tsParseEntityName(!1);
      }
      tsParseExternalModuleReference() {
        const e = this.startNode();
        return (
          this.expectContextual(119),
          this.expect(10),
          this.match(133) || this.unexpected(),
          (e.expression = super.parseExprAtom()),
          this.expect(11),
          (this.sawUnambiguousESM = !0),
          this.finishNode(e, 'TSExternalModuleReference')
        );
      }
      tsLookAhead(e) {
        const t = this.state.clone(),
          r = e();
        return (this.state = t), r;
      }
      tsTryParseAndCatch(e) {
        const t = this.tryParse(t => e() || t());
        if (!t.aborted && t.node)
          return t.error && (this.state = t.failState), t.node;
      }
      tsTryParse(e) {
        const t = this.state.clone(),
          r = e();
        if (void 0 !== r && !1 !== r) return r;
        this.state = t;
      }
      tsTryParseDeclare(e) {
        if (this.isLineTerminator()) return;
        let t,
          r = this.state.type;
        return (
          this.isContextual(100) && ((r = 74), (t = 'let')),
          this.tsInAmbientContext(() => {
            switch (r) {
              case 68:
                return (
                  (e.declare = !0), super.parseFunctionStatement(e, !1, !1)
                );
              case 80:
                return (e.declare = !0), this.parseClass(e, !0, !1);
              case 126:
                return this.tsParseEnumDeclaration(e, { declare: !0 });
              case 112:
                return this.tsParseAmbientExternalModuleDeclaration(e);
              case 75:
              case 74:
                return this.match(75) && this.isLookaheadContextual('enum')
                  ? (this.expect(75),
                    this.tsParseEnumDeclaration(e, { const: !0, declare: !0 }))
                  : ((e.declare = !0),
                    this.parseVarStatement(e, t || this.state.value, !0));
              case 129: {
                const t = this.tsParseInterfaceDeclaration(e, { declare: !0 });
                if (t) return t;
              }
              default:
                if (tokenIsIdentifier(r))
                  return this.tsParseDeclaration(e, this.state.value, !0, null);
            }
          })
        );
      }
      tsTryParseExportDeclaration() {
        return this.tsParseDeclaration(
          this.startNode(),
          this.state.value,
          !0,
          null
        );
      }
      tsParseExpressionStatement(e, t, r) {
        switch (t.name) {
          case 'declare': {
            const t = this.tsTryParseDeclare(e);
            return t && (t.declare = !0), t;
          }
          case 'global':
            if (this.match(5)) {
              this.scope.enter(256), this.prodParam.enter(0);
              const r = e;
              return (
                (r.global = !0),
                (r.id = t),
                (r.body = this.tsParseModuleBlock()),
                this.scope.exit(),
                this.prodParam.exit(),
                this.finishNode(r, 'TSModuleDeclaration')
              );
            }
            break;
          default:
            return this.tsParseDeclaration(e, t.name, !1, r);
        }
      }
      tsParseDeclaration(e, t, r, s) {
        switch (t) {
          case 'abstract':
            if (
              this.tsCheckLineTerminator(r) &&
              (this.match(80) || tokenIsIdentifier(this.state.type))
            )
              return this.tsParseAbstractDeclaration(e, s);
            break;
          case 'module':
            if (this.tsCheckLineTerminator(r)) {
              if (this.match(133))
                return this.tsParseAmbientExternalModuleDeclaration(e);
              if (tokenIsIdentifier(this.state.type))
                return this.tsParseModuleOrNamespaceDeclaration(e);
            }
            break;
          case 'namespace':
            if (
              this.tsCheckLineTerminator(r) &&
              tokenIsIdentifier(this.state.type)
            )
              return this.tsParseModuleOrNamespaceDeclaration(e);
            break;
          case 'type':
            if (
              this.tsCheckLineTerminator(r) &&
              tokenIsIdentifier(this.state.type)
            )
              return this.tsParseTypeAliasDeclaration(e);
        }
      }
      tsCheckLineTerminator(e) {
        return e
          ? !this.hasFollowingLineBreak() && (this.next(), !0)
          : !this.isLineTerminator();
      }
      tsTryParseGenericAsyncArrowFunction(e) {
        if (!this.match(47)) return;
        const t = this.state.maybeInArrowParameters;
        this.state.maybeInArrowParameters = !0;
        const r = this.tsTryParseAndCatch(() => {
          const t = this.startNodeAt(e);
          return (
            (t.typeParameters = this.tsParseTypeParameters(
              this.tsParseConstModifier
            )),
            super.parseFunctionParams(t),
            (t.returnType = this.tsTryParseTypeOrTypePredicateAnnotation()),
            this.expect(19),
            t
          );
        });
        return (
          (this.state.maybeInArrowParameters = t),
          r ? super.parseArrowExpression(r, null, !0) : void 0
        );
      }
      tsParseTypeArgumentsInExpression() {
        if (47 === this.reScan_lt()) return this.tsParseTypeArguments();
      }
      tsParseTypeArguments() {
        const e = this.startNode();
        return (
          (e.params = this.tsInType(() =>
            this.tsInNoContext(
              () => (
                this.expect(47),
                this.tsParseDelimitedList(
                  'TypeParametersOrArguments',
                  this.tsParseType.bind(this)
                )
              )
            )
          )),
          0 === e.params.length
            ? this.raise(TSErrors.EmptyTypeArguments, e)
            : this.state.inType ||
              this.curContext() !== types.brace ||
              this.reScan_lt_gt(),
          this.expect(48),
          this.finishNode(e, 'TSTypeParameterInstantiation')
        );
      }
      tsIsDeclarationStart() {
        return tokenIsTSDeclarationStart(this.state.type);
      }
      isExportDefaultSpecifier() {
        return !this.tsIsDeclarationStart() && super.isExportDefaultSpecifier();
      }
      parseAssignableListItem(e, t) {
        const r = this.state.startLoc,
          s = {};
        this.tsParseModifiers(
          {
            allowedModifiers: [
              'public',
              'private',
              'protected',
              'override',
              'readonly'
            ]
          },
          s
        );
        const i = s.accessibility,
          n = s.override,
          a = s.readonly;
        4 & e ||
          !(i || a || n) ||
          this.raise(TSErrors.UnexpectedParameterModifier, r);
        const o = this.parseMaybeDefault();
        this.parseAssignableListItemTypes(o, e);
        const c = this.parseMaybeDefault(o.loc.start, o);
        if (i || a || n) {
          const e = this.startNodeAt(r);
          return (
            t.length && (e.decorators = t),
            i && (e.accessibility = i),
            a && (e.readonly = a),
            n && (e.override = n),
            'Identifier' !== c.type &&
              'AssignmentPattern' !== c.type &&
              this.raise(TSErrors.UnsupportedParameterPropertyKind, e),
            (e.parameter = c),
            this.finishNode(e, 'TSParameterProperty')
          );
        }
        return t.length && (o.decorators = t), c;
      }
      isSimpleParameter(e) {
        return (
          ('TSParameterProperty' === e.type &&
            super.isSimpleParameter(e.parameter)) ||
          super.isSimpleParameter(e)
        );
      }
      tsDisallowOptionalPattern(e) {
        for (const t of e.params)
          'Identifier' !== t.type &&
            t.optional &&
            !this.state.isAmbientContext &&
            this.raise(TSErrors.PatternIsOptional, t);
      }
      setArrowFunctionParameters(e, t, r) {
        super.setArrowFunctionParameters(e, t, r),
          this.tsDisallowOptionalPattern(e);
      }
      parseFunctionBodyAndFinish(e, t, r = !1) {
        this.match(14) &&
          (e.returnType = this.tsParseTypeOrTypePredicateAnnotation(14));
        const s =
          'FunctionDeclaration' === t
            ? 'TSDeclareFunction'
            : 'ClassMethod' === t || 'ClassPrivateMethod' === t
            ? 'TSDeclareMethod'
            : void 0;
        return s && !this.match(5) && this.isLineTerminator()
          ? this.finishNode(e, s)
          : 'TSDeclareFunction' === s &&
            this.state.isAmbientContext &&
            (this.raise(TSErrors.DeclareFunctionHasImplementation, e),
            e.declare)
          ? super.parseFunctionBodyAndFinish(e, s, r)
          : (this.tsDisallowOptionalPattern(e),
            super.parseFunctionBodyAndFinish(e, t, r));
      }
      registerFunctionStatementId(e) {
        !e.body && e.id
          ? this.checkIdentifier(e.id, 1024)
          : super.registerFunctionStatementId(e);
      }
      tsCheckForInvalidTypeCasts(e) {
        e.forEach(e => {
          'TSTypeCastExpression' === (null == e ? void 0 : e.type) &&
            this.raise(TSErrors.UnexpectedTypeAnnotation, e.typeAnnotation);
        });
      }
      toReferencedList(e, t) {
        return this.tsCheckForInvalidTypeCasts(e), e;
      }
      parseArrayLike(e, t, r, s) {
        const i = super.parseArrayLike(e, t, r, s);
        return (
          'ArrayExpression' === i.type &&
            this.tsCheckForInvalidTypeCasts(i.elements),
          i
        );
      }
      parseSubscript(e, t, r, s) {
        if (!this.hasPrecedingLineBreak() && this.match(35)) {
          (this.state.canStartJSXElement = !1), this.next();
          const r = this.startNodeAt(t);
          return (r.expression = e), this.finishNode(r, 'TSNonNullExpression');
        }
        let i = !1;
        if (this.match(18) && 60 === this.lookaheadCharCode()) {
          if (r) return (s.stop = !0), e;
          (s.optionalChainMember = i = !0), this.next();
        }
        if (this.match(47) || this.match(51)) {
          let n;
          const a = this.tsTryParseAndCatch(() => {
            if (!r && this.atPossibleAsyncArrow(e)) {
              const e = this.tsTryParseGenericAsyncArrowFunction(t);
              if (e) return e;
            }
            const a = this.tsParseTypeArgumentsInExpression();
            if (!a) return;
            if (i && !this.match(10))
              return void (n = this.state.curPosition());
            if (tokenIsTemplate(this.state.type)) {
              const r = super.parseTaggedTemplateExpression(e, t, s);
              return (r.typeParameters = a), r;
            }
            if (!r && this.eat(10)) {
              const r = this.startNodeAt(t);
              return (
                (r.callee = e),
                (r.arguments = this.parseCallExpressionArguments(11, !1)),
                this.tsCheckForInvalidTypeCasts(r.arguments),
                (r.typeParameters = a),
                s.optionalChainMember && (r.optional = i),
                this.finishCallExpression(r, s.optionalChainMember)
              );
            }
            const o = this.state.type;
            if (
              48 === o ||
              52 === o ||
              (10 !== o &&
                tokenCanStartExpression(o) &&
                !this.hasPrecedingLineBreak())
            )
              return;
            const c = this.startNodeAt(t);
            return (
              (c.expression = e),
              (c.typeParameters = a),
              this.finishNode(c, 'TSInstantiationExpression')
            );
          });
          if ((n && this.unexpected(n, 10), a))
            return (
              'TSInstantiationExpression' === a.type &&
                (this.match(16) ||
                  (this.match(18) && 40 !== this.lookaheadCharCode())) &&
                this.raise(
                  TSErrors.InvalidPropertyAccessAfterInstantiationExpression,
                  this.state.startLoc
                ),
              a
            );
        }
        return super.parseSubscript(e, t, r, s);
      }
      parseNewCallee(e) {
        var t;
        super.parseNewCallee(e);
        const { callee: r } = e;
        'TSInstantiationExpression' !== r.type ||
          (null != (t = r.extra) && t.parenthesized) ||
          ((e.typeParameters = r.typeParameters), (e.callee = r.expression));
      }
      parseExprOp(e, t, r) {
        let s;
        if (
          tokenOperatorPrecedence(58) > r &&
          !this.hasPrecedingLineBreak() &&
          (this.isContextual(93) || (s = this.isContextual(120)))
        ) {
          const i = this.startNodeAt(t);
          return (
            (i.expression = e),
            (i.typeAnnotation = this.tsInType(
              () => (
                this.next(),
                this.match(75)
                  ? (s &&
                      this.raise(
                        Errors.UnexpectedKeyword,
                        this.state.startLoc,
                        { keyword: 'const' }
                      ),
                    this.tsParseTypeReference())
                  : this.tsParseType()
              )
            )),
            this.finishNode(i, s ? 'TSSatisfiesExpression' : 'TSAsExpression'),
            this.reScan_lt_gt(),
            this.parseExprOp(i, t, r)
          );
        }
        return super.parseExprOp(e, t, r);
      }
      checkReservedWord(e, t, r, s) {
        this.state.isAmbientContext || super.checkReservedWord(e, t, r, s);
      }
      checkImportReflection(e) {
        super.checkImportReflection(e),
          e.module &&
            'value' !== e.importKind &&
            this.raise(
              TSErrors.ImportReflectionHasImportType,
              e.specifiers[0].loc.start
            );
      }
      checkDuplicateExports() {}
      isPotentialImportPhase(e) {
        if (super.isPotentialImportPhase(e)) return !0;
        if (this.isContextual(130)) {
          const t = this.lookaheadCharCode();
          return e ? 123 === t || 42 === t : 61 !== t;
        }
        return !e && this.isContextual(87);
      }
      applyImportPhase(e, t, r, s) {
        super.applyImportPhase(e, t, r, s),
          t
            ? (e.exportKind = 'type' === r ? 'type' : 'value')
            : (e.importKind = 'type' === r || 'typeof' === r ? r : 'value');
      }
      parseImport(e) {
        if (this.match(133))
          return (e.importKind = 'value'), super.parseImport(e);
        let t;
        if (
          tokenIsIdentifier(this.state.type) &&
          61 === this.lookaheadCharCode()
        )
          return (
            (e.importKind = 'value'), this.tsParseImportEqualsDeclaration(e)
          );
        if (this.isContextual(130)) {
          const r = this.parseMaybeImportPhase(e, !1);
          if (61 === this.lookaheadCharCode())
            return this.tsParseImportEqualsDeclaration(e, r);
          t = super.parseImportSpecifiersAndAfter(e, r);
        } else t = super.parseImport(e);
        return (
          'type' === t.importKind &&
            t.specifiers.length > 1 &&
            'ImportDefaultSpecifier' === t.specifiers[0].type &&
            this.raise(TSErrors.TypeImportCannotSpecifyDefaultAndNamed, t),
          t
        );
      }
      parseExport(e, t) {
        if (this.match(83)) {
          this.next();
          const t = e;
          let r = null;
          return (
            this.isContextual(130) && this.isPotentialImportPhase(!1)
              ? (r = this.parseMaybeImportPhase(t, !1))
              : (t.importKind = 'value'),
            this.tsParseImportEqualsDeclaration(t, r, !0)
          );
        }
        if (this.eat(29)) {
          const t = e;
          return (
            (t.expression = super.parseExpression()),
            this.semicolon(),
            (this.sawUnambiguousESM = !0),
            this.finishNode(t, 'TSExportAssignment')
          );
        }
        if (this.eatContextual(93)) {
          const t = e;
          return (
            this.expectContextual(128),
            (t.id = this.parseIdentifier()),
            this.semicolon(),
            this.finishNode(t, 'TSNamespaceExportDeclaration')
          );
        }
        return super.parseExport(e, t);
      }
      isAbstractClass() {
        return this.isContextual(124) && 80 === this.lookahead().type;
      }
      parseExportDefaultExpression() {
        if (this.isAbstractClass()) {
          const e = this.startNode();
          return this.next(), (e.abstract = !0), this.parseClass(e, !0, !0);
        }
        if (this.match(129)) {
          const e = this.tsParseInterfaceDeclaration(this.startNode());
          if (e) return e;
        }
        return super.parseExportDefaultExpression();
      }
      parseVarStatement(e, t, r = !1) {
        const { isAmbientContext: s } = this.state,
          i = super.parseVarStatement(e, t, r || s);
        if (!s) return i;
        for (const { id: e, init: r } of i.declarations)
          r &&
            ('const' !== t || e.typeAnnotation
              ? this.raise(TSErrors.InitializerNotAllowedInAmbientContext, r)
              : isValidAmbientConstInitializer(r, this.hasPlugin('estree')) ||
                this.raise(
                  TSErrors.ConstInitializerMustBeStringOrNumericLiteralOrLiteralEnumReference,
                  r
                ));
        return i;
      }
      parseStatementContent(e, t) {
        if (this.match(75) && this.isLookaheadContextual('enum')) {
          const e = this.startNode();
          return this.expect(75), this.tsParseEnumDeclaration(e, { const: !0 });
        }
        if (this.isContextual(126))
          return this.tsParseEnumDeclaration(this.startNode());
        if (this.isContextual(129)) {
          const e = this.tsParseInterfaceDeclaration(this.startNode());
          if (e) return e;
        }
        return super.parseStatementContent(e, t);
      }
      parseAccessModifier() {
        return this.tsParseModifier(['public', 'protected', 'private']);
      }
      tsHasSomeModifiers(e, t) {
        return t.some(t =>
          tsIsAccessModifier(t) ? e.accessibility === t : !!e[t]
        );
      }
      tsIsStartOfStaticBlocks() {
        return this.isContextual(106) && 123 === this.lookaheadCharCode();
      }
      parseClassMember(e, t, r) {
        const s = [
          'declare',
          'private',
          'public',
          'protected',
          'override',
          'abstract',
          'readonly',
          'static'
        ];
        this.tsParseModifiers(
          {
            allowedModifiers: s,
            disallowedModifiers: ['in', 'out'],
            stopOnStartOfClassStaticBlock: !0,
            errorTemplate: TSErrors.InvalidModifierOnTypeParameterPositions
          },
          t
        );
        const i = () => {
          this.tsIsStartOfStaticBlocks()
            ? (this.next(),
              this.next(),
              this.tsHasSomeModifiers(t, s) &&
                this.raise(
                  TSErrors.StaticBlockCannotHaveModifier,
                  this.state.curPosition()
                ),
              super.parseClassStaticBlock(e, t))
            : this.parseClassMemberWithIsStatic(e, t, r, !!t.static);
        };
        t.declare ? this.tsInAmbientContext(i) : i();
      }
      parseClassMemberWithIsStatic(e, t, r, s) {
        const i = this.tsTryParseIndexSignature(t);
        if (i)
          return (
            e.body.push(i),
            t.abstract && this.raise(TSErrors.IndexSignatureHasAbstract, t),
            t.accessibility &&
              this.raise(TSErrors.IndexSignatureHasAccessibility, t, {
                modifier: t.accessibility
              }),
            t.declare && this.raise(TSErrors.IndexSignatureHasDeclare, t),
            void (
              t.override && this.raise(TSErrors.IndexSignatureHasOverride, t)
            )
          );
        !this.state.inAbstractClass &&
          t.abstract &&
          this.raise(TSErrors.NonAbstractClassHasAbstractMethod, t),
          t.override &&
            (r.hadSuperClass || this.raise(TSErrors.OverrideNotInSubClass, t)),
          super.parseClassMemberWithIsStatic(e, t, r, s);
      }
      parsePostMemberNameModifiers(e) {
        this.eat(17) && (e.optional = !0),
          e.readonly &&
            this.match(10) &&
            this.raise(TSErrors.ClassMethodHasReadonly, e),
          e.declare &&
            this.match(10) &&
            this.raise(TSErrors.ClassMethodHasDeclare, e);
      }
      parseExpressionStatement(e, t, r) {
        return (
          ('Identifier' === t.type
            ? this.tsParseExpressionStatement(e, t, r)
            : void 0) || super.parseExpressionStatement(e, t, r)
        );
      }
      shouldParseExportDeclaration() {
        return (
          !!this.tsIsDeclarationStart() || super.shouldParseExportDeclaration()
        );
      }
      parseConditional(e, t, r) {
        if (!this.state.maybeInArrowParameters || !this.match(17))
          return super.parseConditional(e, t, r);
        const s = this.tryParse(() => super.parseConditional(e, t));
        return s.node
          ? (s.error && (this.state = s.failState), s.node)
          : (s.error && super.setOptionalParametersError(r, s.error), e);
      }
      parseParenItem(e, t) {
        const r = super.parseParenItem(e, t);
        if (
          (this.eat(17) && ((r.optional = !0), this.resetEndLocation(e)),
          this.match(14))
        ) {
          const r = this.startNodeAt(t);
          return (
            (r.expression = e),
            (r.typeAnnotation = this.tsParseTypeAnnotation()),
            this.finishNode(r, 'TSTypeCastExpression')
          );
        }
        return e;
      }
      parseExportDeclaration(e) {
        if (!this.state.isAmbientContext && this.isContextual(125))
          return this.tsInAmbientContext(() => this.parseExportDeclaration(e));
        const t = this.state.startLoc,
          r = this.eatContextual(125);
        if (
          r &&
          (this.isContextual(125) || !this.shouldParseExportDeclaration())
        )
          throw this.raise(
            TSErrors.ExpectedAmbientAfterExportDeclare,
            this.state.startLoc
          );
        const s =
          (tokenIsIdentifier(this.state.type) &&
            this.tsTryParseExportDeclaration()) ||
          super.parseExportDeclaration(e);
        return s
          ? (('TSInterfaceDeclaration' === s.type ||
              'TSTypeAliasDeclaration' === s.type ||
              r) &&
              (e.exportKind = 'type'),
            r && (this.resetStartLocation(s, t), (s.declare = !0)),
            s)
          : null;
      }
      parseClassId(e, t, r, s) {
        if ((!t || r) && this.isContextual(113)) return;
        super.parseClassId(e, t, r, e.declare ? 1024 : 8331);
        const i = this.tsTryParseTypeParameters(
          this.tsParseInOutConstModifiers
        );
        i && (e.typeParameters = i);
      }
      parseClassPropertyAnnotation(e) {
        e.optional ||
          (this.eat(35)
            ? (e.definite = !0)
            : this.eat(17) && (e.optional = !0));
        const t = this.tsTryParseTypeAnnotation();
        t && (e.typeAnnotation = t);
      }
      parseClassProperty(e) {
        if (
          (this.parseClassPropertyAnnotation(e),
          this.state.isAmbientContext &&
            (!e.readonly || e.typeAnnotation) &&
            this.match(29) &&
            this.raise(
              TSErrors.DeclareClassFieldHasInitializer,
              this.state.startLoc
            ),
          e.abstract && this.match(29))
        ) {
          const { key: t } = e;
          this.raise(
            TSErrors.AbstractPropertyHasInitializer,
            this.state.startLoc,
            {
              propertyName:
                'Identifier' !== t.type || e.computed
                  ? `[${this.input.slice(t.start, t.end)}]`
                  : t.name
            }
          );
        }
        return super.parseClassProperty(e);
      }
      parseClassPrivateProperty(e) {
        return (
          e.abstract && this.raise(TSErrors.PrivateElementHasAbstract, e),
          e.accessibility &&
            this.raise(TSErrors.PrivateElementHasAccessibility, e, {
              modifier: e.accessibility
            }),
          this.parseClassPropertyAnnotation(e),
          super.parseClassPrivateProperty(e)
        );
      }
      parseClassAccessorProperty(e) {
        return (
          this.parseClassPropertyAnnotation(e),
          e.optional && this.raise(TSErrors.AccessorCannotBeOptional, e),
          super.parseClassAccessorProperty(e)
        );
      }
      pushClassMethod(e, t, r, s, i, n) {
        const a = this.tsTryParseTypeParameters(this.tsParseConstModifier);
        a && i && this.raise(TSErrors.ConstructorHasTypeParameters, a);
        const { declare: o = !1, kind: c } = t;
        !o ||
          ('get' !== c && 'set' !== c) ||
          this.raise(TSErrors.DeclareAccessor, t, { kind: c }),
          a && (t.typeParameters = a),
          super.pushClassMethod(e, t, r, s, i, n);
      }
      pushClassPrivateMethod(e, t, r, s) {
        const i = this.tsTryParseTypeParameters(this.tsParseConstModifier);
        i && (t.typeParameters = i), super.pushClassPrivateMethod(e, t, r, s);
      }
      declareClassPrivateMethodInScope(e, t) {
        'TSDeclareMethod' !== e.type &&
          ('MethodDefinition' !== e.type ||
            hasOwnProperty.call(e.value, 'body')) &&
          super.declareClassPrivateMethodInScope(e, t);
      }
      parseClassSuper(e) {
        super.parseClassSuper(e),
          e.superClass &&
            (this.match(47) || this.match(51)) &&
            (e.superTypeParameters = this.tsParseTypeArgumentsInExpression()),
          this.eatContextual(113) &&
            (e.implements = this.tsParseHeritageClause('implements'));
      }
      parseObjPropValue(e, t, r, s, i, n, a) {
        const o = this.tsTryParseTypeParameters(this.tsParseConstModifier);
        return (
          o && (e.typeParameters = o),
          super.parseObjPropValue(e, t, r, s, i, n, a)
        );
      }
      parseFunctionParams(e, t) {
        const r = this.tsTryParseTypeParameters(this.tsParseConstModifier);
        r && (e.typeParameters = r), super.parseFunctionParams(e, t);
      }
      parseVarId(e, t) {
        super.parseVarId(e, t),
          'Identifier' === e.id.type &&
            !this.hasPrecedingLineBreak() &&
            this.eat(35) &&
            (e.definite = !0);
        const r = this.tsTryParseTypeAnnotation();
        r && ((e.id.typeAnnotation = r), this.resetEndLocation(e.id));
      }
      parseAsyncArrowFromCallExpression(e, t) {
        return (
          this.match(14) && (e.returnType = this.tsParseTypeAnnotation()),
          super.parseAsyncArrowFromCallExpression(e, t)
        );
      }
      parseMaybeAssign(e, t) {
        var r, s, i, n, a;
        let o, c, u, p;
        if (this.hasPlugin('jsx') && (this.match(142) || this.match(47))) {
          if (
            ((o = this.state.clone()),
            (c = this.tryParse(() => super.parseMaybeAssign(e, t), o)),
            !c.error)
          )
            return c.node;
          const { context: r } = this.state,
            s = r[r.length - 1];
          (s !== types.j_oTag && s !== types.j_expr) || r.pop();
        }
        if (!((null != (r = c) && r.error) || this.match(47)))
          return super.parseMaybeAssign(e, t);
        (o && o !== this.state) || (o = this.state.clone());
        const l = this.tryParse(r => {
          var s, i;
          p = this.tsParseTypeParameters(this.tsParseConstModifier);
          const n = super.parseMaybeAssign(e, t);
          return (
            ('ArrowFunctionExpression' !== n.type ||
              (null != (s = n.extra) && s.parenthesized)) &&
              r(),
            0 !== (null == (i = p) ? void 0 : i.params.length) &&
              this.resetStartLocationFromNode(n, p),
            (n.typeParameters = p),
            n
          );
        }, o);
        if (!l.error && !l.aborted)
          return p && this.reportReservedArrowTypeParam(p), l.node;
        if (
          !c &&
          (assert(!this.hasPlugin('jsx')),
          (u = this.tryParse(() => super.parseMaybeAssign(e, t), o)),
          !u.error)
        )
          return u.node;
        if (null != (s = c) && s.node)
          return (this.state = c.failState), c.node;
        if (l.node)
          return (
            (this.state = l.failState),
            p && this.reportReservedArrowTypeParam(p),
            l.node
          );
        if (null != (i = u) && i.node)
          return (this.state = u.failState), u.node;
        throw (
          (null == (n = c) ? void 0 : n.error) ||
          l.error ||
          (null == (a = u) ? void 0 : a.error)
        );
      }
      reportReservedArrowTypeParam(e) {
        var t;
        1 !== e.params.length ||
          e.params[0].constraint ||
          (null != (t = e.extra) && t.trailingComma) ||
          !this.getPluginOption('typescript', 'disallowAmbiguousJSXLike') ||
          this.raise(TSErrors.ReservedArrowTypeParam, e);
      }
      parseMaybeUnary(e, t) {
        return !this.hasPlugin('jsx') && this.match(47)
          ? this.tsParseTypeAssertion()
          : super.parseMaybeUnary(e, t);
      }
      parseArrow(e) {
        if (this.match(14)) {
          const t = this.tryParse(e => {
            const t = this.tsParseTypeOrTypePredicateAnnotation(14);
            return (!this.canInsertSemicolon() && this.match(19)) || e(), t;
          });
          if (t.aborted) return;
          t.thrown ||
            (t.error && (this.state = t.failState), (e.returnType = t.node));
        }
        return super.parseArrow(e);
      }
      parseAssignableListItemTypes(e, t) {
        if (!(2 & t)) return e;
        this.eat(17) && (e.optional = !0);
        const r = this.tsTryParseTypeAnnotation();
        return r && (e.typeAnnotation = r), this.resetEndLocation(e), e;
      }
      isAssignable(e, t) {
        switch (e.type) {
          case 'TSTypeCastExpression':
            return this.isAssignable(e.expression, t);
          case 'TSParameterProperty':
            return !0;
          default:
            return super.isAssignable(e, t);
        }
      }
      toAssignable(e, t = !1) {
        switch (e.type) {
          case 'ParenthesizedExpression':
            this.toAssignableParenthesizedExpression(e, t);
            break;
          case 'TSAsExpression':
          case 'TSSatisfiesExpression':
          case 'TSNonNullExpression':
          case 'TSTypeAssertion':
            t
              ? this.expressionScope.recordArrowParameterBindingError(
                  TSErrors.UnexpectedTypeCastInParameter,
                  e
                )
              : this.raise(TSErrors.UnexpectedTypeCastInParameter, e),
              this.toAssignable(e.expression, t);
            break;
          case 'AssignmentExpression':
            t ||
              'TSTypeCastExpression' !== e.left.type ||
              (e.left = this.typeCastToParameter(e.left));
          default:
            super.toAssignable(e, t);
        }
      }
      toAssignableParenthesizedExpression(e, t) {
        switch (e.expression.type) {
          case 'TSAsExpression':
          case 'TSSatisfiesExpression':
          case 'TSNonNullExpression':
          case 'TSTypeAssertion':
          case 'ParenthesizedExpression':
            this.toAssignable(e.expression, t);
            break;
          default:
            super.toAssignable(e, t);
        }
      }
      checkToRestConversion(e, t) {
        switch (e.type) {
          case 'TSAsExpression':
          case 'TSSatisfiesExpression':
          case 'TSTypeAssertion':
          case 'TSNonNullExpression':
            this.checkToRestConversion(e.expression, !1);
            break;
          default:
            super.checkToRestConversion(e, t);
        }
      }
      isValidLVal(e, t, r) {
        switch (e) {
          case 'TSTypeCastExpression':
            return !0;
          case 'TSParameterProperty':
            return 'parameter';
          case 'TSNonNullExpression':
          case 'TSInstantiationExpression':
            return 'expression';
          case 'TSAsExpression':
          case 'TSSatisfiesExpression':
          case 'TSTypeAssertion':
            return (64 !== r || !t) && ['expression', !0];
          default:
            return super.isValidLVal(e, t, r);
        }
      }
      parseBindingAtom() {
        return 78 === this.state.type
          ? this.parseIdentifier(!0)
          : super.parseBindingAtom();
      }
      parseMaybeDecoratorArguments(e) {
        if (this.match(47) || this.match(51)) {
          const t = this.tsParseTypeArgumentsInExpression();
          if (this.match(10)) {
            const r = super.parseMaybeDecoratorArguments(e);
            return (r.typeParameters = t), r;
          }
          this.unexpected(null, 10);
        }
        return super.parseMaybeDecoratorArguments(e);
      }
      checkCommaAfterRest(e) {
        return this.state.isAmbientContext &&
          this.match(12) &&
          this.lookaheadCharCode() === e
          ? (this.next(), !1)
          : super.checkCommaAfterRest(e);
      }
      isClassMethod() {
        return this.match(47) || super.isClassMethod();
      }
      isClassProperty() {
        return this.match(35) || this.match(14) || super.isClassProperty();
      }
      parseMaybeDefault(e, t) {
        const r = super.parseMaybeDefault(e, t);
        return (
          'AssignmentPattern' === r.type &&
            r.typeAnnotation &&
            r.right.start < r.typeAnnotation.start &&
            this.raise(TSErrors.TypeAnnotationAfterAssign, r.typeAnnotation),
          r
        );
      }
      getTokenFromCode(e) {
        if (this.state.inType) {
          if (62 === e) return void this.finishOp(48, 1);
          if (60 === e) return void this.finishOp(47, 1);
        }
        super.getTokenFromCode(e);
      }
      reScan_lt_gt() {
        const { type: e } = this.state;
        47 === e
          ? ((this.state.pos -= 1), this.readToken_lt())
          : 48 === e && ((this.state.pos -= 1), this.readToken_gt());
      }
      reScan_lt() {
        const { type: e } = this.state;
        return 51 === e ? ((this.state.pos -= 2), this.finishOp(47, 1), 47) : e;
      }
      toAssignableList(e, t, r) {
        for (let t = 0; t < e.length; t++) {
          const r = e[t];
          'TSTypeCastExpression' === (null == r ? void 0 : r.type) &&
            (e[t] = this.typeCastToParameter(r));
        }
        super.toAssignableList(e, t, r);
      }
      typeCastToParameter(e) {
        return (
          (e.expression.typeAnnotation = e.typeAnnotation),
          this.resetEndLocation(e.expression, e.typeAnnotation.loc.end),
          e.expression
        );
      }
      shouldParseArrow(e) {
        return this.match(14)
          ? e.every(e => this.isAssignable(e, !0))
          : super.shouldParseArrow(e);
      }
      shouldParseAsyncArrow() {
        return this.match(14) || super.shouldParseAsyncArrow();
      }
      canHaveLeadingDecorator() {
        return super.canHaveLeadingDecorator() || this.isAbstractClass();
      }
      jsxParseOpeningElementAfterName(e) {
        if (this.match(47) || this.match(51)) {
          const t = this.tsTryParseAndCatch(() =>
            this.tsParseTypeArgumentsInExpression()
          );
          t && (e.typeParameters = t);
        }
        return super.jsxParseOpeningElementAfterName(e);
      }
      getGetterSetterExpectedParamCount(e) {
        const t = super.getGetterSetterExpectedParamCount(e),
          r = this.getObjectOrClassMethodParams(e)[0];
        return r && this.isThisParam(r) ? t + 1 : t;
      }
      parseCatchClauseParam() {
        const e = super.parseCatchClauseParam(),
          t = this.tsTryParseTypeAnnotation();
        return t && ((e.typeAnnotation = t), this.resetEndLocation(e)), e;
      }
      tsInAmbientContext(e) {
        const { isAmbientContext: t, strict: r } = this.state;
        (this.state.isAmbientContext = !0), (this.state.strict = !1);
        try {
          return e();
        } finally {
          (this.state.isAmbientContext = t), (this.state.strict = r);
        }
      }
      parseClass(e, t, r) {
        const s = this.state.inAbstractClass;
        this.state.inAbstractClass = !!e.abstract;
        try {
          return super.parseClass(e, t, r);
        } finally {
          this.state.inAbstractClass = s;
        }
      }
      tsParseAbstractDeclaration(e, t) {
        if (this.match(80))
          return (
            (e.abstract = !0),
            this.maybeTakeDecorators(t, this.parseClass(e, !0, !1))
          );
        if (this.isContextual(129)) {
          if (!this.hasFollowingLineBreak())
            return (
              (e.abstract = !0),
              this.raise(TSErrors.NonClassMethodPropertyHasAbstractModifer, e),
              this.tsParseInterfaceDeclaration(e)
            );
        } else this.unexpected(null, 80);
      }
      parseMethod(e, t, r, s, i, n, a) {
        const o = super.parseMethod(e, t, r, s, i, n, a);
        if (o.abstract) {
          if (this.hasPlugin('estree') ? !!o.value.body : !!o.body) {
            const { key: e } = o;
            this.raise(TSErrors.AbstractMethodHasImplementation, o, {
              methodName:
                'Identifier' !== e.type || o.computed
                  ? `[${this.input.slice(e.start, e.end)}]`
                  : e.name
            });
          }
        }
        return o;
      }
      tsParseTypeParameterName() {
        return this.parseIdentifier().name;
      }
      shouldParseAsAmbientContext() {
        return !!this.getPluginOption('typescript', 'dts');
      }
      parse() {
        return (
          this.shouldParseAsAmbientContext() &&
            (this.state.isAmbientContext = !0),
          super.parse()
        );
      }
      getExpression() {
        return (
          this.shouldParseAsAmbientContext() &&
            (this.state.isAmbientContext = !0),
          super.getExpression()
        );
      }
      parseExportSpecifier(e, t, r, s) {
        return !t && s
          ? (this.parseTypeOnlyImportExportSpecifier(e, !1, r),
            this.finishNode(e, 'ExportSpecifier'))
          : ((e.exportKind = 'value'), super.parseExportSpecifier(e, t, r, s));
      }
      parseImportSpecifier(e, t, r, s, i) {
        return !t && s
          ? (this.parseTypeOnlyImportExportSpecifier(e, !0, r),
            this.finishNode(e, 'ImportSpecifier'))
          : ((e.importKind = 'value'),
            super.parseImportSpecifier(e, t, r, s, r ? 4098 : 4096));
      }
      parseTypeOnlyImportExportSpecifier(e, t, r) {
        const s = t ? 'imported' : 'local',
          i = t ? 'local' : 'exported';
        let n,
          a = e[s],
          o = !1,
          c = !0;
        const u = a.loc.start;
        if (this.isContextual(93)) {
          const e = this.parseIdentifier();
          if (this.isContextual(93)) {
            const r = this.parseIdentifier();
            tokenIsKeywordOrIdentifier(this.state.type)
              ? ((o = !0),
                (a = e),
                (n = t ? this.parseIdentifier() : this.parseModuleExportName()),
                (c = !1))
              : ((n = r), (c = !1));
          } else
            tokenIsKeywordOrIdentifier(this.state.type)
              ? ((c = !1),
                (n = t ? this.parseIdentifier() : this.parseModuleExportName()))
              : ((o = !0), (a = e));
        } else
          tokenIsKeywordOrIdentifier(this.state.type) &&
            ((o = !0),
            t
              ? ((a = this.parseIdentifier(!0)),
                this.isContextual(93) ||
                  this.checkReservedWord(a.name, a.loc.start, !0, !0))
              : (a = this.parseModuleExportName()));
        o &&
          r &&
          this.raise(
            t
              ? TSErrors.TypeModifierIsUsedInTypeImports
              : TSErrors.TypeModifierIsUsedInTypeExports,
            u
          ),
          (e[s] = a),
          (e[i] = n);
        (e[t ? 'importKind' : 'exportKind'] = o ? 'type' : 'value'),
          c &&
            this.eatContextual(93) &&
            (e[i] = t ? this.parseIdentifier() : this.parseModuleExportName()),
          e[i] || (e[i] = cloneIdentifier(e[s])),
          t && this.checkIdentifier(e[i], o ? 4098 : 4096);
      }
    };
  function isPossiblyLiteralEnum(e) {
    if ('MemberExpression' !== e.type) return !1;
    const { computed: t, property: r } = e;
    return (
      (!t ||
        'StringLiteral' === r.type ||
        !('TemplateLiteral' !== r.type || r.expressions.length > 0)) &&
      isUncomputedMemberExpressionChain(e.object)
    );
  }
  function isValidAmbientConstInitializer(e, t) {
    var r;
    const { type: s } = e;
    if (null != (r = e.extra) && r.parenthesized) return !1;
    if (t) {
      if ('Literal' === s) {
        const { value: t } = e;
        if ('string' == typeof t || 'boolean' == typeof t) return !0;
      }
    } else if ('StringLiteral' === s || 'BooleanLiteral' === s) return !0;
    return (
      !(!isNumber(e, t) && !isNegativeNumber(e, t)) ||
      ('TemplateLiteral' === s && 0 === e.expressions.length) ||
      !!isPossiblyLiteralEnum(e)
    );
  }
  function isNumber(e, t) {
    return t
      ? 'Literal' === e.type && ('number' == typeof e.value || 'bigint' in e)
      : 'NumericLiteral' === e.type || 'BigIntLiteral' === e.type;
  }
  function isNegativeNumber(e, t) {
    if ('UnaryExpression' === e.type) {
      const { operator: r, argument: s } = e;
      if ('-' === r && isNumber(s, t)) return !0;
    }
    return !1;
  }
  function isUncomputedMemberExpressionChain(e) {
    return (
      'Identifier' === e.type ||
      ('MemberExpression' === e.type &&
        !e.computed &&
        isUncomputedMemberExpressionChain(e.object))
    );
  }
  const PlaceholderErrors = ParseErrorEnum`placeholders`({
    ClassNameIsRequired: 'A class name is required.',
    UnexpectedSpace: 'Unexpected space in placeholder.'
  });
  var placeholders = e =>
      class extends e {
        parsePlaceholder(e) {
          if (this.match(144)) {
            const t = this.startNode();
            return (
              this.next(),
              this.assertNoSpace(),
              (t.name = super.parseIdentifier(!0)),
              this.assertNoSpace(),
              this.expect(144),
              this.finishPlaceholder(t, e)
            );
          }
        }
        finishPlaceholder(e, t) {
          let r = e;
          return (
            (r.expectedNode && r.type) ||
              (r = this.finishNode(r, 'Placeholder')),
            (r.expectedNode = t),
            r
          );
        }
        getTokenFromCode(e) {
          37 === e && 37 === this.input.charCodeAt(this.state.pos + 1)
            ? this.finishOp(144, 2)
            : super.getTokenFromCode(e);
        }
        parseExprAtom(e) {
          return this.parsePlaceholder('Expression') || super.parseExprAtom(e);
        }
        parseIdentifier(e) {
          return (
            this.parsePlaceholder('Identifier') || super.parseIdentifier(e)
          );
        }
        checkReservedWord(e, t, r, s) {
          void 0 !== e && super.checkReservedWord(e, t, r, s);
        }
        parseBindingAtom() {
          return this.parsePlaceholder('Pattern') || super.parseBindingAtom();
        }
        isValidLVal(e, t, r) {
          return 'Placeholder' === e || super.isValidLVal(e, t, r);
        }
        toAssignable(e, t) {
          e && 'Placeholder' === e.type && 'Expression' === e.expectedNode
            ? (e.expectedNode = 'Pattern')
            : super.toAssignable(e, t);
        }
        chStartsBindingIdentifier(e, t) {
          if (super.chStartsBindingIdentifier(e, t)) return !0;
          return 144 === this.lookahead().type;
        }
        verifyBreakContinue(e, t) {
          (e.label && 'Placeholder' === e.label.type) ||
            super.verifyBreakContinue(e, t);
        }
        parseExpressionStatement(e, t) {
          var r;
          if (
            'Placeholder' !== t.type ||
            (null != (r = t.extra) && r.parenthesized)
          )
            return super.parseExpressionStatement(e, t);
          if (this.match(14)) {
            const r = e;
            return (
              (r.label = this.finishPlaceholder(t, 'Identifier')),
              this.next(),
              (r.body =
                super.parseStatementOrSloppyAnnexBFunctionDeclaration()),
              this.finishNode(r, 'LabeledStatement')
            );
          }
          this.semicolon();
          const s = e;
          return (s.name = t.name), this.finishPlaceholder(s, 'Statement');
        }
        parseBlock(e, t, r) {
          return (
            this.parsePlaceholder('BlockStatement') || super.parseBlock(e, t, r)
          );
        }
        parseFunctionId(e) {
          return (
            this.parsePlaceholder('Identifier') || super.parseFunctionId(e)
          );
        }
        parseClass(e, t, r) {
          const s = t ? 'ClassDeclaration' : 'ClassExpression';
          this.next();
          const i = this.state.strict,
            n = this.parsePlaceholder('Identifier');
          if (n) {
            if (!(this.match(81) || this.match(144) || this.match(5))) {
              if (r || !t)
                return (
                  (e.id = null),
                  (e.body = this.finishPlaceholder(n, 'ClassBody')),
                  this.finishNode(e, s)
                );
              throw this.raise(
                PlaceholderErrors.ClassNameIsRequired,
                this.state.startLoc
              );
            }
            e.id = n;
          } else this.parseClassId(e, t, r);
          return (
            super.parseClassSuper(e),
            (e.body =
              this.parsePlaceholder('ClassBody') ||
              super.parseClassBody(!!e.superClass, i)),
            this.finishNode(e, s)
          );
        }
        parseExport(e, t) {
          const r = this.parsePlaceholder('Identifier');
          if (!r) return super.parseExport(e, t);
          const s = e;
          if (!this.isContextual(98) && !this.match(12))
            return (
              (s.specifiers = []),
              (s.source = null),
              (s.declaration = this.finishPlaceholder(r, 'Declaration')),
              this.finishNode(s, 'ExportNamedDeclaration')
            );
          this.expectPlugin('exportDefaultFrom');
          const i = this.startNode();
          return (
            (i.exported = r),
            (s.specifiers = [this.finishNode(i, 'ExportDefaultSpecifier')]),
            super.parseExport(s, t)
          );
        }
        isExportDefaultSpecifier() {
          if (this.match(65)) {
            const e = this.nextTokenStart();
            if (
              this.isUnparsedContextual(e, 'from') &&
              this.input.startsWith(
                tokenLabelName(144),
                this.nextTokenStartSince(e + 4)
              )
            )
              return !0;
          }
          return super.isExportDefaultSpecifier();
        }
        maybeParseExportDefaultSpecifier(e, t) {
          var r;
          return (
            !(null == (r = e.specifiers) || !r.length) ||
            super.maybeParseExportDefaultSpecifier(e, t)
          );
        }
        checkExport(e) {
          const { specifiers: t } = e;
          null != t &&
            t.length &&
            (e.specifiers = t.filter(e => 'Placeholder' === e.exported.type)),
            super.checkExport(e),
            (e.specifiers = t);
        }
        parseImport(e) {
          const t = this.parsePlaceholder('Identifier');
          if (!t) return super.parseImport(e);
          if (((e.specifiers = []), !this.isContextual(98) && !this.match(12)))
            return (
              (e.source = this.finishPlaceholder(t, 'StringLiteral')),
              this.semicolon(),
              this.finishNode(e, 'ImportDeclaration')
            );
          const r = this.startNodeAtNode(t);
          if (
            ((r.local = t),
            e.specifiers.push(this.finishNode(r, 'ImportDefaultSpecifier')),
            this.eat(12))
          ) {
            this.maybeParseStarImportSpecifier(e) ||
              this.parseNamedImportSpecifiers(e);
          }
          return (
            this.expectContextual(98),
            (e.source = this.parseImportSource()),
            this.semicolon(),
            this.finishNode(e, 'ImportDeclaration')
          );
        }
        parseImportSource() {
          return (
            this.parsePlaceholder('StringLiteral') || super.parseImportSource()
          );
        }
        assertNoSpace() {
          this.state.start > this.state.lastTokEndLoc.index &&
            this.raise(
              PlaceholderErrors.UnexpectedSpace,
              this.state.lastTokEndLoc
            );
        }
      },
    v8intrinsic = e =>
      class extends e {
        parseV8Intrinsic() {
          if (this.match(54)) {
            const e = this.state.startLoc,
              t = this.startNode();
            if ((this.next(), tokenIsIdentifier(this.state.type))) {
              const e = this.parseIdentifierName(),
                r = this.createIdentifier(t, e);
              if (((r.type = 'V8IntrinsicIdentifier'), this.match(10)))
                return r;
            }
            this.unexpected(e);
          }
        }
        parseExprAtom(e) {
          return this.parseV8Intrinsic() || super.parseExprAtom(e);
        }
      };
  const PIPELINE_PROPOSALS = ['minimal', 'fsharp', 'hack', 'smart'],
    TOPIC_TOKENS = ['^^', '@@', '^', '%', '#'];
  function validatePlugins(e) {
    if (e.has('decorators')) {
      if (e.has('decorators-legacy'))
        throw new Error(
          'Cannot use the decorators and decorators-legacy plugin together'
        );
      const t = e.get('decorators').decoratorsBeforeExport;
      if (null != t && 'boolean' != typeof t)
        throw new Error(
          "'decoratorsBeforeExport' must be a boolean, if specified."
        );
      const r = e.get('decorators').allowCallParenthesized;
      if (null != r && 'boolean' != typeof r)
        throw new Error("'allowCallParenthesized' must be a boolean.");
    }
    if (e.has('flow') && e.has('typescript'))
      throw new Error('Cannot combine flow and typescript plugins.');
    if (e.has('placeholders') && e.has('v8intrinsic'))
      throw new Error('Cannot combine placeholders and v8intrinsic plugins.');
    if (e.has('pipelineOperator')) {
      var t;
      const r = e.get('pipelineOperator').proposal;
      if (!PIPELINE_PROPOSALS.includes(r)) {
        const e = PIPELINE_PROPOSALS.map(e => `"${e}"`).join(', ');
        throw new Error(
          `"pipelineOperator" requires "proposal" option whose value must be one of: ${e}.`
        );
      }
      const s =
        'hash' ===
        (null == (t = e.get('recordAndTuple')) ? void 0 : t.syntaxType);
      if ('hack' === r) {
        if (e.has('placeholders'))
          throw new Error(
            'Cannot combine placeholders plugin and Hack-style pipes.'
          );
        if (e.has('v8intrinsic'))
          throw new Error(
            'Cannot combine v8intrinsic plugin and Hack-style pipes.'
          );
        const t = e.get('pipelineOperator').topicToken;
        if (!TOPIC_TOKENS.includes(t)) {
          const e = TOPIC_TOKENS.map(e => `"${e}"`).join(', ');
          throw new Error(
            `"pipelineOperator" in "proposal": "hack" mode also requires a "topicToken" option whose value must be one of: ${e}.`
          );
        }
        if ('#' === t && s)
          throw new Error(
            `Plugin conflict between \`["pipelineOperator", { proposal: "hack", topicToken: "#" }]\` and \`${JSON.stringify(
              ['recordAndTuple', e.get('recordAndTuple')]
            )}\`.`
          );
      } else if ('smart' === r && s)
        throw new Error(
          `Plugin conflict between \`["pipelineOperator", { proposal: "smart" }]\` and \`${JSON.stringify(
            ['recordAndTuple', e.get('recordAndTuple')]
          )}\`.`
        );
    }
    if (e.has('moduleAttributes')) {
      if (e.has('importAttributes') || e.has('importAssertions'))
        throw new Error(
          'Cannot combine importAssertions, importAttributes and moduleAttributes plugins.'
        );
      if ('may-2020' !== e.get('moduleAttributes').version)
        throw new Error(
          "The 'moduleAttributes' plugin requires a 'version' option, representing the last proposal update. Currently, the only supported value is 'may-2020'."
        );
    }
    if (e.has('importAttributes') && e.has('importAssertions'))
      throw new Error(
        'Cannot combine importAssertions and importAttributes plugins.'
      );
    if (e.has('recordAndTuple')) {
      const t = e.get('recordAndTuple').syntaxType;
      if (null != t) {
        const e = ['hash', 'bar'];
        if (!e.includes(t))
          throw new Error(
            "The 'syntaxType' option of the 'recordAndTuple' plugin must be one of: " +
              e.map(e => `'${e}'`).join(', ')
          );
      }
    }
    if (e.has('asyncDoExpressions') && !e.has('doExpressions')) {
      const e = new Error(
        "'asyncDoExpressions' requires 'doExpressions', please add 'doExpressions' to parser plugins."
      );
      throw ((e.missingPlugins = 'doExpressions'), e);
    }
    if (
      e.has('optionalChainingAssign') &&
      '2023-07' !== e.get('optionalChainingAssign').version
    )
      throw new Error(
        "The 'optionalChainingAssign' plugin requires a 'version' option, representing the last proposal update. Currently, the only supported value is '2023-07'."
      );
  }
  const mixinPlugins = {
      estree: estree,
      jsx: jsx,
      flow: flow,
      typescript: typescript,
      v8intrinsic: v8intrinsic,
      placeholders: placeholders
    },
    mixinPluginNames = Object.keys(mixinPlugins),
    defaultOptions = {
      sourceType: 'script',
      sourceFilename: void 0,
      startColumn: 0,
      startLine: 1,
      allowAwaitOutsideFunction: !1,
      allowReturnOutsideFunction: !1,
      allowNewTargetOutsideFunction: !1,
      allowImportExportEverywhere: !1,
      allowSuperOutsideMethod: !1,
      allowUndeclaredExports: !1,
      plugins: [],
      strictMode: null,
      ranges: !1,
      tokens: !1,
      createImportExpressions: !1,
      createParenthesizedExpressions: !1,
      errorRecovery: !1,
      attachComment: !0,
      annexB: !0
    };
  function getOptions(e) {
    if (null == e) return Object.assign({}, defaultOptions);
    if (null != e.annexB && !1 !== e.annexB)
      throw new Error('The `annexB` option can only be set to `false`.');
    const t = {};
    for (const s of Object.keys(defaultOptions)) {
      var r;
      t[s] = null != (r = e[s]) ? r : defaultOptions[s];
    }
    return t;
  }
  class ExpressionParser extends LValParser {
    checkProto(e, t, r, s) {
      if (
        'SpreadElement' === e.type ||
        this.isObjectMethod(e) ||
        e.computed ||
        e.shorthand
      )
        return;
      const i = e.key;
      if ('__proto__' === ('Identifier' === i.type ? i.name : i.value)) {
        if (t) return void this.raise(Errors.RecordNoProto, i);
        r.used &&
          (s
            ? null === s.doubleProtoLoc && (s.doubleProtoLoc = i.loc.start)
            : this.raise(Errors.DuplicateProto, i)),
          (r.used = !0);
      }
    }
    shouldExitDescending(e, t) {
      return 'ArrowFunctionExpression' === e.type && e.start === t;
    }
    getExpression() {
      this.enterInitialScopes(), this.nextToken();
      const e = this.parseExpression();
      return (
        this.match(139) || this.unexpected(),
        this.finalizeRemainingComments(),
        (e.comments = this.comments),
        (e.errors = this.state.errors),
        this.options.tokens && (e.tokens = this.tokens),
        e
      );
    }
    parseExpression(e, t) {
      return e
        ? this.disallowInAnd(() => this.parseExpressionBase(t))
        : this.allowInAnd(() => this.parseExpressionBase(t));
    }
    parseExpressionBase(e) {
      const t = this.state.startLoc,
        r = this.parseMaybeAssign(e);
      if (this.match(12)) {
        const s = this.startNodeAt(t);
        for (s.expressions = [r]; this.eat(12); )
          s.expressions.push(this.parseMaybeAssign(e));
        return (
          this.toReferencedList(s.expressions),
          this.finishNode(s, 'SequenceExpression')
        );
      }
      return r;
    }
    parseMaybeAssignDisallowIn(e, t) {
      return this.disallowInAnd(() => this.parseMaybeAssign(e, t));
    }
    parseMaybeAssignAllowIn(e, t) {
      return this.allowInAnd(() => this.parseMaybeAssign(e, t));
    }
    setOptionalParametersError(e, t) {
      var r;
      e.optionalParametersLoc =
        null != (r = null == t ? void 0 : t.loc) ? r : this.state.startLoc;
    }
    parseMaybeAssign(e, t) {
      const r = this.state.startLoc;
      if (this.isContextual(108) && this.prodParam.hasYield) {
        let e = this.parseYield();
        return t && (e = t.call(this, e, r)), e;
      }
      let s;
      e ? (s = !1) : ((e = new ExpressionErrors()), (s = !0));
      const { type: i } = this.state;
      (10 === i || tokenIsIdentifier(i)) &&
        (this.state.potentialArrowAt = this.state.start);
      let n = this.parseMaybeConditional(e);
      if ((t && (n = t.call(this, n, r)), tokenIsAssignment(this.state.type))) {
        const t = this.startNodeAt(r),
          s = this.state.value;
        if (((t.operator = s), this.match(29))) {
          this.toAssignable(n, !0), (t.left = n);
          const s = r.index;
          null != e.doubleProtoLoc &&
            e.doubleProtoLoc.index >= s &&
            (e.doubleProtoLoc = null),
            null != e.shorthandAssignLoc &&
              e.shorthandAssignLoc.index >= s &&
              (e.shorthandAssignLoc = null),
            null != e.privateKeyLoc &&
              e.privateKeyLoc.index >= s &&
              (this.checkDestructuringPrivate(e), (e.privateKeyLoc = null));
        } else t.left = n;
        return (
          this.next(),
          (t.right = this.parseMaybeAssign()),
          this.checkLVal(n, this.finishNode(t, 'AssignmentExpression')),
          t
        );
      }
      return s && this.checkExpressionErrors(e, !0), n;
    }
    parseMaybeConditional(e) {
      const t = this.state.startLoc,
        r = this.state.potentialArrowAt,
        s = this.parseExprOps(e);
      return this.shouldExitDescending(s, r)
        ? s
        : this.parseConditional(s, t, e);
    }
    parseConditional(e, t, r) {
      if (this.eat(17)) {
        const r = this.startNodeAt(t);
        return (
          (r.test = e),
          (r.consequent = this.parseMaybeAssignAllowIn()),
          this.expect(14),
          (r.alternate = this.parseMaybeAssign()),
          this.finishNode(r, 'ConditionalExpression')
        );
      }
      return e;
    }
    parseMaybeUnaryOrPrivate(e) {
      return this.match(138)
        ? this.parsePrivateName()
        : this.parseMaybeUnary(e);
    }
    parseExprOps(e) {
      const t = this.state.startLoc,
        r = this.state.potentialArrowAt,
        s = this.parseMaybeUnaryOrPrivate(e);
      return this.shouldExitDescending(s, r) ? s : this.parseExprOp(s, t, -1);
    }
    parseExprOp(e, t, r) {
      if (this.isPrivateName(e)) {
        const t = this.getPrivateNameSV(e);
        (r >= tokenOperatorPrecedence(58) ||
          !this.prodParam.hasIn ||
          !this.match(58)) &&
          this.raise(Errors.PrivateInExpectedIn, e, { identifierName: t }),
          this.classScope.usePrivateName(t, e.loc.start);
      }
      const s = this.state.type;
      if (tokenIsOperator(s) && (this.prodParam.hasIn || !this.match(58))) {
        let i = tokenOperatorPrecedence(s);
        if (i > r) {
          if (39 === s) {
            if (
              (this.expectPlugin('pipelineOperator'),
              this.state.inFSharpPipelineDirectBody)
            )
              return e;
            this.checkPipelineAtInfixOperator(e, t);
          }
          const n = this.startNodeAt(t);
          (n.left = e), (n.operator = this.state.value);
          const a = 41 === s || 42 === s,
            o = 40 === s;
          if (
            (o && (i = tokenOperatorPrecedence(42)),
            this.next(),
            39 === s &&
              this.hasPlugin(['pipelineOperator', { proposal: 'minimal' }]) &&
              96 === this.state.type &&
              this.prodParam.hasAwait)
          )
            throw this.raise(
              Errors.UnexpectedAwaitAfterPipelineBody,
              this.state.startLoc
            );
          n.right = this.parseExprOpRightExpr(s, i);
          const c = this.finishNode(
              n,
              a || o ? 'LogicalExpression' : 'BinaryExpression'
            ),
            u = this.state.type;
          if ((o && (41 === u || 42 === u)) || (a && 40 === u))
            throw this.raise(
              Errors.MixingCoalesceWithLogical,
              this.state.startLoc
            );
          return this.parseExprOp(c, t, r);
        }
      }
      return e;
    }
    parseExprOpRightExpr(e, t) {
      const r = this.state.startLoc;
      if (39 === e)
        switch (this.getPluginOption('pipelineOperator', 'proposal')) {
          case 'hack':
            return this.withTopicBindingContext(() => this.parseHackPipeBody());
          case 'smart':
            return this.withTopicBindingContext(() => {
              if (this.prodParam.hasYield && this.isContextual(108))
                throw this.raise(Errors.PipeBodyIsTighter, this.state.startLoc);
              return this.parseSmartPipelineBodyInStyle(
                this.parseExprOpBaseRightExpr(e, t),
                r
              );
            });
          case 'fsharp':
            return this.withSoloAwaitPermittingContext(() =>
              this.parseFSharpPipelineBody(t)
            );
        }
      return this.parseExprOpBaseRightExpr(e, t);
    }
    parseExprOpBaseRightExpr(e, t) {
      const r = this.state.startLoc;
      return this.parseExprOp(
        this.parseMaybeUnaryOrPrivate(),
        r,
        tokenIsRightAssociative(e) ? t - 1 : t
      );
    }
    parseHackPipeBody() {
      var e;
      const { startLoc: t } = this.state,
        r = this.parseMaybeAssign();
      return (
        !UnparenthesizedPipeBodyDescriptions.has(r.type) ||
          (null != (e = r.extra) && e.parenthesized) ||
          this.raise(Errors.PipeUnparenthesizedBody, t, { type: r.type }),
        this.topicReferenceWasUsedInCurrentContext() ||
          this.raise(Errors.PipeTopicUnused, t),
        r
      );
    }
    checkExponentialAfterUnary(e) {
      this.match(57) &&
        this.raise(Errors.UnexpectedTokenUnaryExponentiation, e.argument);
    }
    parseMaybeUnary(e, t) {
      const r = this.state.startLoc,
        s = this.isContextual(96);
      if (s && this.recordAwaitIfAllowed()) {
        this.next();
        const e = this.parseAwait(r);
        return t || this.checkExponentialAfterUnary(e), e;
      }
      const i = this.match(34),
        n = this.startNode();
      if (tokenIsPrefix(this.state.type)) {
        (n.operator = this.state.value),
          (n.prefix = !0),
          this.match(72) && this.expectPlugin('throwExpressions');
        const r = this.match(89);
        if (
          (this.next(),
          (n.argument = this.parseMaybeUnary(null, !0)),
          this.checkExpressionErrors(e, !0),
          this.state.strict && r)
        ) {
          const e = n.argument;
          'Identifier' === e.type
            ? this.raise(Errors.StrictDelete, n)
            : this.hasPropertyAsPrivateName(e) &&
              this.raise(Errors.DeletePrivateField, n);
        }
        if (!i)
          return (
            t || this.checkExponentialAfterUnary(n),
            this.finishNode(n, 'UnaryExpression')
          );
      }
      const a = this.parseUpdate(n, i, e);
      if (s) {
        const { type: e } = this.state;
        if (
          (this.hasPlugin('v8intrinsic')
            ? tokenCanStartExpression(e)
            : tokenCanStartExpression(e) && !this.match(54)) &&
          !this.isAmbiguousAwait()
        )
          return (
            this.raiseOverwrite(Errors.AwaitNotInAsyncContext, r),
            this.parseAwait(r)
          );
      }
      return a;
    }
    parseUpdate(e, t, r) {
      if (t) {
        const t = e;
        return (
          this.checkLVal(t.argument, this.finishNode(t, 'UpdateExpression')), e
        );
      }
      const s = this.state.startLoc;
      let i = this.parseExprSubscripts(r);
      if (this.checkExpressionErrors(r, !1)) return i;
      for (; tokenIsPostfix(this.state.type) && !this.canInsertSemicolon(); ) {
        const e = this.startNodeAt(s);
        (e.operator = this.state.value),
          (e.prefix = !1),
          (e.argument = i),
          this.next(),
          this.checkLVal(i, (i = this.finishNode(e, 'UpdateExpression')));
      }
      return i;
    }
    parseExprSubscripts(e) {
      const t = this.state.startLoc,
        r = this.state.potentialArrowAt,
        s = this.parseExprAtom(e);
      return this.shouldExitDescending(s, r) ? s : this.parseSubscripts(s, t);
    }
    parseSubscripts(e, t, r) {
      const s = {
        optionalChainMember: !1,
        maybeAsyncArrow: this.atPossibleAsyncArrow(e),
        stop: !1
      };
      do {
        (e = this.parseSubscript(e, t, r, s)), (s.maybeAsyncArrow = !1);
      } while (!s.stop);
      return e;
    }
    parseSubscript(e, t, r, s) {
      const { type: i } = this.state;
      if (!r && 15 === i) return this.parseBind(e, t, r, s);
      if (tokenIsTemplate(i))
        return this.parseTaggedTemplateExpression(e, t, s);
      let n = !1;
      if (18 === i) {
        if (
          r &&
          (this.raise(Errors.OptionalChainingNoNew, this.state.startLoc),
          40 === this.lookaheadCharCode())
        )
          return (s.stop = !0), e;
        (s.optionalChainMember = n = !0), this.next();
      }
      if (!r && this.match(10))
        return this.parseCoverCallAndAsyncArrowHead(e, t, s, n);
      {
        const r = this.eat(0);
        return r || n || this.eat(16)
          ? this.parseMember(e, t, s, r, n)
          : ((s.stop = !0), e);
      }
    }
    parseMember(e, t, r, s, i) {
      const n = this.startNodeAt(t);
      return (
        (n.object = e),
        (n.computed = s),
        s
          ? ((n.property = this.parseExpression()), this.expect(3))
          : this.match(138)
          ? ('Super' === e.type && this.raise(Errors.SuperPrivateField, t),
            this.classScope.usePrivateName(
              this.state.value,
              this.state.startLoc
            ),
            (n.property = this.parsePrivateName()))
          : (n.property = this.parseIdentifier(!0)),
        r.optionalChainMember
          ? ((n.optional = i), this.finishNode(n, 'OptionalMemberExpression'))
          : this.finishNode(n, 'MemberExpression')
      );
    }
    parseBind(e, t, r, s) {
      const i = this.startNodeAt(t);
      return (
        (i.object = e),
        this.next(),
        (i.callee = this.parseNoCallExpr()),
        (s.stop = !0),
        this.parseSubscripts(this.finishNode(i, 'BindExpression'), t, r)
      );
    }
    parseCoverCallAndAsyncArrowHead(e, t, r, s) {
      const i = this.state.maybeInArrowParameters;
      let n = null;
      (this.state.maybeInArrowParameters = !0), this.next();
      const a = this.startNodeAt(t);
      a.callee = e;
      const { maybeAsyncArrow: o, optionalChainMember: c } = r;
      o &&
        (this.expressionScope.enter(newAsyncArrowScope()),
        (n = new ExpressionErrors())),
        c && (a.optional = s),
        (a.arguments = s
          ? this.parseCallExpressionArguments(11)
          : this.parseCallExpressionArguments(
              11,
              'Import' === e.type,
              'Super' !== e.type,
              a,
              n
            ));
      let u = this.finishCallExpression(a, c);
      return (
        o && this.shouldParseAsyncArrow() && !s
          ? ((r.stop = !0),
            this.checkDestructuringPrivate(n),
            this.expressionScope.validateAsPattern(),
            this.expressionScope.exit(),
            (u = this.parseAsyncArrowFromCallExpression(
              this.startNodeAt(t),
              u
            )))
          : (o &&
              (this.checkExpressionErrors(n, !0), this.expressionScope.exit()),
            this.toReferencedArguments(u)),
        (this.state.maybeInArrowParameters = i),
        u
      );
    }
    toReferencedArguments(e, t) {
      this.toReferencedListDeep(e.arguments, t);
    }
    parseTaggedTemplateExpression(e, t, r) {
      const s = this.startNodeAt(t);
      return (
        (s.tag = e),
        (s.quasi = this.parseTemplate(!0)),
        r.optionalChainMember &&
          this.raise(Errors.OptionalChainingNoTemplate, t),
        this.finishNode(s, 'TaggedTemplateExpression')
      );
    }
    atPossibleAsyncArrow(e) {
      return (
        'Identifier' === e.type &&
        'async' === e.name &&
        this.state.lastTokEndLoc.index === e.end &&
        !this.canInsertSemicolon() &&
        e.end - e.start == 5 &&
        e.start === this.state.potentialArrowAt
      );
    }
    expectImportAttributesPlugin() {
      this.hasPlugin('importAssertions') ||
        this.expectPlugin('importAttributes');
    }
    finishCallExpression(e, t) {
      if ('Import' === e.callee.type)
        if (
          (2 === e.arguments.length &&
            (this.hasPlugin('moduleAttributes') ||
              this.expectImportAttributesPlugin()),
          0 === e.arguments.length || e.arguments.length > 2)
        )
          this.raise(Errors.ImportCallArity, e, {
            maxArgumentCount:
              this.hasPlugin('importAttributes') ||
              this.hasPlugin('importAssertions') ||
              this.hasPlugin('moduleAttributes')
                ? 2
                : 1
          });
        else
          for (const t of e.arguments)
            'SpreadElement' === t.type &&
              this.raise(Errors.ImportCallSpreadArgument, t);
      return this.finishNode(
        e,
        t ? 'OptionalCallExpression' : 'CallExpression'
      );
    }
    parseCallExpressionArguments(e, t, r, s, i) {
      const n = [];
      let a = !0;
      const o = this.state.inFSharpPipelineDirectBody;
      for (this.state.inFSharpPipelineDirectBody = !1; !this.eat(e); ) {
        if (a) a = !1;
        else if ((this.expect(12), this.match(e))) {
          !t ||
            this.hasPlugin('importAttributes') ||
            this.hasPlugin('importAssertions') ||
            this.hasPlugin('moduleAttributes') ||
            this.raise(
              Errors.ImportCallArgumentTrailingComma,
              this.state.lastTokStartLoc
            ),
            s && this.addTrailingCommaExtraToNode(s),
            this.next();
          break;
        }
        n.push(this.parseExprListItem(!1, i, r));
      }
      return (this.state.inFSharpPipelineDirectBody = o), n;
    }
    shouldParseAsyncArrow() {
      return this.match(19) && !this.canInsertSemicolon();
    }
    parseAsyncArrowFromCallExpression(e, t) {
      var r;
      return (
        this.resetPreviousNodeTrailingComments(t),
        this.expect(19),
        this.parseArrowExpression(
          e,
          t.arguments,
          !0,
          null == (r = t.extra) ? void 0 : r.trailingCommaLoc
        ),
        t.innerComments && setInnerComments(e, t.innerComments),
        t.callee.trailingComments &&
          setInnerComments(e, t.callee.trailingComments),
        e
      );
    }
    parseNoCallExpr() {
      const e = this.state.startLoc;
      return this.parseSubscripts(this.parseExprAtom(), e, !0);
    }
    parseExprAtom(e) {
      let t,
        r = null;
      const { type: s } = this.state;
      switch (s) {
        case 79:
          return this.parseSuper();
        case 83:
          return (
            (t = this.startNode()),
            this.next(),
            this.match(16)
              ? this.parseImportMetaProperty(t)
              : this.match(10)
              ? this.options.createImportExpressions
                ? this.parseImportCall(t)
                : this.finishNode(t, 'Import')
              : (this.raise(
                  Errors.UnsupportedImport,
                  this.state.lastTokStartLoc
                ),
                this.finishNode(t, 'Import'))
          );
        case 78:
          return (
            (t = this.startNode()),
            this.next(),
            this.finishNode(t, 'ThisExpression')
          );
        case 90:
          return this.parseDo(this.startNode(), !1);
        case 56:
        case 31:
          return this.readRegexp(), this.parseRegExpLiteral(this.state.value);
        case 134:
          return this.parseNumericLiteral(this.state.value);
        case 135:
          return this.parseBigIntLiteral(this.state.value);
        case 136:
          return this.parseDecimalLiteral(this.state.value);
        case 133:
          return this.parseStringLiteral(this.state.value);
        case 84:
          return this.parseNullLiteral();
        case 85:
          return this.parseBooleanLiteral(!0);
        case 86:
          return this.parseBooleanLiteral(!1);
        case 10: {
          const e = this.state.potentialArrowAt === this.state.start;
          return this.parseParenAndDistinguishExpression(e);
        }
        case 2:
        case 1:
          return this.parseArrayLike(2 === this.state.type ? 4 : 3, !1, !0);
        case 0:
          return this.parseArrayLike(3, !0, !1, e);
        case 6:
        case 7:
          return this.parseObjectLike(6 === this.state.type ? 9 : 8, !1, !0);
        case 5:
          return this.parseObjectLike(8, !1, !1, e);
        case 68:
          return this.parseFunctionOrFunctionSent();
        case 26:
          r = this.parseDecorators();
        case 80:
          return this.parseClass(
            this.maybeTakeDecorators(r, this.startNode()),
            !1
          );
        case 77:
          return this.parseNewOrNewTarget();
        case 25:
        case 24:
          return this.parseTemplate(!1);
        case 15: {
          (t = this.startNode()), this.next(), (t.object = null);
          const e = (t.callee = this.parseNoCallExpr());
          if ('MemberExpression' === e.type)
            return this.finishNode(t, 'BindExpression');
          throw this.raise(Errors.UnsupportedBind, e);
        }
        case 138:
          return (
            this.raise(Errors.PrivateInExpectedIn, this.state.startLoc, {
              identifierName: this.state.value
            }),
            this.parsePrivateName()
          );
        case 33:
          return this.parseTopicReferenceThenEqualsSign(54, '%');
        case 32:
          return this.parseTopicReferenceThenEqualsSign(44, '^');
        case 37:
        case 38:
          return this.parseTopicReference('hack');
        case 44:
        case 54:
        case 27: {
          const e = this.getPluginOption('pipelineOperator', 'proposal');
          if (e) return this.parseTopicReference(e);
          this.unexpected();
          break;
        }
        case 47: {
          const e = this.input.codePointAt(this.nextTokenStart());
          isIdentifierStart(e) || 62 === e
            ? this.expectOnePlugin(['jsx', 'flow', 'typescript'])
            : this.unexpected();
          break;
        }
        default:
          if (tokenIsIdentifier(s)) {
            if (
              this.isContextual(127) &&
              123 === this.lookaheadInLineCharCode()
            )
              return this.parseModuleExpression();
            const e = this.state.potentialArrowAt === this.state.start,
              t = this.state.containsEsc,
              r = this.parseIdentifier();
            if (!t && 'async' === r.name && !this.canInsertSemicolon()) {
              const { type: e } = this.state;
              if (68 === e)
                return (
                  this.resetPreviousNodeTrailingComments(r),
                  this.next(),
                  this.parseAsyncFunctionExpression(this.startNodeAtNode(r))
                );
              if (tokenIsIdentifier(e))
                return 61 === this.lookaheadCharCode()
                  ? this.parseAsyncArrowUnaryFunction(this.startNodeAtNode(r))
                  : r;
              if (90 === e)
                return (
                  this.resetPreviousNodeTrailingComments(r),
                  this.parseDo(this.startNodeAtNode(r), !0)
                );
            }
            return e && this.match(19) && !this.canInsertSemicolon()
              ? (this.next(),
                this.parseArrowExpression(this.startNodeAtNode(r), [r], !1))
              : r;
          }
          this.unexpected();
      }
    }
    parseTopicReferenceThenEqualsSign(e, t) {
      const r = this.getPluginOption('pipelineOperator', 'proposal');
      if (r)
        return (
          (this.state.type = e),
          (this.state.value = t),
          this.state.pos--,
          this.state.end--,
          (this.state.endLoc = createPositionWithColumnOffset(
            this.state.endLoc,
            -1
          )),
          this.parseTopicReference(r)
        );
      this.unexpected();
    }
    parseTopicReference(e) {
      const t = this.startNode(),
        r = this.state.startLoc,
        s = this.state.type;
      return this.next(), this.finishTopicReference(t, r, e, s);
    }
    finishTopicReference(e, t, r, s) {
      if (this.testTopicReferenceConfiguration(r, t, s)) {
        const s =
          'smart' === r ? 'PipelinePrimaryTopicReference' : 'TopicReference';
        return (
          this.topicReferenceIsAllowedInCurrentContext() ||
            this.raise(
              'smart' === r
                ? Errors.PrimaryTopicNotAllowed
                : Errors.PipeTopicUnbound,
              t
            ),
          this.registerTopicReference(),
          this.finishNode(e, s)
        );
      }
      throw this.raise(Errors.PipeTopicUnconfiguredToken, t, {
        token: tokenLabelName(s)
      });
    }
    testTopicReferenceConfiguration(e, t, r) {
      switch (e) {
        case 'hack':
          return this.hasPlugin([
            'pipelineOperator',
            { topicToken: tokenLabelName(r) }
          ]);
        case 'smart':
          return 27 === r;
        default:
          throw this.raise(Errors.PipeTopicRequiresHackPipes, t);
      }
    }
    parseAsyncArrowUnaryFunction(e) {
      this.prodParam.enter(functionFlags(!0, this.prodParam.hasYield));
      const t = [this.parseIdentifier()];
      return (
        this.prodParam.exit(),
        this.hasPrecedingLineBreak() &&
          this.raise(
            Errors.LineTerminatorBeforeArrow,
            this.state.curPosition()
          ),
        this.expect(19),
        this.parseArrowExpression(e, t, !0)
      );
    }
    parseDo(e, t) {
      this.expectPlugin('doExpressions'),
        t && this.expectPlugin('asyncDoExpressions'),
        (e.async = t),
        this.next();
      const r = this.state.labels;
      return (
        (this.state.labels = []),
        t
          ? (this.prodParam.enter(2),
            (e.body = this.parseBlock()),
            this.prodParam.exit())
          : (e.body = this.parseBlock()),
        (this.state.labels = r),
        this.finishNode(e, 'DoExpression')
      );
    }
    parseSuper() {
      const e = this.startNode();
      return (
        this.next(),
        !this.match(10) ||
        this.scope.allowDirectSuper ||
        this.options.allowSuperOutsideMethod
          ? this.scope.allowSuper ||
            this.options.allowSuperOutsideMethod ||
            this.raise(Errors.UnexpectedSuper, e)
          : this.raise(Errors.SuperNotAllowed, e),
        this.match(10) ||
          this.match(0) ||
          this.match(16) ||
          this.raise(Errors.UnsupportedSuper, e),
        this.finishNode(e, 'Super')
      );
    }
    parsePrivateName() {
      const e = this.startNode(),
        t = this.startNodeAt(
          createPositionWithColumnOffset(this.state.startLoc, 1)
        ),
        r = this.state.value;
      return (
        this.next(),
        (e.id = this.createIdentifier(t, r)),
        this.finishNode(e, 'PrivateName')
      );
    }
    parseFunctionOrFunctionSent() {
      const e = this.startNode();
      if ((this.next(), this.prodParam.hasYield && this.match(16))) {
        const t = this.createIdentifier(this.startNodeAtNode(e), 'function');
        return (
          this.next(),
          this.match(103)
            ? this.expectPlugin('functionSent')
            : this.hasPlugin('functionSent') || this.unexpected(),
          this.parseMetaProperty(e, t, 'sent')
        );
      }
      return this.parseFunction(e);
    }
    parseMetaProperty(e, t, r) {
      e.meta = t;
      const s = this.state.containsEsc;
      return (
        (e.property = this.parseIdentifier(!0)),
        (e.property.name !== r || s) &&
          this.raise(Errors.UnsupportedMetaProperty, e.property, {
            target: t.name,
            onlyValidPropertyName: r
          }),
        this.finishNode(e, 'MetaProperty')
      );
    }
    parseImportMetaProperty(e) {
      const t = this.createIdentifier(this.startNodeAtNode(e), 'import');
      if ((this.next(), this.isContextual(101)))
        this.inModule || this.raise(Errors.ImportMetaOutsideModule, t),
          (this.sawUnambiguousESM = !0);
      else if (this.isContextual(105) || this.isContextual(97)) {
        const t = this.isContextual(105);
        if (
          (t || this.unexpected(),
          this.expectPlugin(
            t ? 'sourcePhaseImports' : 'deferredImportEvaluation'
          ),
          !this.options.createImportExpressions)
        )
          throw this.raise(
            Errors.DynamicImportPhaseRequiresImportExpressions,
            this.state.startLoc,
            { phase: this.state.value }
          );
        return (
          this.next(),
          (e.phase = t ? 'source' : 'defer'),
          this.parseImportCall(e)
        );
      }
      return this.parseMetaProperty(e, t, 'meta');
    }
    parseLiteralAtNode(e, t, r) {
      return (
        this.addExtra(r, 'rawValue', e),
        this.addExtra(r, 'raw', this.input.slice(r.start, this.state.end)),
        (r.value = e),
        this.next(),
        this.finishNode(r, t)
      );
    }
    parseLiteral(e, t) {
      const r = this.startNode();
      return this.parseLiteralAtNode(e, t, r);
    }
    parseStringLiteral(e) {
      return this.parseLiteral(e, 'StringLiteral');
    }
    parseNumericLiteral(e) {
      return this.parseLiteral(e, 'NumericLiteral');
    }
    parseBigIntLiteral(e) {
      return this.parseLiteral(e, 'BigIntLiteral');
    }
    parseDecimalLiteral(e) {
      return this.parseLiteral(e, 'DecimalLiteral');
    }
    parseRegExpLiteral(e) {
      const t = this.startNode();
      return (
        this.addExtra(t, 'raw', this.input.slice(t.start, this.state.end)),
        (t.pattern = e.pattern),
        (t.flags = e.flags),
        this.next(),
        this.finishNode(t, 'RegExpLiteral')
      );
    }
    parseBooleanLiteral(e) {
      const t = this.startNode();
      return (t.value = e), this.next(), this.finishNode(t, 'BooleanLiteral');
    }
    parseNullLiteral() {
      const e = this.startNode();
      return this.next(), this.finishNode(e, 'NullLiteral');
    }
    parseParenAndDistinguishExpression(e) {
      const t = this.state.startLoc;
      let r;
      this.next(), this.expressionScope.enter(newArrowHeadScope());
      const s = this.state.maybeInArrowParameters,
        i = this.state.inFSharpPipelineDirectBody;
      (this.state.maybeInArrowParameters = !0),
        (this.state.inFSharpPipelineDirectBody = !1);
      const n = this.state.startLoc,
        a = [],
        o = new ExpressionErrors();
      let c,
        u,
        p = !0;
      for (; !this.match(11); ) {
        if (p) p = !1;
        else if (
          (this.expect(
            12,
            null === o.optionalParametersLoc ? null : o.optionalParametersLoc
          ),
          this.match(11))
        ) {
          u = this.state.startLoc;
          break;
        }
        if (this.match(21)) {
          const e = this.state.startLoc;
          if (
            ((c = this.state.startLoc),
            a.push(this.parseParenItem(this.parseRestBinding(), e)),
            !this.checkCommaAfterRest(41))
          )
            break;
        } else a.push(this.parseMaybeAssignAllowIn(o, this.parseParenItem));
      }
      const l = this.state.lastTokEndLoc;
      this.expect(11),
        (this.state.maybeInArrowParameters = s),
        (this.state.inFSharpPipelineDirectBody = i);
      let h = this.startNodeAt(t);
      return e && this.shouldParseArrow(a) && (h = this.parseArrow(h))
        ? (this.checkDestructuringPrivate(o),
          this.expressionScope.validateAsPattern(),
          this.expressionScope.exit(),
          this.parseArrowExpression(h, a, !1),
          h)
        : (this.expressionScope.exit(),
          a.length || this.unexpected(this.state.lastTokStartLoc),
          u && this.unexpected(u),
          c && this.unexpected(c),
          this.checkExpressionErrors(o, !0),
          this.toReferencedListDeep(a, !0),
          a.length > 1
            ? ((r = this.startNodeAt(n)),
              (r.expressions = a),
              this.finishNode(r, 'SequenceExpression'),
              this.resetEndLocation(r, l))
            : (r = a[0]),
          this.wrapParenthesis(t, r));
    }
    wrapParenthesis(e, t) {
      if (!this.options.createParenthesizedExpressions)
        return (
          this.addExtra(t, 'parenthesized', !0),
          this.addExtra(t, 'parenStart', e.index),
          this.takeSurroundingComments(
            t,
            e.index,
            this.state.lastTokEndLoc.index
          ),
          t
        );
      const r = this.startNodeAt(e);
      return (r.expression = t), this.finishNode(r, 'ParenthesizedExpression');
    }
    shouldParseArrow(e) {
      return !this.canInsertSemicolon();
    }
    parseArrow(e) {
      if (this.eat(19)) return e;
    }
    parseParenItem(e, t) {
      return e;
    }
    parseNewOrNewTarget() {
      const e = this.startNode();
      if ((this.next(), this.match(16))) {
        const t = this.createIdentifier(this.startNodeAtNode(e), 'new');
        this.next();
        const r = this.parseMetaProperty(e, t, 'target');
        return (
          this.scope.inNonArrowFunction ||
            this.scope.inClass ||
            this.options.allowNewTargetOutsideFunction ||
            this.raise(Errors.UnexpectedNewTarget, r),
          r
        );
      }
      return this.parseNew(e);
    }
    parseNew(e) {
      if ((this.parseNewCallee(e), this.eat(10))) {
        const t = this.parseExprList(11);
        this.toReferencedList(t), (e.arguments = t);
      } else e.arguments = [];
      return this.finishNode(e, 'NewExpression');
    }
    parseNewCallee(e) {
      const t = this.match(83),
        r = this.parseNoCallExpr();
      (e.callee = r),
        !t ||
          ('Import' !== r.type && 'ImportExpression' !== r.type) ||
          this.raise(Errors.ImportCallNotNewExpression, r);
    }
    parseTemplateElement(e) {
      const { start: t, startLoc: r, end: s, value: i } = this.state,
        n = t + 1,
        a = this.startNodeAt(createPositionWithColumnOffset(r, 1));
      null === i &&
        (e ||
          this.raise(
            Errors.InvalidEscapeSequenceTemplate,
            createPositionWithColumnOffset(
              this.state.firstInvalidTemplateEscapePos,
              1
            )
          ));
      const o = this.match(24),
        c = o ? -1 : -2,
        u = s + c;
      (a.value = {
        raw: this.input.slice(n, u).replace(/\r\n?/g, '\n'),
        cooked: null === i ? null : i.slice(1, c)
      }),
        (a.tail = o),
        this.next();
      const p = this.finishNode(a, 'TemplateElement');
      return (
        this.resetEndLocation(
          p,
          createPositionWithColumnOffset(this.state.lastTokEndLoc, c)
        ),
        p
      );
    }
    parseTemplate(e) {
      const t = this.startNode();
      let r = this.parseTemplateElement(e);
      const s = [r],
        i = [];
      for (; !r.tail; )
        i.push(this.parseTemplateSubstitution()),
          this.readTemplateContinuation(),
          s.push((r = this.parseTemplateElement(e)));
      return (
        (t.expressions = i),
        (t.quasis = s),
        this.finishNode(t, 'TemplateLiteral')
      );
    }
    parseTemplateSubstitution() {
      return this.parseExpression();
    }
    parseObjectLike(e, t, r, s) {
      r && this.expectPlugin('recordAndTuple');
      const i = this.state.inFSharpPipelineDirectBody;
      this.state.inFSharpPipelineDirectBody = !1;
      const n = Object.create(null);
      let a = !0;
      const o = this.startNode();
      for (o.properties = [], this.next(); !this.match(e); ) {
        if (a) a = !1;
        else if ((this.expect(12), this.match(e))) {
          this.addTrailingCommaExtraToNode(o);
          break;
        }
        let i;
        t
          ? (i = this.parseBindingProperty())
          : ((i = this.parsePropertyDefinition(s)),
            this.checkProto(i, r, n, s)),
          r &&
            !this.isObjectProperty(i) &&
            'SpreadElement' !== i.type &&
            this.raise(Errors.InvalidRecordProperty, i),
          i.shorthand && this.addExtra(i, 'shorthand', !0),
          o.properties.push(i);
      }
      this.next(), (this.state.inFSharpPipelineDirectBody = i);
      let c = 'ObjectExpression';
      return (
        t ? (c = 'ObjectPattern') : r && (c = 'RecordExpression'),
        this.finishNode(o, c)
      );
    }
    addTrailingCommaExtraToNode(e) {
      this.addExtra(e, 'trailingComma', this.state.lastTokStartLoc.index),
        this.addExtra(e, 'trailingCommaLoc', this.state.lastTokStartLoc, !1);
    }
    maybeAsyncOrAccessorProp(e) {
      return (
        !e.computed &&
        'Identifier' === e.key.type &&
        (this.isLiteralPropertyName() || this.match(0) || this.match(55))
      );
    }
    parsePropertyDefinition(e) {
      let t = [];
      if (this.match(26))
        for (
          this.hasPlugin('decorators') &&
          this.raise(Errors.UnsupportedPropertyDecorator, this.state.startLoc);
          this.match(26);

        )
          t.push(this.parseDecorator());
      const r = this.startNode();
      let s,
        i = !1,
        n = !1;
      if (this.match(21))
        return t.length && this.unexpected(), this.parseSpread();
      t.length && ((r.decorators = t), (t = [])),
        (r.method = !1),
        e && (s = this.state.startLoc);
      let a = this.eat(55);
      this.parsePropertyNamePrefixOperator(r);
      const o = this.state.containsEsc;
      if (
        (this.parsePropertyName(r, e),
        !a && !o && this.maybeAsyncOrAccessorProp(r))
      ) {
        const { key: e } = r,
          t = e.name;
        'async' !== t ||
          this.hasPrecedingLineBreak() ||
          ((i = !0),
          this.resetPreviousNodeTrailingComments(e),
          (a = this.eat(55)),
          this.parsePropertyName(r)),
          ('get' !== t && 'set' !== t) ||
            ((n = !0),
            this.resetPreviousNodeTrailingComments(e),
            (r.kind = t),
            this.match(55) &&
              ((a = !0),
              this.raise(Errors.AccessorIsGenerator, this.state.curPosition(), {
                kind: t
              }),
              this.next()),
            this.parsePropertyName(r));
      }
      return this.parseObjPropValue(r, s, a, i, !1, n, e);
    }
    getGetterSetterExpectedParamCount(e) {
      return 'get' === e.kind ? 0 : 1;
    }
    getObjectOrClassMethodParams(e) {
      return e.params;
    }
    checkGetterSetterParams(e) {
      var t;
      const r = this.getGetterSetterExpectedParamCount(e),
        s = this.getObjectOrClassMethodParams(e);
      s.length !== r &&
        this.raise(
          'get' === e.kind ? Errors.BadGetterArity : Errors.BadSetterArity,
          e
        ),
        'set' === e.kind &&
          'RestElement' === (null == (t = s[s.length - 1]) ? void 0 : t.type) &&
          this.raise(Errors.BadSetterRestParameter, e);
    }
    parseObjectMethod(e, t, r, s, i) {
      if (i) {
        const r = this.parseMethod(e, t, !1, !1, !1, 'ObjectMethod');
        return this.checkGetterSetterParams(r), r;
      }
      if (r || t || this.match(10))
        return (
          s && this.unexpected(),
          (e.kind = 'method'),
          (e.method = !0),
          this.parseMethod(e, t, r, !1, !1, 'ObjectMethod')
        );
    }
    parseObjectProperty(e, t, r, s) {
      if (((e.shorthand = !1), this.eat(14)))
        return (
          (e.value = r
            ? this.parseMaybeDefault(this.state.startLoc)
            : this.parseMaybeAssignAllowIn(s)),
          this.finishNode(e, 'ObjectProperty')
        );
      if (!e.computed && 'Identifier' === e.key.type) {
        if ((this.checkReservedWord(e.key.name, e.key.loc.start, !0, !1), r))
          e.value = this.parseMaybeDefault(t, cloneIdentifier(e.key));
        else if (this.match(29)) {
          const r = this.state.startLoc;
          null != s
            ? null === s.shorthandAssignLoc && (s.shorthandAssignLoc = r)
            : this.raise(Errors.InvalidCoverInitializedName, r),
            (e.value = this.parseMaybeDefault(t, cloneIdentifier(e.key)));
        } else e.value = cloneIdentifier(e.key);
        return (e.shorthand = !0), this.finishNode(e, 'ObjectProperty');
      }
    }
    parseObjPropValue(e, t, r, s, i, n, a) {
      const o =
        this.parseObjectMethod(e, r, s, i, n) ||
        this.parseObjectProperty(e, t, i, a);
      return o || this.unexpected(), o;
    }
    parsePropertyName(e, t) {
      if (this.eat(0))
        (e.computed = !0),
          (e.key = this.parseMaybeAssignAllowIn()),
          this.expect(3);
      else {
        const { type: r, value: s } = this.state;
        let i;
        if (tokenIsKeywordOrIdentifier(r)) i = this.parseIdentifier(!0);
        else
          switch (r) {
            case 134:
              i = this.parseNumericLiteral(s);
              break;
            case 133:
              i = this.parseStringLiteral(s);
              break;
            case 135:
              i = this.parseBigIntLiteral(s);
              break;
            case 136:
              i = this.parseDecimalLiteral(s);
              break;
            case 138: {
              const e = this.state.startLoc;
              null != t
                ? null === t.privateKeyLoc && (t.privateKeyLoc = e)
                : this.raise(Errors.UnexpectedPrivateField, e),
                (i = this.parsePrivateName());
              break;
            }
            default:
              this.unexpected();
          }
        (e.key = i), 138 !== r && (e.computed = !1);
      }
    }
    initFunction(e, t) {
      (e.id = null), (e.generator = !1), (e.async = t);
    }
    parseMethod(e, t, r, s, i, n, a = !1) {
      this.initFunction(e, r),
        (e.generator = t),
        this.scope.enter(18 | (a ? 64 : 0) | (i ? 32 : 0)),
        this.prodParam.enter(functionFlags(r, e.generator)),
        this.parseFunctionParams(e, s);
      const o = this.parseFunctionBodyAndFinish(e, n, !0);
      return this.prodParam.exit(), this.scope.exit(), o;
    }
    parseArrayLike(e, t, r, s) {
      r && this.expectPlugin('recordAndTuple');
      const i = this.state.inFSharpPipelineDirectBody;
      this.state.inFSharpPipelineDirectBody = !1;
      const n = this.startNode();
      return (
        this.next(),
        (n.elements = this.parseExprList(e, !r, s, n)),
        (this.state.inFSharpPipelineDirectBody = i),
        this.finishNode(n, r ? 'TupleExpression' : 'ArrayExpression')
      );
    }
    parseArrowExpression(e, t, r, s) {
      this.scope.enter(6);
      let i = functionFlags(r, !1);
      !this.match(5) && this.prodParam.hasIn && (i |= 8),
        this.prodParam.enter(i),
        this.initFunction(e, r);
      const n = this.state.maybeInArrowParameters;
      return (
        t &&
          ((this.state.maybeInArrowParameters = !0),
          this.setArrowFunctionParameters(e, t, s)),
        (this.state.maybeInArrowParameters = !1),
        this.parseFunctionBody(e, !0),
        this.prodParam.exit(),
        this.scope.exit(),
        (this.state.maybeInArrowParameters = n),
        this.finishNode(e, 'ArrowFunctionExpression')
      );
    }
    setArrowFunctionParameters(e, t, r) {
      this.toAssignableList(t, r, !1), (e.params = t);
    }
    parseFunctionBodyAndFinish(e, t, r = !1) {
      return this.parseFunctionBody(e, !1, r), this.finishNode(e, t);
    }
    parseFunctionBody(e, t, r = !1) {
      const s = t && !this.match(5);
      if ((this.expressionScope.enter(newExpressionScope()), s))
        (e.body = this.parseMaybeAssign()), this.checkParams(e, !1, t, !1);
      else {
        const s = this.state.strict,
          i = this.state.labels;
        (this.state.labels = []),
          this.prodParam.enter(4 | this.prodParam.currentFlags()),
          (e.body = this.parseBlock(!0, !1, i => {
            const n = !this.isSimpleParamList(e.params);
            i &&
              n &&
              this.raise(
                Errors.IllegalLanguageModeDirective,
                ('method' !== e.kind && 'constructor' !== e.kind) || !e.key
                  ? e
                  : e.key.loc.end
              );
            const a = !s && this.state.strict;
            this.checkParams(e, !(this.state.strict || t || r || n), t, a),
              this.state.strict && e.id && this.checkIdentifier(e.id, 65, a);
          })),
          this.prodParam.exit(),
          (this.state.labels = i);
      }
      this.expressionScope.exit();
    }
    isSimpleParameter(e) {
      return 'Identifier' === e.type;
    }
    isSimpleParamList(e) {
      for (let t = 0, r = e.length; t < r; t++)
        if (!this.isSimpleParameter(e[t])) return !1;
      return !0;
    }
    checkParams(e, t, r, s = !0) {
      const i = !t && new Set(),
        n = { type: 'FormalParameters' };
      for (const t of e.params) this.checkLVal(t, n, 5, i, s);
    }
    parseExprList(e, t, r, s) {
      const i = [];
      let n = !0;
      for (; !this.eat(e); ) {
        if (n) n = !1;
        else if ((this.expect(12), this.match(e))) {
          s && this.addTrailingCommaExtraToNode(s), this.next();
          break;
        }
        i.push(this.parseExprListItem(t, r));
      }
      return i;
    }
    parseExprListItem(e, t, r) {
      let s;
      if (this.match(12))
        e ||
          this.raise(Errors.UnexpectedToken, this.state.curPosition(), {
            unexpected: ','
          }),
          (s = null);
      else if (this.match(21)) {
        const e = this.state.startLoc;
        s = this.parseParenItem(this.parseSpread(t), e);
      } else if (this.match(17)) {
        this.expectPlugin('partialApplication'),
          r ||
            this.raise(
              Errors.UnexpectedArgumentPlaceholder,
              this.state.startLoc
            );
        const e = this.startNode();
        this.next(), (s = this.finishNode(e, 'ArgumentPlaceholder'));
      } else s = this.parseMaybeAssignAllowIn(t, this.parseParenItem);
      return s;
    }
    parseIdentifier(e) {
      const t = this.startNode(),
        r = this.parseIdentifierName(e);
      return this.createIdentifier(t, r);
    }
    createIdentifier(e, t) {
      return (
        (e.name = t),
        (e.loc.identifierName = t),
        this.finishNode(e, 'Identifier')
      );
    }
    parseIdentifierName(e) {
      let t;
      const { startLoc: r, type: s } = this.state;
      tokenIsKeywordOrIdentifier(s)
        ? (t = this.state.value)
        : this.unexpected();
      const i = tokenKeywordOrIdentifierIsKeyword(s);
      return (
        e ? i && this.replaceToken(132) : this.checkReservedWord(t, r, i, !1),
        this.next(),
        t
      );
    }
    checkReservedWord(e, t, r, s) {
      if (e.length > 10) return;
      if (!canBeReservedWord(e)) return;
      if (r && isKeyword(e))
        return void this.raise(Errors.UnexpectedKeyword, t, { keyword: e });
      if (
        (this.state.strict
          ? s
            ? isStrictBindReservedWord
            : isStrictReservedWord
          : isReservedWord)(e, this.inModule)
      )
        this.raise(Errors.UnexpectedReservedWord, t, { reservedWord: e });
      else if ('yield' === e) {
        if (this.prodParam.hasYield)
          return void this.raise(Errors.YieldBindingIdentifier, t);
      } else if ('await' === e) {
        if (this.prodParam.hasAwait)
          return void this.raise(Errors.AwaitBindingIdentifier, t);
        if (this.scope.inStaticBlock)
          return void this.raise(Errors.AwaitBindingIdentifierInStaticBlock, t);
        this.expressionScope.recordAsyncArrowParametersError(t);
      } else if (
        'arguments' === e &&
        this.scope.inClassAndNotInNonArrowFunction
      )
        return void this.raise(Errors.ArgumentsInClass, t);
    }
    recordAwaitIfAllowed() {
      const e =
        this.prodParam.hasAwait ||
        (this.options.allowAwaitOutsideFunction && !this.scope.inFunction);
      return (
        e && !this.scope.inFunction && (this.state.hasTopLevelAwait = !0), e
      );
    }
    parseAwait(e) {
      const t = this.startNodeAt(e);
      return (
        this.expressionScope.recordParameterInitializerError(
          Errors.AwaitExpressionFormalParameter,
          t
        ),
        this.eat(55) && this.raise(Errors.ObsoleteAwaitStar, t),
        this.scope.inFunction ||
          this.options.allowAwaitOutsideFunction ||
          (this.isAmbiguousAwait()
            ? (this.ambiguousScriptDifferentAst = !0)
            : (this.sawUnambiguousESM = !0)),
        this.state.soloAwait || (t.argument = this.parseMaybeUnary(null, !0)),
        this.finishNode(t, 'AwaitExpression')
      );
    }
    isAmbiguousAwait() {
      if (this.hasPrecedingLineBreak()) return !0;
      const { type: e } = this.state;
      return (
        53 === e ||
        10 === e ||
        0 === e ||
        tokenIsTemplate(e) ||
        (102 === e && !this.state.containsEsc) ||
        137 === e ||
        56 === e ||
        (this.hasPlugin('v8intrinsic') && 54 === e)
      );
    }
    parseYield() {
      const e = this.startNode();
      this.expressionScope.recordParameterInitializerError(
        Errors.YieldInParameter,
        e
      ),
        this.next();
      let t = !1,
        r = null;
      if (!this.hasPrecedingLineBreak())
        switch (((t = this.eat(55)), this.state.type)) {
          case 13:
          case 139:
          case 8:
          case 11:
          case 3:
          case 9:
          case 14:
          case 12:
            if (!t) break;
          default:
            r = this.parseMaybeAssign();
        }
      return (
        (e.delegate = t),
        (e.argument = r),
        this.finishNode(e, 'YieldExpression')
      );
    }
    parseImportCall(e) {
      return (
        this.next(),
        (e.source = this.parseMaybeAssignAllowIn()),
        (this.hasPlugin('importAttributes') ||
          this.hasPlugin('importAssertions')) &&
          (e.options = null),
        this.eat(12) &&
          (this.expectImportAttributesPlugin(),
          this.match(11) ||
            ((e.options = this.parseMaybeAssignAllowIn()), this.eat(12))),
        this.expect(11),
        this.finishNode(e, 'ImportExpression')
      );
    }
    checkPipelineAtInfixOperator(e, t) {
      this.hasPlugin(['pipelineOperator', { proposal: 'smart' }]) &&
        'SequenceExpression' === e.type &&
        this.raise(Errors.PipelineHeadSequenceExpression, t);
    }
    parseSmartPipelineBodyInStyle(e, t) {
      if (this.isSimpleReference(e)) {
        const r = this.startNodeAt(t);
        return (r.callee = e), this.finishNode(r, 'PipelineBareFunction');
      }
      {
        const r = this.startNodeAt(t);
        return (
          this.checkSmartPipeTopicBodyEarlyErrors(t),
          (r.expression = e),
          this.finishNode(r, 'PipelineTopicExpression')
        );
      }
    }
    isSimpleReference(e) {
      switch (e.type) {
        case 'MemberExpression':
          return !e.computed && this.isSimpleReference(e.object);
        case 'Identifier':
          return !0;
        default:
          return !1;
      }
    }
    checkSmartPipeTopicBodyEarlyErrors(e) {
      if (this.match(19))
        throw this.raise(Errors.PipelineBodyNoArrow, this.state.startLoc);
      this.topicReferenceWasUsedInCurrentContext() ||
        this.raise(Errors.PipelineTopicUnused, e);
    }
    withTopicBindingContext(e) {
      const t = this.state.topicContext;
      this.state.topicContext = {
        maxNumOfResolvableTopics: 1,
        maxTopicIndex: null
      };
      try {
        return e();
      } finally {
        this.state.topicContext = t;
      }
    }
    withSmartMixTopicForbiddingContext(e) {
      if (!this.hasPlugin(['pipelineOperator', { proposal: 'smart' }]))
        return e();
      {
        const t = this.state.topicContext;
        this.state.topicContext = {
          maxNumOfResolvableTopics: 0,
          maxTopicIndex: null
        };
        try {
          return e();
        } finally {
          this.state.topicContext = t;
        }
      }
    }
    withSoloAwaitPermittingContext(e) {
      const t = this.state.soloAwait;
      this.state.soloAwait = !0;
      try {
        return e();
      } finally {
        this.state.soloAwait = t;
      }
    }
    allowInAnd(e) {
      const t = this.prodParam.currentFlags();
      if (8 & ~t) {
        this.prodParam.enter(8 | t);
        try {
          return e();
        } finally {
          this.prodParam.exit();
        }
      }
      return e();
    }
    disallowInAnd(e) {
      const t = this.prodParam.currentFlags();
      if (8 & t) {
        this.prodParam.enter(-9 & t);
        try {
          return e();
        } finally {
          this.prodParam.exit();
        }
      }
      return e();
    }
    registerTopicReference() {
      this.state.topicContext.maxTopicIndex = 0;
    }
    topicReferenceIsAllowedInCurrentContext() {
      return this.state.topicContext.maxNumOfResolvableTopics >= 1;
    }
    topicReferenceWasUsedInCurrentContext() {
      return (
        null != this.state.topicContext.maxTopicIndex &&
        this.state.topicContext.maxTopicIndex >= 0
      );
    }
    parseFSharpPipelineBody(e) {
      const t = this.state.startLoc;
      this.state.potentialArrowAt = this.state.start;
      const r = this.state.inFSharpPipelineDirectBody;
      this.state.inFSharpPipelineDirectBody = !0;
      const s = this.parseExprOp(this.parseMaybeUnaryOrPrivate(), t, e);
      return (this.state.inFSharpPipelineDirectBody = r), s;
    }
    parseModuleExpression() {
      this.expectPlugin('moduleBlocks');
      const e = this.startNode();
      this.next(), this.match(5) || this.unexpected(null, 5);
      const t = this.startNodeAt(this.state.endLoc);
      this.next();
      const r = this.initializeScopes(!0);
      this.enterInitialScopes();
      try {
        e.body = this.parseProgram(t, 8, 'module');
      } finally {
        r();
      }
      return this.finishNode(e, 'ModuleExpression');
    }
    parsePropertyNamePrefixOperator(e) {}
  }
  const loopLabel = { kind: 1 },
    switchLabel = { kind: 2 },
    loneSurrogate = /[\uD800-\uDFFF]/u,
    keywordRelationalOperator = /in(?:stanceof)?/y;
  function babel7CompatTokens(e, t) {
    for (let r = 0; r < e.length; r++) {
      const s = e[r],
        { type: i } = s;
      if ('number' == typeof i) {
        if (138 === i) {
          const { loc: t, start: i, value: n, end: a } = s,
            o = i + 1,
            c = createPositionWithColumnOffset(t.start, 1);
          e.splice(
            r,
            1,
            new Token({
              type: getExportedToken(27),
              value: '#',
              start: i,
              end: o,
              startLoc: t.start,
              endLoc: c
            }),
            new Token({
              type: getExportedToken(132),
              value: n,
              start: o,
              end: a,
              startLoc: c,
              endLoc: t.end
            })
          ),
            r++;
          continue;
        }
        if (tokenIsTemplate(i)) {
          const { loc: n, start: a, value: o, end: c } = s,
            u = a + 1,
            p = createPositionWithColumnOffset(n.start, 1);
          let l, h, d, f, m;
          (l =
            96 === t.charCodeAt(a)
              ? new Token({
                  type: getExportedToken(22),
                  value: '`',
                  start: a,
                  end: u,
                  startLoc: n.start,
                  endLoc: p
                })
              : new Token({
                  type: getExportedToken(8),
                  value: '}',
                  start: a,
                  end: u,
                  startLoc: n.start,
                  endLoc: p
                })),
            24 === i
              ? ((d = c - 1),
                (f = createPositionWithColumnOffset(n.end, -1)),
                (h = null === o ? null : o.slice(1, -1)),
                (m = new Token({
                  type: getExportedToken(22),
                  value: '`',
                  start: d,
                  end: c,
                  startLoc: f,
                  endLoc: n.end
                })))
              : ((d = c - 2),
                (f = createPositionWithColumnOffset(n.end, -2)),
                (h = null === o ? null : o.slice(1, -2)),
                (m = new Token({
                  type: getExportedToken(23),
                  value: '${',
                  start: d,
                  end: c,
                  startLoc: f,
                  endLoc: n.end
                }))),
            e.splice(
              r,
              1,
              l,
              new Token({
                type: getExportedToken(20),
                value: h,
                start: u,
                end: d,
                startLoc: p,
                endLoc: f
              }),
              m
            ),
            (r += 2);
          continue;
        }
        s.type = getExportedToken(i);
      }
    }
    return e;
  }
  class StatementParser extends ExpressionParser {
    parseTopLevel(e, t) {
      return (
        (e.program = this.parseProgram(t)),
        (e.comments = this.comments),
        this.options.tokens &&
          (e.tokens = babel7CompatTokens(this.tokens, this.input)),
        this.finishNode(e, 'File')
      );
    }
    parseProgram(e, t = 139, r = this.options.sourceType) {
      if (
        ((e.sourceType = r),
        (e.interpreter = this.parseInterpreterDirective()),
        this.parseBlockBody(e, !0, !0, t),
        this.inModule)
      ) {
        if (
          !this.options.allowUndeclaredExports &&
          this.scope.undefinedExports.size > 0
        )
          for (const [e, t] of Array.from(this.scope.undefinedExports))
            this.raise(Errors.ModuleExportUndefined, t, { localName: e });
        this.addExtra(e, 'topLevelAwait', this.state.hasTopLevelAwait);
      }
      let s;
      return (
        (s =
          139 === t
            ? this.finishNode(e, 'Program')
            : this.finishNodeAt(
                e,
                'Program',
                createPositionWithColumnOffset(this.state.startLoc, -1)
              )),
        s
      );
    }
    stmtToDirective(e) {
      const t = e;
      (t.type = 'Directive'), (t.value = t.expression), delete t.expression;
      const r = t.value,
        s = r.value,
        i = this.input.slice(r.start, r.end),
        n = (r.value = i.slice(1, -1));
      return (
        this.addExtra(r, 'raw', i),
        this.addExtra(r, 'rawValue', n),
        this.addExtra(r, 'expressionValue', s),
        (r.type = 'DirectiveLiteral'),
        t
      );
    }
    parseInterpreterDirective() {
      if (!this.match(28)) return null;
      const e = this.startNode();
      return (
        (e.value = this.state.value),
        this.next(),
        this.finishNode(e, 'InterpreterDirective')
      );
    }
    isLet() {
      return !!this.isContextual(100) && this.hasFollowingBindingAtom();
    }
    chStartsBindingIdentifier(e, t) {
      if (isIdentifierStart(e)) {
        if (
          ((keywordRelationalOperator.lastIndex = t),
          keywordRelationalOperator.test(this.input))
        ) {
          const e = this.codePointAtPos(keywordRelationalOperator.lastIndex);
          if (!isIdentifierChar(e) && 92 !== e) return !1;
        }
        return !0;
      }
      return 92 === e;
    }
    chStartsBindingPattern(e) {
      return 91 === e || 123 === e;
    }
    hasFollowingBindingAtom() {
      const e = this.nextTokenStart(),
        t = this.codePointAtPos(e);
      return (
        this.chStartsBindingPattern(t) || this.chStartsBindingIdentifier(t, e)
      );
    }
    hasInLineFollowingBindingIdentifierOrBrace() {
      const e = this.nextTokenInLineStart(),
        t = this.codePointAtPos(e);
      return 123 === t || this.chStartsBindingIdentifier(t, e);
    }
    startsUsingForOf() {
      const { type: e, containsEsc: t } = this.lookahead();
      return (
        !(102 === e && !t) &&
        (tokenIsIdentifier(e) && !this.hasFollowingLineBreak()
          ? (this.expectPlugin('explicitResourceManagement'), !0)
          : void 0)
      );
    }
    startsAwaitUsing() {
      let e = this.nextTokenInLineStart();
      if (this.isUnparsedContextual(e, 'using')) {
        e = this.nextTokenInLineStartSince(e + 5);
        const t = this.codePointAtPos(e);
        if (this.chStartsBindingIdentifier(t, e))
          return this.expectPlugin('explicitResourceManagement'), !0;
      }
      return !1;
    }
    parseModuleItem() {
      return this.parseStatementLike(15);
    }
    parseStatementListItem() {
      return this.parseStatementLike(
        6 | (!this.options.annexB || this.state.strict ? 0 : 8)
      );
    }
    parseStatementOrSloppyAnnexBFunctionDeclaration(e = !1) {
      let t = 0;
      return (
        this.options.annexB && !this.state.strict && ((t |= 4), e && (t |= 8)),
        this.parseStatementLike(t)
      );
    }
    parseStatement() {
      return this.parseStatementLike(0);
    }
    parseStatementLike(e) {
      let t = null;
      return (
        this.match(26) && (t = this.parseDecorators(!0)),
        this.parseStatementContent(e, t)
      );
    }
    parseStatementContent(e, t) {
      const r = this.state.type,
        s = this.startNode(),
        i = !!(2 & e),
        n = !!(4 & e),
        a = 1 & e;
      switch (r) {
        case 60:
          return this.parseBreakContinueStatement(s, !0);
        case 63:
          return this.parseBreakContinueStatement(s, !1);
        case 64:
          return this.parseDebuggerStatement(s);
        case 90:
          return this.parseDoWhileStatement(s);
        case 91:
          return this.parseForStatement(s);
        case 68:
          if (46 === this.lookaheadCharCode()) break;
          return (
            n ||
              this.raise(
                this.state.strict
                  ? Errors.StrictFunction
                  : this.options.annexB
                  ? Errors.SloppyFunctionAnnexB
                  : Errors.SloppyFunction,
                this.state.startLoc
              ),
            this.parseFunctionStatement(s, !1, !i && n)
          );
        case 80:
          return (
            i || this.unexpected(),
            this.parseClass(this.maybeTakeDecorators(t, s), !0)
          );
        case 69:
          return this.parseIfStatement(s);
        case 70:
          return this.parseReturnStatement(s);
        case 71:
          return this.parseSwitchStatement(s);
        case 72:
          return this.parseThrowStatement(s);
        case 73:
          return this.parseTryStatement(s);
        case 96:
          if (!this.state.containsEsc && this.startsAwaitUsing())
            return (
              this.recordAwaitIfAllowed()
                ? i || this.raise(Errors.UnexpectedLexicalDeclaration, s)
                : this.raise(Errors.AwaitUsingNotInAsyncContext, s),
              this.next(),
              this.parseVarStatement(s, 'await using')
            );
          break;
        case 107:
          if (
            this.state.containsEsc ||
            !this.hasInLineFollowingBindingIdentifierOrBrace()
          )
            break;
          return (
            this.expectPlugin('explicitResourceManagement'),
            !this.scope.inModule && this.scope.inTopLevel
              ? this.raise(
                  Errors.UnexpectedUsingDeclaration,
                  this.state.startLoc
                )
              : i ||
                this.raise(
                  Errors.UnexpectedLexicalDeclaration,
                  this.state.startLoc
                ),
            this.parseVarStatement(s, 'using')
          );
        case 100: {
          if (this.state.containsEsc) break;
          const e = this.nextTokenStart(),
            t = this.codePointAtPos(e);
          if (91 !== t) {
            if (!i && this.hasFollowingLineBreak()) break;
            if (!this.chStartsBindingIdentifier(t, e) && 123 !== t) break;
          }
        }
        case 75:
          i ||
            this.raise(
              Errors.UnexpectedLexicalDeclaration,
              this.state.startLoc
            );
        case 74: {
          const e = this.state.value;
          return this.parseVarStatement(s, e);
        }
        case 92:
          return this.parseWhileStatement(s);
        case 76:
          return this.parseWithStatement(s);
        case 5:
          return this.parseBlock();
        case 13:
          return this.parseEmptyStatement(s);
        case 83: {
          const e = this.lookaheadCharCode();
          if (40 === e || 46 === e) break;
        }
        case 82: {
          let e;
          return (
            this.options.allowImportExportEverywhere ||
              a ||
              this.raise(Errors.UnexpectedImportExport, this.state.startLoc),
            this.next(),
            83 === r
              ? ((e = this.parseImport(s)),
                'ImportDeclaration' !== e.type ||
                  (e.importKind && 'value' !== e.importKind) ||
                  (this.sawUnambiguousESM = !0))
              : ((e = this.parseExport(s, t)),
                (('ExportNamedDeclaration' !== e.type ||
                  (e.exportKind && 'value' !== e.exportKind)) &&
                  ('ExportAllDeclaration' !== e.type ||
                    (e.exportKind && 'value' !== e.exportKind)) &&
                  'ExportDefaultDeclaration' !== e.type) ||
                  (this.sawUnambiguousESM = !0)),
            this.assertModuleNodeAllowed(e),
            e
          );
        }
        default:
          if (this.isAsyncFunction())
            return (
              i ||
                this.raise(
                  Errors.AsyncFunctionInSingleStatementContext,
                  this.state.startLoc
                ),
              this.next(),
              this.parseFunctionStatement(s, !0, !i && n)
            );
      }
      const o = this.state.value,
        c = this.parseExpression();
      return tokenIsIdentifier(r) && 'Identifier' === c.type && this.eat(14)
        ? this.parseLabeledStatement(s, o, c, e)
        : this.parseExpressionStatement(s, c, t);
    }
    assertModuleNodeAllowed(e) {
      this.options.allowImportExportEverywhere ||
        this.inModule ||
        this.raise(Errors.ImportOutsideModule, e);
    }
    decoratorsEnabledBeforeExport() {
      return (
        !!this.hasPlugin('decorators-legacy') ||
        (this.hasPlugin('decorators') &&
          !1 !== this.getPluginOption('decorators', 'decoratorsBeforeExport'))
      );
    }
    maybeTakeDecorators(e, t, r) {
      return (
        e &&
          (t.decorators && t.decorators.length > 0
            ? ('boolean' !=
                typeof this.getPluginOption(
                  'decorators',
                  'decoratorsBeforeExport'
                ) &&
                this.raise(Errors.DecoratorsBeforeAfterExport, t.decorators[0]),
              t.decorators.unshift(...e))
            : (t.decorators = e),
          this.resetStartLocationFromNode(t, e[0]),
          r && this.resetStartLocationFromNode(r, t)),
        t
      );
    }
    canHaveLeadingDecorator() {
      return this.match(80);
    }
    parseDecorators(e) {
      const t = [];
      do {
        t.push(this.parseDecorator());
      } while (this.match(26));
      if (this.match(82))
        e || this.unexpected(),
          this.decoratorsEnabledBeforeExport() ||
            this.raise(Errors.DecoratorExportClass, this.state.startLoc);
      else if (!this.canHaveLeadingDecorator())
        throw this.raise(
          Errors.UnexpectedLeadingDecorator,
          this.state.startLoc
        );
      return t;
    }
    parseDecorator() {
      this.expectOnePlugin(['decorators', 'decorators-legacy']);
      const e = this.startNode();
      if ((this.next(), this.hasPlugin('decorators'))) {
        const t = this.state.startLoc;
        let r;
        if (this.match(10)) {
          const t = this.state.startLoc;
          this.next(),
            (r = this.parseExpression()),
            this.expect(11),
            (r = this.wrapParenthesis(t, r));
          const s = this.state.startLoc;
          (e.expression = this.parseMaybeDecoratorArguments(r)),
            !1 ===
              this.getPluginOption('decorators', 'allowCallParenthesized') &&
              e.expression !== r &&
              this.raise(Errors.DecoratorArgumentsOutsideParentheses, s);
        } else {
          for (r = this.parseIdentifier(!1); this.eat(16); ) {
            const e = this.startNodeAt(t);
            (e.object = r),
              this.match(138)
                ? (this.classScope.usePrivateName(
                    this.state.value,
                    this.state.startLoc
                  ),
                  (e.property = this.parsePrivateName()))
                : (e.property = this.parseIdentifier(!0)),
              (e.computed = !1),
              (r = this.finishNode(e, 'MemberExpression'));
          }
          e.expression = this.parseMaybeDecoratorArguments(r);
        }
      } else e.expression = this.parseExprSubscripts();
      return this.finishNode(e, 'Decorator');
    }
    parseMaybeDecoratorArguments(e) {
      if (this.eat(10)) {
        const t = this.startNodeAtNode(e);
        return (
          (t.callee = e),
          (t.arguments = this.parseCallExpressionArguments(11, !1)),
          this.toReferencedList(t.arguments),
          this.finishNode(t, 'CallExpression')
        );
      }
      return e;
    }
    parseBreakContinueStatement(e, t) {
      return (
        this.next(),
        this.isLineTerminator()
          ? (e.label = null)
          : ((e.label = this.parseIdentifier()), this.semicolon()),
        this.verifyBreakContinue(e, t),
        this.finishNode(e, t ? 'BreakStatement' : 'ContinueStatement')
      );
    }
    verifyBreakContinue(e, t) {
      let r;
      for (r = 0; r < this.state.labels.length; ++r) {
        const s = this.state.labels[r];
        if (null == e.label || s.name === e.label.name) {
          if (null != s.kind && (t || 1 === s.kind)) break;
          if (e.label && t) break;
        }
      }
      if (r === this.state.labels.length) {
        const r = t ? 'BreakStatement' : 'ContinueStatement';
        this.raise(Errors.IllegalBreakContinue, e, { type: r });
      }
    }
    parseDebuggerStatement(e) {
      return (
        this.next(), this.semicolon(), this.finishNode(e, 'DebuggerStatement')
      );
    }
    parseHeaderExpression() {
      this.expect(10);
      const e = this.parseExpression();
      return this.expect(11), e;
    }
    parseDoWhileStatement(e) {
      return (
        this.next(),
        this.state.labels.push(loopLabel),
        (e.body = this.withSmartMixTopicForbiddingContext(() =>
          this.parseStatement()
        )),
        this.state.labels.pop(),
        this.expect(92),
        (e.test = this.parseHeaderExpression()),
        this.eat(13),
        this.finishNode(e, 'DoWhileStatement')
      );
    }
    parseForStatement(e) {
      this.next(), this.state.labels.push(loopLabel);
      let t = null;
      if (
        (this.isContextual(96) &&
          this.recordAwaitIfAllowed() &&
          ((t = this.state.startLoc), this.next()),
        this.scope.enter(0),
        this.expect(10),
        this.match(13))
      )
        return null !== t && this.unexpected(t), this.parseFor(e, null);
      const r = this.isContextual(100);
      {
        const s = this.isContextual(96) && this.startsAwaitUsing(),
          i = s || (this.isContextual(107) && this.startsUsingForOf()),
          n = (r && this.hasFollowingBindingAtom()) || i;
        if (this.match(74) || this.match(75) || n) {
          const r = this.startNode();
          let n;
          s
            ? ((n = 'await using'),
              this.recordAwaitIfAllowed() ||
                this.raise(
                  Errors.AwaitUsingNotInAsyncContext,
                  this.state.startLoc
                ),
              this.next())
            : (n = this.state.value),
            this.next(),
            this.parseVar(r, !0, n);
          const a = this.finishNode(r, 'VariableDeclaration'),
            o = this.match(58);
          return (
            o && i && this.raise(Errors.ForInUsing, a),
            (o || this.isContextual(102)) && 1 === a.declarations.length
              ? this.parseForIn(e, a, t)
              : (null !== t && this.unexpected(t), this.parseFor(e, a))
          );
        }
      }
      const s = this.isContextual(95),
        i = new ExpressionErrors(),
        n = this.parseExpression(!0, i),
        a = this.isContextual(102);
      if (
        (a &&
          (r && this.raise(Errors.ForOfLet, n),
          null === t &&
            s &&
            'Identifier' === n.type &&
            this.raise(Errors.ForOfAsync, n)),
        a || this.match(58))
      ) {
        this.checkDestructuringPrivate(i), this.toAssignable(n, !0);
        const r = a ? 'ForOfStatement' : 'ForInStatement';
        return this.checkLVal(n, { type: r }), this.parseForIn(e, n, t);
      }
      return (
        this.checkExpressionErrors(i, !0),
        null !== t && this.unexpected(t),
        this.parseFor(e, n)
      );
    }
    parseFunctionStatement(e, t, r) {
      return this.next(), this.parseFunction(e, 1 | (r ? 2 : 0) | (t ? 8 : 0));
    }
    parseIfStatement(e) {
      return (
        this.next(),
        (e.test = this.parseHeaderExpression()),
        (e.consequent = this.parseStatementOrSloppyAnnexBFunctionDeclaration()),
        (e.alternate = this.eat(66)
          ? this.parseStatementOrSloppyAnnexBFunctionDeclaration()
          : null),
        this.finishNode(e, 'IfStatement')
      );
    }
    parseReturnStatement(e) {
      return (
        this.prodParam.hasReturn ||
          this.options.allowReturnOutsideFunction ||
          this.raise(Errors.IllegalReturn, this.state.startLoc),
        this.next(),
        this.isLineTerminator()
          ? (e.argument = null)
          : ((e.argument = this.parseExpression()), this.semicolon()),
        this.finishNode(e, 'ReturnStatement')
      );
    }
    parseSwitchStatement(e) {
      this.next(), (e.discriminant = this.parseHeaderExpression());
      const t = (e.cases = []);
      let r;
      this.expect(5), this.state.labels.push(switchLabel), this.scope.enter(0);
      for (let e; !this.match(8); )
        if (this.match(61) || this.match(65)) {
          const s = this.match(61);
          r && this.finishNode(r, 'SwitchCase'),
            t.push((r = this.startNode())),
            (r.consequent = []),
            this.next(),
            s
              ? (r.test = this.parseExpression())
              : (e &&
                  this.raise(
                    Errors.MultipleDefaultsInSwitch,
                    this.state.lastTokStartLoc
                  ),
                (e = !0),
                (r.test = null)),
            this.expect(14);
        } else
          r
            ? r.consequent.push(this.parseStatementListItem())
            : this.unexpected();
      return (
        this.scope.exit(),
        r && this.finishNode(r, 'SwitchCase'),
        this.next(),
        this.state.labels.pop(),
        this.finishNode(e, 'SwitchStatement')
      );
    }
    parseThrowStatement(e) {
      return (
        this.next(),
        this.hasPrecedingLineBreak() &&
          this.raise(Errors.NewlineAfterThrow, this.state.lastTokEndLoc),
        (e.argument = this.parseExpression()),
        this.semicolon(),
        this.finishNode(e, 'ThrowStatement')
      );
    }
    parseCatchClauseParam() {
      const e = this.parseBindingAtom();
      return (
        this.scope.enter(
          this.options.annexB && 'Identifier' === e.type ? 8 : 0
        ),
        this.checkLVal(e, { type: 'CatchClause' }, 9),
        e
      );
    }
    parseTryStatement(e) {
      if (
        (this.next(),
        (e.block = this.parseBlock()),
        (e.handler = null),
        this.match(62))
      ) {
        const t = this.startNode();
        this.next(),
          this.match(10)
            ? (this.expect(10),
              (t.param = this.parseCatchClauseParam()),
              this.expect(11))
            : ((t.param = null), this.scope.enter(0)),
          (t.body = this.withSmartMixTopicForbiddingContext(() =>
            this.parseBlock(!1, !1)
          )),
          this.scope.exit(),
          (e.handler = this.finishNode(t, 'CatchClause'));
      }
      return (
        (e.finalizer = this.eat(67) ? this.parseBlock() : null),
        e.handler || e.finalizer || this.raise(Errors.NoCatchOrFinally, e),
        this.finishNode(e, 'TryStatement')
      );
    }
    parseVarStatement(e, t, r = !1) {
      return (
        this.next(),
        this.parseVar(e, !1, t, r),
        this.semicolon(),
        this.finishNode(e, 'VariableDeclaration')
      );
    }
    parseWhileStatement(e) {
      return (
        this.next(),
        (e.test = this.parseHeaderExpression()),
        this.state.labels.push(loopLabel),
        (e.body = this.withSmartMixTopicForbiddingContext(() =>
          this.parseStatement()
        )),
        this.state.labels.pop(),
        this.finishNode(e, 'WhileStatement')
      );
    }
    parseWithStatement(e) {
      return (
        this.state.strict && this.raise(Errors.StrictWith, this.state.startLoc),
        this.next(),
        (e.object = this.parseHeaderExpression()),
        (e.body = this.withSmartMixTopicForbiddingContext(() =>
          this.parseStatement()
        )),
        this.finishNode(e, 'WithStatement')
      );
    }
    parseEmptyStatement(e) {
      return this.next(), this.finishNode(e, 'EmptyStatement');
    }
    parseLabeledStatement(e, t, r, s) {
      for (const e of this.state.labels)
        e.name === t &&
          this.raise(Errors.LabelRedeclaration, r, { labelName: t });
      const i = tokenIsLoop(this.state.type) ? 1 : this.match(71) ? 2 : null;
      for (let t = this.state.labels.length - 1; t >= 0; t--) {
        const r = this.state.labels[t];
        if (r.statementStart !== e.start) break;
        (r.statementStart = this.state.start), (r.kind = i);
      }
      return (
        this.state.labels.push({
          name: t,
          kind: i,
          statementStart: this.state.start
        }),
        (e.body =
          8 & s
            ? this.parseStatementOrSloppyAnnexBFunctionDeclaration(!0)
            : this.parseStatement()),
        this.state.labels.pop(),
        (e.label = r),
        this.finishNode(e, 'LabeledStatement')
      );
    }
    parseExpressionStatement(e, t, r) {
      return (
        (e.expression = t),
        this.semicolon(),
        this.finishNode(e, 'ExpressionStatement')
      );
    }
    parseBlock(e = !1, t = !0, r) {
      const s = this.startNode();
      return (
        e && this.state.strictErrors.clear(),
        this.expect(5),
        t && this.scope.enter(0),
        this.parseBlockBody(s, e, !1, 8, r),
        t && this.scope.exit(),
        this.finishNode(s, 'BlockStatement')
      );
    }
    isValidDirective(e) {
      return (
        'ExpressionStatement' === e.type &&
        'StringLiteral' === e.expression.type &&
        !e.expression.extra.parenthesized
      );
    }
    parseBlockBody(e, t, r, s, i) {
      const n = (e.body = []),
        a = (e.directives = []);
      this.parseBlockOrModuleBlockBody(n, t ? a : void 0, r, s, i);
    }
    parseBlockOrModuleBlockBody(e, t, r, s, i) {
      const n = this.state.strict;
      let a = !1,
        o = !1;
      for (; !this.match(s); ) {
        const s = r ? this.parseModuleItem() : this.parseStatementListItem();
        if (t && !o) {
          if (this.isValidDirective(s)) {
            const e = this.stmtToDirective(s);
            t.push(e),
              a ||
                'use strict' !== e.value.value ||
                ((a = !0), this.setStrict(!0));
            continue;
          }
          (o = !0), this.state.strictErrors.clear();
        }
        e.push(s);
      }
      null == i || i.call(this, a), n || this.setStrict(!1), this.next();
    }
    parseFor(e, t) {
      return (
        (e.init = t),
        this.semicolon(!1),
        (e.test = this.match(13) ? null : this.parseExpression()),
        this.semicolon(!1),
        (e.update = this.match(11) ? null : this.parseExpression()),
        this.expect(11),
        (e.body = this.withSmartMixTopicForbiddingContext(() =>
          this.parseStatement()
        )),
        this.scope.exit(),
        this.state.labels.pop(),
        this.finishNode(e, 'ForStatement')
      );
    }
    parseForIn(e, t, r) {
      const s = this.match(58);
      return (
        this.next(),
        s ? null !== r && this.unexpected(r) : (e.await = null !== r),
        'VariableDeclaration' !== t.type ||
          null == t.declarations[0].init ||
          (s &&
            this.options.annexB &&
            !this.state.strict &&
            'var' === t.kind &&
            'Identifier' === t.declarations[0].id.type) ||
          this.raise(Errors.ForInOfLoopInitializer, t, {
            type: s ? 'ForInStatement' : 'ForOfStatement'
          }),
        'AssignmentPattern' === t.type &&
          this.raise(Errors.InvalidLhs, t, {
            ancestor: { type: 'ForStatement' }
          }),
        (e.left = t),
        (e.right = s ? this.parseExpression() : this.parseMaybeAssignAllowIn()),
        this.expect(11),
        (e.body = this.withSmartMixTopicForbiddingContext(() =>
          this.parseStatement()
        )),
        this.scope.exit(),
        this.state.labels.pop(),
        this.finishNode(e, s ? 'ForInStatement' : 'ForOfStatement')
      );
    }
    parseVar(e, t, r, s = !1) {
      const i = (e.declarations = []);
      for (e.kind = r; ; ) {
        const e = this.startNode();
        if (
          (this.parseVarId(e, r),
          (e.init = this.eat(29)
            ? t
              ? this.parseMaybeAssignDisallowIn()
              : this.parseMaybeAssignAllowIn()
            : null),
          null !== e.init ||
            s ||
            ('Identifier' === e.id.type ||
            (t && (this.match(58) || this.isContextual(102)))
              ? ('const' !== r && 'using' !== r && 'await using' !== r) ||
                this.match(58) ||
                this.isContextual(102) ||
                this.raise(
                  Errors.DeclarationMissingInitializer,
                  this.state.lastTokEndLoc,
                  { kind: r }
                )
              : this.raise(
                  Errors.DeclarationMissingInitializer,
                  this.state.lastTokEndLoc,
                  { kind: 'destructuring' }
                )),
          i.push(this.finishNode(e, 'VariableDeclarator')),
          !this.eat(12))
        )
          break;
      }
      return e;
    }
    parseVarId(e, t) {
      const r = this.parseBindingAtom();
      ('using' !== t && 'await using' !== t) ||
        ('ArrayPattern' !== r.type && 'ObjectPattern' !== r.type) ||
        this.raise(Errors.UsingDeclarationHasBindingPattern, r.loc.start),
        this.checkLVal(
          r,
          { type: 'VariableDeclarator' },
          'var' === t ? 5 : 8201
        ),
        (e.id = r);
    }
    parseAsyncFunctionExpression(e) {
      return this.parseFunction(e, 8);
    }
    parseFunction(e, t = 0) {
      const r = 2 & t,
        s = !!(1 & t),
        i = s && !(4 & t),
        n = !!(8 & t);
      this.initFunction(e, n),
        this.match(55) &&
          (r &&
            this.raise(
              Errors.GeneratorInSingleStatementContext,
              this.state.startLoc
            ),
          this.next(),
          (e.generator = !0)),
        s && (e.id = this.parseFunctionId(i));
      const a = this.state.maybeInArrowParameters;
      return (
        (this.state.maybeInArrowParameters = !1),
        this.scope.enter(2),
        this.prodParam.enter(functionFlags(n, e.generator)),
        s || (e.id = this.parseFunctionId()),
        this.parseFunctionParams(e, !1),
        this.withSmartMixTopicForbiddingContext(() => {
          this.parseFunctionBodyAndFinish(
            e,
            s ? 'FunctionDeclaration' : 'FunctionExpression'
          );
        }),
        this.prodParam.exit(),
        this.scope.exit(),
        s && !r && this.registerFunctionStatementId(e),
        (this.state.maybeInArrowParameters = a),
        e
      );
    }
    parseFunctionId(e) {
      return e || tokenIsIdentifier(this.state.type)
        ? this.parseIdentifier()
        : null;
    }
    parseFunctionParams(e, t) {
      this.expect(10),
        this.expressionScope.enter(newParameterDeclarationScope()),
        (e.params = this.parseBindingList(11, 41, 2 | (t ? 4 : 0))),
        this.expressionScope.exit();
    }
    registerFunctionStatementId(e) {
      e.id &&
        this.scope.declareName(
          e.id.name,
          !this.options.annexB || this.state.strict || e.generator || e.async
            ? this.scope.treatFunctionsAsVar
              ? 5
              : 8201
            : 17,
          e.id.loc.start
        );
    }
    parseClass(e, t, r) {
      this.next();
      const s = this.state.strict;
      return (
        (this.state.strict = !0),
        this.parseClassId(e, t, r),
        this.parseClassSuper(e),
        (e.body = this.parseClassBody(!!e.superClass, s)),
        this.finishNode(e, t ? 'ClassDeclaration' : 'ClassExpression')
      );
    }
    isClassProperty() {
      return this.match(29) || this.match(13) || this.match(8);
    }
    isClassMethod() {
      return this.match(10);
    }
    nameIsConstructor(e) {
      return (
        ('Identifier' === e.type && 'constructor' === e.name) ||
        ('StringLiteral' === e.type && 'constructor' === e.value)
      );
    }
    isNonstaticConstructor(e) {
      return !e.computed && !e.static && this.nameIsConstructor(e.key);
    }
    parseClassBody(e, t) {
      this.classScope.enter();
      const r = { hadConstructor: !1, hadSuperClass: e };
      let s = [];
      const i = this.startNode();
      if (
        ((i.body = []),
        this.expect(5),
        this.withSmartMixTopicForbiddingContext(() => {
          for (; !this.match(8); ) {
            if (this.eat(13)) {
              if (s.length > 0)
                throw this.raise(
                  Errors.DecoratorSemicolon,
                  this.state.lastTokEndLoc
                );
              continue;
            }
            if (this.match(26)) {
              s.push(this.parseDecorator());
              continue;
            }
            const e = this.startNode();
            s.length &&
              ((e.decorators = s),
              this.resetStartLocationFromNode(e, s[0]),
              (s = [])),
              this.parseClassMember(i, e, r),
              'constructor' === e.kind &&
                e.decorators &&
                e.decorators.length > 0 &&
                this.raise(Errors.DecoratorConstructor, e);
          }
        }),
        (this.state.strict = t),
        this.next(),
        s.length)
      )
        throw this.raise(Errors.TrailingDecorator, this.state.startLoc);
      return this.classScope.exit(), this.finishNode(i, 'ClassBody');
    }
    parseClassMemberFromModifier(e, t) {
      const r = this.parseIdentifier(!0);
      if (this.isClassMethod()) {
        const s = t;
        return (
          (s.kind = 'method'),
          (s.computed = !1),
          (s.key = r),
          (s.static = !1),
          this.pushClassMethod(e, s, !1, !1, !1, !1),
          !0
        );
      }
      if (this.isClassProperty()) {
        const s = t;
        return (
          (s.computed = !1),
          (s.key = r),
          (s.static = !1),
          e.body.push(this.parseClassProperty(s)),
          !0
        );
      }
      return this.resetPreviousNodeTrailingComments(r), !1;
    }
    parseClassMember(e, t, r) {
      const s = this.isContextual(106);
      if (s) {
        if (this.parseClassMemberFromModifier(e, t)) return;
        if (this.eat(5)) return void this.parseClassStaticBlock(e, t);
      }
      this.parseClassMemberWithIsStatic(e, t, r, s);
    }
    parseClassMemberWithIsStatic(e, t, r, s) {
      const i = t,
        n = t,
        a = t,
        o = t,
        c = t,
        u = i,
        p = i;
      if (
        ((t.static = s), this.parsePropertyNamePrefixOperator(t), this.eat(55))
      ) {
        u.kind = 'method';
        const t = this.match(138);
        return (
          this.parseClassElementName(u),
          t
            ? void this.pushClassPrivateMethod(e, n, !0, !1)
            : (this.isNonstaticConstructor(i) &&
                this.raise(Errors.ConstructorIsGenerator, i.key),
              void this.pushClassMethod(e, i, !0, !1, !1, !1))
        );
      }
      const l = !this.state.containsEsc && tokenIsIdentifier(this.state.type),
        h = this.parseClassElementName(t),
        d = l ? h.name : null,
        f = this.isPrivateName(h),
        m = this.state.startLoc;
      if ((this.parsePostMemberNameModifiers(p), this.isClassMethod())) {
        if (((u.kind = 'method'), f))
          return void this.pushClassPrivateMethod(e, n, !1, !1);
        const s = this.isNonstaticConstructor(i);
        let a = !1;
        s &&
          ((i.kind = 'constructor'),
          r.hadConstructor &&
            !this.hasPlugin('typescript') &&
            this.raise(Errors.DuplicateConstructor, h),
          s &&
            this.hasPlugin('typescript') &&
            t.override &&
            this.raise(Errors.OverrideOnConstructor, h),
          (r.hadConstructor = !0),
          (a = r.hadSuperClass)),
          this.pushClassMethod(e, i, !1, !1, s, a);
      } else if (this.isClassProperty())
        f ? this.pushClassPrivateProperty(e, o) : this.pushClassProperty(e, a);
      else if ('async' !== d || this.isLineTerminator())
        if (
          ('get' !== d && 'set' !== d) ||
          (this.match(55) && this.isLineTerminator())
        )
          if ('accessor' !== d || this.isLineTerminator())
            this.isLineTerminator()
              ? f
                ? this.pushClassPrivateProperty(e, o)
                : this.pushClassProperty(e, a)
              : this.unexpected();
          else {
            this.expectPlugin('decoratorAutoAccessors'),
              this.resetPreviousNodeTrailingComments(h);
            const t = this.match(138);
            this.parseClassElementName(a),
              this.pushClassAccessorProperty(e, c, t);
          }
        else {
          this.resetPreviousNodeTrailingComments(h), (u.kind = d);
          const t = this.match(138);
          this.parseClassElementName(i),
            t
              ? this.pushClassPrivateMethod(e, n, !1, !1)
              : (this.isNonstaticConstructor(i) &&
                  this.raise(Errors.ConstructorIsAccessor, i.key),
                this.pushClassMethod(e, i, !1, !1, !1, !1)),
            this.checkGetterSetterParams(i);
        }
      else {
        this.resetPreviousNodeTrailingComments(h);
        const t = this.eat(55);
        p.optional && this.unexpected(m), (u.kind = 'method');
        const r = this.match(138);
        this.parseClassElementName(u),
          this.parsePostMemberNameModifiers(p),
          r
            ? this.pushClassPrivateMethod(e, n, t, !0)
            : (this.isNonstaticConstructor(i) &&
                this.raise(Errors.ConstructorIsAsync, i.key),
              this.pushClassMethod(e, i, t, !0, !1, !1));
      }
    }
    parseClassElementName(e) {
      const { type: t, value: r } = this.state;
      if (
        ((132 !== t && 133 !== t) ||
          !e.static ||
          'prototype' !== r ||
          this.raise(Errors.StaticPrototype, this.state.startLoc),
        138 === t)
      ) {
        'constructor' === r &&
          this.raise(Errors.ConstructorClassPrivateField, this.state.startLoc);
        const t = this.parsePrivateName();
        return (e.key = t), t;
      }
      return this.parsePropertyName(e), e.key;
    }
    parseClassStaticBlock(e, t) {
      var r;
      this.scope.enter(208);
      const s = this.state.labels;
      (this.state.labels = []), this.prodParam.enter(0);
      const i = (t.body = []);
      this.parseBlockOrModuleBlockBody(i, void 0, !1, 8),
        this.prodParam.exit(),
        this.scope.exit(),
        (this.state.labels = s),
        e.body.push(this.finishNode(t, 'StaticBlock')),
        null != (r = t.decorators) &&
          r.length &&
          this.raise(Errors.DecoratorStaticBlock, t);
    }
    pushClassProperty(e, t) {
      !t.computed &&
        this.nameIsConstructor(t.key) &&
        this.raise(Errors.ConstructorClassField, t.key),
        e.body.push(this.parseClassProperty(t));
    }
    pushClassPrivateProperty(e, t) {
      const r = this.parseClassPrivateProperty(t);
      e.body.push(r),
        this.classScope.declarePrivateName(
          this.getPrivateNameSV(r.key),
          0,
          r.key.loc.start
        );
    }
    pushClassAccessorProperty(e, t, r) {
      r ||
        t.computed ||
        !this.nameIsConstructor(t.key) ||
        this.raise(Errors.ConstructorClassField, t.key);
      const s = this.parseClassAccessorProperty(t);
      e.body.push(s),
        r &&
          this.classScope.declarePrivateName(
            this.getPrivateNameSV(s.key),
            0,
            s.key.loc.start
          );
    }
    pushClassMethod(e, t, r, s, i, n) {
      e.body.push(this.parseMethod(t, r, s, i, n, 'ClassMethod', !0));
    }
    pushClassPrivateMethod(e, t, r, s) {
      const i = this.parseMethod(t, r, s, !1, !1, 'ClassPrivateMethod', !0);
      e.body.push(i);
      const n =
        'get' === i.kind
          ? i.static
            ? 6
            : 2
          : 'set' === i.kind
          ? i.static
            ? 5
            : 1
          : 0;
      this.declareClassPrivateMethodInScope(i, n);
    }
    declareClassPrivateMethodInScope(e, t) {
      this.classScope.declarePrivateName(
        this.getPrivateNameSV(e.key),
        t,
        e.key.loc.start
      );
    }
    parsePostMemberNameModifiers(e) {}
    parseClassPrivateProperty(e) {
      return (
        this.parseInitializer(e),
        this.semicolon(),
        this.finishNode(e, 'ClassPrivateProperty')
      );
    }
    parseClassProperty(e) {
      return (
        this.parseInitializer(e),
        this.semicolon(),
        this.finishNode(e, 'ClassProperty')
      );
    }
    parseClassAccessorProperty(e) {
      return (
        this.parseInitializer(e),
        this.semicolon(),
        this.finishNode(e, 'ClassAccessorProperty')
      );
    }
    parseInitializer(e) {
      this.scope.enter(80),
        this.expressionScope.enter(newExpressionScope()),
        this.prodParam.enter(0),
        (e.value = this.eat(29) ? this.parseMaybeAssignAllowIn() : null),
        this.expressionScope.exit(),
        this.prodParam.exit(),
        this.scope.exit();
    }
    parseClassId(e, t, r, s = 8331) {
      if (tokenIsIdentifier(this.state.type))
        (e.id = this.parseIdentifier()),
          t && this.declareNameFromIdentifier(e.id, s);
      else {
        if (!r && t)
          throw this.raise(Errors.MissingClassName, this.state.startLoc);
        e.id = null;
      }
    }
    parseClassSuper(e) {
      e.superClass = this.eat(81) ? this.parseExprSubscripts() : null;
    }
    parseExport(e, t) {
      const r = this.parseMaybeImportPhase(e, !0),
        s = this.maybeParseExportDefaultSpecifier(e, r),
        i = !s || this.eat(12),
        n = i && this.eatExportStar(e),
        a = n && this.maybeParseExportNamespaceSpecifier(e),
        o = i && (!a || this.eat(12)),
        c = s || n;
      if (n && !a) {
        if ((s && this.unexpected(), t))
          throw this.raise(Errors.UnsupportedDecoratorExport, e);
        return (
          this.parseExportFrom(e, !0),
          this.finishNode(e, 'ExportAllDeclaration')
        );
      }
      const u = this.maybeParseExportNamedSpecifiers(e);
      let p;
      if (
        (s && i && !n && !u && this.unexpected(null, 5),
        a && o && this.unexpected(null, 98),
        c || u)
      ) {
        if (((p = !1), t))
          throw this.raise(Errors.UnsupportedDecoratorExport, e);
        this.parseExportFrom(e, c);
      } else p = this.maybeParseExportDeclaration(e);
      if (c || u || p) {
        var l;
        const r = e;
        if (
          (this.checkExport(r, !0, !1, !!r.source),
          'ClassDeclaration' ===
            (null == (l = r.declaration) ? void 0 : l.type))
        )
          this.maybeTakeDecorators(t, r.declaration, r);
        else if (t) throw this.raise(Errors.UnsupportedDecoratorExport, e);
        return this.finishNode(r, 'ExportNamedDeclaration');
      }
      if (this.eat(65)) {
        const r = e,
          s = this.parseExportDefaultExpression();
        if (((r.declaration = s), 'ClassDeclaration' === s.type))
          this.maybeTakeDecorators(t, s, r);
        else if (t) throw this.raise(Errors.UnsupportedDecoratorExport, e);
        return (
          this.checkExport(r, !0, !0),
          this.finishNode(r, 'ExportDefaultDeclaration')
        );
      }
      this.unexpected(null, 5);
    }
    eatExportStar(e) {
      return this.eat(55);
    }
    maybeParseExportDefaultSpecifier(e, t) {
      if (t || this.isExportDefaultSpecifier()) {
        this.expectPlugin(
          'exportDefaultFrom',
          null == t ? void 0 : t.loc.start
        );
        const r = t || this.parseIdentifier(!0),
          s = this.startNodeAtNode(r);
        return (
          (s.exported = r),
          (e.specifiers = [this.finishNode(s, 'ExportDefaultSpecifier')]),
          !0
        );
      }
      return !1;
    }
    maybeParseExportNamespaceSpecifier(e) {
      if (this.isContextual(93)) {
        var t;
        null != (t = e).specifiers || (t.specifiers = []);
        const r = this.startNodeAt(this.state.lastTokStartLoc);
        return (
          this.next(),
          (r.exported = this.parseModuleExportName()),
          e.specifiers.push(this.finishNode(r, 'ExportNamespaceSpecifier')),
          !0
        );
      }
      return !1;
    }
    maybeParseExportNamedSpecifiers(e) {
      if (this.match(5)) {
        const t = e;
        t.specifiers || (t.specifiers = []);
        const r = 'type' === t.exportKind;
        return (
          t.specifiers.push(...this.parseExportSpecifiers(r)),
          (t.source = null),
          (t.declaration = null),
          this.hasPlugin('importAssertions') && (t.assertions = []),
          !0
        );
      }
      return !1;
    }
    maybeParseExportDeclaration(e) {
      return (
        !!this.shouldParseExportDeclaration() &&
        ((e.specifiers = []),
        (e.source = null),
        this.hasPlugin('importAssertions') && (e.assertions = []),
        (e.declaration = this.parseExportDeclaration(e)),
        !0)
      );
    }
    isAsyncFunction() {
      if (!this.isContextual(95)) return !1;
      const e = this.nextTokenInLineStart();
      return this.isUnparsedContextual(e, 'function');
    }
    parseExportDefaultExpression() {
      const e = this.startNode();
      if (this.match(68)) return this.next(), this.parseFunction(e, 5);
      if (this.isAsyncFunction())
        return this.next(), this.next(), this.parseFunction(e, 13);
      if (this.match(80)) return this.parseClass(e, !0, !0);
      if (this.match(26))
        return (
          this.hasPlugin('decorators') &&
            !0 ===
              this.getPluginOption('decorators', 'decoratorsBeforeExport') &&
            this.raise(Errors.DecoratorBeforeExport, this.state.startLoc),
          this.parseClass(
            this.maybeTakeDecorators(
              this.parseDecorators(!1),
              this.startNode()
            ),
            !0,
            !0
          )
        );
      if (this.match(75) || this.match(74) || this.isLet())
        throw this.raise(Errors.UnsupportedDefaultExport, this.state.startLoc);
      const t = this.parseMaybeAssignAllowIn();
      return this.semicolon(), t;
    }
    parseExportDeclaration(e) {
      if (this.match(80)) {
        return this.parseClass(this.startNode(), !0, !1);
      }
      return this.parseStatementListItem();
    }
    isExportDefaultSpecifier() {
      const { type: e } = this.state;
      if (tokenIsIdentifier(e)) {
        if ((95 === e && !this.state.containsEsc) || 100 === e) return !1;
        if ((130 === e || 129 === e) && !this.state.containsEsc) {
          const { type: e } = this.lookahead();
          if ((tokenIsIdentifier(e) && 98 !== e) || 5 === e)
            return this.expectOnePlugin(['flow', 'typescript']), !1;
        }
      } else if (!this.match(65)) return !1;
      const t = this.nextTokenStart(),
        r = this.isUnparsedContextual(t, 'from');
      if (
        44 === this.input.charCodeAt(t) ||
        (tokenIsIdentifier(this.state.type) && r)
      )
        return !0;
      if (this.match(65) && r) {
        const e = this.input.charCodeAt(this.nextTokenStartSince(t + 4));
        return 34 === e || 39 === e;
      }
      return !1;
    }
    parseExportFrom(e, t) {
      this.eatContextual(98)
        ? ((e.source = this.parseImportSource()),
          this.checkExport(e),
          this.maybeParseImportAttributes(e),
          this.checkJSONModuleImport(e))
        : t && this.unexpected(),
        this.semicolon();
    }
    shouldParseExportDeclaration() {
      const { type: e } = this.state;
      return 26 === e &&
        (this.expectOnePlugin(['decorators', 'decorators-legacy']),
        this.hasPlugin('decorators'))
        ? (!0 ===
            this.getPluginOption('decorators', 'decoratorsBeforeExport') &&
            this.raise(Errors.DecoratorBeforeExport, this.state.startLoc),
          !0)
        : this.isContextual(107) ||
          (this.isContextual(96) && this.startsAwaitUsing())
        ? (this.raise(Errors.UsingDeclarationExport, this.state.startLoc), !0)
        : 74 === e ||
          75 === e ||
          68 === e ||
          80 === e ||
          this.isLet() ||
          this.isAsyncFunction();
    }
    checkExport(e, t, r, s) {
      var i;
      if (t)
        if (r) {
          if (
            (this.checkDuplicateExports(e, 'default'),
            this.hasPlugin('exportDefaultFrom'))
          ) {
            var n;
            const t = e.declaration;
            'Identifier' !== t.type ||
              'from' !== t.name ||
              t.end - t.start != 4 ||
              (null != (n = t.extra) && n.parenthesized) ||
              this.raise(Errors.ExportDefaultFromAsIdentifier, t);
          }
        } else if (null != (i = e.specifiers) && i.length)
          for (const t of e.specifiers) {
            const { exported: e } = t,
              r = 'Identifier' === e.type ? e.name : e.value;
            if ((this.checkDuplicateExports(t, r), !s && t.local)) {
              const { local: e } = t;
              'Identifier' !== e.type
                ? this.raise(Errors.ExportBindingIsString, t, {
                    localName: e.value,
                    exportName: r
                  })
                : (this.checkReservedWord(e.name, e.loc.start, !0, !1),
                  this.scope.checkLocalExport(e));
            }
          }
        else if (e.declaration) {
          const t = e.declaration;
          if (
            'FunctionDeclaration' === t.type ||
            'ClassDeclaration' === t.type
          ) {
            const { id: r } = t;
            if (!r) throw new Error('Assertion failure');
            this.checkDuplicateExports(e, r.name);
          } else if ('VariableDeclaration' === t.type)
            for (const e of t.declarations) this.checkDeclaration(e.id);
        }
    }
    checkDeclaration(e) {
      if ('Identifier' === e.type) this.checkDuplicateExports(e, e.name);
      else if ('ObjectPattern' === e.type)
        for (const t of e.properties) this.checkDeclaration(t);
      else if ('ArrayPattern' === e.type)
        for (const t of e.elements) t && this.checkDeclaration(t);
      else
        'ObjectProperty' === e.type
          ? this.checkDeclaration(e.value)
          : 'RestElement' === e.type
          ? this.checkDeclaration(e.argument)
          : 'AssignmentPattern' === e.type && this.checkDeclaration(e.left);
    }
    checkDuplicateExports(e, t) {
      this.exportedIdentifiers.has(t) &&
        ('default' === t
          ? this.raise(Errors.DuplicateDefaultExport, e)
          : this.raise(Errors.DuplicateExport, e, { exportName: t })),
        this.exportedIdentifiers.add(t);
    }
    parseExportSpecifiers(e) {
      const t = [];
      let r = !0;
      for (this.expect(5); !this.eat(8); ) {
        if (r) r = !1;
        else if ((this.expect(12), this.eat(8))) break;
        const s = this.isContextual(130),
          i = this.match(133),
          n = this.startNode();
        (n.local = this.parseModuleExportName()),
          t.push(this.parseExportSpecifier(n, i, e, s));
      }
      return t;
    }
    parseExportSpecifier(e, t, r, s) {
      return (
        this.eatContextual(93)
          ? (e.exported = this.parseModuleExportName())
          : t
          ? (e.exported = cloneStringLiteral(e.local))
          : e.exported || (e.exported = cloneIdentifier(e.local)),
        this.finishNode(e, 'ExportSpecifier')
      );
    }
    parseModuleExportName() {
      if (this.match(133)) {
        const e = this.parseStringLiteral(this.state.value),
          t = loneSurrogate.exec(e.value);
        return (
          t &&
            this.raise(Errors.ModuleExportNameHasLoneSurrogate, e, {
              surrogateCharCode: t[0].charCodeAt(0)
            }),
          e
        );
      }
      return this.parseIdentifier(!0);
    }
    isJSONModuleImport(e) {
      return (
        null != e.assertions &&
        e.assertions.some(
          ({ key: e, value: t }) =>
            'json' === t.value &&
            ('Identifier' === e.type ? 'type' === e.name : 'type' === e.value)
        )
      );
    }
    checkImportReflection(e) {
      const { specifiers: t } = e,
        r = 1 === t.length ? t[0].type : null;
      if ('source' === e.phase)
        'ImportDefaultSpecifier' !== r &&
          this.raise(Errors.SourcePhaseImportRequiresDefault, t[0].loc.start);
      else if ('defer' === e.phase)
        'ImportNamespaceSpecifier' !== r &&
          this.raise(Errors.DeferImportRequiresNamespace, t[0].loc.start);
      else if (e.module) {
        var s;
        'ImportDefaultSpecifier' !== r &&
          this.raise(Errors.ImportReflectionNotBinding, t[0].loc.start),
          (null == (s = e.assertions) ? void 0 : s.length) > 0 &&
            this.raise(Errors.ImportReflectionHasAssertion, t[0].loc.start);
      }
    }
    checkJSONModuleImport(e) {
      if (this.isJSONModuleImport(e) && 'ExportAllDeclaration' !== e.type) {
        const { specifiers: t } = e;
        if (null != t) {
          const e = t.find(e => {
            let t;
            if (
              ('ExportSpecifier' === e.type
                ? (t = e.local)
                : 'ImportSpecifier' === e.type && (t = e.imported),
              void 0 !== t)
            )
              return 'Identifier' === t.type
                ? 'default' !== t.name
                : 'default' !== t.value;
          });
          void 0 !== e &&
            this.raise(Errors.ImportJSONBindingNotDefault, e.loc.start);
        }
      }
    }
    isPotentialImportPhase(e) {
      return (
        !e &&
        (this.isContextual(105) ||
          this.isContextual(97) ||
          this.isContextual(127))
      );
    }
    applyImportPhase(e, t, r, s) {
      t ||
        ('module' === r
          ? (this.expectPlugin('importReflection', s), (e.module = !0))
          : this.hasPlugin('importReflection') && (e.module = !1),
        'source' === r
          ? (this.expectPlugin('sourcePhaseImports', s), (e.phase = 'source'))
          : 'defer' === r
          ? (this.expectPlugin('deferredImportEvaluation', s),
            (e.phase = 'defer'))
          : this.hasPlugin('sourcePhaseImports') && (e.phase = null));
    }
    parseMaybeImportPhase(e, t) {
      if (!this.isPotentialImportPhase(t))
        return this.applyImportPhase(e, t, null), null;
      const r = this.parseIdentifier(!0),
        { type: s } = this.state;
      return (
        tokenIsKeywordOrIdentifier(s)
          ? 98 !== s || 102 === this.lookaheadCharCode()
          : 12 !== s
      )
        ? (this.resetPreviousIdentifierLeadingComments(r),
          this.applyImportPhase(e, t, r.name, r.loc.start),
          null)
        : (this.applyImportPhase(e, t, null), r);
    }
    isPrecedingIdImportPhase(e) {
      const { type: t } = this.state;
      return tokenIsIdentifier(t)
        ? 98 !== t || 102 === this.lookaheadCharCode()
        : 12 !== t;
    }
    parseImport(e) {
      return this.match(133)
        ? this.parseImportSourceAndAttributes(e)
        : this.parseImportSpecifiersAndAfter(
            e,
            this.parseMaybeImportPhase(e, !1)
          );
    }
    parseImportSpecifiersAndAfter(e, t) {
      e.specifiers = [];
      const r = !this.maybeParseDefaultImportSpecifier(e, t) || this.eat(12),
        s = r && this.maybeParseStarImportSpecifier(e);
      return (
        r && !s && this.parseNamedImportSpecifiers(e),
        this.expectContextual(98),
        this.parseImportSourceAndAttributes(e)
      );
    }
    parseImportSourceAndAttributes(e) {
      return (
        null != e.specifiers || (e.specifiers = []),
        (e.source = this.parseImportSource()),
        this.maybeParseImportAttributes(e),
        this.checkImportReflection(e),
        this.checkJSONModuleImport(e),
        this.semicolon(),
        this.finishNode(e, 'ImportDeclaration')
      );
    }
    parseImportSource() {
      return this.match(133) || this.unexpected(), this.parseExprAtom();
    }
    parseImportSpecifierLocal(e, t, r) {
      (t.local = this.parseIdentifier()),
        e.specifiers.push(this.finishImportSpecifier(t, r));
    }
    finishImportSpecifier(e, t, r = 8201) {
      return this.checkLVal(e.local, { type: t }, r), this.finishNode(e, t);
    }
    parseImportAttributes() {
      this.expect(5);
      const e = [],
        t = new Set();
      do {
        if (this.match(8)) break;
        const r = this.startNode(),
          s = this.state.value;
        if (
          (t.has(s) &&
            this.raise(
              Errors.ModuleAttributesWithDuplicateKeys,
              this.state.startLoc,
              { key: s }
            ),
          t.add(s),
          this.match(133)
            ? (r.key = this.parseStringLiteral(s))
            : (r.key = this.parseIdentifier(!0)),
          this.expect(14),
          !this.match(133))
        )
          throw this.raise(
            Errors.ModuleAttributeInvalidValue,
            this.state.startLoc
          );
        (r.value = this.parseStringLiteral(this.state.value)),
          e.push(this.finishNode(r, 'ImportAttribute'));
      } while (this.eat(12));
      return this.expect(8), e;
    }
    parseModuleAttributes() {
      const e = [],
        t = new Set();
      do {
        const r = this.startNode();
        if (
          ((r.key = this.parseIdentifier(!0)),
          'type' !== r.key.name &&
            this.raise(Errors.ModuleAttributeDifferentFromType, r.key),
          t.has(r.key.name) &&
            this.raise(Errors.ModuleAttributesWithDuplicateKeys, r.key, {
              key: r.key.name
            }),
          t.add(r.key.name),
          this.expect(14),
          !this.match(133))
        )
          throw this.raise(
            Errors.ModuleAttributeInvalidValue,
            this.state.startLoc
          );
        (r.value = this.parseStringLiteral(this.state.value)),
          e.push(this.finishNode(r, 'ImportAttribute'));
      } while (this.eat(12));
      return e;
    }
    maybeParseImportAttributes(e) {
      let t,
        r = !1;
      if (this.match(76)) {
        if (this.hasPrecedingLineBreak() && 40 === this.lookaheadCharCode())
          return;
        this.next(),
          this.hasPlugin('moduleAttributes')
            ? (t = this.parseModuleAttributes())
            : (this.expectImportAttributesPlugin(),
              (t = this.parseImportAttributes())),
          (r = !0);
      } else if (this.isContextual(94) && !this.hasPrecedingLineBreak())
        this.hasPlugin('importAttributes')
          ? (!0 !==
              this.getPluginOption(
                'importAttributes',
                'deprecatedAssertSyntax'
              ) &&
              this.raise(Errors.ImportAttributesUseAssert, this.state.startLoc),
            this.addExtra(e, 'deprecatedAssertSyntax', !0))
          : this.expectOnePlugin(['importAttributes', 'importAssertions']),
          this.next(),
          (t = this.parseImportAttributes());
      else if (
        this.hasPlugin('importAttributes') ||
        this.hasPlugin('importAssertions')
      )
        t = [];
      else {
        if (!this.hasPlugin('moduleAttributes')) return;
        t = [];
      }
      !r && this.hasPlugin('importAssertions')
        ? (e.assertions = t)
        : (e.attributes = t);
    }
    maybeParseDefaultImportSpecifier(e, t) {
      if (t) {
        const r = this.startNodeAtNode(t);
        return (
          (r.local = t),
          e.specifiers.push(
            this.finishImportSpecifier(r, 'ImportDefaultSpecifier')
          ),
          !0
        );
      }
      return (
        !!tokenIsKeywordOrIdentifier(this.state.type) &&
        (this.parseImportSpecifierLocal(
          e,
          this.startNode(),
          'ImportDefaultSpecifier'
        ),
        !0)
      );
    }
    maybeParseStarImportSpecifier(e) {
      if (this.match(55)) {
        const t = this.startNode();
        return (
          this.next(),
          this.expectContextual(93),
          this.parseImportSpecifierLocal(e, t, 'ImportNamespaceSpecifier'),
          !0
        );
      }
      return !1;
    }
    parseNamedImportSpecifiers(e) {
      let t = !0;
      for (this.expect(5); !this.eat(8); ) {
        if (t) t = !1;
        else {
          if (this.eat(14))
            throw this.raise(
              Errors.DestructureNamedImport,
              this.state.startLoc
            );
          if ((this.expect(12), this.eat(8))) break;
        }
        const r = this.startNode(),
          s = this.match(133),
          i = this.isContextual(130);
        r.imported = this.parseModuleExportName();
        const n = this.parseImportSpecifier(
          r,
          s,
          'type' === e.importKind || 'typeof' === e.importKind,
          i,
          void 0
        );
        e.specifiers.push(n);
      }
    }
    parseImportSpecifier(e, t, r, s, i) {
      if (this.eatContextual(93)) e.local = this.parseIdentifier();
      else {
        const { imported: r } = e;
        if (t)
          throw this.raise(Errors.ImportBindingIsString, e, {
            importName: r.value
          });
        this.checkReservedWord(r.name, e.loc.start, !0, !0),
          e.local || (e.local = cloneIdentifier(r));
      }
      return this.finishImportSpecifier(e, 'ImportSpecifier', i);
    }
    isThisParam(e) {
      return 'Identifier' === e.type && 'this' === e.name;
    }
  }
  class Parser extends StatementParser {
    constructor(e, t, r) {
      super((e = getOptions(e)), t),
        (this.options = e),
        this.initializeScopes(),
        (this.plugins = r),
        (this.filename = e.sourceFilename);
    }
    getScopeHandler() {
      return ScopeHandler;
    }
    parse() {
      this.enterInitialScopes();
      const e = this.startNode(),
        t = this.startNode();
      return (
        this.nextToken(),
        (e.errors = null),
        this.parseTopLevel(e, t),
        (e.errors = this.state.errors),
        (e.comments.length = this.state.commentsLen),
        e
      );
    }
  }
  function parse$3(e, t) {
    var r;
    if ('unambiguous' !== (null == (r = t) ? void 0 : r.sourceType))
      return getParser(t, e).parse();
    t = Object.assign({}, t);
    try {
      t.sourceType = 'module';
      const r = getParser(t, e),
        s = r.parse();
      if (r.sawUnambiguousESM) return s;
      if (r.ambiguousScriptDifferentAst)
        try {
          return (t.sourceType = 'script'), getParser(t, e).parse();
        } catch (e) {}
      else s.program.sourceType = 'script';
      return s;
    } catch (r) {
      try {
        return (t.sourceType = 'script'), getParser(t, e).parse();
      } catch (e) {}
      throw r;
    }
  }
  function parseExpression(e, t) {
    const r = getParser(t, e);
    return r.options.strictMode && (r.state.strict = !0), r.getExpression();
  }
  function generateExportedTokenTypes(e) {
    const t = {};
    for (const r of Object.keys(e)) t[r] = getExportedToken(e[r]);
    return t;
  }
  const tokTypes = generateExportedTokenTypes(tt);
  function getParser(e, t) {
    let r = Parser;
    const s = new Map();
    if (null != e && e.plugins) {
      for (const t of e.plugins) {
        let e, r;
        'string' == typeof t ? (e = t) : ([e, r] = t),
          s.has(e) || s.set(e, r || {});
      }
      validatePlugins(s), (r = getParserClass(s));
    }
    return new r(e, t, s);
  }
  const parserClassCache = new Map();
  function getParserClass(e) {
    const t = [];
    for (const r of mixinPluginNames) e.has(r) && t.push(r);
    const r = t.join('|');
    let s = parserClassCache.get(r);
    if (!s) {
      s = Parser;
      for (const e of t) s = mixinPlugins[e](s);
      parserClassCache.set(r, s);
    }
    return s;
  }
  (lib.parse = parse$3),
    (lib.parseExpression = parseExpression),
    (lib.tokTypes = tokTypes);
  var picomatch$1 = { exports: {} },
    utils$4 = {};
  const path$1 = path__default.default,
    WIN_SLASH = '\\\\/',
    WIN_NO_SLASH = `[^${WIN_SLASH}]`,
    DOT_LITERAL = '\\.',
    PLUS_LITERAL = '\\+',
    QMARK_LITERAL = '\\?',
    SLASH_LITERAL = '\\/',
    ONE_CHAR = '(?=.)',
    QMARK = '[^/]',
    END_ANCHOR = `(?:${SLASH_LITERAL}|$)`,
    START_ANCHOR = `(?:^|${SLASH_LITERAL})`,
    DOTS_SLASH = `${DOT_LITERAL}{1,2}${END_ANCHOR}`,
    NO_DOT = `(?!${DOT_LITERAL})`,
    NO_DOTS = `(?!${START_ANCHOR}${DOTS_SLASH})`,
    NO_DOT_SLASH = `(?!${DOT_LITERAL}{0,1}${END_ANCHOR})`,
    NO_DOTS_SLASH = `(?!${DOTS_SLASH})`,
    QMARK_NO_DOT = `[^.${SLASH_LITERAL}]`,
    STAR = `${QMARK}*?`,
    POSIX_CHARS = {
      DOT_LITERAL: DOT_LITERAL,
      PLUS_LITERAL: PLUS_LITERAL,
      QMARK_LITERAL: QMARK_LITERAL,
      SLASH_LITERAL: SLASH_LITERAL,
      ONE_CHAR: ONE_CHAR,
      QMARK: QMARK,
      END_ANCHOR: END_ANCHOR,
      DOTS_SLASH: DOTS_SLASH,
      NO_DOT: NO_DOT,
      NO_DOTS: NO_DOTS,
      NO_DOT_SLASH: NO_DOT_SLASH,
      NO_DOTS_SLASH: NO_DOTS_SLASH,
      QMARK_NO_DOT: QMARK_NO_DOT,
      STAR: STAR,
      START_ANCHOR: START_ANCHOR
    },
    WINDOWS_CHARS = {
      ...POSIX_CHARS,
      SLASH_LITERAL: `[${WIN_SLASH}]`,
      QMARK: WIN_NO_SLASH,
      STAR: `${WIN_NO_SLASH}*?`,
      DOTS_SLASH: `${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$)`,
      NO_DOT: `(?!${DOT_LITERAL})`,
      NO_DOTS: `(?!(?:^|[${WIN_SLASH}])${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$))`,
      NO_DOT_SLASH: `(?!${DOT_LITERAL}{0,1}(?:[${WIN_SLASH}]|$))`,
      NO_DOTS_SLASH: `(?!${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$))`,
      QMARK_NO_DOT: `[^.${WIN_SLASH}]`,
      START_ANCHOR: `(?:^|[${WIN_SLASH}])`,
      END_ANCHOR: `(?:[${WIN_SLASH}]|$)`
    },
    POSIX_REGEX_SOURCE$1 = {
      alnum: 'a-zA-Z0-9',
      alpha: 'a-zA-Z',
      ascii: '\\x00-\\x7F',
      blank: ' \\t',
      cntrl: '\\x00-\\x1F\\x7F',
      digit: '0-9',
      graph: '\\x21-\\x7E',
      lower: 'a-z',
      print: '\\x20-\\x7E ',
      punct: '\\-!"#$%&\'()\\*+,./:;<=>?@[\\]^_`{|}~',
      space: ' \\t\\r\\n\\v\\f',
      upper: 'A-Z',
      word: 'A-Za-z0-9_',
      xdigit: 'A-Fa-f0-9'
    };
  var constants$2 = {
    MAX_LENGTH: 65536,
    POSIX_REGEX_SOURCE: POSIX_REGEX_SOURCE$1,
    REGEX_BACKSLASH: /\\(?![*+?^${}(|)[\]])/g,
    REGEX_NON_SPECIAL_CHARS: /^[^@![\].,$*+?^{}()|\\/]+/,
    REGEX_SPECIAL_CHARS: /[-*+?.^${}(|)[\]]/,
    REGEX_SPECIAL_CHARS_BACKREF: /(\\?)((\W)(\3*))/g,
    REGEX_SPECIAL_CHARS_GLOBAL: /([-*+?.^${}(|)[\]])/g,
    REGEX_REMOVE_BACKSLASH: /(?:\[.*?[^\\]\]|\\(?=.))/g,
    REPLACEMENTS: { '***': '*', '**/**': '**', '**/**/**': '**' },
    CHAR_0: 48,
    CHAR_9: 57,
    CHAR_UPPERCASE_A: 65,
    CHAR_LOWERCASE_A: 97,
    CHAR_UPPERCASE_Z: 90,
    CHAR_LOWERCASE_Z: 122,
    CHAR_LEFT_PARENTHESES: 40,
    CHAR_RIGHT_PARENTHESES: 41,
    CHAR_ASTERISK: 42,
    CHAR_AMPERSAND: 38,
    CHAR_AT: 64,
    CHAR_BACKWARD_SLASH: 92,
    CHAR_CARRIAGE_RETURN: 13,
    CHAR_CIRCUMFLEX_ACCENT: 94,
    CHAR_COLON: 58,
    CHAR_COMMA: 44,
    CHAR_DOT: 46,
    CHAR_DOUBLE_QUOTE: 34,
    CHAR_EQUAL: 61,
    CHAR_EXCLAMATION_MARK: 33,
    CHAR_FORM_FEED: 12,
    CHAR_FORWARD_SLASH: 47,
    CHAR_GRAVE_ACCENT: 96,
    CHAR_HASH: 35,
    CHAR_HYPHEN_MINUS: 45,
    CHAR_LEFT_ANGLE_BRACKET: 60,
    CHAR_LEFT_CURLY_BRACE: 123,
    CHAR_LEFT_SQUARE_BRACKET: 91,
    CHAR_LINE_FEED: 10,
    CHAR_NO_BREAK_SPACE: 160,
    CHAR_PERCENT: 37,
    CHAR_PLUS: 43,
    CHAR_QUESTION_MARK: 63,
    CHAR_RIGHT_ANGLE_BRACKET: 62,
    CHAR_RIGHT_CURLY_BRACE: 125,
    CHAR_RIGHT_SQUARE_BRACKET: 93,
    CHAR_SEMICOLON: 59,
    CHAR_SINGLE_QUOTE: 39,
    CHAR_SPACE: 32,
    CHAR_TAB: 9,
    CHAR_UNDERSCORE: 95,
    CHAR_VERTICAL_LINE: 124,
    CHAR_ZERO_WIDTH_NOBREAK_SPACE: 65279,
    SEP: path$1.sep,
    extglobChars: e => ({
      '!': { type: 'negate', open: '(?:(?!(?:', close: `))${e.STAR})` },
      '?': { type: 'qmark', open: '(?:', close: ')?' },
      '+': { type: 'plus', open: '(?:', close: ')+' },
      '*': { type: 'star', open: '(?:', close: ')*' },
      '@': { type: 'at', open: '(?:', close: ')' }
    }),
    globChars: e => (!0 === e ? WINDOWS_CHARS : POSIX_CHARS)
  };
  !(function (e) {
    const t = path__default.default,
      r = 'win32' === process.platform,
      {
        REGEX_BACKSLASH: s,
        REGEX_REMOVE_BACKSLASH: i,
        REGEX_SPECIAL_CHARS: n,
        REGEX_SPECIAL_CHARS_GLOBAL: a
      } = constants$2;
    (e.isObject = e => null !== e && 'object' == typeof e && !Array.isArray(e)),
      (e.hasRegexChars = e => n.test(e)),
      (e.isRegexChar = t => 1 === t.length && e.hasRegexChars(t)),
      (e.escapeRegex = e => e.replace(a, '\\$1')),
      (e.toPosixSlashes = e => e.replace(s, '/')),
      (e.removeBackslashes = e => e.replace(i, e => ('\\' === e ? '' : e))),
      (e.supportsLookbehinds = () => {
        const e = process.version.slice(1).split('.').map(Number);
        return (3 === e.length && e[0] >= 9) || (8 === e[0] && e[1] >= 10);
      }),
      (e.isWindows = e =>
        e && 'boolean' == typeof e.windows
          ? e.windows
          : !0 === r || '\\' === t.sep),
      (e.escapeLast = (t, r, s) => {
        const i = t.lastIndexOf(r, s);
        return -1 === i
          ? t
          : '\\' === t[i - 1]
          ? e.escapeLast(t, r, i - 1)
          : `${t.slice(0, i)}\\${t.slice(i)}`;
      }),
      (e.removePrefix = (e, t = {}) => {
        let r = e;
        return r.startsWith('./') && ((r = r.slice(2)), (t.prefix = './')), r;
      }),
      (e.wrapOutput = (e, t = {}, r = {}) => {
        let s = `${r.contains ? '' : '^'}(?:${e})${r.contains ? '' : '$'}`;
        return !0 === t.negated && (s = `(?:^(?!${s}).*$)`), s;
      });
  })(utils$4);
  const utils$3 = utils$4,
    {
      CHAR_ASTERISK: CHAR_ASTERISK,
      CHAR_AT: CHAR_AT,
      CHAR_BACKWARD_SLASH: CHAR_BACKWARD_SLASH,
      CHAR_COMMA: CHAR_COMMA,
      CHAR_DOT: CHAR_DOT,
      CHAR_EXCLAMATION_MARK: CHAR_EXCLAMATION_MARK,
      CHAR_FORWARD_SLASH: CHAR_FORWARD_SLASH,
      CHAR_LEFT_CURLY_BRACE: CHAR_LEFT_CURLY_BRACE,
      CHAR_LEFT_PARENTHESES: CHAR_LEFT_PARENTHESES,
      CHAR_LEFT_SQUARE_BRACKET: CHAR_LEFT_SQUARE_BRACKET,
      CHAR_PLUS: CHAR_PLUS,
      CHAR_QUESTION_MARK: CHAR_QUESTION_MARK,
      CHAR_RIGHT_CURLY_BRACE: CHAR_RIGHT_CURLY_BRACE,
      CHAR_RIGHT_PARENTHESES: CHAR_RIGHT_PARENTHESES,
      CHAR_RIGHT_SQUARE_BRACKET: CHAR_RIGHT_SQUARE_BRACKET
    } = constants$2,
    isPathSeparator = e =>
      e === CHAR_FORWARD_SLASH || e === CHAR_BACKWARD_SLASH,
    depth = e => {
      !0 !== e.isPrefix && (e.depth = e.isGlobstar ? 1 / 0 : 1);
    },
    scan$1 = (e, t) => {
      const r = t || {},
        s = e.length - 1,
        i = !0 === r.parts || !0 === r.scanToEnd,
        n = [],
        a = [],
        o = [];
      let c,
        u,
        p = e,
        l = -1,
        h = 0,
        d = 0,
        f = !1,
        m = !1,
        y = !1,
        g = !1,
        x = !1,
        A = !1,
        E = !1,
        P = !1,
        b = !1,
        v = !1,
        S = 0,
        T = { value: '', depth: 0, isGlob: !1 };
      const C = () => l >= s,
        w = () => ((c = u), p.charCodeAt(++l));
      for (; l < s; ) {
        let e;
        if (((u = w()), u !== CHAR_BACKWARD_SLASH)) {
          if (!0 === A || u === CHAR_LEFT_CURLY_BRACE) {
            for (S++; !0 !== C() && (u = w()); )
              if (u !== CHAR_BACKWARD_SLASH)
                if (u !== CHAR_LEFT_CURLY_BRACE) {
                  if (!0 !== A && u === CHAR_DOT && (u = w()) === CHAR_DOT) {
                    if (
                      ((f = T.isBrace = !0),
                      (y = T.isGlob = !0),
                      (v = !0),
                      !0 === i)
                    )
                      continue;
                    break;
                  }
                  if (!0 !== A && u === CHAR_COMMA) {
                    if (
                      ((f = T.isBrace = !0),
                      (y = T.isGlob = !0),
                      (v = !0),
                      !0 === i)
                    )
                      continue;
                    break;
                  }
                  if (u === CHAR_RIGHT_CURLY_BRACE && (S--, 0 === S)) {
                    (A = !1), (f = T.isBrace = !0), (v = !0);
                    break;
                  }
                } else S++;
              else (E = T.backslashes = !0), w();
            if (!0 === i) continue;
            break;
          }
          if (u !== CHAR_FORWARD_SLASH) {
            if (!0 !== r.noext) {
              if (
                !0 ===
                  (u === CHAR_PLUS ||
                    u === CHAR_AT ||
                    u === CHAR_ASTERISK ||
                    u === CHAR_QUESTION_MARK ||
                    u === CHAR_EXCLAMATION_MARK) &&
                p.charCodeAt(l + 1) === CHAR_LEFT_PARENTHESES
              ) {
                if (
                  ((y = T.isGlob = !0),
                  (g = T.isExtglob = !0),
                  (v = !0),
                  u === CHAR_EXCLAMATION_MARK && l === h && (b = !0),
                  !0 === i)
                ) {
                  for (; !0 !== C() && (u = w()); )
                    if (u !== CHAR_BACKWARD_SLASH) {
                      if (u === CHAR_RIGHT_PARENTHESES) {
                        (y = T.isGlob = !0), (v = !0);
                        break;
                      }
                    } else (E = T.backslashes = !0), (u = w());
                  continue;
                }
                break;
              }
            }
            if (u === CHAR_ASTERISK) {
              if (
                (c === CHAR_ASTERISK && (x = T.isGlobstar = !0),
                (y = T.isGlob = !0),
                (v = !0),
                !0 === i)
              )
                continue;
              break;
            }
            if (u === CHAR_QUESTION_MARK) {
              if (((y = T.isGlob = !0), (v = !0), !0 === i)) continue;
              break;
            }
            if (u === CHAR_LEFT_SQUARE_BRACKET) {
              for (; !0 !== C() && (e = w()); )
                if (e !== CHAR_BACKWARD_SLASH) {
                  if (e === CHAR_RIGHT_SQUARE_BRACKET) {
                    (m = T.isBracket = !0), (y = T.isGlob = !0), (v = !0);
                    break;
                  }
                } else (E = T.backslashes = !0), w();
              if (!0 === i) continue;
              break;
            }
            if (!0 === r.nonegate || u !== CHAR_EXCLAMATION_MARK || l !== h) {
              if (!0 !== r.noparen && u === CHAR_LEFT_PARENTHESES) {
                if (((y = T.isGlob = !0), !0 === i)) {
                  for (; !0 !== C() && (u = w()); )
                    if (u !== CHAR_LEFT_PARENTHESES) {
                      if (u === CHAR_RIGHT_PARENTHESES) {
                        v = !0;
                        break;
                      }
                    } else (E = T.backslashes = !0), (u = w());
                  continue;
                }
                break;
              }
              if (!0 === y) {
                if (((v = !0), !0 === i)) continue;
                break;
              }
            } else (P = T.negated = !0), h++;
          } else {
            if (
              (n.push(l),
              a.push(T),
              (T = { value: '', depth: 0, isGlob: !1 }),
              !0 === v)
            )
              continue;
            if (c === CHAR_DOT && l === h + 1) {
              h += 2;
              continue;
            }
            d = l + 1;
          }
        } else
          (E = T.backslashes = !0),
            (u = w()),
            u === CHAR_LEFT_CURLY_BRACE && (A = !0);
      }
      !0 === r.noext && ((g = !1), (y = !1));
      let _ = p,
        I = '',
        k = '';
      h > 0 && ((I = p.slice(0, h)), (p = p.slice(h)), (d -= h)),
        _ && !0 === y && d > 0
          ? ((_ = p.slice(0, d)), (k = p.slice(d)))
          : !0 === y
          ? ((_ = ''), (k = p))
          : (_ = p),
        _ &&
          '' !== _ &&
          '/' !== _ &&
          _ !== p &&
          isPathSeparator(_.charCodeAt(_.length - 1)) &&
          (_ = _.slice(0, -1)),
        !0 === r.unescape &&
          (k && (k = utils$3.removeBackslashes(k)),
          _ && !0 === E && (_ = utils$3.removeBackslashes(_)));
      const N = {
        prefix: I,
        input: e,
        start: h,
        base: _,
        glob: k,
        isBrace: f,
        isBracket: m,
        isGlob: y,
        isExtglob: g,
        isGlobstar: x,
        negated: P,
        negatedExtglob: b
      };
      if (
        (!0 === r.tokens &&
          ((N.maxDepth = 0), isPathSeparator(u) || a.push(T), (N.tokens = a)),
        !0 === r.parts || !0 === r.tokens)
      ) {
        let t;
        for (let s = 0; s < n.length; s++) {
          const i = t ? t + 1 : h,
            c = n[s],
            u = e.slice(i, c);
          r.tokens &&
            (0 === s && 0 !== h
              ? ((a[s].isPrefix = !0), (a[s].value = I))
              : (a[s].value = u),
            depth(a[s]),
            (N.maxDepth += a[s].depth)),
            (0 === s && '' === u) || o.push(u),
            (t = c);
        }
        if (t && t + 1 < e.length) {
          const s = e.slice(t + 1);
          o.push(s),
            r.tokens &&
              ((a[a.length - 1].value = s),
              depth(a[a.length - 1]),
              (N.maxDepth += a[a.length - 1].depth));
        }
        (N.slashes = n), (N.parts = o);
      }
      return N;
    };
  var scan_1 = scan$1;
  const constants$1 = constants$2,
    utils$2 = utils$4,
    {
      MAX_LENGTH: MAX_LENGTH,
      POSIX_REGEX_SOURCE: POSIX_REGEX_SOURCE,
      REGEX_NON_SPECIAL_CHARS: REGEX_NON_SPECIAL_CHARS,
      REGEX_SPECIAL_CHARS_BACKREF: REGEX_SPECIAL_CHARS_BACKREF,
      REPLACEMENTS: REPLACEMENTS
    } = constants$1,
    expandRange = (e, t) => {
      if ('function' == typeof t.expandRange) return t.expandRange(...e, t);
      e.sort();
      const r = `[${e.join('-')}]`;
      try {
        new RegExp(r);
      } catch (t) {
        return e.map(e => utils$2.escapeRegex(e)).join('..');
      }
      return r;
    },
    syntaxError = (e, t) =>
      `Missing ${e}: "${t}" - use "\\\\${t}" to match literal characters`,
    parse$2 = (e, t) => {
      if ('string' != typeof e) throw new TypeError('Expected a string');
      e = REPLACEMENTS[e] || e;
      const r = { ...t },
        s =
          'number' == typeof r.maxLength
            ? Math.min(MAX_LENGTH, r.maxLength)
            : MAX_LENGTH;
      let i = e.length;
      if (i > s)
        throw new SyntaxError(
          `Input length: ${i}, exceeds maximum allowed length: ${s}`
        );
      const n = { type: 'bos', value: '', output: r.prepend || '' },
        a = [n],
        o = r.capture ? '' : '?:',
        c = utils$2.isWindows(t),
        u = constants$1.globChars(c),
        p = constants$1.extglobChars(u),
        {
          DOT_LITERAL: l,
          PLUS_LITERAL: h,
          SLASH_LITERAL: d,
          ONE_CHAR: f,
          DOTS_SLASH: m,
          NO_DOT: y,
          NO_DOT_SLASH: g,
          NO_DOTS_SLASH: x,
          QMARK: A,
          QMARK_NO_DOT: E,
          STAR: P,
          START_ANCHOR: b
        } = u,
        v = e => `(${o}(?:(?!${b}${e.dot ? m : l}).)*?)`,
        S = r.dot ? '' : y,
        T = r.dot ? A : E;
      let C = !0 === r.bash ? v(r) : P;
      r.capture && (C = `(${C})`),
        'boolean' == typeof r.noext && (r.noextglob = r.noext);
      const w = {
        input: e,
        index: -1,
        start: 0,
        dot: !0 === r.dot,
        consumed: '',
        output: '',
        prefix: '',
        backtrack: !1,
        negated: !1,
        brackets: 0,
        braces: 0,
        parens: 0,
        quotes: 0,
        globstar: !1,
        tokens: a
      };
      (e = utils$2.removePrefix(e, w)), (i = e.length);
      const _ = [],
        I = [],
        k = [];
      let N,
        L = n;
      const O = () => w.index === i - 1,
        R = (w.peek = (t = 1) => e[w.index + t]),
        D = (w.advance = () => e[++w.index] || ''),
        F = () => e.slice(w.index + 1),
        M = (e = '', t = 0) => {
          (w.consumed += e), (w.index += t);
        },
        $ = e => {
          (w.output += null != e.output ? e.output : e.value), M(e.value);
        },
        B = () => {
          let e = 1;
          for (; '!' === R() && ('(' !== R(2) || '?' === R(3)); )
            D(), w.start++, e++;
          return e % 2 != 0 && ((w.negated = !0), w.start++, !0);
        },
        H = e => {
          w[e]++, k.push(e);
        },
        U = e => {
          w[e]--, k.pop();
        },
        j = e => {
          if ('globstar' === L.type) {
            const t =
                w.braces > 0 && ('comma' === e.type || 'brace' === e.type),
              r =
                !0 === e.extglob ||
                (_.length && ('pipe' === e.type || 'paren' === e.type));
            'slash' === e.type ||
              'paren' === e.type ||
              t ||
              r ||
              ((w.output = w.output.slice(0, -L.output.length)),
              (L.type = 'star'),
              (L.value = '*'),
              (L.output = C),
              (w.output += L.output));
          }
          if (
            (_.length &&
              'paren' !== e.type &&
              (_[_.length - 1].inner += e.value),
            (e.value || e.output) && $(e),
            L && 'text' === L.type && 'text' === e.type)
          )
            return (
              (L.value += e.value), void (L.output = (L.output || '') + e.value)
            );
          (e.prev = L), a.push(e), (L = e);
        },
        K = (e, t) => {
          const s = { ...p[t], conditions: 1, inner: '' };
          (s.prev = L), (s.parens = w.parens), (s.output = w.output);
          const i = (r.capture ? '(' : '') + s.open;
          H('parens'),
            j({ type: e, value: t, output: w.output ? '' : f }),
            j({ type: 'paren', extglob: !0, value: D(), output: i }),
            _.push(s);
        },
        W = e => {
          let s,
            i = e.close + (r.capture ? ')' : '');
          if ('negate' === e.type) {
            let n = C;
            if (
              (e.inner &&
                e.inner.length > 1 &&
                e.inner.includes('/') &&
                (n = v(r)),
              (n !== C || O() || /^\)+$/.test(F())) &&
                (i = e.close = `)$))${n}`),
              e.inner.includes('*') && (s = F()) && /^\.[^\\/.]+$/.test(s))
            ) {
              const r = parse$2(s, { ...t, fastpaths: !1 }).output;
              i = e.close = `)${r})${n})`;
            }
            'bos' === e.prev.type && (w.negatedExtglob = !0);
          }
          j({ type: 'paren', extglob: !0, value: N, output: i }), U('parens');
        };
      if (!1 !== r.fastpaths && !/(^[*!]|[/()[\]{}"])/.test(e)) {
        let s = !1,
          i = e.replace(REGEX_SPECIAL_CHARS_BACKREF, (e, t, r, i, n, a) =>
            '\\' === i
              ? ((s = !0), e)
              : '?' === i
              ? t
                ? t + i + (n ? A.repeat(n.length) : '')
                : 0 === a
                ? T + (n ? A.repeat(n.length) : '')
                : A.repeat(r.length)
              : '.' === i
              ? l.repeat(r.length)
              : '*' === i
              ? t
                ? t + i + (n ? C : '')
                : C
              : t
              ? e
              : `\\${e}`
          );
        return (
          !0 === s &&
            (i =
              !0 === r.unescape
                ? i.replace(/\\/g, '')
                : i.replace(/\\+/g, e =>
                    e.length % 2 == 0 ? '\\\\' : e ? '\\' : ''
                  )),
          i === e && !0 === r.contains
            ? ((w.output = e), w)
            : ((w.output = utils$2.wrapOutput(i, w, t)), w)
        );
      }
      for (; !O(); ) {
        if (((N = D()), '\0' === N)) continue;
        if ('\\' === N) {
          const e = R();
          if ('/' === e && !0 !== r.bash) continue;
          if ('.' === e || ';' === e) continue;
          if (!e) {
            (N += '\\'), j({ type: 'text', value: N });
            continue;
          }
          const t = /^\\+/.exec(F());
          let s = 0;
          if (
            (t &&
              t[0].length > 2 &&
              ((s = t[0].length), (w.index += s), s % 2 != 0 && (N += '\\')),
            !0 === r.unescape ? (N = D()) : (N += D()),
            0 === w.brackets)
          ) {
            j({ type: 'text', value: N });
            continue;
          }
        }
        if (
          w.brackets > 0 &&
          (']' !== N || '[' === L.value || '[^' === L.value)
        ) {
          if (!1 !== r.posix && ':' === N) {
            const e = L.value.slice(1);
            if (e.includes('[') && ((L.posix = !0), e.includes(':'))) {
              const e = L.value.lastIndexOf('['),
                t = L.value.slice(0, e),
                r = L.value.slice(e + 2),
                s = POSIX_REGEX_SOURCE[r];
              if (s) {
                (L.value = t + s),
                  (w.backtrack = !0),
                  D(),
                  n.output || 1 !== a.indexOf(L) || (n.output = f);
                continue;
              }
            }
          }
          (('[' === N && ':' !== R()) || ('-' === N && ']' === R())) &&
            (N = `\\${N}`),
            ']' !== N ||
              ('[' !== L.value && '[^' !== L.value) ||
              (N = `\\${N}`),
            !0 === r.posix && '!' === N && '[' === L.value && (N = '^'),
            (L.value += N),
            $({ value: N });
          continue;
        }
        if (1 === w.quotes && '"' !== N) {
          (N = utils$2.escapeRegex(N)), (L.value += N), $({ value: N });
          continue;
        }
        if ('"' === N) {
          (w.quotes = 1 === w.quotes ? 0 : 1),
            !0 === r.keepQuotes && j({ type: 'text', value: N });
          continue;
        }
        if ('(' === N) {
          H('parens'), j({ type: 'paren', value: N });
          continue;
        }
        if (')' === N) {
          if (0 === w.parens && !0 === r.strictBrackets)
            throw new SyntaxError(syntaxError('opening', '('));
          const e = _[_.length - 1];
          if (e && w.parens === e.parens + 1) {
            W(_.pop());
            continue;
          }
          j({ type: 'paren', value: N, output: w.parens ? ')' : '\\)' }),
            U('parens');
          continue;
        }
        if ('[' === N) {
          if (!0 !== r.nobracket && F().includes(']')) H('brackets');
          else {
            if (!0 !== r.nobracket && !0 === r.strictBrackets)
              throw new SyntaxError(syntaxError('closing', ']'));
            N = `\\${N}`;
          }
          j({ type: 'bracket', value: N });
          continue;
        }
        if (']' === N) {
          if (
            !0 === r.nobracket ||
            (L && 'bracket' === L.type && 1 === L.value.length)
          ) {
            j({ type: 'text', value: N, output: `\\${N}` });
            continue;
          }
          if (0 === w.brackets) {
            if (!0 === r.strictBrackets)
              throw new SyntaxError(syntaxError('opening', '['));
            j({ type: 'text', value: N, output: `\\${N}` });
            continue;
          }
          U('brackets');
          const e = L.value.slice(1);
          if (
            (!0 === L.posix || '^' !== e[0] || e.includes('/') || (N = `/${N}`),
            (L.value += N),
            $({ value: N }),
            !1 === r.literalBrackets || utils$2.hasRegexChars(e))
          )
            continue;
          const t = utils$2.escapeRegex(L.value);
          if (
            ((w.output = w.output.slice(0, -L.value.length)),
            !0 === r.literalBrackets)
          ) {
            (w.output += t), (L.value = t);
            continue;
          }
          (L.value = `(${o}${t}|${L.value})`), (w.output += L.value);
          continue;
        }
        if ('{' === N && !0 !== r.nobrace) {
          H('braces');
          const e = {
            type: 'brace',
            value: N,
            output: '(',
            outputIndex: w.output.length,
            tokensIndex: w.tokens.length
          };
          I.push(e), j(e);
          continue;
        }
        if ('}' === N) {
          const e = I[I.length - 1];
          if (!0 === r.nobrace || !e) {
            j({ type: 'text', value: N, output: N });
            continue;
          }
          let t = ')';
          if (!0 === e.dots) {
            const e = a.slice(),
              s = [];
            for (
              let t = e.length - 1;
              t >= 0 && (a.pop(), 'brace' !== e[t].type);
              t--
            )
              'dots' !== e[t].type && s.unshift(e[t].value);
            (t = expandRange(s, r)), (w.backtrack = !0);
          }
          if (!0 !== e.comma && !0 !== e.dots) {
            const r = w.output.slice(0, e.outputIndex),
              s = w.tokens.slice(e.tokensIndex);
            (e.value = e.output = '\\{'), (N = t = '\\}'), (w.output = r);
            for (const e of s) w.output += e.output || e.value;
          }
          j({ type: 'brace', value: N, output: t }), U('braces'), I.pop();
          continue;
        }
        if ('|' === N) {
          _.length > 0 && _[_.length - 1].conditions++,
            j({ type: 'text', value: N });
          continue;
        }
        if (',' === N) {
          let e = N;
          const t = I[I.length - 1];
          t && 'braces' === k[k.length - 1] && ((t.comma = !0), (e = '|')),
            j({ type: 'comma', value: N, output: e });
          continue;
        }
        if ('/' === N) {
          if ('dot' === L.type && w.index === w.start + 1) {
            (w.start = w.index + 1),
              (w.consumed = ''),
              (w.output = ''),
              a.pop(),
              (L = n);
            continue;
          }
          j({ type: 'slash', value: N, output: d });
          continue;
        }
        if ('.' === N) {
          if (w.braces > 0 && 'dot' === L.type) {
            '.' === L.value && (L.output = l);
            const e = I[I.length - 1];
            (L.type = 'dots'), (L.output += N), (L.value += N), (e.dots = !0);
            continue;
          }
          if (
            w.braces + w.parens === 0 &&
            'bos' !== L.type &&
            'slash' !== L.type
          ) {
            j({ type: 'text', value: N, output: l });
            continue;
          }
          j({ type: 'dot', value: N, output: l });
          continue;
        }
        if ('?' === N) {
          if (
            !(L && '(' === L.value) &&
            !0 !== r.noextglob &&
            '(' === R() &&
            '?' !== R(2)
          ) {
            K('qmark', N);
            continue;
          }
          if (L && 'paren' === L.type) {
            const e = R();
            let t = N;
            if ('<' === e && !utils$2.supportsLookbehinds())
              throw new Error(
                'Node.js v10 or higher is required for regex lookbehinds'
              );
            (('(' === L.value && !/[!=<:]/.test(e)) ||
              ('<' === e && !/<([!=]|\w+>)/.test(F()))) &&
              (t = `\\${N}`),
              j({ type: 'text', value: N, output: t });
            continue;
          }
          if (!0 !== r.dot && ('slash' === L.type || 'bos' === L.type)) {
            j({ type: 'qmark', value: N, output: E });
            continue;
          }
          j({ type: 'qmark', value: N, output: A });
          continue;
        }
        if ('!' === N) {
          if (
            !0 !== r.noextglob &&
            '(' === R() &&
            ('?' !== R(2) || !/[!=<:]/.test(R(3)))
          ) {
            K('negate', N);
            continue;
          }
          if (!0 !== r.nonegate && 0 === w.index) {
            B();
            continue;
          }
        }
        if ('+' === N) {
          if (!0 !== r.noextglob && '(' === R() && '?' !== R(2)) {
            K('plus', N);
            continue;
          }
          if ((L && '(' === L.value) || !1 === r.regex) {
            j({ type: 'plus', value: N, output: h });
            continue;
          }
          if (
            (L &&
              ('bracket' === L.type ||
                'paren' === L.type ||
                'brace' === L.type)) ||
            w.parens > 0
          ) {
            j({ type: 'plus', value: N });
            continue;
          }
          j({ type: 'plus', value: h });
          continue;
        }
        if ('@' === N) {
          if (!0 !== r.noextglob && '(' === R() && '?' !== R(2)) {
            j({ type: 'at', extglob: !0, value: N, output: '' });
            continue;
          }
          j({ type: 'text', value: N });
          continue;
        }
        if ('*' !== N) {
          ('$' !== N && '^' !== N) || (N = `\\${N}`);
          const e = REGEX_NON_SPECIAL_CHARS.exec(F());
          e && ((N += e[0]), (w.index += e[0].length)),
            j({ type: 'text', value: N });
          continue;
        }
        if (L && ('globstar' === L.type || !0 === L.star)) {
          (L.type = 'star'),
            (L.star = !0),
            (L.value += N),
            (L.output = C),
            (w.backtrack = !0),
            (w.globstar = !0),
            M(N);
          continue;
        }
        let t = F();
        if (!0 !== r.noextglob && /^\([^?]/.test(t)) {
          K('star', N);
          continue;
        }
        if ('star' === L.type) {
          if (!0 === r.noglobstar) {
            M(N);
            continue;
          }
          const s = L.prev,
            i = s.prev,
            n = 'slash' === s.type || 'bos' === s.type,
            a = i && ('star' === i.type || 'globstar' === i.type);
          if (!0 === r.bash && (!n || (t[0] && '/' !== t[0]))) {
            j({ type: 'star', value: N, output: '' });
            continue;
          }
          const o = w.braces > 0 && ('comma' === s.type || 'brace' === s.type),
            c = _.length && ('pipe' === s.type || 'paren' === s.type);
          if (!n && 'paren' !== s.type && !o && !c) {
            j({ type: 'star', value: N, output: '' });
            continue;
          }
          for (; '/**' === t.slice(0, 3); ) {
            const r = e[w.index + 4];
            if (r && '/' !== r) break;
            (t = t.slice(3)), M('/**', 3);
          }
          if ('bos' === s.type && O()) {
            (L.type = 'globstar'),
              (L.value += N),
              (L.output = v(r)),
              (w.output = L.output),
              (w.globstar = !0),
              M(N);
            continue;
          }
          if ('slash' === s.type && 'bos' !== s.prev.type && !a && O()) {
            (w.output = w.output.slice(0, -(s.output + L.output).length)),
              (s.output = `(?:${s.output}`),
              (L.type = 'globstar'),
              (L.output = v(r) + (r.strictSlashes ? ')' : '|$)')),
              (L.value += N),
              (w.globstar = !0),
              (w.output += s.output + L.output),
              M(N);
            continue;
          }
          if ('slash' === s.type && 'bos' !== s.prev.type && '/' === t[0]) {
            const e = void 0 !== t[1] ? '|$' : '';
            (w.output = w.output.slice(0, -(s.output + L.output).length)),
              (s.output = `(?:${s.output}`),
              (L.type = 'globstar'),
              (L.output = `${v(r)}${d}|${d}${e})`),
              (L.value += N),
              (w.output += s.output + L.output),
              (w.globstar = !0),
              M(N + D()),
              j({ type: 'slash', value: '/', output: '' });
            continue;
          }
          if ('bos' === s.type && '/' === t[0]) {
            (L.type = 'globstar'),
              (L.value += N),
              (L.output = `(?:^|${d}|${v(r)}${d})`),
              (w.output = L.output),
              (w.globstar = !0),
              M(N + D()),
              j({ type: 'slash', value: '/', output: '' });
            continue;
          }
          (w.output = w.output.slice(0, -L.output.length)),
            (L.type = 'globstar'),
            (L.output = v(r)),
            (L.value += N),
            (w.output += L.output),
            (w.globstar = !0),
            M(N);
          continue;
        }
        const s = { type: 'star', value: N, output: C };
        !0 !== r.bash
          ? !L || ('bracket' !== L.type && 'paren' !== L.type) || !0 !== r.regex
            ? ((w.index !== w.start &&
                'slash' !== L.type &&
                'dot' !== L.type) ||
                ('dot' === L.type
                  ? ((w.output += g), (L.output += g))
                  : !0 === r.dot
                  ? ((w.output += x), (L.output += x))
                  : ((w.output += S), (L.output += S)),
                '*' !== R() && ((w.output += f), (L.output += f))),
              j(s))
            : ((s.output = N), j(s))
          : ((s.output = '.*?'),
            ('bos' !== L.type && 'slash' !== L.type) ||
              (s.output = S + s.output),
            j(s));
      }
      for (; w.brackets > 0; ) {
        if (!0 === r.strictBrackets)
          throw new SyntaxError(syntaxError('closing', ']'));
        (w.output = utils$2.escapeLast(w.output, '[')), U('brackets');
      }
      for (; w.parens > 0; ) {
        if (!0 === r.strictBrackets)
          throw new SyntaxError(syntaxError('closing', ')'));
        (w.output = utils$2.escapeLast(w.output, '(')), U('parens');
      }
      for (; w.braces > 0; ) {
        if (!0 === r.strictBrackets)
          throw new SyntaxError(syntaxError('closing', '}'));
        (w.output = utils$2.escapeLast(w.output, '{')), U('braces');
      }
      if (
        (!0 === r.strictSlashes ||
          ('star' !== L.type && 'bracket' !== L.type) ||
          j({ type: 'maybe_slash', value: '', output: `${d}?` }),
        !0 === w.backtrack)
      ) {
        w.output = '';
        for (const e of w.tokens)
          (w.output += null != e.output ? e.output : e.value),
            e.suffix && (w.output += e.suffix);
      }
      return w;
    };
  parse$2.fastpaths = (e, t) => {
    const r = { ...t },
      s =
        'number' == typeof r.maxLength
          ? Math.min(MAX_LENGTH, r.maxLength)
          : MAX_LENGTH,
      i = e.length;
    if (i > s)
      throw new SyntaxError(
        `Input length: ${i}, exceeds maximum allowed length: ${s}`
      );
    e = REPLACEMENTS[e] || e;
    const n = utils$2.isWindows(t),
      {
        DOT_LITERAL: a,
        SLASH_LITERAL: o,
        ONE_CHAR: c,
        DOTS_SLASH: u,
        NO_DOT: p,
        NO_DOTS: l,
        NO_DOTS_SLASH: h,
        STAR: d,
        START_ANCHOR: f
      } = constants$1.globChars(n),
      m = r.dot ? l : p,
      y = r.dot ? h : p,
      g = r.capture ? '' : '?:';
    let x = !0 === r.bash ? '.*?' : d;
    r.capture && (x = `(${x})`);
    const A = e =>
        !0 === e.noglobstar ? x : `(${g}(?:(?!${f}${e.dot ? u : a}).)*?)`,
      E = e => {
        switch (e) {
          case '*':
            return `${m}${c}${x}`;
          case '.*':
            return `${a}${c}${x}`;
          case '*.*':
            return `${m}${x}${a}${c}${x}`;
          case '*/*':
            return `${m}${x}${o}${c}${y}${x}`;
          case '**':
            return m + A(r);
          case '**/*':
            return `(?:${m}${A(r)}${o})?${y}${c}${x}`;
          case '**/*.*':
            return `(?:${m}${A(r)}${o})?${y}${x}${a}${c}${x}`;
          case '**/.*':
            return `(?:${m}${A(r)}${o})?${a}${c}${x}`;
          default: {
            const t = /^(.*?)\.(\w+)$/.exec(e);
            if (!t) return;
            const r = E(t[1]);
            if (!r) return;
            return r + a + t[2];
          }
        }
      },
      P = utils$2.removePrefix(e, { negated: !1, prefix: '' });
    let b = E(P);
    return b && !0 !== r.strictSlashes && (b += `${o}?`), b;
  };
  var parse_1 = parse$2;
  const path = path__default.default,
    scan = scan_1,
    parse$1 = parse_1,
    utils$1 = utils$4,
    constants = constants$2,
    isObject = e => e && 'object' == typeof e && !Array.isArray(e),
    picomatch = (e, t, r = !1) => {
      if (Array.isArray(e)) {
        const s = e.map(e => picomatch(e, t, r)),
          i = e => {
            for (const t of s) {
              const r = t(e);
              if (r) return r;
            }
            return !1;
          };
        return i;
      }
      const s = isObject(e) && e.tokens && e.input;
      if ('' === e || ('string' != typeof e && !s))
        throw new TypeError('Expected pattern to be a non-empty string');
      const i = t || {},
        n = utils$1.isWindows(t),
        a = s ? picomatch.compileRe(e, t) : picomatch.makeRe(e, t, !1, !0),
        o = a.state;
      delete a.state;
      let c = () => !1;
      if (i.ignore) {
        const e = { ...t, ignore: null, onMatch: null, onResult: null };
        c = picomatch(i.ignore, e, r);
      }
      const u = (r, s = !1) => {
        const {
            isMatch: u,
            match: p,
            output: l
          } = picomatch.test(r, a, t, { glob: e, posix: n }),
          h = {
            glob: e,
            state: o,
            regex: a,
            posix: n,
            input: r,
            output: l,
            match: p,
            isMatch: u
          };
        return (
          'function' == typeof i.onResult && i.onResult(h),
          !1 === u
            ? ((h.isMatch = !1), !!s && h)
            : c(r)
            ? ('function' == typeof i.onIgnore && i.onIgnore(h),
              (h.isMatch = !1),
              !!s && h)
            : ('function' == typeof i.onMatch && i.onMatch(h), !s || h)
        );
      };
      return r && (u.state = o), u;
    };
  (picomatch.test = (e, t, r, { glob: s, posix: i } = {}) => {
    if ('string' != typeof e)
      throw new TypeError('Expected input to be a string');
    if ('' === e) return { isMatch: !1, output: '' };
    const n = r || {},
      a = n.format || (i ? utils$1.toPosixSlashes : null);
    let o = e === s,
      c = o && a ? a(e) : e;
    return (
      !1 === o && ((c = a ? a(e) : e), (o = c === s)),
      (!1 !== o && !0 !== n.capture) ||
        (o =
          !0 === n.matchBase || !0 === n.basename
            ? picomatch.matchBase(e, t, r, i)
            : t.exec(c)),
      { isMatch: Boolean(o), match: o, output: c }
    );
  }),
    (picomatch.matchBase = (e, t, r, s = utils$1.isWindows(r)) =>
      (t instanceof RegExp ? t : picomatch.makeRe(t, r)).test(
        path.basename(e)
      )),
    (picomatch.isMatch = (e, t, r) => picomatch(t, r)(e)),
    (picomatch.parse = (e, t) =>
      Array.isArray(e)
        ? e.map(e => picomatch.parse(e, t))
        : parse$1(e, { ...t, fastpaths: !1 })),
    (picomatch.scan = (e, t) => scan(e, t)),
    (picomatch.compileRe = (e, t, r = !1, s = !1) => {
      if (!0 === r) return e.output;
      const i = t || {},
        n = i.contains ? '' : '^',
        a = i.contains ? '' : '$';
      let o = `${n}(?:${e.output})${a}`;
      e && !0 === e.negated && (o = `^(?!${o}).*$`);
      const c = picomatch.toRegex(o, t);
      return !0 === s && (c.state = e), c;
    }),
    (picomatch.makeRe = (e, t = {}, r = !1, s = !1) => {
      if (!e || 'string' != typeof e)
        throw new TypeError('Expected a non-empty string');
      let i = { negated: !1, fastpaths: !0 };
      return (
        !1 === t.fastpaths ||
          ('.' !== e[0] && '*' !== e[0]) ||
          (i.output = parse$1.fastpaths(e, t)),
        i.output || (i = parse$1(e, t)),
        picomatch.compileRe(i, t, r, s)
      );
    }),
    (picomatch.toRegex = (e, t) => {
      try {
        const r = t || {};
        return new RegExp(e, r.flags || (r.nocase ? 'i' : ''));
      } catch (e) {
        if (t && !0 === t.debug) throw e;
        return /$^/;
      }
    }),
    (picomatch.constants = constants);
  var picomatch_1 = picomatch;
  !(function (e) {
    e.exports = picomatch_1;
  })(picomatch$1),
    getDefaultExportFromCjs(picomatch$1.exports);
  const normalizePath = function (e) {
      return e.split(path$2.win32.sep).join(path$2.posix.sep);
    },
    reservedWords =
      'break case class catch const continue debugger default delete do else export extends finally for function if import in instanceof let new return super switch this throw try typeof var void while with yield enum await implements package protected static interface private public',
    builtins =
      'arguments Infinity NaN undefined null true false eval uneval isFinite isNaN parseFloat parseInt decodeURI decodeURIComponent encodeURI encodeURIComponent escape unescape Object Function Boolean Symbol Error EvalError InternalError RangeError ReferenceError SyntaxError TypeError URIError Number Math Date String RegExp Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array Map Set WeakMap WeakSet SIMD ArrayBuffer DataView JSON Promise Generator GeneratorFunction Reflect Proxy Intl',
    forbiddenIdentifiers = new Set(`${reservedWords} ${builtins}`.split(' '));
  // export type NormalizePath = (filename: string) => string;
  // const normalizePath: NormalizePath = function normalizePath(filename: string) {
  //   return filename.split(win32.sep).join(posix.sep);
  // };
  function getAbsolutePath(e) {
    return path$2.isAbsolute(e)
      ? normalizePath(e)
      : normalizePath(path__default.default.resolve(process.cwd(), e));
  }
  function writeFileSync(e, t, r) {
    fs__default.default.existsSync(e) ||
      fs__default.default.mkdirSync(e, { recursive: !0 });
    var s = path__default.default.join(e, t);
    fs__default.default.writeFileSync(s, r);
  }
  function mergeWhat(e, t) {
    var r = new Map();
    e.forEach(function (e) {
      r.set(e.binding, e.type);
    });
    for (var s = 0; s < t.length; s++) {
      var i = t[s];
      (r.has(i.binding) && r.get(i.binding) === i.type) || e.push(i);
    }
    return e;
  }
  function printCallStack() {
    try {
      throw new Error();
    } catch (e) {
      console.log(e.stack());
    }
  }
  function cleanResource(e) {
    var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
    if (!fs__default.default.existsSync(e)) return !1;
    var r = fs__default.default.statSync(e);
    if (r.isFile()) return fs__default.default.unlinkSync(e), !0;
    if (!r.isDirectory()) return !0;
    try {
      // @ts-ignore
      return fs.rmSync(e, { recursive: t }), !0;
    } catch (t) {
      throw new Error(
        'Failed to delete a directory. path: '
          .concat(e, '.  stack: ')
          .concat(printCallStack())
      );
    }
  }
  function extraSopeCode(e) {
    // 提取所有动作部分
    for (
      var t, r = /\{([\s\S]*?)\}/g, s = '', i = 1;
      null !== (t = r.exec(e));

    ) {
      var n = t[1];
      (s += '// Action '.concat(i, '\n')),
        (s += ''.concat(n.trim(), '\n\n')),
        i++;
    }
    return s;
  }
  function createAssertMap(e) {
    var t = new Map();
    return e.length
      ? (e.forEach(function (e, r) {
          var s = e.filePath;
          return t.set(s, { index: r });
        }),
        t)
      : t;
  }
  function sortGraph(e) {
    if (!e.length) return [];
    for (var t = [], r = 0; r < e.length; r++) {
      var s = e[r];
      if (s.parent) {
        var i = s.dependencies;
        i && i.length ? n(s, i) : t.push(s);
      } else t.push(s);
    }
    function n(e, r) {
      var s = t.length,
        i = createAssertMap(t);
      return (
        r.forEach(function (e) {
          var t,
            r = e.moduleAbsolutePath;
          (t = null == i ? void 0 : i.get(r)) &&
            (s = s > t.index ? t.index : s);
        }),
        s < 0 ? (t.push(e), s) : (t.splice(s, 0, e), s)
      );
    }
    // 移动后，parent 改变。
    return sortDependence(t), t;
  }
  function sortDependence(e) {
    var t = new Map();
    e.forEach(function (e, r) {
      return t.set(e.filePath, r);
    });
    for (var r = e.length - 1; r >= 0; r--) {
      var s = e[r],
        i = s.parent;
      i && i.length && n(i, s, r);
    }
    function n(r, s, i) {
      for (var n = 0; n < r.length; n++) {
        var o = r[n],
          c = t.get(o.parentPath);
        if (void 0 === c)
          throw new Error(
            'update parent Index fail,parentPath:'
              .concat(o.parentPath, ',curPath:')
              .concat(s.filePath, ',step:')
              .concat(printCallStack())
          );
        (o.index = c), a(e[c], s.filePath, i);
      }
    }
    function a(e, t, r) {
      var s = e.dependencies,
        i = e.dependenciesMap;
      s.length;
      var n = i.get(t);
      if (void 0 !== n) {
        var a = s[n];
        a && (a.moduleIndex = r);
      }
    }
  }
  function normalizeExtensions(e) {
    return lodash.exports.isArray(e)
      ? e.filter(Boolean)
      : lodash.exports.isString(e)
      ? [e]
      : [];
  }
  function normalizeFilter(e) {
    return lodash.exports.isArray(e)
      ? e.filter(Boolean)
      : lodash.exports.isString(e)
      ? [e]
      : [];
  }
  function normalizeOptions(e) {
    if (!e || !lodash.exports.isObject(e)) return pffe_config;
    var t = e.inputFile,
      r = e.outputFile,
      s = e.extensions,
      i = e.filter,
      n = e.treeshake;
    return (
      lodash.exports.isString(t)
        ? (e.inputFile = normalizePath(getAbsolutePath(t)))
        : (e.inputFile = normalizePath(getAbsolutePath(pffe_config.inputFile))),
      lodash.exports.isString(r)
        ? (e.outputFile = normalizePath(getAbsolutePath(r)))
        : (e.outputFile = normalizePath(
            getAbsolutePath(pffe_config.outputFile)
          )),
      s && (e.extensions = normalizeExtensions(s)),
      i && (e.filter = normalizeFilter(i)),
      (e.treeshake = n ? !!n : pffe_config.treeshake),
      e
    );
  }
  forbiddenIdentifiers.add('');
  class GrammarLocation$4 {
    constructor(e, t) {
      (this.source = e), (this.start = t);
    }
    toString() {
      return String(this.source);
    }
    offset(e) {
      return {
        line: e.line + this.start.line - 1,
        column: 1 === e.line ? e.column + this.start.column - 1 : e.column,
        offset: e.offset + this.start.offset
      };
    }
    static offsetStart(e) {
      return e.source && 'function' == typeof e.source.offset
        ? e.source.offset(e.start)
        : e.start;
    }
    static offsetEnd(e) {
      return e.source && 'function' == typeof e.source.offset
        ? e.source.offset(e.end)
        : e.end;
    }
  }
  var grammarLocation = GrammarLocation$4;
  const GrammarLocation$3 = grammarLocation,
    setProtoOf =
      Object.setPrototypeOf ||
      ({ __proto__: [] } instanceof Array &&
        function (e, t) {
          e.__proto__ = t;
        }) ||
      function (e, t) {
        for (const r in t)
          Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
      };
  class GrammarError$3 extends Error {
    constructor(e, t, r) {
      super(e),
        setProtoOf(this, GrammarError$3.prototype),
        (this.name = 'GrammarError'),
        (this.location = t),
        void 0 === r && (r = []),
        (this.diagnostics = r),
        (this.stage = null),
        (this.problems = [['error', e, t, r]]);
    }
    toString() {
      let e = super.toString();
      this.location &&
        ((e += '\n at '),
        void 0 !== this.location.source &&
          null !== this.location.source &&
          (e += `${this.location.source}:`),
        (e += `${this.location.start.line}:${this.location.start.column}`));
      for (const t of this.diagnostics)
        (e += '\n from '),
          void 0 !== t.location.source &&
            null !== t.location.source &&
            (e += `${t.location.source}:`),
          (e += `${t.location.start.line}:${t.location.start.column}: ${t.message}`);
      return e;
    }
    format(e) {
      const t = e.map(({ source: e, text: t }) => ({
        source: e,
        text: null != t ? String(t).split(/\r\n|\n|\r/g) : []
      }));
      function r(e, r, s = '') {
        let i = '';
        const n = t.find(({ source: t }) => t === e.source),
          a = e.start,
          o = GrammarLocation$3.offsetStart(e);
        if (n) {
          const t = e.end,
            c = n.text[a.line - 1],
            u = (a.line === t.line ? t.column : c.length + 1) - a.column || 1;
          s && (i += `\nnote: ${s}`),
            (i += `\n --\x3e ${e.source}:${o.line}:${o.column}\n${''.padEnd(
              r
            )} |\n${o.line.toString().padStart(r)} | ${c}\n${''.padEnd(
              r
            )} | ${''.padEnd(a.column - 1)}${''.padEnd(u, '^')}`);
        } else
          (i += `\n at ${e.source}:${o.line}:${o.column}`),
            s && (i += `: ${s}`);
        return i;
      }
      return this.problems
        .filter(e => 'info' !== e[0])
        .map(e =>
          (function (e, t, s, i = []) {
            let n = -1 / 0;
            (n = s
              ? i.reduce(
                  (e, { location: t }) =>
                    Math.max(e, GrammarLocation$3.offsetStart(t).line),
                  s.start.line
                )
              : Math.max.apply(
                  null,
                  i.map(e => e.location.start.line)
                )),
              (n = n.toString().length);
            let a = `${e}: ${t}`;
            s && (a += r(s, n));
            for (const e of i) a += r(e.location, n, e.message);
            return a;
          })(...e)
        )
        .join('\n\n');
    }
  }
  var grammarError = GrammarError$3;
  const visitor$d = {
    build(e) {
      function t(t, ...r) {
        return e[t.type](t, ...r);
      }
      function r() {}
      function s(e, ...r) {
        return t(e.expression, ...r);
      }
      function i(e) {
        return function (r, ...s) {
          r[e].forEach(e => t(e, ...s));
        };
      }
      const n = {
        grammar(e, ...r) {
          for (const s of e.imports) t(s, ...r);
          if (e.topLevelInitializer)
            if (Array.isArray(e.topLevelInitializer))
              for (const s of e.topLevelInitializer) t(s, ...r);
            else t(e.topLevelInitializer, ...r);
          if (e.initializer)
            if (Array.isArray(e.initializer))
              for (const s of e.initializer) t(s, ...r);
            else t(e.initializer, ...r);
          e.rules.forEach(e => t(e, ...r));
        },
        grammar_import: r,
        top_level_initializer: r,
        initializer: r,
        rule: s,
        named: s,
        choice: i('alternatives'),
        action: s,
        sequence: i('elements'),
        labeled: s,
        text: s,
        simple_and: s,
        simple_not: s,
        optional: s,
        zero_or_more: s,
        one_or_more: s,
        repeated: (e, ...r) => (
          e.delimiter && t(e.delimiter, ...r), t(e.expression, ...r)
        ),
        group: s,
        semantic_and: r,
        semantic_not: r,
        rule_ref: r,
        library_ref: r,
        literal: r,
        class: r,
        any: r
      };
      return (
        Object.keys(n).forEach(t => {
          Object.prototype.hasOwnProperty.call(e, t) || (e[t] = n[t]);
        }),
        t
      );
    }
  };
  var visitor_1 = visitor$d;
  const visitor$c = visitor_1;
  function combinePossibleArrays(e, t) {
    if (!e || !t) return e || t;
    const r = Array.isArray(e) ? e : [e];
    return r.push(t), r;
  }
  const asts$8 = {
    findRule(e, t) {
      for (let r = 0; r < e.rules.length; r++)
        if (e.rules[r].name === t) return e.rules[r];
    },
    indexOfRule(e, t) {
      for (let r = 0; r < e.rules.length; r++)
        if (e.rules[r].name === t) return r;
      return -1;
    },
    alwaysConsumesOnSuccess(e, t) {
      function r() {
        return !0;
      }
      function s() {
        return !1;
      }
      const i = visitor$c.build({
        choice: e => e.alternatives.every(i),
        sequence: e => e.elements.some(i),
        simple_and: s,
        simple_not: s,
        optional: s,
        zero_or_more: s,
        repeated(e) {
          const t = e.min ? e.min : e.max;
          return (
            'constant' === t.type &&
            0 !== t.value &&
            (!!i(e.expression) ||
              !!(t.value > 1 && e.delimiter && i(e.delimiter)))
          );
        },
        semantic_and: s,
        semantic_not: s,
        rule_ref(t) {
          const r = asts$8.findRule(e, t.name);
          return r ? i(r) : void 0;
        },
        library_ref: () => !1,
        literal: e => '' !== e.value,
        class: r,
        any: r
      });
      return i(t);
    },
    combine: e =>
      e.reduce(
        (e, t) => (
          (e.topLevelInitializer = combinePossibleArrays(
            e.topLevelInitializer,
            t.topLevelInitializer
          )),
          (e.initializer = combinePossibleArrays(e.initializer, t.initializer)),
          (e.rules = e.rules.concat(t.rules)),
          e
        )
      )
  };
  var asts_1 = asts$8;
  function addImportedRules$1(e) {
    let t = 0;
    for (const r of e.imports) {
      for (const s of r.what) {
        let i;
        switch (s.type) {
          case 'import_binding_all':
            continue;
          case 'import_binding_default':
            break;
          case 'import_binding':
            i = s.binding;
            break;
          case 'import_binding_rename':
            i = s.rename;
            break;
          default:
            throw new TypeError('Unknown binding type');
        }
        e.rules.push({
          type: 'rule',
          name: s.binding,
          nameLocation: s.location,
          expression: {
            type: 'library_ref',
            name: i,
            library: r.from.module,
            libraryNumber: t,
            location: s.location
          },
          location: r.from.location
        });
      }
      t++;
    }
  }
  var addImportedRules_1 = addImportedRules$1;
  const visitor$b = visitor_1;
  function findLibraryNumber(e, t) {
    let r = 0;
    for (const s of e.imports) {
      for (const e of s.what)
        if ('import_binding_all' === e.type && e.binding === t) return r;
      r++;
    }
    return -1;
  }
  function fixLibraryNumbers$1(e, t, r) {
    visitor$b.build({
      library_ref(t) {
        -1 === t.libraryNumber &&
          ((t.libraryNumber = findLibraryNumber(e, t.library)),
          -1 === t.libraryNumber &&
            r.error(`Unknown module "${t.library}"`, t.location));
      }
    })(e);
  }
  var fixLibraryNumbers_1 = fixLibraryNumbers$1;
  const opcodes = {
    PUSH: 0,
    PUSH_EMPTY_STRING: 35,
    PUSH_UNDEFINED: 1,
    PUSH_NULL: 2,
    PUSH_FAILED: 3,
    PUSH_EMPTY_ARRAY: 4,
    PUSH_CURR_POS: 5,
    POP: 6,
    POP_CURR_POS: 7,
    POP_N: 8,
    NIP: 9,
    APPEND: 10,
    WRAP: 11,
    TEXT: 12,
    PLUCK: 36,
    IF: 13,
    IF_ERROR: 14,
    IF_NOT_ERROR: 15,
    IF_LT: 30,
    IF_GE: 31,
    IF_LT_DYNAMIC: 32,
    IF_GE_DYNAMIC: 33,
    WHILE_NOT_ERROR: 16,
    MATCH_ANY: 17,
    MATCH_STRING: 18,
    MATCH_STRING_IC: 19,
    MATCH_CHAR_CLASS: 20,
    MATCH_REGEXP: 20,
    ACCEPT_N: 21,
    ACCEPT_STRING: 22,
    FAIL: 23,
    LOAD_SAVED_POS: 24,
    UPDATE_SAVED_POS: 25,
    CALL: 26,
    RULE: 27,
    LIBRARY_RULE: 41,
    SILENT_FAILS_ON: 28,
    SILENT_FAILS_OFF: 29,
    SOURCE_MAP_PUSH: 37,
    SOURCE_MAP_POP: 38,
    SOURCE_MAP_LABEL_PUSH: 39,
    SOURCE_MAP_LABEL_POP: 40
  };
  var opcodes_1 = opcodes;
  class Intern$1 {
    constructor(e) {
      (this.options = { stringify: String, convert: e => e, ...e }),
        (this.items = []),
        (this.offsets = Object.create(null));
    }
    add(e) {
      const t = this.options.convert(e);
      if (!t) return -1;
      const r = this.options.stringify(t);
      let s = this.offsets[r];
      return (
        void 0 === s && ((s = this.items.push(t) - 1), (this.offsets[r] = s)), s
      );
    }
    get(e) {
      return this.items[e];
    }
    map(e) {
      return this.items.map(e);
    }
  }
  var intern = Intern$1;
  const visitor$a = visitor_1,
    asts$7 = asts_1,
    GrammarError$2 = grammarError,
    ALWAYS_MATCH$1 = 1,
    SOMETIMES_MATCH$1 = 0,
    NEVER_MATCH$1 = -1;
  function inferenceMatchResult$1(e) {
    function t(e) {
      return (e.match = SOMETIMES_MATCH$1);
    }
    function r(e) {
      return n(e.expression), (e.match = ALWAYS_MATCH$1);
    }
    function s(e) {
      return (e.match = n(e.expression));
    }
    function i(e, t) {
      const r = e.length;
      let s = 0,
        i = 0;
      for (let t = 0; t < r; ++t) {
        const r = n(e[t]);
        r === ALWAYS_MATCH$1 && ++s, r === NEVER_MATCH$1 && ++i;
      }
      return s === r
        ? ALWAYS_MATCH$1
        : t
        ? i === r
          ? NEVER_MATCH$1
          : SOMETIMES_MATCH$1
        : i > 0
        ? NEVER_MATCH$1
        : SOMETIMES_MATCH$1;
    }
    const n = visitor$a.build({
      rule(e) {
        let t,
          r = 0;
        if (void 0 === e.match) {
          e.match = SOMETIMES_MATCH$1;
          do {
            if (((t = e.match), (e.match = n(e.expression)), ++r > 6))
              throw new GrammarError$2(
                'Infinity cycle detected when trying to evaluate node match result',
                e.location
              );
          } while (t !== e.match);
        }
        return e.match;
      },
      named: s,
      choice: e => (e.match = i(e.alternatives, !0)),
      action: s,
      sequence: e => (e.match = i(e.elements, !1)),
      labeled: s,
      text: s,
      simple_and: s,
      simple_not: e => (e.match = -n(e.expression)),
      optional: r,
      zero_or_more: r,
      one_or_more: s,
      repeated(e) {
        const t = n(e.expression),
          r = e.delimiter ? n(e.delimiter) : NEVER_MATCH$1,
          s = e.min ? e.min : e.max;
        return 'constant' !== s.type || 'constant' !== e.max.type
          ? (e.match = SOMETIMES_MATCH$1)
          : 0 === e.max.value || (null !== e.max.value && s.value > e.max.value)
          ? (e.match = NEVER_MATCH$1)
          : t === NEVER_MATCH$1
          ? (e.match = 0 === s.value ? ALWAYS_MATCH$1 : NEVER_MATCH$1)
          : t === ALWAYS_MATCH$1
          ? e.delimiter && s.value >= 2
            ? (e.match = r)
            : (e.match = ALWAYS_MATCH$1)
          : e.delimiter && s.value >= 2
          ? (e.match = r === NEVER_MATCH$1 ? NEVER_MATCH$1 : SOMETIMES_MATCH$1)
          : (e.match = 0 === s.value ? ALWAYS_MATCH$1 : SOMETIMES_MATCH$1);
      },
      group: s,
      semantic_and: t,
      semantic_not: t,
      rule_ref(t) {
        const r = asts$7.findRule(e, t.name);
        return r ? (t.match = n(r)) : SOMETIMES_MATCH$1;
      },
      library_ref: () => 0,
      literal(e) {
        const t = 0 === e.value.length ? ALWAYS_MATCH$1 : SOMETIMES_MATCH$1;
        return (e.match = t);
      },
      class(e) {
        const t = 0 === e.parts.length ? NEVER_MATCH$1 : SOMETIMES_MATCH$1;
        return (e.match = t);
      },
      any: t
    });
    n(e);
  }
  (inferenceMatchResult$1.ALWAYS_MATCH = ALWAYS_MATCH$1),
    (inferenceMatchResult$1.SOMETIMES_MATCH = SOMETIMES_MATCH$1),
    (inferenceMatchResult$1.NEVER_MATCH = NEVER_MATCH$1);
  var inferenceMatchResult_1 = inferenceMatchResult$1;
  const asts$6 = asts_1,
    op$1 = opcodes_1,
    visitor$9 = visitor_1,
    Intern = intern,
    {
      ALWAYS_MATCH: ALWAYS_MATCH,
      SOMETIMES_MATCH: SOMETIMES_MATCH,
      NEVER_MATCH: NEVER_MATCH
    } = inferenceMatchResult_1;
  function generateBytecode$1(e, t) {
    const r = new Intern(),
      s = new Intern({
        stringify: JSON.stringify,
        convert: e => ({
          value: e.parts,
          inverted: e.inverted,
          ignoreCase: e.ignoreCase
        })
      }),
      i = new Intern({ stringify: JSON.stringify }),
      n = new Intern(),
      a = [],
      o = [];
    function c(e, t, r) {
      const s = {
          predicate: e,
          params: t,
          body: r.code,
          location: r.codeLocation
        },
        i = JSON.stringify(s),
        n = a.findIndex(e => JSON.stringify(e) === i);
      return -1 === n ? a.push(s) - 1 : n;
    }
    function u(e) {
      return o.push(e) - 1;
    }
    function p(e) {
      const t = {};
      return (
        Object.keys(e).forEach(r => {
          t[r] = e[r];
        }),
        t
      );
    }
    function l(e, ...t) {
      return e.concat(...t);
    }
    function h(e, t, r, s) {
      return e === ALWAYS_MATCH
        ? r
        : e === NEVER_MATCH
        ? s
        : t.concat([r.length, s.length], r, s);
    }
    function d(e, t, r, s) {
      const i = Object.keys(r).map(e => s - r[e]);
      return [op$1.CALL, e, t, i.length].concat(i);
    }
    function f(e, t, r) {
      const s = e.match || 0;
      return l(
        [op$1.PUSH_CURR_POS],
        [op$1.SILENT_FAILS_ON],
        A(e, { sp: r.sp + 1, env: p(r.env), action: null }),
        [op$1.SILENT_FAILS_OFF],
        h(
          t ? -s : s,
          [t ? op$1.IF_ERROR : op$1.IF_NOT_ERROR],
          l(
            [op$1.POP],
            [t ? op$1.POP : op$1.POP_CURR_POS],
            [op$1.PUSH_UNDEFINED]
          ),
          l([op$1.POP], [t ? op$1.POP_CURR_POS : op$1.POP], [op$1.PUSH_FAILED])
        )
      );
    }
    function m(e, t, r) {
      const s = c(!0, Object.keys(r.env), e);
      return l(
        [op$1.UPDATE_SAVED_POS],
        d(s, 0, r.env, r.sp),
        h(
          e.match || 0,
          [op$1.IF],
          l([op$1.POP], t ? [op$1.PUSH_FAILED] : [op$1.PUSH_UNDEFINED]),
          l([op$1.POP], t ? [op$1.PUSH_UNDEFINED] : [op$1.PUSH_FAILED])
        )
      );
    }
    function y(e) {
      return (
        (t = [op$1.WHILE_NOT_ERROR]),
        (r = l([op$1.APPEND], e)),
        t.concat([r.length], r)
      );
      var t, r;
    }
    function g(e, t, r, s) {
      switch (e.type) {
        case 'constant':
          return { pre: [], post: [], sp: r };
        case 'variable':
          return (e.sp = s + r - t[e.value]), { pre: [], post: [], sp: r };
        case 'function':
          e.sp = s;
          return {
            pre: d(
              c(!0, Object.keys(t), {
                code: e.value,
                codeLocation: e.codeLocation
              }),
              0,
              t,
              r
            ),
            post: [op$1.NIP],
            sp: r + 1
          };
        default:
          throw (function (e) {
            return new Error(
              `Unknown boundary type "${e.type}" for the "repeated" node`
            );
          })(e);
      }
    }
    function x(e, t) {
      if (null !== t.value) {
        const r =
          'constant' === t.type
            ? [op$1.IF_GE, t.value]
            : [op$1.IF_GE_DYNAMIC, t.sp || 0];
        return h(SOMETIMES_MATCH, r, [op$1.PUSH_FAILED], e);
      }
      return e;
    }
    const A =
      ((E = {
        grammar(e) {
          e.rules.forEach(A),
            (e.literals = r.items),
            (e.classes = s.items),
            (e.expectations = i.items),
            (e.importedNames = n.items),
            (e.functions = a),
            (e.locations = o);
        },
        rule(e) {
          e.bytecode = A(e.expression, {
            sp: -1,
            env: {},
            pluck: [],
            action: null
          });
        },
        named(e, t) {
          const r = e.match || 0,
            s = r === NEVER_MATCH ? -1 : i.add({ type: 'rule', value: e.name });
          return l(
            [op$1.SILENT_FAILS_ON],
            A(e.expression, t),
            [op$1.SILENT_FAILS_OFF],
            h(r, [op$1.IF_ERROR], [op$1.FAIL, s], [])
          );
        },
        choice: (e, t) =>
          (function e(t, r) {
            const s = t[0].match || 0,
              i = A(t[0], { sp: r.sp, env: p(r.env), action: null });
            return s === ALWAYS_MATCH
              ? i
              : l(
                  i,
                  t.length > 1
                    ? h(
                        SOMETIMES_MATCH,
                        [op$1.IF_ERROR],
                        l([op$1.POP], e(t.slice(1), r)),
                        []
                      )
                    : []
                );
          })(e.alternatives, t),
        action(e, t) {
          const r = p(t.env),
            s =
              'sequence' !== e.expression.type ||
              0 === e.expression.elements.length,
            i = A(e.expression, { sp: t.sp + (s ? 1 : 0), env: r, action: e }),
            n = e.expression.match || 0,
            a = s && n !== NEVER_MATCH ? c(!1, Object.keys(r), e) : -1;
          return s
            ? l(
                [op$1.PUSH_CURR_POS],
                i,
                h(
                  n,
                  [op$1.IF_NOT_ERROR],
                  l([op$1.LOAD_SAVED_POS, 1], d(a, 1, r, t.sp + 2)),
                  []
                ),
                [op$1.NIP]
              )
            : i;
        },
        sequence: (e, t) =>
          l(
            [op$1.PUSH_CURR_POS],
            (function t(r, s) {
              if (r.length > 0) {
                const i = e.elements.length - r.length + 1;
                return l(
                  A(r[0], {
                    sp: s.sp,
                    env: s.env,
                    pluck: s.pluck,
                    action: null
                  }),
                  h(
                    r[0].match || 0,
                    [op$1.IF_NOT_ERROR],
                    t(r.slice(1), {
                      sp: s.sp + 1,
                      env: s.env,
                      pluck: s.pluck,
                      action: s.action
                    }),
                    l(
                      i > 1 ? [op$1.POP_N, i] : [op$1.POP],
                      [op$1.POP_CURR_POS],
                      [op$1.PUSH_FAILED]
                    )
                  )
                );
              }
              if (s.pluck && s.pluck.length > 0)
                return l(
                  [op$1.PLUCK, e.elements.length + 1, s.pluck.length],
                  s.pluck.map(e => s.sp - e)
                );
              if (s.action) {
                const t = c(!1, Object.keys(s.env), s.action);
                return l(
                  [op$1.LOAD_SAVED_POS, e.elements.length],
                  d(t, e.elements.length + 1, s.env, s.sp)
                );
              }
              return l([op$1.WRAP, e.elements.length], [op$1.NIP]);
            })(e.elements, {
              sp: t.sp + 1,
              env: t.env,
              pluck: [],
              action: t.action
            })
          ),
        labeled(e, s) {
          let i = s.env;
          const n = e.label,
            a = s.sp + 1;
          n && ((i = p(s.env)), (s.env[n] = a)), e.pick && s.pluck.push(a);
          const o = A(e.expression, { sp: s.sp, env: i, action: null });
          return n && e.labelLocation && t && 'source-and-map' === t.output
            ? l(
                [op$1.SOURCE_MAP_LABEL_PUSH, a, r.add(n), u(e.labelLocation)],
                o,
                [op$1.SOURCE_MAP_LABEL_POP, a]
              )
            : o;
        },
        text: (e, t) =>
          l(
            [op$1.PUSH_CURR_POS],
            A(e.expression, { sp: t.sp + 1, env: p(t.env), action: null }),
            h(e.match || 0, [op$1.IF_NOT_ERROR], l([op$1.POP], [op$1.TEXT]), [
              op$1.NIP
            ])
          ),
        simple_and: (e, t) => f(e.expression, !1, t),
        simple_not: (e, t) => f(e.expression, !0, t),
        optional: (e, t) =>
          l(
            A(e.expression, { sp: t.sp, env: p(t.env), action: null }),
            h(
              -(e.expression.match || 0),
              [op$1.IF_ERROR],
              l([op$1.POP], [op$1.PUSH_NULL]),
              []
            )
          ),
        zero_or_more(e, t) {
          const r = A(e.expression, {
            sp: t.sp + 1,
            env: p(t.env),
            action: null
          });
          return l([op$1.PUSH_EMPTY_ARRAY], r, y(r), [op$1.POP]);
        },
        one_or_more(e, t) {
          const r = A(e.expression, {
            sp: t.sp + 1,
            env: p(t.env),
            action: null
          });
          return l(
            [op$1.PUSH_EMPTY_ARRAY],
            r,
            h(
              e.expression.match || 0,
              [op$1.IF_NOT_ERROR],
              l(y(r), [op$1.POP]),
              l([op$1.POP], [op$1.POP], [op$1.PUSH_FAILED])
            )
          );
        },
        repeated(e, t) {
          const r = e.min ? e.min : e.max,
            s = 'constant' !== r.type || r.value > 0,
            i = 'constant' !== e.max.type && null !== e.max.value,
            n = s ? 2 : 1,
            a = e.min
              ? g(e.min, t.env, t.sp, 2 + ('function' === e.max.type ? 1 : 0))
              : { pre: [], post: [], sp: t.sp },
            o = g(e.max, t.env, a.sp, n),
            c = A(e.expression, { sp: o.sp + n, env: p(t.env), action: null }),
            u =
              null !== e.delimiter
                ? A(e.expression, {
                    sp: o.sp + n + 1,
                    env: p(t.env),
                    action: null
                  })
                : c,
            d = (function (e, t, r, s, i) {
              return e
                ? l(
                    [op$1.PUSH_CURR_POS],
                    A(e, { sp: s.sp + i + 1, env: p(s.env), action: null }),
                    h(
                      e.match || 0,
                      [op$1.IF_NOT_ERROR],
                      l(
                        [op$1.POP],
                        r,
                        h(
                          -t,
                          [op$1.IF_ERROR],
                          [op$1.POP, op$1.POP_CURR_POS, op$1.PUSH_FAILED],
                          [op$1.NIP]
                        )
                      ),
                      [op$1.NIP]
                    )
                  )
                : r;
            })(e.delimiter, e.expression.match || 0, u, t, n),
            f = x(d, e.max),
            m = i ? x(c, e.max) : c,
            E = l(
              s ? [op$1.PUSH_CURR_POS] : [],
              [op$1.PUSH_EMPTY_ARRAY],
              m,
              y(f),
              [op$1.POP]
            );
          return l(
            a.pre,
            o.pre,
            s
              ? (function (e, t) {
                  const r =
                    'constant' === t.type
                      ? [op$1.IF_LT, t.value]
                      : [op$1.IF_LT_DYNAMIC, t.sp || 0];
                  return l(
                    e,
                    h(
                      SOMETIMES_MATCH,
                      r,
                      [op$1.POP, op$1.POP_CURR_POS, op$1.PUSH_FAILED],
                      [op$1.NIP]
                    )
                  );
                })(E, r)
              : E,
            o.post,
            a.post
          );
        },
        group: (e, t) =>
          A(e.expression, { sp: t.sp, env: p(t.env), action: null }),
        semantic_and: (e, t) => m(e, !1, t),
        semantic_not: (e, t) => m(e, !0, t),
        rule_ref: t => [op$1.RULE, asts$6.indexOfRule(e, t.name)],
        library_ref: e => [op$1.LIBRARY_RULE, e.libraryNumber, n.add(e.name)],
        literal(e) {
          if (e.value.length > 0) {
            const t = e.match || 0,
              s =
                t === SOMETIMES_MATCH || (t === ALWAYS_MATCH && !e.ignoreCase)
                  ? r.add(e.ignoreCase ? e.value.toLowerCase() : e.value)
                  : -1,
              n =
                t !== ALWAYS_MATCH
                  ? i.add({
                      type: 'literal',
                      value: e.value,
                      ignoreCase: e.ignoreCase
                    })
                  : -1;
            return h(
              t,
              e.ignoreCase ? [op$1.MATCH_STRING_IC, s] : [op$1.MATCH_STRING, s],
              e.ignoreCase
                ? [op$1.ACCEPT_N, e.value.length]
                : [op$1.ACCEPT_STRING, s],
              [op$1.FAIL, n]
            );
          }
          return [op$1.PUSH_EMPTY_STRING];
        },
        class(e) {
          const t = e.match || 0,
            r = t === SOMETIMES_MATCH ? s.add(e) : -1,
            n =
              t !== ALWAYS_MATCH
                ? i.add({
                    type: 'class',
                    value: e.parts,
                    inverted: e.inverted,
                    ignoreCase: e.ignoreCase
                  })
                : -1;
          return h(
            t,
            [op$1.MATCH_CHAR_CLASS, r],
            [op$1.ACCEPT_N, 1],
            [op$1.FAIL, n]
          );
        },
        any(e) {
          const t = e.match || 0,
            r = t !== ALWAYS_MATCH ? i.add({ type: 'any' }) : -1;
          return h(t, [op$1.MATCH_ANY], [op$1.ACCEPT_N, 1], [op$1.FAIL, r]);
        }
      }),
      t &&
        'source-and-map' === t.output &&
        Object.keys(E).forEach(e => {
          const t = E[e];
          E[e] = function (e, ...r) {
            const s = t(e, ...r);
            return void 0 !== s && e.location
              ? l([op$1.SOURCE_MAP_PUSH, u(e.location)], s, [
                  op$1.SOURCE_MAP_POP
                ])
              : s;
          };
        }),
      visitor$9.build(E));
    var E;
    A(e);
  }
  var generateBytecode_1 = generateBytecode$1,
    sourceMap = {},
    sourceMapGenerator = {},
    base64Vlq = {},
    base64$3 = {};
  const intToCharMap =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'.split(
      ''
    );
  base64$3.encode = function (e) {
    if (0 <= e && e < intToCharMap.length) return intToCharMap[e];
    throw new TypeError('Must be between 0 and 63: ' + e);
  };
  const base64$2 = base64$3,
    VLQ_BASE_SHIFT = 5,
    VLQ_BASE = 1 << VLQ_BASE_SHIFT,
    VLQ_BASE_MASK = VLQ_BASE - 1,
    VLQ_CONTINUATION_BIT = VLQ_BASE;
  function toVLQSigned(e) {
    return e < 0 ? 1 + (-e << 1) : 0 + (e << 1);
  }
  base64Vlq.encode = function (e) {
    let t,
      r = '',
      s = toVLQSigned(e);
    do {
      (t = s & VLQ_BASE_MASK),
        (s >>>= VLQ_BASE_SHIFT),
        s > 0 && (t |= VLQ_CONTINUATION_BIT),
        (r += base64$2.encode(t));
    } while (s > 0);
    return r;
  };
  var util$3 = {};
  function getArg(e, t, r) {
    if (t in e) return e[t];
    if (3 === arguments.length) return r;
    throw new Error('"' + t + '" is a required argument.');
  }
  util$3.getArg = getArg;
  const supportsNullProto = !('__proto__' in Object.create(null));
  function identity(e) {
    return e;
  }
  function toSetString(e) {
    return isProtoString(e) ? '$' + e : e;
  }
  function fromSetString(e) {
    return isProtoString(e) ? e.slice(1) : e;
  }
  function isProtoString(e) {
    if (!e) return !1;
    const t = e.length;
    if (t < 9) return !1;
    if (
      95 !== e.charCodeAt(t - 1) ||
      95 !== e.charCodeAt(t - 2) ||
      111 !== e.charCodeAt(t - 3) ||
      116 !== e.charCodeAt(t - 4) ||
      111 !== e.charCodeAt(t - 5) ||
      114 !== e.charCodeAt(t - 6) ||
      112 !== e.charCodeAt(t - 7) ||
      95 !== e.charCodeAt(t - 8) ||
      95 !== e.charCodeAt(t - 9)
    )
      return !1;
    for (let r = t - 10; r >= 0; r--) if (36 !== e.charCodeAt(r)) return !1;
    return !0;
  }
  function strcmp(e, t) {
    return e === t ? 0 : null === e ? 1 : null === t ? -1 : e > t ? 1 : -1;
  }
  function compareByGeneratedPositionsInflated(e, t) {
    let r = e.generatedLine - t.generatedLine;
    return 0 !== r
      ? r
      : ((r = e.generatedColumn - t.generatedColumn),
        0 !== r
          ? r
          : ((r = strcmp(e.source, t.source)),
            0 !== r
              ? r
              : ((r = e.originalLine - t.originalLine),
                0 !== r
                  ? r
                  : ((r = e.originalColumn - t.originalColumn),
                    0 !== r ? r : strcmp(e.name, t.name)))));
  }
  (util$3.toSetString = supportsNullProto ? identity : toSetString),
    (util$3.fromSetString = supportsNullProto ? identity : fromSetString),
    (util$3.compareByGeneratedPositionsInflated =
      compareByGeneratedPositionsInflated);
  const PROTOCOL = 'http:',
    PROTOCOL_AND_HOST = `${PROTOCOL}//host`;
  function createSafeHandler(e) {
    return t => {
      const r = getURLType(t),
        s = buildSafeBase(t),
        i = new URL(t, s);
      e(i);
      const n = i.toString();
      return 'absolute' === r
        ? n
        : 'scheme-relative' === r
        ? n.slice(PROTOCOL.length)
        : 'path-absolute' === r
        ? n.slice(PROTOCOL_AND_HOST.length)
        : computeRelativeURL(s, n);
    };
  }
  function withBase(e, t) {
    return new URL(e, t).toString();
  }
  function buildUniqueSegment(e, t) {
    let r = 0;
    for (;;) {
      const s = e + r++;
      if (-1 === t.indexOf(s)) return s;
    }
  }
  function buildSafeBase(e) {
    const t = e.split('..').length - 1,
      r = buildUniqueSegment('p', e);
    let s = `${PROTOCOL_AND_HOST}/`;
    for (let e = 0; e < t; e++) s += `${r}/`;
    return s;
  }
  const ABSOLUTE_SCHEME = /^[A-Za-z0-9\+\-\.]+:/;
  function getURLType(e) {
    return '/' === e[0]
      ? '/' === e[1]
        ? 'scheme-relative'
        : 'path-absolute'
      : ABSOLUTE_SCHEME.test(e)
      ? 'absolute'
      : 'path-relative';
  }
  function computeRelativeURL(e, t) {
    'string' == typeof e && (e = new URL(e)),
      'string' == typeof t && (t = new URL(t));
    const r = t.pathname.split('/'),
      s = e.pathname.split('/');
    for (
      s.length > 0 && !s[s.length - 1] && s.pop();
      r.length > 0 && s.length > 0 && r[0] === s[0];

    )
      r.shift(), s.shift();
    return (
      s
        .map(() => '..')
        .concat(r)
        .join('/') +
      t.search +
      t.hash
    );
  }
  const ensureDirectory = createSafeHandler(e => {
      e.pathname = e.pathname.replace(/\/?$/, '/');
    }),
    normalize = createSafeHandler(e => {});
  function join(e, t) {
    const r = getURLType(t),
      s = getURLType(e);
    if (((e = ensureDirectory(e)), 'absolute' === r))
      return withBase(t, void 0);
    if ('absolute' === s) return withBase(t, e);
    if ('scheme-relative' === r) return normalize(t);
    if ('scheme-relative' === s)
      return withBase(t, withBase(e, PROTOCOL_AND_HOST)).slice(PROTOCOL.length);
    if ('path-absolute' === r) return normalize(t);
    if ('path-absolute' === s)
      return withBase(t, withBase(e, PROTOCOL_AND_HOST)).slice(
        PROTOCOL_AND_HOST.length
      );
    const i = buildSafeBase(t + e);
    return computeRelativeURL(i, withBase(t, withBase(e, i)));
  }
  function relative(e, t) {
    const r = relativeIfPossible(e, t);
    return 'string' == typeof r ? r : normalize(t);
  }
  function relativeIfPossible(e, t) {
    if (getURLType(e) !== getURLType(t)) return null;
    const r = buildSafeBase(e + t),
      s = new URL(e, r),
      i = new URL(t, r);
    try {
      new URL('', i.toString());
    } catch (e) {
      return null;
    }
    return i.protocol !== s.protocol ||
      i.user !== s.user ||
      i.password !== s.password ||
      i.hostname !== s.hostname ||
      i.port !== s.port
      ? null
      : computeRelativeURL(s, i);
  }
  (util$3.normalize = normalize),
    (util$3.join = join),
    (util$3.relative = relative);
  var arraySet = {};
  class ArraySet$1 {
    constructor() {
      (this._array = []), (this._set = new Map());
    }
    static fromArray(e, t) {
      const r = new ArraySet$1();
      for (let s = 0, i = e.length; s < i; s++) r.add(e[s], t);
      return r;
    }
    size() {
      return this._set.size;
    }
    add(e, t) {
      const r = this.has(e),
        s = this._array.length;
      (r && !t) || this._array.push(e), r || this._set.set(e, s);
    }
    has(e) {
      return this._set.has(e);
    }
    indexOf(e) {
      const t = this._set.get(e);
      if (t >= 0) return t;
      throw new Error('"' + e + '" is not in the set.');
    }
    at(e) {
      if (e >= 0 && e < this._array.length) return this._array[e];
      throw new Error('No element indexed by ' + e);
    }
    toArray() {
      return this._array.slice();
    }
  }
  arraySet.ArraySet = ArraySet$1;
  var mappingList = {};
  const util$2 = util$3;
  function generatedPositionAfter(e, t) {
    const r = e.generatedLine,
      s = t.generatedLine,
      i = e.generatedColumn,
      n = t.generatedColumn;
    return (
      s > r ||
      (s == r && n >= i) ||
      util$2.compareByGeneratedPositionsInflated(e, t) <= 0
    );
  }
  class MappingList$1 {
    constructor() {
      (this._array = []),
        (this._sorted = !0),
        (this._last = { generatedLine: -1, generatedColumn: 0 });
    }
    unsortedForEach(e, t) {
      this._array.forEach(e, t);
    }
    add(e) {
      generatedPositionAfter(this._last, e)
        ? ((this._last = e), this._array.push(e))
        : ((this._sorted = !1), this._array.push(e));
    }
    toArray() {
      return (
        this._sorted ||
          (this._array.sort(util$2.compareByGeneratedPositionsInflated),
          (this._sorted = !0)),
        this._array
      );
    }
  }
  mappingList.MappingList = MappingList$1;
  const base64VLQ = base64Vlq,
    util$1 = util$3,
    ArraySet = arraySet.ArraySet,
    MappingList = mappingList.MappingList;
  class SourceMapGenerator$1 {
    constructor(e) {
      e || (e = {}),
        (this._file = util$1.getArg(e, 'file', null)),
        (this._sourceRoot = util$1.getArg(e, 'sourceRoot', null)),
        (this._skipValidation = util$1.getArg(e, 'skipValidation', !1)),
        (this._sources = new ArraySet()),
        (this._names = new ArraySet()),
        (this._mappings = new MappingList()),
        (this._sourcesContents = null);
    }
    static fromSourceMap(e) {
      const t = e.sourceRoot,
        r = new SourceMapGenerator$1({ file: e.file, sourceRoot: t });
      return (
        e.eachMapping(function (e) {
          const s = {
            generated: { line: e.generatedLine, column: e.generatedColumn }
          };
          null != e.source &&
            ((s.source = e.source),
            null != t && (s.source = util$1.relative(t, s.source)),
            (s.original = { line: e.originalLine, column: e.originalColumn }),
            null != e.name && (s.name = e.name)),
            r.addMapping(s);
        }),
        e.sources.forEach(function (s) {
          let i = s;
          null != t && (i = util$1.relative(t, s)),
            r._sources.has(i) || r._sources.add(i);
          const n = e.sourceContentFor(s);
          null != n && r.setSourceContent(s, n);
        }),
        r
      );
    }
    addMapping(e) {
      const t = util$1.getArg(e, 'generated'),
        r = util$1.getArg(e, 'original', null);
      let s = util$1.getArg(e, 'source', null),
        i = util$1.getArg(e, 'name', null);
      this._skipValidation || this._validateMapping(t, r, s, i),
        null != s &&
          ((s = String(s)), this._sources.has(s) || this._sources.add(s)),
        null != i &&
          ((i = String(i)), this._names.has(i) || this._names.add(i)),
        this._mappings.add({
          generatedLine: t.line,
          generatedColumn: t.column,
          originalLine: r && r.line,
          originalColumn: r && r.column,
          source: s,
          name: i
        });
    }
    setSourceContent(e, t) {
      let r = e;
      null != this._sourceRoot && (r = util$1.relative(this._sourceRoot, r)),
        null != t
          ? (this._sourcesContents ||
              (this._sourcesContents = Object.create(null)),
            (this._sourcesContents[util$1.toSetString(r)] = t))
          : this._sourcesContents &&
            (delete this._sourcesContents[util$1.toSetString(r)],
            0 === Object.keys(this._sourcesContents).length &&
              (this._sourcesContents = null));
    }
    applySourceMap(e, t, r) {
      let s = t;
      if (null == t) {
        if (null == e.file)
          throw new Error(
            'SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map\'s "file" property. Both were omitted.'
          );
        s = e.file;
      }
      const i = this._sourceRoot;
      null != i && (s = util$1.relative(i, s));
      const n =
          this._mappings.toArray().length > 0 ? new ArraySet() : this._sources,
        a = new ArraySet();
      this._mappings.unsortedForEach(function (t) {
        if (t.source === s && null != t.originalLine) {
          const s = e.originalPositionFor({
            line: t.originalLine,
            column: t.originalColumn
          });
          null != s.source &&
            ((t.source = s.source),
            null != r && (t.source = util$1.join(r, t.source)),
            null != i && (t.source = util$1.relative(i, t.source)),
            (t.originalLine = s.line),
            (t.originalColumn = s.column),
            null != s.name && (t.name = s.name));
        }
        const o = t.source;
        null == o || n.has(o) || n.add(o);
        const c = t.name;
        null == c || a.has(c) || a.add(c);
      }, this),
        (this._sources = n),
        (this._names = a),
        e.sources.forEach(function (t) {
          const s = e.sourceContentFor(t);
          null != s &&
            (null != r && (t = util$1.join(r, t)),
            null != i && (t = util$1.relative(i, t)),
            this.setSourceContent(t, s));
        }, this);
    }
    _validateMapping(e, t, r, s) {
      if (t && 'number' != typeof t.line && 'number' != typeof t.column)
        throw new Error(
          'original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values.'
        );
      if (
        e &&
        'line' in e &&
        'column' in e &&
        e.line > 0 &&
        e.column >= 0 &&
        !t &&
        !r &&
        !s
      );
      else if (
        !(
          e &&
          'line' in e &&
          'column' in e &&
          t &&
          'line' in t &&
          'column' in t &&
          e.line > 0 &&
          e.column >= 0 &&
          t.line > 0 &&
          t.column >= 0 &&
          r
        )
      )
        throw new Error(
          'Invalid mapping: ' +
            JSON.stringify({ generated: e, source: r, original: t, name: s })
        );
    }
    _serializeMappings() {
      let e,
        t,
        r,
        s,
        i = 0,
        n = 1,
        a = 0,
        o = 0,
        c = 0,
        u = 0,
        p = '';
      const l = this._mappings.toArray();
      for (let h = 0, d = l.length; h < d; h++) {
        if (((t = l[h]), (e = ''), t.generatedLine !== n))
          for (i = 0; t.generatedLine !== n; ) (e += ';'), n++;
        else if (h > 0) {
          if (!util$1.compareByGeneratedPositionsInflated(t, l[h - 1]))
            continue;
          e += ',';
        }
        (e += base64VLQ.encode(t.generatedColumn - i)),
          (i = t.generatedColumn),
          null != t.source &&
            ((s = this._sources.indexOf(t.source)),
            (e += base64VLQ.encode(s - u)),
            (u = s),
            (e += base64VLQ.encode(t.originalLine - 1 - o)),
            (o = t.originalLine - 1),
            (e += base64VLQ.encode(t.originalColumn - a)),
            (a = t.originalColumn),
            null != t.name &&
              ((r = this._names.indexOf(t.name)),
              (e += base64VLQ.encode(r - c)),
              (c = r))),
          (p += e);
      }
      return p;
    }
    _generateSourcesContent(e, t) {
      return e.map(function (e) {
        if (!this._sourcesContents) return null;
        null != t && (e = util$1.relative(t, e));
        const r = util$1.toSetString(e);
        return Object.prototype.hasOwnProperty.call(this._sourcesContents, r)
          ? this._sourcesContents[r]
          : null;
      }, this);
    }
    toJSON() {
      const e = {
        version: this._version,
        sources: this._sources.toArray(),
        names: this._names.toArray(),
        mappings: this._serializeMappings()
      };
      return (
        null != this._file && (e.file = this._file),
        null != this._sourceRoot && (e.sourceRoot = this._sourceRoot),
        this._sourcesContents &&
          (e.sourcesContent = this._generateSourcesContent(
            e.sources,
            e.sourceRoot
          )),
        e
      );
    }
    toString() {
      return JSON.stringify(this.toJSON());
    }
  }
  (SourceMapGenerator$1.prototype._version = 3),
    (sourceMapGenerator.SourceMapGenerator = SourceMapGenerator$1);
  var sourceNode = {};
  const SourceMapGenerator = sourceMapGenerator.SourceMapGenerator,
    util = util$3,
    REGEX_NEWLINE = /(\r?\n)/,
    NEWLINE_CODE = 10,
    isSourceNode = '$$$isSourceNode$$$';
  class SourceNode$2 {
    constructor(e, t, r, s, i) {
      (this.children = []),
        (this.sourceContents = {}),
        (this.line = null == e ? null : e),
        (this.column = null == t ? null : t),
        (this.source = null == r ? null : r),
        (this.name = null == i ? null : i),
        (this[isSourceNode] = !0),
        null != s && this.add(s);
    }
    static fromStringWithSourceMap(e, t, r) {
      const s = new SourceNode$2(),
        i = e.split(REGEX_NEWLINE);
      let n = 0;
      const a = function () {
        return e() + (e() || '');
        function e() {
          return n < i.length ? i[n++] : void 0;
        }
      };
      let o,
        c = 1,
        u = 0,
        p = null;
      return (
        t.eachMapping(function (e) {
          if (null !== p) {
            if (!(c < e.generatedLine)) {
              o = i[n] || '';
              const t = o.substr(0, e.generatedColumn - u);
              return (
                (i[n] = o.substr(e.generatedColumn - u)),
                (u = e.generatedColumn),
                l(p, t),
                void (p = e)
              );
            }
            l(p, a()), c++, (u = 0);
          }
          for (; c < e.generatedLine; ) s.add(a()), c++;
          u < e.generatedColumn &&
            ((o = i[n] || ''),
            s.add(o.substr(0, e.generatedColumn)),
            (i[n] = o.substr(e.generatedColumn)),
            (u = e.generatedColumn)),
            (p = e);
        }, this),
        n < i.length && (p && l(p, a()), s.add(i.splice(n).join(''))),
        t.sources.forEach(function (e) {
          const i = t.sourceContentFor(e);
          null != i &&
            (null != r && (e = util.join(r, e)), s.setSourceContent(e, i));
        }),
        s
      );
      function l(e, t) {
        if (null === e || void 0 === e.source) s.add(t);
        else {
          const i = r ? util.join(r, e.source) : e.source;
          s.add(
            new SourceNode$2(e.originalLine, e.originalColumn, i, t, e.name)
          );
        }
      }
    }
    add(e) {
      if (Array.isArray(e))
        e.forEach(function (e) {
          this.add(e);
        }, this);
      else {
        if (!e[isSourceNode] && 'string' != typeof e)
          throw new TypeError(
            'Expected a SourceNode, string, or an array of SourceNodes and strings. Got ' +
              e
          );
        e && this.children.push(e);
      }
      return this;
    }
    prepend(e) {
      if (Array.isArray(e))
        for (let t = e.length - 1; t >= 0; t--) this.prepend(e[t]);
      else {
        if (!e[isSourceNode] && 'string' != typeof e)
          throw new TypeError(
            'Expected a SourceNode, string, or an array of SourceNodes and strings. Got ' +
              e
          );
        this.children.unshift(e);
      }
      return this;
    }
    walk(e) {
      let t;
      for (let r = 0, s = this.children.length; r < s; r++)
        (t = this.children[r]),
          t[isSourceNode]
            ? t.walk(e)
            : '' !== t &&
              e(t, {
                source: this.source,
                line: this.line,
                column: this.column,
                name: this.name
              });
    }
    join(e) {
      let t, r;
      const s = this.children.length;
      if (s > 0) {
        for (t = [], r = 0; r < s - 1; r++) t.push(this.children[r]), t.push(e);
        t.push(this.children[r]), (this.children = t);
      }
      return this;
    }
    replaceRight(e, t) {
      const r = this.children[this.children.length - 1];
      return (
        r[isSourceNode]
          ? r.replaceRight(e, t)
          : 'string' == typeof r
          ? (this.children[this.children.length - 1] = r.replace(e, t))
          : this.children.push(''.replace(e, t)),
        this
      );
    }
    setSourceContent(e, t) {
      this.sourceContents[util.toSetString(e)] = t;
    }
    walkSourceContents(e) {
      for (let t = 0, r = this.children.length; t < r; t++)
        this.children[t][isSourceNode] &&
          this.children[t].walkSourceContents(e);
      const t = Object.keys(this.sourceContents);
      for (let r = 0, s = t.length; r < s; r++)
        e(util.fromSetString(t[r]), this.sourceContents[t[r]]);
    }
    toString() {
      let e = '';
      return (
        this.walk(function (t) {
          e += t;
        }),
        e
      );
    }
    toStringWithSourceMap(e) {
      const t = { code: '', line: 1, column: 0 },
        r = new SourceMapGenerator(e);
      let s = !1,
        i = null,
        n = null,
        a = null,
        o = null;
      return (
        this.walk(function (e, c) {
          (t.code += e),
            null !== c.source && null !== c.line && null !== c.column
              ? ((i === c.source &&
                  n === c.line &&
                  a === c.column &&
                  o === c.name) ||
                  r.addMapping({
                    source: c.source,
                    original: { line: c.line, column: c.column },
                    generated: { line: t.line, column: t.column },
                    name: c.name
                  }),
                (i = c.source),
                (n = c.line),
                (a = c.column),
                (o = c.name),
                (s = !0))
              : s &&
                (r.addMapping({
                  generated: { line: t.line, column: t.column }
                }),
                (i = null),
                (s = !1));
          for (let n = 0, a = e.length; n < a; n++)
            e.charCodeAt(n) === NEWLINE_CODE
              ? (t.line++,
                (t.column = 0),
                n + 1 === a
                  ? ((i = null), (s = !1))
                  : s &&
                    r.addMapping({
                      source: c.source,
                      original: { line: c.line, column: c.column },
                      generated: { line: t.line, column: t.column },
                      name: c.name
                    }))
              : t.column++;
        }),
        this.walkSourceContents(function (e, t) {
          r.setSourceContent(e, t);
        }),
        { code: t.code, map: r }
      );
    }
  }
  (sourceNode.SourceNode = SourceNode$2),
    (sourceMap.SourceMapGenerator = sourceMapGenerator.SourceMapGenerator),
    (sourceMap.SourceNode = sourceNode.SourceNode);
  const { SourceNode: SourceNode$1 } = sourceMap,
    GrammarLocation$2 = grammarLocation;
  class Stack$1 {
    constructor(e, t, r, s) {
      (this.sp = -1),
        (this.maxSp = -1),
        (this.varName = t),
        (this.ruleName = e),
        (this.type = r),
        (this.bytecode = s),
        (this.labels = {}),
        (this.sourceMapStack = []);
    }
    name(e) {
      if (e < 0)
        throw new RangeError(
          `Rule '${this.ruleName}': The variable stack underflow: attempt to use a variable '${this.varName}<x>' at an index ${e}.\nBytecode: ${this.bytecode}`
        );
      return this.varName + e;
    }
    static sourceNode(e, t, r) {
      const s = GrammarLocation$2.offsetStart(e);
      return new SourceNode$1(
        s.line,
        s.column ? s.column - 1 : null,
        String(e.source),
        t,
        r
      );
    }
    push(e) {
      ++this.sp > this.maxSp && (this.maxSp = this.sp);
      const t = this.labels[this.sp],
        r = [this.name(this.sp), ' = ', e, ';'];
      if (t) {
        if (this.sourceMapStack.length) {
          const e = Stack$1.sourceNode(t.location, r.splice(0, 2), t.label),
            { parts: s, location: i } = this.sourceMapPopInternal(),
            n =
              i.start.offset < t.location.end.offset
                ? { start: t.location.end, end: i.end, source: i.source }
                : i,
            a = Stack$1.sourceNode(n, r.concat('\n'));
          return (
            this.sourceMapStack.push([s, s.length + 1, i]),
            new SourceNode$1(null, null, t.location.source, [e, a])
          );
        }
        return Stack$1.sourceNode(t.location, r.concat('\n'));
      }
      return r.join('');
    }
    pop(e) {
      return void 0 !== e
        ? ((this.sp -= e),
          Array.from({ length: e }, (e, t) => this.name(this.sp + 1 + t)))
        : this.name(this.sp--);
    }
    top() {
      return this.name(this.sp);
    }
    index(e) {
      if (e < 0)
        throw new RangeError(
          `Rule '${this.ruleName}': The variable stack overflow: attempt to get a variable at a negative index ${e}.\nBytecode: ${this.bytecode}`
        );
      return this.name(this.sp - e);
    }
    result() {
      if (this.maxSp < 0)
        throw new RangeError(
          `Rule '${this.ruleName}': The variable stack is empty, can't get the result.\nBytecode: ${this.bytecode}`
        );
      return this.name(0);
    }
    defines() {
      return this.maxSp < 0
        ? ''
        : this.type +
            ' ' +
            Array.from({ length: this.maxSp + 1 }, (e, t) => this.name(t)).join(
              ', '
            ) +
            ';';
    }
    checkedIf(e, t, r) {
      const s = this.sp,
        i = t();
      if (!r) return [i];
      const n = this.sp;
      this.sp = s;
      const a = r();
      if (n !== this.sp)
        throw new Error(
          "Rule '" +
            this.ruleName +
            "', position " +
            e +
            ": Branches of a condition can't move the stack pointer differently (before: " +
            s +
            ', after then: ' +
            n +
            ', after else: ' +
            this.sp +
            '). Bytecode: ' +
            this.bytecode
        );
      return [i, a];
    }
    checkedLoop(e, t) {
      const r = this.sp,
        s = t();
      if (r !== this.sp)
        throw new Error(
          "Rule '" +
            this.ruleName +
            "', position " +
            e +
            ": Body of a loop can't move the stack pointer (before: " +
            r +
            ', after: ' +
            this.sp +
            '). Bytecode: ' +
            this.bytecode
        );
      return s;
    }
    sourceMapPush(e, t) {
      if (this.sourceMapStack.length) {
        const e = this.sourceMapStack[this.sourceMapStack.length - 1];
        e[2].start.offset === t.start.offset &&
          e[2].end.offset > t.end.offset &&
          (e[2] = { start: t.end, end: e[2].end, source: e[2].source });
      }
      this.sourceMapStack.push([e, e.length, t]);
    }
    sourceMapPopInternal() {
      const e = this.sourceMapStack.pop();
      if (!e)
        throw new RangeError(
          `Rule '${this.ruleName}': Attempting to pop an empty source map stack.\nBytecode: ${this.bytecode}`
        );
      const [t, r, s] = e,
        i = t.splice(r).map(e => (e instanceof SourceNode$1 ? e : e + '\n'));
      if (i.length) {
        const e = GrammarLocation$2.offsetStart(s);
        t.push(new SourceNode$1(e.line, e.column - 1, String(s.source), i));
      }
      return { parts: t, location: s };
    }
    sourceMapPop(e) {
      const { location: t } = this.sourceMapPopInternal();
      if (
        this.sourceMapStack.length &&
        t.end.offset <
          this.sourceMapStack[this.sourceMapStack.length - 1][2].end.offset
      ) {
        const { parts: r, location: s } = this.sourceMapPopInternal(),
          i =
            s.start.offset < t.end.offset
              ? { start: t.end, end: s.end, source: s.source }
              : s;
        this.sourceMapStack.push([r, r.length + (e || 0), i]);
      }
    }
  }
  var stack = Stack$1,
    version = '4.0.3',
    utils = {};
  function hex(e) {
    return e.charCodeAt(0).toString(16).toUpperCase();
  }
  function stringEscape$1(e) {
    return e
      .replace(/\\/g, '\\\\')
      .replace(/"/g, '\\"')
      .replace(/\0/g, '\\0')
      .replace(/\x08/g, '\\b')
      .replace(/\t/g, '\\t')
      .replace(/\n/g, '\\n')
      .replace(/\v/g, '\\v')
      .replace(/\f/g, '\\f')
      .replace(/\r/g, '\\r')
      .replace(/[\x00-\x0F]/g, e => '\\x0' + hex(e))
      .replace(/[\x10-\x1F\x7F-\xFF]/g, e => '\\x' + hex(e))
      .replace(/[\u0100-\u0FFF]/g, e => '\\u0' + hex(e))
      .replace(/[\u1000-\uFFFF]/g, e => '\\u' + hex(e));
  }
  function regexpClassEscape$1(e) {
    return e
      .replace(/\\/g, '\\\\')
      .replace(/\//g, '\\/')
      .replace(/]/g, '\\]')
      .replace(/\^/g, '\\^')
      .replace(/-/g, '\\-')
      .replace(/\0/g, '\\0')
      .replace(/\x08/g, '\\b')
      .replace(/\t/g, '\\t')
      .replace(/\n/g, '\\n')
      .replace(/\v/g, '\\v')
      .replace(/\f/g, '\\f')
      .replace(/\r/g, '\\r')
      .replace(/[\x00-\x0F]/g, e => '\\x0' + hex(e))
      .replace(/[\x10-\x1F\x7F-\xFF]/g, e => '\\x' + hex(e))
      .replace(/[\u0100-\u0FFF]/g, e => '\\u0' + hex(e))
      .replace(/[\u1000-\uFFFF]/g, e => '\\u' + hex(e));
  }
  function base64$1(e) {
    const t =
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',
      r = e.length % 3,
      s = e.length - r;
    let i = '';
    for (let r = 0; r < s; r += 3)
      (i += t[e[r] >> 2]),
        (i += t[((3 & e[r]) << 4) | (e[r + 1] >> 4)]),
        (i += t[((15 & e[r + 1]) << 2) | (e[r + 2] >> 6)]),
        (i += t[63 & e[r + 2]]);
    return (
      1 === r
        ? ((i += t[e[s] >> 2]), (i += t[(3 & e[s]) << 4]), (i += '=='))
        : 2 === r &&
          ((i += t[e[s] >> 2]),
          (i += t[((3 & e[s]) << 4) | (e[s + 1] >> 4)]),
          (i += t[(15 & e[s + 1]) << 2]),
          (i += '=')),
      i
    );
  }
  (utils.hex = hex),
    (utils.stringEscape = stringEscape$1),
    (utils.regexpClassEscape = regexpClassEscape$1),
    (utils.base64 = base64$1);
  const OPS_TO_PREFIXED_TYPES = {
      $: 'text',
      '&': 'simple_and',
      '!': 'simple_not'
    },
    OPS_TO_SUFFIXED_TYPES = {
      '?': 'optional',
      '*': 'zero_or_more',
      '+': 'one_or_more'
    },
    OPS_TO_SEMANTIC_PREDICATE_TYPES = {
      '&': 'semantic_and',
      '!': 'semantic_not'
    };
  function peg$subclass(e, t) {
    function r() {
      this.constructor = e;
    }
    (r.prototype = t.prototype), (e.prototype = new r());
  }
  function peg$SyntaxError(e, t, r, s) {
    var i = Error.call(this, e);
    return (
      Object.setPrototypeOf &&
        Object.setPrototypeOf(i, peg$SyntaxError.prototype),
      (i.expected = t),
      (i.found = r),
      (i.location = s),
      (i.name = 'SyntaxError'),
      i
    );
  }
  function peg$padEnd(e, t, r) {
    return (
      (r = r || ' '),
      e.length > t ? e : ((t -= e.length), e + (r += r.repeat(t)).slice(0, t))
    );
  }
  function peg$parse(e, t) {
    var r,
      s = {},
      i = (t = void 0 !== t ? t : {}).grammarSource,
      n = {
        Grammar: Dr,
        ImportsAndSource: function () {
          var e, t, r;
          return (e = Pr), (t = Mr()), (r = Fr()), (br = e), (e = At(t, r));
        }
      },
      a = Dr,
      o = 'import',
      c = ';',
      u = ',',
      p = '*',
      l = 'as',
      h = '{',
      d = '}',
      f = 'from',
      m = '=',
      y = '/',
      g = '@',
      x = ':',
      A = '|',
      E = '..',
      P = '(',
      b = ')',
      v = '.',
      S = '\n',
      T = '\r\n',
      C = '/*',
      w = '*/',
      _ = '//',
      I = '\\',
      k = 'i',
      N = '"',
      L = "'",
      O = '[',
      R = '^',
      D = ']',
      F = '-',
      M = '0',
      $ = 'b',
      B = 'f',
      H = 'n',
      U = 'r',
      j = 't',
      K = 'v',
      W = 'x',
      z = 'u',
      V = /^[!$&]/,
      G = /^[*-+?]/,
      q = /^[!&]/,
      X = /^[\t\v-\f \xA0\u1680\u2000-\u200A\u202F\u205F\u3000\uFEFF]/,
      J = /^[\n\r\u2028\u2029]/,
      Y = /^[\r\u2028-\u2029]/,
      Q =
        /^[A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376-\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E-\u066F\u0671-\u06D3\u06D5\u06E5-\u06E6\u06EE-\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4-\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0-\u08B4\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F-\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC-\u09DD\u09DF-\u09E1\u09F0-\u09F1\u0A05-\u0A0A\u0A0F-\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32-\u0A33\u0A35-\u0A36\u0A38-\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2-\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0-\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F-\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32-\u0B33\u0B35-\u0B39\u0B3D\u0B5C-\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99-\u0B9A\u0B9C\u0B9E-\u0B9F\u0BA3-\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60-\u0C61\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0-\u0CE1\u0CF1-\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32-\u0E33\u0E40-\u0E46\u0E81-\u0E82\u0E84\u0E87-\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA-\u0EAB\u0EAD-\u0EB0\u0EB2-\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065-\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE-\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5-\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FD5\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AD\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5-\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40-\uFB41\uFB43-\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/,
      Z =
        /^[$0-9_\u0300-\u036F\u0483-\u0487\u0591-\u05BD\u05BF\u05C1-\u05C2\u05C4-\u05C5\u05C7\u0610-\u061A\u064B-\u0669\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7-\u06E8\u06EA-\u06ED\u06F0-\u06F9\u0711\u0730-\u074A\u07A6-\u07B0\u07C0-\u07C9\u07EB-\u07F3\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0963\u0966-\u096F\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7-\u09C8\u09CB-\u09CD\u09D7\u09E2-\u09E3\u09E6-\u09EF\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47-\u0A48\u0A4B-\u0A4D\u0A51\u0A66-\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2-\u0AE3\u0AE6-\u0AEF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47-\u0B48\u0B4B-\u0B4D\u0B56-\u0B57\u0B62-\u0B63\u0B66-\u0B6F\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55-\u0C56\u0C62-\u0C63\u0C66-\u0C6F\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5-\u0CD6\u0CE2-\u0CE3\u0CE6-\u0CEF\u0D01-\u0D03\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62-\u0D63\u0D66-\u0D6F\u0D82-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2-\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0E50-\u0E59\u0EB1\u0EB4-\u0EB9\u0EBB-\u0EBC\u0EC8-\u0ECD\u0ED0-\u0ED9\u0F18-\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F3F\u0F71-\u0F84\u0F86-\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1040-\u1049\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752-\u1753\u1772-\u1773\u17B4-\u17D3\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u18A9\u1920-\u192B\u1930-\u193B\u1946-\u194F\u19D0-\u19D9\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AB0-\u1ABD\u1B00-\u1B04\u1B34-\u1B44\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BB0-\u1BB9\u1BE6-\u1BF3\u1C24-\u1C37\u1C40-\u1C49\u1C50-\u1C59\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF8-\u1CF9\u1DC0-\u1DF5\u1DFC-\u1DFF\u200C-\u200D\u203F-\u2040\u2054\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099-\u309A\uA620-\uA629\uA66F\uA674-\uA67D\uA69E-\uA69F\uA6F0-\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880-\uA881\uA8B4-\uA8C4\uA8D0-\uA8D9\uA8E0-\uA8F1\uA900-\uA909\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9D0-\uA9D9\uA9E5\uA9F0-\uA9F9\uAA29-\uAA36\uAA43\uAA4C-\uAA4D\uAA50-\uAA59\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7-\uAAB8\uAABE-\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5-\uAAF6\uABE3-\uABEA\uABEC-\uABED\uABF0-\uABF9\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFE33-\uFE34\uFE4D-\uFE4F\uFF10-\uFF19\uFF3F]/,
      ee = /^[\n\r"\\\u2028-\u2029]/,
      te = /^[\n\r'\\\u2028-\u2029]/,
      re = /^[\n\r\\-\]\u2028-\u2029]/,
      se = /^["'\\]/,
      ie = /^[0-9ux]/,
      ne = /^[0-9]/,
      ae = /^[0-9a-f]/i,
      oe = /^[{}]/,
      ce = { type: 'any' },
      ue = Ir('import', !1),
      pe = Ir(';', !1),
      le = Ir(',', !1),
      he = Ir('*', !1),
      de = Ir('as', !1),
      fe = Ir('{', !1),
      me = Ir('}', !1),
      ye = Ir('from', !1),
      ge = Ir('=', !1),
      xe = Ir('/', !1),
      Ae = Ir('@', !1),
      Ee = Ir(':', !1),
      Pe = kr(['!', '$', '&'], !1, !1),
      be = kr([['*', '+'], '?'], !1, !1),
      ve = Ir('|', !1),
      Se = Ir('..', !1),
      Te = Ir('(', !1),
      Ce = Ir(')', !1),
      we = Ir('.', !1),
      _e = kr(['!', '&'], !1, !1),
      Ie = Nr('whitespace'),
      ke = kr(
        [
          '\t',
          ['\v', '\f'],
          ' ',
          ' ',
          ' ',
          [' ', ' '],
          ' ',
          ' ',
          '　',
          '\ufeff'
        ],
        !1,
        !1
      ),
      Ne = kr(['\n', '\r', '\u2028', '\u2029'], !1, !1),
      Le = Nr('end of line'),
      Oe = Ir('\n', !1),
      Re = Ir('\r\n', !1),
      De = kr(['\r', ['\u2028', '\u2029']], !1, !1),
      Fe = Nr('comment'),
      Me = Ir('/*', !1),
      $e = Ir('*/', !1),
      Be = Ir('//', !1),
      He = Nr('identifier'),
      Ue = kr(
        [
          ['A', 'Z'],
          '_',
          ['a', 'z'],
          'ª',
          'µ',
          'º',
          ['À', 'Ö'],
          ['Ø', 'ö'],
          ['ø', 'ˁ'],
          ['ˆ', 'ˑ'],
          ['ˠ', 'ˤ'],
          'ˬ',
          'ˮ',
          ['Ͱ', 'ʹ'],
          ['Ͷ', 'ͷ'],
          ['ͺ', 'ͽ'],
          'Ϳ',
          'Ά',
          ['Έ', 'Ί'],
          'Ό',
          ['Ύ', 'Ρ'],
          ['Σ', 'ϵ'],
          ['Ϸ', 'ҁ'],
          ['Ҋ', 'ԯ'],
          ['Ա', 'Ֆ'],
          'ՙ',
          ['ա', 'և'],
          ['א', 'ת'],
          ['װ', 'ײ'],
          ['ؠ', 'ي'],
          ['ٮ', 'ٯ'],
          ['ٱ', 'ۓ'],
          'ە',
          ['ۥ', 'ۦ'],
          ['ۮ', 'ۯ'],
          ['ۺ', 'ۼ'],
          'ۿ',
          'ܐ',
          ['ܒ', 'ܯ'],
          ['ݍ', 'ޥ'],
          'ޱ',
          ['ߊ', 'ߪ'],
          ['ߴ', 'ߵ'],
          'ߺ',
          ['ࠀ', 'ࠕ'],
          'ࠚ',
          'ࠤ',
          'ࠨ',
          ['ࡀ', 'ࡘ'],
          ['ࢠ', 'ࢴ'],
          ['ऄ', 'ह'],
          'ऽ',
          'ॐ',
          ['क़', 'ॡ'],
          ['ॱ', 'ঀ'],
          ['অ', 'ঌ'],
          ['এ', 'ঐ'],
          ['ও', 'ন'],
          ['প', 'র'],
          'ল',
          ['শ', 'হ'],
          'ঽ',
          'ৎ',
          ['ড়', 'ঢ়'],
          ['য়', 'ৡ'],
          ['ৰ', 'ৱ'],
          ['ਅ', 'ਊ'],
          ['ਏ', 'ਐ'],
          ['ਓ', 'ਨ'],
          ['ਪ', 'ਰ'],
          ['ਲ', 'ਲ਼'],
          ['ਵ', 'ਸ਼'],
          ['ਸ', 'ਹ'],
          ['ਖ਼', 'ੜ'],
          'ਫ਼',
          ['ੲ', 'ੴ'],
          ['અ', 'ઍ'],
          ['એ', 'ઑ'],
          ['ઓ', 'ન'],
          ['પ', 'ર'],
          ['લ', 'ળ'],
          ['વ', 'હ'],
          'ઽ',
          'ૐ',
          ['ૠ', 'ૡ'],
          'ૹ',
          ['ଅ', 'ଌ'],
          ['ଏ', 'ଐ'],
          ['ଓ', 'ନ'],
          ['ପ', 'ର'],
          ['ଲ', 'ଳ'],
          ['ଵ', 'ହ'],
          'ଽ',
          ['ଡ଼', 'ଢ଼'],
          ['ୟ', 'ୡ'],
          'ୱ',
          'ஃ',
          ['அ', 'ஊ'],
          ['எ', 'ஐ'],
          ['ஒ', 'க'],
          ['ங', 'ச'],
          'ஜ',
          ['ஞ', 'ட'],
          ['ண', 'த'],
          ['ந', 'ப'],
          ['ம', 'ஹ'],
          'ௐ',
          ['అ', 'ఌ'],
          ['ఎ', 'ఐ'],
          ['ఒ', 'న'],
          ['ప', 'హ'],
          'ఽ',
          ['ౘ', 'ౚ'],
          ['ౠ', 'ౡ'],
          ['ಅ', 'ಌ'],
          ['ಎ', 'ಐ'],
          ['ಒ', 'ನ'],
          ['ಪ', 'ಳ'],
          ['ವ', 'ಹ'],
          'ಽ',
          'ೞ',
          ['ೠ', 'ೡ'],
          ['ೱ', 'ೲ'],
          ['അ', 'ഌ'],
          ['എ', 'ഐ'],
          ['ഒ', 'ഺ'],
          'ഽ',
          'ൎ',
          ['ൟ', 'ൡ'],
          ['ൺ', 'ൿ'],
          ['අ', 'ඖ'],
          ['ක', 'න'],
          ['ඳ', 'ර'],
          'ල',
          ['ව', 'ෆ'],
          ['ก', 'ะ'],
          ['า', 'ำ'],
          ['เ', 'ๆ'],
          ['ກ', 'ຂ'],
          'ຄ',
          ['ງ', 'ຈ'],
          'ຊ',
          'ຍ',
          ['ດ', 'ທ'],
          ['ນ', 'ຟ'],
          ['ມ', 'ຣ'],
          'ລ',
          'ວ',
          ['ສ', 'ຫ'],
          ['ອ', 'ະ'],
          ['າ', 'ຳ'],
          'ຽ',
          ['ເ', 'ໄ'],
          'ໆ',
          ['ໜ', 'ໟ'],
          'ༀ',
          ['ཀ', 'ཇ'],
          ['ཉ', 'ཬ'],
          ['ྈ', 'ྌ'],
          ['က', 'ဪ'],
          'ဿ',
          ['ၐ', 'ၕ'],
          ['ၚ', 'ၝ'],
          'ၡ',
          ['ၥ', 'ၦ'],
          ['ၮ', 'ၰ'],
          ['ၵ', 'ႁ'],
          'ႎ',
          ['Ⴀ', 'Ⴥ'],
          'Ⴧ',
          'Ⴭ',
          ['ა', 'ჺ'],
          ['ჼ', 'ቈ'],
          ['ቊ', 'ቍ'],
          ['ቐ', 'ቖ'],
          'ቘ',
          ['ቚ', 'ቝ'],
          ['በ', 'ኈ'],
          ['ኊ', 'ኍ'],
          ['ነ', 'ኰ'],
          ['ኲ', 'ኵ'],
          ['ኸ', 'ኾ'],
          'ዀ',
          ['ዂ', 'ዅ'],
          ['ወ', 'ዖ'],
          ['ዘ', 'ጐ'],
          ['ጒ', 'ጕ'],
          ['ጘ', 'ፚ'],
          ['ᎀ', 'ᎏ'],
          ['Ꭰ', 'Ᏽ'],
          ['ᏸ', 'ᏽ'],
          ['ᐁ', 'ᙬ'],
          ['ᙯ', 'ᙿ'],
          ['ᚁ', 'ᚚ'],
          ['ᚠ', 'ᛪ'],
          ['ᛮ', 'ᛸ'],
          ['ᜀ', 'ᜌ'],
          ['ᜎ', 'ᜑ'],
          ['ᜠ', 'ᜱ'],
          ['ᝀ', 'ᝑ'],
          ['ᝠ', 'ᝬ'],
          ['ᝮ', 'ᝰ'],
          ['ក', 'ឳ'],
          'ៗ',
          'ៜ',
          ['ᠠ', 'ᡷ'],
          ['ᢀ', 'ᢨ'],
          'ᢪ',
          ['ᢰ', 'ᣵ'],
          ['ᤀ', 'ᤞ'],
          ['ᥐ', 'ᥭ'],
          ['ᥰ', 'ᥴ'],
          ['ᦀ', 'ᦫ'],
          ['ᦰ', 'ᧉ'],
          ['ᨀ', 'ᨖ'],
          ['ᨠ', 'ᩔ'],
          'ᪧ',
          ['ᬅ', 'ᬳ'],
          ['ᭅ', 'ᭋ'],
          ['ᮃ', 'ᮠ'],
          ['ᮮ', 'ᮯ'],
          ['ᮺ', 'ᯥ'],
          ['ᰀ', 'ᰣ'],
          ['ᱍ', 'ᱏ'],
          ['ᱚ', 'ᱽ'],
          ['ᳩ', 'ᳬ'],
          ['ᳮ', 'ᳱ'],
          ['ᳵ', 'ᳶ'],
          ['ᴀ', 'ᶿ'],
          ['Ḁ', 'ἕ'],
          ['Ἐ', 'Ἕ'],
          ['ἠ', 'ὅ'],
          ['Ὀ', 'Ὅ'],
          ['ὐ', 'ὗ'],
          'Ὑ',
          'Ὓ',
          'Ὕ',
          ['Ὗ', 'ώ'],
          ['ᾀ', 'ᾴ'],
          ['ᾶ', 'ᾼ'],
          'ι',
          ['ῂ', 'ῄ'],
          ['ῆ', 'ῌ'],
          ['ῐ', 'ΐ'],
          ['ῖ', 'Ί'],
          ['ῠ', 'Ῥ'],
          ['ῲ', 'ῴ'],
          ['ῶ', 'ῼ'],
          'ⁱ',
          'ⁿ',
          ['ₐ', 'ₜ'],
          'ℂ',
          'ℇ',
          ['ℊ', 'ℓ'],
          'ℕ',
          ['ℙ', 'ℝ'],
          'ℤ',
          'Ω',
          'ℨ',
          ['K', 'ℭ'],
          ['ℯ', 'ℹ'],
          ['ℼ', 'ℿ'],
          ['ⅅ', 'ⅉ'],
          'ⅎ',
          ['Ⅰ', 'ↈ'],
          ['Ⰰ', 'Ⱞ'],
          ['ⰰ', 'ⱞ'],
          ['Ⱡ', 'ⳤ'],
          ['Ⳬ', 'ⳮ'],
          ['Ⳳ', 'ⳳ'],
          ['ⴀ', 'ⴥ'],
          'ⴧ',
          'ⴭ',
          ['ⴰ', 'ⵧ'],
          'ⵯ',
          ['ⶀ', 'ⶖ'],
          ['ⶠ', 'ⶦ'],
          ['ⶨ', 'ⶮ'],
          ['ⶰ', 'ⶶ'],
          ['ⶸ', 'ⶾ'],
          ['ⷀ', 'ⷆ'],
          ['ⷈ', 'ⷎ'],
          ['ⷐ', 'ⷖ'],
          ['ⷘ', 'ⷞ'],
          'ⸯ',
          ['々', '〇'],
          ['〡', '〩'],
          ['〱', '〵'],
          ['〸', '〼'],
          ['ぁ', 'ゖ'],
          ['ゝ', 'ゟ'],
          ['ァ', 'ヺ'],
          ['ー', 'ヿ'],
          ['ㄅ', 'ㄭ'],
          ['ㄱ', 'ㆎ'],
          ['ㆠ', 'ㆺ'],
          ['ㇰ', 'ㇿ'],
          ['㐀', '䶵'],
          ['一', '鿕'],
          ['ꀀ', 'ꒌ'],
          ['ꓐ', 'ꓽ'],
          ['ꔀ', 'ꘌ'],
          ['ꘐ', 'ꘟ'],
          ['ꘪ', 'ꘫ'],
          ['Ꙁ', 'ꙮ'],
          ['ꙿ', 'ꚝ'],
          ['ꚠ', 'ꛯ'],
          ['ꜗ', 'ꜟ'],
          ['Ꜣ', 'ꞈ'],
          ['Ꞌ', 'Ɬ'],
          ['Ʞ', 'ꞷ'],
          ['ꟷ', 'ꠁ'],
          ['ꠃ', 'ꠅ'],
          ['ꠇ', 'ꠊ'],
          ['ꠌ', 'ꠢ'],
          ['ꡀ', 'ꡳ'],
          ['ꢂ', 'ꢳ'],
          ['ꣲ', 'ꣷ'],
          'ꣻ',
          'ꣽ',
          ['ꤊ', 'ꤥ'],
          ['ꤰ', 'ꥆ'],
          ['ꥠ', 'ꥼ'],
          ['ꦄ', 'ꦲ'],
          'ꧏ',
          ['ꧠ', 'ꧤ'],
          ['ꧦ', 'ꧯ'],
          ['ꧺ', 'ꧾ'],
          ['ꨀ', 'ꨨ'],
          ['ꩀ', 'ꩂ'],
          ['ꩄ', 'ꩋ'],
          ['ꩠ', 'ꩶ'],
          'ꩺ',
          ['ꩾ', 'ꪯ'],
          'ꪱ',
          ['ꪵ', 'ꪶ'],
          ['ꪹ', 'ꪽ'],
          'ꫀ',
          'ꫂ',
          ['ꫛ', 'ꫝ'],
          ['ꫠ', 'ꫪ'],
          ['ꫲ', 'ꫴ'],
          ['ꬁ', 'ꬆ'],
          ['ꬉ', 'ꬎ'],
          ['ꬑ', 'ꬖ'],
          ['ꬠ', 'ꬦ'],
          ['ꬨ', 'ꬮ'],
          ['ꬰ', 'ꭚ'],
          ['ꭜ', 'ꭥ'],
          ['ꭰ', 'ꯢ'],
          ['가', '힣'],
          ['ힰ', 'ퟆ'],
          ['ퟋ', 'ퟻ'],
          ['豈', '舘'],
          ['並', '龎'],
          ['ﬀ', 'ﬆ'],
          ['ﬓ', 'ﬗ'],
          'יִ',
          ['ײַ', 'ﬨ'],
          ['שׁ', 'זּ'],
          ['טּ', 'לּ'],
          'מּ',
          ['נּ', 'סּ'],
          ['ףּ', 'פּ'],
          ['צּ', 'ﮱ'],
          ['ﯓ', 'ﴽ'],
          ['ﵐ', 'ﶏ'],
          ['ﶒ', 'ﷇ'],
          ['ﷰ', 'ﷻ'],
          ['ﹰ', 'ﹴ'],
          ['ﹶ', 'ﻼ'],
          ['Ａ', 'Ｚ'],
          ['ａ', 'ｚ'],
          ['ｦ', 'ﾾ'],
          ['ￂ', 'ￇ'],
          ['ￊ', 'ￏ'],
          ['ￒ', 'ￗ'],
          ['ￚ', 'ￜ']
        ],
        !1,
        !1
      ),
      je = Ir('\\', !1),
      Ke = kr(
        [
          '$',
          ['0', '9'],
          '_',
          ['̀', 'ͯ'],
          ['҃', '҇'],
          ['֑', 'ֽ'],
          'ֿ',
          ['ׁ', 'ׂ'],
          ['ׄ', 'ׅ'],
          'ׇ',
          ['ؐ', 'ؚ'],
          ['ً', '٩'],
          'ٰ',
          ['ۖ', 'ۜ'],
          ['۟', 'ۤ'],
          ['ۧ', 'ۨ'],
          ['۪', 'ۭ'],
          ['۰', '۹'],
          'ܑ',
          ['ܰ', '݊'],
          ['ަ', 'ް'],
          ['߀', '߉'],
          ['߫', '߳'],
          ['ࠖ', '࠙'],
          ['ࠛ', 'ࠣ'],
          ['ࠥ', 'ࠧ'],
          ['ࠩ', '࠭'],
          ['࡙', '࡛'],
          ['ࣣ', 'ः'],
          ['ऺ', '़'],
          ['ा', 'ॏ'],
          ['॑', 'ॗ'],
          ['ॢ', 'ॣ'],
          ['०', '९'],
          ['ঁ', 'ঃ'],
          '়',
          ['া', 'ৄ'],
          ['ে', 'ৈ'],
          ['ো', '্'],
          'ৗ',
          ['ৢ', 'ৣ'],
          ['০', '৯'],
          ['ਁ', 'ਃ'],
          '਼',
          ['ਾ', 'ੂ'],
          ['ੇ', 'ੈ'],
          ['ੋ', '੍'],
          'ੑ',
          ['੦', 'ੱ'],
          'ੵ',
          ['ઁ', 'ઃ'],
          '઼',
          ['ા', 'ૅ'],
          ['ે', 'ૉ'],
          ['ો', '્'],
          ['ૢ', 'ૣ'],
          ['૦', '૯'],
          ['ଁ', 'ଃ'],
          '଼',
          ['ା', 'ୄ'],
          ['େ', 'ୈ'],
          ['ୋ', '୍'],
          ['ୖ', 'ୗ'],
          ['ୢ', 'ୣ'],
          ['୦', '୯'],
          'ஂ',
          ['ா', 'ூ'],
          ['ெ', 'ை'],
          ['ொ', '்'],
          'ௗ',
          ['௦', '௯'],
          ['ఀ', 'ః'],
          ['ా', 'ౄ'],
          ['ె', 'ై'],
          ['ొ', '్'],
          ['ౕ', 'ౖ'],
          ['ౢ', 'ౣ'],
          ['౦', '౯'],
          ['ಁ', 'ಃ'],
          '಼',
          ['ಾ', 'ೄ'],
          ['ೆ', 'ೈ'],
          ['ೊ', '್'],
          ['ೕ', 'ೖ'],
          ['ೢ', 'ೣ'],
          ['೦', '೯'],
          ['ഁ', 'ഃ'],
          ['ാ', 'ൄ'],
          ['െ', 'ൈ'],
          ['ൊ', '്'],
          'ൗ',
          ['ൢ', 'ൣ'],
          ['൦', '൯'],
          ['ං', 'ඃ'],
          '්',
          ['ා', 'ු'],
          'ූ',
          ['ෘ', 'ෟ'],
          ['෦', '෯'],
          ['ෲ', 'ෳ'],
          'ั',
          ['ิ', 'ฺ'],
          ['็', '๎'],
          ['๐', '๙'],
          'ັ',
          ['ິ', 'ູ'],
          ['ົ', 'ຼ'],
          ['່', 'ໍ'],
          ['໐', '໙'],
          ['༘', '༙'],
          ['༠', '༩'],
          '༵',
          '༷',
          '༹',
          ['༾', '༿'],
          ['ཱ', '྄'],
          ['྆', '྇'],
          ['ྍ', 'ྗ'],
          ['ྙ', 'ྼ'],
          '࿆',
          ['ါ', 'ှ'],
          ['၀', '၉'],
          ['ၖ', 'ၙ'],
          ['ၞ', 'ၠ'],
          ['ၢ', 'ၤ'],
          ['ၧ', 'ၭ'],
          ['ၱ', 'ၴ'],
          ['ႂ', 'ႍ'],
          ['ႏ', 'ႝ'],
          ['፝', '፟'],
          ['ᜒ', '᜔'],
          ['ᜲ', '᜴'],
          ['ᝒ', 'ᝓ'],
          ['ᝲ', 'ᝳ'],
          ['឴', '៓'],
          '៝',
          ['០', '៩'],
          ['᠋', '᠍'],
          ['᠐', '᠙'],
          'ᢩ',
          ['ᤠ', 'ᤫ'],
          ['ᤰ', '᤻'],
          ['᥆', '᥏'],
          ['᧐', '᧙'],
          ['ᨗ', 'ᨛ'],
          ['ᩕ', 'ᩞ'],
          ['᩠', '᩼'],
          ['᩿', '᪉'],
          ['᪐', '᪙'],
          ['᪰', '᪽'],
          ['ᬀ', 'ᬄ'],
          ['᬴', '᭄'],
          ['᭐', '᭙'],
          ['᭫', '᭳'],
          ['ᮀ', 'ᮂ'],
          ['ᮡ', 'ᮭ'],
          ['᮰', '᮹'],
          ['᯦', '᯳'],
          ['ᰤ', '᰷'],
          ['᱀', '᱉'],
          ['᱐', '᱙'],
          ['᳐', '᳒'],
          ['᳔', '᳨'],
          '᳭',
          ['ᳲ', '᳴'],
          ['᳸', '᳹'],
          ['᷀', '᷵'],
          ['᷼', '᷿'],
          ['‌', '‍'],
          ['‿', '⁀'],
          '⁔',
          ['⃐', '⃜'],
          '⃡',
          ['⃥', '⃰'],
          ['⳯', '⳱'],
          '⵿',
          ['ⷠ', 'ⷿ'],
          ['〪', '〯'],
          ['゙', '゚'],
          ['꘠', '꘩'],
          '꙯',
          ['ꙴ', '꙽'],
          ['ꚞ', 'ꚟ'],
          ['꛰', '꛱'],
          'ꠂ',
          '꠆',
          'ꠋ',
          ['ꠣ', 'ꠧ'],
          ['ꢀ', 'ꢁ'],
          ['ꢴ', '꣄'],
          ['꣐', '꣙'],
          ['꣠', '꣱'],
          ['꤀', '꤉'],
          ['ꤦ', '꤭'],
          ['ꥇ', '꥓'],
          ['ꦀ', 'ꦃ'],
          ['꦳', '꧀'],
          ['꧐', '꧙'],
          'ꧥ',
          ['꧰', '꧹'],
          ['ꨩ', 'ꨶ'],
          'ꩃ',
          ['ꩌ', 'ꩍ'],
          ['꩐', '꩙'],
          ['ꩻ', 'ꩽ'],
          'ꪰ',
          ['ꪲ', 'ꪴ'],
          ['ꪷ', 'ꪸ'],
          ['ꪾ', '꪿'],
          '꫁',
          ['ꫫ', 'ꫯ'],
          ['ꫵ', '꫶'],
          ['ꯣ', 'ꯪ'],
          ['꯬', '꯭'],
          ['꯰', '꯹'],
          'ﬞ',
          ['︀', '️'],
          ['︠', '︯'],
          ['︳', '︴'],
          ['﹍', '﹏'],
          ['０', '９'],
          '＿'
        ],
        !1,
        !1
      ),
      We = Nr('literal'),
      ze = Ir('i', !1),
      Ve = Nr('string'),
      Ge = Ir('"', !1),
      qe = Ir("'", !1),
      Xe = kr(['\n', '\r', '"', '\\', ['\u2028', '\u2029']], !1, !1),
      Je = kr(['\n', '\r', "'", '\\', ['\u2028', '\u2029']], !1, !1),
      Ye = Nr('character class'),
      Qe = Ir('[', !1),
      Ze = Ir('^', !1),
      et = Ir(']', !1),
      tt = Ir('-', !1),
      rt = kr(['\n', '\r', ['\\', ']'], ['\u2028', '\u2029']], !1, !1),
      st = Ir('0', !1),
      it = kr(['"', "'", '\\'], !1, !1),
      nt = Ir('b', !1),
      at = Ir('f', !1),
      ot = Ir('n', !1),
      ct = Ir('r', !1),
      ut = Ir('t', !1),
      pt = Ir('v', !1),
      lt = kr([['0', '9'], 'u', 'x'], !1, !1),
      ht = Ir('x', !1),
      dt = Ir('u', !1),
      ft = kr([['0', '9']], !1, !1),
      mt = kr(
        [
          ['0', '9'],
          ['a', 'f']
        ],
        !1,
        !0
      ),
      yt = Nr('code block'),
      gt = kr(['{', '}'], !1, !1),
      xt = function (e, t, r, s) {
        return {
          type: 'grammar',
          imports: e,
          topLevelInitializer: t,
          initializer: r,
          rules: s,
          location: wr()
        };
      },
      At = function (e, t) {
        return [e, t];
      },
      Et = function (e) {
        return { type: 'top_level_initializer', code: e, codeLocation: wr() };
      },
      Pt = function (e) {
        return { type: 'top_level_initializer', code: e, codeLocation: wr() };
      },
      bt = function (e, t) {
        return { type: 'grammar_import', what: e, from: t, location: wr() };
      },
      vt = function (e) {
        return { type: 'grammar_import', what: [], from: e, location: wr() };
      },
      St = function (e, t) {
        return t ? (Array.isArray(t) ? (t.unshift(e), t) : [e, t]) : [e];
      },
      Tt = function (e) {
        return {
          type: 'import_binding_default',
          binding: e[0],
          location: e[1]
        };
      },
      Ct = function (e) {
        return [{ type: 'import_binding_all', binding: e[0], location: e[1] }];
      },
      wt = function () {
        return [];
      },
      _t = function (e, t) {
        return {
          type: 'import_binding_rename',
          rename: e[0],
          renameLocation: e[1],
          binding: t[0],
          location: t[1]
        };
      },
      It = function (e) {
        return { type: 'import_binding', binding: e[0], location: e[1] };
      },
      kt = function (e) {
        return { type: 'import_module_specifier', module: e, location: wr() };
      },
      Nt = function (e) {
        return [e, wr()];
      },
      Lt = function (e) {
        return [e, wr()];
      },
      Ot = function (e) {
        return (
          Ts.indexOf(e[0]) >= 0 &&
            _r(`Binding identifier can't be a reserved word "${e[0]}"`, e[1]),
          e[0]
        );
      },
      Rt = function (e) {
        return {
          type: 'top_level_initializer',
          code: e[0],
          codeLocation: e[1],
          location: wr()
        };
      },
      Dt = function (e) {
        return {
          type: 'initializer',
          code: e[0],
          codeLocation: e[1],
          location: wr()
        };
      },
      Ft = function (e, t, r) {
        return {
          type: 'rule',
          name: e[0],
          nameLocation: e[1],
          expression:
            null !== t
              ? { type: 'named', name: t, expression: r, location: wr() }
              : r,
          location: wr()
        };
      },
      Mt = function (e, t) {
        return t.length > 0
          ? { type: 'choice', alternatives: [e].concat(t), location: wr() }
          : e;
      },
      $t = function (e, t) {
        return null !== t
          ? {
              type: 'action',
              expression: e,
              code: t[0],
              codeLocation: t[1],
              location: wr()
            }
          : e;
      },
      Bt = function (e, t) {
        return t.length > 0 || ('labeled' === e.type && e.pick)
          ? { type: 'sequence', elements: [e].concat(t), location: wr() }
          : e;
      },
      Ht = function (e, t, r) {
        return (
          r.type.startsWith('semantic_') &&
            _r('"@" cannot be used on a semantic predicate', e),
          {
            type: 'labeled',
            label: null !== t ? t[0] : null,
            labelLocation: null !== t ? t[1] : e,
            pick: !0,
            expression: r,
            location: wr()
          }
        );
      },
      Ut = function (e, t) {
        return {
          type: 'labeled',
          label: e[0],
          labelLocation: e[1],
          expression: t,
          location: wr()
        };
      },
      jt = function () {
        return wr();
      },
      Kt = function (e) {
        return (
          Ts.indexOf(e[0]) >= 0 &&
            _r(`Label can't be a reserved word "${e[0]}"`, e[1]),
          e
        );
      },
      Wt = function (e, t) {
        return {
          type: OPS_TO_PREFIXED_TYPES[e],
          expression: t,
          location: wr()
        };
      },
      zt = function (e, t) {
        return {
          type: OPS_TO_SUFFIXED_TYPES[t],
          expression: e,
          location: wr()
        };
      },
      Vt = function (e, t, r) {
        let s = t[0],
          i = t[1];
        return (
          'constant' === i.type &&
            0 === i.value &&
            _r(
              'The maximum count of repetitions of the rule must be > 0',
              i.location
            ),
          {
            type: 'repeated',
            min: s,
            max: i,
            expression: e,
            delimiter: r,
            location: wr()
          }
        );
      },
      Gt = function (e, t) {
        return [
          null !== e ? e : { type: 'constant', value: 0 },
          null !== t ? t : { type: 'constant', value: null }
        ];
      },
      qt = function (e) {
        return [null, e];
      },
      Xt = function (e) {
        return { type: 'constant', value: e, location: wr() };
      },
      Jt = function (e) {
        return { type: 'variable', value: e[0], location: wr() };
      },
      Yt = function (e) {
        return {
          type: 'function',
          value: e[0],
          codeLocation: e[1],
          location: wr()
        };
      },
      Qt = function (e) {
        return 'labeled' === e.type || 'sequence' === e.type
          ? { type: 'group', expression: e, location: wr() }
          : e;
      },
      Zt = function (e, t) {
        return {
          type: 'library_ref',
          name: t[0],
          library: e[0],
          libraryNumber: -1,
          location: wr()
        };
      },
      er = function (e) {
        return { type: 'rule_ref', name: e[0], location: wr() };
      },
      tr = function (e, t) {
        return {
          type: OPS_TO_SEMANTIC_PREDICATE_TYPES[e],
          code: t[0],
          codeLocation: t[1],
          location: wr()
        };
      },
      rr = function (e, t) {
        return [e + t.join(''), wr()];
      },
      sr = function (e, t) {
        return {
          type: 'literal',
          value: e,
          ignoreCase: null !== t,
          location: wr()
        };
      },
      ir = function (e) {
        return e.join('');
      },
      nr = function (e) {
        return e.join('');
      },
      ar = function (e, t, r) {
        return {
          type: 'class',
          parts: t.filter(e => '' !== e),
          inverted: null !== e,
          ignoreCase: null !== r,
          location: wr()
        };
      },
      or = function (t, r) {
        return (
          t.charCodeAt(0) > r.charCodeAt(0) &&
            _r('Invalid character range: ' + e.substring(br, Pr) + '.'),
          [t, r]
        );
      },
      cr = function () {
        return '';
      },
      ur = function () {
        return '\0';
      },
      pr = function () {
        return '\b';
      },
      lr = function () {
        return '\f';
      },
      hr = function () {
        return '\n';
      },
      dr = function () {
        return '\r';
      },
      fr = function () {
        return '\t';
      },
      mr = function () {
        return '\v';
      },
      yr = function (e) {
        return String.fromCharCode(parseInt(e, 16));
      },
      gr = function (e) {
        return String.fromCharCode(parseInt(e, 16));
      },
      xr = function () {
        return { type: 'any', location: wr() };
      },
      Ar = function (e) {
        return [e, wr()];
      },
      Er = function (e) {
        return parseInt(e, 10);
      },
      Pr = 0 | t.peg$currPos,
      br = Pr,
      vr = [{ line: 1, column: 1 }],
      Sr = Pr,
      Tr = t.peg$maxFailExpected || [],
      Cr = 0 | t.peg$silentFails;
    if (t.startRule) {
      if (!(t.startRule in n))
        throw new Error(
          'Can\'t start parsing from rule "' + t.startRule + '".'
        );
      a = n[t.startRule];
    }
    function wr() {
      return Or(br, Pr);
    }
    function _r(e, t) {
      throw (function (e, t) {
        return new peg$SyntaxError(e, null, null, t);
      })(e, (t = void 0 !== t ? t : Or(br, Pr)));
    }
    function Ir(e, t) {
      return { type: 'literal', text: e, ignoreCase: t };
    }
    function kr(e, t, r) {
      return { type: 'class', parts: e, inverted: t, ignoreCase: r };
    }
    function Nr(e) {
      return { type: 'other', description: e };
    }
    function Lr(t) {
      var r,
        s = vr[t];
      if (s) return s;
      if (t >= vr.length) r = vr.length - 1;
      else for (r = t; !vr[--r]; );
      for (s = { line: (s = vr[r]).line, column: s.column }; r < t; )
        10 === e.charCodeAt(r) ? (s.line++, (s.column = 1)) : s.column++, r++;
      return (vr[t] = s), s;
    }
    function Or(e, t, r) {
      var s = Lr(e),
        n = Lr(t),
        a = {
          source: i,
          start: { offset: e, line: s.line, column: s.column },
          end: { offset: t, line: n.line, column: n.column }
        };
      return (
        r &&
          i &&
          'function' == typeof i.offset &&
          ((a.start = i.offset(a.start)), (a.end = i.offset(a.end))),
        a
      );
    }
    function Rr(e) {
      Pr < Sr || (Pr > Sr && ((Sr = Pr), (Tr = [])), Tr.push(e));
    }
    function Dr() {
      var t, r, i, n, a, o, c, u;
      if (
        ((t = Pr),
        (r = $r()),
        (i = Pr),
        (n = vs()),
        (a = (function () {
          var t, r, i, n;
          (t = Pr),
            123 === e.charCodeAt(Pr)
              ? ((r = h), Pr++)
              : ((r = s), 0 === Cr && Rr(fe));
          r !== s && (i = Ps()) !== s
            ? (125 === e.charCodeAt(Pr)
                ? ((n = d), Pr++)
                : ((n = s), 0 === Cr && Rr(me)),
              n !== s && Ss() !== s
                ? ((br = t), (t = Rt(i)))
                : ((Pr = t), (t = s)))
            : ((Pr = t), (t = s));
          return t;
        })()),
        a !== s ? (i = a) : ((Pr = i), (i = s)),
        i === s && (i = null),
        (n = Pr),
        (a = vs()),
        (o = (function () {
          var e, t;
          (e = Pr),
            (t = Ps()),
            t !== s && Ss() !== s
              ? ((br = e), (e = Dt(t)))
              : ((Pr = e), (e = s));
          return e;
        })()),
        o !== s ? (n = o) : ((Pr = n), (n = s)),
        n === s && (n = null),
        (a = vs()),
        (o = []),
        (c = Pr),
        (u = zr()) !== s ? (vs(), (c = u)) : ((Pr = c), (c = s)),
        c !== s)
      )
        for (; c !== s; )
          o.push(c),
            (c = Pr),
            (u = zr()) !== s ? (vs(), (c = u)) : ((Pr = c), (c = s));
      else o = s;
      return (
        o !== s ? ((br = t), (t = xt(r, i, n, o))) : ((Pr = t), (t = s)), t
      );
    }
    function Fr() {
      var t, r, i, n;
      for (
        t = Pr,
          r = Pr,
          i = [],
          e.length > Pr
            ? ((n = e.charAt(Pr)), Pr++)
            : ((n = s), 0 === Cr && Rr(ce));
        n !== s;

      )
        i.push(n),
          e.length > Pr
            ? ((n = e.charAt(Pr)), Pr++)
            : ((n = s), 0 === Cr && Rr(ce));
      return (r = e.substring(r, Pr)), (br = t), (t = r = Et(r));
    }
    function Mr() {
      var t, r;
      return (
        (t = Pr),
        (r = Pr),
        $r(),
        (r = e.substring(r, Pr)),
        (br = t),
        (t = r = Pt(r))
      );
    }
    function $r() {
      var e, t;
      for (e = [], t = Br(); t !== s; ) e.push(t), (t = Br());
      return e;
    }
    function Br() {
      var t, r, i, n, a, p, l, h;
      return (
        (t = Pr),
        vs(),
        e.substr(Pr, 6) === o
          ? ((r = o), (Pr += 6))
          : ((r = s), 0 === Cr && Rr(ue)),
        r !== s
          ? (vs(),
            (i = (function () {
              var t, r, i, n, a;
              (t = Hr()),
                t === s &&
                  (t = Ur()) === s &&
                  ((t = Pr),
                  (r = (function () {
                    var e, t;
                    (e = Pr), (t = Wr()), t !== s && ((br = e), (t = Tt(t)));
                    return (e = t), e;
                  })()),
                  r !== s
                    ? ((i = Pr),
                      vs(),
                      44 === e.charCodeAt(Pr)
                        ? ((n = u), Pr++)
                        : ((n = s), 0 === Cr && Rr(le)),
                      n !== s
                        ? (vs(),
                          (a = Hr()) === s && (a = Ur()),
                          a !== s ? (i = a) : ((Pr = i), (i = s)))
                        : ((Pr = i), (i = s)),
                      i === s && (i = null),
                      (br = t),
                      (t = St(r, i)))
                    : ((Pr = t), (t = s)));
              return t;
            })()),
            i !== s
              ? ((n = vs()),
                (a = (function () {
                  var t, r, i;
                  (t = Pr),
                    e.substr(Pr, 4) === f
                      ? ((r = f), (Pr += 4))
                      : ((r = s), 0 === Cr && Rr(ye));
                  r !== s
                    ? (vs(), (i = Kr()) !== s ? (t = i) : ((Pr = t), (t = s)))
                    : ((Pr = t), (t = s));
                  return t;
                })()),
                a !== s
                  ? ((p = Pr),
                    (l = vs()),
                    59 === e.charCodeAt(Pr)
                      ? ((h = c), Pr++)
                      : ((h = s), 0 === Cr && Rr(pe)),
                    h !== s ? (p = l = [l, h]) : ((Pr = p), (p = s)),
                    p === s && (p = null),
                    (br = t),
                    (t = bt(i, a)))
                  : ((Pr = t), (t = s)))
              : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        t === s &&
          ((t = Pr),
          vs(),
          e.substr(Pr, 6) === o
            ? ((r = o), (Pr += 6))
            : ((r = s), 0 === Cr && Rr(ue)),
          r !== s
            ? (vs(),
              (i = Kr()) !== s
                ? ((n = Pr),
                  (a = vs()),
                  59 === e.charCodeAt(Pr)
                    ? ((p = c), Pr++)
                    : ((p = s), 0 === Cr && Rr(pe)),
                  p !== s ? (n = a = [a, p]) : ((Pr = n), (n = s)),
                  n === s && (n = null),
                  (br = t),
                  (t = vt(i)))
                : ((Pr = t), (t = s)))
            : ((Pr = t), (t = s))),
        t
      );
    }
    function Hr() {
      var t, r, i, n;
      return (
        (t = Pr),
        42 === e.charCodeAt(Pr)
          ? ((r = p), Pr++)
          : ((r = s), 0 === Cr && Rr(he)),
        r !== s
          ? (vs(),
            e.substr(Pr, 2) === l
              ? ((i = l), (Pr += 2))
              : ((i = s), 0 === Cr && Rr(de)),
            i !== s
              ? (vs(),
                (n = Wr()) !== s
                  ? ((br = t), (t = Ct(n)))
                  : ((Pr = t), (t = s)))
              : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        t
      );
    }
    function Ur() {
      var t, r, i, n, a;
      return (
        (t = Pr),
        123 === e.charCodeAt(Pr)
          ? ((r = h), Pr++)
          : ((r = s), 0 === Cr && Rr(fe)),
        r !== s
          ? (vs(),
            125 === e.charCodeAt(Pr)
              ? ((i = d), Pr++)
              : ((i = s), 0 === Cr && Rr(me)),
            i !== s ? ((br = t), (t = wt())) : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        t === s &&
          ((t = Pr),
          123 === e.charCodeAt(Pr)
            ? ((r = h), Pr++)
            : ((r = s), 0 === Cr && Rr(fe)),
          r !== s
            ? (vs(),
              (i = (function () {
                var t, r, i, n, a, o;
                (t = Pr), (r = []), (i = jr());
                for (; i !== s; )
                  r.push(i),
                    (i = Pr),
                    (n = Pr),
                    (a = vs()),
                    44 === e.charCodeAt(Pr)
                      ? ((o = u), Pr++)
                      : ((o = s), 0 === Cr && Rr(le)),
                    o !== s ? (n = a = [a, o, vs()]) : ((Pr = n), (n = s)),
                    n !== s && (n = jr()) === s ? ((Pr = i), (i = s)) : (i = n);
                r.length < 1 ? ((Pr = t), (t = s)) : (t = r);
                return t;
              })()),
              i !== s
                ? (vs(),
                  (n = Pr),
                  44 === e.charCodeAt(Pr)
                    ? ((a = u), Pr++)
                    : ((a = s), 0 === Cr && Rr(le)),
                  a !== s ? (n = a = [a, vs()]) : ((Pr = n), (n = s)),
                  n === s && (n = null),
                  125 === e.charCodeAt(Pr)
                    ? ((a = d), Pr++)
                    : ((a = s), 0 === Cr && Rr(me)),
                  a !== s ? (t = i) : ((Pr = t), (t = s)))
                : ((Pr = t), (t = s)))
            : ((Pr = t), (t = s))),
        t
      );
    }
    function jr() {
      var t, r, i, n;
      return (
        (t = Pr),
        (r = (function () {
          var e, t;
          (e = os()),
            e === s &&
              ((e = Pr), (t = ps()) !== s && ((br = e), (t = Lt(t))), (e = t));
          return e;
        })()),
        r !== s
          ? (vs(),
            e.substr(Pr, 2) === l
              ? ((i = l), (Pr += 2))
              : ((i = s), 0 === Cr && Rr(de)),
            i !== s
              ? (vs(),
                (n = Wr()) !== s
                  ? ((br = t), (t = _t(r, n)))
                  : ((Pr = t), (t = s)))
              : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        t === s &&
          ((t = Pr), (r = Wr()) !== s && ((br = t), (r = It(r))), (t = r)),
        t
      );
    }
    function Kr() {
      var e, t;
      return (e = Pr), (t = ps()) !== s && ((br = e), (t = kt(t))), (e = t);
    }
    function Wr() {
      var e, t;
      return (
        (e = Pr),
        (t = (function () {
          var e, t;
          (e = Pr), (t = os()), t !== s && ((br = e), (t = Ot(t)));
          return (e = t), e;
        })()),
        t !== s && ((br = e), (t = Nt(t))),
        (e = t)
      );
    }
    function zr() {
      var t, r, i, n, a;
      return (
        (t = Pr),
        (r = os()) !== s
          ? (vs(),
            (i = Pr),
            (n = ps()) !== s ? (vs(), (i = n)) : ((Pr = i), (i = s)),
            i === s && (i = null),
            61 === e.charCodeAt(Pr)
              ? ((n = m), Pr++)
              : ((n = s), 0 === Cr && Rr(ge)),
            n !== s
              ? (vs(),
                (a = Vr()) !== s && Ss() !== s
                  ? ((br = t), (t = Ft(r, i, a)))
                  : ((Pr = t), (t = s)))
              : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        t
      );
    }
    function Vr() {
      var t, r, i, n, a, o;
      if (((t = Pr), (r = Gr()) !== s)) {
        for (
          i = [],
            n = Pr,
            vs(),
            47 === e.charCodeAt(Pr)
              ? ((a = y), Pr++)
              : ((a = s), 0 === Cr && Rr(xe)),
            a !== s
              ? (vs(), (o = Gr()) !== s ? (n = o) : ((Pr = n), (n = s)))
              : ((Pr = n), (n = s));
          n !== s;

        )
          i.push(n),
            (n = Pr),
            vs(),
            47 === e.charCodeAt(Pr)
              ? ((a = y), Pr++)
              : ((a = s), 0 === Cr && Rr(xe)),
            a !== s
              ? (vs(), (o = Gr()) !== s ? (n = o) : ((Pr = n), (n = s)))
              : ((Pr = n), (n = s));
        (br = t), (t = Mt(r, i));
      } else (Pr = t), (t = s);
      return t;
    }
    function Gr() {
      var e, t, r, i;
      return (
        (e = Pr),
        (t = (function () {
          var e, t, r, i, n;
          if (((e = Pr), (t = qr()), t !== s)) {
            for (
              r = [],
                i = Pr,
                vs(),
                (n = qr()) !== s ? (i = n) : ((Pr = i), (i = s));
              i !== s;

            )
              r.push(i),
                (i = Pr),
                vs(),
                (n = qr()) !== s ? (i = n) : ((Pr = i), (i = s));
            (br = e), (e = Bt(t, r));
          } else (Pr = e), (e = s);
          return e;
        })()),
        t !== s
          ? ((r = Pr),
            vs(),
            (i = Ps()) !== s ? (r = i) : ((Pr = r), (r = s)),
            r === s && (r = null),
            (br = e),
            (e = $t(t, r)))
          : ((Pr = e), (e = s)),
        e
      );
    }
    function qr() {
      var t, r, i, n;
      return (
        (t = Pr),
        (r = (function () {
          var t, r;
          (t = Pr),
            64 === e.charCodeAt(Pr)
              ? ((r = g), Pr++)
              : ((r = s), 0 === Cr && Rr(Ae));
          r !== s && ((br = t), (r = jt()));
          return (t = r), t;
        })()),
        r !== s
          ? ((i = Xr()) === s && (i = null),
            (n = Jr()) !== s
              ? ((br = t), (t = Ht(r, i, n)))
              : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        t === s &&
          ((t = Pr),
          (r = Xr()) !== s && (i = Jr()) !== s
            ? ((br = t), (t = Ut(r, i)))
            : ((Pr = t), (t = s)),
          t === s && (t = Jr())),
        t
      );
    }
    function Xr() {
      var t, r, i;
      return (
        (t = Pr),
        (r = os()) !== s
          ? (vs(),
            58 === e.charCodeAt(Pr)
              ? ((i = x), Pr++)
              : ((i = s), 0 === Cr && Rr(Ee)),
            i !== s ? (vs(), (br = t), (t = Kt(r))) : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        t
      );
    }
    function Jr() {
      var t, r, i;
      return (
        (t = Pr),
        (r = (function () {
          var t;
          (t = e.charAt(Pr)), V.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(Pe));
          return t;
        })()),
        r !== s
          ? (vs(),
            (i = Yr()) !== s ? ((br = t), (t = Wt(r, i))) : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        t === s && (t = Yr()),
        t
      );
    }
    function Yr() {
      var t, r, i;
      return (
        (t = Pr),
        (r = Zr()) !== s
          ? (vs(),
            (i = (function () {
              var t;
              (t = e.charAt(Pr)),
                G.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(be));
              return t;
            })()),
            i !== s ? ((br = t), (t = zt(r, i))) : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        t === s &&
          ((t = (function () {
            var t, r, i, n, a, o, c;
            (t = Pr),
              (r = Zr()),
              r !== s
                ? (vs(),
                  124 === e.charCodeAt(Pr)
                    ? ((i = A), Pr++)
                    : ((i = s), 0 === Cr && Rr(ve)),
                  i !== s
                    ? (vs(),
                      (n = (function () {
                        var t, r, i, n;
                        (t = Pr), (r = Qr()), r === s && (r = null);
                        vs(),
                          e.substr(Pr, 2) === E
                            ? ((i = E), (Pr += 2))
                            : ((i = s), 0 === Cr && Rr(Se));
                        i !== s
                          ? (vs(),
                            (n = Qr()) === s && (n = null),
                            (br = t),
                            (t = Gt(r, n)))
                          : ((Pr = t), (t = s));
                        t === s &&
                          ((t = Pr),
                          (r = Qr()) !== s && ((br = t), (r = qt(r))),
                          (t = r));
                        return t;
                      })()),
                      n !== s
                        ? (vs(),
                          (a = Pr),
                          44 === e.charCodeAt(Pr)
                            ? ((o = u), Pr++)
                            : ((o = s), 0 === Cr && Rr(le)),
                          o !== s
                            ? (vs(),
                              (c = Vr()) !== s
                                ? (vs(), (a = c))
                                : ((Pr = a), (a = s)))
                            : ((Pr = a), (a = s)),
                          a === s && (a = null),
                          124 === e.charCodeAt(Pr)
                            ? ((o = A), Pr++)
                            : ((o = s), 0 === Cr && Rr(ve)),
                          o !== s
                            ? ((br = t), (t = Vt(r, n, a)))
                            : ((Pr = t), (t = s)))
                        : ((Pr = t), (t = s)))
                    : ((Pr = t), (t = s)))
                : ((Pr = t), (t = s));
            return t;
          })()),
          t === s && (t = Zr())),
        t
      );
    }
    function Qr() {
      var t, r;
      return (
        (t = Pr),
        (r = (function () {
          var t, r, i, n;
          if (((t = Pr), (r = Pr), (i = []), (n = As()) !== s))
            for (; n !== s; ) i.push(n), (n = As());
          else i = s;
          r = i !== s ? e.substring(r, Pr) : i;
          r !== s && ((br = t), (r = Er(r)));
          return (t = r), t;
        })()),
        r !== s && ((br = t), (r = Xt(r))),
        (t = r) === s &&
          ((t = Pr),
          (r = os()) !== s && ((br = t), (r = Jt(r))),
          (t = r) === s &&
            ((t = Pr), (r = Ps()) !== s && ((br = t), (r = Yt(r))), (t = r))),
        t
      );
    }
    function Zr() {
      var t, r, i, n;
      return (
        (t = (function () {
          var t, r, i;
          Cr++,
            (t = Pr),
            (r = ps()),
            r !== s
              ? (105 === e.charCodeAt(Pr)
                  ? ((i = k), Pr++)
                  : ((i = s), 0 === Cr && Rr(ze)),
                i === s && (i = null),
                (br = t),
                (t = sr(r, i)))
              : ((Pr = t), (t = s));
          Cr--, t === s && ((r = s), 0 === Cr && Rr(We));
          return t;
        })()),
        t === s &&
          ((t = (function () {
            var t, r, i, n, a, o;
            Cr++,
              (t = Pr),
              91 === e.charCodeAt(Pr)
                ? ((r = O), Pr++)
                : ((r = s), 0 === Cr && Rr(Qe));
            if (r !== s) {
              for (
                94 === e.charCodeAt(Pr)
                  ? ((i = R), Pr++)
                  : ((i = s), 0 === Cr && Rr(Ze)),
                  i === s && (i = null),
                  n = [],
                  (a = ds()) === s && (a = fs());
                a !== s;

              )
                n.push(a), (a = ds()) === s && (a = fs());
              93 === e.charCodeAt(Pr)
                ? ((a = D), Pr++)
                : ((a = s), 0 === Cr && Rr(et)),
                a !== s
                  ? (105 === e.charCodeAt(Pr)
                      ? ((o = k), Pr++)
                      : ((o = s), 0 === Cr && Rr(ze)),
                    o === s && (o = null),
                    (br = t),
                    (t = ar(i, n, o)))
                  : ((Pr = t), (t = s));
            } else (Pr = t), (t = s);
            Cr--, t === s && ((r = s), 0 === Cr && Rr(Ye));
            return t;
          })()),
          t === s &&
            ((t = (function () {
              var t, r;
              (t = Pr),
                46 === e.charCodeAt(Pr)
                  ? ((r = v), Pr++)
                  : ((r = s), 0 === Cr && Rr(we));
              r !== s && ((br = t), (r = xr()));
              return (t = r), t;
            })()),
            t === s &&
              ((t = (function () {
                var t, r, i, n, a, o, c;
                (t = Pr),
                  (r = os()),
                  r !== s
                    ? (46 === e.charCodeAt(Pr)
                        ? ((i = v), Pr++)
                        : ((i = s), 0 === Cr && Rr(we)),
                      i !== s && (n = os()) !== s
                        ? ((br = t), (t = Zt(r, n)))
                        : ((Pr = t), (t = s)))
                    : ((Pr = t), (t = s));
                t === s &&
                  ((t = Pr),
                  (r = os()) !== s
                    ? ((i = Pr),
                      Cr++,
                      (n = Pr),
                      (a = vs()),
                      (o = Pr),
                      (c = ps()) !== s
                        ? (o = c = [c, vs()])
                        : ((Pr = o), (o = s)),
                      o === s && (o = null),
                      61 === e.charCodeAt(Pr)
                        ? ((c = m), Pr++)
                        : ((c = s), 0 === Cr && Rr(ge)),
                      c !== s ? (n = a = [a, o, c]) : ((Pr = n), (n = s)),
                      Cr--,
                      n === s ? (i = void 0) : ((Pr = i), (i = s)),
                      i !== s ? ((br = t), (t = er(r))) : ((Pr = t), (t = s)))
                    : ((Pr = t), (t = s)));
                return t;
              })()),
              t === s &&
                ((t = (function () {
                  var t, r, i;
                  (t = Pr),
                    (r = (function () {
                      var t;
                      (t = e.charAt(Pr)),
                        q.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(_e));
                      return t;
                    })()),
                    r !== s
                      ? (vs(),
                        (i = Ps()) !== s
                          ? ((br = t), (t = tr(r, i)))
                          : ((Pr = t), (t = s)))
                      : ((Pr = t), (t = s));
                  return t;
                })()),
                t === s &&
                  ((t = Pr),
                  40 === e.charCodeAt(Pr)
                    ? ((r = P), Pr++)
                    : ((r = s), 0 === Cr && Rr(Te)),
                  r !== s
                    ? (vs(),
                      (i = Vr()) !== s
                        ? (vs(),
                          41 === e.charCodeAt(Pr)
                            ? ((n = b), Pr++)
                            : ((n = s), 0 === Cr && Rr(Ce)),
                          n !== s
                            ? ((br = t), (t = Qt(i)))
                            : ((Pr = t), (t = s)))
                        : ((Pr = t), (t = s)))
                    : ((Pr = t), (t = s))))))),
        t
      );
    }
    function es() {
      var t;
      return (
        e.length > Pr
          ? ((t = e.charAt(Pr)), Pr++)
          : ((t = s), 0 === Cr && Rr(ce)),
        t
      );
    }
    function ts() {
      var t;
      return (
        Cr++,
        (t = e.charAt(Pr)),
        X.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(ke)),
        Cr--,
        t === s && 0 === Cr && Rr(Ie),
        t
      );
    }
    function rs() {
      var t;
      return (
        (t = e.charAt(Pr)), J.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(Ne)), t
      );
    }
    function ss() {
      var t;
      return (
        Cr++,
        10 === e.charCodeAt(Pr)
          ? ((t = S), Pr++)
          : ((t = s), 0 === Cr && Rr(Oe)),
        t === s &&
          (e.substr(Pr, 2) === T
            ? ((t = T), (Pr += 2))
            : ((t = s), 0 === Cr && Rr(Re)),
          t === s &&
            ((t = e.charAt(Pr)),
            Y.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(De)))),
        Cr--,
        t === s && 0 === Cr && Rr(Le),
        t
      );
    }
    function is() {
      var t;
      return (
        Cr++,
        (t = (function () {
          var t, r, i, n, a, o;
          (t = Pr),
            e.substr(Pr, 2) === C
              ? ((r = C), (Pr += 2))
              : ((r = s), 0 === Cr && Rr(Me));
          if (r !== s) {
            for (
              i = [],
                n = Pr,
                a = Pr,
                Cr++,
                e.substr(Pr, 2) === w
                  ? ((o = w), (Pr += 2))
                  : ((o = s), 0 === Cr && Rr($e)),
                Cr--,
                o === s ? (a = void 0) : ((Pr = a), (a = s)),
                a !== s && (o = es()) !== s
                  ? (n = a = [a, o])
                  : ((Pr = n), (n = s));
              n !== s;

            )
              i.push(n),
                (n = Pr),
                (a = Pr),
                Cr++,
                e.substr(Pr, 2) === w
                  ? ((o = w), (Pr += 2))
                  : ((o = s), 0 === Cr && Rr($e)),
                Cr--,
                o === s ? (a = void 0) : ((Pr = a), (a = s)),
                a !== s && (o = es()) !== s
                  ? (n = a = [a, o])
                  : ((Pr = n), (n = s));
            e.substr(Pr, 2) === w
              ? ((n = w), (Pr += 2))
              : ((n = s), 0 === Cr && Rr($e)),
              n !== s ? (t = r = [r, i, n]) : ((Pr = t), (t = s));
          } else (Pr = t), (t = s);
          return t;
        })()) === s && (t = as()),
        Cr--,
        t === s && 0 === Cr && Rr(Fe),
        t
      );
    }
    function ns() {
      var t, r, i, n, a, o;
      if (
        ((t = Pr),
        e.substr(Pr, 2) === C
          ? ((r = C), (Pr += 2))
          : ((r = s), 0 === Cr && Rr(Me)),
        r !== s)
      ) {
        for (
          i = [],
            n = Pr,
            a = Pr,
            Cr++,
            e.substr(Pr, 2) === w
              ? ((o = w), (Pr += 2))
              : ((o = s), 0 === Cr && Rr($e)),
            o === s && (o = rs()),
            Cr--,
            o === s ? (a = void 0) : ((Pr = a), (a = s)),
            a !== s && (o = es()) !== s
              ? (n = a = [a, o])
              : ((Pr = n), (n = s));
          n !== s;

        )
          i.push(n),
            (n = Pr),
            (a = Pr),
            Cr++,
            e.substr(Pr, 2) === w
              ? ((o = w), (Pr += 2))
              : ((o = s), 0 === Cr && Rr($e)),
            o === s && (o = rs()),
            Cr--,
            o === s ? (a = void 0) : ((Pr = a), (a = s)),
            a !== s && (o = es()) !== s
              ? (n = a = [a, o])
              : ((Pr = n), (n = s));
        e.substr(Pr, 2) === w
          ? ((n = w), (Pr += 2))
          : ((n = s), 0 === Cr && Rr($e)),
          n !== s ? (t = r = [r, i, n]) : ((Pr = t), (t = s));
      } else (Pr = t), (t = s);
      return t;
    }
    function as() {
      var t, r, i, n, a, o;
      if (
        ((t = Pr),
        e.substr(Pr, 2) === _
          ? ((r = _), (Pr += 2))
          : ((r = s), 0 === Cr && Rr(Be)),
        r !== s)
      ) {
        for (
          i = [],
            n = Pr,
            a = Pr,
            Cr++,
            o = rs(),
            Cr--,
            o === s ? (a = void 0) : ((Pr = a), (a = s)),
            a !== s && (o = es()) !== s
              ? (n = a = [a, o])
              : ((Pr = n), (n = s));
          n !== s;

        )
          i.push(n),
            (n = Pr),
            (a = Pr),
            Cr++,
            (o = rs()),
            Cr--,
            o === s ? (a = void 0) : ((Pr = a), (a = s)),
            a !== s && (o = es()) !== s
              ? (n = a = [a, o])
              : ((Pr = n), (n = s));
        t = r = [r, i];
      } else (Pr = t), (t = s);
      return t;
    }
    function os() {
      var e, t, r, i;
      if ((Cr++, (e = Pr), (t = cs()) !== s)) {
        for (r = [], i = us(); i !== s; ) r.push(i), (i = us());
        (br = e), (e = rr(t, r));
      } else (Pr = e), (e = s);
      return Cr--, e === s && ((t = s), 0 === Cr && Rr(He)), e;
    }
    function cs() {
      var t, r, i;
      return (
        (t = e.charAt(Pr)),
        Q.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(Ue)),
        t === s &&
          ((t = Pr),
          92 === e.charCodeAt(Pr)
            ? ((r = I), Pr++)
            : ((r = s), 0 === Cr && Rr(je)),
          r !== s && (i = xs()) !== s ? (t = i) : ((Pr = t), (t = s))),
        t
      );
    }
    function us() {
      var t;
      return (
        (t = cs()) === s &&
          ((t = e.charAt(Pr)),
          Z.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(Ke))),
        t
      );
    }
    function ps() {
      var t, r, i, n;
      if (
        (Cr++,
        (t = Pr),
        34 === e.charCodeAt(Pr)
          ? ((r = N), Pr++)
          : ((r = s), 0 === Cr && Rr(Ge)),
        r !== s)
      ) {
        for (i = [], n = ls(); n !== s; ) i.push(n), (n = ls());
        34 === e.charCodeAt(Pr)
          ? ((n = N), Pr++)
          : ((n = s), 0 === Cr && Rr(Ge)),
          n !== s ? ((br = t), (t = ir(i))) : ((Pr = t), (t = s));
      } else (Pr = t), (t = s);
      if (t === s)
        if (
          ((t = Pr),
          39 === e.charCodeAt(Pr)
            ? ((r = L), Pr++)
            : ((r = s), 0 === Cr && Rr(qe)),
          r !== s)
        ) {
          for (i = [], n = hs(); n !== s; ) i.push(n), (n = hs());
          39 === e.charCodeAt(Pr)
            ? ((n = L), Pr++)
            : ((n = s), 0 === Cr && Rr(qe)),
            n !== s ? ((br = t), (t = nr(i))) : ((Pr = t), (t = s));
        } else (Pr = t), (t = s);
      return Cr--, t === s && ((r = s), 0 === Cr && Rr(Ve)), t;
    }
    function ls() {
      var t, r, i, n;
      return (
        (t = Pr),
        (r = Pr),
        (i = Pr),
        Cr++,
        (n = e.charAt(Pr)),
        ee.test(n) ? Pr++ : ((n = s), 0 === Cr && Rr(Xe)),
        Cr--,
        n === s ? (i = void 0) : ((Pr = i), (i = s)),
        i !== s && (n = es()) !== s ? (r = i = [i, n]) : ((Pr = r), (r = s)),
        (t = r !== s ? e.substring(t, Pr) : r) === s &&
          ((t = Pr),
          92 === e.charCodeAt(Pr)
            ? ((r = I), Pr++)
            : ((r = s), 0 === Cr && Rr(je)),
          r !== s && (i = ys()) !== s ? (t = i) : ((Pr = t), (t = s)),
          t === s && (t = ms())),
        t
      );
    }
    function hs() {
      var t, r, i, n;
      return (
        (t = Pr),
        (r = Pr),
        (i = Pr),
        Cr++,
        (n = e.charAt(Pr)),
        te.test(n) ? Pr++ : ((n = s), 0 === Cr && Rr(Je)),
        Cr--,
        n === s ? (i = void 0) : ((Pr = i), (i = s)),
        i !== s && (n = es()) !== s ? (r = i = [i, n]) : ((Pr = r), (r = s)),
        (t = r !== s ? e.substring(t, Pr) : r) === s &&
          ((t = Pr),
          92 === e.charCodeAt(Pr)
            ? ((r = I), Pr++)
            : ((r = s), 0 === Cr && Rr(je)),
          r !== s && (i = ys()) !== s ? (t = i) : ((Pr = t), (t = s)),
          t === s && (t = ms())),
        t
      );
    }
    function ds() {
      var t, r, i, n;
      return (
        (t = Pr),
        (r = fs()) !== s
          ? (45 === e.charCodeAt(Pr)
              ? ((i = F), Pr++)
              : ((i = s), 0 === Cr && Rr(tt)),
            i !== s && (n = fs()) !== s
              ? ((br = t), (t = or(r, n)))
              : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        t
      );
    }
    function fs() {
      var t, r, i, n;
      return (
        (t = Pr),
        (r = Pr),
        (i = Pr),
        Cr++,
        (n = e.charAt(Pr)),
        re.test(n) ? Pr++ : ((n = s), 0 === Cr && Rr(rt)),
        Cr--,
        n === s ? (i = void 0) : ((Pr = i), (i = s)),
        i !== s && (n = es()) !== s ? (r = i = [i, n]) : ((Pr = r), (r = s)),
        (t = r !== s ? e.substring(t, Pr) : r) === s &&
          ((t = Pr),
          92 === e.charCodeAt(Pr)
            ? ((r = I), Pr++)
            : ((r = s), 0 === Cr && Rr(je)),
          r !== s && (i = ys()) !== s ? (t = i) : ((Pr = t), (t = s)),
          t === s && (t = ms())),
        t
      );
    }
    function ms() {
      var t, r;
      return (
        (t = Pr),
        92 === e.charCodeAt(Pr)
          ? ((r = I), Pr++)
          : ((r = s), 0 === Cr && Rr(je)),
        r !== s && ss() !== s ? ((br = t), (t = cr())) : ((Pr = t), (t = s)),
        t
      );
    }
    function ys() {
      var t, r, i, n;
      return (
        (t = (function () {
          var t;
          (t = gs()),
            t === s &&
              (t = (function () {
                var t, r, i, n;
                (t = Pr),
                  (r = Pr),
                  (i = Pr),
                  Cr++,
                  (n = (function () {
                    var t;
                    (t = gs()),
                      t === s &&
                        ((t = e.charAt(Pr)),
                        ie.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(lt)));
                    return t;
                  })()),
                  n === s && (n = rs());
                Cr--, n === s ? (i = void 0) : ((Pr = i), (i = s));
                i !== s && (n = es()) !== s
                  ? (r = i = [i, n])
                  : ((Pr = r), (r = s));
                t = r !== s ? e.substring(t, Pr) : r;
                return t;
              })());
          return t;
        })()),
        t === s &&
          ((t = Pr),
          48 === e.charCodeAt(Pr)
            ? ((r = M), Pr++)
            : ((r = s), 0 === Cr && Rr(st)),
          r !== s
            ? ((i = Pr),
              Cr++,
              (n = As()),
              Cr--,
              n === s ? (i = void 0) : ((Pr = i), (i = s)),
              i !== s ? ((br = t), (t = ur())) : ((Pr = t), (t = s)))
            : ((Pr = t), (t = s)),
          t === s &&
            ((t = (function () {
              var t, r, i, n, a, o;
              (t = Pr),
                120 === e.charCodeAt(Pr)
                  ? ((r = W), Pr++)
                  : ((r = s), 0 === Cr && Rr(ht));
              r !== s
                ? ((i = Pr),
                  (n = Pr),
                  (a = Es()) !== s && (o = Es()) !== s
                    ? (n = a = [a, o])
                    : ((Pr = n), (n = s)),
                  (i = n !== s ? e.substring(i, Pr) : n) !== s
                    ? ((br = t), (t = yr(i)))
                    : ((Pr = t), (t = s)))
                : ((Pr = t), (t = s));
              return t;
            })()),
            t === s && (t = xs()))),
        t
      );
    }
    function gs() {
      var t, r;
      return (
        (t = e.charAt(Pr)),
        se.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(it)),
        t === s &&
          ((t = Pr),
          98 === e.charCodeAt(Pr)
            ? ((r = $), Pr++)
            : ((r = s), 0 === Cr && Rr(nt)),
          r !== s && ((br = t), (r = pr())),
          (t = r) === s &&
            ((t = Pr),
            102 === e.charCodeAt(Pr)
              ? ((r = B), Pr++)
              : ((r = s), 0 === Cr && Rr(at)),
            r !== s && ((br = t), (r = lr())),
            (t = r) === s &&
              ((t = Pr),
              110 === e.charCodeAt(Pr)
                ? ((r = H), Pr++)
                : ((r = s), 0 === Cr && Rr(ot)),
              r !== s && ((br = t), (r = hr())),
              (t = r) === s &&
                ((t = Pr),
                114 === e.charCodeAt(Pr)
                  ? ((r = U), Pr++)
                  : ((r = s), 0 === Cr && Rr(ct)),
                r !== s && ((br = t), (r = dr())),
                (t = r) === s &&
                  ((t = Pr),
                  116 === e.charCodeAt(Pr)
                    ? ((r = j), Pr++)
                    : ((r = s), 0 === Cr && Rr(ut)),
                  r !== s && ((br = t), (r = fr())),
                  (t = r) === s &&
                    ((t = Pr),
                    118 === e.charCodeAt(Pr)
                      ? ((r = K), Pr++)
                      : ((r = s), 0 === Cr && Rr(pt)),
                    r !== s && ((br = t), (r = mr())),
                    (t = r))))))),
        t
      );
    }
    function xs() {
      var t, r, i, n, a, o, c, u;
      return (
        (t = Pr),
        117 === e.charCodeAt(Pr)
          ? ((r = z), Pr++)
          : ((r = s), 0 === Cr && Rr(dt)),
        r !== s
          ? ((i = Pr),
            (n = Pr),
            (a = Es()) !== s &&
            (o = Es()) !== s &&
            (c = Es()) !== s &&
            (u = Es()) !== s
              ? (n = a = [a, o, c, u])
              : ((Pr = n), (n = s)),
            (i = n !== s ? e.substring(i, Pr) : n) !== s
              ? ((br = t), (t = gr(i)))
              : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        t
      );
    }
    function As() {
      var t;
      return (
        (t = e.charAt(Pr)), ne.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(ft)), t
      );
    }
    function Es() {
      var t;
      return (
        (t = e.charAt(Pr)), ae.test(t) ? Pr++ : ((t = s), 0 === Cr && Rr(mt)), t
      );
    }
    function Ps() {
      var t, r, i, n;
      return (
        Cr++,
        (t = Pr),
        123 === e.charCodeAt(Pr)
          ? ((r = h), Pr++)
          : ((r = s), 0 === Cr && Rr(fe)),
        r !== s
          ? ((i = (function () {
              var e, t;
              return (e = Pr), (t = bs()), (br = e), (t = Ar(t)), (e = t), e;
            })()),
            125 === e.charCodeAt(Pr)
              ? ((n = d), Pr++)
              : ((n = s), 0 === Cr && Rr(me)),
            n !== s ? (t = i) : ((Pr = t), (t = s)))
          : ((Pr = t), (t = s)),
        Cr--,
        t === s && ((r = s), 0 === Cr && Rr(yt)),
        t
      );
    }
    function bs() {
      var t, r, i, n, a, o;
      if (
        ((t = Pr),
        (r = []),
        (i = []),
        (n = Pr),
        (a = Pr),
        Cr++,
        (o = e.charAt(Pr)),
        oe.test(o) ? Pr++ : ((o = s), 0 === Cr && Rr(gt)),
        Cr--,
        o === s ? (a = void 0) : ((Pr = a), (a = s)),
        a !== s && (o = es()) !== s ? (n = a = [a, o]) : ((Pr = n), (n = s)),
        n !== s)
      )
        for (; n !== s; )
          i.push(n),
            (n = Pr),
            (a = Pr),
            Cr++,
            (o = e.charAt(Pr)),
            oe.test(o) ? Pr++ : ((o = s), 0 === Cr && Rr(gt)),
            Cr--,
            o === s ? (a = void 0) : ((Pr = a), (a = s)),
            a !== s && (o = es()) !== s
              ? (n = a = [a, o])
              : ((Pr = n), (n = s));
      else i = s;
      for (
        i === s &&
        ((i = Pr),
        123 === e.charCodeAt(Pr)
          ? ((n = h), Pr++)
          : ((n = s), 0 === Cr && Rr(fe)),
        n !== s
          ? ((a = bs()),
            125 === e.charCodeAt(Pr)
              ? ((o = d), Pr++)
              : ((o = s), 0 === Cr && Rr(me)),
            o !== s ? (i = n = [n, a, o]) : ((Pr = i), (i = s)))
          : ((Pr = i), (i = s)));
        i !== s;

      ) {
        if (
          (r.push(i),
          (i = []),
          (n = Pr),
          (a = Pr),
          Cr++,
          (o = e.charAt(Pr)),
          oe.test(o) ? Pr++ : ((o = s), 0 === Cr && Rr(gt)),
          Cr--,
          o === s ? (a = void 0) : ((Pr = a), (a = s)),
          a !== s && (o = es()) !== s ? (n = a = [a, o]) : ((Pr = n), (n = s)),
          n !== s)
        )
          for (; n !== s; )
            i.push(n),
              (n = Pr),
              (a = Pr),
              Cr++,
              (o = e.charAt(Pr)),
              oe.test(o) ? Pr++ : ((o = s), 0 === Cr && Rr(gt)),
              Cr--,
              o === s ? (a = void 0) : ((Pr = a), (a = s)),
              a !== s && (o = es()) !== s
                ? (n = a = [a, o])
                : ((Pr = n), (n = s));
        else i = s;
        i === s &&
          ((i = Pr),
          123 === e.charCodeAt(Pr)
            ? ((n = h), Pr++)
            : ((n = s), 0 === Cr && Rr(fe)),
          n !== s
            ? ((a = bs()),
              125 === e.charCodeAt(Pr)
                ? ((o = d), Pr++)
                : ((o = s), 0 === Cr && Rr(me)),
              o !== s ? (i = n = [n, a, o]) : ((Pr = i), (i = s)))
            : ((Pr = i), (i = s)));
      }
      return (t = e.substring(t, Pr));
    }
    function vs() {
      var e, t;
      for (
        e = [], (t = ts()) === s && (t = ss()) === s && (t = is());
        t !== s;

      )
        e.push(t), (t = ts()) === s && (t = ss()) === s && (t = is());
      return e;
    }
    function Ss() {
      var t, r, i, n;
      if (
        ((t = []),
        (r = Pr),
        (i = vs()),
        59 === e.charCodeAt(Pr)
          ? ((n = c), Pr++)
          : ((n = s), 0 === Cr && Rr(pe)),
        n !== s ? (r = i = [i, n]) : ((Pr = r), (r = s)),
        r !== s)
      )
        for (; r !== s; )
          t.push(r),
            (r = Pr),
            (i = vs()),
            59 === e.charCodeAt(Pr)
              ? ((n = c), Pr++)
              : ((n = s), 0 === Cr && Rr(pe)),
            n !== s ? (r = i = [i, n]) : ((Pr = r), (r = s));
      else t = s;
      return (
        t === s &&
          ((t = Pr),
          (r = (function () {
            var e, t;
            for (e = [], (t = ts()) === s && (t = ns()); t !== s; )
              e.push(t), (t = ts()) === s && (t = ns());
            return e;
          })()),
          (i = as()) === s && (i = null),
          (n = ss()) !== s ? (t = r = [r, i, n]) : ((Pr = t), (t = s)),
          t === s &&
            ((t = Pr),
            (r = vs()),
            (i = (function () {
              var t, r;
              (t = Pr),
                Cr++,
                e.length > Pr
                  ? ((r = e.charAt(Pr)), Pr++)
                  : ((r = s), 0 === Cr && Rr(ce));
              Cr--, r === s ? (t = void 0) : ((Pr = t), (t = s));
              return t;
            })()),
            i !== s ? (t = r = [r, i]) : ((Pr = t), (t = s)))),
        t
      );
    }
    const Ts = t.reservedWords || [];
    if (((r = a()), t.peg$library))
      return {
        peg$result: r,
        peg$currPos: Pr,
        peg$FAILED: s,
        peg$maxFailExpected: Tr,
        peg$maxFailPos: Sr
      };
    if (r !== s && Pr === e.length) return r;
    throw (
      (r !== s && Pr < e.length && Rr({ type: 'end' }),
      (function (e, t, r) {
        return new peg$SyntaxError(peg$SyntaxError.buildMessage(e, t), e, t, r);
      })(
        Tr,
        Sr < e.length ? e.charAt(Sr) : null,
        Sr < e.length ? Or(Sr, Sr + 1) : Or(Sr, Sr)
      ))
    );
  }
  peg$subclass(peg$SyntaxError, Error),
    (peg$SyntaxError.prototype.format = function (e) {
      var t = 'Error: ' + this.message;
      if (this.location) {
        var r,
          s = null;
        for (r = 0; r < e.length; r++)
          if (e[r].source === this.location.source) {
            s = e[r].text.split(/\r\n|\n|\r/g);
            break;
          }
        var i = this.location.start,
          n =
            this.location.source &&
            'function' == typeof this.location.source.offset
              ? this.location.source.offset(i)
              : i,
          a = this.location.source + ':' + n.line + ':' + n.column;
        if (s) {
          var o = this.location.end,
            c = peg$padEnd('', n.line.toString().length, ' '),
            u = s[i.line - 1],
            p = (i.line === o.line ? o.column : u.length + 1) - i.column || 1;
          t +=
            '\n --\x3e ' +
            a +
            '\n' +
            c +
            ' |\n' +
            n.line +
            ' | ' +
            u +
            '\n' +
            c +
            ' | ' +
            peg$padEnd('', i.column - 1, ' ') +
            peg$padEnd('', p, '^');
        } else t += '\n at ' + a;
      }
      return t;
    }),
    (peg$SyntaxError.buildMessage = function (e, t) {
      var r = {
        literal: function (e) {
          return '"' + i(e.text) + '"';
        },
        class: function (e) {
          var t = e.parts.map(function (e) {
            return Array.isArray(e) ? n(e[0]) + '-' + n(e[1]) : n(e);
          });
          return '[' + (e.inverted ? '^' : '') + t.join('') + ']';
        },
        any: function () {
          return 'any character';
        },
        end: function () {
          return 'end of input';
        },
        other: function (e) {
          return e.description;
        }
      };
      function s(e) {
        return e.charCodeAt(0).toString(16).toUpperCase();
      }
      function i(e) {
        return e
          .replace(/\\/g, '\\\\')
          .replace(/"/g, '\\"')
          .replace(/\0/g, '\\0')
          .replace(/\t/g, '\\t')
          .replace(/\n/g, '\\n')
          .replace(/\r/g, '\\r')
          .replace(/[\x00-\x0F]/g, function (e) {
            return '\\x0' + s(e);
          })
          .replace(/[\x10-\x1F\x7F-\x9F]/g, function (e) {
            return '\\x' + s(e);
          });
      }
      function n(e) {
        return e
          .replace(/\\/g, '\\\\')
          .replace(/\]/g, '\\]')
          .replace(/\^/g, '\\^')
          .replace(/-/g, '\\-')
          .replace(/\0/g, '\\0')
          .replace(/\t/g, '\\t')
          .replace(/\n/g, '\\n')
          .replace(/\r/g, '\\r')
          .replace(/[\x00-\x0F]/g, function (e) {
            return '\\x0' + s(e);
          })
          .replace(/[\x10-\x1F\x7F-\x9F]/g, function (e) {
            return '\\x' + s(e);
          });
      }
      function a(e) {
        return r[e.type](e);
      }
      return (
        'Expected ' +
        (function (e) {
          var t,
            r,
            s = e.map(a);
          if ((s.sort(), s.length > 0)) {
            for (t = 1, r = 1; t < s.length; t++)
              s[t - 1] !== s[t] && ((s[r] = s[t]), r++);
            s.length = r;
          }
          switch (s.length) {
            case 1:
              return s[0];
            case 2:
              return s[0] + ' or ' + s[1];
            default:
              return s.slice(0, -1).join(', ') + ', or ' + s[s.length - 1];
          }
        })(e) +
        ' but ' +
        (function (e) {
          return e ? '"' + i(e) + '"' : 'end of input';
        })(t) +
        ' found.'
      );
    });
  var parser$1 = {
    StartRules: ['Grammar', 'ImportsAndSource'],
    SyntaxError: peg$SyntaxError,
    parse: peg$parse
  };
  const asts$5 = asts_1,
    op = opcodes_1,
    Stack = stack,
    VERSION$1 = version,
    { stringEscape: stringEscape, regexpClassEscape: regexpClassEscape } =
      utils,
    { SourceNode: SourceNode } = sourceMap,
    GrammarLocation$1 = grammarLocation,
    { parse: parse } = parser$1;
  function toSourceNode(e, t, r) {
    const s = GrammarLocation$1.offsetStart(t),
      i = s.line,
      n = s.column - 1,
      a = e.split('\n');
    return 1 === a.length
      ? new SourceNode(i, n, String(t.source), e, r)
      : new SourceNode(
          null,
          null,
          String(t.source),
          a.map(
            (e, s) =>
              new SourceNode(
                i + s,
                0 === s ? n : 0,
                String(t.source),
                s === a.length - 1 ? e : [e, '\n'],
                r
              )
          )
        );
  }
  function wrapInSourceNode(e, t, r, s, i) {
    if (r) {
      const n = GrammarLocation$1.offsetEnd(r);
      return new SourceNode(null, null, String(r.source), [
        e,
        toSourceNode(t, r, i),
        new SourceNode(n.line, n.column - 1, String(r.source), s)
      ]);
    }
    return new SourceNode(null, null, null, [e, t, s]);
  }
  function generateJS$1(e, t) {
    if (
      !(
        e.literals &&
        e.locations &&
        e.classes &&
        e.expectations &&
        e.functions &&
        e.importedNames
      )
    )
      throw new Error('generateJS: generate bytecode was not called.');
    const {
      literals: r,
      locations: s,
      classes: i,
      expectations: n,
      functions: a,
      importedNames: o
    } = e;
    if (!t.allowedStartRules)
      throw new Error('generateJS: options.allowedStartRules was not set.');
    const { allowedStartRules: c } = t,
      u = t.dependencies || {};
    function p(e) {
      let t = !0,
        r = 0;
      return (function e(s) {
        return Array.isArray(s)
          ? s.map(t => e(t))
          : s instanceof SourceNode
          ? (r++, (s.children = e(s.children)), r--, s)
          : ((s = t
              ? s.replace(/^(.+)$/gm, '  $1')
              : s.replace(/\n(\s*\S)/g, '\n  $1')),
            (t = !r || s.endsWith('\n')),
            s);
      })(e);
    }
    function l(e) {
      return 'peg$c' + e;
    }
    function h(e) {
      return 'peg$r' + e;
    }
    function d(e) {
      return 'peg$e' + e;
    }
    function f(e) {
      return 'peg$f' + e;
    }
    function m(e) {
      return 'peg$import' + e;
    }
    function y(e) {
      return 'peg$parse' + e;
    }
    function g() {
      return new SourceNode(null, null, t.grammarSource, [
        r
          .map(
            (e, t) => '  var ' + l(t) + ' = ' + ('"' + stringEscape(e) + '";')
          )
          .concat(
            '',
            i.map((e, t) => {
              return (
                '  var ' +
                h(t) +
                ' = ' +
                ('/^[' +
                  ((r = e).inverted ? '^' : '') +
                  r.value
                    .map(e =>
                      Array.isArray(e)
                        ? regexpClassEscape(e[0]) +
                          '-' +
                          regexpClassEscape(e[1])
                        : regexpClassEscape(e)
                    )
                    .join('') +
                  ']/' +
                  (r.ignoreCase ? 'i' : '') +
                  ';')
              );
              var r;
            })
          )
          .concat(
            '',
            n.map(
              (e, t) =>
                '  var ' +
                d(t) +
                ' = ' +
                (function (e) {
                  switch (e.type) {
                    case 'rule':
                      return (
                        'peg$otherExpectation("' + stringEscape(e.value) + '")'
                      );
                    case 'literal':
                      return (
                        'peg$literalExpectation("' +
                        stringEscape(e.value) +
                        '", ' +
                        e.ignoreCase +
                        ')'
                      );
                    case 'class':
                      return (
                        'peg$classExpectation([' +
                        e.value
                          .map(e =>
                            Array.isArray(e)
                              ? '["' +
                                stringEscape(e[0]) +
                                '", "' +
                                stringEscape(e[1]) +
                                '"]'
                              : '"' + stringEscape(e) + '"'
                          )
                          .join(', ') +
                        '], ' +
                        e.inverted +
                        ', ' +
                        e.ignoreCase +
                        ')'
                      );
                    case 'any':
                      return 'peg$anyExpectation()';
                    default:
                      throw new Error(
                        'Unknown expectation type (' + JSON.stringify(e) + ')'
                      );
                  }
                })(e) +
                ';'
            )
          )
          .concat('')
          .join('\n'),
        ...a.map(function (e, t) {
          return wrapInSourceNode(
            `\n  var ${f(t)} = function(${e.params.join(', ')}) {`,
            e.body,
            e.location,
            '};'
          );
        })
      ]);
    }
    function x(i) {
      const n = [],
        a = i.bytecode,
        c = new Stack(i.name, 's', 'var', a);
      const u = (function t(i) {
        let n = 0;
        const a = i.length,
          u = [];
        let g;
        function x(e, r, s) {
          const a = r + 3,
            o = i[n + a - 2],
            l = i[n + a - 1],
            [h, d] = c.checkedIf(
              n,
              () => ((n += a + o), (s || t)(i.slice(n - o, n))),
              l > 0 ? () => ((n += l), t(i.slice(n - l, n))) : null
            );
          u.push('if (' + e + ') {'),
            u.push(...p(h)),
            l > 0 && (u.push('} else {'), u.push(...p(d))),
            u.push('}');
        }
        function A(e, r, s) {
          const a = r + 3;
          let o =
              1 === s
                ? 'input.charAt(peg$currPos)'
                : 'input.substr(peg$currPos, ' + s + ')',
            p = null;
          i[n + a] === op.ACCEPT_N &&
            i[n + a + 1] === s &&
            (u.push(c.push(o)),
            (o = c.pop()),
            (p = e => {
              c.sp++;
              const r = t(e.slice(2));
              return (
                r.unshift(
                  1 === s ? 'peg$currPos++;' : 'peg$currPos += ' + s + ';'
                ),
                r
              );
            })),
            x(e(o, null !== p), r, p);
        }
        function E(e) {
          const r = i[n + 2 - 1],
            s = c.checkedLoop(n, () => ((n += 2 + r), t(i.slice(n - r, n))));
          u.push('while (' + e + ') {'), u.push(...p(s)), u.push('}');
        }
        function P(e) {
          const t = i[n + e - 1];
          return (
            f(i[n + 1]) +
            '(' +
            i
              .slice(n + e, n + e + t)
              .map(e => c.index(e))
              .join(', ') +
            ')'
          );
        }
        for (; n < a; )
          switch (i[n]) {
            case op.PUSH_EMPTY_STRING:
              u.push(c.push("''")), n++;
              break;
            case op.PUSH_CURR_POS:
              u.push(c.push('peg$currPos')), n++;
              break;
            case op.PUSH_UNDEFINED:
              u.push(c.push('undefined')), n++;
              break;
            case op.PUSH_NULL:
              u.push(c.push('null')), n++;
              break;
            case op.PUSH_FAILED:
              u.push(c.push('peg$FAILED')), n++;
              break;
            case op.PUSH_EMPTY_ARRAY:
              u.push(c.push('[]')), n++;
              break;
            case op.POP:
              c.pop(), n++;
              break;
            case op.POP_CURR_POS:
              u.push('peg$currPos = ' + c.pop() + ';'), n++;
              break;
            case op.POP_N:
              c.pop(i[n + 1]), (n += 2);
              break;
            case op.NIP:
              (g = c.pop()), c.pop(), u.push(c.push(g)), n++;
              break;
            case op.APPEND:
              (g = c.pop()), u.push(c.top() + '.push(' + g + ');'), n++;
              break;
            case op.WRAP:
              u.push(c.push('[' + c.pop(i[n + 1]).join(', ') + ']')), (n += 2);
              break;
            case op.TEXT:
              u.push(c.push('input.substring(' + c.pop() + ', peg$currPos)')),
                n++;
              break;
            case op.PLUCK: {
              const e = 3,
                t = i[n + e - 1],
                r = e + t;
              (g = i.slice(n + e, n + r)),
                (g =
                  1 === t
                    ? c.index(g[0])
                    : `[ ${g.map(e => c.index(e)).join(', ')} ]`),
                c.pop(i[n + 1]),
                u.push(c.push(g)),
                (n += r);
              break;
            }
            case op.IF:
              x(c.top(), 0);
              break;
            case op.IF_ERROR:
              x(c.top() + ' === peg$FAILED', 0);
              break;
            case op.IF_NOT_ERROR:
              x(c.top() + ' !== peg$FAILED', 0);
              break;
            case op.IF_LT:
              x(c.top() + '.length < ' + i[n + 1], 1);
              break;
            case op.IF_GE:
              x(c.top() + '.length >= ' + i[n + 1], 1);
              break;
            case op.IF_LT_DYNAMIC:
              x(c.top() + '.length < (' + c.index(i[n + 1]) + '|0)', 1);
              break;
            case op.IF_GE_DYNAMIC:
              x(c.top() + '.length >= (' + c.index(i[n + 1]) + '|0)', 1);
              break;
            case op.WHILE_NOT_ERROR:
              E(c.top() + ' !== peg$FAILED');
              break;
            case op.MATCH_ANY:
              x('input.length > peg$currPos', 0);
              break;
            case op.MATCH_STRING: {
              const e = i[n + 1],
                t = r[e];
              A(
                (r, s) =>
                  t.length > 1
                    ? `${r} === ${l(e)}`
                    : `${(r = s
                        ? `${r}.charCodeAt(0)`
                        : 'input.charCodeAt(peg$currPos)')} === ${t.charCodeAt(
                        0
                      )}`,
                1,
                t.length
              );
              break;
            }
            case op.MATCH_STRING_IC: {
              const e = i[n + 1];
              A(t => `${t}.toLowerCase() === ${l(e)}`, 1, r[e].length);
              break;
            }
            case op.MATCH_CHAR_CLASS: {
              const e = i[n + 1];
              A(t => `${h(e)}.test(${t})`, 1, 1);
              break;
            }
            case op.ACCEPT_N:
              u.push(
                c.push(
                  i[n + 1] > 1
                    ? 'input.substr(peg$currPos, ' + i[n + 1] + ')'
                    : 'input.charAt(peg$currPos)'
                )
              ),
                u.push(
                  i[n + 1] > 1
                    ? 'peg$currPos += ' + i[n + 1] + ';'
                    : 'peg$currPos++;'
                ),
                (n += 2);
              break;
            case op.ACCEPT_STRING:
              u.push(c.push(l(i[n + 1]))),
                u.push(
                  r[i[n + 1]].length > 1
                    ? 'peg$currPos += ' + r[i[n + 1]].length + ';'
                    : 'peg$currPos++;'
                ),
                (n += 2);
              break;
            case op.FAIL:
              u.push(c.push('peg$FAILED')),
                u.push(
                  'if (peg$silentFails === 0) { peg$fail(' +
                    d(i[n + 1]) +
                    '); }'
                ),
                (n += 2);
              break;
            case op.LOAD_SAVED_POS:
              u.push('peg$savedPos = ' + c.index(i[n + 1]) + ';'), (n += 2);
              break;
            case op.UPDATE_SAVED_POS:
              u.push('peg$savedPos = peg$currPos;'), n++;
              break;
            case op.CALL:
              (g = P(4)),
                c.pop(i[n + 2]),
                u.push(c.push(g)),
                (n += 4 + i[n + 3]);
              break;
            case op.RULE:
              u.push(c.push(y(e.rules[i[n + 1]].name) + '()')), (n += 2);
              break;
            case op.LIBRARY_RULE: {
              const e = i[n + 2],
                t = -1 === e ? '' : ', "' + o[e] + '"';
              u.push(c.push('peg$callLibrary(' + m(i[n + 1]) + t + ')')),
                (n += 3);
              break;
            }
            case op.SILENT_FAILS_ON:
              u.push('peg$silentFails++;'), n++;
              break;
            case op.SILENT_FAILS_OFF:
              u.push('peg$silentFails--;'), n++;
              break;
            case op.SOURCE_MAP_PUSH:
              c.sourceMapPush(u, s[i[n + 1]]), (n += 2);
              break;
            case op.SOURCE_MAP_POP:
              c.sourceMapPop(), n++;
              break;
            case op.SOURCE_MAP_LABEL_PUSH:
              (c.labels[i[n + 1]] = {
                label: r[i[n + 2]],
                location: s[i[n + 3]]
              }),
                (n += 4);
              break;
            case op.SOURCE_MAP_LABEL_POP:
              delete c.labels[i[n + 1]], (n += 2);
              break;
            default:
              throw new Error('Invalid opcode: ' + i[n] + '.');
          }
        return u;
      })(a);
      return (
        n.push(
          wrapInSourceNode(
            'function ',
            y(i.name),
            i.nameLocation,
            '() {\n',
            i.name
          )
        ),
        t.trace && n.push('  var startPos = peg$currPos;'),
        n.push(p(c.defines())),
        n.push(
          ...p(
            (function (r, s) {
              const i = [];
              return (
                i.push(''),
                t.trace &&
                  i.push(
                    'peg$tracer.trace({',
                    '  type: "rule.enter",',
                    '  rule: ' + r + ',',
                    '  location: peg$computeLocation(startPos, startPos, true)',
                    '});',
                    ''
                  ),
                t.cache &&
                  (i.push(
                    'var key = peg$currPos * ' +
                      e.rules.length +
                      ' + ' +
                      s +
                      ';',
                    'var cached = peg$resultsCache[key];',
                    '',
                    'if (cached) {',
                    '  peg$currPos = cached.nextPos;',
                    ''
                  ),
                  t.trace &&
                    i.push(
                      'if (cached.result !== peg$FAILED) {',
                      '  peg$tracer.trace({',
                      '    type: "rule.match",',
                      '    rule: ' + r + ',',
                      '    result: cached.result,',
                      '    location: peg$computeLocation(startPos, peg$currPos, true)',
                      '  });',
                      '} else {',
                      '  peg$tracer.trace({',
                      '    type: "rule.fail",',
                      '    rule: ' + r + ',',
                      '    location: peg$computeLocation(startPos, startPos, true)',
                      '  });',
                      '}',
                      ''
                    ),
                  i.push('  return cached.result;', '}', '')),
                i
              );
            })('"' + stringEscape(i.name) + '"', asts$5.indexOfRule(e, i.name))
          )
        ),
        n.push(...p(u)),
        n.push(
          ...p(
            (function (e, r) {
              const s = [];
              return (
                t.cache &&
                  s.push(
                    '',
                    'peg$resultsCache[key] = { nextPos: peg$currPos, result: ' +
                      r +
                      ' };'
                  ),
                t.trace &&
                  s.push(
                    '',
                    'if (' + r + ' !== peg$FAILED) {',
                    '  peg$tracer.trace({',
                    '    type: "rule.match",',
                    '    rule: ' + e + ',',
                    '    result: ' + r + ',',
                    '    location: peg$computeLocation(startPos, peg$currPos, true)',
                    '  });',
                    '} else {',
                    '  peg$tracer.trace({',
                    '    type: "rule.fail",',
                    '    rule: ' + e + ',',
                    '    location: peg$computeLocation(startPos, startPos, true)',
                    '  });',
                    '}'
                  ),
                s.push('', 'return ' + r + ';'),
                s
              );
            })('"' + stringEscape(i.name) + '"', c.result())
          )
        ),
        n.push('}'),
        n
      );
    }
    function A(e) {
      return e.codeLocation
        ? toSourceNode(e.code, e.codeLocation, '$' + e.type)
        : e.code;
    }
    e.code = (function (r) {
      function s() {
        return [
          `// @generated by Peggy ${VERSION$1}.`,
          '//',
          '// https://peggyjs.org/'
        ];
      }
      function i() {
        const e = ['{'];
        return (
          t.trace && e.push('  DefaultTracer: peg$DefaultTracer,'),
          t.allowedStartRules &&
            e.push(
              '  StartRules: [' +
                t.allowedStartRules.map(e => '"' + e + '"').join(', ') +
                '],'
            ),
          e.push('  SyntaxError: peg$SyntaxError,', '  parse: peg$parse'),
          e.push('}'),
          e.join('\n')
        );
      }
      const n = {
          bare() {
            if (Object.keys(u).length > 0 || e.imports.length > 0)
              throw new Error("Dependencies not supported in format 'bare'.");
            return [
              ...s(),
              '(function() {',
              '  "use strict";',
              '',
              r,
              '',
              p('return ' + i() + ';'),
              '})()'
            ];
          },
          commonjs() {
            const t = Object.keys(u),
              n = s();
            n.push('', '"use strict";', ''),
              t.length > 0 &&
                (t.forEach(e => {
                  n.push(
                    'var ' + e + ' = require("' + stringEscape(u[e]) + '");'
                  );
                }),
                n.push(''));
            const a = e.imports.length;
            for (let t = 0; t < a; t++)
              n.push(
                'var ' +
                  m(t) +
                  ' = require("' +
                  stringEscape(e.imports[t].from.module) +
                  '");'
              );
            return n.push('', r, '', 'module.exports = ' + i() + ';'), n;
          },
          es() {
            const i = Object.keys(u),
              n = s();
            n.push(''),
              i.length > 0 &&
                (i.forEach(e => {
                  n.push('import ' + e + ' from "' + stringEscape(u[e]) + '";');
                }),
                n.push(''));
            for (let t = 0; t < e.imports.length; t++)
              n.push(
                'import * as ' +
                  m(t) +
                  ' from "' +
                  stringEscape(e.imports[t].from.module) +
                  '";'
              );
            return (
              n.push('', r, ''),
              n.push(
                'const peg$allowedStartRules = [',
                '  ' +
                  (t.allowedStartRules
                    ? t.allowedStartRules.map(e => '"' + e + '"').join(',\n  ')
                    : ''),
                '];',
                ''
              ),
              n.push('export {'),
              t.trace && n.push('  peg$DefaultTracer as DefaultTracer,'),
              n.push(
                '  peg$allowedStartRules as StartRules,',
                '  peg$SyntaxError as SyntaxError,',
                '  peg$parse as parse',
                '};'
              ),
              n
            );
          },
          amd() {
            if (e.imports.length > 0)
              throw new Error("Imports are not supported in format 'amd'.");
            const t = Object.keys(u),
              n =
                '[' +
                t
                  .map(e => u[e])
                  .map(e => '"' + stringEscape(e) + '"')
                  .join(', ') +
                ']',
              a = t.join(', ');
            return [
              ...s(),
              'define(' + n + ', function(' + a + ') {',
              '  "use strict";',
              '',
              r,
              '',
              p('return ' + i() + ';'),
              '});'
            ];
          },
          globals() {
            if (Object.keys(u).length > 0 || e.imports.length > 0)
              throw new Error(
                "Dependencies not supported in format 'globals'."
              );
            if (!t.exportVar) throw new Error('No export variable defined');
            return [
              ...s(),
              '(function(root) {',
              '  "use strict";',
              '',
              r,
              '',
              p('root.' + t.exportVar + ' = ' + i() + ';'),
              '})(this);'
            ];
          },
          umd() {
            if (e.imports.length > 0)
              throw new Error("Imports are not supported in format 'umd'.");
            const n = Object.keys(u),
              a = n.map(e => u[e]),
              o =
                '[' + a.map(e => '"' + stringEscape(e) + '"').join(', ') + ']',
              c = a.map(e => 'require("' + stringEscape(e) + '")').join(', '),
              l = n.join(', '),
              h = s();
            return (
              h.push(
                '(function(root, factory) {',
                '  if (typeof define === "function" && define.amd) {',
                '    define(' + o + ', factory);',
                '  } else if (typeof module === "object" && module.exports) {',
                '    module.exports = factory(' + c + ');'
              ),
              t.exportVar &&
                h.push(
                  '  } else {',
                  '    root.' + t.exportVar + ' = factory();'
                ),
              h.push(
                '  }',
                '})(this, function(' + l + ') {',
                '  "use strict";',
                '',
                r,
                '',
                p('return ' + i() + ';'),
                '});'
              ),
              h
            );
          }
        },
        a = n[t.format || 'bare']();
      return new SourceNode(
        null,
        null,
        t.grammarSource,
        a.map(e => (e instanceof SourceNode ? e : e + '\n'))
      );
    })(
      (function () {
        const r = [];
        let s = e.topLevelInitializer;
        if (s)
          if (Array.isArray(s)) {
            if ('es' === t.format) {
              const e = [],
                t = [];
              for (const r of s) {
                const [s, i] = parse(r.code, {
                  startRule: 'ImportsAndSource',
                  grammarSource: new GrammarLocation$1(
                    r.codeLocation.source,
                    r.codeLocation.start
                  )
                });
                s.code ? (e.push(s), t.push(i)) : t.push(r);
              }
              s = t.concat(e);
            }
            const e = s.slice(0).reverse();
            for (const t of e) r.push(A(t)), r.push('');
          } else r.push(A(s)), r.push('');
        r.push(
          'function peg$subclass(child, parent) {',
          '  function C() { this.constructor = child; }',
          '  C.prototype = parent.prototype;',
          '  child.prototype = new C();',
          '}',
          '',
          'function peg$SyntaxError(message, expected, found, location) {',
          '  var self = Error.call(this, message);',
          '  // istanbul ignore next Check is a necessary evil to support older environments',
          '  if (Object.setPrototypeOf) {',
          '    Object.setPrototypeOf(self, peg$SyntaxError.prototype);',
          '  }',
          '  self.expected = expected;',
          '  self.found = found;',
          '  self.location = location;',
          '  self.name = "SyntaxError";',
          '  return self;',
          '}',
          '',
          'peg$subclass(peg$SyntaxError, Error);',
          '',
          'function peg$padEnd(str, targetLength, padString) {',
          '  padString = padString || " ";',
          '  if (str.length > targetLength) { return str; }',
          '  targetLength -= str.length;',
          '  padString += padString.repeat(targetLength);',
          '  return str + padString.slice(0, targetLength);',
          '}',
          '',
          'peg$SyntaxError.prototype.format = function(sources) {',
          '  var str = "Error: " + this.message;',
          '  if (this.location) {',
          '    var src = null;',
          '    var k;',
          '    for (k = 0; k < sources.length; k++) {',
          '      if (sources[k].source === this.location.source) {',
          '        src = sources[k].text.split(/\\r\\n|\\n|\\r/g);',
          '        break;',
          '      }',
          '    }',
          '    var s = this.location.start;',
          '    var offset_s = (this.location.source && (typeof this.location.source.offset === "function"))',
          '      ? this.location.source.offset(s)',
          '      : s;',
          '    var loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;',
          '    if (src) {',
          '      var e = this.location.end;',
          '      var filler = peg$padEnd("", offset_s.line.toString().length, \' \');',
          '      var line = src[s.line - 1];',
          '      var last = s.line === e.line ? e.column : line.length + 1;',
          '      var hatLen = (last - s.column) || 1;',
          '      str += "\\n --\x3e " + loc + "\\n"',
          '          + filler + " |\\n"',
          '          + offset_s.line + " | " + line + "\\n"',
          '          + filler + " | " + peg$padEnd("", s.column - 1, \' \')',
          '          + peg$padEnd("", hatLen, "^");',
          '    } else {',
          '      str += "\\n at " + loc;',
          '    }',
          '  }',
          '  return str;',
          '};',
          '',
          'peg$SyntaxError.buildMessage = function(expected, found) {',
          '  var DESCRIBE_EXPECTATION_FNS = {',
          '    literal: function(expectation) {',
          '      return "\\"" + literalEscape(expectation.text) + "\\"";',
          '    },',
          '',
          '    class: function(expectation) {',
          '      var escapedParts = expectation.parts.map(function(part) {',
          '        return Array.isArray(part)',
          '          ? classEscape(part[0]) + "-" + classEscape(part[1])',
          '          : classEscape(part);',
          '      });',
          '',
          '      return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]";',
          '    },',
          '',
          '    any: function() {',
          '      return "any character";',
          '    },',
          '',
          '    end: function() {',
          '      return "end of input";',
          '    },',
          '',
          '    other: function(expectation) {',
          '      return expectation.description;',
          '    }',
          '  };',
          '',
          '  function hex(ch) {',
          '    return ch.charCodeAt(0).toString(16).toUpperCase();',
          '  }',
          '',
          '  function literalEscape(s) {',
          '    return s',
          '      .replace(/\\\\/g, "\\\\\\\\")',
          '      .replace(/"/g,  "\\\\\\"")',
          '      .replace(/\\0/g, "\\\\0")',
          '      .replace(/\\t/g, "\\\\t")',
          '      .replace(/\\n/g, "\\\\n")',
          '      .replace(/\\r/g, "\\\\r")',
          '      .replace(/[\\x00-\\x0F]/g,          function(ch) { return "\\\\x0" + hex(ch); })',
          '      .replace(/[\\x10-\\x1F\\x7F-\\x9F]/g, function(ch) { return "\\\\x"  + hex(ch); });',
          '  }',
          '',
          '  function classEscape(s) {',
          '    return s',
          '      .replace(/\\\\/g, "\\\\\\\\")',
          '      .replace(/\\]/g, "\\\\]")',
          '      .replace(/\\^/g, "\\\\^")',
          '      .replace(/-/g,  "\\\\-")',
          '      .replace(/\\0/g, "\\\\0")',
          '      .replace(/\\t/g, "\\\\t")',
          '      .replace(/\\n/g, "\\\\n")',
          '      .replace(/\\r/g, "\\\\r")',
          '      .replace(/[\\x00-\\x0F]/g,          function(ch) { return "\\\\x0" + hex(ch); })',
          '      .replace(/[\\x10-\\x1F\\x7F-\\x9F]/g, function(ch) { return "\\\\x"  + hex(ch); });',
          '  }',
          '',
          '  function describeExpectation(expectation) {',
          '    return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);',
          '  }',
          '',
          '  function describeExpected(expected) {',
          '    var descriptions = expected.map(describeExpectation);',
          '    var i, j;',
          '',
          '    descriptions.sort();',
          '',
          '    if (descriptions.length > 0) {',
          '      for (i = 1, j = 1; i < descriptions.length; i++) {',
          '        if (descriptions[i - 1] !== descriptions[i]) {',
          '          descriptions[j] = descriptions[i];',
          '          j++;',
          '        }',
          '      }',
          '      descriptions.length = j;',
          '    }',
          '',
          '    switch (descriptions.length) {',
          '      case 1:',
          '        return descriptions[0];',
          '',
          '      case 2:',
          '        return descriptions[0] + " or " + descriptions[1];',
          '',
          '      default:',
          '        return descriptions.slice(0, -1).join(", ")',
          '          + ", or "',
          '          + descriptions[descriptions.length - 1];',
          '    }',
          '  }',
          '',
          '  function describeFound(found) {',
          '    return found ? "\\"" + literalEscape(found) + "\\"" : "end of input";',
          '  }',
          '',
          '  return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";',
          '};',
          ''
        ),
          t.trace &&
            r.push(
              'function peg$DefaultTracer() {',
              '  this.indentLevel = 0;',
              '}',
              '',
              'peg$DefaultTracer.prototype.trace = function(event) {',
              '  var that = this;',
              '',
              '  function log(event) {',
              '    function repeat(string, n) {',
              '       var result = "", i;',
              '',
              '       for (i = 0; i < n; i++) {',
              '         result += string;',
              '       }',
              '',
              '       return result;',
              '    }',
              '',
              '    function pad(string, length) {',
              '      return string + repeat(" ", length - string.length);',
              '    }',
              '',
              '    if (typeof console === "object") {',
              '      console.log(',
              '        event.location.start.line + ":" + event.location.start.column + "-"',
              '          + event.location.end.line + ":" + event.location.end.column + " "',
              '          + pad(event.type, 10) + " "',
              '          + repeat("  ", that.indentLevel) + event.rule',
              '      );',
              '    }',
              '  }',
              '',
              '  switch (event.type) {',
              '    case "rule.enter":',
              '      log(event);',
              '      this.indentLevel++;',
              '      break;',
              '',
              '    case "rule.match":',
              '      this.indentLevel--;',
              '      log(event);',
              '      break;',
              '',
              '    case "rule.fail":',
              '      this.indentLevel--;',
              '      log(event);',
              '      break;',
              '',
              '    default:',
              '      throw new Error("Invalid event type: " + event.type + ".");',
              '  }',
              '};',
              ''
            );
        const i = '{ ' + c.map(e => e + ': ' + y(e)).join(', ') + ' }',
          n = y(c[0]);
        if (
          (r.push(
            'function peg$parse(input, options) {',
            '  options = options !== undefined ? options : {};',
            '',
            '  var peg$FAILED = {};',
            '  var peg$source = options.grammarSource;',
            '',
            '  var peg$startRuleFunctions = ' + i + ';',
            '  var peg$startRuleFunction = ' + n + ';',
            '',
            g(),
            '',
            '  var peg$currPos = options.peg$currPos | 0;',
            '  var peg$savedPos = peg$currPos;',
            '  var peg$posDetailsCache = [{ line: 1, column: 1 }];',
            '  var peg$maxFailPos = peg$currPos;',
            '  var peg$maxFailExpected = options.peg$maxFailExpected || [];',
            '  var peg$silentFails = options.peg$silentFails | 0;',
            ''
          ),
          t.cache && r.push('  var peg$resultsCache = {};', ''),
          t.trace &&
            r.push(
              '  var peg$tracer = "tracer" in options ? options.tracer : new peg$DefaultTracer();',
              ''
            ),
          r.push(
            '  var peg$result;',
            '',
            '  if (options.startRule) {',
            '    if (!(options.startRule in peg$startRuleFunctions)) {',
            '      throw new Error("Can\'t start parsing from rule \\"" + options.startRule + "\\".");',
            '    }',
            '',
            '    peg$startRuleFunction = peg$startRuleFunctions[options.startRule];',
            '  }',
            '',
            '  function text() {',
            '    return input.substring(peg$savedPos, peg$currPos);',
            '  }',
            '',
            '  function offset() {',
            '    return peg$savedPos;',
            '  }',
            '',
            '  function range() {',
            '    return {',
            '      source: peg$source,',
            '      start: peg$savedPos,',
            '      end: peg$currPos',
            '    };',
            '  }',
            '',
            '  function location() {',
            '    return peg$computeLocation(peg$savedPos, peg$currPos);',
            '  }',
            '',
            '  function expected(description, location) {',
            '    location = location !== undefined',
            '      ? location',
            '      : peg$computeLocation(peg$savedPos, peg$currPos);',
            '',
            '    throw peg$buildStructuredError(',
            '      [peg$otherExpectation(description)],',
            '      input.substring(peg$savedPos, peg$currPos),',
            '      location',
            '    );',
            '  }',
            '',
            '  function error(message, location) {',
            '    location = location !== undefined',
            '      ? location',
            '      : peg$computeLocation(peg$savedPos, peg$currPos);',
            '',
            '    throw peg$buildSimpleError(message, location);',
            '  }',
            '',
            '  function peg$literalExpectation(text, ignoreCase) {',
            '    return { type: "literal", text: text, ignoreCase: ignoreCase };',
            '  }',
            '',
            '  function peg$classExpectation(parts, inverted, ignoreCase) {',
            '    return { type: "class", parts: parts, inverted: inverted, ignoreCase: ignoreCase };',
            '  }',
            '',
            '  function peg$anyExpectation() {',
            '    return { type: "any" };',
            '  }',
            '',
            '  function peg$endExpectation() {',
            '    return { type: "end" };',
            '  }',
            '',
            '  function peg$otherExpectation(description) {',
            '    return { type: "other", description: description };',
            '  }',
            '',
            '  function peg$computePosDetails(pos) {',
            '    var details = peg$posDetailsCache[pos];',
            '    var p;',
            '',
            '    if (details) {',
            '      return details;',
            '    } else {',
            '      if (pos >= peg$posDetailsCache.length) {',
            '        p = peg$posDetailsCache.length - 1;',
            '      } else {',
            '        p = pos;',
            '        while (!peg$posDetailsCache[--p]) {}',
            '      }',
            '',
            '      details = peg$posDetailsCache[p];',
            '      details = {',
            '        line: details.line,',
            '        column: details.column',
            '      };',
            '',
            '      while (p < pos) {',
            '        if (input.charCodeAt(p) === 10) {',
            '          details.line++;',
            '          details.column = 1;',
            '        } else {',
            '          details.column++;',
            '        }',
            '',
            '        p++;',
            '      }',
            '',
            '      peg$posDetailsCache[pos] = details;',
            '',
            '      return details;',
            '    }',
            '  }',
            '',
            '  function peg$computeLocation(startPos, endPos, offset) {',
            '    var startPosDetails = peg$computePosDetails(startPos);',
            '    var endPosDetails = peg$computePosDetails(endPos);',
            '',
            '    var res = {',
            '      source: peg$source,',
            '      start: {',
            '        offset: startPos,',
            '        line: startPosDetails.line,',
            '        column: startPosDetails.column',
            '      },',
            '      end: {',
            '        offset: endPos,',
            '        line: endPosDetails.line,',
            '        column: endPosDetails.column',
            '      }',
            '    };',
            '    if (offset && peg$source && (typeof peg$source.offset === "function")) {',
            '      res.start = peg$source.offset(res.start);',
            '      res.end = peg$source.offset(res.end);',
            '    }',
            '    return res;',
            '  }',
            '',
            '  function peg$fail(expected) {',
            '    if (peg$currPos < peg$maxFailPos) { return; }',
            '',
            '    if (peg$currPos > peg$maxFailPos) {',
            '      peg$maxFailPos = peg$currPos;',
            '      peg$maxFailExpected = [];',
            '    }',
            '',
            '    peg$maxFailExpected.push(expected);',
            '  }',
            '',
            '  function peg$buildSimpleError(message, location) {',
            '    return new peg$SyntaxError(message, null, null, location);',
            '  }',
            '',
            '  function peg$buildStructuredError(expected, found, location) {',
            '    return new peg$SyntaxError(',
            '      peg$SyntaxError.buildMessage(expected, found),',
            '      expected,',
            '      found,',
            '      location',
            '    );',
            '  }',
            ''
          ),
          e.imports.length > 0 &&
            r.push(
              '  var peg$assign = Object.assign || function(t) {',
              '    var i, s;',
              '    for (i = 1; i < arguments.length; i++) {',
              '      s = arguments[i];',
              '      for (var p in s) {',
              '        if (Object.prototype.hasOwnProperty.call(s, p)) {',
              '          t[p] = s[p];',
              '        }',
              '      }',
              '    }',
              '    return t;',
              '  };',
              '',
              '  function peg$callLibrary(lib, startRule) {',
              '    const opts = peg$assign({}, options, {',
              '      startRule: startRule,',
              '      peg$currPos: peg$currPos,',
              '      peg$silentFails: peg$silentFails,',
              '      peg$library: true,',
              '      peg$maxFailExpected: peg$maxFailExpected',
              '    });',
              '    const res = lib.parse(input, opts);',
              '    peg$currPos = res.peg$currPos;',
              '    peg$maxFailPos = res.peg$maxFailPos;',
              '    peg$maxFailExpected = res.peg$maxFailExpected;',
              '    return (res.peg$result === res.peg$FAILED) ? peg$FAILED : res.peg$result;',
              '  }',
              ''
            ),
          e.rules.forEach(e => {
            r.push(...p(x(e))), r.push('');
          }),
          e.initializer)
        )
          if (Array.isArray(e.initializer))
            for (const t of e.initializer) r.push(A(t)), r.push('');
          else r.push(A(e.initializer)), r.push('');
        return (
          r.push(
            '  peg$result = peg$startRuleFunction();',
            '',
            '  if (options.peg$library) {',
            '    return /** @type {any} */ ({',
            '      peg$result,',
            '      peg$currPos,',
            '      peg$FAILED,',
            '      peg$maxFailExpected,',
            '      peg$maxFailPos',
            '    });',
            '  }',
            '  if (peg$result !== peg$FAILED && peg$currPos === input.length) {',
            '    return peg$result;',
            '  } else {',
            '    if (peg$result !== peg$FAILED && peg$currPos < input.length) {',
            '      peg$fail(peg$endExpectation());',
            '    }',
            '',
            '    throw peg$buildStructuredError(',
            '      peg$maxFailExpected,',
            '      peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null,',
            '      peg$maxFailPos < input.length',
            '        ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1)',
            '        : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)',
            '    );',
            '  }',
            '}'
          ),
          new SourceNode(
            null,
            null,
            t.grammarSource,
            r.map(e => (e instanceof SourceNode ? e : e + '\n'))
          )
        );
      })()
    );
  }
  var generateJs = generateJS$1;
  const asts$4 = asts_1,
    visitor$8 = visitor_1;
  function removeProxyRules$1(e, t, r) {
    const s = [];
    e.rules.forEach((i, n) => {
      var a;
      'rule' === (a = i).type &&
        'rule_ref' === a.expression.type &&
        (!(function (e, t, s) {
          visitor$8.build({
            rule_ref(i) {
              i.name === t &&
                ((i.name = s),
                r.info(
                  `Proxy rule "${t}" replaced by the rule "${s}"`,
                  i.location,
                  [
                    {
                      message: 'This rule will be used',
                      location: asts$4.findRule(e, s).nameLocation
                    }
                  ]
                ));
            }
          })(e);
        })(e, i.name, i.expression.name),
        -1 === t.allowedStartRules.indexOf(i.name) && s.push(n));
    }),
      s.reverse(),
      s.forEach(t => {
        e.rules.splice(t, 1);
      });
  }
  var removeProxyRules_1 = removeProxyRules$1;
  const visitor$7 = visitor_1;
  function cloneOver(e, t) {
    const r = e,
      s = t;
    Object.keys(r).forEach(e => delete r[e]),
      Object.keys(s).forEach(e => {
        r[e] = s[e];
      });
  }
  function cleanParts(e) {
    e.sort((e, t) => {
      const [r, s] = Array.isArray(e) ? e : [e, e],
        [i, n] = Array.isArray(t) ? t : [t, t];
      return r !== i ? (r < i ? -1 : 1) : s !== n ? (s > n ? -1 : 1) : 0;
    });
    let t = '',
      r = '';
    for (let s = 0; s < e.length; s++) {
      const i = e[s],
        [n, a] = Array.isArray(i) ? i : [i, i];
      a <= r
        ? e.splice(s--, 1)
        : r.charCodeAt(0) + 1 >= n.charCodeAt(0)
        ? (e.splice(s--, 1), (e[s] = [t, (r = a)]))
        : ((t = n), (r = a));
    }
    return e;
  }
  function mergeCharacterClasses$1(e) {
    const t = Object.create(null);
    e.rules.forEach(e => (t[e.name] = e.expression));
    const r = Object.create(null),
      [s, i] = [
        (e, n) => {
          if ('class' === e.type && !e.inverted)
            return n && ((e = { ...e }).parts = [...e.parts]), e;
          if ('literal' === e.type && 1 === e.value.length)
            return {
              type: 'class',
              parts: [e.value],
              inverted: !1,
              ignoreCase: e.ignoreCase,
              location: e.location
            };
          if ('rule_ref' === e.type) {
            const n = t[e.name];
            if (n) {
              r[e.name] || ((r[e.name] = !0), i(n));
              const t = s(n, !0);
              return t && (t.location = e.location), t;
            }
          }
          return null;
        },
        visitor$7.build({
          choice(e) {
            let t = null,
              r = !1;
            e.alternatives.forEach((n, a) => {
              i(n);
              const o = s(n);
              o
                ? t && t.ignoreCase === o.ignoreCase
                  ? (t.parts.push(...o.parts),
                    (e.alternatives[a - 1] = t),
                    (e.alternatives[a] = t),
                    (t.location = {
                      source: t.location.source,
                      start: t.location.start,
                      end: o.location.end
                    }),
                    (r = !0))
                  : (t = o)
                : (t = null);
            }),
              r &&
                ((e.alternatives = e.alternatives.filter(
                  (e, t, r) => !t || e !== r[t - 1]
                )),
                e.alternatives.forEach((t, r) => {
                  'class' === t.type &&
                    ((t.parts = cleanParts(t.parts)),
                    1 !== t.parts.length ||
                      Array.isArray(t.parts[0]) ||
                      t.inverted ||
                      (e.alternatives[r] = {
                        type: 'literal',
                        value: t.parts[0],
                        ignoreCase: t.ignoreCase,
                        location: t.location
                      }));
                }),
                1 === e.alternatives.length && cloneOver(e, e.alternatives[0]));
          },
          text(e) {
            if (
              (i(e.expression),
              'class' === e.expression.type || 'literal' === e.expression.type)
            ) {
              const t = e.location;
              cloneOver(e, e.expression), (e.location = t);
            }
          }
        })
      ];
    e.rules.forEach(e => {
      (r[e.name] = !0), i(e.expression);
    });
  }
  var mergeCharacterClasses_1 = mergeCharacterClasses$1;
  function reportDuplicateImports$1(e, t, r) {
    const s = {};
    for (const t of e.imports)
      for (const e of t.what)
        'import_binding_all' === e.type &&
          (Object.prototype.hasOwnProperty.call(s, e.binding) &&
            r.error(`Module "${e.binding}" is already imported`, e.location, [
              { message: 'Original module location', location: s[e.binding] }
            ]),
          (s[e.binding] = e.location));
  }
  var reportDuplicateImports_1 = reportDuplicateImports$1;
  const visitor$6 = visitor_1;
  function reportDuplicateLabels$1(e, t, r) {
    function s(e) {
      const t = {};
      return (
        Object.keys(e).forEach(r => {
          t[r] = e[r];
        }),
        t
      );
    }
    function i(e, t) {
      n(e.expression, s(t));
    }
    const n = visitor$6.build({
      rule(e) {
        n(e.expression, {});
      },
      choice(e, t) {
        e.alternatives.forEach(e => {
          n(e, s(t));
        });
      },
      action: i,
      labeled(e, t) {
        const s = e.label;
        s &&
          Object.prototype.hasOwnProperty.call(t, s) &&
          r.error(`Label "${e.label}" is already defined`, e.labelLocation, [
            { message: 'Original label location', location: t[s] }
          ]),
          n(e.expression, t),
          (t[e.label] = e.labelLocation);
      },
      text: i,
      simple_and: i,
      simple_not: i,
      optional: i,
      zero_or_more: i,
      one_or_more: i,
      repeated(e, t) {
        e.delimiter && n(e.delimiter, s(t)), n(e.expression, s(t));
      },
      group: i
    });
    n(e);
  }
  var reportDuplicateLabels_1 = reportDuplicateLabels$1;
  const visitor$5 = visitor_1;
  function reportDuplicateRules$1(e, t, r) {
    const s = {};
    visitor$5.build({
      rule(e) {
        Object.prototype.hasOwnProperty.call(s, e.name)
          ? r.error(`Rule "${e.name}" is already defined`, e.nameLocation, [
              { message: 'Original rule location', location: s[e.name] }
            ])
          : (s[e.name] = e.nameLocation);
      }
    })(e);
  }
  var reportDuplicateRules_1 = reportDuplicateRules$1;
  const asts$3 = asts_1,
    visitor$4 = visitor_1;
  function reportInfiniteRecursion$1(e, t, r) {
    const s = [],
      i = [],
      n = visitor$4.build({
        rule(e) {
          r.errors > 0 || (s.push(e.name), n(e.expression), s.pop());
        },
        sequence(t) {
          r.errors > 0 ||
            t.elements.every(
              t => (
                n(t), !(r.errors > 0) && !asts$3.alwaysConsumesOnSuccess(e, t)
              )
            );
        },
        repeated(t) {
          r.errors > 0 ||
            (n(t.expression),
            t.delimiter &&
              !asts$3.alwaysConsumesOnSuccess(e, t.expression) &&
              n(t.delimiter));
        },
        rule_ref(t) {
          if (r.errors > 0) return;
          i.push(t);
          const a = asts$3.findRule(e, t.name);
          if (-1 !== s.indexOf(t.name))
            return (
              s.push(t.name),
              void r.error(
                'Possible infinite loop when parsing (left recursion: ' +
                  s.join(' -> ') +
                  ')',
                a.nameLocation,
                i.map((e, t, r) => ({
                  message:
                    t + 1 !== r.length
                      ? `Step ${t + 1}: call of the rule "${
                          e.name
                        }" without input consumption`
                      : `Step ${
                          t + 1
                        }: call itself without input consumption - left recursion`,
                  location: e.location
                }))
              )
            );
          a && n(a), i.pop();
        }
      });
    n(e);
  }
  var reportInfiniteRecursion_1 = reportInfiniteRecursion$1;
  const asts$2 = asts_1,
    visitor$3 = visitor_1;
  function reportInfiniteRepetition$1(e, t, r) {
    const s = visitor$3.build({
      zero_or_more(t) {
        asts$2.alwaysConsumesOnSuccess(e, t.expression) ||
          r.error(
            'Possible infinite loop when parsing (repetition used with an expression that may not consume any input)',
            t.location
          );
      },
      one_or_more(t) {
        asts$2.alwaysConsumesOnSuccess(e, t.expression) ||
          r.error(
            'Possible infinite loop when parsing (repetition used with an expression that may not consume any input)',
            t.location
          );
      },
      repeated(t) {
        if (
          (t.delimiter && s(t.delimiter),
          !(
            asts$2.alwaysConsumesOnSuccess(e, t.expression) ||
            (t.delimiter && asts$2.alwaysConsumesOnSuccess(e, t.delimiter))
          ))
        )
          if (null === t.max.value)
            r.error(
              'Possible infinite loop when parsing (unbounded range repetition used with an expression that may not consume any input)',
              t.location
            );
          else {
            const e = t.min ? t.min : t.max;
            r.warning(
              'constant' === e.type && 'constant' === t.max.type
                ? `An expression may not consume any input and may always match ${t.max.value} times`
                : 'An expression may not consume any input and may always match with a maximum repetition count',
              t.location
            );
          }
      }
    });
    s(e);
  }
  var reportInfiniteRepetition_1 = reportInfiniteRepetition$1;
  const asts$1 = asts_1,
    visitor$2 = visitor_1;
  function reportUndefinedRules$1(e, t, r) {
    visitor$2.build({
      rule_ref(t) {
        asts$1.findRule(e, t.name) ||
          r.error(`Rule "${t.name}" is not defined`, t.location);
      }
    })(e);
  }
  var reportUndefinedRules_1 = reportUndefinedRules$1;
  const visitor$1 = visitor_1;
  function reportIncorrectPlucking$1(e, t, r) {
    const s = visitor$1.build({
      action(e) {
        s(e.expression, e);
      },
      labeled(e, t) {
        e.pick &&
          t &&
          r.error('"@" cannot be used with an action block', e.labelLocation, [
            { message: 'Action block location', location: t.codeLocation }
          ]),
          s(e.expression);
      }
    });
    s(e);
  }
  var reportIncorrectPlucking_1 = reportIncorrectPlucking$1;
  const GrammarError$1 = grammarError;
  class Defaults {
    constructor(e) {
      'function' == typeof (e = void 0 !== e ? e : {}).error &&
        (this.error = e.error),
        'function' == typeof e.warning && (this.warning = e.warning),
        'function' == typeof e.info && (this.info = e.info);
    }
    error() {}
    warning() {}
    info() {}
  }
  class Session$1 {
    constructor(e) {
      (this._callbacks = new Defaults(e)),
        (this._firstError = null),
        (this.errors = 0),
        (this.problems = []),
        (this.stage = null);
    }
    error(...e) {
      ++this.errors,
        null === this._firstError &&
          ((this._firstError = new GrammarError$1(...e)),
          (this._firstError.stage = this.stage),
          (this._firstError.problems = this.problems)),
        this.problems.push(['error', ...e]),
        this._callbacks.error(this.stage, ...e);
    }
    warning(...e) {
      this.problems.push(['warning', ...e]),
        this._callbacks.warning(this.stage, ...e);
    }
    info(...e) {
      this.problems.push(['info', ...e]),
        this._callbacks.info(this.stage, ...e);
    }
    checkErrors() {
      if (0 !== this.errors) throw this._firstError;
    }
  }
  var session = Session$1;
  const addImportedRules = addImportedRules_1,
    fixLibraryNumbers = fixLibraryNumbers_1,
    generateBytecode = generateBytecode_1,
    generateJS = generateJs,
    inferenceMatchResult = inferenceMatchResult_1,
    removeProxyRules = removeProxyRules_1,
    mergeCharacterClasses = mergeCharacterClasses_1,
    reportDuplicateImports = reportDuplicateImports_1,
    reportDuplicateLabels = reportDuplicateLabels_1,
    reportDuplicateRules = reportDuplicateRules_1,
    reportInfiniteRecursion = reportInfiniteRecursion_1,
    reportInfiniteRepetition = reportInfiniteRepetition_1,
    reportUndefinedRules = reportUndefinedRules_1,
    reportIncorrectPlucking = reportIncorrectPlucking_1,
    Session = session,
    visitor = visitor_1,
    { base64: base64 } = utils;
  function processOptions(e, t) {
    const r = {};
    return (
      Object.keys(e).forEach(t => {
        r[t] = e[t];
      }),
      Object.keys(t).forEach(e => {
        Object.prototype.hasOwnProperty.call(r, e) || (r[e] = t[e]);
      }),
      r
    );
  }
  function isSourceMapCapable(e) {
    return 'string' == typeof e
      ? e.length > 0
      : e && 'function' == typeof e.offset;
  }
  const compiler$1 = {
    visitor: visitor,
    passes: {
      prepare: [addImportedRules, reportInfiniteRecursion],
      check: [
        reportUndefinedRules,
        reportDuplicateRules,
        reportDuplicateLabels,
        reportInfiniteRepetition,
        reportIncorrectPlucking,
        reportDuplicateImports
      ],
      transform: [
        fixLibraryNumbers,
        removeProxyRules,
        mergeCharacterClasses,
        inferenceMatchResult
      ],
      generate: [generateBytecode, generateJS]
    },
    compile(ast, passes, options) {
      options = void 0 !== options ? options : {};
      const defaultStartRules = [ast.rules[0].name];
      if (
        ((options = processOptions(options, {
          allowedStartRules: defaultStartRules,
          cache: !1,
          dependencies: {},
          exportVar: null,
          format: 'bare',
          output: 'parser',
          trace: !1
        })),
        (null !== options.allowedStartRules &&
          void 0 !== options.allowedStartRules) ||
          (options.allowedStartRules = defaultStartRules),
        !Array.isArray(options.allowedStartRules))
      )
        throw new Error('allowedStartRules must be an array');
      0 === options.allowedStartRules.length &&
        (options.allowedStartRules = defaultStartRules);
      const allRules = ast.rules.map(e => e.name);
      if (options.allowedStartRules.some(e => '*' === e))
        options.allowedStartRules = allRules;
      else
        for (const e of options.allowedStartRules)
          if (-1 === allRules.indexOf(e))
            throw new Error(`Unknown start rule "${e}"`);
      if (
        ('source-and-map' === options.output ||
          'source-with-inline-map' === options.output) &&
        !isSourceMapCapable(options.grammarSource)
      )
        throw new Error(
          'Must provide grammarSource (as a string or GrammarLocation) in order to generate source maps'
        );
      const session = new Session(options);
      switch (
        (Object.keys(passes).forEach(e => {
          (session.stage = e),
            session.info(`Process stage ${e}`),
            passes[e].forEach(t => {
              session.info(`Process pass ${e}.${t.name}`),
                t(ast, options, session);
            }),
            session.checkErrors();
        }),
        options.output)
      ) {
        case 'parser':
          return eval(ast.code.toString());
        case 'source':
          return ast.code.toString();
        case 'source-and-map':
          return ast.code;
        case 'source-with-inline-map': {
          if ('undefined' == typeof TextEncoder)
            throw new Error('TextEncoder is not supported by this platform');
          const e = ast.code.toStringWithSourceMap(),
            t = new TextEncoder(),
            r = base64(t.encode(JSON.stringify(e.map.toJSON())));
          return (
            e.code +
            `//# sourceMappingURL=data:application/json;charset=utf-8;base64,${r}\n`
          );
        }
        case 'ast':
          return ast;
        default:
          throw new Error('Invalid output format: ' + options.output + '.');
      }
    }
  };
  var compiler_1 = compiler$1;
  const GrammarError = grammarError,
    GrammarLocation = grammarLocation,
    asts = asts_1,
    compiler = compiler_1,
    parser = parser$1,
    VERSION = version,
    RESERVED_WORDS = [
      'break',
      'case',
      'catch',
      'class',
      'const',
      'continue',
      'debugger',
      'default',
      'delete',
      'do',
      'else',
      'export',
      'extends',
      'finally',
      'for',
      'function',
      'if',
      'import',
      'in',
      'instanceof',
      'new',
      'return',
      'super',
      'switch',
      'this',
      'throw',
      'try',
      'typeof',
      'var',
      'void',
      'while',
      'with',
      'null',
      'true',
      'false',
      'enum',
      'implements',
      'interface',
      'let',
      'package',
      'private',
      'protected',
      'public',
      'static',
      'yield',
      'await',
      'arguments',
      'eval'
    ],
    peg = {
      VERSION: VERSION,
      RESERVED_WORDS: RESERVED_WORDS,
      GrammarError: GrammarError,
      GrammarLocation: GrammarLocation,
      parser: parser,
      compiler: compiler,
      generate(e, t) {
        const r = 'plugins' in (t = void 0 !== t ? t : {}) ? t.plugins : [],
          s = {
            parser: peg.parser,
            passes: (function (e) {
              const t = {};
              return (
                Object.keys(e).forEach(r => {
                  t[r] = e[r].slice();
                }),
                t
              );
            })(peg.compiler.passes),
            reservedWords: peg.RESERVED_WORDS.slice()
          };
        r.forEach(e => {
          e.use(s, t);
        }),
          Array.isArray(e) || (e = [{ source: t.grammarSource, text: e }]);
        const i = asts.combine(
          e.map(({ source: e, text: t }) =>
            s.parser.parse(t, {
              grammarSource: e,
              reservedWords: s.reservedWords
            })
          )
        );
        return peg.compiler.compile(i, s.passes, t);
      }
    };
  var peg_1 = peg,
    baseType = [
      'any',
      'class',
      'literal',
      'library_ref',
      'semantic_not',
      'semantic_and'
    ],
    baseTypeMap = new Map();
  function ownKeys$1(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var s = Object.getOwnPropertySymbols(e);
      t &&
        (s = s.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        r.push.apply(r, s);
    }
    return r;
  }
  function _objectSpread$1(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? ownKeys$1(Object(r), !0).forEach(function (t) {
            _defineProperty(e, t, r[t]);
          })
        : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : ownKeys$1(Object(r)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
          });
    }
    return e;
  }
  function consumesTrue() {
    return !0;
  }
  function consumesFalse() {
    return !1;
  }
  baseType.forEach(function (e) {
    return baseTypeMap.set(e, e);
  });
  var DEFAULT_VISITOR_NONE = {
    simple_and: consumesFalse,
    simple_not: consumesFalse,
    optional: consumesFalse,
    zero_or_more: consumesFalse,
    semantic_and: consumesFalse,
    semantic_not: consumesFalse,
    library_ref: function () {
      return !1;
    },
    literal: function (e) {
      return '' !== e.value;
    },
    class: consumesTrue,
    any: consumesTrue
  };
  function createVisitor(e) {
    var t =
        arguments.length > 1 && void 0 !== arguments[1]
          ? arguments[1]
          : DEFAULT_VISITOR_NONE,
      r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
      s = peg_1.compiler.visitor.build(t);
    return s(e, _objectSpread$1(_objectSpread$1({}, r), {}, { visitor: s }));
  }
  var slicedToArray = { exports: {} },
    arrayWithHoles = { exports: {} };
  !(function (e) {
    (e.exports = function (e) {
      if (Array.isArray(e)) return e;
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(arrayWithHoles),
    getDefaultExportFromCjs(arrayWithHoles.exports);
  var iterableToArrayLimit = { exports: {} };
  !(function (e) {
    (e.exports = function (e, t) {
      var r =
        null == e
          ? null
          : ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
            e['@@iterator'];
      if (null != r) {
        var s,
          i,
          n,
          a,
          o = [],
          c = !0,
          u = !1;
        try {
          if (((n = (r = r.call(e)).next), 0 === t)) {
            if (Object(r) !== r) return;
            c = !1;
          } else
            for (
              ;
              !(c = (s = n.call(r)).done) && (o.push(s.value), o.length !== t);
              c = !0
            );
        } catch (e) {
          (u = !0), (i = e);
        } finally {
          try {
            if (!c && null != r.return && ((a = r.return()), Object(a) !== a))
              return;
          } finally {
            if (u) throw i;
          }
        }
        return o;
      }
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(iterableToArrayLimit),
    getDefaultExportFromCjs(iterableToArrayLimit.exports);
  var unsupportedIterableToArray = { exports: {} },
    arrayLikeToArray = { exports: {} };
  !(function (e) {
    (e.exports = function (e, t) {
      (null == t || t > e.length) && (t = e.length);
      for (var r = 0, s = Array(t); r < t; r++) s[r] = e[r];
      return s;
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(arrayLikeToArray),
    getDefaultExportFromCjs(arrayLikeToArray.exports),
    (function (e) {
      var t = arrayLikeToArray.exports;
      (e.exports = function (e, r) {
        if (e) {
          if ('string' == typeof e) return t(e, r);
          var s = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === s && e.constructor && (s = e.constructor.name),
            'Map' === s || 'Set' === s
              ? Array.from(e)
              : 'Arguments' === s ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(s)
              ? t(e, r)
              : void 0
          );
        }
      }),
        (e.exports.__esModule = !0),
        (e.exports.default = e.exports);
    })(unsupportedIterableToArray),
    getDefaultExportFromCjs(unsupportedIterableToArray.exports);
  var nonIterableRest = { exports: {} };
  !(function (e) {
    (e.exports = function () {
      throw new TypeError(
        'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
      );
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(nonIterableRest),
    getDefaultExportFromCjs(nonIterableRest.exports),
    (function (e) {
      var t = arrayWithHoles.exports,
        r = iterableToArrayLimit.exports,
        s = unsupportedIterableToArray.exports,
        i = nonIterableRest.exports;
      (e.exports = function (e, n) {
        return t(e) || r(e, n) || s(e, n) || i();
      }),
        (e.exports.__esModule = !0),
        (e.exports.default = e.exports);
    })(slicedToArray);
  var _slicedToArray = getDefaultExportFromCjs(slicedToArray.exports),
    classCallCheck = { exports: {} };
  !(function (e) {
    (e.exports = function (e, t) {
      if (!(e instanceof t))
        throw new TypeError('Cannot call a class as a function');
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(classCallCheck);
  var _classCallCheck = getDefaultExportFromCjs(classCallCheck.exports),
    createClass = { exports: {} };
  !(function (e) {
    var t = toPropertyKey.exports;
    function r(e, r) {
      for (var s = 0; s < r.length; s++) {
        var i = r[s];
        (i.enumerable = i.enumerable || !1),
          (i.configurable = !0),
          'value' in i && (i.writable = !0),
          Object.defineProperty(e, t(i.key), i);
      }
    }
    (e.exports = function (e, t, s) {
      return (
        t && r(e.prototype, t),
        s && r(e, s),
        Object.defineProperty(e, 'prototype', { writable: !1 }),
        e
      );
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(createClass);
  var _createClass = getDefaultExportFromCjs(createClass.exports);
  function _createForOfIteratorHelper$2(e, t) {
    var r =
      ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
    if (!r) {
      if (
        Array.isArray(e) ||
        (r = _unsupportedIterableToArray$2(e)) ||
        (t && e && 'number' == typeof e.length)
      ) {
        r && (e = r);
        var s = 0,
          i = function () {};
        return {
          s: i,
          n: function () {
            return s >= e.length ? { done: !0 } : { done: !1, value: e[s++] };
          },
          e: function (e) {
            throw e;
          },
          f: i
        };
      }
      throw new TypeError(
        'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
      );
    }
    var n,
      a = !0,
      o = !1;
    return {
      s: function () {
        r = r.call(e);
      },
      n: function () {
        var e = r.next();
        return (a = e.done), e;
      },
      e: function (e) {
        (o = !0), (n = e);
      },
      f: function () {
        try {
          a || null == r.return || r.return();
        } finally {
          if (o) throw n;
        }
      }
    };
  }
  function _unsupportedIterableToArray$2(e, t) {
    if (e) {
      if ('string' == typeof e) return _arrayLikeToArray$2(e, t);
      var r = {}.toString.call(e).slice(8, -1);
      return (
        'Object' === r && e.constructor && (r = e.constructor.name),
        'Map' === r || 'Set' === r
          ? Array.from(e)
          : 'Arguments' === r ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
          ? _arrayLikeToArray$2(e, t)
          : void 0
      );
    }
  }
  function _arrayLikeToArray$2(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, s = Array(t); r < t; r++) s[r] = e[r];
    return s;
  }
  var parseFiledList = ['expression', 'alternatives', 'elements'],
    parseFiledMap = new Map();
  parseFiledList.forEach(function (e) {
    return parseFiledMap.set(e, e);
  });
  var ParseRuleTree = (function () {
    return _createClass(
      function e(t, r) {
        _classCallCheck(this, e),
          (this.dependenceMap = new Map()),
          (this.rules = []),
          (this.ruleDependences = new Map()),
          (this.assert = t),
          (this.needCodeMap = r);
      },
      [
        {
          key: 'add',
          value: function (e) {
            return e ? (this.rules.push(e), this) : this;
          }
        },
        {
          key: 'parse',
          value: function () {
            for (var e = 0; e < this.rules.length; e++) {
              var t = this.rules[e];
              this.addNeedCodeMap(t.name);
              var r = t.expression;
              r && (baseTypeMap.has(r.type) || this.parseRuleExpression(r));
            }
          }
        },
        {
          key: 'parseTheRuleAccordingToField',
          value: function (e, t) {
            if ('expression' === e)
              return this.parseRuleExpression(t.expression);
          }
        },
        {
          key: 'parseRuleElements',
          value: function (e) {
            for (var t = 0; t < e.length; t++) {
              var r = e[t];
              if ('rule_ref' !== r.type)
                // if (!has(element, 'expression')) {
                //   // 1. base type rule 2. catch rule 3. null rule
                //   continue;
                // }
                // this.classificationAnalysis((element as ast.Labeled).expression);
                this.classificationAnalysis(r);
              else {
                if (this.dependenceMap.has(r.name)) continue;
                this.dependenceMap.set(r.name, r.name),
                  this.checkRuleType(r.name);
              }
            }
          }
        },
        {
          key: 'parseRuleAlternatives',
          value: function (e) {
            for (var t = 0; t < e.length; t++) {
              var r = e[t];
              if ('rule_ref' !== r.type)
                // if (!has(alternative, 'expression')) {
                //   // rule code | other
                //   continue;
                // }
                // this.classificationAnalysis((alternative as ast.Action).expression);
                this.classificationAnalysis(r);
              else {
                if (this.dependenceMap.has(r.name)) continue;
                this.dependenceMap.set(r.name, r.name),
                  this.checkRuleType(r.name);
              }
            }
          }
        },
        {
          key: 'classificationAnalysis',
          value: function (e) {
            return 'rule_ref' === e.type
              ? !this.dependenceMap.has(e.name) &&
                  (this.dependenceMap.set(e.name, e.name),
                  this.checkRuleType(e.name),
                  !0)
              : lodash.exports.has(e, 'expression')
              ? this.parseRuleExpression(e.expression)
              : // ast.Choice
              lodash.exports.has(e, 'alternatives')
              ? this.parseRuleAlternatives(e.alternatives)
              : // ast.Sequence
              lodash.exports.has(e, 'elements')
              ? this.parseRuleElements(e.elements)
              : void 0;
          }
        },
        {
          key: 'parseRuleExpression',
          value: function (e) {
            if ('rule_ref' === e.type)
              return (
                !this.dependenceMap.has(e.name) &&
                (this.dependenceMap.set(e.name, e.name),
                this.checkRuleType(e.name),
                !0)
              );
            this.classificationAnalysis(e);
          }
          /**
           * 1. 检查依赖的rule是否是一个复合规则rule
           * 2. 将rule加入到needCodeMap中
           */
        },
        {
          key: 'checkRuleType',
          value: function (e) {
            this.handleFindRuleData(
              this.findRule(e),
              function (e) {
                /**
                 * 1. 没有找到
                 *    eg:
                 *      test = test1111
                 *    但是 test1111 rule没有定义，并且没有import引入
                 *
                 * 2. importDepNeedCodeMap下的
                 */
                if (!e.size) return !1;
                var t,
                  r = _createForOfIteratorHelper$2(e);
                try {
                  for (r.s(); !(t = r.n()).done; ) {
                    var s = _slicedToArray(t.value, 2),
                      i = s[0],
                      n = s[1];
                    this.needCodeMap.has(i)
                      ? // import的文件的方法和当前文件的方法冲突 ｜ dependence下引入重复的rule
                        // todo... 后期加上路径提示
                        console.warn(
                          'The method of the imported file conflicts with the current file,rule name:'.concat(
                            i
                          )
                        )
                      : this.needCodeMap.set(i, n);
                  }
                } catch (e) {
                  r.e(e);
                } finally {
                  r.f();
                }
              },
              function (e) {
                if (e.isBaseType)
                  return this.needCodeMap.set(e.ruleName, e), !1;
                var t = this.assert.grammer.rules
                  .filter(function (t) {
                    return t.name === e.ruleName;
                  })
                  .pop();
                if (!t) return !1;
                this.rules.push(t);
              }
            );
          }
        },
        {
          key: 'findRule',
          value: function (e) {
            var t = this.assert.ruleCode,
              r = this.assert.importDepNeedCodeMap,
              s = new Map();
            if (t) {
              var i = t.get(e);
              if (i) return i;
            }
            // 正常的graphQueue 排序.
            if (r) {
              var n = r.get(e);
              if (n) return n;
            }
            return s;
          }
          // findRule方法的数据处理方法
        },
        {
          key: 'handleFindRuleData',
          value: function (e, t, r) {
            if (e instanceof Map) return t && t.call(this, e), !0;
            r && r.call(this, e);
          }
        },
        {
          key: 'addNeedCodeMap',
          value: function (e) {
            if (this.needCodeMap.has(e)) return !1;
            this.handleFindRuleData(
              this.findRule(e),
              function (e) {
                if (!e.size) return !1;
                var t,
                  r = _createForOfIteratorHelper$2(e);
                try {
                  for (r.s(); !(t = r.n()).done; ) {
                    var s = _slicedToArray(t.value, 2),
                      i = s[0],
                      n = s[1];
                    this.needCodeMap.set(i, n);
                  }
                } catch (e) {
                  r.e(e);
                } finally {
                  r.f();
                }
              },
              function (e) {
                this.needCodeMap.set(e.ruleName, e);
              }
            );
          }
        }
      ]
    );
  })();
  function _createForOfIteratorHelper$1(e, t) {
    var r =
      ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
    if (!r) {
      if (
        Array.isArray(e) ||
        (r = _unsupportedIterableToArray$1(e)) ||
        (t && e && 'number' == typeof e.length)
      ) {
        r && (e = r);
        var s = 0,
          i = function () {};
        return {
          s: i,
          n: function () {
            return s >= e.length ? { done: !0 } : { done: !1, value: e[s++] };
          },
          e: function (e) {
            throw e;
          },
          f: i
        };
      }
      throw new TypeError(
        'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
      );
    }
    var n,
      a = !0,
      o = !1;
    return {
      s: function () {
        r = r.call(e);
      },
      n: function () {
        var e = r.next();
        return (a = e.done), e;
      },
      e: function (e) {
        (o = !0), (n = e);
      },
      f: function () {
        try {
          a || null == r.return || r.return();
        } finally {
          if (o) throw n;
        }
      }
    };
  }
  function _unsupportedIterableToArray$1(e, t) {
    if (e) {
      if ('string' == typeof e) return _arrayLikeToArray$1(e, t);
      var r = {}.toString.call(e).slice(8, -1);
      return (
        'Object' === r && e.constructor && (r = e.constructor.name),
        'Map' === r || 'Set' === r
          ? Array.from(e)
          : 'Arguments' === r ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
          ? _arrayLikeToArray$1(e, t)
          : void 0
      );
    }
  }
  function _arrayLikeToArray$1(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, s = Array(t); r < t; r++) s[r] = e[r];
    return s;
  }
  function translate(e) {
    // debugger;
    for (var t = e.length - 1; t >= 0; t--) {
      fetchParentDependenceCode(e[t], e);
    }
    return e;
  }
  function updateImportDepNeedCodeMap(e, t) {
    if (!t.size) return !1;
    var r,
      s = _createForOfIteratorHelper$1(t);
    try {
      for (s.s(); !(r = s.n()).done; ) {
        var i = _slicedToArray(r.value, 2),
          n = i[0],
          a = i[1];
        e.set(n, a);
      }
    } catch (e) {
      s.e(e);
    } finally {
      s.f();
    }
    return e;
  }
  function fetchParentDependenceCode(e, t) {
    if (!e.parent) return '';
    var r = e.parent;
    if (r && r.length)
      // for (let index = 0; index < parents.length; index++) {
      for (var s = r.length - 1; s >= 0; s--) {
        var i = r[s],
          n = o(i);
        // parseParent(parentInfo);
        n.needCode, a(n.importDepNeedCodeMap, i);
      }
    function a(e, r) {
      var s = t[r.index];
      if (!s)
        throw new Error(
          'In graph, the parent graph is not found '.concat(printCallStack())
        );
      s.importDepNeedCodeMap || (s.importDepNeedCodeMap = new Map()),
        updateImportDepNeedCodeMap(s.importDepNeedCodeMap, e);
    }
    function o(t) {
      for (var r = '', s = new Map(), i = t.import, n = 0; n < i.length; n++) {
        var a = i[n],
          o = new Map();
        if (
          a.type !== exports.DependenceWhatType.DEFAULT &&
          a.type === exports.DependenceWhatType.BINDING
        ) {
          if (!e.ruleCode) continue;
          var c = e.ruleCode.get(a.binding);
          // github.com/srTobi
          if (!c) continue;
          if (((r += c.code), o.set(c.ruleName, c), c.isBaseType)) {
            s.set(a.binding, o);
            continue;
          }
          parseRuleDependence(e, a.binding, o), s.set(a.binding, o);
        }
      }
      // if (assert.dependencies) {
      //   // todo...
      // }
      return { needCode: r, importDepNeedCodeMap: s };
    }
  }
  // 解析rule依赖的代码
  function parseRuleDependence(e, t, r) {
    var s = e.grammer.rules;
    if (!s || !s.length) return '';
    var i = s
      .filter(function (e) {
        return e.name === t;
      })
      .pop();
    if (!i) return '';
    new ParseRuleTree(e, r).add(i).parse();
  }
  function _createForOfIteratorHelper(e, t) {
    var r =
      ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
    if (!r) {
      if (
        Array.isArray(e) ||
        (r = _unsupportedIterableToArray(e)) ||
        (t && e && 'number' == typeof e.length)
      ) {
        r && (e = r);
        var s = 0,
          i = function () {};
        return {
          s: i,
          n: function () {
            return s >= e.length ? { done: !0 } : { done: !1, value: e[s++] };
          },
          e: function (e) {
            throw e;
          },
          f: i
        };
      }
      throw new TypeError(
        'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
      );
    }
    var n,
      a = !0,
      o = !1;
    return {
      s: function () {
        r = r.call(e);
      },
      n: function () {
        var e = r.next();
        return (a = e.done), e;
      },
      e: function (e) {
        (o = !0), (n = e);
      },
      f: function () {
        try {
          a || null == r.return || r.return();
        } finally {
          if (o) throw n;
        }
      }
    };
  }
  function _unsupportedIterableToArray(e, t) {
    if (e) {
      if ('string' == typeof e) return _arrayLikeToArray(e, t);
      var r = {}.toString.call(e).slice(8, -1);
      return (
        'Object' === r && e.constructor && (r = e.constructor.name),
        'Map' === r || 'Set' === r
          ? Array.from(e)
          : 'Arguments' === r ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
          ? _arrayLikeToArray(e, t)
          : void 0
      );
    }
  }
  function _arrayLikeToArray(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, s = Array(t); r < t; r++) s[r] = e[r];
    return s;
  }
  function seal(e, t) {
    // debugger;
    var r = t.outputFile,
      s = e[0],
      i = s.importDepNeedCodeMap;
    if ((deleteImport(s), !i || !i.size)) return write(s.code, r), !0;
    mergeCode(s), write(s.code, r);
  }
  function deleteImport(e) {
    // const dependence = assert.dependencies;
    // tip: 使用原始的grammer.imports. 因为dependencies可能被tree shake.
    var t = e.grammer.imports,
      r = e.code;
    if (!t || !t.length) return !0;
    // tip: 理论上，所有的import都在最顶层
    var s = t.slice(-1).pop().location.end.offset;
    e.code = r.slice(s);
  }
  function write(e, t) {
    cleanResource(t);
    var r = t.split('/').pop();
    writeFileSync(t.split('/').slice(0, -1).join('/'), r, e);
  }
  function mergeCode(e) {
    var t,
      r = e.importDepNeedCodeMap,
      s = e.ruleCode,
      i = new Map(),
      n = _createForOfIteratorHelper(r);
    try {
      for (n.s(); !(t = n.n()).done; ) {
        var a = _slicedToArray(t.value, 2),
          o = a[0],
          c = a[1];
        (null != s && s.has(o)) || u(c);
      }
    } catch (e) {
      n.e(e);
    } finally {
      n.f();
    }
    function u(e) {
      if (e) {
        var t,
          r = _createForOfIteratorHelper(e);
        try {
          for (r.s(); !(t = r.n()).done; ) {
            var n = _slicedToArray(t.value, 2),
              a = n[0],
              o = n[1];
            (null != s && s.has(a)) || i.has(a) || i.set(a, o);
          }
        } catch (e) {
          r.e(e);
        } finally {
          r.f();
        }
      }
    }
    if (!i.size) return !0;
    var p,
      l = e.code,
      h = _createForOfIteratorHelper(i);
    try {
      for (h.s(); !(p = h.n()).done; ) {
        var d = _slicedToArray(p.value, 2),
          f = (d[0], (d[1] || {}).code);
        f && (l += '\n' + f);
      }
    } catch (e) {
      h.e(e);
    } finally {
      h.f();
    }
    e.code = l;
  }
  function treeshakeImport(e, t) {
    var r = [],
      s = new Map();
    if (!t.length) return { deps: r, depMap: s };
    for (var i = t.length - 1; i >= 0; i--) {
      var n = t[i],
        a = n.what,
        o = n.whatMap;
      a && a.length
        ? (u(a, o),
          a && a.length
            ? (s.set(n.moduleAbsolutePath, r.length), r.push(n))
            : c(i))
        : c(i);
    }
    function c(e) {
      t.splice(e, 1);
    }
    function u(t, r) {
      for (var s = t.length - 1; s >= 0; s--) {
        var i = t[s].binding;
        (e.has(i) && e.get(i)) || (t.splice(s, 1), r.delete(i));
      }
      return t;
    }
    return { deps: r, depMap: s };
  }
  function ownKeys(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var s = Object.getOwnPropertySymbols(e);
      t &&
        (s = s.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        r.push.apply(r, s);
    }
    return r;
  }
  function _objectSpread(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? ownKeys(Object(r), !0).forEach(function (t) {
            _defineProperty(e, t, r[t]);
          })
        : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : ownKeys(Object(r)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
          });
    }
    return e;
  }
  var ID = 0,
    DependenceWhatType;
  function isBaseType(e) {
    return !!e && !!baseTypeMap.has(e);
  }
  /**
   * @param modulePath 引入的模块路径
   * @param filePath 当前文件的路径
   * @returns 模块的绝对路径
   */ function createModuleAbsolutePath(e, t) {
    if (path$2.isAbsolute(e)) return e;
    var r = path__default.default.dirname(t);
    return getAbsolutePath(path__default.default.resolve(r, e));
  }
  function createGrammer(e, t) {
    try {
      return peg_1.parser.parse(e, {
        grammarSource: t,
        reservedWords: peg_1.RESERVED_WORDS.slice()
      });
    } catch (e) {
      throw new Error(
        'parse file fail: path: '.concat(t, ', error:').concat(e)
      );
    }
  }
  function traverse(e, t, r, s) {
    var i = createGrammer(t, e);
    return createVisitor(i, r, s), i;
  }
  function updateDependenceWhat(e, t) {
    var r = e.what,
      s = e.whatMap;
    if (!t.length) return !1;
    for (var i = 0; i < t.length; i++) {
      var n = t[i],
        a = n.binding,
        o = n.type;
      if (!s.has(a)) return s.set(a, [o]), void r.push(n);
      c(n);
    }
    function c(e) {
      var t = e.binding,
        i = e.type,
        n = s.get(t);
      if (n.indexOf(i) > -1) return !1;
      n.push(i), r.push(e);
    }
    return e;
  }
  function createDependenceWhat(e) {
    var t = new Map();
    if (!e) return t;
    for (var r = 0; r < e.length; r++) {
      var s = e[r],
        i = s.binding,
        n =
          'import_binding_default' === s.type
            ? exports.DependenceWhatType.DEFAULT
            : exports.DependenceWhatType.BINDING;
      if (t.has(i)) {
        var a = t.get(i);
        a.push(n), t.set(i, Array.from(new Set(a)));
      } else t.set(i, [n]);
    }
    return t;
  }
  function createAssert(e, t, r, s) {
    e || (e = process.cwd());
    var i = [],
      n = new Map(),
      a = new Map(),
      o = createModuleAbsolutePath(t, e),
      c = new Map(),
      u = new Map(),
      p = fs.readFileSync(o, { encoding: 'utf-8' }),
      l = {
        initializer: function (e, t) {
          // const codeGraph = parserJsCode(code);
          // source.codeGraph = codeGraph;
          // todo... 解析全局js. 创建函数graph
          return e.code, e;
        },
        grammar_import:
          // eslint-disable-next-line camelcase
          function (e) {
            var t,
              r = e.from,
              s = e.location,
              a = e.what,
              c = createModuleAbsolutePath(r.module, o),
              p = a.map(function (e) {
                var t =
                  'import_binding_default' === e.type
                    ? exports.DependenceWhatType.DEFAULT
                    : exports.DependenceWhatType.BINDING;
                // importFieldMap.set(meta.binding, { path: moduleAbsolutePath });
                return u.set(e.binding, !1), { binding: e.binding, type: t };
              });
            if ((t = n.get(c)) > -1 && void 0 !== t) {
              return updateDependenceWhat(i[t], p), e;
            }
            var l = {
              id: ID++,
              modulePath: r.module,
              moduleAbsolutePath: c,
              // path: enterFile,
              path: o,
              location: { start: s.start, end: s.end },
              whatMap: createDependenceWhat(a),
              what: p
            };
            i.push(l), n.set(c, i.length - 1);
          },
        rule: function (e, t) {
          var r = t.content,
            s = t.visitor;
          c.set(e.name, {});
          var i = new Map();
          e.dependenceRule = i;
          var n = e.location,
            o = r.slice(n.start.offset, n.end.offset);
          e.code = o;
          var u = lodash.exports.get(e, 'expression.type', '');
          return (
            (e.isBaseType = isBaseType(u)),
            a.set(e.name, {
              code: o,
              isBaseType: e.isBaseType,
              ruleName: e.name,
              dependenceRule: i
            }),
            s(
              e.expression,
              _objectSpread(
                _objectSpread({}, t),
                {},
                { rootRuleName: e.name, rootRuleDependenceMap: i }
              )
            ),
            e
          );
        },
        rule_ref:
          // eslint-disable-next-line camelcase
          function (e, t) {
            var r = e.name,
              s = t.rootRuleName,
              i = t.rootRuleDependenceMap;
            s && i.set(r, r);
            if (!u.has(r)) return;
            u.set(r, !0);
          },
        action: function (e, t) {
          var r = t.visitor,
            s = e.code;
          return (
            extraSopeCode(s),
            // parserJsCode(extraCode);
            // todo... 解析root rule的js代码。找到依赖的js方法
            r(e.expression, t),
            e
          );
        }
      },
      h = _objectSpread(_objectSpread({}, s), {}, { content: p }),
      d = traverse(o, p, l, h);
    var f = treeshakeImport(u, i);
    return {
      dependencies: f.deps,
      dependenciesMap: f.depMap,
      code: p,
      grammer: d,
      parent: r ? [r] : null,
      filePath: o,
      path: t,
      ruleCode: a
    };
  }
  function createGraph(e) {
    var t = createAssert(void 0, e, null),
      r = [t],
      s = new Map();
    s.set(t.filePath, { index: 0 });
    for (
      var i = function (e) {
          var t = r[e],
            i = [];
          if (
            (t.dependencies.forEach(function (n) {
              var a = (function (e, t, i) {
                var n,
                  a = !0,
                  o = createModuleAbsolutePath(e.modulePath, e.path);
                if ((n = s.get(o))) {
                  // 存在graph
                  var c = r[n.index];
                  c.parent || (c.parent = []),
                    c.parent.push(
                      _defineProperty(
                        { index: i, parentPath: t.filePath, import: e.what },
                        o,
                        e.what
                      )
                    ),
                    (a = !1);
                }
                if ((t.mapping || (t.mapping = new Map()), !t.mapping.has(o)))
                  return (
                    t.mapping.set(o, {
                      modulePath: e.modulePath,
                      what: e.what
                    }),
                    {
                      assert: createAssert(
                        t.filePath,
                        e.modulePath,
                        _defineProperty(
                          {
                            index: i,
                            import: e.what,
                            parentPath: r[i].filePath
                          },
                          o,
                          e.what
                        )
                      ),
                      updateQueue: a
                    }
                  );
                var u = t.mapping.get(o);
                if (u) {
                  var p = u.what;
                  lodash.exports.isArray(p) || (u.what = []),
                    e.what && e.what.length && (u.what = mergeWhat(p, e.what));
                }
              })(n, t, e);
              a && i.push(a);
            }),
            !i.length)
          )
            return 1; // continue
          for (var n = 0; n < i.length; n++) {
            var a = i[n],
              o = a.assert,
              c = a.updateQueue;
            updateParentInfo(o, r.length - 1, r),
              c && (r.push(o), s.set(o.filePath, { index: r.length - 1 }));
          }
        },
        n = 0;
      n < r.length;
      n++
    )
      i(n);
    return r;
  }
  function updateParentInfo(e, t, r) {
    if (!e.parent) return !1;
    var s = e.parent;
    if (lodash.exports.isArray(s) && s.length)
      for (var i = 0; i < s.length; i++) {
        var n = r[s[i].index];
        n ||
          console.warn(
            'The parent node was not found,curPath:'.concat(e.filePath)
          );
        for (var a = n.dependencies, o = 0; o < a.length; o++) {
          var c = a[o];
          c.moduleAbsolutePath === e.filePath && (c.moduleIndex = t);
        }
      }
  }
  function pffe(e) {
    var t = normalizeOptions(e);
    seal(translate(sortGraph(createGraph(t.inputFile))), t),
      console.log('executed successfully!!');
  }
  // export default pffe;
  return (
    (exports.DependenceWhatType = void 0),
    (DependenceWhatType =
      exports.DependenceWhatType || (exports.DependenceWhatType = {})),
    (DependenceWhatType.DEFAULT = 'default'),
    (DependenceWhatType.BINDING = 'binding'),
    (module.exports = pffe),
    (exports.traverse = traverse),
    Object.defineProperty(exports, '__esModule', { value: !0 }),
    exports
  );
})({}, path$2, fs);

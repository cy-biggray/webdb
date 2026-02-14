'use strict';
Object.defineProperty(exports, '__esModule', { value: !0 });
var e = require('lodash'),
  t = require('path'),
  n = require('fs');
require('@babel/parser');
var r = require('peggy');
function o(e) {
  return e && 'object' == typeof e && 'default' in e ? e : { default: e };
}
var a = o(t),
  i = o(n);
function u(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, 'default')
    ? e.default
    : e;
}
var s = { exports: {} },
  p = { exports: {} },
  l = { exports: {} };
!(function (e) {
  function t(n) {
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
      t(n)
    );
  }
  (e.exports = t), (e.exports.__esModule = !0), (e.exports.default = e.exports);
})(l),
  u(l.exports);
var c = { exports: {} };
!(function (e) {
  var t = l.exports.default;
  (e.exports = function (e, n) {
    if ('object' != t(e) || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (void 0 !== r) {
      var o = r.call(e, n || 'default');
      if ('object' != t(o)) return o;
      throw new TypeError('@@toPrimitive must return a primitive value.');
    }
    return ('string' === n ? String : Number)(e);
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(c),
  u(c.exports),
  (function (e) {
    var t = l.exports.default,
      n = c.exports;
    (e.exports = function (e) {
      var r = n(e, 'string');
      return 'symbol' == t(r) ? r : r + '';
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(p),
  u(p.exports),
  (function (e) {
    var t = p.exports;
    (e.exports = function (e, n, r) {
      return (
        (n = t(n)) in e
          ? Object.defineProperty(e, n, {
              value: r,
              enumerable: !0,
              configurable: !0,
              writable: !0
            })
          : (e[n] = r),
        e
      );
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(s);
var f = u(s.exports),
  h = {
    inputFile: './index.pffe',
    outputFile: 'dist/pffe.peggy',
    extensions: ['.pffe'],
    cleans: !0,
    filter: [],
    treeshake: !0
  },
  d = {};
const y = '\\\\/',
  v = `[^${y}]`,
  g = '\\.',
  x = '\\/',
  A = '[^/]',
  b = `(?:${x}|$)`,
  _ = `(?:^|${x})`,
  m = `${g}{1,2}${b}`,
  R = {
    DOT_LITERAL: g,
    PLUS_LITERAL: '\\+',
    QMARK_LITERAL: '\\?',
    SLASH_LITERAL: x,
    ONE_CHAR: '(?=.)',
    QMARK: A,
    END_ANCHOR: b,
    DOTS_SLASH: m,
    NO_DOT: `(?!${g})`,
    NO_DOTS: `(?!${_}${m})`,
    NO_DOT_SLASH: `(?!${g}{0,1}${b})`,
    NO_DOTS_SLASH: `(?!${m})`,
    QMARK_NO_DOT: `[^.${x}]`,
    STAR: `${A}*?`,
    START_ANCHOR: _,
    SEP: '/'
  },
  E = {
    ...R,
    SLASH_LITERAL: `[${y}]`,
    QMARK: v,
    STAR: `${v}*?`,
    DOTS_SLASH: `${g}{1,2}(?:[${y}]|$)`,
    NO_DOT: `(?!${g})`,
    NO_DOTS: `(?!(?:^|[${y}])${g}{1,2}(?:[${y}]|$))`,
    NO_DOT_SLASH: `(?!${g}{0,1}(?:[${y}]|$))`,
    NO_DOTS_SLASH: `(?!${g}{1,2}(?:[${y}]|$))`,
    QMARK_NO_DOT: `[^.${y}]`,
    START_ANCHOR: `(?:^|[${y}])`,
    END_ANCHOR: `(?:[${y}]|$)`,
    SEP: '\\'
  };
var S = {
  DEFAULT_MAX_EXTGLOB_RECURSION: 0,
  MAX_LENGTH: 65536,
  POSIX_REGEX_SOURCE: {
    __proto__: null,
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
  },
  REGEX_BACKSLASH: /\\(?![*+?^${}(|)[\]])/g,
  REGEX_NON_SPECIAL_CHARS: /^[^@![\].,$*+?^{}()|\\/]+/,
  REGEX_SPECIAL_CHARS: /[-*+?.^${}(|)[\]]/,
  REGEX_SPECIAL_CHARS_BACKREF: /(\\?)((\W)(\3*))/g,
  REGEX_SPECIAL_CHARS_GLOBAL: /([-*+?.^${}(|)[\]])/g,
  REGEX_REMOVE_BACKSLASH: /(?:\[.*?[^\\]\]|\\(?=.))/g,
  REPLACEMENTS: {
    __proto__: null,
    '***': '*',
    '**/**': '**',
    '**/**/**': '**'
  },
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
  extglobChars: e => ({
    '!': { type: 'negate', open: '(?:(?!(?:', close: `))${e.STAR})` },
    '?': { type: 'qmark', open: '(?:', close: ')?' },
    '+': { type: 'plus', open: '(?:', close: ')+' },
    '*': { type: 'star', open: '(?:', close: ')*' },
    '@': { type: 'at', open: '(?:', close: ')' }
  }),
  globChars: e => (!0 === e ? E : R)
};
!(function (e) {
  const {
    REGEX_BACKSLASH: t,
    REGEX_REMOVE_BACKSLASH: n,
    REGEX_SPECIAL_CHARS: r,
    REGEX_SPECIAL_CHARS_GLOBAL: o
  } = S;
  (e.isObject = e => null !== e && 'object' == typeof e && !Array.isArray(e)),
    (e.hasRegexChars = e => r.test(e)),
    (e.isRegexChar = t => 1 === t.length && e.hasRegexChars(t)),
    (e.escapeRegex = e => e.replace(o, '\\$1')),
    (e.toPosixSlashes = e => e.replace(t, '/')),
    (e.isWindows = () => {
      if ('undefined' != typeof navigator && navigator.platform) {
        const e = navigator.platform.toLowerCase();
        return 'win32' === e || 'windows' === e;
      }
      return (
        !('undefined' == typeof process || !process.platform) &&
        'win32' === process.platform
      );
    }),
    (e.removeBackslashes = e => e.replace(n, e => ('\\' === e ? '' : e))),
    (e.escapeLast = (t, n, r) => {
      const o = t.lastIndexOf(n, r);
      return -1 === o
        ? t
        : '\\' === t[o - 1]
        ? e.escapeLast(t, n, o - 1)
        : `${t.slice(0, o)}\\${t.slice(o)}`;
    }),
    (e.removePrefix = (e, t = {}) => {
      let n = e;
      return n.startsWith('./') && ((n = n.slice(2)), (t.prefix = './')), n;
    }),
    (e.wrapOutput = (e, t = {}, n = {}) => {
      let r = `${n.contains ? '' : '^'}(?:${e})${n.contains ? '' : '$'}`;
      return !0 === t.negated && (r = `(?:^(?!${r}).*$)`), r;
    }),
    (e.basename = (e, { windows: t } = {}) => {
      const n = e.split(t ? /[\\/]/ : '/'),
        r = n[n.length - 1];
      return '' === r ? n[n.length - 2] : r;
    });
})(d);
const C = d,
  {
    CHAR_ASTERISK: w,
    CHAR_AT: $,
    CHAR_BACKWARD_SLASH: O,
    CHAR_COMMA: T,
    CHAR_DOT: M,
    CHAR_EXCLAMATION_MARK: k,
    CHAR_FORWARD_SLASH: H,
    CHAR_LEFT_CURLY_BRACE: L,
    CHAR_LEFT_PARENTHESES: I,
    CHAR_LEFT_SQUARE_BRACKET: N,
    CHAR_PLUS: P,
    CHAR_QUESTION_MARK: D,
    CHAR_RIGHT_CURLY_BRACE: B,
    CHAR_RIGHT_PARENTHESES: G,
    CHAR_RIGHT_SQUARE_BRACKET: j
  } = S,
  F = e => e === H || e === O,
  U = e => {
    !0 !== e.isPrefix && (e.depth = e.isGlobstar ? 1 / 0 : 1);
  };
var K = (e, t) => {
  const n = t || {},
    r = e.length - 1,
    o = !0 === n.parts || !0 === n.scanToEnd,
    a = [],
    i = [],
    u = [];
  let s,
    p,
    l = e,
    c = -1,
    f = 0,
    h = 0,
    d = !1,
    y = !1,
    v = !1,
    g = !1,
    x = !1,
    A = !1,
    b = !1,
    _ = !1,
    m = !1,
    R = !1,
    E = 0,
    S = { value: '', depth: 0, isGlob: !1 };
  const K = () => c >= r,
    X = () => l.charCodeAt(c + 1),
    Q = () => ((s = p), l.charCodeAt(++c));
  for (; c < r; ) {
    let e;
    if (((p = Q()), p !== O)) {
      if (!0 === A || p === L) {
        for (E++; !0 !== K() && (p = Q()); )
          if (p !== O)
            if (p !== L) {
              if (!0 !== A && p === M && (p = Q()) === M) {
                if (
                  ((d = S.isBrace = !0),
                  (v = S.isGlob = !0),
                  (R = !0),
                  !0 === o)
                )
                  continue;
                break;
              }
              if (!0 !== A && p === T) {
                if (
                  ((d = S.isBrace = !0),
                  (v = S.isGlob = !0),
                  (R = !0),
                  !0 === o)
                )
                  continue;
                break;
              }
              if (p === B && (E--, 0 === E)) {
                (A = !1), (d = S.isBrace = !0), (R = !0);
                break;
              }
            } else E++;
          else (b = S.backslashes = !0), Q();
        if (!0 === o) continue;
        break;
      }
      if (p !== H) {
        if (!0 !== n.noext) {
          if (
            !0 === (p === P || p === $ || p === w || p === D || p === k) &&
            X() === I
          ) {
            if (
              ((v = S.isGlob = !0),
              (g = S.isExtglob = !0),
              (R = !0),
              p === k && c === f && (m = !0),
              !0 === o)
            ) {
              for (; !0 !== K() && (p = Q()); )
                if (p !== O) {
                  if (p === G) {
                    (v = S.isGlob = !0), (R = !0);
                    break;
                  }
                } else (b = S.backslashes = !0), (p = Q());
              continue;
            }
            break;
          }
        }
        if (p === w) {
          if (
            (s === w && (x = S.isGlobstar = !0),
            (v = S.isGlob = !0),
            (R = !0),
            !0 === o)
          )
            continue;
          break;
        }
        if (p === D) {
          if (((v = S.isGlob = !0), (R = !0), !0 === o)) continue;
          break;
        }
        if (p === N) {
          for (; !0 !== K() && (e = Q()); )
            if (e !== O) {
              if (e === j) {
                (y = S.isBracket = !0), (v = S.isGlob = !0), (R = !0);
                break;
              }
            } else (b = S.backslashes = !0), Q();
          if (!0 === o) continue;
          break;
        }
        if (!0 === n.nonegate || p !== k || c !== f) {
          if (!0 !== n.noparen && p === I) {
            if (((v = S.isGlob = !0), !0 === o)) {
              for (; !0 !== K() && (p = Q()); )
                if (p !== I) {
                  if (p === G) {
                    R = !0;
                    break;
                  }
                } else (b = S.backslashes = !0), (p = Q());
              continue;
            }
            break;
          }
          if (!0 === v) {
            if (((R = !0), !0 === o)) continue;
            break;
          }
        } else (_ = S.negated = !0), f++;
      } else {
        if (
          (a.push(c),
          i.push(S),
          (S = { value: '', depth: 0, isGlob: !1 }),
          !0 === R)
        )
          continue;
        if (s === M && c === f + 1) {
          f += 2;
          continue;
        }
        h = c + 1;
      }
    } else (b = S.backslashes = !0), (p = Q()), p === L && (A = !0);
  }
  !0 === n.noext && ((g = !1), (v = !1));
  let W = l,
    q = '',
    z = '';
  f > 0 && ((q = l.slice(0, f)), (l = l.slice(f)), (h -= f)),
    W && !0 === v && h > 0
      ? ((W = l.slice(0, h)), (z = l.slice(h)))
      : !0 === v
      ? ((W = ''), (z = l))
      : (W = l),
    W &&
      '' !== W &&
      '/' !== W &&
      W !== l &&
      F(W.charCodeAt(W.length - 1)) &&
      (W = W.slice(0, -1)),
    !0 === n.unescape &&
      (z && (z = C.removeBackslashes(z)),
      W && !0 === b && (W = C.removeBackslashes(W)));
  const Z = {
    prefix: q,
    input: e,
    start: f,
    base: W,
    glob: z,
    isBrace: d,
    isBracket: y,
    isGlob: v,
    isExtglob: g,
    isGlobstar: x,
    negated: _,
    negatedExtglob: m
  };
  if (
    (!0 === n.tokens && ((Z.maxDepth = 0), F(p) || i.push(S), (Z.tokens = i)),
    !0 === n.parts || !0 === n.tokens)
  ) {
    let t;
    for (let r = 0; r < a.length; r++) {
      const o = t ? t + 1 : f,
        s = a[r],
        p = e.slice(o, s);
      n.tokens &&
        (0 === r && 0 !== f
          ? ((i[r].isPrefix = !0), (i[r].value = q))
          : (i[r].value = p),
        U(i[r]),
        (Z.maxDepth += i[r].depth)),
        (0 === r && '' === p) || u.push(p),
        (t = s);
    }
    if (t && t + 1 < e.length) {
      const r = e.slice(t + 1);
      u.push(r),
        n.tokens &&
          ((i[i.length - 1].value = r),
          U(i[i.length - 1]),
          (Z.maxDepth += i[i.length - 1].depth));
    }
    (Z.slashes = a), (Z.parts = u);
  }
  return Z;
};
const X = S,
  Q = d,
  {
    MAX_LENGTH: W,
    POSIX_REGEX_SOURCE: q,
    REGEX_NON_SPECIAL_CHARS: z,
    REGEX_SPECIAL_CHARS_BACKREF: Z,
    REPLACEMENTS: V
  } = X,
  Y = (e, t) => {
    if ('function' == typeof t.expandRange) return t.expandRange(...e, t);
    e.sort();
    const n = `[${e.join('-')}]`;
    try {
      new RegExp(n);
    } catch (t) {
      return e.map(e => Q.escapeRegex(e)).join('..');
    }
    return n;
  },
  J = (e, t) =>
    `Missing ${e}: "${t}" - use "\\\\${t}" to match literal characters`,
  ee = e => {
    const t = [];
    let n = 0,
      r = 0,
      o = 0,
      a = '',
      i = !1;
    for (const u of e)
      if (!0 !== i)
        if ('\\' !== u)
          if ('"' !== u) {
            if (0 === o)
              if ('[' === u) n++;
              else if (']' === u && n > 0) n--;
              else if (0 === n)
                if ('(' === u) r++;
                else if (')' === u && r > 0) r--;
                else if ('|' === u && 0 === r) {
                  t.push(a), (a = '');
                  continue;
                }
            a += u;
          } else (o = 1 === o ? 0 : 1), (a += u);
        else (a += u), (i = !0);
      else (a += u), (i = !1);
    return t.push(a), t;
  },
  te = e => {
    let t = e.trim(),
      n = !0;
    for (; !0 === n; )
      (n = !1),
        /^@\([^\\()[\]{}|]+\)$/.test(t) && ((t = t.slice(2, -1)), (n = !0));
    if (
      (e => {
        let t = !1;
        for (const n of e)
          if (!0 !== t)
            if ('\\' !== n) {
              if (/[?*+@!()[\]{}]/.test(n)) return !1;
            } else t = !0;
          else t = !1;
        return !0;
      })(t)
    )
      return t.replace(/\\(.)/g, '$1');
  },
  ne = (e, t = !0) => {
    if (('+' !== e[0] && '*' !== e[0]) || '(' !== e[1]) return;
    let n = 0,
      r = 0,
      o = 0,
      a = !1;
    for (let i = 1; i < e.length; i++) {
      const u = e[i];
      if (!0 !== a)
        if ('\\' !== u)
          if ('"' !== u) {
            if (1 !== o)
              if ('[' !== u) {
                if (']' === u && n > 0) n--;
                else if (!(n > 0))
                  if ('(' !== u) {
                    if (')' === u && (r--, 0 === r)) {
                      if (!0 === t && i !== e.length - 1) return;
                      return { type: e[0], body: e.slice(2, i), end: i };
                    }
                  } else r++;
              } else n++;
          } else o = 1 === o ? 0 : 1;
        else a = !0;
      else a = !1;
    }
  },
  re = e => {
    let t = 0;
    const n = [];
    for (; t < e.length; ) {
      const r = ne(e.slice(t), !1);
      if (!r || '*' !== r.type) return;
      const o = ee(r.body).map(e => e.trim());
      if (1 !== o.length) return;
      const a = te(o[0]);
      if (!a || 1 !== a.length) return;
      n.push(a), (t += r.end + 1);
    }
    if (n.length < 1) return;
    return `${
      1 === n.length
        ? Q.escapeRegex(n[0])
        : `[${n.map(e => Q.escapeRegex(e)).join('')}]`
    }*`;
  },
  oe = e => {
    let t = 0,
      n = e.trim(),
      r = ne(n);
    for (; r; ) t++, (n = r.body.trim()), (r = ne(n));
    return t;
  },
  ae = (e, t) => {
    if (!1 === t.maxExtglobRecursion) return { risky: !1 };
    const n =
        'number' == typeof t.maxExtglobRecursion
          ? t.maxExtglobRecursion
          : X.DEFAULT_MAX_EXTGLOB_RECURSION,
      r = ee(e).map(e => e.trim());
    if (
      r.length > 1 &&
      (r.some(e => '' === e) ||
        r.some(e => /^[*?]+$/.test(e)) ||
        (e => {
          const t = e.map(te).filter(Boolean);
          for (let e = 0; e < t.length; e++)
            for (let n = e + 1; n < t.length; n++) {
              const r = t[e],
                o = t[n],
                a = r[0];
              if (
                a &&
                r === a.repeat(r.length) &&
                o === a.repeat(o.length) &&
                (r === o || r.startsWith(o) || o.startsWith(r))
              )
                return !0;
            }
          return !1;
        })(r))
    )
      return { risky: !0 };
    for (const e of r) {
      const t = re(e);
      if (t) return { risky: !0, safeOutput: t };
      if (oe(e) > n) return { risky: !0 };
    }
    return { risky: !1 };
  },
  ie = (e, t) => {
    if ('string' != typeof e) throw new TypeError('Expected a string');
    e = V[e] || e;
    const n = { ...t },
      r = 'number' == typeof n.maxLength ? Math.min(W, n.maxLength) : W;
    let o = e.length;
    if (o > r)
      throw new SyntaxError(
        `Input length: ${o}, exceeds maximum allowed length: ${r}`
      );
    const a = { type: 'bos', value: '', output: n.prepend || '' },
      i = [a],
      u = n.capture ? '' : '?:',
      s = X.globChars(n.windows),
      p = X.extglobChars(s),
      {
        DOT_LITERAL: l,
        PLUS_LITERAL: c,
        SLASH_LITERAL: f,
        ONE_CHAR: h,
        DOTS_SLASH: d,
        NO_DOT: y,
        NO_DOT_SLASH: v,
        NO_DOTS_SLASH: g,
        QMARK: x,
        QMARK_NO_DOT: A,
        STAR: b,
        START_ANCHOR: _
      } = s,
      m = e => `(${u}(?:(?!${_}${e.dot ? d : l}).)*?)`,
      R = n.dot ? '' : y,
      E = n.dot ? x : A;
    let S = !0 === n.bash ? m(n) : b;
    n.capture && (S = `(${S})`),
      'boolean' == typeof n.noext && (n.noextglob = n.noext);
    const C = {
      input: e,
      index: -1,
      start: 0,
      dot: !0 === n.dot,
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
      tokens: i
    };
    (e = Q.removePrefix(e, C)), (o = e.length);
    const w = [],
      $ = [],
      O = [];
    let T,
      M = a;
    const k = () => C.index === o - 1,
      H = (C.peek = (t = 1) => e[C.index + t]),
      L = (C.advance = () => e[++C.index] || ''),
      I = () => e.slice(C.index + 1),
      N = (e = '', t = 0) => {
        (C.consumed += e), (C.index += t);
      },
      P = e => {
        (C.output += null != e.output ? e.output : e.value), N(e.value);
      },
      D = () => {
        let e = 1;
        for (; '!' === H() && ('(' !== H(2) || '?' === H(3)); )
          L(), C.start++, e++;
        return e % 2 != 0 && ((C.negated = !0), C.start++, !0);
      },
      B = e => {
        C[e]++, O.push(e);
      },
      G = e => {
        C[e]--, O.pop();
      },
      j = e => {
        if ('globstar' === M.type) {
          const t = C.braces > 0 && ('comma' === e.type || 'brace' === e.type),
            n =
              !0 === e.extglob ||
              (w.length && ('pipe' === e.type || 'paren' === e.type));
          'slash' === e.type ||
            'paren' === e.type ||
            t ||
            n ||
            ((C.output = C.output.slice(0, -M.output.length)),
            (M.type = 'star'),
            (M.value = '*'),
            (M.output = S),
            (C.output += M.output));
        }
        if (
          (w.length && 'paren' !== e.type && (w[w.length - 1].inner += e.value),
          (e.value || e.output) && P(e),
          M && 'text' === M.type && 'text' === e.type)
        )
          return (
            (M.output = (M.output || M.value) + e.value),
            void (M.value += e.value)
          );
        (e.prev = M), i.push(e), (M = e);
      },
      F = (e, t) => {
        const r = { ...p[t], conditions: 1, inner: '' };
        (r.prev = M),
          (r.parens = C.parens),
          (r.output = C.output),
          (r.startIndex = C.index),
          (r.tokensIndex = i.length);
        const o = (n.capture ? '(' : '') + r.open;
        B('parens'),
          j({ type: e, value: t, output: C.output ? '' : h }),
          j({ type: 'paren', extglob: !0, value: L(), output: o }),
          w.push(r);
      },
      U = r => {
        const o = e.slice(r.startIndex, C.index + 1),
          a = e.slice(r.startIndex + 2, C.index),
          u = ae(a, n);
        if (('plus' === r.type || 'star' === r.type) && u.risky) {
          const e = u.safeOutput
              ? (r.output ? '' : h) +
                (n.capture ? `(${u.safeOutput})` : u.safeOutput)
              : void 0,
            t = i[r.tokensIndex];
          (t.type = 'text'), (t.value = o), (t.output = e || Q.escapeRegex(o));
          for (let e = r.tokensIndex + 1; e < i.length; e++)
            (i[e].value = ''), (i[e].output = ''), delete i[e].suffix;
          return (
            (C.output = r.output + t.output),
            (C.backtrack = !0),
            j({ type: 'paren', extglob: !0, value: T, output: '' }),
            void G('parens')
          );
        }
        let s,
          p = r.close + (n.capture ? ')' : '');
        if ('negate' === r.type) {
          let e = S;
          if (
            (r.inner &&
              r.inner.length > 1 &&
              r.inner.includes('/') &&
              (e = m(n)),
            (e !== S || k() || /^\)+$/.test(I())) && (p = r.close = `)$))${e}`),
            r.inner.includes('*') && (s = I()) && /^\.[^\\/.]+$/.test(s))
          ) {
            const n = ie(s, { ...t, fastpaths: !1 }).output;
            p = r.close = `)${n})${e})`;
          }
          'bos' === r.prev.type && (C.negatedExtglob = !0);
        }
        j({ type: 'paren', extglob: !0, value: T, output: p }), G('parens');
      };
    if (!1 !== n.fastpaths && !/(^[*!]|[/()[\]{}"])/.test(e)) {
      let r = !1,
        o = e.replace(Z, (e, t, n, o, a, i) =>
          '\\' === o
            ? ((r = !0), e)
            : '?' === o
            ? t
              ? t + o + (a ? x.repeat(a.length) : '')
              : 0 === i
              ? E + (a ? x.repeat(a.length) : '')
              : x.repeat(n.length)
            : '.' === o
            ? l.repeat(n.length)
            : '*' === o
            ? t
              ? t + o + (a ? S : '')
              : S
            : t
            ? e
            : `\\${e}`
        );
      return (
        !0 === r &&
          (o =
            !0 === n.unescape
              ? o.replace(/\\/g, '')
              : o.replace(/\\+/g, e =>
                  e.length % 2 == 0 ? '\\\\' : e ? '\\' : ''
                )),
        o === e && !0 === n.contains
          ? ((C.output = e), C)
          : ((C.output = Q.wrapOutput(o, C, t)), C)
      );
    }
    for (; !k(); ) {
      if (((T = L()), '\0' === T)) continue;
      if ('\\' === T) {
        const e = H();
        if ('/' === e && !0 !== n.bash) continue;
        if ('.' === e || ';' === e) continue;
        if (!e) {
          (T += '\\'), j({ type: 'text', value: T });
          continue;
        }
        const t = /^\\+/.exec(I());
        let r = 0;
        if (
          (t &&
            t[0].length > 2 &&
            ((r = t[0].length), (C.index += r), r % 2 != 0 && (T += '\\')),
          !0 === n.unescape ? (T = L()) : (T += L()),
          0 === C.brackets)
        ) {
          j({ type: 'text', value: T });
          continue;
        }
      }
      if (
        C.brackets > 0 &&
        (']' !== T || '[' === M.value || '[^' === M.value)
      ) {
        if (!1 !== n.posix && ':' === T) {
          const e = M.value.slice(1);
          if (e.includes('[') && ((M.posix = !0), e.includes(':'))) {
            const e = M.value.lastIndexOf('['),
              t = M.value.slice(0, e),
              n = M.value.slice(e + 2),
              r = q[n];
            if (r) {
              (M.value = t + r),
                (C.backtrack = !0),
                L(),
                a.output || 1 !== i.indexOf(M) || (a.output = h);
              continue;
            }
          }
        }
        (('[' === T && ':' !== H()) || ('-' === T && ']' === H())) &&
          (T = `\\${T}`),
          ']' !== T || ('[' !== M.value && '[^' !== M.value) || (T = `\\${T}`),
          !0 === n.posix && '!' === T && '[' === M.value && (T = '^'),
          (M.value += T),
          P({ value: T });
        continue;
      }
      if (1 === C.quotes && '"' !== T) {
        (T = Q.escapeRegex(T)), (M.value += T), P({ value: T });
        continue;
      }
      if ('"' === T) {
        (C.quotes = 1 === C.quotes ? 0 : 1),
          !0 === n.keepQuotes && j({ type: 'text', value: T });
        continue;
      }
      if ('(' === T) {
        B('parens'), j({ type: 'paren', value: T });
        continue;
      }
      if (')' === T) {
        if (0 === C.parens && !0 === n.strictBrackets)
          throw new SyntaxError(J('opening', '('));
        const e = w[w.length - 1];
        if (e && C.parens === e.parens + 1) {
          U(w.pop());
          continue;
        }
        j({ type: 'paren', value: T, output: C.parens ? ')' : '\\)' }),
          G('parens');
        continue;
      }
      if ('[' === T) {
        if (!0 !== n.nobracket && I().includes(']')) B('brackets');
        else {
          if (!0 !== n.nobracket && !0 === n.strictBrackets)
            throw new SyntaxError(J('closing', ']'));
          T = `\\${T}`;
        }
        j({ type: 'bracket', value: T });
        continue;
      }
      if (']' === T) {
        if (
          !0 === n.nobracket ||
          (M && 'bracket' === M.type && 1 === M.value.length)
        ) {
          j({ type: 'text', value: T, output: `\\${T}` });
          continue;
        }
        if (0 === C.brackets) {
          if (!0 === n.strictBrackets) throw new SyntaxError(J('opening', '['));
          j({ type: 'text', value: T, output: `\\${T}` });
          continue;
        }
        G('brackets');
        const e = M.value.slice(1);
        if (
          (!0 === M.posix || '^' !== e[0] || e.includes('/') || (T = `/${T}`),
          (M.value += T),
          P({ value: T }),
          !1 === n.literalBrackets || Q.hasRegexChars(e))
        )
          continue;
        const t = Q.escapeRegex(M.value);
        if (
          ((C.output = C.output.slice(0, -M.value.length)),
          !0 === n.literalBrackets)
        ) {
          (C.output += t), (M.value = t);
          continue;
        }
        (M.value = `(${u}${t}|${M.value})`), (C.output += M.value);
        continue;
      }
      if ('{' === T && !0 !== n.nobrace) {
        B('braces');
        const e = {
          type: 'brace',
          value: T,
          output: '(',
          outputIndex: C.output.length,
          tokensIndex: C.tokens.length
        };
        $.push(e), j(e);
        continue;
      }
      if ('}' === T) {
        const e = $[$.length - 1];
        if (!0 === n.nobrace || !e) {
          j({ type: 'text', value: T, output: T });
          continue;
        }
        let t = ')';
        if (!0 === e.dots) {
          const e = i.slice(),
            r = [];
          for (
            let t = e.length - 1;
            t >= 0 && (i.pop(), 'brace' !== e[t].type);
            t--
          )
            'dots' !== e[t].type && r.unshift(e[t].value);
          (t = Y(r, n)), (C.backtrack = !0);
        }
        if (!0 !== e.comma && !0 !== e.dots) {
          const n = C.output.slice(0, e.outputIndex),
            r = C.tokens.slice(e.tokensIndex);
          (e.value = e.output = '\\{'), (T = t = '\\}'), (C.output = n);
          for (const e of r) C.output += e.output || e.value;
        }
        j({ type: 'brace', value: T, output: t }), G('braces'), $.pop();
        continue;
      }
      if ('|' === T) {
        w.length > 0 && w[w.length - 1].conditions++,
          j({ type: 'text', value: T });
        continue;
      }
      if (',' === T) {
        let e = T;
        const t = $[$.length - 1];
        t && 'braces' === O[O.length - 1] && ((t.comma = !0), (e = '|')),
          j({ type: 'comma', value: T, output: e });
        continue;
      }
      if ('/' === T) {
        if ('dot' === M.type && C.index === C.start + 1) {
          (C.start = C.index + 1),
            (C.consumed = ''),
            (C.output = ''),
            i.pop(),
            (M = a);
          continue;
        }
        j({ type: 'slash', value: T, output: f });
        continue;
      }
      if ('.' === T) {
        if (C.braces > 0 && 'dot' === M.type) {
          '.' === M.value && (M.output = l);
          const e = $[$.length - 1];
          (M.type = 'dots'), (M.output += T), (M.value += T), (e.dots = !0);
          continue;
        }
        if (
          C.braces + C.parens === 0 &&
          'bos' !== M.type &&
          'slash' !== M.type
        ) {
          j({ type: 'text', value: T, output: l });
          continue;
        }
        j({ type: 'dot', value: T, output: l });
        continue;
      }
      if ('?' === T) {
        if (
          !(M && '(' === M.value) &&
          !0 !== n.noextglob &&
          '(' === H() &&
          '?' !== H(2)
        ) {
          F('qmark', T);
          continue;
        }
        if (M && 'paren' === M.type) {
          const e = H();
          let t = T;
          (('(' === M.value && !/[!=<:]/.test(e)) ||
            ('<' === e && !/<([!=]|\w+>)/.test(I()))) &&
            (t = `\\${T}`),
            j({ type: 'text', value: T, output: t });
          continue;
        }
        if (!0 !== n.dot && ('slash' === M.type || 'bos' === M.type)) {
          j({ type: 'qmark', value: T, output: A });
          continue;
        }
        j({ type: 'qmark', value: T, output: x });
        continue;
      }
      if ('!' === T) {
        if (
          !0 !== n.noextglob &&
          '(' === H() &&
          ('?' !== H(2) || !/[!=<:]/.test(H(3)))
        ) {
          F('negate', T);
          continue;
        }
        if (!0 !== n.nonegate && 0 === C.index) {
          D();
          continue;
        }
      }
      if ('+' === T) {
        if (!0 !== n.noextglob && '(' === H() && '?' !== H(2)) {
          F('plus', T);
          continue;
        }
        if ((M && '(' === M.value) || !1 === n.regex) {
          j({ type: 'plus', value: T, output: c });
          continue;
        }
        if (
          (M &&
            ('bracket' === M.type ||
              'paren' === M.type ||
              'brace' === M.type)) ||
          C.parens > 0
        ) {
          j({ type: 'plus', value: T });
          continue;
        }
        j({ type: 'plus', value: c });
        continue;
      }
      if ('@' === T) {
        if (!0 !== n.noextglob && '(' === H() && '?' !== H(2)) {
          j({ type: 'at', extglob: !0, value: T, output: '' });
          continue;
        }
        j({ type: 'text', value: T });
        continue;
      }
      if ('*' !== T) {
        ('$' !== T && '^' !== T) || (T = `\\${T}`);
        const e = z.exec(I());
        e && ((T += e[0]), (C.index += e[0].length)),
          j({ type: 'text', value: T });
        continue;
      }
      if (M && ('globstar' === M.type || !0 === M.star)) {
        (M.type = 'star'),
          (M.star = !0),
          (M.value += T),
          (M.output = S),
          (C.backtrack = !0),
          (C.globstar = !0),
          N(T);
        continue;
      }
      let t = I();
      if (!0 !== n.noextglob && /^\([^?]/.test(t)) {
        F('star', T);
        continue;
      }
      if ('star' === M.type) {
        if (!0 === n.noglobstar) {
          N(T);
          continue;
        }
        const r = M.prev,
          o = r.prev,
          a = 'slash' === r.type || 'bos' === r.type,
          i = o && ('star' === o.type || 'globstar' === o.type);
        if (!0 === n.bash && (!a || (t[0] && '/' !== t[0]))) {
          j({ type: 'star', value: T, output: '' });
          continue;
        }
        const u = C.braces > 0 && ('comma' === r.type || 'brace' === r.type),
          s = w.length && ('pipe' === r.type || 'paren' === r.type);
        if (!a && 'paren' !== r.type && !u && !s) {
          j({ type: 'star', value: T, output: '' });
          continue;
        }
        for (; '/**' === t.slice(0, 3); ) {
          const n = e[C.index + 4];
          if (n && '/' !== n) break;
          (t = t.slice(3)), N('/**', 3);
        }
        if ('bos' === r.type && k()) {
          (M.type = 'globstar'),
            (M.value += T),
            (M.output = m(n)),
            (C.output = M.output),
            (C.globstar = !0),
            N(T);
          continue;
        }
        if ('slash' === r.type && 'bos' !== r.prev.type && !i && k()) {
          (C.output = C.output.slice(0, -(r.output + M.output).length)),
            (r.output = `(?:${r.output}`),
            (M.type = 'globstar'),
            (M.output = m(n) + (n.strictSlashes ? ')' : '|$)')),
            (M.value += T),
            (C.globstar = !0),
            (C.output += r.output + M.output),
            N(T);
          continue;
        }
        if ('slash' === r.type && 'bos' !== r.prev.type && '/' === t[0]) {
          const e = void 0 !== t[1] ? '|$' : '';
          (C.output = C.output.slice(0, -(r.output + M.output).length)),
            (r.output = `(?:${r.output}`),
            (M.type = 'globstar'),
            (M.output = `${m(n)}${f}|${f}${e})`),
            (M.value += T),
            (C.output += r.output + M.output),
            (C.globstar = !0),
            N(T + L()),
            j({ type: 'slash', value: '/', output: '' });
          continue;
        }
        if ('bos' === r.type && '/' === t[0]) {
          (M.type = 'globstar'),
            (M.value += T),
            (M.output = `(?:^|${f}|${m(n)}${f})`),
            (C.output = M.output),
            (C.globstar = !0),
            N(T + L()),
            j({ type: 'slash', value: '/', output: '' });
          continue;
        }
        (C.output = C.output.slice(0, -M.output.length)),
          (M.type = 'globstar'),
          (M.output = m(n)),
          (M.value += T),
          (C.output += M.output),
          (C.globstar = !0),
          N(T);
        continue;
      }
      const r = { type: 'star', value: T, output: S };
      !0 !== n.bash
        ? !M || ('bracket' !== M.type && 'paren' !== M.type) || !0 !== n.regex
          ? ((C.index !== C.start && 'slash' !== M.type && 'dot' !== M.type) ||
              ('dot' === M.type
                ? ((C.output += v), (M.output += v))
                : !0 === n.dot
                ? ((C.output += g), (M.output += g))
                : ((C.output += R), (M.output += R)),
              '*' !== H() && ((C.output += h), (M.output += h))),
            j(r))
          : ((r.output = T), j(r))
        : ((r.output = '.*?'),
          ('bos' !== M.type && 'slash' !== M.type) || (r.output = R + r.output),
          j(r));
    }
    for (; C.brackets > 0; ) {
      if (!0 === n.strictBrackets) throw new SyntaxError(J('closing', ']'));
      (C.output = Q.escapeLast(C.output, '[')), G('brackets');
    }
    for (; C.parens > 0; ) {
      if (!0 === n.strictBrackets) throw new SyntaxError(J('closing', ')'));
      (C.output = Q.escapeLast(C.output, '(')), G('parens');
    }
    for (; C.braces > 0; ) {
      if (!0 === n.strictBrackets) throw new SyntaxError(J('closing', '}'));
      (C.output = Q.escapeLast(C.output, '{')), G('braces');
    }
    if (
      (!0 === n.strictSlashes ||
        ('star' !== M.type && 'bracket' !== M.type) ||
        j({ type: 'maybe_slash', value: '', output: `${f}?` }),
      !0 === C.backtrack)
    ) {
      C.output = '';
      for (const e of C.tokens)
        (C.output += null != e.output ? e.output : e.value),
          e.suffix && (C.output += e.suffix);
    }
    return C;
  };
ie.fastpaths = (e, t) => {
  const n = { ...t },
    r = 'number' == typeof n.maxLength ? Math.min(W, n.maxLength) : W,
    o = e.length;
  if (o > r)
    throw new SyntaxError(
      `Input length: ${o}, exceeds maximum allowed length: ${r}`
    );
  e = V[e] || e;
  const {
      DOT_LITERAL: a,
      SLASH_LITERAL: i,
      ONE_CHAR: u,
      DOTS_SLASH: s,
      NO_DOT: p,
      NO_DOTS: l,
      NO_DOTS_SLASH: c,
      STAR: f,
      START_ANCHOR: h
    } = X.globChars(n.windows),
    d = n.dot ? l : p,
    y = n.dot ? c : p,
    v = n.capture ? '' : '?:';
  let g = !0 === n.bash ? '.*?' : f;
  n.capture && (g = `(${g})`);
  const x = e =>
      !0 === e.noglobstar ? g : `(${v}(?:(?!${h}${e.dot ? s : a}).)*?)`,
    A = e => {
      switch (e) {
        case '*':
          return `${d}${u}${g}`;
        case '.*':
          return `${a}${u}${g}`;
        case '*.*':
          return `${d}${g}${a}${u}${g}`;
        case '*/*':
          return `${d}${g}${i}${u}${y}${g}`;
        case '**':
          return d + x(n);
        case '**/*':
          return `(?:${d}${x(n)}${i})?${y}${u}${g}`;
        case '**/*.*':
          return `(?:${d}${x(n)}${i})?${y}${g}${a}${u}${g}`;
        case '**/.*':
          return `(?:${d}${x(n)}${i})?${a}${u}${g}`;
        default: {
          const t = /^(.*?)\.(\w+)$/.exec(e);
          if (!t) return;
          const n = A(t[1]);
          if (!n) return;
          return n + a + t[2];
        }
      }
    },
    b = Q.removePrefix(e, { negated: !1, prefix: '' });
  let _ = A(b);
  return _ && !0 !== n.strictSlashes && (_ += `${i}?`), _;
};
const ue = K,
  se = ie,
  pe = d,
  le = S,
  ce = (e, t, n = !1) => {
    if (Array.isArray(e)) {
      const r = e.map(e => ce(e, t, n)),
        o = e => {
          for (const t of r) {
            const n = t(e);
            if (n) return n;
          }
          return !1;
        };
      return o;
    }
    const r =
      (o = e) &&
      'object' == typeof o &&
      !Array.isArray(o) &&
      e.tokens &&
      e.input;
    var o;
    if ('' === e || ('string' != typeof e && !r))
      throw new TypeError('Expected pattern to be a non-empty string');
    const a = t || {},
      i = a.windows,
      u = r ? ce.compileRe(e, t) : ce.makeRe(e, t, !1, !0),
      s = u.state;
    delete u.state;
    let p = () => !1;
    if (a.ignore) {
      const e = { ...t, ignore: null, onMatch: null, onResult: null };
      p = ce(a.ignore, e, n);
    }
    const l = (n, r = !1) => {
      const {
          isMatch: o,
          match: l,
          output: c
        } = ce.test(n, u, t, { glob: e, posix: i }),
        f = {
          glob: e,
          state: s,
          regex: u,
          posix: i,
          input: n,
          output: c,
          match: l,
          isMatch: o
        };
      return (
        'function' == typeof a.onResult && a.onResult(f),
        !1 === o
          ? ((f.isMatch = !1), !!r && f)
          : p(n)
          ? ('function' == typeof a.onIgnore && a.onIgnore(f),
            (f.isMatch = !1),
            !!r && f)
          : ('function' == typeof a.onMatch && a.onMatch(f), !r || f)
      );
    };
    return n && (l.state = s), l;
  };
(ce.test = (e, t, n, { glob: r, posix: o } = {}) => {
  if ('string' != typeof e)
    throw new TypeError('Expected input to be a string');
  if ('' === e) return { isMatch: !1, output: '' };
  const a = n || {},
    i = a.format || (o ? pe.toPosixSlashes : null);
  let u = e === r,
    s = u && i ? i(e) : e;
  return (
    !1 === u && ((s = i ? i(e) : e), (u = s === r)),
    (!1 !== u && !0 !== a.capture) ||
      (u =
        !0 === a.matchBase || !0 === a.basename
          ? ce.matchBase(e, t, n, o)
          : t.exec(s)),
    { isMatch: Boolean(u), match: u, output: s }
  );
}),
  (ce.matchBase = (e, t, n) =>
    (t instanceof RegExp ? t : ce.makeRe(t, n)).test(pe.basename(e))),
  (ce.isMatch = (e, t, n) => ce(t, n)(e)),
  (ce.parse = (e, t) =>
    Array.isArray(e)
      ? e.map(e => ce.parse(e, t))
      : se(e, { ...t, fastpaths: !1 })),
  (ce.scan = (e, t) => ue(e, t)),
  (ce.compileRe = (e, t, n = !1, r = !1) => {
    if (!0 === n) return e.output;
    const o = t || {},
      a = o.contains ? '' : '^',
      i = o.contains ? '' : '$';
    let u = `${a}(?:${e.output})${i}`;
    e && !0 === e.negated && (u = `^(?!${u}).*$`);
    const s = ce.toRegex(u, t);
    return !0 === r && (s.state = e), s;
  }),
  (ce.makeRe = (e, t = {}, n = !1, r = !1) => {
    if (!e || 'string' != typeof e)
      throw new TypeError('Expected a non-empty string');
    let o = { negated: !1, fastpaths: !0 };
    return (
      !1 === t.fastpaths ||
        ('.' !== e[0] && '*' !== e[0]) ||
        (o.output = se.fastpaths(e, t)),
      o.output || (o = se(e, t)),
      ce.compileRe(o, t, n, r)
    );
  }),
  (ce.toRegex = (e, t) => {
    try {
      const n = t || {};
      return new RegExp(e, n.flags || (n.nocase ? 'i' : ''));
    } catch (e) {
      if (t && !0 === t.debug) throw e;
      return /$^/;
    }
  }),
  (ce.constants = le);
const fe = ce,
  he = d;
Object.assign(function (e, t, n = !1) {
  return (
    !t ||
      (null !== t.windows && void 0 !== t.windows) ||
      (t = { ...t, windows: he.isWindows() }),
    fe(e, t, n)
  );
}, fe);
const de = new RegExp(`\\${t.win32.sep}`, 'g'),
  ye = function (e) {
    return e.replace(de, t.posix.sep);
  };
function ve(e) {
  return t.isAbsolute(e) ? ye(e) : ye(a.default.resolve(process.cwd(), e));
}
function ge() {
  try {
    throw new Error();
  } catch (e) {
    return (e instanceof Error && e.stack) || '';
  }
}
function xe(e) {
  if (!e.length) return [];
  for (var t = [], n = 0; n < e.length; n++) {
    var r = e[n];
    if (r.parent) {
      var o = r.dependencies;
      o && o.length ? a(r, o) : t.push(r);
    } else t.push(r);
  }
  function a(e, n) {
    var r = t.length,
      o = (function (e) {
        var t = new Map();
        return e.length
          ? (e.forEach(function (e, n) {
              var r = e.filePath;
              return t.set(r, { index: n });
            }),
            t)
          : t;
      })(t);
    return (
      n.forEach(function (e) {
        var t,
          n = e.moduleAbsolutePath;
        (t = null == o ? void 0 : o.get(n)) && (r = r > t.index ? t.index : r);
      }),
      r < 0 ? (t.push(e), r) : (t.splice(r, 0, e), r)
    );
  }
  // 移动后，parent 改变。
  return (
    (function (e) {
      var t = new Map();
      e.forEach(function (e, n) {
        return t.set(e.filePath, n);
      });
      for (var n = e.length - 1; n >= 0; n--) {
        var r = e[n],
          o = r.parent;
        o && o.length && a(o, r, n);
      }
      function a(n, r, o) {
        for (var a = 0; a < n.length; a++) {
          var u = n[a],
            s = t.get(u.parentPath);
          if (void 0 === s)
            throw new Error(
              'update parent Index fail,parentPath:'
                .concat(u.parentPath, ',curPath:')
                .concat(r.filePath, ',step:')
                .concat(ge())
            );
          (u.index = s), i(e[s], r.filePath, o);
        }
      }
      function i(e, t, n) {
        var r = e.dependencies,
          o = e.dependenciesMap;
        if (r.length) {
          var a = o.get(t);
          if (void 0 !== a) {
            var i = r[a];
            i && (i.moduleIndex = n);
          }
        }
      }
    })(t),
    t
  );
}
function Ae(t) {
  if (!t || !e.isObject(t)) return h;
  var n = t.inputFile,
    r = t.outputFile,
    o = t.extensions,
    a = t.filter,
    i = t.treeshake;
  return (
    e.isString(n)
      ? (t.inputFile = ye(ve(n)))
      : (t.inputFile = ye(ve(h.inputFile))),
    e.isString(r)
      ? (t.outputFile = ye(ve(r)))
      : (t.outputFile = ye(ve(h.outputFile))),
    o &&
      (t.extensions = (function (t) {
        return e.isArray(t) ? t.filter(Boolean) : e.isString(t) ? [t] : [];
      })(o)),
    a &&
      (t.filter = (function (t) {
        return e.isArray(t) ? t.filter(Boolean) : e.isString(t) ? [t] : [];
      })(a)),
    (t.treeshake = i ? !!i : h.treeshake),
    t
  );
}
new Set(
  'break case class catch const continue debugger default delete do else export extends finally for function if import in instanceof let new return super switch this throw try typeof var void while with yield enum await implements package protected static interface private public arguments Infinity NaN undefined null true false eval uneval isFinite isNaN parseFloat parseInt decodeURI decodeURIComponent encodeURI encodeURIComponent escape unescape Object Function Boolean Symbol Error EvalError InternalError RangeError ReferenceError SyntaxError TypeError URIError Number Math Date String RegExp Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array Map Set WeakMap WeakSet SIMD ArrayBuffer DataView JSON Promise Generator GeneratorFunction Reflect Proxy Intl'.split(
    ' '
  )
).add('');
var be = new Map();
function _e(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r);
  }
  return n;
}
function me(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {};
    t % 2
      ? _e(Object(n), !0).forEach(function (t) {
          f(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
      : _e(Object(n)).forEach(function (t) {
          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
        });
  }
  return e;
}
function Re() {
  return !0;
}
function Ee() {
  return !1;
}
[
  'any',
  'class',
  'literal',
  'library_ref',
  'semantic_not',
  'semantic_and'
].forEach(function (e) {
  return be.set(e, e);
});
var Se = {
  simple_and: Ee,
  simple_not: Ee,
  optional: Ee,
  zero_or_more: Ee,
  semantic_and: Ee,
  semantic_not: Ee,
  library_ref: function () {
    return !1;
  },
  literal: function (e) {
    return '' !== e.value;
  },
  class: Re,
  any: Re
};
var Ce = { exports: {} },
  we = { exports: {} };
!(function (e) {
  (e.exports = function (e) {
    if (Array.isArray(e)) return e;
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(we),
  u(we.exports);
var $e = { exports: {} };
!(function (e) {
  (e.exports = function (e, t) {
    var n =
      null == e
        ? null
        : ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
          e['@@iterator'];
    if (null != n) {
      var r,
        o,
        a,
        i,
        u = [],
        s = !0,
        p = !1;
      try {
        if (((a = (n = n.call(e)).next), 0 === t)) {
          if (Object(n) !== n) return;
          s = !1;
        } else
          for (
            ;
            !(s = (r = a.call(n)).done) && (u.push(r.value), u.length !== t);
            s = !0
          );
      } catch (e) {
        (p = !0), (o = e);
      } finally {
        try {
          if (!s && null != n.return && ((i = n.return()), Object(i) !== i))
            return;
        } finally {
          if (p) throw o;
        }
      }
      return u;
    }
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})($e),
  u($e.exports);
var Oe = { exports: {} },
  Te = { exports: {} };
!(function (e) {
  (e.exports = function (e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
    return r;
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(Te),
  u(Te.exports),
  (function (e) {
    var t = Te.exports;
    (e.exports = function (e, n) {
      if (e) {
        if ('string' == typeof e) return t(e, n);
        var r = {}.toString.call(e).slice(8, -1);
        return (
          'Object' === r && e.constructor && (r = e.constructor.name),
          'Map' === r || 'Set' === r
            ? Array.from(e)
            : 'Arguments' === r ||
              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
            ? t(e, n)
            : void 0
        );
      }
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(Oe),
  u(Oe.exports);
var Me = { exports: {} };
!(function (e) {
  (e.exports = function () {
    throw new TypeError(
      'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(Me),
  u(Me.exports),
  (function (e) {
    var t = we.exports,
      n = $e.exports,
      r = Oe.exports,
      o = Me.exports;
    (e.exports = function (e, a) {
      return t(e) || n(e, a) || r(e, a) || o();
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(Ce);
var ke = u(Ce.exports),
  He = { exports: {} };
!(function (e) {
  (e.exports = function (e, t) {
    if (!(e instanceof t))
      throw new TypeError('Cannot call a class as a function');
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(He);
var Le = u(He.exports),
  Ie = { exports: {} };
!(function (e) {
  var t = p.exports;
  function n(e, n) {
    for (var r = 0; r < n.length; r++) {
      var o = n[r];
      (o.enumerable = o.enumerable || !1),
        (o.configurable = !0),
        'value' in o && (o.writable = !0),
        Object.defineProperty(e, t(o.key), o);
    }
  }
  (e.exports = function (e, t, r) {
    return (
      t && n(e.prototype, t),
      r && n(e, r),
      Object.defineProperty(e, 'prototype', { writable: !1 }),
      e
    );
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(Ie);
var Ne = u(Ie.exports);
function Pe(e, t) {
  var n =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!n) {
    if (
      Array.isArray(e) ||
      (n = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return De(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === n && e.constructor && (n = e.constructor.name),
            'Map' === n || 'Set' === n
              ? Array.from(e)
              : 'Arguments' === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? De(e, t)
              : void 0
          );
        }
      })(e)) ||
      (t && e && 'number' == typeof e.length)
    ) {
      n && (e = n);
      var r = 0,
        o = function () {};
      return {
        s: o,
        n: function () {
          return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
        },
        e: function (e) {
          throw e;
        },
        f: o
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var a,
    i = !0,
    u = !1;
  return {
    s: function () {
      n = n.call(e);
    },
    n: function () {
      var e = n.next();
      return (i = e.done), e;
    },
    e: function (e) {
      (u = !0), (a = e);
    },
    f: function () {
      try {
        i || null == n.return || n.return();
      } finally {
        if (u) throw a;
      }
    }
  };
}
function De(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
var Be = new Map();
['expression', 'alternatives', 'elements'].forEach(function (e) {
  return Be.set(e, e);
});
var Ge = (function () {
  return Ne(
    function e(t, n) {
      Le(this, e),
        f(this, 'dependenceMap', new Map()),
        f(this, 'rules', []),
        f(this, 'ruleDependences', new Map()),
        (this.assert = t),
        (this.needCodeMap = n);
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
            var n = t.expression;
            n && (be.has(n.type) || this.parseRuleExpression(n));
          }
        }
      },
      {
        key: 'parseTheRuleAccordingToField',
        value: function (e, t) {
          if ('expression' === e) return this.parseRuleExpression(t.expression);
        }
      },
      {
        key: 'parseRuleElements',
        value: function (e) {
          for (var t = 0; t < e.length; t++) {
            var n = e[t];
            if ('rule_ref' !== n.type)
              // if (!has(element, 'expression')) {
              //   // 1. base type rule 2. catch rule 3. null rule
              //   continue;
              // }
              // this.classificationAnalysis((element as ast.Labeled).expression);
              this.classificationAnalysis(n);
            else {
              if (this.dependenceMap.has(n.name)) continue;
              this.dependenceMap.set(n.name, n.name),
                this.checkRuleType(n.name);
            }
          }
        }
      },
      {
        key: 'parseRuleAlternatives',
        value: function (e) {
          for (var t = 0; t < e.length; t++) {
            var n = e[t];
            if ('rule_ref' !== n.type)
              // if (!has(alternative, 'expression')) {
              //   // rule code | other
              //   continue;
              // }
              // this.classificationAnalysis((alternative as ast.Action).expression);
              this.classificationAnalysis(n);
            else {
              if (this.dependenceMap.has(n.name)) continue;
              this.dependenceMap.set(n.name, n.name),
                this.checkRuleType(n.name);
            }
          }
        }
      },
      {
        key: 'classificationAnalysis',
        value: function (t) {
          return 'rule_ref' === t.type
            ? !this.dependenceMap.has(t.name) &&
                (this.dependenceMap.set(t.name, t.name),
                this.checkRuleType(t.name),
                !0)
            : e.has(t, 'expression')
            ? this.parseRuleExpression(t.expression)
            : // ast.Choice
            e.has(t, 'alternatives')
            ? this.parseRuleAlternatives(t.alternatives)
            : // ast.Sequence
            e.has(t, 'elements')
            ? this.parseRuleElements(t.elements)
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
                n = Pe(e);
              try {
                for (n.s(); !(t = n.n()).done; ) {
                  var r = ke(t.value, 2),
                    o = r[0],
                    a = r[1];
                  this.needCodeMap.has(o) || this.needCodeMap.set(o, a);
                }
              } catch (e) {
                n.e(e);
              } finally {
                n.f();
              }
            },
            function (e) {
              if (e.isBaseType) return this.needCodeMap.set(e.ruleName, e), !1;
              var t = this.assert.grammar.rules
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
            n = this.assert.importDepNeedCodeMap,
            r = new Map();
          if (t) {
            var o = t.get(e);
            if (o) return o;
          }
          // 正常的graphQueue 排序.
          if (n) {
            var a = n.get(e);
            if (a) return a;
          }
          return r;
        }
        // findRule方法的数据处理方法
      },
      {
        key: 'handleFindRuleData',
        value: function (e, t, n) {
          if (e instanceof Map) return t && t.call(this, e), !0;
          n && n.call(this, e);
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
                n = Pe(e);
              try {
                for (n.s(); !(t = n.n()).done; ) {
                  var r = ke(t.value, 2),
                    o = r[0],
                    a = r[1];
                  this.needCodeMap.set(o, a);
                }
              } catch (e) {
                n.e(e);
              } finally {
                n.f();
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
function je(e, t) {
  var n =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!n) {
    if (
      Array.isArray(e) ||
      (n = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return Fe(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === n && e.constructor && (n = e.constructor.name),
            'Map' === n || 'Set' === n
              ? Array.from(e)
              : 'Arguments' === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? Fe(e, t)
              : void 0
          );
        }
      })(e)) ||
      (t && e && 'number' == typeof e.length)
    ) {
      n && (e = n);
      var r = 0,
        o = function () {};
      return {
        s: o,
        n: function () {
          return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
        },
        e: function (e) {
          throw e;
        },
        f: o
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var a,
    i = !0,
    u = !1;
  return {
    s: function () {
      n = n.call(e);
    },
    n: function () {
      var e = n.next();
      return (i = e.done), e;
    },
    e: function (e) {
      (u = !0), (a = e);
    },
    f: function () {
      try {
        i || null == n.return || n.return();
      } finally {
        if (u) throw a;
      }
    }
  };
}
function Fe(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Ue(e, t) {
  if (e === t) return !0;
  if (!e || !t) return !1;
  if (e.size !== t.size) return !1;
  var n,
    r = je(t.keys());
  try {
    for (r.s(); !(n = r.n()).done; ) {
      var o = n.value;
      if (!e.has(o)) return !1;
    }
  } catch (e) {
    r.e(e);
  } finally {
    r.f();
  }
  return !0;
}
function Ke(e, t) {
  if (!e.parent) return '';
  var n = e.parent;
  if (n && n.length) {
    // for (let index = 0; index < parents.length; index++) {
    for (var r = !1, o = n.length - 1; o >= 0; o--) {
      var a = n[o],
        i = s(a);
      // parseParent(parentInfo);
      i.needCode, u(i.importDepNeedCodeMap, a) && (r = !0);
    }
    return r;
  }
  function u(e, n) {
    var r = t[n.index];
    if (!r)
      throw new Error('In graph, the parent graph is not found '.concat(ge()));
    return (
      r.importDepNeedCodeMap || (r.importDepNeedCodeMap = new Map()),
      (function (e, t) {
        if (!t.size) return !1;
        var n,
          r = !1,
          o = je(t);
        try {
          for (o.s(); !(n = o.n()).done; ) {
            var a = ke(n.value, 2),
              i = a[0],
              u = a[1];
            Ue(e.get(i) || null, u || null) || (r = !0), e.set(i, u);
          }
        } catch (e) {
          o.e(e);
        } finally {
          o.f();
        }
        return r;
      })(r.importDepNeedCodeMap, e)
    );
  }
  function s(t) {
    for (var n = '', r = new Map(), o = t.import, a = 0; a < o.length; a++) {
      var i = o[a],
        u = new Map();
      if (i.type !== Je.DEFAULT && i.type === Je.BINDING) {
        if (!e.ruleCode) continue;
        var s = e.ruleCode.get(i.binding);
        // github.com/srTobi
        if (!s) continue;
        if (((n += s.code), u.set(s.ruleName, s), s.isBaseType)) {
          r.set(i.binding, u);
          continue;
        }
        Xe(e, i.binding, u), r.set(i.binding, u);
      }
    }
    return { needCode: n, importDepNeedCodeMap: r };
  }
}
// 解析rule依赖的代码
function Xe(e, t, n) {
  var r = e.grammar.rules;
  if (!r || !r.length) return '';
  var o = r
    .filter(function (e) {
      return e.name === t;
    })
    .pop();
  if (!o) return '';
  new Ge(e, n).add(o).parse();
}
function Qe(e, t) {
  var n =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!n) {
    if (
      Array.isArray(e) ||
      (n = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return We(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === n && e.constructor && (n = e.constructor.name),
            'Map' === n || 'Set' === n
              ? Array.from(e)
              : 'Arguments' === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? We(e, t)
              : void 0
          );
        }
      })(e)) ||
      (t && e && 'number' == typeof e.length)
    ) {
      n && (e = n);
      var r = 0,
        o = function () {};
      return {
        s: o,
        n: function () {
          return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
        },
        e: function (e) {
          throw e;
        },
        f: o
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var a,
    i = !0,
    u = !1;
  return {
    s: function () {
      n = n.call(e);
    },
    n: function () {
      var e = n.next();
      return (i = e.done), e;
    },
    e: function (e) {
      (u = !0), (a = e);
    },
    f: function () {
      try {
        i || null == n.return || n.return();
      } finally {
        if (u) throw a;
      }
    }
  };
}
function We(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function qe(e, t) {
  // debugger;
  var n = t.outputFile,
    r = e[0],
    o = r.importDepNeedCodeMap;
  if (
    ((function (e) {
      // const dependence = assert.dependencies;
      // tip: 使用原始的grammar.imports. 因为dependencies可能被tree shake.
      var t = e.grammar.imports,
        n = e.code;
      if (!t || !t.length) return !0;
      // tip: 理论上，所有的import都在最顶层
      var r = t.slice(-1).pop().location.end.offset;
      e.code = n.slice(r);
    })(r),
    !o || !o.size)
  )
    return ze(r.code, n), !0;
  !(function (e) {
    var t,
      n = e.importDepNeedCodeMap,
      r = e.ruleCode,
      o = new Map(),
      a = Qe(n);
    try {
      for (a.s(); !(t = a.n()).done; ) {
        var i = ke(t.value, 2),
          u = i[0],
          s = i[1];
        (null != r && r.has(u)) || p(s);
      }
    } catch (e) {
      a.e(e);
    } finally {
      a.f();
    }
    function p(e) {
      if (e) {
        var t,
          n = Qe(e);
        try {
          for (n.s(); !(t = n.n()).done; ) {
            var a = ke(t.value, 2),
              i = a[0],
              u = a[1];
            (null != r && r.has(i)) || o.has(i) || o.set(i, u);
          }
        } catch (e) {
          n.e(e);
        } finally {
          n.f();
        }
      }
    }
    if (!o.size) return !0;
    var l,
      c = e.code,
      f = Qe(o);
    try {
      for (f.s(); !(l = f.n()).done; ) {
        var h = ke(l.value, 2),
          d = (h[0], (h[1] || {}).code);
        d && (c += '\n' + d);
      }
    } catch (e) {
      f.e(e);
    } finally {
      f.f();
    }
    e.code = c;
  })(r),
    ze(r.code, n);
}
function ze(e, t) {
  !(function (e) {
    var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
    if (!i.default.existsSync(e)) return !1;
    var r = i.default.statSync(e);
    if (r.isFile()) return i.default.unlinkSync(e), !0;
    if (!r.isDirectory()) return !0;
    try {
      // @ts-ignore
      return n.rmSync(e, { recursive: t }), !0;
    } catch (t) {
      throw new Error(
        'Failed to delete a directory. path: '
          .concat(e, '.  stack: ')
          .concat(ge())
      );
    }
  })(t);
  var r = t.split('/').pop();
  !(function (e, t, n) {
    i.default.existsSync(e) || i.default.mkdirSync(e, { recursive: !0 });
    var r = a.default.join(e, t);
    i.default.writeFileSync(r, n);
  })(t.split('/').slice(0, -1).join('/'), r, e);
}
function Ze(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r);
  }
  return n;
}
function Ve(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {};
    t % 2
      ? Ze(Object(n), !0).forEach(function (t) {
          f(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
      : Ze(Object(n)).forEach(function (t) {
          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
        });
  }
  return e;
}
var Ye = 0,
  Je = (function (e) {
    return (e.DEFAULT = 'default'), (e.BINDING = 'binding'), e;
  })({});
// 文件引入模块依赖
function et(e) {
  return !!e && !!be.has(e);
}
/**
 * @param modulePath 引入的模块路径
 * @param filePath 当前文件的路径
 * @returns 模块的绝对路径
 */ function tt(e, n) {
  if (t.isAbsolute(e)) return e;
  var r = a.default.dirname(n);
  return ve(a.default.resolve(r, e));
}
function nt(e, t, n, o) {
  var a = (function (e, t) {
    try {
      return r.parser.parse(e, {
        grammarSource: t,
        reservedWords: r.RESERVED_WORDS.slice()
      });
    } catch (e) {
      throw new Error(
        'parse file fail: path: '.concat(t, ', error:').concat(e)
      );
    }
  })(t, e);
  return (
    (function (e) {
      var t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Se,
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        o = r.compiler.visitor.build(t);
      o(e, me(me({}, n), {}, { visitor: o }));
    })(a, n, o),
    a
  );
}
function rt(e) {
  var t = new Map();
  if (!e) return t;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      o = r.binding,
      a = 'import_binding_default' === r.type ? Je.DEFAULT : Je.BINDING;
    if (t.has(o)) {
      var i = t.get(o);
      i.push(a), t.set(o, Array.from(new Set(i)));
    } else t.set(o, [a]);
  }
  return t;
}
function ot(t, r, o, a) {
  t || (t = process.cwd());
  var i = [],
    u = new Map(),
    s = new Map(),
    p = tt(r, t),
    l = new Map(),
    c = new Map(),
    f = n.readFileSync(p, { encoding: 'utf-8' }),
    h = {
      initializer: function (e) {
        return e;
      },
      grammar_import:
        // eslint-disable-next-line camelcase
        function (e) {
          var t,
            n = e.from,
            r = e.location,
            o = e.what,
            a = tt(n.module, p),
            s = o.map(function (e) {
              var t =
                'import_binding_default' === e.type ? Je.DEFAULT : Je.BINDING;
              // importFieldMap.set(meta.binding, { path: moduleAbsolutePath });
              return c.set(e.binding, !1), { binding: e.binding, type: t };
            });
          if ((t = u.get(a)) > -1 && void 0 !== t) {
            return (
              (function (e, t) {
                var n = e.what,
                  r = e.whatMap;
                if (!t.length) return !1;
                for (var o = 0; o < t.length; o++) {
                  var a = t[o],
                    i = a.binding,
                    u = a.type;
                  if (!r.has(i)) return r.set(i, [u]), void n.push(a);
                  s(a);
                }
                function s(e) {
                  var t = e.binding,
                    o = e.type,
                    a = r.get(t);
                  if (a.indexOf(o) > -1) return !1;
                  a.push(o), n.push(e);
                }
              })(i[t], s),
              e
            );
          }
          var l = {
            id: Ye++,
            modulePath: n.module,
            moduleAbsolutePath: a,
            // path: enterFile,
            path: p,
            location: { start: r.start, end: r.end },
            whatMap: rt(o),
            what: s
          };
          i.push(l), u.set(a, i.length - 1);
        },
      rule: function (t, n) {
        var r = n.content,
          o = n.visitor;
        l.set(t.name, {});
        var a = new Map();
        t.dependenceRule = a;
        var i = t.location,
          u = ('string' == typeof r ? r : '').slice(
            i.start.offset,
            i.end.offset
          );
        t.code = u;
        var p = e.get(t, 'expression.type', '');
        return (
          (t.isBaseType = et(p)),
          s.set(t.name, {
            code: u,
            isBaseType: t.isBaseType,
            ruleName: t.name,
            dependenceRule: a
          }),
          o(
            t.expression,
            Ve(
              Ve({}, n),
              {},
              { rootRuleName: t.name, rootRuleDependenceMap: a }
            )
          ),
          t
        );
      },
      rule_ref:
        // eslint-disable-next-line camelcase
        function (e, t) {
          var n = e.name,
            r = t.rootRuleName,
            o = t.rootRuleDependenceMap;
          r && o && o.set(n, n);
          if (!c.has(n)) return;
          c.set(n, !0);
        },
      action: function (e, t) {
        var n = t.visitor;
        return n(e.expression, t), e;
      }
    },
    d = Ve(Ve({}, a), {}, { content: f }),
    y = nt(p, f, h, d);
  var v = (function (e, t) {
    var n = [],
      r = new Map();
    if (!t.length) return { deps: n, depMap: r };
    for (var o = t.length - 1; o >= 0; o--) {
      var a = t[o],
        i = a.what,
        u = a.whatMap;
      i && i.length
        ? (p(i, u),
          i && i.length
            ? (r.set(a.moduleAbsolutePath, n.length), n.push(a))
            : s(o))
        : s(o);
    }
    function s(e) {
      t.splice(e, 1);
    }
    function p(t, n) {
      for (var r = t.length - 1; r >= 0; r--) {
        var o = t[r].binding;
        (e.has(o) && e.get(o)) || (t.splice(r, 1), n.delete(o));
      }
      return t;
    }
    return { deps: n, depMap: r };
  })(c, i);
  return {
    dependencies: v.deps,
    dependenciesMap: v.depMap,
    code: f,
    grammar: y,
    // grammar中的imports没有tree shake. 请使用dependencies
    parent: o ? [o] : null,
    filePath: p,
    path: r,
    ruleCode: s
  };
}
function at(t) {
  var n = ot(void 0, t, null),
    r = [n],
    o = new Map();
  function a(t, n, a) {
    var i,
      u = !0,
      s = tt(t.modulePath, t.path);
    if ((i = o.get(s))) {
      // 存在graph
      var p = r[i.index];
      p.parent || (p.parent = []),
        p.parent.push(
          f({ index: a, parentPath: n.filePath, import: t.what }, s, t.what)
        ),
        (u = !1);
    }
    if ((n.mapping || (n.mapping = new Map()), !n.mapping.has(s)))
      return (
        n.mapping.set(s, { modulePath: t.modulePath, what: t.what }),
        {
          assert: ot(
            n.filePath,
            t.modulePath,
            f(
              { index: a, import: t.what, parentPath: r[a].filePath },
              s,
              t.what
            )
          ),
          updateQueue: u
        }
      );
    var l = n.mapping.get(s);
    if (l) {
      var c = l.what;
      e.isArray(c) || (l.what = []),
        t.what &&
          t.what.length &&
          (l.what = (function (e, t) {
            var n = new Map();
            e.forEach(function (e) {
              n.set(e.binding, e.type);
            });
            for (var r = 0; r < t.length; r++) {
              var o = t[r];
              (n.has(o.binding) && n.get(o.binding) === o.type) || e.push(o);
            }
            return e;
          })(c, t.what));
    }
  }
  o.set(n.filePath, { index: 0 });
  for (
    var i = function (e) {
        var t = r[e],
          n = [];
        if (
          (t.dependencies.forEach(function (r) {
            var o = a(r, t, e);
            o && n.push(o);
          }),
          !n.length)
        )
          return 1; // continue
        for (var i = 0; i < n.length; i++) {
          var u = n[i],
            s = u.assert,
            p = u.updateQueue;
          it(s, r.length - 1, r),
            p && (r.push(s), o.set(s.filePath, { index: r.length - 1 }));
        }
      },
      u = 0;
    u < r.length;
    u++
  )
    i(u);
  return r;
}
function it(t, n, r) {
  if (!t.parent) return !1;
  var o = t.parent;
  if (e.isArray(o) && o.length)
    for (var a = 0; a < o.length; a++) {
      var i = r[o[a].index];
      if (i)
        for (var u = i.dependencies, s = 0; s < u.length; s++) {
          var p = u[s];
          p.moduleAbsolutePath === t.filePath && (p.moduleIndex = n);
        }
    }
}
// export default pffe;
(module.exports = function (e) {
  var t = Ae(e);
  qe(
    (function (e) {
      for (var t = !0, n = 0; t && n < e.length; ) {
        t = !1;
        for (var r = e.length - 1; r >= 0; r--) Ke(e[r], e) && (t = !0);
        n++;
      }
      return e;
    })(xe(at(t.inputFile))),
    t
  );
}),
  (exports.DependenceWhatType = Je),
  (exports.traverse = nt);

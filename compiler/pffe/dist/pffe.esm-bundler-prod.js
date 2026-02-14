import {
  isObject as e,
  isString as t,
  isArray as n,
  has as r,
  get as o
} from 'lodash';
import a, { win32 as i, posix as u, isAbsolute as s } from 'path';
import p, { rmSync as l, readFileSync as c } from 'fs';
import '@babel/parser';
import { compiler as f, parser as h, RESERVED_WORDS as d } from 'peggy';
function y(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, 'default')
    ? e.default
    : e;
}
var v = { exports: {} },
  g = { exports: {} },
  x = { exports: {} };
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
})(x),
  y(x.exports);
var A = { exports: {} };
!(function (e) {
  var t = x.exports.default;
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
})(A),
  y(A.exports),
  (function (e) {
    var t = x.exports.default,
      n = A.exports;
    (e.exports = function (e) {
      var r = n(e, 'string');
      return 'symbol' == t(r) ? r : r + '';
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(g),
  y(g.exports),
  (function (e) {
    var t = g.exports;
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
  })(v);
var b = y(v.exports),
  m = {
    inputFile: './index.pffe',
    outputFile: 'dist/pffe.peggy',
    extensions: ['.pffe'],
    cleans: !0,
    filter: [],
    treeshake: !0
  },
  _ = {};
const R = '\\\\/',
  E = `[^${R}]`,
  S = '\\.',
  C = '\\/',
  w = '[^/]',
  $ = `(?:${C}|$)`,
  O = `(?:^|${C})`,
  T = `${S}{1,2}${$}`,
  k = {
    DOT_LITERAL: S,
    PLUS_LITERAL: '\\+',
    QMARK_LITERAL: '\\?',
    SLASH_LITERAL: C,
    ONE_CHAR: '(?=.)',
    QMARK: w,
    END_ANCHOR: $,
    DOTS_SLASH: T,
    NO_DOT: `(?!${S})`,
    NO_DOTS: `(?!${O}${T})`,
    NO_DOT_SLASH: `(?!${S}{0,1}${$})`,
    NO_DOTS_SLASH: `(?!${T})`,
    QMARK_NO_DOT: `[^.${C}]`,
    STAR: `${w}*?`,
    START_ANCHOR: O,
    SEP: '/'
  },
  M = {
    ...k,
    SLASH_LITERAL: `[${R}]`,
    QMARK: E,
    STAR: `${E}*?`,
    DOTS_SLASH: `${S}{1,2}(?:[${R}]|$)`,
    NO_DOT: `(?!${S})`,
    NO_DOTS: `(?!(?:^|[${R}])${S}{1,2}(?:[${R}]|$))`,
    NO_DOT_SLASH: `(?!${S}{0,1}(?:[${R}]|$))`,
    NO_DOTS_SLASH: `(?!${S}{1,2}(?:[${R}]|$))`,
    QMARK_NO_DOT: `[^.${R}]`,
    START_ANCHOR: `(?:^|[${R}])`,
    END_ANCHOR: `(?:[${R}]|$)`,
    SEP: '\\'
  };
var H = {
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
  globChars: e => (!0 === e ? M : k)
};
!(function (e) {
  const {
    REGEX_BACKSLASH: t,
    REGEX_REMOVE_BACKSLASH: n,
    REGEX_SPECIAL_CHARS: r,
    REGEX_SPECIAL_CHARS_GLOBAL: o
  } = H;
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
})(_);
const L = _,
  {
    CHAR_ASTERISK: I,
    CHAR_AT: N,
    CHAR_BACKWARD_SLASH: P,
    CHAR_COMMA: D,
    CHAR_DOT: B,
    CHAR_EXCLAMATION_MARK: G,
    CHAR_FORWARD_SLASH: F,
    CHAR_LEFT_CURLY_BRACE: j,
    CHAR_LEFT_PARENTHESES: U,
    CHAR_LEFT_SQUARE_BRACKET: K,
    CHAR_PLUS: X,
    CHAR_QUESTION_MARK: Q,
    CHAR_RIGHT_CURLY_BRACE: W,
    CHAR_RIGHT_PARENTHESES: z,
    CHAR_RIGHT_SQUARE_BRACKET: q
  } = H,
  Z = e => e === F || e === P,
  V = e => {
    !0 !== e.isPrefix && (e.depth = e.isGlobstar ? 1 / 0 : 1);
  };
var Y = (e, t) => {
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
    m = !1,
    _ = !1,
    R = !1,
    E = 0,
    S = { value: '', depth: 0, isGlob: !1 };
  const C = () => c >= r,
    w = () => l.charCodeAt(c + 1),
    $ = () => ((s = p), l.charCodeAt(++c));
  for (; c < r; ) {
    let e;
    if (((p = $()), p !== P)) {
      if (!0 === A || p === j) {
        for (E++; !0 !== C() && (p = $()); )
          if (p !== P)
            if (p !== j) {
              if (!0 !== A && p === B && (p = $()) === B) {
                if (
                  ((d = S.isBrace = !0),
                  (v = S.isGlob = !0),
                  (R = !0),
                  !0 === o)
                )
                  continue;
                break;
              }
              if (!0 !== A && p === D) {
                if (
                  ((d = S.isBrace = !0),
                  (v = S.isGlob = !0),
                  (R = !0),
                  !0 === o)
                )
                  continue;
                break;
              }
              if (p === W && (E--, 0 === E)) {
                (A = !1), (d = S.isBrace = !0), (R = !0);
                break;
              }
            } else E++;
          else (b = S.backslashes = !0), $();
        if (!0 === o) continue;
        break;
      }
      if (p !== F) {
        if (!0 !== n.noext) {
          if (
            !0 === (p === X || p === N || p === I || p === Q || p === G) &&
            w() === U
          ) {
            if (
              ((v = S.isGlob = !0),
              (g = S.isExtglob = !0),
              (R = !0),
              p === G && c === f && (_ = !0),
              !0 === o)
            ) {
              for (; !0 !== C() && (p = $()); )
                if (p !== P) {
                  if (p === z) {
                    (v = S.isGlob = !0), (R = !0);
                    break;
                  }
                } else (b = S.backslashes = !0), (p = $());
              continue;
            }
            break;
          }
        }
        if (p === I) {
          if (
            (s === I && (x = S.isGlobstar = !0),
            (v = S.isGlob = !0),
            (R = !0),
            !0 === o)
          )
            continue;
          break;
        }
        if (p === Q) {
          if (((v = S.isGlob = !0), (R = !0), !0 === o)) continue;
          break;
        }
        if (p === K) {
          for (; !0 !== C() && (e = $()); )
            if (e !== P) {
              if (e === q) {
                (y = S.isBracket = !0), (v = S.isGlob = !0), (R = !0);
                break;
              }
            } else (b = S.backslashes = !0), $();
          if (!0 === o) continue;
          break;
        }
        if (!0 === n.nonegate || p !== G || c !== f) {
          if (!0 !== n.noparen && p === U) {
            if (((v = S.isGlob = !0), !0 === o)) {
              for (; !0 !== C() && (p = $()); )
                if (p !== U) {
                  if (p === z) {
                    R = !0;
                    break;
                  }
                } else (b = S.backslashes = !0), (p = $());
              continue;
            }
            break;
          }
          if (!0 === v) {
            if (((R = !0), !0 === o)) continue;
            break;
          }
        } else (m = S.negated = !0), f++;
      } else {
        if (
          (a.push(c),
          i.push(S),
          (S = { value: '', depth: 0, isGlob: !1 }),
          !0 === R)
        )
          continue;
        if (s === B && c === f + 1) {
          f += 2;
          continue;
        }
        h = c + 1;
      }
    } else (b = S.backslashes = !0), (p = $()), p === j && (A = !0);
  }
  !0 === n.noext && ((g = !1), (v = !1));
  let O = l,
    T = '',
    k = '';
  f > 0 && ((T = l.slice(0, f)), (l = l.slice(f)), (h -= f)),
    O && !0 === v && h > 0
      ? ((O = l.slice(0, h)), (k = l.slice(h)))
      : !0 === v
      ? ((O = ''), (k = l))
      : (O = l),
    O &&
      '' !== O &&
      '/' !== O &&
      O !== l &&
      Z(O.charCodeAt(O.length - 1)) &&
      (O = O.slice(0, -1)),
    !0 === n.unescape &&
      (k && (k = L.removeBackslashes(k)),
      O && !0 === b && (O = L.removeBackslashes(O)));
  const M = {
    prefix: T,
    input: e,
    start: f,
    base: O,
    glob: k,
    isBrace: d,
    isBracket: y,
    isGlob: v,
    isExtglob: g,
    isGlobstar: x,
    negated: m,
    negatedExtglob: _
  };
  if (
    (!0 === n.tokens && ((M.maxDepth = 0), Z(p) || i.push(S), (M.tokens = i)),
    !0 === n.parts || !0 === n.tokens)
  ) {
    let t;
    for (let r = 0; r < a.length; r++) {
      const o = t ? t + 1 : f,
        s = a[r],
        p = e.slice(o, s);
      n.tokens &&
        (0 === r && 0 !== f
          ? ((i[r].isPrefix = !0), (i[r].value = T))
          : (i[r].value = p),
        V(i[r]),
        (M.maxDepth += i[r].depth)),
        (0 === r && '' === p) || u.push(p),
        (t = s);
    }
    if (t && t + 1 < e.length) {
      const r = e.slice(t + 1);
      u.push(r),
        n.tokens &&
          ((i[i.length - 1].value = r),
          V(i[i.length - 1]),
          (M.maxDepth += i[i.length - 1].depth));
    }
    (M.slashes = a), (M.parts = u);
  }
  return M;
};
const J = H,
  ee = _,
  {
    MAX_LENGTH: te,
    POSIX_REGEX_SOURCE: ne,
    REGEX_NON_SPECIAL_CHARS: re,
    REGEX_SPECIAL_CHARS_BACKREF: oe,
    REPLACEMENTS: ae
  } = J,
  ie = (e, t) => {
    if ('function' == typeof t.expandRange) return t.expandRange(...e, t);
    e.sort();
    const n = `[${e.join('-')}]`;
    try {
      new RegExp(n);
    } catch (t) {
      return e.map(e => ee.escapeRegex(e)).join('..');
    }
    return n;
  },
  ue = (e, t) =>
    `Missing ${e}: "${t}" - use "\\\\${t}" to match literal characters`,
  se = e => {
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
  pe = e => {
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
  le = (e, t = !0) => {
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
  ce = e => {
    let t = 0;
    const n = [];
    for (; t < e.length; ) {
      const r = le(e.slice(t), !1);
      if (!r || '*' !== r.type) return;
      const o = se(r.body).map(e => e.trim());
      if (1 !== o.length) return;
      const a = pe(o[0]);
      if (!a || 1 !== a.length) return;
      n.push(a), (t += r.end + 1);
    }
    if (n.length < 1) return;
    return `${
      1 === n.length
        ? ee.escapeRegex(n[0])
        : `[${n.map(e => ee.escapeRegex(e)).join('')}]`
    }*`;
  },
  fe = e => {
    let t = 0,
      n = e.trim(),
      r = le(n);
    for (; r; ) t++, (n = r.body.trim()), (r = le(n));
    return t;
  },
  he = (e, t) => {
    if (!1 === t.maxExtglobRecursion) return { risky: !1 };
    const n =
        'number' == typeof t.maxExtglobRecursion
          ? t.maxExtglobRecursion
          : J.DEFAULT_MAX_EXTGLOB_RECURSION,
      r = se(e).map(e => e.trim());
    if (
      r.length > 1 &&
      (r.some(e => '' === e) ||
        r.some(e => /^[*?]+$/.test(e)) ||
        (e => {
          const t = e.map(pe).filter(Boolean);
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
      const t = ce(e);
      if (t) return { risky: !0, safeOutput: t };
      if (fe(e) > n) return { risky: !0 };
    }
    return { risky: !1 };
  },
  de = (e, t) => {
    if ('string' != typeof e) throw new TypeError('Expected a string');
    e = ae[e] || e;
    const n = { ...t },
      r = 'number' == typeof n.maxLength ? Math.min(te, n.maxLength) : te;
    let o = e.length;
    if (o > r)
      throw new SyntaxError(
        `Input length: ${o}, exceeds maximum allowed length: ${r}`
      );
    const a = { type: 'bos', value: '', output: n.prepend || '' },
      i = [a],
      u = n.capture ? '' : '?:',
      s = J.globChars(n.windows),
      p = J.extglobChars(s),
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
        START_ANCHOR: m
      } = s,
      _ = e => `(${u}(?:(?!${m}${e.dot ? d : l}).)*?)`,
      R = n.dot ? '' : y,
      E = n.dot ? x : A;
    let S = !0 === n.bash ? _(n) : b;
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
    (e = ee.removePrefix(e, C)), (o = e.length);
    const w = [],
      $ = [],
      O = [];
    let T,
      k = a;
    const M = () => C.index === o - 1,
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
      F = e => {
        if ('globstar' === k.type) {
          const t = C.braces > 0 && ('comma' === e.type || 'brace' === e.type),
            n =
              !0 === e.extglob ||
              (w.length && ('pipe' === e.type || 'paren' === e.type));
          'slash' === e.type ||
            'paren' === e.type ||
            t ||
            n ||
            ((C.output = C.output.slice(0, -k.output.length)),
            (k.type = 'star'),
            (k.value = '*'),
            (k.output = S),
            (C.output += k.output));
        }
        if (
          (w.length && 'paren' !== e.type && (w[w.length - 1].inner += e.value),
          (e.value || e.output) && P(e),
          k && 'text' === k.type && 'text' === e.type)
        )
          return (
            (k.output = (k.output || k.value) + e.value),
            void (k.value += e.value)
          );
        (e.prev = k), i.push(e), (k = e);
      },
      j = (e, t) => {
        const r = { ...p[t], conditions: 1, inner: '' };
        (r.prev = k),
          (r.parens = C.parens),
          (r.output = C.output),
          (r.startIndex = C.index),
          (r.tokensIndex = i.length);
        const o = (n.capture ? '(' : '') + r.open;
        B('parens'),
          F({ type: e, value: t, output: C.output ? '' : h }),
          F({ type: 'paren', extglob: !0, value: L(), output: o }),
          w.push(r);
      },
      U = r => {
        const o = e.slice(r.startIndex, C.index + 1),
          a = e.slice(r.startIndex + 2, C.index),
          u = he(a, n);
        if (('plus' === r.type || 'star' === r.type) && u.risky) {
          const e = u.safeOutput
              ? (r.output ? '' : h) +
                (n.capture ? `(${u.safeOutput})` : u.safeOutput)
              : void 0,
            t = i[r.tokensIndex];
          (t.type = 'text'), (t.value = o), (t.output = e || ee.escapeRegex(o));
          for (let e = r.tokensIndex + 1; e < i.length; e++)
            (i[e].value = ''), (i[e].output = ''), delete i[e].suffix;
          return (
            (C.output = r.output + t.output),
            (C.backtrack = !0),
            F({ type: 'paren', extglob: !0, value: T, output: '' }),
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
              (e = _(n)),
            (e !== S || M() || /^\)+$/.test(I())) && (p = r.close = `)$))${e}`),
            r.inner.includes('*') && (s = I()) && /^\.[^\\/.]+$/.test(s))
          ) {
            const n = de(s, { ...t, fastpaths: !1 }).output;
            p = r.close = `)${n})${e})`;
          }
          'bos' === r.prev.type && (C.negatedExtglob = !0);
        }
        F({ type: 'paren', extglob: !0, value: T, output: p }), G('parens');
      };
    if (!1 !== n.fastpaths && !/(^[*!]|[/()[\]{}"])/.test(e)) {
      let r = !1,
        o = e.replace(oe, (e, t, n, o, a, i) =>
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
          : ((C.output = ee.wrapOutput(o, C, t)), C)
      );
    }
    for (; !M(); ) {
      if (((T = L()), '\0' === T)) continue;
      if ('\\' === T) {
        const e = H();
        if ('/' === e && !0 !== n.bash) continue;
        if ('.' === e || ';' === e) continue;
        if (!e) {
          (T += '\\'), F({ type: 'text', value: T });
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
          F({ type: 'text', value: T });
          continue;
        }
      }
      if (
        C.brackets > 0 &&
        (']' !== T || '[' === k.value || '[^' === k.value)
      ) {
        if (!1 !== n.posix && ':' === T) {
          const e = k.value.slice(1);
          if (e.includes('[') && ((k.posix = !0), e.includes(':'))) {
            const e = k.value.lastIndexOf('['),
              t = k.value.slice(0, e),
              n = k.value.slice(e + 2),
              r = ne[n];
            if (r) {
              (k.value = t + r),
                (C.backtrack = !0),
                L(),
                a.output || 1 !== i.indexOf(k) || (a.output = h);
              continue;
            }
          }
        }
        (('[' === T && ':' !== H()) || ('-' === T && ']' === H())) &&
          (T = `\\${T}`),
          ']' !== T || ('[' !== k.value && '[^' !== k.value) || (T = `\\${T}`),
          !0 === n.posix && '!' === T && '[' === k.value && (T = '^'),
          (k.value += T),
          P({ value: T });
        continue;
      }
      if (1 === C.quotes && '"' !== T) {
        (T = ee.escapeRegex(T)), (k.value += T), P({ value: T });
        continue;
      }
      if ('"' === T) {
        (C.quotes = 1 === C.quotes ? 0 : 1),
          !0 === n.keepQuotes && F({ type: 'text', value: T });
        continue;
      }
      if ('(' === T) {
        B('parens'), F({ type: 'paren', value: T });
        continue;
      }
      if (')' === T) {
        if (0 === C.parens && !0 === n.strictBrackets)
          throw new SyntaxError(ue('opening', '('));
        const e = w[w.length - 1];
        if (e && C.parens === e.parens + 1) {
          U(w.pop());
          continue;
        }
        F({ type: 'paren', value: T, output: C.parens ? ')' : '\\)' }),
          G('parens');
        continue;
      }
      if ('[' === T) {
        if (!0 !== n.nobracket && I().includes(']')) B('brackets');
        else {
          if (!0 !== n.nobracket && !0 === n.strictBrackets)
            throw new SyntaxError(ue('closing', ']'));
          T = `\\${T}`;
        }
        F({ type: 'bracket', value: T });
        continue;
      }
      if (']' === T) {
        if (
          !0 === n.nobracket ||
          (k && 'bracket' === k.type && 1 === k.value.length)
        ) {
          F({ type: 'text', value: T, output: `\\${T}` });
          continue;
        }
        if (0 === C.brackets) {
          if (!0 === n.strictBrackets)
            throw new SyntaxError(ue('opening', '['));
          F({ type: 'text', value: T, output: `\\${T}` });
          continue;
        }
        G('brackets');
        const e = k.value.slice(1);
        if (
          (!0 === k.posix || '^' !== e[0] || e.includes('/') || (T = `/${T}`),
          (k.value += T),
          P({ value: T }),
          !1 === n.literalBrackets || ee.hasRegexChars(e))
        )
          continue;
        const t = ee.escapeRegex(k.value);
        if (
          ((C.output = C.output.slice(0, -k.value.length)),
          !0 === n.literalBrackets)
        ) {
          (C.output += t), (k.value = t);
          continue;
        }
        (k.value = `(${u}${t}|${k.value})`), (C.output += k.value);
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
        $.push(e), F(e);
        continue;
      }
      if ('}' === T) {
        const e = $[$.length - 1];
        if (!0 === n.nobrace || !e) {
          F({ type: 'text', value: T, output: T });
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
          (t = ie(r, n)), (C.backtrack = !0);
        }
        if (!0 !== e.comma && !0 !== e.dots) {
          const n = C.output.slice(0, e.outputIndex),
            r = C.tokens.slice(e.tokensIndex);
          (e.value = e.output = '\\{'), (T = t = '\\}'), (C.output = n);
          for (const e of r) C.output += e.output || e.value;
        }
        F({ type: 'brace', value: T, output: t }), G('braces'), $.pop();
        continue;
      }
      if ('|' === T) {
        w.length > 0 && w[w.length - 1].conditions++,
          F({ type: 'text', value: T });
        continue;
      }
      if (',' === T) {
        let e = T;
        const t = $[$.length - 1];
        t && 'braces' === O[O.length - 1] && ((t.comma = !0), (e = '|')),
          F({ type: 'comma', value: T, output: e });
        continue;
      }
      if ('/' === T) {
        if ('dot' === k.type && C.index === C.start + 1) {
          (C.start = C.index + 1),
            (C.consumed = ''),
            (C.output = ''),
            i.pop(),
            (k = a);
          continue;
        }
        F({ type: 'slash', value: T, output: f });
        continue;
      }
      if ('.' === T) {
        if (C.braces > 0 && 'dot' === k.type) {
          '.' === k.value && (k.output = l);
          const e = $[$.length - 1];
          (k.type = 'dots'), (k.output += T), (k.value += T), (e.dots = !0);
          continue;
        }
        if (
          C.braces + C.parens === 0 &&
          'bos' !== k.type &&
          'slash' !== k.type
        ) {
          F({ type: 'text', value: T, output: l });
          continue;
        }
        F({ type: 'dot', value: T, output: l });
        continue;
      }
      if ('?' === T) {
        if (
          !(k && '(' === k.value) &&
          !0 !== n.noextglob &&
          '(' === H() &&
          '?' !== H(2)
        ) {
          j('qmark', T);
          continue;
        }
        if (k && 'paren' === k.type) {
          const e = H();
          let t = T;
          (('(' === k.value && !/[!=<:]/.test(e)) ||
            ('<' === e && !/<([!=]|\w+>)/.test(I()))) &&
            (t = `\\${T}`),
            F({ type: 'text', value: T, output: t });
          continue;
        }
        if (!0 !== n.dot && ('slash' === k.type || 'bos' === k.type)) {
          F({ type: 'qmark', value: T, output: A });
          continue;
        }
        F({ type: 'qmark', value: T, output: x });
        continue;
      }
      if ('!' === T) {
        if (
          !0 !== n.noextglob &&
          '(' === H() &&
          ('?' !== H(2) || !/[!=<:]/.test(H(3)))
        ) {
          j('negate', T);
          continue;
        }
        if (!0 !== n.nonegate && 0 === C.index) {
          D();
          continue;
        }
      }
      if ('+' === T) {
        if (!0 !== n.noextglob && '(' === H() && '?' !== H(2)) {
          j('plus', T);
          continue;
        }
        if ((k && '(' === k.value) || !1 === n.regex) {
          F({ type: 'plus', value: T, output: c });
          continue;
        }
        if (
          (k &&
            ('bracket' === k.type ||
              'paren' === k.type ||
              'brace' === k.type)) ||
          C.parens > 0
        ) {
          F({ type: 'plus', value: T });
          continue;
        }
        F({ type: 'plus', value: c });
        continue;
      }
      if ('@' === T) {
        if (!0 !== n.noextglob && '(' === H() && '?' !== H(2)) {
          F({ type: 'at', extglob: !0, value: T, output: '' });
          continue;
        }
        F({ type: 'text', value: T });
        continue;
      }
      if ('*' !== T) {
        ('$' !== T && '^' !== T) || (T = `\\${T}`);
        const e = re.exec(I());
        e && ((T += e[0]), (C.index += e[0].length)),
          F({ type: 'text', value: T });
        continue;
      }
      if (k && ('globstar' === k.type || !0 === k.star)) {
        (k.type = 'star'),
          (k.star = !0),
          (k.value += T),
          (k.output = S),
          (C.backtrack = !0),
          (C.globstar = !0),
          N(T);
        continue;
      }
      let t = I();
      if (!0 !== n.noextglob && /^\([^?]/.test(t)) {
        j('star', T);
        continue;
      }
      if ('star' === k.type) {
        if (!0 === n.noglobstar) {
          N(T);
          continue;
        }
        const r = k.prev,
          o = r.prev,
          a = 'slash' === r.type || 'bos' === r.type,
          i = o && ('star' === o.type || 'globstar' === o.type);
        if (!0 === n.bash && (!a || (t[0] && '/' !== t[0]))) {
          F({ type: 'star', value: T, output: '' });
          continue;
        }
        const u = C.braces > 0 && ('comma' === r.type || 'brace' === r.type),
          s = w.length && ('pipe' === r.type || 'paren' === r.type);
        if (!a && 'paren' !== r.type && !u && !s) {
          F({ type: 'star', value: T, output: '' });
          continue;
        }
        for (; '/**' === t.slice(0, 3); ) {
          const n = e[C.index + 4];
          if (n && '/' !== n) break;
          (t = t.slice(3)), N('/**', 3);
        }
        if ('bos' === r.type && M()) {
          (k.type = 'globstar'),
            (k.value += T),
            (k.output = _(n)),
            (C.output = k.output),
            (C.globstar = !0),
            N(T);
          continue;
        }
        if ('slash' === r.type && 'bos' !== r.prev.type && !i && M()) {
          (C.output = C.output.slice(0, -(r.output + k.output).length)),
            (r.output = `(?:${r.output}`),
            (k.type = 'globstar'),
            (k.output = _(n) + (n.strictSlashes ? ')' : '|$)')),
            (k.value += T),
            (C.globstar = !0),
            (C.output += r.output + k.output),
            N(T);
          continue;
        }
        if ('slash' === r.type && 'bos' !== r.prev.type && '/' === t[0]) {
          const e = void 0 !== t[1] ? '|$' : '';
          (C.output = C.output.slice(0, -(r.output + k.output).length)),
            (r.output = `(?:${r.output}`),
            (k.type = 'globstar'),
            (k.output = `${_(n)}${f}|${f}${e})`),
            (k.value += T),
            (C.output += r.output + k.output),
            (C.globstar = !0),
            N(T + L()),
            F({ type: 'slash', value: '/', output: '' });
          continue;
        }
        if ('bos' === r.type && '/' === t[0]) {
          (k.type = 'globstar'),
            (k.value += T),
            (k.output = `(?:^|${f}|${_(n)}${f})`),
            (C.output = k.output),
            (C.globstar = !0),
            N(T + L()),
            F({ type: 'slash', value: '/', output: '' });
          continue;
        }
        (C.output = C.output.slice(0, -k.output.length)),
          (k.type = 'globstar'),
          (k.output = _(n)),
          (k.value += T),
          (C.output += k.output),
          (C.globstar = !0),
          N(T);
        continue;
      }
      const r = { type: 'star', value: T, output: S };
      !0 !== n.bash
        ? !k || ('bracket' !== k.type && 'paren' !== k.type) || !0 !== n.regex
          ? ((C.index !== C.start && 'slash' !== k.type && 'dot' !== k.type) ||
              ('dot' === k.type
                ? ((C.output += v), (k.output += v))
                : !0 === n.dot
                ? ((C.output += g), (k.output += g))
                : ((C.output += R), (k.output += R)),
              '*' !== H() && ((C.output += h), (k.output += h))),
            F(r))
          : ((r.output = T), F(r))
        : ((r.output = '.*?'),
          ('bos' !== k.type && 'slash' !== k.type) || (r.output = R + r.output),
          F(r));
    }
    for (; C.brackets > 0; ) {
      if (!0 === n.strictBrackets) throw new SyntaxError(ue('closing', ']'));
      (C.output = ee.escapeLast(C.output, '[')), G('brackets');
    }
    for (; C.parens > 0; ) {
      if (!0 === n.strictBrackets) throw new SyntaxError(ue('closing', ')'));
      (C.output = ee.escapeLast(C.output, '(')), G('parens');
    }
    for (; C.braces > 0; ) {
      if (!0 === n.strictBrackets) throw new SyntaxError(ue('closing', '}'));
      (C.output = ee.escapeLast(C.output, '{')), G('braces');
    }
    if (
      (!0 === n.strictSlashes ||
        ('star' !== k.type && 'bracket' !== k.type) ||
        F({ type: 'maybe_slash', value: '', output: `${f}?` }),
      !0 === C.backtrack)
    ) {
      C.output = '';
      for (const e of C.tokens)
        (C.output += null != e.output ? e.output : e.value),
          e.suffix && (C.output += e.suffix);
    }
    return C;
  };
de.fastpaths = (e, t) => {
  const n = { ...t },
    r = 'number' == typeof n.maxLength ? Math.min(te, n.maxLength) : te,
    o = e.length;
  if (o > r)
    throw new SyntaxError(
      `Input length: ${o}, exceeds maximum allowed length: ${r}`
    );
  e = ae[e] || e;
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
    } = J.globChars(n.windows),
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
    b = ee.removePrefix(e, { negated: !1, prefix: '' });
  let m = A(b);
  return m && !0 !== n.strictSlashes && (m += `${i}?`), m;
};
const ye = Y,
  ve = de,
  ge = _,
  xe = H,
  Ae = (e, t, n = !1) => {
    if (Array.isArray(e)) {
      const r = e.map(e => Ae(e, t, n)),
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
      u = r ? Ae.compileRe(e, t) : Ae.makeRe(e, t, !1, !0),
      s = u.state;
    delete u.state;
    let p = () => !1;
    if (a.ignore) {
      const e = { ...t, ignore: null, onMatch: null, onResult: null };
      p = Ae(a.ignore, e, n);
    }
    const l = (n, r = !1) => {
      const {
          isMatch: o,
          match: l,
          output: c
        } = Ae.test(n, u, t, { glob: e, posix: i }),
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
(Ae.test = (e, t, n, { glob: r, posix: o } = {}) => {
  if ('string' != typeof e)
    throw new TypeError('Expected input to be a string');
  if ('' === e) return { isMatch: !1, output: '' };
  const a = n || {},
    i = a.format || (o ? ge.toPosixSlashes : null);
  let u = e === r,
    s = u && i ? i(e) : e;
  return (
    !1 === u && ((s = i ? i(e) : e), (u = s === r)),
    (!1 !== u && !0 !== a.capture) ||
      (u =
        !0 === a.matchBase || !0 === a.basename
          ? Ae.matchBase(e, t, n, o)
          : t.exec(s)),
    { isMatch: Boolean(u), match: u, output: s }
  );
}),
  (Ae.matchBase = (e, t, n) =>
    (t instanceof RegExp ? t : Ae.makeRe(t, n)).test(ge.basename(e))),
  (Ae.isMatch = (e, t, n) => Ae(t, n)(e)),
  (Ae.parse = (e, t) =>
    Array.isArray(e)
      ? e.map(e => Ae.parse(e, t))
      : ve(e, { ...t, fastpaths: !1 })),
  (Ae.scan = (e, t) => ye(e, t)),
  (Ae.compileRe = (e, t, n = !1, r = !1) => {
    if (!0 === n) return e.output;
    const o = t || {},
      a = o.contains ? '' : '^',
      i = o.contains ? '' : '$';
    let u = `${a}(?:${e.output})${i}`;
    e && !0 === e.negated && (u = `^(?!${u}).*$`);
    const s = Ae.toRegex(u, t);
    return !0 === r && (s.state = e), s;
  }),
  (Ae.makeRe = (e, t = {}, n = !1, r = !1) => {
    if (!e || 'string' != typeof e)
      throw new TypeError('Expected a non-empty string');
    let o = { negated: !1, fastpaths: !0 };
    return (
      !1 === t.fastpaths ||
        ('.' !== e[0] && '*' !== e[0]) ||
        (o.output = ve.fastpaths(e, t)),
      o.output || (o = ve(e, t)),
      Ae.compileRe(o, t, n, r)
    );
  }),
  (Ae.toRegex = (e, t) => {
    try {
      const n = t || {};
      return new RegExp(e, n.flags || (n.nocase ? 'i' : ''));
    } catch (e) {
      if (t && !0 === t.debug) throw e;
      return /$^/;
    }
  }),
  (Ae.constants = xe);
const be = Ae,
  me = _;
Object.assign(function (e, t, n = !1) {
  return (
    !t ||
      (null !== t.windows && void 0 !== t.windows) ||
      (t = { ...t, windows: me.isWindows() }),
    be(e, t, n)
  );
}, be);
const _e = new RegExp(`\\${i.sep}`, 'g'),
  Re = function (e) {
    return e.replace(_e, u.sep);
  };
function Ee(e) {
  return s(e) ? Re(e) : Re(a.resolve(process.cwd(), e));
}
function Se() {
  try {
    throw new Error();
  } catch (e) {
    return (e instanceof Error && e.stack) || '';
  }
}
function Ce(e) {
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
                .concat(Se())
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
function we(r) {
  if (!r || !e(r)) return m;
  var o = r.inputFile,
    a = r.outputFile,
    i = r.extensions,
    u = r.filter,
    s = r.treeshake;
  return (
    t(o) ? (r.inputFile = Re(Ee(o))) : (r.inputFile = Re(Ee(m.inputFile))),
    t(a) ? (r.outputFile = Re(Ee(a))) : (r.outputFile = Re(Ee(m.outputFile))),
    i &&
      (r.extensions = (function (e) {
        return n(e) ? e.filter(Boolean) : t(e) ? [e] : [];
      })(i)),
    u &&
      (r.filter = (function (e) {
        return n(e) ? e.filter(Boolean) : t(e) ? [e] : [];
      })(u)),
    (r.treeshake = s ? !!s : m.treeshake),
    r
  );
}
new Set(
  'break case class catch const continue debugger default delete do else export extends finally for function if import in instanceof let new return super switch this throw try typeof var void while with yield enum await implements package protected static interface private public arguments Infinity NaN undefined null true false eval uneval isFinite isNaN parseFloat parseInt decodeURI decodeURIComponent encodeURI encodeURIComponent escape unescape Object Function Boolean Symbol Error EvalError InternalError RangeError ReferenceError SyntaxError TypeError URIError Number Math Date String RegExp Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array Map Set WeakMap WeakSet SIMD ArrayBuffer DataView JSON Promise Generator GeneratorFunction Reflect Proxy Intl'.split(
    ' '
  )
).add('');
var $e = new Map();
function Oe(e, t) {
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
function Te(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {};
    t % 2
      ? Oe(Object(n), !0).forEach(function (t) {
          b(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
      : Oe(Object(n)).forEach(function (t) {
          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
        });
  }
  return e;
}
function ke() {
  return !0;
}
function Me() {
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
  return $e.set(e, e);
});
var He = {
  simple_and: Me,
  simple_not: Me,
  optional: Me,
  zero_or_more: Me,
  semantic_and: Me,
  semantic_not: Me,
  library_ref: function () {
    return !1;
  },
  literal: function (e) {
    return '' !== e.value;
  },
  class: ke,
  any: ke
};
var Le = { exports: {} },
  Ie = { exports: {} };
!(function (e) {
  (e.exports = function (e) {
    if (Array.isArray(e)) return e;
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(Ie),
  y(Ie.exports);
var Ne = { exports: {} };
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
})(Ne),
  y(Ne.exports);
var Pe = { exports: {} },
  De = { exports: {} };
!(function (e) {
  (e.exports = function (e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
    return r;
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(De),
  y(De.exports),
  (function (e) {
    var t = De.exports;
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
  })(Pe),
  y(Pe.exports);
var Be = { exports: {} };
!(function (e) {
  (e.exports = function () {
    throw new TypeError(
      'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(Be),
  y(Be.exports),
  (function (e) {
    var t = Ie.exports,
      n = Ne.exports,
      r = Pe.exports,
      o = Be.exports;
    (e.exports = function (e, a) {
      return t(e) || n(e, a) || r(e, a) || o();
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(Le);
var Ge = y(Le.exports),
  Fe = { exports: {} };
!(function (e) {
  (e.exports = function (e, t) {
    if (!(e instanceof t))
      throw new TypeError('Cannot call a class as a function');
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(Fe);
var je = y(Fe.exports),
  Ue = { exports: {} };
!(function (e) {
  var t = g.exports;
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
})(Ue);
var Ke = y(Ue.exports);
function Xe(e, t) {
  var n =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!n) {
    if (
      Array.isArray(e) ||
      (n = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return Qe(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === n && e.constructor && (n = e.constructor.name),
            'Map' === n || 'Set' === n
              ? Array.from(e)
              : 'Arguments' === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? Qe(e, t)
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
function Qe(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
var We = new Map();
['expression', 'alternatives', 'elements'].forEach(function (e) {
  return We.set(e, e);
});
var ze = (function () {
  return Ke(
    function e(t, n) {
      je(this, e),
        b(this, 'dependenceMap', new Map()),
        b(this, 'rules', []),
        b(this, 'ruleDependences', new Map()),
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
            n && ($e.has(n.type) || this.parseRuleExpression(n));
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
        value: function (e) {
          return 'rule_ref' === e.type
            ? !this.dependenceMap.has(e.name) &&
                (this.dependenceMap.set(e.name, e.name),
                this.checkRuleType(e.name),
                !0)
            : r(e, 'expression')
            ? this.parseRuleExpression(e.expression)
            : // ast.Choice
            r(e, 'alternatives')
            ? this.parseRuleAlternatives(e.alternatives)
            : // ast.Sequence
            r(e, 'elements')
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
                n = Xe(e);
              try {
                for (n.s(); !(t = n.n()).done; ) {
                  var r = Ge(t.value, 2),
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
                n = Xe(e);
              try {
                for (n.s(); !(t = n.n()).done; ) {
                  var r = Ge(t.value, 2),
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
function qe(e, t) {
  var n =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!n) {
    if (
      Array.isArray(e) ||
      (n = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return Ze(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === n && e.constructor && (n = e.constructor.name),
            'Map' === n || 'Set' === n
              ? Array.from(e)
              : 'Arguments' === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? Ze(e, t)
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
function Ze(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Ve(e, t) {
  if (e === t) return !0;
  if (!e || !t) return !1;
  if (e.size !== t.size) return !1;
  var n,
    r = qe(t.keys());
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
function Ye(e, t) {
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
      throw new Error('In graph, the parent graph is not found '.concat(Se()));
    return (
      r.importDepNeedCodeMap || (r.importDepNeedCodeMap = new Map()),
      (function (e, t) {
        if (!t.size) return !1;
        var n,
          r = !1,
          o = qe(t);
        try {
          for (o.s(); !(n = o.n()).done; ) {
            var a = Ge(n.value, 2),
              i = a[0],
              u = a[1];
            Ve(e.get(i) || null, u || null) || (r = !0), e.set(i, u);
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
      if (i.type !== ut.DEFAULT && i.type === ut.BINDING) {
        if (!e.ruleCode) continue;
        var s = e.ruleCode.get(i.binding);
        // github.com/srTobi
        if (!s) continue;
        if (((n += s.code), u.set(s.ruleName, s), s.isBaseType)) {
          r.set(i.binding, u);
          continue;
        }
        Je(e, i.binding, u), r.set(i.binding, u);
      }
    }
    return { needCode: n, importDepNeedCodeMap: r };
  }
}
// 解析rule依赖的代码
function Je(e, t, n) {
  var r = e.grammar.rules;
  if (!r || !r.length) return '';
  var o = r
    .filter(function (e) {
      return e.name === t;
    })
    .pop();
  if (!o) return '';
  new ze(e, n).add(o).parse();
}
function et(e, t) {
  var n =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!n) {
    if (
      Array.isArray(e) ||
      (n = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return tt(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === n && e.constructor && (n = e.constructor.name),
            'Map' === n || 'Set' === n
              ? Array.from(e)
              : 'Arguments' === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? tt(e, t)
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
function tt(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function nt(e, t) {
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
    return rt(r.code, n), !0;
  !(function (e) {
    var t,
      n = e.importDepNeedCodeMap,
      r = e.ruleCode,
      o = new Map(),
      a = et(n);
    try {
      for (a.s(); !(t = a.n()).done; ) {
        var i = Ge(t.value, 2),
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
          n = et(e);
        try {
          for (n.s(); !(t = n.n()).done; ) {
            var a = Ge(t.value, 2),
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
      f = et(o);
    try {
      for (f.s(); !(l = f.n()).done; ) {
        var h = Ge(l.value, 2),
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
    rt(r.code, n);
}
function rt(e, t) {
  !(function (e) {
    var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
    if (!p.existsSync(e)) return !1;
    var n = p.statSync(e);
    if (n.isFile()) return p.unlinkSync(e), !0;
    if (!n.isDirectory()) return !0;
    try {
      // @ts-ignore
      return l(e, { recursive: t }), !0;
    } catch (t) {
      throw new Error(
        'Failed to delete a directory. path: '
          .concat(e, '.  stack: ')
          .concat(Se())
      );
    }
  })(t);
  var n = t.split('/').pop();
  !(function (e, t, n) {
    p.existsSync(e) || p.mkdirSync(e, { recursive: !0 });
    var r = a.join(e, t);
    p.writeFileSync(r, n);
  })(t.split('/').slice(0, -1).join('/'), n, e);
}
function ot(e, t) {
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
function at(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {};
    t % 2
      ? ot(Object(n), !0).forEach(function (t) {
          b(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
      : ot(Object(n)).forEach(function (t) {
          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
        });
  }
  return e;
}
var it = 0,
  ut = (function (e) {
    return (e.DEFAULT = 'default'), (e.BINDING = 'binding'), e;
  })({});
// 文件引入模块依赖
function st(e) {
  return !!e && !!$e.has(e);
}
/**
 * @param modulePath 引入的模块路径
 * @param filePath 当前文件的路径
 * @returns 模块的绝对路径
 */ function pt(e, t) {
  if (s(e)) return e;
  var n = a.dirname(t);
  return Ee(a.resolve(n, e));
}
function lt(e, t, n, r) {
  var o = (function (e, t) {
    try {
      return h.parse(e, { grammarSource: t, reservedWords: d.slice() });
    } catch (e) {
      throw new Error(
        'parse file fail: path: '.concat(t, ', error:').concat(e)
      );
    }
  })(t, e);
  return (
    (function (e) {
      var t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : He,
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        r = f.visitor.build(t);
      r(e, Te(Te({}, n), {}, { visitor: r }));
    })(o, n, r),
    o
  );
}
function ct(e) {
  var t = new Map();
  if (!e) return t;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      o = r.binding,
      a = 'import_binding_default' === r.type ? ut.DEFAULT : ut.BINDING;
    if (t.has(o)) {
      var i = t.get(o);
      i.push(a), t.set(o, Array.from(new Set(i)));
    } else t.set(o, [a]);
  }
  return t;
}
function ft(e, t, n, r) {
  e || (e = process.cwd());
  var a = [],
    i = new Map(),
    u = new Map(),
    s = pt(t, e),
    p = new Map(),
    l = new Map(),
    f = c(s, { encoding: 'utf-8' }),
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
            u = pt(n.module, s),
            p = o.map(function (e) {
              var t =
                'import_binding_default' === e.type ? ut.DEFAULT : ut.BINDING;
              // importFieldMap.set(meta.binding, { path: moduleAbsolutePath });
              return l.set(e.binding, !1), { binding: e.binding, type: t };
            });
          if ((t = i.get(u)) > -1 && void 0 !== t) {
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
              })(a[t], p),
              e
            );
          }
          var c = {
            id: it++,
            modulePath: n.module,
            moduleAbsolutePath: u,
            // path: enterFile,
            path: s,
            location: { start: r.start, end: r.end },
            whatMap: ct(o),
            what: p
          };
          a.push(c), i.set(u, a.length - 1);
        },
      rule: function (e, t) {
        var n = t.content,
          r = t.visitor;
        p.set(e.name, {});
        var a = new Map();
        e.dependenceRule = a;
        var i = e.location,
          s = ('string' == typeof n ? n : '').slice(
            i.start.offset,
            i.end.offset
          );
        e.code = s;
        var l = o(e, 'expression.type', '');
        return (
          (e.isBaseType = st(l)),
          u.set(e.name, {
            code: s,
            isBaseType: e.isBaseType,
            ruleName: e.name,
            dependenceRule: a
          }),
          r(
            e.expression,
            at(
              at({}, t),
              {},
              { rootRuleName: e.name, rootRuleDependenceMap: a }
            )
          ),
          e
        );
      },
      rule_ref:
        // eslint-disable-next-line camelcase
        function (e, t) {
          var n = e.name,
            r = t.rootRuleName,
            o = t.rootRuleDependenceMap;
          r && o && o.set(n, n);
          if (!l.has(n)) return;
          l.set(n, !0);
        },
      action: function (e, t) {
        var n = t.visitor;
        return n(e.expression, t), e;
      }
    },
    d = at(at({}, r), {}, { content: f }),
    y = lt(s, f, h, d);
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
  })(l, a);
  return {
    dependencies: v.deps,
    dependenciesMap: v.depMap,
    code: f,
    grammar: y,
    // grammar中的imports没有tree shake. 请使用dependencies
    parent: n ? [n] : null,
    filePath: s,
    path: t,
    ruleCode: u
  };
}
function ht(e) {
  var t = ft(void 0, e, null),
    r = [t],
    o = new Map();
  function a(e, t, a) {
    var i,
      u = !0,
      s = pt(e.modulePath, e.path);
    if ((i = o.get(s))) {
      // 存在graph
      var p = r[i.index];
      p.parent || (p.parent = []),
        p.parent.push(
          b({ index: a, parentPath: t.filePath, import: e.what }, s, e.what)
        ),
        (u = !1);
    }
    if ((t.mapping || (t.mapping = new Map()), !t.mapping.has(s)))
      return (
        t.mapping.set(s, { modulePath: e.modulePath, what: e.what }),
        {
          assert: ft(
            t.filePath,
            e.modulePath,
            b(
              { index: a, import: e.what, parentPath: r[a].filePath },
              s,
              e.what
            )
          ),
          updateQueue: u
        }
      );
    var l = t.mapping.get(s);
    if (l) {
      var c = l.what;
      n(c) || (l.what = []),
        e.what &&
          e.what.length &&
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
          })(c, e.what));
    }
  }
  o.set(t.filePath, { index: 0 });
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
          dt(s, r.length - 1, r),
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
function dt(e, t, r) {
  if (!e.parent) return !1;
  var o = e.parent;
  if (n(o) && o.length)
    for (var a = 0; a < o.length; a++) {
      var i = r[o[a].index];
      if (i)
        for (var u = i.dependencies, s = 0; s < u.length; s++) {
          var p = u[s];
          p.moduleAbsolutePath === e.filePath && (p.moduleIndex = t);
        }
    }
}
// export default pffe;
module.exports = function (e) {
  var t = we(e);
  nt(
    (function (e) {
      for (var t = !0, n = 0; t && n < e.length; ) {
        t = !1;
        for (var r = e.length - 1; r >= 0; r--) Ye(e[r], e) && (t = !0);
        n++;
      }
      return e;
    })(Ce(ht(t.inputFile))),
    t
  );
};
export { ut as DependenceWhatType, lt as traverse };

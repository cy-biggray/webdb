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
function v(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, 'default')
    ? e.default
    : e;
}
var y = { exports: {} },
  g = { exports: {} },
  A = { exports: {} };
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
})(A),
  v(A.exports);
var b = { exports: {} };
!(function (e) {
  var t = A.exports.default;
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
})(b),
  v(b.exports),
  (function (e) {
    var t = A.exports.default,
      n = b.exports;
    (e.exports = function (e) {
      var r = n(e, 'string');
      return 'symbol' == t(r) ? r : r + '';
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(g),
  v(g.exports),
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
  })(y);
var x = v(y.exports),
  m = {
    inputFile: './index.pffe',
    outputFile: 'dist/pffe.peggy',
    extensions: ['.pffe'],
    cleans: !0,
    filter: [],
    treeshake: !0
  },
  _ = { exports: {} },
  R = {};
const E = a,
  S = '\\\\/',
  C = `[^${S}]`,
  w = '\\.',
  $ = '\\/',
  O = '[^/]',
  T = `(?:${$}|$)`,
  M = `(?:^|${$})`,
  H = `${w}{1,2}${T}`,
  k = {
    DOT_LITERAL: w,
    PLUS_LITERAL: '\\+',
    QMARK_LITERAL: '\\?',
    SLASH_LITERAL: $,
    ONE_CHAR: '(?=.)',
    QMARK: O,
    END_ANCHOR: T,
    DOTS_SLASH: H,
    NO_DOT: `(?!${w})`,
    NO_DOTS: `(?!${M}${H})`,
    NO_DOT_SLASH: `(?!${w}{0,1}${T})`,
    NO_DOTS_SLASH: `(?!${H})`,
    QMARK_NO_DOT: `[^.${$}]`,
    STAR: `${O}*?`,
    START_ANCHOR: M
  },
  L = {
    ...k,
    SLASH_LITERAL: `[${S}]`,
    QMARK: C,
    STAR: `${C}*?`,
    DOTS_SLASH: `${w}{1,2}(?:[${S}]|$)`,
    NO_DOT: `(?!${w})`,
    NO_DOTS: `(?!(?:^|[${S}])${w}{1,2}(?:[${S}]|$))`,
    NO_DOT_SLASH: `(?!${w}{0,1}(?:[${S}]|$))`,
    NO_DOTS_SLASH: `(?!${w}{1,2}(?:[${S}]|$))`,
    QMARK_NO_DOT: `[^.${S}]`,
    START_ANCHOR: `(?:^|[${S}])`,
    END_ANCHOR: `(?:[${S}]|$)`
  };
var N = {
  MAX_LENGTH: 65536,
  POSIX_REGEX_SOURCE: {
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
  SEP: E.sep,
  extglobChars: e => ({
    '!': { type: 'negate', open: '(?:(?!(?:', close: `))${e.STAR})` },
    '?': { type: 'qmark', open: '(?:', close: ')?' },
    '+': { type: 'plus', open: '(?:', close: ')+' },
    '*': { type: 'star', open: '(?:', close: ')*' },
    '@': { type: 'at', open: '(?:', close: ')' }
  }),
  globChars: e => (!0 === e ? L : k)
};
!(function (e) {
  const t = a,
    n = 'win32' === process.platform,
    {
      REGEX_BACKSLASH: r,
      REGEX_REMOVE_BACKSLASH: o,
      REGEX_SPECIAL_CHARS: i,
      REGEX_SPECIAL_CHARS_GLOBAL: u
    } = N;
  (e.isObject = e => null !== e && 'object' == typeof e && !Array.isArray(e)),
    (e.hasRegexChars = e => i.test(e)),
    (e.isRegexChar = t => 1 === t.length && e.hasRegexChars(t)),
    (e.escapeRegex = e => e.replace(u, '\\$1')),
    (e.toPosixSlashes = e => e.replace(r, '/')),
    (e.removeBackslashes = e => e.replace(o, e => ('\\' === e ? '' : e))),
    (e.supportsLookbehinds = () => {
      const e = process.version.slice(1).split('.').map(Number);
      return (3 === e.length && e[0] >= 9) || (8 === e[0] && e[1] >= 10);
    }),
    (e.isWindows = e =>
      e && 'boolean' == typeof e.windows
        ? e.windows
        : !0 === n || '\\' === t.sep),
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
    });
})(R);
const P = R,
  {
    CHAR_ASTERISK: I,
    CHAR_AT: D,
    CHAR_BACKWARD_SLASH: B,
    CHAR_COMMA: G,
    CHAR_DOT: j,
    CHAR_EXCLAMATION_MARK: F,
    CHAR_FORWARD_SLASH: U,
    CHAR_LEFT_CURLY_BRACE: K,
    CHAR_LEFT_PARENTHESES: X,
    CHAR_LEFT_SQUARE_BRACKET: Q,
    CHAR_PLUS: W,
    CHAR_QUESTION_MARK: z,
    CHAR_RIGHT_CURLY_BRACE: q,
    CHAR_RIGHT_PARENTHESES: Z,
    CHAR_RIGHT_SQUARE_BRACKET: V
  } = N,
  Y = e => e === U || e === B,
  J = e => {
    !0 !== e.isPrefix && (e.depth = e.isGlobstar ? 1 / 0 : 1);
  };
var ee = (e, t) => {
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
    v = !1,
    y = !1,
    g = !1,
    A = !1,
    b = !1,
    x = !1,
    m = !1,
    _ = !1,
    R = !1,
    E = 0,
    S = { value: '', depth: 0, isGlob: !1 };
  const C = () => c >= r,
    w = () => ((s = p), l.charCodeAt(++c));
  for (; c < r; ) {
    let e;
    if (((p = w()), p !== B)) {
      if (!0 === b || p === K) {
        for (E++; !0 !== C() && (p = w()); )
          if (p !== B)
            if (p !== K) {
              if (!0 !== b && p === j && (p = w()) === j) {
                if (
                  ((d = S.isBrace = !0),
                  (y = S.isGlob = !0),
                  (R = !0),
                  !0 === o)
                )
                  continue;
                break;
              }
              if (!0 !== b && p === G) {
                if (
                  ((d = S.isBrace = !0),
                  (y = S.isGlob = !0),
                  (R = !0),
                  !0 === o)
                )
                  continue;
                break;
              }
              if (p === q && (E--, 0 === E)) {
                (b = !1), (d = S.isBrace = !0), (R = !0);
                break;
              }
            } else E++;
          else (x = S.backslashes = !0), w();
        if (!0 === o) continue;
        break;
      }
      if (p !== U) {
        if (!0 !== n.noext) {
          if (
            !0 === (p === W || p === D || p === I || p === z || p === F) &&
            l.charCodeAt(c + 1) === X
          ) {
            if (
              ((y = S.isGlob = !0),
              (g = S.isExtglob = !0),
              (R = !0),
              p === F && c === f && (_ = !0),
              !0 === o)
            ) {
              for (; !0 !== C() && (p = w()); )
                if (p !== B) {
                  if (p === Z) {
                    (y = S.isGlob = !0), (R = !0);
                    break;
                  }
                } else (x = S.backslashes = !0), (p = w());
              continue;
            }
            break;
          }
        }
        if (p === I) {
          if (
            (s === I && (A = S.isGlobstar = !0),
            (y = S.isGlob = !0),
            (R = !0),
            !0 === o)
          )
            continue;
          break;
        }
        if (p === z) {
          if (((y = S.isGlob = !0), (R = !0), !0 === o)) continue;
          break;
        }
        if (p === Q) {
          for (; !0 !== C() && (e = w()); )
            if (e !== B) {
              if (e === V) {
                (v = S.isBracket = !0), (y = S.isGlob = !0), (R = !0);
                break;
              }
            } else (x = S.backslashes = !0), w();
          if (!0 === o) continue;
          break;
        }
        if (!0 === n.nonegate || p !== F || c !== f) {
          if (!0 !== n.noparen && p === X) {
            if (((y = S.isGlob = !0), !0 === o)) {
              for (; !0 !== C() && (p = w()); )
                if (p !== X) {
                  if (p === Z) {
                    R = !0;
                    break;
                  }
                } else (x = S.backslashes = !0), (p = w());
              continue;
            }
            break;
          }
          if (!0 === y) {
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
        if (s === j && c === f + 1) {
          f += 2;
          continue;
        }
        h = c + 1;
      }
    } else (x = S.backslashes = !0), (p = w()), p === K && (b = !0);
  }
  !0 === n.noext && ((g = !1), (y = !1));
  let $ = l,
    O = '',
    T = '';
  f > 0 && ((O = l.slice(0, f)), (l = l.slice(f)), (h -= f)),
    $ && !0 === y && h > 0
      ? (($ = l.slice(0, h)), (T = l.slice(h)))
      : !0 === y
      ? (($ = ''), (T = l))
      : ($ = l),
    $ &&
      '' !== $ &&
      '/' !== $ &&
      $ !== l &&
      Y($.charCodeAt($.length - 1)) &&
      ($ = $.slice(0, -1)),
    !0 === n.unescape &&
      (T && (T = P.removeBackslashes(T)),
      $ && !0 === x && ($ = P.removeBackslashes($)));
  const M = {
    prefix: O,
    input: e,
    start: f,
    base: $,
    glob: T,
    isBrace: d,
    isBracket: v,
    isGlob: y,
    isExtglob: g,
    isGlobstar: A,
    negated: m,
    negatedExtglob: _
  };
  if (
    (!0 === n.tokens && ((M.maxDepth = 0), Y(p) || i.push(S), (M.tokens = i)),
    !0 === n.parts || !0 === n.tokens)
  ) {
    let t;
    for (let r = 0; r < a.length; r++) {
      const o = t ? t + 1 : f,
        s = a[r],
        p = e.slice(o, s);
      n.tokens &&
        (0 === r && 0 !== f
          ? ((i[r].isPrefix = !0), (i[r].value = O))
          : (i[r].value = p),
        J(i[r]),
        (M.maxDepth += i[r].depth)),
        (0 === r && '' === p) || u.push(p),
        (t = s);
    }
    if (t && t + 1 < e.length) {
      const r = e.slice(t + 1);
      u.push(r),
        n.tokens &&
          ((i[i.length - 1].value = r),
          J(i[i.length - 1]),
          (M.maxDepth += i[i.length - 1].depth));
    }
    (M.slashes = a), (M.parts = u);
  }
  return M;
};
const te = N,
  ne = R,
  {
    MAX_LENGTH: re,
    POSIX_REGEX_SOURCE: oe,
    REGEX_NON_SPECIAL_CHARS: ae,
    REGEX_SPECIAL_CHARS_BACKREF: ie,
    REPLACEMENTS: ue
  } = te,
  se = (e, t) => {
    if ('function' == typeof t.expandRange) return t.expandRange(...e, t);
    e.sort();
    const n = `[${e.join('-')}]`;
    try {
      new RegExp(n);
    } catch (t) {
      return e.map(e => ne.escapeRegex(e)).join('..');
    }
    return n;
  },
  pe = (e, t) =>
    `Missing ${e}: "${t}" - use "\\\\${t}" to match literal characters`,
  le = (e, t) => {
    if ('string' != typeof e) throw new TypeError('Expected a string');
    e = ue[e] || e;
    const n = { ...t },
      r = 'number' == typeof n.maxLength ? Math.min(re, n.maxLength) : re;
    let o = e.length;
    if (o > r)
      throw new SyntaxError(
        `Input length: ${o}, exceeds maximum allowed length: ${r}`
      );
    const a = { type: 'bos', value: '', output: n.prepend || '' },
      i = [a],
      u = n.capture ? '' : '?:',
      s = ne.isWindows(t),
      p = te.globChars(s),
      l = te.extglobChars(p),
      {
        DOT_LITERAL: c,
        PLUS_LITERAL: f,
        SLASH_LITERAL: h,
        ONE_CHAR: d,
        DOTS_SLASH: v,
        NO_DOT: y,
        NO_DOT_SLASH: g,
        NO_DOTS_SLASH: A,
        QMARK: b,
        QMARK_NO_DOT: x,
        STAR: m,
        START_ANCHOR: _
      } = p,
      R = e => `(${u}(?:(?!${_}${e.dot ? v : c}).)*?)`,
      E = n.dot ? '' : y,
      S = n.dot ? b : x;
    let C = !0 === n.bash ? R(n) : m;
    n.capture && (C = `(${C})`),
      'boolean' == typeof n.noext && (n.noextglob = n.noext);
    const w = {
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
    (e = ne.removePrefix(e, w)), (o = e.length);
    const $ = [],
      O = [],
      T = [];
    let M,
      H = a;
    const k = () => w.index === o - 1,
      L = (w.peek = (t = 1) => e[w.index + t]),
      N = (w.advance = () => e[++w.index] || ''),
      P = () => e.slice(w.index + 1),
      I = (e = '', t = 0) => {
        (w.consumed += e), (w.index += t);
      },
      D = e => {
        (w.output += null != e.output ? e.output : e.value), I(e.value);
      },
      B = () => {
        let e = 1;
        for (; '!' === L() && ('(' !== L(2) || '?' === L(3)); )
          N(), w.start++, e++;
        return e % 2 != 0 && ((w.negated = !0), w.start++, !0);
      },
      G = e => {
        w[e]++, T.push(e);
      },
      j = e => {
        w[e]--, T.pop();
      },
      F = e => {
        if ('globstar' === H.type) {
          const t = w.braces > 0 && ('comma' === e.type || 'brace' === e.type),
            n =
              !0 === e.extglob ||
              ($.length && ('pipe' === e.type || 'paren' === e.type));
          'slash' === e.type ||
            'paren' === e.type ||
            t ||
            n ||
            ((w.output = w.output.slice(0, -H.output.length)),
            (H.type = 'star'),
            (H.value = '*'),
            (H.output = C),
            (w.output += H.output));
        }
        if (
          ($.length && 'paren' !== e.type && ($[$.length - 1].inner += e.value),
          (e.value || e.output) && D(e),
          H && 'text' === H.type && 'text' === e.type)
        )
          return (
            (H.value += e.value), void (H.output = (H.output || '') + e.value)
          );
        (e.prev = H), i.push(e), (H = e);
      },
      U = (e, t) => {
        const r = { ...l[t], conditions: 1, inner: '' };
        (r.prev = H), (r.parens = w.parens), (r.output = w.output);
        const o = (n.capture ? '(' : '') + r.open;
        G('parens'),
          F({ type: e, value: t, output: w.output ? '' : d }),
          F({ type: 'paren', extglob: !0, value: N(), output: o }),
          $.push(r);
      },
      K = e => {
        let r,
          o = e.close + (n.capture ? ')' : '');
        if ('negate' === e.type) {
          let a = C;
          if (
            (e.inner &&
              e.inner.length > 1 &&
              e.inner.includes('/') &&
              (a = R(n)),
            (a !== C || k() || /^\)+$/.test(P())) && (o = e.close = `)$))${a}`),
            e.inner.includes('*') && (r = P()) && /^\.[^\\/.]+$/.test(r))
          ) {
            const n = le(r, { ...t, fastpaths: !1 }).output;
            o = e.close = `)${n})${a})`;
          }
          'bos' === e.prev.type && (w.negatedExtglob = !0);
        }
        F({ type: 'paren', extglob: !0, value: M, output: o }), j('parens');
      };
    if (!1 !== n.fastpaths && !/(^[*!]|[/()[\]{}"])/.test(e)) {
      let r = !1,
        o = e.replace(ie, (e, t, n, o, a, i) =>
          '\\' === o
            ? ((r = !0), e)
            : '?' === o
            ? t
              ? t + o + (a ? b.repeat(a.length) : '')
              : 0 === i
              ? S + (a ? b.repeat(a.length) : '')
              : b.repeat(n.length)
            : '.' === o
            ? c.repeat(n.length)
            : '*' === o
            ? t
              ? t + o + (a ? C : '')
              : C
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
          ? ((w.output = e), w)
          : ((w.output = ne.wrapOutput(o, w, t)), w)
      );
    }
    for (; !k(); ) {
      if (((M = N()), '\0' === M)) continue;
      if ('\\' === M) {
        const e = L();
        if ('/' === e && !0 !== n.bash) continue;
        if ('.' === e || ';' === e) continue;
        if (!e) {
          (M += '\\'), F({ type: 'text', value: M });
          continue;
        }
        const t = /^\\+/.exec(P());
        let r = 0;
        if (
          (t &&
            t[0].length > 2 &&
            ((r = t[0].length), (w.index += r), r % 2 != 0 && (M += '\\')),
          !0 === n.unescape ? (M = N()) : (M += N()),
          0 === w.brackets)
        ) {
          F({ type: 'text', value: M });
          continue;
        }
      }
      if (
        w.brackets > 0 &&
        (']' !== M || '[' === H.value || '[^' === H.value)
      ) {
        if (!1 !== n.posix && ':' === M) {
          const e = H.value.slice(1);
          if (e.includes('[') && ((H.posix = !0), e.includes(':'))) {
            const e = H.value.lastIndexOf('['),
              t = H.value.slice(0, e),
              n = H.value.slice(e + 2),
              r = oe[n];
            if (r) {
              (H.value = t + r),
                (w.backtrack = !0),
                N(),
                a.output || 1 !== i.indexOf(H) || (a.output = d);
              continue;
            }
          }
        }
        (('[' === M && ':' !== L()) || ('-' === M && ']' === L())) &&
          (M = `\\${M}`),
          ']' !== M || ('[' !== H.value && '[^' !== H.value) || (M = `\\${M}`),
          !0 === n.posix && '!' === M && '[' === H.value && (M = '^'),
          (H.value += M),
          D({ value: M });
        continue;
      }
      if (1 === w.quotes && '"' !== M) {
        (M = ne.escapeRegex(M)), (H.value += M), D({ value: M });
        continue;
      }
      if ('"' === M) {
        (w.quotes = 1 === w.quotes ? 0 : 1),
          !0 === n.keepQuotes && F({ type: 'text', value: M });
        continue;
      }
      if ('(' === M) {
        G('parens'), F({ type: 'paren', value: M });
        continue;
      }
      if (')' === M) {
        if (0 === w.parens && !0 === n.strictBrackets)
          throw new SyntaxError(pe('opening', '('));
        const e = $[$.length - 1];
        if (e && w.parens === e.parens + 1) {
          K($.pop());
          continue;
        }
        F({ type: 'paren', value: M, output: w.parens ? ')' : '\\)' }),
          j('parens');
        continue;
      }
      if ('[' === M) {
        if (!0 !== n.nobracket && P().includes(']')) G('brackets');
        else {
          if (!0 !== n.nobracket && !0 === n.strictBrackets)
            throw new SyntaxError(pe('closing', ']'));
          M = `\\${M}`;
        }
        F({ type: 'bracket', value: M });
        continue;
      }
      if (']' === M) {
        if (
          !0 === n.nobracket ||
          (H && 'bracket' === H.type && 1 === H.value.length)
        ) {
          F({ type: 'text', value: M, output: `\\${M}` });
          continue;
        }
        if (0 === w.brackets) {
          if (!0 === n.strictBrackets)
            throw new SyntaxError(pe('opening', '['));
          F({ type: 'text', value: M, output: `\\${M}` });
          continue;
        }
        j('brackets');
        const e = H.value.slice(1);
        if (
          (!0 === H.posix || '^' !== e[0] || e.includes('/') || (M = `/${M}`),
          (H.value += M),
          D({ value: M }),
          !1 === n.literalBrackets || ne.hasRegexChars(e))
        )
          continue;
        const t = ne.escapeRegex(H.value);
        if (
          ((w.output = w.output.slice(0, -H.value.length)),
          !0 === n.literalBrackets)
        ) {
          (w.output += t), (H.value = t);
          continue;
        }
        (H.value = `(${u}${t}|${H.value})`), (w.output += H.value);
        continue;
      }
      if ('{' === M && !0 !== n.nobrace) {
        G('braces');
        const e = {
          type: 'brace',
          value: M,
          output: '(',
          outputIndex: w.output.length,
          tokensIndex: w.tokens.length
        };
        O.push(e), F(e);
        continue;
      }
      if ('}' === M) {
        const e = O[O.length - 1];
        if (!0 === n.nobrace || !e) {
          F({ type: 'text', value: M, output: M });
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
          (t = se(r, n)), (w.backtrack = !0);
        }
        if (!0 !== e.comma && !0 !== e.dots) {
          const n = w.output.slice(0, e.outputIndex),
            r = w.tokens.slice(e.tokensIndex);
          (e.value = e.output = '\\{'), (M = t = '\\}'), (w.output = n);
          for (const e of r) w.output += e.output || e.value;
        }
        F({ type: 'brace', value: M, output: t }), j('braces'), O.pop();
        continue;
      }
      if ('|' === M) {
        $.length > 0 && $[$.length - 1].conditions++,
          F({ type: 'text', value: M });
        continue;
      }
      if (',' === M) {
        let e = M;
        const t = O[O.length - 1];
        t && 'braces' === T[T.length - 1] && ((t.comma = !0), (e = '|')),
          F({ type: 'comma', value: M, output: e });
        continue;
      }
      if ('/' === M) {
        if ('dot' === H.type && w.index === w.start + 1) {
          (w.start = w.index + 1),
            (w.consumed = ''),
            (w.output = ''),
            i.pop(),
            (H = a);
          continue;
        }
        F({ type: 'slash', value: M, output: h });
        continue;
      }
      if ('.' === M) {
        if (w.braces > 0 && 'dot' === H.type) {
          '.' === H.value && (H.output = c);
          const e = O[O.length - 1];
          (H.type = 'dots'), (H.output += M), (H.value += M), (e.dots = !0);
          continue;
        }
        if (
          w.braces + w.parens === 0 &&
          'bos' !== H.type &&
          'slash' !== H.type
        ) {
          F({ type: 'text', value: M, output: c });
          continue;
        }
        F({ type: 'dot', value: M, output: c });
        continue;
      }
      if ('?' === M) {
        if (
          !(H && '(' === H.value) &&
          !0 !== n.noextglob &&
          '(' === L() &&
          '?' !== L(2)
        ) {
          U('qmark', M);
          continue;
        }
        if (H && 'paren' === H.type) {
          const e = L();
          let t = M;
          if ('<' === e && !ne.supportsLookbehinds())
            throw new Error(
              'Node.js v10 or higher is required for regex lookbehinds'
            );
          (('(' === H.value && !/[!=<:]/.test(e)) ||
            ('<' === e && !/<([!=]|\w+>)/.test(P()))) &&
            (t = `\\${M}`),
            F({ type: 'text', value: M, output: t });
          continue;
        }
        if (!0 !== n.dot && ('slash' === H.type || 'bos' === H.type)) {
          F({ type: 'qmark', value: M, output: x });
          continue;
        }
        F({ type: 'qmark', value: M, output: b });
        continue;
      }
      if ('!' === M) {
        if (
          !0 !== n.noextglob &&
          '(' === L() &&
          ('?' !== L(2) || !/[!=<:]/.test(L(3)))
        ) {
          U('negate', M);
          continue;
        }
        if (!0 !== n.nonegate && 0 === w.index) {
          B();
          continue;
        }
      }
      if ('+' === M) {
        if (!0 !== n.noextglob && '(' === L() && '?' !== L(2)) {
          U('plus', M);
          continue;
        }
        if ((H && '(' === H.value) || !1 === n.regex) {
          F({ type: 'plus', value: M, output: f });
          continue;
        }
        if (
          (H &&
            ('bracket' === H.type ||
              'paren' === H.type ||
              'brace' === H.type)) ||
          w.parens > 0
        ) {
          F({ type: 'plus', value: M });
          continue;
        }
        F({ type: 'plus', value: f });
        continue;
      }
      if ('@' === M) {
        if (!0 !== n.noextglob && '(' === L() && '?' !== L(2)) {
          F({ type: 'at', extglob: !0, value: M, output: '' });
          continue;
        }
        F({ type: 'text', value: M });
        continue;
      }
      if ('*' !== M) {
        ('$' !== M && '^' !== M) || (M = `\\${M}`);
        const e = ae.exec(P());
        e && ((M += e[0]), (w.index += e[0].length)),
          F({ type: 'text', value: M });
        continue;
      }
      if (H && ('globstar' === H.type || !0 === H.star)) {
        (H.type = 'star'),
          (H.star = !0),
          (H.value += M),
          (H.output = C),
          (w.backtrack = !0),
          (w.globstar = !0),
          I(M);
        continue;
      }
      let t = P();
      if (!0 !== n.noextglob && /^\([^?]/.test(t)) {
        U('star', M);
        continue;
      }
      if ('star' === H.type) {
        if (!0 === n.noglobstar) {
          I(M);
          continue;
        }
        const r = H.prev,
          o = r.prev,
          a = 'slash' === r.type || 'bos' === r.type,
          i = o && ('star' === o.type || 'globstar' === o.type);
        if (!0 === n.bash && (!a || (t[0] && '/' !== t[0]))) {
          F({ type: 'star', value: M, output: '' });
          continue;
        }
        const u = w.braces > 0 && ('comma' === r.type || 'brace' === r.type),
          s = $.length && ('pipe' === r.type || 'paren' === r.type);
        if (!a && 'paren' !== r.type && !u && !s) {
          F({ type: 'star', value: M, output: '' });
          continue;
        }
        for (; '/**' === t.slice(0, 3); ) {
          const n = e[w.index + 4];
          if (n && '/' !== n) break;
          (t = t.slice(3)), I('/**', 3);
        }
        if ('bos' === r.type && k()) {
          (H.type = 'globstar'),
            (H.value += M),
            (H.output = R(n)),
            (w.output = H.output),
            (w.globstar = !0),
            I(M);
          continue;
        }
        if ('slash' === r.type && 'bos' !== r.prev.type && !i && k()) {
          (w.output = w.output.slice(0, -(r.output + H.output).length)),
            (r.output = `(?:${r.output}`),
            (H.type = 'globstar'),
            (H.output = R(n) + (n.strictSlashes ? ')' : '|$)')),
            (H.value += M),
            (w.globstar = !0),
            (w.output += r.output + H.output),
            I(M);
          continue;
        }
        if ('slash' === r.type && 'bos' !== r.prev.type && '/' === t[0]) {
          const e = void 0 !== t[1] ? '|$' : '';
          (w.output = w.output.slice(0, -(r.output + H.output).length)),
            (r.output = `(?:${r.output}`),
            (H.type = 'globstar'),
            (H.output = `${R(n)}${h}|${h}${e})`),
            (H.value += M),
            (w.output += r.output + H.output),
            (w.globstar = !0),
            I(M + N()),
            F({ type: 'slash', value: '/', output: '' });
          continue;
        }
        if ('bos' === r.type && '/' === t[0]) {
          (H.type = 'globstar'),
            (H.value += M),
            (H.output = `(?:^|${h}|${R(n)}${h})`),
            (w.output = H.output),
            (w.globstar = !0),
            I(M + N()),
            F({ type: 'slash', value: '/', output: '' });
          continue;
        }
        (w.output = w.output.slice(0, -H.output.length)),
          (H.type = 'globstar'),
          (H.output = R(n)),
          (H.value += M),
          (w.output += H.output),
          (w.globstar = !0),
          I(M);
        continue;
      }
      const r = { type: 'star', value: M, output: C };
      !0 !== n.bash
        ? !H || ('bracket' !== H.type && 'paren' !== H.type) || !0 !== n.regex
          ? ((w.index !== w.start && 'slash' !== H.type && 'dot' !== H.type) ||
              ('dot' === H.type
                ? ((w.output += g), (H.output += g))
                : !0 === n.dot
                ? ((w.output += A), (H.output += A))
                : ((w.output += E), (H.output += E)),
              '*' !== L() && ((w.output += d), (H.output += d))),
            F(r))
          : ((r.output = M), F(r))
        : ((r.output = '.*?'),
          ('bos' !== H.type && 'slash' !== H.type) || (r.output = E + r.output),
          F(r));
    }
    for (; w.brackets > 0; ) {
      if (!0 === n.strictBrackets) throw new SyntaxError(pe('closing', ']'));
      (w.output = ne.escapeLast(w.output, '[')), j('brackets');
    }
    for (; w.parens > 0; ) {
      if (!0 === n.strictBrackets) throw new SyntaxError(pe('closing', ')'));
      (w.output = ne.escapeLast(w.output, '(')), j('parens');
    }
    for (; w.braces > 0; ) {
      if (!0 === n.strictBrackets) throw new SyntaxError(pe('closing', '}'));
      (w.output = ne.escapeLast(w.output, '{')), j('braces');
    }
    if (
      (!0 === n.strictSlashes ||
        ('star' !== H.type && 'bracket' !== H.type) ||
        F({ type: 'maybe_slash', value: '', output: `${h}?` }),
      !0 === w.backtrack)
    ) {
      w.output = '';
      for (const e of w.tokens)
        (w.output += null != e.output ? e.output : e.value),
          e.suffix && (w.output += e.suffix);
    }
    return w;
  };
le.fastpaths = (e, t) => {
  const n = { ...t },
    r = 'number' == typeof n.maxLength ? Math.min(re, n.maxLength) : re,
    o = e.length;
  if (o > r)
    throw new SyntaxError(
      `Input length: ${o}, exceeds maximum allowed length: ${r}`
    );
  e = ue[e] || e;
  const a = ne.isWindows(t),
    {
      DOT_LITERAL: i,
      SLASH_LITERAL: u,
      ONE_CHAR: s,
      DOTS_SLASH: p,
      NO_DOT: l,
      NO_DOTS: c,
      NO_DOTS_SLASH: f,
      STAR: h,
      START_ANCHOR: d
    } = te.globChars(a),
    v = n.dot ? c : l,
    y = n.dot ? f : l,
    g = n.capture ? '' : '?:';
  let A = !0 === n.bash ? '.*?' : h;
  n.capture && (A = `(${A})`);
  const b = e =>
      !0 === e.noglobstar ? A : `(${g}(?:(?!${d}${e.dot ? p : i}).)*?)`,
    x = e => {
      switch (e) {
        case '*':
          return `${v}${s}${A}`;
        case '.*':
          return `${i}${s}${A}`;
        case '*.*':
          return `${v}${A}${i}${s}${A}`;
        case '*/*':
          return `${v}${A}${u}${s}${y}${A}`;
        case '**':
          return v + b(n);
        case '**/*':
          return `(?:${v}${b(n)}${u})?${y}${s}${A}`;
        case '**/*.*':
          return `(?:${v}${b(n)}${u})?${y}${A}${i}${s}${A}`;
        case '**/.*':
          return `(?:${v}${b(n)}${u})?${i}${s}${A}`;
        default: {
          const t = /^(.*?)\.(\w+)$/.exec(e);
          if (!t) return;
          const n = x(t[1]);
          if (!n) return;
          return n + i + t[2];
        }
      }
    },
    m = ne.removePrefix(e, { negated: !1, prefix: '' });
  let _ = x(m);
  return _ && !0 !== n.strictSlashes && (_ += `${u}?`), _;
};
const ce = a,
  fe = ee,
  he = le,
  de = R,
  ve = N,
  ye = (e, t, n = !1) => {
    if (Array.isArray(e)) {
      const r = e.map(e => ye(e, t, n)),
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
      i = de.isWindows(t),
      u = r ? ye.compileRe(e, t) : ye.makeRe(e, t, !1, !0),
      s = u.state;
    delete u.state;
    let p = () => !1;
    if (a.ignore) {
      const e = { ...t, ignore: null, onMatch: null, onResult: null };
      p = ye(a.ignore, e, n);
    }
    const l = (n, r = !1) => {
      const {
          isMatch: o,
          match: l,
          output: c
        } = ye.test(n, u, t, { glob: e, posix: i }),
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
(ye.test = (e, t, n, { glob: r, posix: o } = {}) => {
  if ('string' != typeof e)
    throw new TypeError('Expected input to be a string');
  if ('' === e) return { isMatch: !1, output: '' };
  const a = n || {},
    i = a.format || (o ? de.toPosixSlashes : null);
  let u = e === r,
    s = u && i ? i(e) : e;
  return (
    !1 === u && ((s = i ? i(e) : e), (u = s === r)),
    (!1 !== u && !0 !== a.capture) ||
      (u =
        !0 === a.matchBase || !0 === a.basename
          ? ye.matchBase(e, t, n, o)
          : t.exec(s)),
    { isMatch: Boolean(u), match: u, output: s }
  );
}),
  (ye.matchBase = (e, t, n, r = de.isWindows(n)) =>
    (t instanceof RegExp ? t : ye.makeRe(t, n)).test(ce.basename(e))),
  (ye.isMatch = (e, t, n) => ye(t, n)(e)),
  (ye.parse = (e, t) =>
    Array.isArray(e)
      ? e.map(e => ye.parse(e, t))
      : he(e, { ...t, fastpaths: !1 })),
  (ye.scan = (e, t) => fe(e, t)),
  (ye.compileRe = (e, t, n = !1, r = !1) => {
    if (!0 === n) return e.output;
    const o = t || {},
      a = o.contains ? '' : '^',
      i = o.contains ? '' : '$';
    let u = `${a}(?:${e.output})${i}`;
    e && !0 === e.negated && (u = `^(?!${u}).*$`);
    const s = ye.toRegex(u, t);
    return !0 === r && (s.state = e), s;
  }),
  (ye.makeRe = (e, t = {}, n = !1, r = !1) => {
    if (!e || 'string' != typeof e)
      throw new TypeError('Expected a non-empty string');
    let o = { negated: !1, fastpaths: !0 };
    return (
      !1 === t.fastpaths ||
        ('.' !== e[0] && '*' !== e[0]) ||
        (o.output = he.fastpaths(e, t)),
      o.output || (o = he(e, t)),
      ye.compileRe(o, t, n, r)
    );
  }),
  (ye.toRegex = (e, t) => {
    try {
      const n = t || {};
      return new RegExp(e, n.flags || (n.nocase ? 'i' : ''));
    } catch (e) {
      if (t && !0 === t.debug) throw e;
      return /$^/;
    }
  }),
  (ye.constants = ve),
  v((_.exports = ye));
const ge = function (e) {
  return e.split(i.sep).join(u.sep);
};
// export type NormalizePath = (filename: string) => string;
// const normalizePath: NormalizePath = function normalizePath(filename: string) {
//   return filename.split(win32.sep).join(posix.sep);
// };
function Ae(e) {
  return s(e) ? ge(e) : ge(a.resolve(process.cwd(), e));
}
function be() {
  try {
    throw new Error();
  } catch (e) {
    console.log(e.stack());
  }
}
function xe(e) {
  // 提取所有动作部分
  for (
    var t, n = /\{([\s\S]*?)\}/g, r = '', o = 1;
    null !== (t = n.exec(e));

  ) {
    var a = t[1];
    (r += '// Action '.concat(o, '\n')),
      (r += ''.concat(a.trim(), '\n\n')),
      o++;
  }
  return r;
}
function me(e) {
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
                .concat(be())
            );
          (u.index = s), i(e[s], r.filePath, o);
        }
      }
      function i(e, t, n) {
        var r = e.dependencies,
          o = e.dependenciesMap;
        r.length;
        var a = o.get(t);
        if (void 0 !== a) {
          var i = r[a];
          i && (i.moduleIndex = n);
        }
      }
    })(t),
    t
  );
}
function _e(r) {
  if (!r || !e(r)) return m;
  var o = r.inputFile,
    a = r.outputFile,
    i = r.extensions,
    u = r.filter,
    s = r.treeshake;
  return (
    t(o) ? (r.inputFile = ge(Ae(o))) : (r.inputFile = ge(Ae(m.inputFile))),
    t(a) ? (r.outputFile = ge(Ae(a))) : (r.outputFile = ge(Ae(m.outputFile))),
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
var Re = new Map();
function Ee(e, t) {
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
function Se(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {};
    t % 2
      ? Ee(Object(n), !0).forEach(function (t) {
          x(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
      : Ee(Object(n)).forEach(function (t) {
          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
        });
  }
  return e;
}
function Ce() {
  return !0;
}
function we() {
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
  return Re.set(e, e);
});
var $e = {
  simple_and: we,
  simple_not: we,
  optional: we,
  zero_or_more: we,
  semantic_and: we,
  semantic_not: we,
  library_ref: function () {
    return !1;
  },
  literal: function (e) {
    return '' !== e.value;
  },
  class: Ce,
  any: Ce
};
var Oe = { exports: {} },
  Te = { exports: {} };
!(function (e) {
  (e.exports = function (e) {
    if (Array.isArray(e)) return e;
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(Te),
  v(Te.exports);
var Me = { exports: {} };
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
})(Me),
  v(Me.exports);
var He = { exports: {} },
  ke = { exports: {} };
!(function (e) {
  (e.exports = function (e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
    return r;
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(ke),
  v(ke.exports),
  (function (e) {
    var t = ke.exports;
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
  })(He),
  v(He.exports);
var Le = { exports: {} };
!(function (e) {
  (e.exports = function () {
    throw new TypeError(
      'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(Le),
  v(Le.exports),
  (function (e) {
    var t = Te.exports,
      n = Me.exports,
      r = He.exports,
      o = Le.exports;
    (e.exports = function (e, a) {
      return t(e) || n(e, a) || r(e, a) || o();
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(Oe);
var Ne = v(Oe.exports),
  Pe = { exports: {} };
!(function (e) {
  (e.exports = function (e, t) {
    if (!(e instanceof t))
      throw new TypeError('Cannot call a class as a function');
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(Pe);
var Ie = v(Pe.exports),
  De = { exports: {} };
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
})(De);
var Be = v(De.exports);
function Ge(e, t) {
  var n =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!n) {
    if (
      Array.isArray(e) ||
      (n = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return je(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === n && e.constructor && (n = e.constructor.name),
            'Map' === n || 'Set' === n
              ? Array.from(e)
              : 'Arguments' === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? je(e, t)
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
function je(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
var Fe = new Map();
['expression', 'alternatives', 'elements'].forEach(function (e) {
  return Fe.set(e, e);
});
var Ue = (function () {
  return Be(
    function e(t, n) {
      Ie(this, e),
        (this.dependenceMap = new Map()),
        (this.rules = []),
        (this.ruleDependences = new Map()),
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
            n && (Re.has(n.type) || this.parseRuleExpression(n));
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
                n = Ge(e);
              try {
                for (n.s(); !(t = n.n()).done; ) {
                  var r = Ne(t.value, 2),
                    o = r[0],
                    a = r[1];
                  this.needCodeMap.has(o)
                    ? // import的文件的方法和当前文件的方法冲突 ｜ dependence下引入重复的rule
                      // todo... 后期加上路径提示
                      console.warn(
                        'The method of the imported file conflicts with the current file,rule name:'.concat(
                          o
                        )
                      )
                    : this.needCodeMap.set(o, a);
                }
              } catch (e) {
                n.e(e);
              } finally {
                n.f();
              }
            },
            function (e) {
              if (e.isBaseType) return this.needCodeMap.set(e.ruleName, e), !1;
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
                n = Ge(e);
              try {
                for (n.s(); !(t = n.n()).done; ) {
                  var r = Ne(t.value, 2),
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
function Ke(e, t) {
  var n =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!n) {
    if (
      Array.isArray(e) ||
      (n = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return Xe(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === n && e.constructor && (n = e.constructor.name),
            'Map' === n || 'Set' === n
              ? Array.from(e)
              : 'Arguments' === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? Xe(e, t)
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
function Xe(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Qe(e, t) {
  if (!e.parent) return '';
  var n = e.parent;
  if (n && n.length)
    // for (let index = 0; index < parents.length; index++) {
    for (var r = n.length - 1; r >= 0; r--) {
      var o = n[r],
        a = u(o);
      // parseParent(parentInfo);
      a.needCode, i(a.importDepNeedCodeMap, o);
    }
  function i(e, n) {
    var r = t[n.index];
    if (!r)
      throw new Error('In graph, the parent graph is not found '.concat(be()));
    r.importDepNeedCodeMap || (r.importDepNeedCodeMap = new Map()),
      (function (e, t) {
        if (!t.size) return !1;
        var n,
          r = Ke(t);
        try {
          for (r.s(); !(n = r.n()).done; ) {
            var o = Ne(n.value, 2),
              a = o[0],
              i = o[1];
            e.set(a, i);
          }
        } catch (e) {
          r.e(e);
        } finally {
          r.f();
        }
      })(r.importDepNeedCodeMap, e);
  }
  function u(t) {
    for (var n = '', r = new Map(), o = t.import, a = 0; a < o.length; a++) {
      var i = o[a],
        u = new Map();
      if (i.type !== et.DEFAULT && i.type === et.BINDING) {
        if (!e.ruleCode) continue;
        var s = e.ruleCode.get(i.binding);
        // github.com/srTobi
        if (!s) continue;
        if (((n += s.code), u.set(s.ruleName, s), s.isBaseType)) {
          r.set(i.binding, u);
          continue;
        }
        We(e, i.binding, u), r.set(i.binding, u);
      }
    }
    // if (assert.dependencies) {
    //   // todo...
    // }
    return { needCode: n, importDepNeedCodeMap: r };
  }
}
// 解析rule依赖的代码
function We(e, t, n) {
  var r = e.grammer.rules;
  if (!r || !r.length) return '';
  var o = r
    .filter(function (e) {
      return e.name === t;
    })
    .pop();
  if (!o) return '';
  new Ue(e, n).add(o).parse();
}
function ze(e, t) {
  var n =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!n) {
    if (
      Array.isArray(e) ||
      (n = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return qe(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === n && e.constructor && (n = e.constructor.name),
            'Map' === n || 'Set' === n
              ? Array.from(e)
              : 'Arguments' === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? qe(e, t)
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
function qe(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Ze(e, t) {
  // debugger;
  var n = t.outputFile,
    r = e[0],
    o = r.importDepNeedCodeMap;
  if (
    ((function (e) {
      // const dependence = assert.dependencies;
      // tip: 使用原始的grammer.imports. 因为dependencies可能被tree shake.
      var t = e.grammer.imports,
        n = e.code;
      if (!t || !t.length) return !0;
      // tip: 理论上，所有的import都在最顶层
      var r = t.slice(-1).pop().location.end.offset;
      e.code = n.slice(r);
    })(r),
    !o || !o.size)
  )
    return Ve(r.code, n), !0;
  !(function (e) {
    var t,
      n = e.importDepNeedCodeMap,
      r = e.ruleCode,
      o = new Map(),
      a = ze(n);
    try {
      for (a.s(); !(t = a.n()).done; ) {
        var i = Ne(t.value, 2),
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
          n = ze(e);
        try {
          for (n.s(); !(t = n.n()).done; ) {
            var a = Ne(t.value, 2),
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
      f = ze(o);
    try {
      for (f.s(); !(l = f.n()).done; ) {
        var h = Ne(l.value, 2),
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
    Ve(r.code, n);
}
function Ve(e, t) {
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
          .concat(be())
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
function Ye(e, t) {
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
function Je(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {};
    t % 2
      ? Ye(Object(n), !0).forEach(function (t) {
          x(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
      : Ye(Object(n)).forEach(function (t) {
          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
        });
  }
  return e;
}
var et,
  tt = 0;
function nt(e) {
  return !!e && !!Re.has(e);
}
/**
 * @param modulePath 引入的模块路径
 * @param filePath 当前文件的路径
 * @returns 模块的绝对路径
 */ function rt(e, t) {
  if (s(e)) return e;
  var n = a.dirname(t);
  return Ae(a.resolve(n, e));
}
function ot(e, t, n, r) {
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
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : $e,
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        r = f.visitor.build(t);
      r(e, Se(Se({}, n), {}, { visitor: r }));
    })(o, n, r),
    o
  );
}
function at(e) {
  var t = new Map();
  if (!e) return t;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      o = r.binding,
      a = 'import_binding_default' === r.type ? et.DEFAULT : et.BINDING;
    if (t.has(o)) {
      var i = t.get(o);
      i.push(a), t.set(o, Array.from(new Set(i)));
    } else t.set(o, [a]);
  }
  return t;
}
function it(e, t, n, r) {
  e || (e = process.cwd());
  var a = [],
    i = new Map(),
    u = new Map(),
    s = rt(t, e),
    p = new Map(),
    l = new Map(),
    f = c(s, { encoding: 'utf-8' }),
    h = {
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
            n = e.from,
            r = e.location,
            o = e.what,
            u = rt(n.module, s),
            p = o.map(function (e) {
              var t =
                'import_binding_default' === e.type ? et.DEFAULT : et.BINDING;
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
            id: tt++,
            modulePath: n.module,
            moduleAbsolutePath: u,
            // path: enterFile,
            path: s,
            location: { start: r.start, end: r.end },
            whatMap: at(o),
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
          s = n.slice(i.start.offset, i.end.offset);
        e.code = s;
        var l = o(e, 'expression.type', '');
        return (
          (e.isBaseType = nt(l)),
          u.set(e.name, {
            code: s,
            isBaseType: e.isBaseType,
            ruleName: e.name,
            dependenceRule: a
          }),
          r(
            e.expression,
            Je(
              Je({}, t),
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
          r && o.set(n, n);
          if (!l.has(n)) return;
          l.set(n, !0);
        },
      action: function (e, t) {
        var n = t.visitor,
          r = e.code;
        return (
          xe(r),
          // parserJsCode(extraCode);
          // todo... 解析root rule的js代码。找到依赖的js方法
          n(e.expression, t),
          e
        );
      }
    },
    d = Je(Je({}, r), {}, { content: f }),
    v = ot(s, f, h, d);
  var y = (function (e, t) {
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
    dependencies: y.deps,
    dependenciesMap: y.depMap,
    code: f,
    grammer: v,
    parent: n ? [n] : null,
    filePath: s,
    path: t,
    ruleCode: u
  };
}
function ut(e) {
  var t = it(void 0, e, null),
    r = [t],
    o = new Map();
  function a(e, t, a) {
    var i,
      u = !0,
      s = rt(e.modulePath, e.path);
    if ((i = o.get(s))) {
      // 存在graph
      var p = r[i.index];
      p.parent || (p.parent = []),
        p.parent.push(
          x({ index: a, parentPath: t.filePath, import: e.what }, s, e.what)
        ),
        (u = !1);
    }
    if ((t.mapping || (t.mapping = new Map()), !t.mapping.has(s)))
      return (
        t.mapping.set(s, { modulePath: e.modulePath, what: e.what }),
        {
          assert: it(
            t.filePath,
            e.modulePath,
            x(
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
          st(s, r.length - 1, r),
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
function st(e, t, r) {
  if (!e.parent) return !1;
  var o = e.parent;
  if (n(o) && o.length)
    for (var a = 0; a < o.length; a++) {
      var i = r[o[a].index];
      i ||
        console.warn(
          'The parent node was not found,curPath:'.concat(e.filePath)
        );
      for (var u = i.dependencies, s = 0; s < u.length; s++) {
        var p = u[s];
        p.moduleAbsolutePath === e.filePath && (p.moduleIndex = t);
      }
    }
}
!(function (e) {
  (e.DEFAULT = 'default'), (e.BINDING = 'binding');
})(et || (et = {})),
  // export default pffe;
  (module.exports = function (e) {
    var t = _e(e);
    Ze(
      (function (e) {
        // debugger;
        for (var t = e.length - 1; t >= 0; t--) Qe(e[t], e);
        return e;
      })(me(ut(t.inputFile))),
      t
    ),
      console.log('executed successfully!!');
  });
export { et as DependenceWhatType, ot as traverse };

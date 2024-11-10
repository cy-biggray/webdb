'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var lodash = require('lodash');
var path$2 = require('path');
var fs = require('fs');
require('@babel/parser');
var peggy = require('peggy');

function _interopDefaultLegacy(e) {
  return e && typeof e === 'object' && 'default' in e ? e : { default: e };
}

var path__default = /*#__PURE__*/ _interopDefaultLegacy(path$2);
var fs__default = /*#__PURE__*/ _interopDefaultLegacy(fs);

function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default')
    ? x['default']
    : x;
}

var defineProperty = { exports: {} };

var toPropertyKey = { exports: {} };

var _typeof = { exports: {} };

(function (module) {
  function _typeof(o) {
    '@babel/helpers - typeof';
    return (
      (module.exports = _typeof =
        'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
          ? function (o) {
              return typeof o;
            }
          : function (o) {
              return o &&
                'function' == typeof Symbol &&
                o.constructor === Symbol &&
                o !== Symbol.prototype
                ? 'symbol'
                : typeof o;
            }),
      (module.exports.__esModule = true),
      (module.exports['default'] = module.exports),
      _typeof(o)
    );
  }
  (module.exports = _typeof),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(_typeof);
getDefaultExportFromCjs(_typeof.exports);

var toPrimitive = { exports: {} };

(function (module) {
  var _typeof$1 = _typeof.exports['default'];
  function toPrimitive(t, r) {
    if ('object' != _typeof$1(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || 'default');
      if ('object' != _typeof$1(i)) return i;
      throw new TypeError('@@toPrimitive must return a primitive value.');
    }
    return ('string' === r ? String : Number)(t);
  }
  (module.exports = toPrimitive),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(toPrimitive);
getDefaultExportFromCjs(toPrimitive.exports);

(function (module) {
  var _typeof$1 = _typeof.exports['default'];
  var toPrimitive$1 = toPrimitive.exports;
  function toPropertyKey(t) {
    var i = toPrimitive$1(t, 'string');
    return 'symbol' == _typeof$1(i) ? i : i + '';
  }
  (module.exports = toPropertyKey),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(toPropertyKey);
getDefaultExportFromCjs(toPropertyKey.exports);

(function (module) {
  var toPropertyKey$1 = toPropertyKey.exports;
  function _defineProperty(e, r, t) {
    return (
      (r = toPropertyKey$1(r)) in e
        ? Object.defineProperty(e, r, {
            value: t,
            enumerable: !0,
            configurable: !0,
            writable: !0
          })
        : (e[r] = t),
      e
    );
  }
  (module.exports = _defineProperty),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(defineProperty);
var _defineProperty = getDefaultExportFromCjs(defineProperty.exports);

var pffe_config = {
  inputFile: './index.pffe',
  outputFile: 'dist/pffe.peggy',
  extensions: ['.pffe'],
  cleans: true,
  filter: [],
  treeshake: true
};

var picomatch$1 = { exports: {} };

var utils$3 = {};

const path$1 = path__default['default'];
const WIN_SLASH = '\\\\/';
const WIN_NO_SLASH = `[^${WIN_SLASH}]`;
const DOT_LITERAL = '\\.';
const PLUS_LITERAL = '\\+';
const QMARK_LITERAL = '\\?';
const SLASH_LITERAL = '\\/';
const ONE_CHAR = '(?=.)';
const QMARK = '[^/]';
const END_ANCHOR = `(?:${SLASH_LITERAL}|$)`;
const START_ANCHOR = `(?:^|${SLASH_LITERAL})`;
const DOTS_SLASH = `${DOT_LITERAL}{1,2}${END_ANCHOR}`;
const NO_DOT = `(?!${DOT_LITERAL})`;
const NO_DOTS = `(?!${START_ANCHOR}${DOTS_SLASH})`;
const NO_DOT_SLASH = `(?!${DOT_LITERAL}{0,1}${END_ANCHOR})`;
const NO_DOTS_SLASH = `(?!${DOTS_SLASH})`;
const QMARK_NO_DOT = `[^.${SLASH_LITERAL}]`;
const STAR = `${QMARK}*?`;
const POSIX_CHARS = {
  DOT_LITERAL,
  PLUS_LITERAL,
  QMARK_LITERAL,
  SLASH_LITERAL,
  ONE_CHAR,
  QMARK,
  END_ANCHOR,
  DOTS_SLASH,
  NO_DOT,
  NO_DOTS,
  NO_DOT_SLASH,
  NO_DOTS_SLASH,
  QMARK_NO_DOT,
  STAR,
  START_ANCHOR
};
const WINDOWS_CHARS = {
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
};
const POSIX_REGEX_SOURCE$1 = {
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
  MAX_LENGTH: 1024 * 64,
  POSIX_REGEX_SOURCE: POSIX_REGEX_SOURCE$1,
  REGEX_BACKSLASH: /\\(?![*+?^${}(|)[\]])/g,
  REGEX_NON_SPECIAL_CHARS: /^[^@![\].,$*+?^{}()|\\/]+/,
  REGEX_SPECIAL_CHARS: /[-*+?.^${}(|)[\]]/,
  REGEX_SPECIAL_CHARS_BACKREF: /(\\?)((\W)(\3*))/g,
  REGEX_SPECIAL_CHARS_GLOBAL: /([-*+?.^${}(|)[\]])/g,
  REGEX_REMOVE_BACKSLASH: /(?:\[.*?[^\\]\]|\\(?=.))/g,
  REPLACEMENTS: {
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
  SEP: path$1.sep,
  extglobChars(chars) {
    return {
      '!': { type: 'negate', open: '(?:(?!(?:', close: `))${chars.STAR})` },
      '?': { type: 'qmark', open: '(?:', close: ')?' },
      '+': { type: 'plus', open: '(?:', close: ')+' },
      '*': { type: 'star', open: '(?:', close: ')*' },
      '@': { type: 'at', open: '(?:', close: ')' }
    };
  },
  globChars(win32) {
    return win32 === true ? WINDOWS_CHARS : POSIX_CHARS;
  }
};

(function (exports) {
  const path = path__default['default'];
  const win32 = process.platform === 'win32';
  const {
    REGEX_BACKSLASH,
    REGEX_REMOVE_BACKSLASH,
    REGEX_SPECIAL_CHARS,
    REGEX_SPECIAL_CHARS_GLOBAL
  } = constants$2;
  exports.isObject = val =>
    val !== null && typeof val === 'object' && !Array.isArray(val);
  exports.hasRegexChars = str => REGEX_SPECIAL_CHARS.test(str);
  exports.isRegexChar = str => str.length === 1 && exports.hasRegexChars(str);
  exports.escapeRegex = str => str.replace(REGEX_SPECIAL_CHARS_GLOBAL, '\\$1');
  exports.toPosixSlashes = str => str.replace(REGEX_BACKSLASH, '/');
  exports.removeBackslashes = str => {
    return str.replace(REGEX_REMOVE_BACKSLASH, match => {
      return match === '\\' ? '' : match;
    });
  };
  exports.supportsLookbehinds = () => {
    const segs = process.version.slice(1).split('.').map(Number);
    if (
      (segs.length === 3 && segs[0] >= 9) ||
      (segs[0] === 8 && segs[1] >= 10)
    ) {
      return true;
    }
    return false;
  };
  exports.isWindows = options => {
    if (options && typeof options.windows === 'boolean') {
      return options.windows;
    }
    return win32 === true || path.sep === '\\';
  };
  exports.escapeLast = (input, char, lastIdx) => {
    const idx = input.lastIndexOf(char, lastIdx);
    if (idx === -1) return input;
    if (input[idx - 1] === '\\')
      return exports.escapeLast(input, char, idx - 1);
    return `${input.slice(0, idx)}\\${input.slice(idx)}`;
  };
  exports.removePrefix = (input, state = {}) => {
    let output = input;
    if (output.startsWith('./')) {
      output = output.slice(2);
      state.prefix = './';
    }
    return output;
  };
  exports.wrapOutput = (input, state = {}, options = {}) => {
    const prepend = options.contains ? '' : '^';
    const append = options.contains ? '' : '$';
    let output = `${prepend}(?:${input})${append}`;
    if (state.negated === true) {
      output = `(?:^(?!${output}).*$)`;
    }
    return output;
  };
})(utils$3);

const utils$2 = utils$3;
const {
  CHAR_ASTERISK,
  CHAR_AT,
  CHAR_BACKWARD_SLASH,
  CHAR_COMMA,
  CHAR_DOT,
  CHAR_EXCLAMATION_MARK,
  CHAR_FORWARD_SLASH,
  CHAR_LEFT_CURLY_BRACE,
  CHAR_LEFT_PARENTHESES,
  CHAR_LEFT_SQUARE_BRACKET,
  CHAR_PLUS,
  CHAR_QUESTION_MARK,
  CHAR_RIGHT_CURLY_BRACE,
  CHAR_RIGHT_PARENTHESES,
  CHAR_RIGHT_SQUARE_BRACKET
} = constants$2;
const isPathSeparator = code => {
  return code === CHAR_FORWARD_SLASH || code === CHAR_BACKWARD_SLASH;
};
const depth = token => {
  if (token.isPrefix !== true) {
    token.depth = token.isGlobstar ? Infinity : 1;
  }
};
const scan$1 = (input, options) => {
  const opts = options || {};
  const length = input.length - 1;
  const scanToEnd = opts.parts === true || opts.scanToEnd === true;
  const slashes = [];
  const tokens = [];
  const parts = [];
  let str = input;
  let index = -1;
  let start = 0;
  let lastIndex = 0;
  let isBrace = false;
  let isBracket = false;
  let isGlob = false;
  let isExtglob = false;
  let isGlobstar = false;
  let braceEscaped = false;
  let backslashes = false;
  let negated = false;
  let negatedExtglob = false;
  let finished = false;
  let braces = 0;
  let prev;
  let code;
  let token = { value: '', depth: 0, isGlob: false };
  const eos = () => index >= length;
  const peek = () => str.charCodeAt(index + 1);
  const advance = () => {
    prev = code;
    return str.charCodeAt(++index);
  };
  while (index < length) {
    code = advance();
    let next;
    if (code === CHAR_BACKWARD_SLASH) {
      backslashes = token.backslashes = true;
      code = advance();
      if (code === CHAR_LEFT_CURLY_BRACE) {
        braceEscaped = true;
      }
      continue;
    }
    if (braceEscaped === true || code === CHAR_LEFT_CURLY_BRACE) {
      braces++;
      while (eos() !== true && (code = advance())) {
        if (code === CHAR_BACKWARD_SLASH) {
          backslashes = token.backslashes = true;
          advance();
          continue;
        }
        if (code === CHAR_LEFT_CURLY_BRACE) {
          braces++;
          continue;
        }
        if (
          braceEscaped !== true &&
          code === CHAR_DOT &&
          (code = advance()) === CHAR_DOT
        ) {
          isBrace = token.isBrace = true;
          isGlob = token.isGlob = true;
          finished = true;
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
        if (braceEscaped !== true && code === CHAR_COMMA) {
          isBrace = token.isBrace = true;
          isGlob = token.isGlob = true;
          finished = true;
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
        if (code === CHAR_RIGHT_CURLY_BRACE) {
          braces--;
          if (braces === 0) {
            braceEscaped = false;
            isBrace = token.isBrace = true;
            finished = true;
            break;
          }
        }
      }
      if (scanToEnd === true) {
        continue;
      }
      break;
    }
    if (code === CHAR_FORWARD_SLASH) {
      slashes.push(index);
      tokens.push(token);
      token = { value: '', depth: 0, isGlob: false };
      if (finished === true) continue;
      if (prev === CHAR_DOT && index === start + 1) {
        start += 2;
        continue;
      }
      lastIndex = index + 1;
      continue;
    }
    if (opts.noext !== true) {
      const isExtglobChar =
        code === CHAR_PLUS ||
        code === CHAR_AT ||
        code === CHAR_ASTERISK ||
        code === CHAR_QUESTION_MARK ||
        code === CHAR_EXCLAMATION_MARK;
      if (isExtglobChar === true && peek() === CHAR_LEFT_PARENTHESES) {
        isGlob = token.isGlob = true;
        isExtglob = token.isExtglob = true;
        finished = true;
        if (code === CHAR_EXCLAMATION_MARK && index === start) {
          negatedExtglob = true;
        }
        if (scanToEnd === true) {
          while (eos() !== true && (code = advance())) {
            if (code === CHAR_BACKWARD_SLASH) {
              backslashes = token.backslashes = true;
              code = advance();
              continue;
            }
            if (code === CHAR_RIGHT_PARENTHESES) {
              isGlob = token.isGlob = true;
              finished = true;
              break;
            }
          }
          continue;
        }
        break;
      }
    }
    if (code === CHAR_ASTERISK) {
      if (prev === CHAR_ASTERISK) isGlobstar = token.isGlobstar = true;
      isGlob = token.isGlob = true;
      finished = true;
      if (scanToEnd === true) {
        continue;
      }
      break;
    }
    if (code === CHAR_QUESTION_MARK) {
      isGlob = token.isGlob = true;
      finished = true;
      if (scanToEnd === true) {
        continue;
      }
      break;
    }
    if (code === CHAR_LEFT_SQUARE_BRACKET) {
      while (eos() !== true && (next = advance())) {
        if (next === CHAR_BACKWARD_SLASH) {
          backslashes = token.backslashes = true;
          advance();
          continue;
        }
        if (next === CHAR_RIGHT_SQUARE_BRACKET) {
          isBracket = token.isBracket = true;
          isGlob = token.isGlob = true;
          finished = true;
          break;
        }
      }
      if (scanToEnd === true) {
        continue;
      }
      break;
    }
    if (
      opts.nonegate !== true &&
      code === CHAR_EXCLAMATION_MARK &&
      index === start
    ) {
      negated = token.negated = true;
      start++;
      continue;
    }
    if (opts.noparen !== true && code === CHAR_LEFT_PARENTHESES) {
      isGlob = token.isGlob = true;
      if (scanToEnd === true) {
        while (eos() !== true && (code = advance())) {
          if (code === CHAR_LEFT_PARENTHESES) {
            backslashes = token.backslashes = true;
            code = advance();
            continue;
          }
          if (code === CHAR_RIGHT_PARENTHESES) {
            finished = true;
            break;
          }
        }
        continue;
      }
      break;
    }
    if (isGlob === true) {
      finished = true;
      if (scanToEnd === true) {
        continue;
      }
      break;
    }
  }
  if (opts.noext === true) {
    isExtglob = false;
    isGlob = false;
  }
  let base = str;
  let prefix = '';
  let glob = '';
  if (start > 0) {
    prefix = str.slice(0, start);
    str = str.slice(start);
    lastIndex -= start;
  }
  if (base && isGlob === true && lastIndex > 0) {
    base = str.slice(0, lastIndex);
    glob = str.slice(lastIndex);
  } else if (isGlob === true) {
    base = '';
    glob = str;
  } else {
    base = str;
  }
  if (base && base !== '' && base !== '/' && base !== str) {
    if (isPathSeparator(base.charCodeAt(base.length - 1))) {
      base = base.slice(0, -1);
    }
  }
  if (opts.unescape === true) {
    if (glob) glob = utils$2.removeBackslashes(glob);
    if (base && backslashes === true) {
      base = utils$2.removeBackslashes(base);
    }
  }
  const state = {
    prefix,
    input,
    start,
    base,
    glob,
    isBrace,
    isBracket,
    isGlob,
    isExtglob,
    isGlobstar,
    negated,
    negatedExtglob
  };
  if (opts.tokens === true) {
    state.maxDepth = 0;
    if (!isPathSeparator(code)) {
      tokens.push(token);
    }
    state.tokens = tokens;
  }
  if (opts.parts === true || opts.tokens === true) {
    let prevIndex;
    for (let idx = 0; idx < slashes.length; idx++) {
      const n = prevIndex ? prevIndex + 1 : start;
      const i = slashes[idx];
      const value = input.slice(n, i);
      if (opts.tokens) {
        if (idx === 0 && start !== 0) {
          tokens[idx].isPrefix = true;
          tokens[idx].value = prefix;
        } else {
          tokens[idx].value = value;
        }
        depth(tokens[idx]);
        state.maxDepth += tokens[idx].depth;
      }
      if (idx !== 0 || value !== '') {
        parts.push(value);
      }
      prevIndex = i;
    }
    if (prevIndex && prevIndex + 1 < input.length) {
      const value = input.slice(prevIndex + 1);
      parts.push(value);
      if (opts.tokens) {
        tokens[tokens.length - 1].value = value;
        depth(tokens[tokens.length - 1]);
        state.maxDepth += tokens[tokens.length - 1].depth;
      }
    }
    state.slashes = slashes;
    state.parts = parts;
  }
  return state;
};
var scan_1 = scan$1;

const constants$1 = constants$2;
const utils$1 = utils$3;
const {
  MAX_LENGTH,
  POSIX_REGEX_SOURCE,
  REGEX_NON_SPECIAL_CHARS,
  REGEX_SPECIAL_CHARS_BACKREF,
  REPLACEMENTS
} = constants$1;
const expandRange = (args, options) => {
  if (typeof options.expandRange === 'function') {
    return options.expandRange(...args, options);
  }
  args.sort();
  const value = `[${args.join('-')}]`;
  try {
    new RegExp(value);
  } catch (ex) {
    return args.map(v => utils$1.escapeRegex(v)).join('..');
  }
  return value;
};
const syntaxError = (type, char) => {
  return `Missing ${type}: "${char}" - use "\\\\${char}" to match literal characters`;
};
const parse$1 = (input, options) => {
  if (typeof input !== 'string') {
    throw new TypeError('Expected a string');
  }
  input = REPLACEMENTS[input] || input;
  const opts = { ...options };
  const max =
    typeof opts.maxLength === 'number'
      ? Math.min(MAX_LENGTH, opts.maxLength)
      : MAX_LENGTH;
  let len = input.length;
  if (len > max) {
    throw new SyntaxError(
      `Input length: ${len}, exceeds maximum allowed length: ${max}`
    );
  }
  const bos = { type: 'bos', value: '', output: opts.prepend || '' };
  const tokens = [bos];
  const capture = opts.capture ? '' : '?:';
  const win32 = utils$1.isWindows(options);
  const PLATFORM_CHARS = constants$1.globChars(win32);
  const EXTGLOB_CHARS = constants$1.extglobChars(PLATFORM_CHARS);
  const {
    DOT_LITERAL,
    PLUS_LITERAL,
    SLASH_LITERAL,
    ONE_CHAR,
    DOTS_SLASH,
    NO_DOT,
    NO_DOT_SLASH,
    NO_DOTS_SLASH,
    QMARK,
    QMARK_NO_DOT,
    STAR,
    START_ANCHOR
  } = PLATFORM_CHARS;
  const globstar = opts => {
    return `(${capture}(?:(?!${START_ANCHOR}${
      opts.dot ? DOTS_SLASH : DOT_LITERAL
    }).)*?)`;
  };
  const nodot = opts.dot ? '' : NO_DOT;
  const qmarkNoDot = opts.dot ? QMARK : QMARK_NO_DOT;
  let star = opts.bash === true ? globstar(opts) : STAR;
  if (opts.capture) {
    star = `(${star})`;
  }
  if (typeof opts.noext === 'boolean') {
    opts.noextglob = opts.noext;
  }
  const state = {
    input,
    index: -1,
    start: 0,
    dot: opts.dot === true,
    consumed: '',
    output: '',
    prefix: '',
    backtrack: false,
    negated: false,
    brackets: 0,
    braces: 0,
    parens: 0,
    quotes: 0,
    globstar: false,
    tokens
  };
  input = utils$1.removePrefix(input, state);
  len = input.length;
  const extglobs = [];
  const braces = [];
  const stack = [];
  let prev = bos;
  let value;
  const eos = () => state.index === len - 1;
  const peek = (state.peek = (n = 1) => input[state.index + n]);
  const advance = (state.advance = () => input[++state.index] || '');
  const remaining = () => input.slice(state.index + 1);
  const consume = (value = '', num = 0) => {
    state.consumed += value;
    state.index += num;
  };
  const append = token => {
    state.output += token.output != null ? token.output : token.value;
    consume(token.value);
  };
  const negate = () => {
    let count = 1;
    while (peek() === '!' && (peek(2) !== '(' || peek(3) === '?')) {
      advance();
      state.start++;
      count++;
    }
    if (count % 2 === 0) {
      return false;
    }
    state.negated = true;
    state.start++;
    return true;
  };
  const increment = type => {
    state[type]++;
    stack.push(type);
  };
  const decrement = type => {
    state[type]--;
    stack.pop();
  };
  const push = tok => {
    if (prev.type === 'globstar') {
      const isBrace =
        state.braces > 0 && (tok.type === 'comma' || tok.type === 'brace');
      const isExtglob =
        tok.extglob === true ||
        (extglobs.length && (tok.type === 'pipe' || tok.type === 'paren'));
      if (
        tok.type !== 'slash' &&
        tok.type !== 'paren' &&
        !isBrace &&
        !isExtglob
      ) {
        state.output = state.output.slice(0, -prev.output.length);
        prev.type = 'star';
        prev.value = '*';
        prev.output = star;
        state.output += prev.output;
      }
    }
    if (extglobs.length && tok.type !== 'paren') {
      extglobs[extglobs.length - 1].inner += tok.value;
    }
    if (tok.value || tok.output) append(tok);
    if (prev && prev.type === 'text' && tok.type === 'text') {
      prev.value += tok.value;
      prev.output = (prev.output || '') + tok.value;
      return;
    }
    tok.prev = prev;
    tokens.push(tok);
    prev = tok;
  };
  const extglobOpen = (type, value) => {
    const token = { ...EXTGLOB_CHARS[value], conditions: 1, inner: '' };
    token.prev = prev;
    token.parens = state.parens;
    token.output = state.output;
    const output = (opts.capture ? '(' : '') + token.open;
    increment('parens');
    push({ type, value, output: state.output ? '' : ONE_CHAR });
    push({ type: 'paren', extglob: true, value: advance(), output });
    extglobs.push(token);
  };
  const extglobClose = token => {
    let output = token.close + (opts.capture ? ')' : '');
    let rest;
    if (token.type === 'negate') {
      let extglobStar = star;
      if (token.inner && token.inner.length > 1 && token.inner.includes('/')) {
        extglobStar = globstar(opts);
      }
      if (extglobStar !== star || eos() || /^\)+$/.test(remaining())) {
        output = token.close = `)$))${extglobStar}`;
      }
      if (
        token.inner.includes('*') &&
        (rest = remaining()) &&
        /^\.[^\\/.]+$/.test(rest)
      ) {
        const expression = parse$1(rest, {
          ...options,
          fastpaths: false
        }).output;
        output = token.close = `)${expression})${extglobStar})`;
      }
      if (token.prev.type === 'bos') {
        state.negatedExtglob = true;
      }
    }
    push({ type: 'paren', extglob: true, value, output });
    decrement('parens');
  };
  if (opts.fastpaths !== false && !/(^[*!]|[/()[\]{}"])/.test(input)) {
    let backslashes = false;
    let output = input.replace(
      REGEX_SPECIAL_CHARS_BACKREF,
      (m, esc, chars, first, rest, index) => {
        if (first === '\\') {
          backslashes = true;
          return m;
        }
        if (first === '?') {
          if (esc) {
            return esc + first + (rest ? QMARK.repeat(rest.length) : '');
          }
          if (index === 0) {
            return qmarkNoDot + (rest ? QMARK.repeat(rest.length) : '');
          }
          return QMARK.repeat(chars.length);
        }
        if (first === '.') {
          return DOT_LITERAL.repeat(chars.length);
        }
        if (first === '*') {
          if (esc) {
            return esc + first + (rest ? star : '');
          }
          return star;
        }
        return esc ? m : `\\${m}`;
      }
    );
    if (backslashes === true) {
      if (opts.unescape === true) {
        output = output.replace(/\\/g, '');
      } else {
        output = output.replace(/\\+/g, m => {
          return m.length % 2 === 0 ? '\\\\' : m ? '\\' : '';
        });
      }
    }
    if (output === input && opts.contains === true) {
      state.output = input;
      return state;
    }
    state.output = utils$1.wrapOutput(output, state, options);
    return state;
  }
  while (!eos()) {
    value = advance();
    if (value === '\u0000') {
      continue;
    }
    if (value === '\\') {
      const next = peek();
      if (next === '/' && opts.bash !== true) {
        continue;
      }
      if (next === '.' || next === ';') {
        continue;
      }
      if (!next) {
        value += '\\';
        push({ type: 'text', value });
        continue;
      }
      const match = /^\\+/.exec(remaining());
      let slashes = 0;
      if (match && match[0].length > 2) {
        slashes = match[0].length;
        state.index += slashes;
        if (slashes % 2 !== 0) {
          value += '\\';
        }
      }
      if (opts.unescape === true) {
        value = advance();
      } else {
        value += advance();
      }
      if (state.brackets === 0) {
        push({ type: 'text', value });
        continue;
      }
    }
    if (
      state.brackets > 0 &&
      (value !== ']' || prev.value === '[' || prev.value === '[^')
    ) {
      if (opts.posix !== false && value === ':') {
        const inner = prev.value.slice(1);
        if (inner.includes('[')) {
          prev.posix = true;
          if (inner.includes(':')) {
            const idx = prev.value.lastIndexOf('[');
            const pre = prev.value.slice(0, idx);
            const rest = prev.value.slice(idx + 2);
            const posix = POSIX_REGEX_SOURCE[rest];
            if (posix) {
              prev.value = pre + posix;
              state.backtrack = true;
              advance();
              if (!bos.output && tokens.indexOf(prev) === 1) {
                bos.output = ONE_CHAR;
              }
              continue;
            }
          }
        }
      }
      if (
        (value === '[' && peek() !== ':') ||
        (value === '-' && peek() === ']')
      ) {
        value = `\\${value}`;
      }
      if (value === ']' && (prev.value === '[' || prev.value === '[^')) {
        value = `\\${value}`;
      }
      if (opts.posix === true && value === '!' && prev.value === '[') {
        value = '^';
      }
      prev.value += value;
      append({ value });
      continue;
    }
    if (state.quotes === 1 && value !== '"') {
      value = utils$1.escapeRegex(value);
      prev.value += value;
      append({ value });
      continue;
    }
    if (value === '"') {
      state.quotes = state.quotes === 1 ? 0 : 1;
      if (opts.keepQuotes === true) {
        push({ type: 'text', value });
      }
      continue;
    }
    if (value === '(') {
      increment('parens');
      push({ type: 'paren', value });
      continue;
    }
    if (value === ')') {
      if (state.parens === 0 && opts.strictBrackets === true) {
        throw new SyntaxError(syntaxError('opening', '('));
      }
      const extglob = extglobs[extglobs.length - 1];
      if (extglob && state.parens === extglob.parens + 1) {
        extglobClose(extglobs.pop());
        continue;
      }
      push({ type: 'paren', value, output: state.parens ? ')' : '\\)' });
      decrement('parens');
      continue;
    }
    if (value === '[') {
      if (opts.nobracket === true || !remaining().includes(']')) {
        if (opts.nobracket !== true && opts.strictBrackets === true) {
          throw new SyntaxError(syntaxError('closing', ']'));
        }
        value = `\\${value}`;
      } else {
        increment('brackets');
      }
      push({ type: 'bracket', value });
      continue;
    }
    if (value === ']') {
      if (
        opts.nobracket === true ||
        (prev && prev.type === 'bracket' && prev.value.length === 1)
      ) {
        push({ type: 'text', value, output: `\\${value}` });
        continue;
      }
      if (state.brackets === 0) {
        if (opts.strictBrackets === true) {
          throw new SyntaxError(syntaxError('opening', '['));
        }
        push({ type: 'text', value, output: `\\${value}` });
        continue;
      }
      decrement('brackets');
      const prevValue = prev.value.slice(1);
      if (
        prev.posix !== true &&
        prevValue[0] === '^' &&
        !prevValue.includes('/')
      ) {
        value = `/${value}`;
      }
      prev.value += value;
      append({ value });
      if (opts.literalBrackets === false || utils$1.hasRegexChars(prevValue)) {
        continue;
      }
      const escaped = utils$1.escapeRegex(prev.value);
      state.output = state.output.slice(0, -prev.value.length);
      if (opts.literalBrackets === true) {
        state.output += escaped;
        prev.value = escaped;
        continue;
      }
      prev.value = `(${capture}${escaped}|${prev.value})`;
      state.output += prev.value;
      continue;
    }
    if (value === '{' && opts.nobrace !== true) {
      increment('braces');
      const open = {
        type: 'brace',
        value,
        output: '(',
        outputIndex: state.output.length,
        tokensIndex: state.tokens.length
      };
      braces.push(open);
      push(open);
      continue;
    }
    if (value === '}') {
      const brace = braces[braces.length - 1];
      if (opts.nobrace === true || !brace) {
        push({ type: 'text', value, output: value });
        continue;
      }
      let output = ')';
      if (brace.dots === true) {
        const arr = tokens.slice();
        const range = [];
        for (let i = arr.length - 1; i >= 0; i--) {
          tokens.pop();
          if (arr[i].type === 'brace') {
            break;
          }
          if (arr[i].type !== 'dots') {
            range.unshift(arr[i].value);
          }
        }
        output = expandRange(range, opts);
        state.backtrack = true;
      }
      if (brace.comma !== true && brace.dots !== true) {
        const out = state.output.slice(0, brace.outputIndex);
        const toks = state.tokens.slice(brace.tokensIndex);
        brace.value = brace.output = '\\{';
        value = output = '\\}';
        state.output = out;
        for (const t of toks) {
          state.output += t.output || t.value;
        }
      }
      push({ type: 'brace', value, output });
      decrement('braces');
      braces.pop();
      continue;
    }
    if (value === '|') {
      if (extglobs.length > 0) {
        extglobs[extglobs.length - 1].conditions++;
      }
      push({ type: 'text', value });
      continue;
    }
    if (value === ',') {
      let output = value;
      const brace = braces[braces.length - 1];
      if (brace && stack[stack.length - 1] === 'braces') {
        brace.comma = true;
        output = '|';
      }
      push({ type: 'comma', value, output });
      continue;
    }
    if (value === '/') {
      if (prev.type === 'dot' && state.index === state.start + 1) {
        state.start = state.index + 1;
        state.consumed = '';
        state.output = '';
        tokens.pop();
        prev = bos;
        continue;
      }
      push({ type: 'slash', value, output: SLASH_LITERAL });
      continue;
    }
    if (value === '.') {
      if (state.braces > 0 && prev.type === 'dot') {
        if (prev.value === '.') prev.output = DOT_LITERAL;
        const brace = braces[braces.length - 1];
        prev.type = 'dots';
        prev.output += value;
        prev.value += value;
        brace.dots = true;
        continue;
      }
      if (
        state.braces + state.parens === 0 &&
        prev.type !== 'bos' &&
        prev.type !== 'slash'
      ) {
        push({ type: 'text', value, output: DOT_LITERAL });
        continue;
      }
      push({ type: 'dot', value, output: DOT_LITERAL });
      continue;
    }
    if (value === '?') {
      const isGroup = prev && prev.value === '(';
      if (
        !isGroup &&
        opts.noextglob !== true &&
        peek() === '(' &&
        peek(2) !== '?'
      ) {
        extglobOpen('qmark', value);
        continue;
      }
      if (prev && prev.type === 'paren') {
        const next = peek();
        let output = value;
        if (next === '<' && !utils$1.supportsLookbehinds()) {
          throw new Error(
            'Node.js v10 or higher is required for regex lookbehinds'
          );
        }
        if (
          (prev.value === '(' && !/[!=<:]/.test(next)) ||
          (next === '<' && !/<([!=]|\w+>)/.test(remaining()))
        ) {
          output = `\\${value}`;
        }
        push({ type: 'text', value, output });
        continue;
      }
      if (opts.dot !== true && (prev.type === 'slash' || prev.type === 'bos')) {
        push({ type: 'qmark', value, output: QMARK_NO_DOT });
        continue;
      }
      push({ type: 'qmark', value, output: QMARK });
      continue;
    }
    if (value === '!') {
      if (opts.noextglob !== true && peek() === '(') {
        if (peek(2) !== '?' || !/[!=<:]/.test(peek(3))) {
          extglobOpen('negate', value);
          continue;
        }
      }
      if (opts.nonegate !== true && state.index === 0) {
        negate();
        continue;
      }
    }
    if (value === '+') {
      if (opts.noextglob !== true && peek() === '(' && peek(2) !== '?') {
        extglobOpen('plus', value);
        continue;
      }
      if ((prev && prev.value === '(') || opts.regex === false) {
        push({ type: 'plus', value, output: PLUS_LITERAL });
        continue;
      }
      if (
        (prev &&
          (prev.type === 'bracket' ||
            prev.type === 'paren' ||
            prev.type === 'brace')) ||
        state.parens > 0
      ) {
        push({ type: 'plus', value });
        continue;
      }
      push({ type: 'plus', value: PLUS_LITERAL });
      continue;
    }
    if (value === '@') {
      if (opts.noextglob !== true && peek() === '(' && peek(2) !== '?') {
        push({ type: 'at', extglob: true, value, output: '' });
        continue;
      }
      push({ type: 'text', value });
      continue;
    }
    if (value !== '*') {
      if (value === '$' || value === '^') {
        value = `\\${value}`;
      }
      const match = REGEX_NON_SPECIAL_CHARS.exec(remaining());
      if (match) {
        value += match[0];
        state.index += match[0].length;
      }
      push({ type: 'text', value });
      continue;
    }
    if (prev && (prev.type === 'globstar' || prev.star === true)) {
      prev.type = 'star';
      prev.star = true;
      prev.value += value;
      prev.output = star;
      state.backtrack = true;
      state.globstar = true;
      consume(value);
      continue;
    }
    let rest = remaining();
    if (opts.noextglob !== true && /^\([^?]/.test(rest)) {
      extglobOpen('star', value);
      continue;
    }
    if (prev.type === 'star') {
      if (opts.noglobstar === true) {
        consume(value);
        continue;
      }
      const prior = prev.prev;
      const before = prior.prev;
      const isStart = prior.type === 'slash' || prior.type === 'bos';
      const afterStar =
        before && (before.type === 'star' || before.type === 'globstar');
      if (opts.bash === true && (!isStart || (rest[0] && rest[0] !== '/'))) {
        push({ type: 'star', value, output: '' });
        continue;
      }
      const isBrace =
        state.braces > 0 && (prior.type === 'comma' || prior.type === 'brace');
      const isExtglob =
        extglobs.length && (prior.type === 'pipe' || prior.type === 'paren');
      if (!isStart && prior.type !== 'paren' && !isBrace && !isExtglob) {
        push({ type: 'star', value, output: '' });
        continue;
      }
      while (rest.slice(0, 3) === '/**') {
        const after = input[state.index + 4];
        if (after && after !== '/') {
          break;
        }
        rest = rest.slice(3);
        consume('/**', 3);
      }
      if (prior.type === 'bos' && eos()) {
        prev.type = 'globstar';
        prev.value += value;
        prev.output = globstar(opts);
        state.output = prev.output;
        state.globstar = true;
        consume(value);
        continue;
      }
      if (
        prior.type === 'slash' &&
        prior.prev.type !== 'bos' &&
        !afterStar &&
        eos()
      ) {
        state.output = state.output.slice(
          0,
          -(prior.output + prev.output).length
        );
        prior.output = `(?:${prior.output}`;
        prev.type = 'globstar';
        prev.output = globstar(opts) + (opts.strictSlashes ? ')' : '|$)');
        prev.value += value;
        state.globstar = true;
        state.output += prior.output + prev.output;
        consume(value);
        continue;
      }
      if (
        prior.type === 'slash' &&
        prior.prev.type !== 'bos' &&
        rest[0] === '/'
      ) {
        const end = rest[1] !== void 0 ? '|$' : '';
        state.output = state.output.slice(
          0,
          -(prior.output + prev.output).length
        );
        prior.output = `(?:${prior.output}`;
        prev.type = 'globstar';
        prev.output = `${globstar(
          opts
        )}${SLASH_LITERAL}|${SLASH_LITERAL}${end})`;
        prev.value += value;
        state.output += prior.output + prev.output;
        state.globstar = true;
        consume(value + advance());
        push({ type: 'slash', value: '/', output: '' });
        continue;
      }
      if (prior.type === 'bos' && rest[0] === '/') {
        prev.type = 'globstar';
        prev.value += value;
        prev.output = `(?:^|${SLASH_LITERAL}|${globstar(
          opts
        )}${SLASH_LITERAL})`;
        state.output = prev.output;
        state.globstar = true;
        consume(value + advance());
        push({ type: 'slash', value: '/', output: '' });
        continue;
      }
      state.output = state.output.slice(0, -prev.output.length);
      prev.type = 'globstar';
      prev.output = globstar(opts);
      prev.value += value;
      state.output += prev.output;
      state.globstar = true;
      consume(value);
      continue;
    }
    const token = { type: 'star', value, output: star };
    if (opts.bash === true) {
      token.output = '.*?';
      if (prev.type === 'bos' || prev.type === 'slash') {
        token.output = nodot + token.output;
      }
      push(token);
      continue;
    }
    if (
      prev &&
      (prev.type === 'bracket' || prev.type === 'paren') &&
      opts.regex === true
    ) {
      token.output = value;
      push(token);
      continue;
    }
    if (
      state.index === state.start ||
      prev.type === 'slash' ||
      prev.type === 'dot'
    ) {
      if (prev.type === 'dot') {
        state.output += NO_DOT_SLASH;
        prev.output += NO_DOT_SLASH;
      } else if (opts.dot === true) {
        state.output += NO_DOTS_SLASH;
        prev.output += NO_DOTS_SLASH;
      } else {
        state.output += nodot;
        prev.output += nodot;
      }
      if (peek() !== '*') {
        state.output += ONE_CHAR;
        prev.output += ONE_CHAR;
      }
    }
    push(token);
  }
  while (state.brackets > 0) {
    if (opts.strictBrackets === true)
      throw new SyntaxError(syntaxError('closing', ']'));
    state.output = utils$1.escapeLast(state.output, '[');
    decrement('brackets');
  }
  while (state.parens > 0) {
    if (opts.strictBrackets === true)
      throw new SyntaxError(syntaxError('closing', ')'));
    state.output = utils$1.escapeLast(state.output, '(');
    decrement('parens');
  }
  while (state.braces > 0) {
    if (opts.strictBrackets === true)
      throw new SyntaxError(syntaxError('closing', '}'));
    state.output = utils$1.escapeLast(state.output, '{');
    decrement('braces');
  }
  if (
    opts.strictSlashes !== true &&
    (prev.type === 'star' || prev.type === 'bracket')
  ) {
    push({ type: 'maybe_slash', value: '', output: `${SLASH_LITERAL}?` });
  }
  if (state.backtrack === true) {
    state.output = '';
    for (const token of state.tokens) {
      state.output += token.output != null ? token.output : token.value;
      if (token.suffix) {
        state.output += token.suffix;
      }
    }
  }
  return state;
};
parse$1.fastpaths = (input, options) => {
  const opts = { ...options };
  const max =
    typeof opts.maxLength === 'number'
      ? Math.min(MAX_LENGTH, opts.maxLength)
      : MAX_LENGTH;
  const len = input.length;
  if (len > max) {
    throw new SyntaxError(
      `Input length: ${len}, exceeds maximum allowed length: ${max}`
    );
  }
  input = REPLACEMENTS[input] || input;
  const win32 = utils$1.isWindows(options);
  const {
    DOT_LITERAL,
    SLASH_LITERAL,
    ONE_CHAR,
    DOTS_SLASH,
    NO_DOT,
    NO_DOTS,
    NO_DOTS_SLASH,
    STAR,
    START_ANCHOR
  } = constants$1.globChars(win32);
  const nodot = opts.dot ? NO_DOTS : NO_DOT;
  const slashDot = opts.dot ? NO_DOTS_SLASH : NO_DOT;
  const capture = opts.capture ? '' : '?:';
  const state = { negated: false, prefix: '' };
  let star = opts.bash === true ? '.*?' : STAR;
  if (opts.capture) {
    star = `(${star})`;
  }
  const globstar = opts => {
    if (opts.noglobstar === true) return star;
    return `(${capture}(?:(?!${START_ANCHOR}${
      opts.dot ? DOTS_SLASH : DOT_LITERAL
    }).)*?)`;
  };
  const create = str => {
    switch (str) {
      case '*':
        return `${nodot}${ONE_CHAR}${star}`;
      case '.*':
        return `${DOT_LITERAL}${ONE_CHAR}${star}`;
      case '*.*':
        return `${nodot}${star}${DOT_LITERAL}${ONE_CHAR}${star}`;
      case '*/*':
        return `${nodot}${star}${SLASH_LITERAL}${ONE_CHAR}${slashDot}${star}`;
      case '**':
        return nodot + globstar(opts);
      case '**/*':
        return `(?:${nodot}${globstar(
          opts
        )}${SLASH_LITERAL})?${slashDot}${ONE_CHAR}${star}`;
      case '**/*.*':
        return `(?:${nodot}${globstar(
          opts
        )}${SLASH_LITERAL})?${slashDot}${star}${DOT_LITERAL}${ONE_CHAR}${star}`;
      case '**/.*':
        return `(?:${nodot}${globstar(
          opts
        )}${SLASH_LITERAL})?${DOT_LITERAL}${ONE_CHAR}${star}`;
      default: {
        const match = /^(.*?)\.(\w+)$/.exec(str);
        if (!match) return;
        const source = create(match[1]);
        if (!source) return;
        return source + DOT_LITERAL + match[2];
      }
    }
  };
  const output = utils$1.removePrefix(input, state);
  let source = create(output);
  if (source && opts.strictSlashes !== true) {
    source += `${SLASH_LITERAL}?`;
  }
  return source;
};
var parse_1 = parse$1;

const path = path__default['default'];
const scan = scan_1;
const parse = parse_1;
const utils = utils$3;
const constants = constants$2;
const isObject = val => val && typeof val === 'object' && !Array.isArray(val);
const picomatch = (glob, options, returnState = false) => {
  if (Array.isArray(glob)) {
    const fns = glob.map(input => picomatch(input, options, returnState));
    const arrayMatcher = str => {
      for (const isMatch of fns) {
        const state = isMatch(str);
        if (state) return state;
      }
      return false;
    };
    return arrayMatcher;
  }
  const isState = isObject(glob) && glob.tokens && glob.input;
  if (glob === '' || (typeof glob !== 'string' && !isState)) {
    throw new TypeError('Expected pattern to be a non-empty string');
  }
  const opts = options || {};
  const posix = utils.isWindows(options);
  const regex = isState
    ? picomatch.compileRe(glob, options)
    : picomatch.makeRe(glob, options, false, true);
  const state = regex.state;
  delete regex.state;
  let isIgnored = () => false;
  if (opts.ignore) {
    const ignoreOpts = {
      ...options,
      ignore: null,
      onMatch: null,
      onResult: null
    };
    isIgnored = picomatch(opts.ignore, ignoreOpts, returnState);
  }
  const matcher = (input, returnObject = false) => {
    const { isMatch, match, output } = picomatch.test(input, regex, options, {
      glob,
      posix
    });
    const result = { glob, state, regex, posix, input, output, match, isMatch };
    if (typeof opts.onResult === 'function') {
      opts.onResult(result);
    }
    if (isMatch === false) {
      result.isMatch = false;
      return returnObject ? result : false;
    }
    if (isIgnored(input)) {
      if (typeof opts.onIgnore === 'function') {
        opts.onIgnore(result);
      }
      result.isMatch = false;
      return returnObject ? result : false;
    }
    if (typeof opts.onMatch === 'function') {
      opts.onMatch(result);
    }
    return returnObject ? result : true;
  };
  if (returnState) {
    matcher.state = state;
  }
  return matcher;
};
picomatch.test = (input, regex, options, { glob, posix } = {}) => {
  if (typeof input !== 'string') {
    throw new TypeError('Expected input to be a string');
  }
  if (input === '') {
    return { isMatch: false, output: '' };
  }
  const opts = options || {};
  const format = opts.format || (posix ? utils.toPosixSlashes : null);
  let match = input === glob;
  let output = match && format ? format(input) : input;
  if (match === false) {
    output = format ? format(input) : input;
    match = output === glob;
  }
  if (match === false || opts.capture === true) {
    if (opts.matchBase === true || opts.basename === true) {
      match = picomatch.matchBase(input, regex, options, posix);
    } else {
      match = regex.exec(output);
    }
  }
  return { isMatch: Boolean(match), match, output };
};
picomatch.matchBase = (
  input,
  glob,
  options,
  posix = utils.isWindows(options)
) => {
  const regex = glob instanceof RegExp ? glob : picomatch.makeRe(glob, options);
  return regex.test(path.basename(input));
};
picomatch.isMatch = (str, patterns, options) =>
  picomatch(patterns, options)(str);
picomatch.parse = (pattern, options) => {
  if (Array.isArray(pattern))
    return pattern.map(p => picomatch.parse(p, options));
  return parse(pattern, { ...options, fastpaths: false });
};
picomatch.scan = (input, options) => scan(input, options);
picomatch.compileRe = (
  state,
  options,
  returnOutput = false,
  returnState = false
) => {
  if (returnOutput === true) {
    return state.output;
  }
  const opts = options || {};
  const prepend = opts.contains ? '' : '^';
  const append = opts.contains ? '' : '$';
  let source = `${prepend}(?:${state.output})${append}`;
  if (state && state.negated === true) {
    source = `^(?!${source}).*$`;
  }
  const regex = picomatch.toRegex(source, options);
  if (returnState === true) {
    regex.state = state;
  }
  return regex;
};
picomatch.makeRe = (
  input,
  options = {},
  returnOutput = false,
  returnState = false
) => {
  if (!input || typeof input !== 'string') {
    throw new TypeError('Expected a non-empty string');
  }
  let parsed = { negated: false, fastpaths: true };
  if (options.fastpaths !== false && (input[0] === '.' || input[0] === '*')) {
    parsed.output = parse.fastpaths(input, options);
  }
  if (!parsed.output) {
    parsed = parse(input, options);
  }
  return picomatch.compileRe(parsed, options, returnOutput, returnState);
};
picomatch.toRegex = (source, options) => {
  try {
    const opts = options || {};
    return new RegExp(source, opts.flags || (opts.nocase ? 'i' : ''));
  } catch (err) {
    if (options && options.debug === true) throw err;
    return /$^/;
  }
};
picomatch.constants = constants;
var picomatch_1 = picomatch;

(function (module) {
  module.exports = picomatch_1;
})(picomatch$1);
getDefaultExportFromCjs(picomatch$1.exports);

const normalizePath = function normalizePath(filename) {
  return filename.split(path$2.win32.sep).join(path$2.posix.sep);
};
const reservedWords =
  'break case class catch const continue debugger default delete do else export extends finally for function if import in instanceof let new return super switch this throw try typeof var void while with yield enum await implements package protected static interface private public';
const builtins =
  'arguments Infinity NaN undefined null true false eval uneval isFinite isNaN parseFloat parseInt decodeURI decodeURIComponent encodeURI encodeURIComponent escape unescape Object Function Boolean Symbol Error EvalError InternalError RangeError ReferenceError SyntaxError TypeError URIError Number Math Date String RegExp Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array Map Set WeakMap WeakSet SIMD ArrayBuffer DataView JSON Promise Generator GeneratorFunction Reflect Proxy Intl';
const forbiddenIdentifiers = new Set(`${reservedWords} ${builtins}`.split(' '));
forbiddenIdentifiers.add('');

// export type NormalizePath = (filename: string) => string;
// const normalizePath: NormalizePath = function normalizePath(filename: string) {
//   return filename.split(win32.sep).join(posix.sep);
// };
function getAbsolutePath(filePath) {
  if (path$2.isAbsolute(filePath)) return normalizePath(filePath);
  return normalizePath(
    path__default['default'].resolve(process.cwd(), filePath)
  );
}
function writeFileSync(directory, filename, data) {
  if (!fs__default['default'].existsSync(directory)) {
    fs__default['default'].mkdirSync(directory, {
      recursive: true
    });
  }
  var filePath = path__default['default'].join(directory, filename);
  fs__default['default'].writeFileSync(filePath, data);
}
function mergeWhat(fromWhat, toWhat) {
  var fMap = new Map();
  fromWhat.forEach(function (what) {
    fMap.set(what.binding, what.type);
  });
  for (var index = 0; index < toWhat.length; index++) {
    var what = toWhat[index];
    if (fMap.has(what.binding) && fMap.get(what.binding) === what.type) {
      continue;
    }
    fromWhat.push(what);
  }
  return fromWhat;
}
function printCallStack() {
  try {
    throw new Error();
  } catch (e) {
    console.log(e.stack());
  }
}
function cleanResource(filePath) {
  var recursive =
    arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
  if (!fs__default['default'].existsSync(filePath)) return false;
  var stat = fs__default['default'].statSync(filePath);
  if (stat.isFile()) {
    fs__default['default'].unlinkSync(filePath);
    return true;
  } else if (stat.isDirectory()) {
    try {
      // @ts-ignore
      fs.rmSync(filePath, {
        recursive: recursive
      });
      return true;
    } catch (error) {
      throw new Error(
        'Failed to delete a directory. path: '
          .concat(filePath, '.  stack: ')
          .concat(printCallStack())
      );
    }
  } else {
    return true;
  }
}
function extraSopeCode(code) {
  var reg = /\{([\s\S]*?)\}/g;
  var match;
  var jsCode = '';
  var codeIndex = 1;
  // 提取所有动作部分
  while ((match = reg.exec(code)) !== null) {
    var actionCode = match[1];
    jsCode += '// Action '.concat(codeIndex, '\n');
    jsCode += ''.concat(actionCode.trim(), '\n\n');
    codeIndex++;
  }
  return jsCode;
}
function createAssertMap(graphs) {
  var map = new Map();
  if (!graphs.length) return map;
  graphs.forEach(function (_ref, index) {
    var filePath = _ref.filePath;
    return map.set(filePath, {
      index: index
    });
  });
  return map;
}
function sortGraph(graphs) {
  if (!graphs.length) return [];
  var asserts = [];
  for (var index = 0; index < graphs.length; index++) {
    var graph = graphs[index];
    if (!graph.parent) {
      asserts.push(graph);
      continue;
    }
    var deps = graph.dependencies;
    if (!deps || !deps.length) {
      asserts.push(graph);
      continue;
    } else {
      insertGraph(graph, deps);
      continue;
    }
  }
  function insertGraph(graph, deps) {
    var topDepIndex = asserts.length;
    var assertMap = createAssertMap(asserts);
    deps.forEach(function (dep) {
      var moduleAbsolutePath = dep.moduleAbsolutePath;
      var depIndex;
      if (
        (depIndex =
          assertMap === null || assertMap === void 0
            ? void 0
            : assertMap.get(moduleAbsolutePath))
      ) {
        topDepIndex =
          topDepIndex > depIndex.index ? depIndex.index : topDepIndex;
      }
    });
    if (topDepIndex < 0) {
      asserts.push(graph);
      return topDepIndex;
    }
    asserts.splice(topDepIndex, 0, graph);
    return topDepIndex;
  }
  // 移动后，parent 改变。
  sortDependence(asserts);
  return asserts;
}
function sortDependence(asserts) {
  var assertMap = new Map();
  asserts.forEach(function (assert, index) {
    return assertMap.set(assert.filePath, index);
  });
  for (var len = asserts.length - 1; len >= 0; len--) {
    var assert = asserts[len];
    var parent = assert.parent;
    if (!parent || !parent.length) continue;
    updateParent(parent, assert, len);
  }
  function updateParent(parents, assert, assertIndex) {
    for (var index = 0; index < parents.length; index++) {
      var _parent = parents[index];
      var parentIndex = assertMap.get(_parent.parentPath);
      if (parentIndex === undefined) {
        throw new Error(
          'update parent Index fail,parentPath:'
            .concat(_parent.parentPath, ',curPath:')
            .concat(assert.filePath, ',step:')
            .concat(printCallStack())
        );
      }
      _parent.index = parentIndex;
      updateParentDependence(
        asserts[parentIndex],
        assert.filePath,
        assertIndex
      );
    }
  }
  function updateParentDependence(
    parentAssert,
    childAssertFilePath,
    childAssertIndex
  ) {
    var deps = parentAssert.dependencies;
    var depsMap = parentAssert.dependenciesMap;
    if (!deps.length);
    var depIndex = depsMap.get(childAssertFilePath);
    if (depIndex === undefined) {
      // todo... add log
      return;
    }
    var dep = deps[depIndex];
    if (!dep) {
      // tree shake 掉了。 import引入但是没有使用
      // add log
      return;
    }
    dep.moduleIndex = childAssertIndex;
  }
}

function normalizeExtensions(extensions) {
  if (lodash.isArray(extensions)) return extensions.filter(Boolean);
  if (lodash.isString(extensions)) return [extensions];
  return [];
}
function normalizeFilter(extensions) {
  if (lodash.isArray(extensions)) return extensions.filter(Boolean);
  if (lodash.isString(extensions)) return [extensions];
  return [];
}
function normalizeOptions(options) {
  if (!options || !lodash.isObject(options)) return pffe_config;
  var inputFile = options.inputFile,
    outputFile = options.outputFile,
    extensions = options.extensions,
    filter = options.filter,
    treeshake = options.treeshake;
  if (!lodash.isString(inputFile)) {
    options.inputFile = normalizePath(getAbsolutePath(pffe_config.inputFile));
  } else {
    options.inputFile = normalizePath(getAbsolutePath(inputFile));
  }
  if (!lodash.isString(outputFile)) {
    options.outputFile = normalizePath(getAbsolutePath(pffe_config.outputFile));
  } else {
    options.outputFile = normalizePath(getAbsolutePath(outputFile));
  }
  if (extensions) {
    options.extensions = normalizeExtensions(extensions);
  }
  if (filter) {
    options.filter = normalizeFilter(filter);
  }
  if (!treeshake) {
    options.treeshake = pffe_config.treeshake;
  } else {
    options.treeshake = !!treeshake;
  }
  return options;
}

var baseType = [
  'any',
  'class',
  'literal',
  'library_ref',
  'semantic_not',
  'semantic_and'
];
var baseTypeMap = new Map();
baseType.forEach(function (type) {
  return baseTypeMap.set(type, type);
});

function ownKeys$1(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r &&
      (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })),
      t.push.apply(t, o);
  }
  return t;
}
function _objectSpread$1(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2
      ? ownKeys$1(Object(t), !0).forEach(function (r) {
          _defineProperty(e, r, t[r]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
      : ownKeys$1(Object(t)).forEach(function (r) {
          Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
  }
  return e;
}
function consumesTrue() {
  return true;
}
function consumesFalse() {
  return false;
}
var DEFAULT_VISITOR_NONE = {
  simple_and: consumesFalse,
  simple_not: consumesFalse,
  optional: consumesFalse,
  zero_or_more: consumesFalse,
  semantic_and: consumesFalse,
  semantic_not: consumesFalse,
  library_ref: function library_ref() {
    return false;
  },
  literal: function literal(node) {
    return node.value !== '';
  },
  class: consumesTrue,
  any: consumesTrue
};
function createVisitor(grammer) {
  var options =
    arguments.length > 1 && arguments[1] !== undefined
      ? arguments[1]
      : DEFAULT_VISITOR_NONE;
  var args =
    arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var consumes = peggy.compiler.visitor.build(options);
  return consumes(
    grammer,
    _objectSpread$1(
      _objectSpread$1({}, args),
      {},
      {
        visitor: consumes
      }
    )
  );
}

var slicedToArray = { exports: {} };

var arrayWithHoles = { exports: {} };

(function (module) {
  function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
  }
  (module.exports = _arrayWithHoles),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(arrayWithHoles);
getDefaultExportFromCjs(arrayWithHoles.exports);

var iterableToArrayLimit = { exports: {} };

(function (module) {
  function _iterableToArrayLimit(r, l) {
    var t =
      null == r
        ? null
        : ('undefined' != typeof Symbol && r[Symbol.iterator]) ||
          r['@@iterator'];
    if (null != t) {
      var e,
        n,
        i,
        u,
        a = [],
        f = !0,
        o = !1;
      try {
        if (((i = (t = t.call(r)).next), 0 === l)) {
          if (Object(t) !== t) return;
          f = !1;
        } else
          for (
            ;
            !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l);
            f = !0
          );
      } catch (r) {
        (o = !0), (n = r);
      } finally {
        try {
          if (
            !f &&
            null != t['return'] &&
            ((u = t['return']()), Object(u) !== u)
          )
            return;
        } finally {
          if (o) throw n;
        }
      }
      return a;
    }
  }
  (module.exports = _iterableToArrayLimit),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(iterableToArrayLimit);
getDefaultExportFromCjs(iterableToArrayLimit.exports);

var unsupportedIterableToArray = { exports: {} };

var arrayLikeToArray = { exports: {} };

(function (module) {
  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  (module.exports = _arrayLikeToArray),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(arrayLikeToArray);
getDefaultExportFromCjs(arrayLikeToArray.exports);

(function (module) {
  var arrayLikeToArray$1 = arrayLikeToArray.exports;
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ('string' == typeof r) return arrayLikeToArray$1(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return (
        'Object' === t && r.constructor && (t = r.constructor.name),
        'Map' === t || 'Set' === t
          ? Array.from(r)
          : 'Arguments' === t ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
          ? arrayLikeToArray$1(r, a)
          : void 0
      );
    }
  }
  (module.exports = _unsupportedIterableToArray),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(unsupportedIterableToArray);
getDefaultExportFromCjs(unsupportedIterableToArray.exports);

var nonIterableRest = { exports: {} };

(function (module) {
  function _nonIterableRest() {
    throw new TypeError(
      'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  (module.exports = _nonIterableRest),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(nonIterableRest);
getDefaultExportFromCjs(nonIterableRest.exports);

(function (module) {
  var arrayWithHoles$1 = arrayWithHoles.exports;
  var iterableToArrayLimit$1 = iterableToArrayLimit.exports;
  var unsupportedIterableToArray$1 = unsupportedIterableToArray.exports;
  var nonIterableRest$1 = nonIterableRest.exports;
  function _slicedToArray(r, e) {
    return (
      arrayWithHoles$1(r) ||
      iterableToArrayLimit$1(r, e) ||
      unsupportedIterableToArray$1(r, e) ||
      nonIterableRest$1()
    );
  }
  (module.exports = _slicedToArray),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(slicedToArray);
var _slicedToArray = getDefaultExportFromCjs(slicedToArray.exports);

var classCallCheck = { exports: {} };

(function (module) {
  function _classCallCheck(a, n) {
    if (!(a instanceof n))
      throw new TypeError('Cannot call a class as a function');
  }
  (module.exports = _classCallCheck),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(classCallCheck);
var _classCallCheck = getDefaultExportFromCjs(classCallCheck.exports);

var createClass = { exports: {} };

(function (module) {
  var toPropertyKey$1 = toPropertyKey.exports;
  function _defineProperties(e, r) {
    for (var t = 0; t < r.length; t++) {
      var o = r[t];
      (o.enumerable = o.enumerable || !1),
        (o.configurable = !0),
        'value' in o && (o.writable = !0),
        Object.defineProperty(e, toPropertyKey$1(o.key), o);
    }
  }
  function _createClass(e, r, t) {
    return (
      r && _defineProperties(e.prototype, r),
      t && _defineProperties(e, t),
      Object.defineProperty(e, 'prototype', {
        writable: !1
      }),
      e
    );
  }
  (module.exports = _createClass),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(createClass);
var _createClass = getDefaultExportFromCjs(createClass.exports);

function _createForOfIteratorHelper$2(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (!t) {
    if (
      Array.isArray(r) ||
      (t = _unsupportedIterableToArray$2(r)) ||
      (e && r && 'number' == typeof r.length)
    ) {
      t && (r = t);
      var _n = 0,
        F = function F() {};
      return {
        s: F,
        n: function n() {
          return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] };
        },
        e: function e(r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var o,
    a = !0,
    u = !1;
  return {
    s: function s() {
      t = t.call(r);
    },
    n: function n() {
      var r = t.next();
      return (a = r.done), r;
    },
    e: function e(r) {
      (u = !0), (o = r);
    },
    f: function f() {
      try {
        a || null == t['return'] || t['return']();
      } finally {
        if (u) throw o;
      }
    }
  };
}
function _unsupportedIterableToArray$2(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray$2(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ? _arrayLikeToArray$2(r, a)
        : void 0
    );
  }
}
function _arrayLikeToArray$2(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
var parseFiledList = ['expression', 'alternatives', 'elements'];
var parseFiledMap = new Map();
parseFiledList.forEach(function (field) {
  return parseFiledMap.set(field, field);
});
var ParseRuleTree = /*#__PURE__*/ (function () {
  function ParseRuleTree(assert, needCodeMap) {
    _classCallCheck(this, ParseRuleTree);
    this.dependenceMap = new Map();
    this.rules = [];
    this.ruleDependences = new Map();
    this.assert = assert;
    this.needCodeMap = needCodeMap;
  }
  return _createClass(ParseRuleTree, [
    {
      key: 'add',
      value: function add(rule) {
        if (!rule) return this;
        this.rules.push(rule);
        return this;
      }
    },
    {
      key: 'parse',
      value: function parse() {
        for (var index = 0; index < this.rules.length; index++) {
          var rule = this.rules[index];
          this.addNeedCodeMap(rule.name);
          var expression = rule.expression;
          if (!expression) {
            // 不存在的rule VisitorRule
            continue;
          }
          if (baseTypeMap.has(expression.type)) {
            continue;
          }
          this.parseRuleExpression(expression);
        }
      }
    },
    {
      key: 'parseTheRuleAccordingToField',
      value: function parseTheRuleAccordingToField(field, rule) {
        if (field === 'expression') {
          return this.parseRuleExpression(rule.expression);
        }
      }
    },
    {
      key: 'parseRuleElements',
      value: function parseRuleElements(elements) {
        for (var index = 0; index < elements.length; index++) {
          var element = elements[index];
          if (element.type === 'rule_ref') {
            if (this.dependenceMap.has(element.name)) {
              continue;
            }
            this.dependenceMap.set(element.name, element.name);
            this.checkRuleType(element.name);
            continue;
          }
          // if (!has(element, 'expression')) {
          //   // 1. base type rule 2. catch rule 3. null rule
          //   continue;
          // }
          // this.classificationAnalysis((element as ast.Labeled).expression);
          this.classificationAnalysis(element);
        }
      }
    },
    {
      key: 'parseRuleAlternatives',
      value: function parseRuleAlternatives(alternatives) {
        for (var index = 0; index < alternatives.length; index++) {
          var alternative = alternatives[index];
          if (alternative.type === 'rule_ref') {
            if (this.dependenceMap.has(alternative.name)) continue;
            this.dependenceMap.set(alternative.name, alternative.name);
            this.checkRuleType(alternative.name);
            continue;
          }
          // if (!has(alternative, 'expression')) {
          //   // rule code | other
          //   continue;
          // }
          // this.classificationAnalysis((alternative as ast.Action).expression);
          this.classificationAnalysis(alternative);
        }
      }
    },
    {
      key: 'classificationAnalysis',
      value: function classificationAnalysis(rule) {
        if (rule.type === 'rule_ref') {
          if (this.dependenceMap.has(rule.name)) return false;
          this.dependenceMap.set(rule.name, rule.name);
          this.checkRuleType(rule.name);
          return true;
        }
        if (lodash.has(rule, 'expression')) {
          // ast.Action | ast.Labeled | ast.Prefixed | ast.primary? | ast.Repeated | ast.Suffixed
          return this.parseRuleExpression(rule.expression);
        }
        // ast.Choice
        if (lodash.has(rule, 'alternatives')) {
          return this.parseRuleAlternatives(rule.alternatives);
        }
        // ast.Sequence
        if (lodash.has(rule, 'elements')) {
          return this.parseRuleElements(rule.elements);
        }
      }
    },
    {
      key: 'parseRuleExpression',
      value: function parseRuleExpression(expression) {
        if (expression.type === 'rule_ref') {
          if (this.dependenceMap.has(expression.name)) return false;
          this.dependenceMap.set(expression.name, expression.name);
          this.checkRuleType(expression.name);
          return true;
        }
        this.classificationAnalysis(expression);
      }
      /**
       * 1. 检查依赖的rule是否是一个复合规则rule
       * 2. 将rule加入到needCodeMap中
       */
    },
    {
      key: 'checkRuleType',
      value: function checkRuleType(ruleName) {
        this.handleFindRuleData(
          this.findRule(ruleName),
          function handleMap(ruleMap) {
            /**
             * 1. 没有找到
             *    eg:
             *      test = test1111
             *    但是 test1111 rule没有定义，并且没有import引入
             *
             * 2. importDepNeedCodeMap下的
             */
            if (!ruleMap.size) return false;
            var _iterator = _createForOfIteratorHelper$2(ruleMap),
              _step;
            try {
              for (_iterator.s(); !(_step = _iterator.n()).done; ) {
                var _step$value = _slicedToArray(_step.value, 2),
                  _ruleName = _step$value[0],
                  value = _step$value[1];
                if (this.needCodeMap.has(_ruleName)) {
                  // import的文件的方法和当前文件的方法冲突 ｜ dependence下引入重复的rule
                  // todo... 后期加上路径提示
                  console.warn(
                    'The method of the imported file conflicts with the current file,rule name:'.concat(
                      _ruleName
                    )
                  );
                  continue;
                }
                this.needCodeMap.set(_ruleName, value);
              }
            } catch (err) {
              _iterator.e(err);
            } finally {
              _iterator.f();
            }
          },
          function handleRule(ruleInfo) {
            if (ruleInfo.isBaseType) {
              this.needCodeMap.set(ruleInfo.ruleName, ruleInfo);
              return false;
            }
            var rules = this.assert.grammer.rules;
            var rule = rules
              .filter(function (rule) {
                return rule.name === ruleInfo.ruleName;
              })
              .pop();
            if (!rule) {
              return false;
            }
            this.rules.push(rule);
          }
        );
      }
    },
    {
      key: 'findRule',
      value: function findRule(ruleName) {
        var ruleCode = this.assert.ruleCode;
        var importDepNeedCodeMap = this.assert.importDepNeedCodeMap;
        var map = new Map();
        if (ruleCode) {
          var rule = ruleCode.get(ruleName);
          if (rule) {
            return rule;
          }
        }
        // 正常的graphQueue 排序.
        if (importDepNeedCodeMap) {
          var ruleInfo = importDepNeedCodeMap.get(ruleName);
          if (ruleInfo) {
            return ruleInfo;
          }
        }
        return map;
      }
      // findRule方法的数据处理方法
    },
    {
      key: 'handleFindRuleData',
      value: function handleFindRuleData(data, mapHandler, ruleHandler) {
        if (data instanceof Map) {
          mapHandler && mapHandler.call(this, data);
          return true;
        }
        ruleHandler && ruleHandler.call(this, data);
      }
    },
    {
      key: 'addNeedCodeMap',
      value: function addNeedCodeMap(ruleName) {
        if (this.needCodeMap.has(ruleName)) return false;
        this.handleFindRuleData(
          this.findRule(ruleName),
          function mapHandler(data) {
            if (!data.size) return false;
            var _iterator2 = _createForOfIteratorHelper$2(data),
              _step2;
            try {
              for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
                var _step2$value = _slicedToArray(_step2.value, 2),
                  _ruleName2 = _step2$value[0],
                  value = _step2$value[1];
                this.needCodeMap.set(_ruleName2, value);
              }
            } catch (err) {
              _iterator2.e(err);
            } finally {
              _iterator2.f();
            }
          },
          function ruleHandler(data) {
            this.needCodeMap.set(data.ruleName, data);
          }
        );
      }
    }
  ]);
})();

function _createForOfIteratorHelper$1(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (!t) {
    if (
      Array.isArray(r) ||
      (t = _unsupportedIterableToArray$1(r)) ||
      (e && r && 'number' == typeof r.length)
    ) {
      t && (r = t);
      var _n = 0,
        F = function F() {};
      return {
        s: F,
        n: function n() {
          return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] };
        },
        e: function e(r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var o,
    a = !0,
    u = !1;
  return {
    s: function s() {
      t = t.call(r);
    },
    n: function n() {
      var r = t.next();
      return (a = r.done), r;
    },
    e: function e(r) {
      (u = !0), (o = r);
    },
    f: function f() {
      try {
        a || null == t['return'] || t['return']();
      } finally {
        if (u) throw o;
      }
    }
  };
}
function _unsupportedIterableToArray$1(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray$1(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ? _arrayLikeToArray$1(r, a)
        : void 0
    );
  }
}
function _arrayLikeToArray$1(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function translate(graph) {
  // debugger;
  for (var index = graph.length - 1; index >= 0; index--) {
    var assert = graph[index];
    fetchParentDependenceCode(assert, graph);
  }
  return graph;
}
function updateImportDepNeedCodeMap(leftCodeMap, rightCodeMap) {
  if (!rightCodeMap.size) return false;
  var _iterator = _createForOfIteratorHelper$1(rightCodeMap),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var _step$value = _slicedToArray(_step.value, 2),
        key = _step$value[0],
        value = _step$value[1];
      leftCodeMap.set(key, value);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return leftCodeMap;
}
function fetchParentDependenceCode(assert, graph) {
  var code = '';
  if (!assert.parent) return code;
  var parents = assert.parent;
  if (!parents || !parents.length) return;
  // for (let index = 0; index < parents.length; index++) {
  for (var index = parents.length - 1; index >= 0; index--) {
    var parentInfo = parents[index];
    // parseParent(parentInfo);
    var _parseParentImportFie = parseParentImportField(parentInfo);
    _parseParentImportFie.needCode;
    var importDepNeedCodeMap = _parseParentImportFie.importDepNeedCodeMap;
    updateParentNeedCode(importDepNeedCodeMap, parentInfo);
  }
  function updateParentNeedCode(importDepNeedCodeMap, parentInfo) {
    var findParentAssert = graph[parentInfo.index];
    if (!findParentAssert) {
      throw new Error(
        'In graph, the parent graph is not found '.concat(printCallStack())
      );
    }
    if (!findParentAssert.importDepNeedCodeMap) {
      findParentAssert.importDepNeedCodeMap = new Map();
    }
    updateImportDepNeedCodeMap(
      findParentAssert.importDepNeedCodeMap,
      importDepNeedCodeMap
    );
  }
  function parseParentImportField(parent) {
    var needCode = '';
    var importDepNeedCodeMap = new Map();
    var parentImport = parent['import'];
    for (var _index = 0; _index < parentImport.length; _index++) {
      var pIm = parentImport[_index];
      var needCodeMap = new Map();
      if (pIm.type === exports.DependenceWhatType.DEFAULT) {
        // 暂不支持default引入。 eg: import test from './test.pffe'
        continue;
      }
      if (pIm.type === exports.DependenceWhatType.BINDING) {
        if (!assert.ruleCode) continue;
        var content = assert.ruleCode.get(pIm.binding);
        // github.com/srTobi
        if (!content) continue;
        needCode += content.code;
        needCodeMap.set(content.ruleName, content);
        if (content.isBaseType) {
          importDepNeedCodeMap.set(pIm.binding, needCodeMap);
          continue;
        }
        parseRuleDependence(assert, pIm.binding, needCodeMap);
        importDepNeedCodeMap.set(pIm.binding, needCodeMap);
      }
    }
    // if (assert.dependencies) {
    //   // todo...
    // }
    return {
      needCode: needCode,
      importDepNeedCodeMap: importDepNeedCodeMap
    };
  }
}
// 解析rule依赖的代码
function parseRuleDependence(assert, ruleName, needCodeMap) {
  var rules = assert.grammer.rules;
  if (!rules || !rules.length) return '';
  var ruleInfo = rules
    .filter(function (rule) {
      return rule.name === ruleName;
    })
    .pop();
  if (!ruleInfo) return '';
  new ParseRuleTree(assert, needCodeMap).add(ruleInfo).parse();
}

function _createForOfIteratorHelper(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (!t) {
    if (
      Array.isArray(r) ||
      (t = _unsupportedIterableToArray(r)) ||
      (e && r && 'number' == typeof r.length)
    ) {
      t && (r = t);
      var _n = 0,
        F = function F() {};
      return {
        s: F,
        n: function n() {
          return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] };
        },
        e: function e(r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var o,
    a = !0,
    u = !1;
  return {
    s: function s() {
      t = t.call(r);
    },
    n: function n() {
      var r = t.next();
      return (a = r.done), r;
    },
    e: function e(r) {
      (u = !0), (o = r);
    },
    f: function f() {
      try {
        a || null == t['return'] || t['return']();
      } finally {
        if (u) throw o;
      }
    }
  };
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ? _arrayLikeToArray(r, a)
        : void 0
    );
  }
}
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function seal(graph, options) {
  // debugger;
  var outputFile = options.outputFile;
  var assert = graph[0];
  var importCode = assert.importDepNeedCodeMap;
  deleteImport(assert);
  if (!importCode || !importCode.size) {
    write(assert.code, outputFile);
    return true;
  }
  mergeCode(assert);
  write(assert.code, outputFile);
}
function deleteImport(assert) {
  // const dependence = assert.dependencies;
  // tip: 使用原始的grammer.imports. 因为dependencies可能被tree shake.
  var imports = assert.grammer.imports;
  var code = assert.code;
  if (!imports || !imports.length) return true;
  // tip: 理论上，所有的import都在最顶层
  var offset = imports.slice(-1).pop().location.end.offset;
  assert.code = code.slice(offset);
}
function write(code, outputFile) {
  cleanResource(outputFile);
  var filename = outputFile.split('/').pop();
  var dir = outputFile.split('/').slice(0, -1).join('/');
  writeFileSync(dir, filename, code);
}
function mergeCode(assert) {
  var importCode = assert.importDepNeedCodeMap;
  var ruleCode = assert.ruleCode;
  var codeMap = new Map();
  var _iterator = _createForOfIteratorHelper(importCode),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var _step$value = _slicedToArray(_step.value, 2),
        key = _step$value[0],
        value = _step$value[1];
      if (ruleCode !== null && ruleCode !== void 0 && ruleCode.has(key)) {
        continue;
      }
      getDepRules(value);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  function getDepRules(ruleMap) {
    if (!ruleMap) return;
    var _iterator2 = _createForOfIteratorHelper(ruleMap),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
        var _step2$value = _slicedToArray(_step2.value, 2),
          key = _step2$value[0],
          value = _step2$value[1];
        if (ruleCode !== null && ruleCode !== void 0 && ruleCode.has(key)) {
          continue;
        }
        if (codeMap.has(key)) {
          continue;
        }
        codeMap.set(key, value);
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
  }
  if (!codeMap.size) return true;
  var code = assert.code;
  var _iterator3 = _createForOfIteratorHelper(codeMap),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
      var _step3$value = _slicedToArray(_step3.value, 2),
        _key = _step3$value[0],
        _value = _step3$value[1];
      var _ref = _value || {},
        fragmentCode = _ref.code;
      if (!fragmentCode) continue;
      code += '\n' + fragmentCode;
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  assert.code = code;
}

function treeshakeImport(importFieldMap, dependencies) {
  var deps = [];
  var depMap = new Map();
  if (!dependencies.length)
    return {
      deps: deps,
      depMap: depMap
    };
  for (var len = dependencies.length - 1; len >= 0; len--) {
    var dep = dependencies[len];
    var what = dep.what;
    var whatMap = dep.whatMap;
    if (!what || !what.length) {
      removeImport(len);
      continue;
    }
    traverseWhat(what, whatMap);
    if (!what || !what.length) {
      removeImport(len);
      continue;
    }
    depMap.set(dep.moduleAbsolutePath, deps.length);
    deps.push(dep);
  }
  function removeImport(index) {
    dependencies.splice(index, 1);
  }
  function traverseWhat(whats, whatMap) {
    for (var _len = whats.length - 1; _len >= 0; _len--) {
      var _what = whats[_len];
      var whatName = _what.binding;
      if (!importFieldMap.has(whatName) || !importFieldMap.get(whatName)) {
        whats.splice(_len, 1);
        whatMap['delete'](whatName);
      }
    }
    return whats;
  }
  return {
    deps: deps,
    depMap: depMap
  };
}

function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r &&
      (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })),
      t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2
      ? ownKeys(Object(t), !0).forEach(function (r) {
          _defineProperty(e, r, t[r]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
      : ownKeys(Object(t)).forEach(function (r) {
          Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
  }
  return e;
}
var ID = 0;
exports.DependenceWhatType = void 0;
(function (DependenceWhatType) {
  DependenceWhatType['DEFAULT'] = 'default';
  DependenceWhatType['BINDING'] = 'binding';
})(exports.DependenceWhatType || (exports.DependenceWhatType = {}));
function isBaseType(type) {
  if (!type) return false;
  return !!baseTypeMap.has(type);
}
/**
 * @param modulePath 引入的模块路径
 * @param filePath 当前文件的路径
 * @returns 模块的绝对路径
 */
function createModuleAbsolutePath(modulePath, filePath) {
  if (path$2.isAbsolute(modulePath)) return modulePath;
  var dirname = path__default['default'].dirname(filePath);
  return getAbsolutePath(path__default['default'].resolve(dirname, modulePath));
}
function createGrammer(code, filePath) {
  try {
    var grammer = peggy.parser.parse(code, {
      grammarSource: filePath,
      reservedWords: peggy.RESERVED_WORDS.slice()
    });
    return grammer;
  } catch (error) {
    throw new Error(
      'parse file fail: path: '.concat(filePath, ', error:').concat(error)
    );
  }
}
function traverse(filePath, code, options, args) {
  var grammer = createGrammer(code, filePath);
  createVisitor(grammer, options, args);
  return grammer;
}
function updateDependenceWhat(dep, newWhats) {
  var what = dep.what;
  var whatMap = dep.whatMap;
  if (!newWhats.length) return false;
  for (var index = 0; index < newWhats.length; index++) {
    var newWhat = newWhats[index];
    var binding = newWhat.binding,
      type = newWhat.type;
    if (!whatMap.has(binding)) {
      whatMap.set(binding, [type]);
      what.push(newWhat);
      return;
    }
    diffWhat(newWhat);
  }
  function diffWhat(newWhat) {
    var binding = newWhat.binding,
      type = newWhat.type;
    var findWhat = whatMap.get(binding);
    if (findWhat.indexOf(type) > -1) return false;
    findWhat.push(type);
    what.push(newWhat);
  }
  return dep;
}
function createDependenceWhat(what) {
  var whatMap = new Map();
  if (!what) return whatMap;
  for (var index = 0; index < what.length; index++) {
    var _what$index = what[index],
      binding = _what$index.binding,
      type = _what$index.type;
    var whatType =
      type === 'import_binding_default'
        ? exports.DependenceWhatType.DEFAULT
        : exports.DependenceWhatType.BINDING;
    if (whatMap.has(binding)) {
      var whatTypes = whatMap.get(binding);
      whatTypes.push(whatType);
      whatMap.set(binding, Array.from(new Set(whatTypes)));
    } else {
      whatMap.set(binding, [whatType]);
    }
  }
  return whatMap;
}
function createAssert(assertPath, enterFile, parent, args) {
  if (!assertPath) {
    assertPath = process.cwd();
  }
  var dependencies = [];
  var dependenciesMap = new Map();
  var ruleCode = new Map();
  // const absolutepath = getAbsolutePath(enterFile);
  var absolutepath = createModuleAbsolutePath(enterFile, assertPath);
  var ruleMap = new Map();
  var importFieldMap = new Map();
  var code = fs.readFileSync(absolutepath, {
    encoding: 'utf-8'
  });
  var ruleVisitor = {
    initializer: initializer,
    grammar_import: grammar_import,
    rule: rule,
    rule_ref: rule_ref,
    action: action
  };
  var params = _objectSpread(
    _objectSpread({}, args),
    {},
    {
      content: code
    }
  );
  var grammer = traverse(absolutepath, code, ruleVisitor, params);
  function initializer(source, args) {
    source.code;
    // const codeGraph = parserJsCode(code);
    // source.codeGraph = codeGraph;
    // todo... 解析全局js. 创建函数graph
    return source;
  }
  function action(source, args) {
    var visitor = args.visitor;
    var code = source.code;
    extraSopeCode(code);
    // parserJsCode(extraCode);
    // todo... 解析root rule的js代码。找到依赖的js方法
    visitor(source.expression, args);
    return source;
  }
  // eslint-disable-next-line camelcase
  function rule_ref(_ref, args) {
    var name = _ref.name;
    var rootRuleName = args.rootRuleName,
      rootRuleDependenceMap = args.rootRuleDependenceMap;
    if (rootRuleName) {
      rootRuleDependenceMap.set(name, name);
    }
    if (!importFieldMap.has(name)) {
      return;
    }
    importFieldMap.set(name, true);
  }
  // eslint-disable-next-line camelcase
  function grammar_import(source) {
    var from = source.from,
      location = source.location,
      what = source.what;
    var moduleAbsolutePath = createModuleAbsolutePath(
      from.module,
      absolutepath
    );
    var existIndex = -1;
    var normalizeWhat = what.map(function (meta) {
      var type =
        meta.type === 'import_binding_default'
          ? exports.DependenceWhatType.DEFAULT
          : exports.DependenceWhatType.BINDING;
      // importFieldMap.set(meta.binding, { path: moduleAbsolutePath });
      importFieldMap.set(meta.binding, false);
      return {
        binding: meta.binding,
        type: type
      };
    });
    if (
      (existIndex = dependenciesMap.get(moduleAbsolutePath)) > -1 &&
      existIndex !== undefined
    ) {
      var existDep = dependencies[existIndex];
      updateDependenceWhat(existDep, normalizeWhat);
      return source;
    }
    var dep = {
      id: ID++,
      modulePath: from.module,
      moduleAbsolutePath: moduleAbsolutePath,
      // path: enterFile,
      path: absolutepath,
      location: {
        start: location.start,
        end: location.end
      },
      whatMap: createDependenceWhat(what),
      what: normalizeWhat
    };
    dependencies.push(dep);
    dependenciesMap.set(moduleAbsolutePath, dependencies.length - 1);
  }
  function rule(source, args) {
    var content = args.content,
      visitor = args.visitor;
    ruleMap.set(source.name, {});
    var depMap = new Map();
    source.dependenceRule = depMap;
    var location = source.location;
    var code = content.slice(location.start.offset, location.end.offset);
    source.code = code;
    var type = lodash.get(source, 'expression.type', '');
    source.isBaseType = isBaseType(type);
    ruleCode.set(source.name, {
      code: code,
      isBaseType: source.isBaseType,
      ruleName: source.name,
      dependenceRule: depMap
    });
    visitor(
      source.expression,
      _objectSpread(
        _objectSpread({}, args),
        {},
        {
          rootRuleName: source.name,
          rootRuleDependenceMap: depMap
        }
      )
    );
    return source;
  }
  var _treeshakeImport = treeshakeImport(importFieldMap, dependencies),
    deps = _treeshakeImport.deps,
    depMap = _treeshakeImport.depMap;
  return {
    dependencies: deps,
    dependenciesMap: depMap,
    code: code,
    grammer: grammer,
    parent: parent ? [parent] : null,
    filePath: absolutepath,
    path: enterFile,
    ruleCode: ruleCode
  };
}
function createGraph(enterFile) {
  var mainAsserts = createAssert(undefined, enterFile, null);
  var graphQueue = [mainAsserts];
  var queueMap = new Map();
  queueMap.set(mainAsserts.filePath, {
    index: 0
  });
  function recursionDependence(dependence, assert, index) {
    var updateQueue = true;
    var depPath = createModuleAbsolutePath(
      dependence.modulePath,
      dependence.path
    );
    var existGraphInfo;
    if ((existGraphInfo = queueMap.get(depPath))) {
      // 存在graph
      var findAssert = graphQueue[existGraphInfo.index];
      if (!findAssert.parent) {
        findAssert.parent = [];
      }
      findAssert.parent.push(
        _defineProperty(
          {
            index: index,
            parentPath: assert.filePath,
            import: dependence.what
          },
          depPath,
          dependence.what
        )
      );
      updateQueue = false;
    }
    if (!assert.mapping) {
      assert.mapping = new Map();
    }
    if (assert.mapping.has(depPath)) {
      var moduleInfo = assert.mapping.get(depPath);
      if (!moduleInfo) return undefined;
      var mWhat = moduleInfo.what;
      if (!lodash.isArray(mWhat)) {
        moduleInfo.what = [];
      }
      if (!dependence.what || !dependence.what.length) return undefined;
      moduleInfo.what = mergeWhat(mWhat, dependence.what);
      return undefined;
    }
    assert.mapping.set(depPath, {
      modulePath: dependence.modulePath,
      what: dependence.what
    });
    var childAssert = createAssert(
      assert.filePath,
      dependence.modulePath,
      _defineProperty(
        {
          index: index,
          import: dependence.what,
          parentPath: graphQueue[index].filePath
        },
        depPath,
        dependence.what
      )
    );
    return {
      assert: childAssert,
      updateQueue: updateQueue
    };
  }
  var _loop = function _loop(index) {
    var assert = graphQueue[index];
    var dependenceAssert = [];
    assert.dependencies.forEach(function (dependence) {
      var depAssert = recursionDependence(dependence, assert, index);
      if (depAssert) {
        dependenceAssert.push(depAssert);
      }
    });
    if (!dependenceAssert.length) return 1; // continue
    for (var _index = 0; _index < dependenceAssert.length; _index++) {
      var assertInfo = dependenceAssert[_index];
      var depAssert = assertInfo.assert,
        updateQueue = assertInfo.updateQueue;
      updateParentInfo(depAssert, graphQueue.length - 1, graphQueue);
      if (updateQueue) {
        graphQueue.push(depAssert);
        queueMap.set(depAssert.filePath, {
          index: graphQueue.length - 1
        });
      }
    }
  };
  for (var index = 0; index < graphQueue.length; index++) {
    if (_loop(index)) continue;
  }
  return graphQueue;
}
function updateParentInfo(assert, curIndex, graphQueue) {
  if (!assert.parent) return false;
  var parents = assert.parent;
  if (!lodash.isArray(parents) || !parents.length) return;
  for (var index = 0; index < parents.length; index++) {
    var parentInfo = parents[index];
    var parentAssert = graphQueue[parentInfo.index];
    if (!parentAssert) {
      console.warn(
        'The parent node was not found,curPath:'.concat(assert.filePath)
      );
    }
    var parentDep = parentAssert.dependencies;
    for (var _index2 = 0; _index2 < parentDep.length; _index2++) {
      var dep = parentDep[_index2];
      if (dep.moduleAbsolutePath === assert.filePath) {
        dep.moduleIndex = curIndex;
      }
    }
  }
}
function pffe(enterOptions) {
  var options = normalizeOptions(enterOptions);
  var inputFile = options.inputFile;
  var graph = createGraph(inputFile);
  var bundle = translate(sortGraph(graph));
  seal(bundle, options);
  console.log('executed successfully!!');
}
// export default pffe;
module.exports = pffe;

exports.traverse = traverse;

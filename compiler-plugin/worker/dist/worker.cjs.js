'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var require$$1$2 = require('lodash');
var require$$1 = require('path');
var require$$0 = require('fs');
var require$$0$1 = require('os');
var require$$1$1 = require('tty');
var require$$0$2 = require('@rollup/pluginutils');

function _interopDefaultLegacy(e) {
  return e && typeof e === 'object' && 'default' in e ? e : { default: e };
}

var require$$1__default$2 = /*#__PURE__*/ _interopDefaultLegacy(require$$1$2);
var require$$1__default = /*#__PURE__*/ _interopDefaultLegacy(require$$1);
var require$$0__default = /*#__PURE__*/ _interopDefaultLegacy(require$$0);
var require$$0__default$1 = /*#__PURE__*/ _interopDefaultLegacy(require$$0$1);
var require$$1__default$1 = /*#__PURE__*/ _interopDefaultLegacy(require$$1$1);
var require$$0__default$2 = /*#__PURE__*/ _interopDefaultLegacy(require$$0$2);

function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c),
      u = i.value;
  } catch (n) {
    return void e(n);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function () {
    var t = this,
      e = arguments;
    return new Promise(function (r, o) {
      var a = n.apply(t, e);
      function _next(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, 'next', n);
      }
      function _throw(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, 'throw', n);
      }
      _next(void 0);
    });
  };
}

var commonjsGlobal =
  typeof globalThis !== 'undefined'
    ? globalThis
    : typeof window !== 'undefined'
    ? window
    : typeof global !== 'undefined'
    ? global
    : typeof self !== 'undefined'
    ? self
    : {};

function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default')
    ? x['default']
    : x;
}

var regeneratorRuntime$1 = { exports: {} };

var OverloadYield = { exports: {} };

(function (module) {
  function _OverloadYield(e, d) {
    (this.v = e), (this.k = d);
  }
  (module.exports = _OverloadYield),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(OverloadYield);
getDefaultExportFromCjs(OverloadYield.exports);

var regenerator$1 = { exports: {} };

var regeneratorDefine = { exports: {} };

(function (module) {
  function _regeneratorDefine(e, r, n, t) {
    var i = Object.defineProperty;
    try {
      i({}, '', {});
    } catch (e) {
      i = 0;
    }
    (module.exports = _regeneratorDefine =
      function regeneratorDefine(e, r, n, t) {
        function o(r, n) {
          _regeneratorDefine(e, r, function (e) {
            return this._invoke(r, n, e);
          });
        }
        r
          ? i
            ? i(e, r, {
                value: n,
                enumerable: !t,
                configurable: !t,
                writable: !t
              })
            : (e[r] = n)
          : (o('next', 0), o('throw', 1), o('return', 2));
      }),
      (module.exports.__esModule = true),
      (module.exports['default'] = module.exports),
      _regeneratorDefine(e, r, n, t);
  }
  (module.exports = _regeneratorDefine),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(regeneratorDefine);
getDefaultExportFromCjs(regeneratorDefine.exports);

(function (module) {
  var regeneratorDefine$1 = regeneratorDefine.exports;
  function _regenerator() {
    /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
    var e,
      t,
      r = 'function' == typeof Symbol ? Symbol : {},
      n = r.iterator || '@@iterator',
      o = r.toStringTag || '@@toStringTag';
    function i(r, n, o, i) {
      var c = n && n.prototype instanceof Generator ? n : Generator,
        u = Object.create(c.prototype);
      return (
        regeneratorDefine$1(
          u,
          '_invoke',
          (function (r, n, o) {
            var i,
              c,
              u,
              f = 0,
              p = o || [],
              y = !1,
              G = {
                p: 0,
                n: 0,
                v: e,
                a: d,
                f: d.bind(e, 4),
                d: function d(t, r) {
                  return (i = t), (c = 0), (u = e), (G.n = r), a;
                }
              };
            function d(r, n) {
              for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) {
                var o,
                  i = p[t],
                  d = G.p,
                  l = i[2];
                r > 3
                  ? (o = l === n) &&
                    ((u = i[(c = i[4]) ? 5 : ((c = 3), 3)]), (i[4] = i[5] = e))
                  : i[0] <= d &&
                    ((o = r < 2 && d < i[1])
                      ? ((c = 0), (G.v = n), (G.n = i[1]))
                      : d < l &&
                        (o = r < 3 || i[0] > n || n > l) &&
                        ((i[4] = r), (i[5] = n), (G.n = l), (c = 0)));
              }
              if (o || r > 1) return a;
              throw ((y = !0), n);
            }
            return function (o, p, l) {
              if (f > 1) throw TypeError('Generator is already running');
              for (
                y && 1 === p && d(p, l), c = p, u = l;
                (t = c < 2 ? e : u) || !y;

              ) {
                i ||
                  (c
                    ? c < 3
                      ? (c > 1 && (G.n = -1), d(c, u))
                      : (G.n = u)
                    : (G.v = u));
                try {
                  if (((f = 2), i)) {
                    if ((c || (o = 'next'), (t = i[o]))) {
                      if (!(t = t.call(i, u)))
                        throw TypeError('iterator result is not an object');
                      if (!t.done) return t;
                      (u = t.value), c < 2 && (c = 0);
                    } else
                      1 === c && (t = i['return']) && t.call(i),
                        c < 2 &&
                          ((u = TypeError(
                            "The iterator does not provide a '" + o + "' method"
                          )),
                          (c = 1));
                    i = e;
                  } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a)
                    break;
                } catch (t) {
                  (i = e), (c = 1), (u = t);
                } finally {
                  f = 1;
                }
              }
              return {
                value: t,
                done: y
              };
            };
          })(r, o, i),
          !0
        ),
        u
      );
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n]
        ? t(t([][n]()))
        : (regeneratorDefine$1((t = {}), n, function () {
            return this;
          }),
          t),
      u =
        (GeneratorFunctionPrototype.prototype =
        Generator.prototype =
          Object.create(c));
    function f(e) {
      return (
        Object.setPrototypeOf
          ? Object.setPrototypeOf(e, GeneratorFunctionPrototype)
          : ((e.__proto__ = GeneratorFunctionPrototype),
            regeneratorDefine$1(e, o, 'GeneratorFunction')),
        (e.prototype = Object.create(u)),
        e
      );
    }
    return (
      (GeneratorFunction.prototype = GeneratorFunctionPrototype),
      regeneratorDefine$1(u, 'constructor', GeneratorFunctionPrototype),
      regeneratorDefine$1(
        GeneratorFunctionPrototype,
        'constructor',
        GeneratorFunction
      ),
      (GeneratorFunction.displayName = 'GeneratorFunction'),
      regeneratorDefine$1(GeneratorFunctionPrototype, o, 'GeneratorFunction'),
      regeneratorDefine$1(u),
      regeneratorDefine$1(u, o, 'Generator'),
      regeneratorDefine$1(u, n, function () {
        return this;
      }),
      regeneratorDefine$1(u, 'toString', function () {
        return '[object Generator]';
      }),
      ((module.exports = _regenerator =
        function _regenerator() {
          return {
            w: i,
            m: f
          };
        }),
      (module.exports.__esModule = true),
      (module.exports['default'] = module.exports))()
    );
  }
  (module.exports = _regenerator),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(regenerator$1);
getDefaultExportFromCjs(regenerator$1.exports);

var regeneratorAsync = { exports: {} };

var regeneratorAsyncGen = { exports: {} };

var regeneratorAsyncIterator = { exports: {} };

(function (module) {
  var OverloadYield$1 = OverloadYield.exports;
  var regeneratorDefine$1 = regeneratorDefine.exports;
  function AsyncIterator(t, e) {
    function n(r, o, i, f) {
      try {
        var c = t[r](o),
          u = c.value;
        return u instanceof OverloadYield$1
          ? e.resolve(u.v).then(
              function (t) {
                n('next', t, i, f);
              },
              function (t) {
                n('throw', t, i, f);
              }
            )
          : e.resolve(u).then(
              function (t) {
                (c.value = t), i(c);
              },
              function (t) {
                return n('throw', t, i, f);
              }
            );
      } catch (t) {
        f(t);
      }
    }
    var r;
    this.next ||
      (regeneratorDefine$1(AsyncIterator.prototype),
      regeneratorDefine$1(
        AsyncIterator.prototype,
        ('function' == typeof Symbol && Symbol.asyncIterator) ||
          '@asyncIterator',
        function () {
          return this;
        }
      )),
      regeneratorDefine$1(
        this,
        '_invoke',
        function (t, o, i) {
          function f() {
            return new e(function (e, r) {
              n(t, i, e, r);
            });
          }
          return (r = r ? r.then(f, f) : f());
        },
        !0
      );
  }
  (module.exports = AsyncIterator),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(regeneratorAsyncIterator);
getDefaultExportFromCjs(regeneratorAsyncIterator.exports);

(function (module) {
  var regenerator = regenerator$1.exports;
  var regeneratorAsyncIterator$1 = regeneratorAsyncIterator.exports;
  function _regeneratorAsyncGen(r, e, t, o, n) {
    return new regeneratorAsyncIterator$1(
      regenerator().w(r, e, t, o),
      n || Promise
    );
  }
  (module.exports = _regeneratorAsyncGen),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(regeneratorAsyncGen);
getDefaultExportFromCjs(regeneratorAsyncGen.exports);

(function (module) {
  var regeneratorAsyncGen$1 = regeneratorAsyncGen.exports;
  function _regeneratorAsync(n, e, r, t, o) {
    var a = regeneratorAsyncGen$1(n, e, r, t, o);
    return a.next().then(function (n) {
      return n.done ? n.value : a.next();
    });
  }
  (module.exports = _regeneratorAsync),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(regeneratorAsync);
getDefaultExportFromCjs(regeneratorAsync.exports);

var regeneratorKeys = { exports: {} };

(function (module) {
  function _regeneratorKeys(e) {
    var n = Object(e),
      r = [];
    for (var t in n) r.unshift(t);
    return function e() {
      for (; r.length; )
        if ((t = r.pop()) in n) return (e.value = t), (e.done = !1), e;
      return (e.done = !0), e;
    };
  }
  (module.exports = _regeneratorKeys),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(regeneratorKeys);
getDefaultExportFromCjs(regeneratorKeys.exports);

var regeneratorValues = { exports: {} };

var _typeof$1 = { exports: {} };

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
})(_typeof$1);
getDefaultExportFromCjs(_typeof$1.exports);

(function (module) {
  var _typeof = _typeof$1.exports['default'];
  function _regeneratorValues(e) {
    if (null != e) {
      var t =
          e[('function' == typeof Symbol && Symbol.iterator) || '@@iterator'],
        r = 0;
      if (t) return t.call(e);
      if ('function' == typeof e.next) return e;
      if (!isNaN(e.length))
        return {
          next: function next() {
            return (
              e && r >= e.length && (e = void 0),
              {
                value: e && e[r++],
                done: !e
              }
            );
          }
        };
    }
    throw new TypeError(_typeof(e) + ' is not iterable');
  }
  (module.exports = _regeneratorValues),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(regeneratorValues);
getDefaultExportFromCjs(regeneratorValues.exports);

(function (module) {
  var OverloadYield$1 = OverloadYield.exports;
  var regenerator = regenerator$1.exports;
  var regeneratorAsync$1 = regeneratorAsync.exports;
  var regeneratorAsyncGen$1 = regeneratorAsyncGen.exports;
  var regeneratorAsyncIterator$1 = regeneratorAsyncIterator.exports;
  var regeneratorKeys$1 = regeneratorKeys.exports;
  var regeneratorValues$1 = regeneratorValues.exports;
  function _regeneratorRuntime() {
    var r = regenerator(),
      e = r.m(_regeneratorRuntime),
      t = (Object.getPrototypeOf ? Object.getPrototypeOf(e) : e.__proto__)
        .constructor;
    function n(r) {
      var e = 'function' == typeof r && r.constructor;
      return (
        !!e && (e === t || 'GeneratorFunction' === (e.displayName || e.name))
      );
    }
    var o = {
      throw: 1,
      return: 2,
      break: 3,
      continue: 3
    };
    function a(r) {
      var e, t;
      return function (n) {
        e ||
          ((e = {
            stop: function stop() {
              return t(n.a, 2);
            },
            catch: function _catch() {
              return n.v;
            },
            abrupt: function abrupt(r, e) {
              return t(n.a, o[r], e);
            },
            delegateYield: function delegateYield(r, o, a) {
              return (e.resultName = o), t(n.d, regeneratorValues$1(r), a);
            },
            finish: function finish(r) {
              return t(n.f, r);
            }
          }),
          (t = function t(r, _t, o) {
            (n.p = e.prev), (n.n = e.next);
            try {
              return r(_t, o);
            } finally {
              e.next = n.n;
            }
          })),
          e.resultName && ((e[e.resultName] = n.v), (e.resultName = void 0)),
          (e.sent = n.v),
          (e.next = n.n);
        try {
          return r.call(this, e);
        } finally {
          (n.p = e.prev), (n.n = e.next);
        }
      };
    }
    return ((module.exports = _regeneratorRuntime =
      function _regeneratorRuntime() {
        return {
          wrap: function wrap(e, t, n, o) {
            return r.w(a(e), t, n, o && o.reverse());
          },
          isGeneratorFunction: n,
          mark: r.m,
          awrap: function awrap(r, e) {
            return new OverloadYield$1(r, e);
          },
          AsyncIterator: regeneratorAsyncIterator$1,
          async: function async(r, e, t, o, u) {
            return (n(e) ? regeneratorAsyncGen$1 : regeneratorAsync$1)(
              a(r),
              e,
              t,
              o,
              u
            );
          },
          keys: regeneratorKeys$1,
          values: regeneratorValues$1
        };
      }),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports))();
  }
  (module.exports = _regeneratorRuntime),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(regeneratorRuntime$1);
getDefaultExportFromCjs(regeneratorRuntime$1.exports);

var runtime = regeneratorRuntime$1.exports();
var regenerator = runtime;
try {
  regeneratorRuntime = runtime;
} catch (accidentalStrictMode) {
  if (typeof globalThis === 'object') {
    globalThis.regeneratorRuntime = runtime;
  } else {
    Function('r', 'regeneratorRuntime = r')(runtime);
  }
}

var sourcemapCodec_umd = { exports: {} };

(function (module, exports) {
  (function (global, factory) {
    {
      factory(module);
      module.exports = def(module);
    }
    function def(m) {
      return 'default' in m.exports ? m.exports.default : m.exports;
    }
  })(commonjsGlobal, function (module) {
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if ((from && typeof from === 'object') || typeof from === 'function') {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp(to, key, {
              get: () => from[key],
              enumerable:
                !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
            });
      }
      return to;
    };
    var __toCommonJS = mod =>
      __copyProps(__defProp({}, '__esModule', { value: true }), mod);
    var sourcemap_codec_exports = {};
    __export(sourcemap_codec_exports, {
      decode: () => decode,
      decodeGeneratedRanges: () => decodeGeneratedRanges,
      decodeOriginalScopes: () => decodeOriginalScopes,
      encode: () => encode,
      encodeGeneratedRanges: () => encodeGeneratedRanges,
      encodeOriginalScopes: () => encodeOriginalScopes
    });
    module.exports = __toCommonJS(sourcemap_codec_exports);
    var comma = ','.charCodeAt(0);
    var semicolon = ';'.charCodeAt(0);
    var chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    var intToChar = new Uint8Array(64);
    var charToInt = new Uint8Array(128);
    for (let i = 0; i < chars.length; i++) {
      const c = chars.charCodeAt(i);
      intToChar[i] = c;
      charToInt[c] = i;
    }
    function decodeInteger(reader, relative) {
      let value = 0;
      let shift = 0;
      let integer = 0;
      do {
        const c = reader.next();
        integer = charToInt[c];
        value |= (integer & 31) << shift;
        shift += 5;
      } while (integer & 32);
      const shouldNegate = value & 1;
      value >>>= 1;
      if (shouldNegate) {
        value = -2147483648 | -value;
      }
      return relative + value;
    }
    function encodeInteger(builder, num, relative) {
      let delta = num - relative;
      delta = delta < 0 ? (-delta << 1) | 1 : delta << 1;
      do {
        let clamped = delta & 31;
        delta >>>= 5;
        if (delta > 0) clamped |= 32;
        builder.write(intToChar[clamped]);
      } while (delta > 0);
      return num;
    }
    function hasMoreVlq(reader, max) {
      if (reader.pos >= max) return false;
      return reader.peek() !== comma;
    }
    var bufLength = 1024 * 16;
    var td =
      typeof TextDecoder !== 'undefined'
        ? new TextDecoder()
        : typeof Buffer !== 'undefined'
        ? {
            decode(buf) {
              const out = Buffer.from(
                buf.buffer,
                buf.byteOffset,
                buf.byteLength
              );
              return out.toString();
            }
          }
        : {
            decode(buf) {
              let out = '';
              for (let i = 0; i < buf.length; i++) {
                out += String.fromCharCode(buf[i]);
              }
              return out;
            }
          };
    var StringWriter = class {
      constructor() {
        this.pos = 0;
        this.out = '';
        this.buffer = new Uint8Array(bufLength);
      }
      write(v) {
        const { buffer } = this;
        buffer[this.pos++] = v;
        if (this.pos === bufLength) {
          this.out += td.decode(buffer);
          this.pos = 0;
        }
      }
      flush() {
        const { buffer, out, pos } = this;
        return pos > 0 ? out + td.decode(buffer.subarray(0, pos)) : out;
      }
    };
    var StringReader = class {
      constructor(buffer) {
        this.pos = 0;
        this.buffer = buffer;
      }
      next() {
        return this.buffer.charCodeAt(this.pos++);
      }
      peek() {
        return this.buffer.charCodeAt(this.pos);
      }
      indexOf(char) {
        const { buffer, pos } = this;
        const idx = buffer.indexOf(char, pos);
        return idx === -1 ? buffer.length : idx;
      }
    };
    var EMPTY = [];
    function decodeOriginalScopes(input) {
      const { length } = input;
      const reader = new StringReader(input);
      const scopes = [];
      const stack = [];
      let line = 0;
      for (; reader.pos < length; reader.pos++) {
        line = decodeInteger(reader, line);
        const column = decodeInteger(reader, 0);
        if (!hasMoreVlq(reader, length)) {
          const last = stack.pop();
          last[2] = line;
          last[3] = column;
          continue;
        }
        const kind = decodeInteger(reader, 0);
        const fields = decodeInteger(reader, 0);
        const hasName = fields & 1;
        const scope = hasName
          ? [line, column, 0, 0, kind, decodeInteger(reader, 0)]
          : [line, column, 0, 0, kind];
        let vars = EMPTY;
        if (hasMoreVlq(reader, length)) {
          vars = [];
          do {
            const varsIndex = decodeInteger(reader, 0);
            vars.push(varsIndex);
          } while (hasMoreVlq(reader, length));
        }
        scope.vars = vars;
        scopes.push(scope);
        stack.push(scope);
      }
      return scopes;
    }
    function encodeOriginalScopes(scopes) {
      const writer = new StringWriter();
      for (let i = 0; i < scopes.length; ) {
        i = _encodeOriginalScopes(scopes, i, writer, [0]);
      }
      return writer.flush();
    }
    function _encodeOriginalScopes(scopes, index, writer, state) {
      const scope = scopes[index];
      const {
        0: startLine,
        1: startColumn,
        2: endLine,
        3: endColumn,
        4: kind,
        vars
      } = scope;
      if (index > 0) writer.write(comma);
      state[0] = encodeInteger(writer, startLine, state[0]);
      encodeInteger(writer, startColumn, 0);
      encodeInteger(writer, kind, 0);
      const fields = scope.length === 6 ? 1 : 0;
      encodeInteger(writer, fields, 0);
      if (scope.length === 6) encodeInteger(writer, scope[5], 0);
      for (const v of vars) {
        encodeInteger(writer, v, 0);
      }
      for (index++; index < scopes.length; ) {
        const next = scopes[index];
        const { 0: l, 1: c } = next;
        if (l > endLine || (l === endLine && c >= endColumn)) {
          break;
        }
        index = _encodeOriginalScopes(scopes, index, writer, state);
      }
      writer.write(comma);
      state[0] = encodeInteger(writer, endLine, state[0]);
      encodeInteger(writer, endColumn, 0);
      return index;
    }
    function decodeGeneratedRanges(input) {
      const { length } = input;
      const reader = new StringReader(input);
      const ranges = [];
      const stack = [];
      let genLine = 0;
      let definitionSourcesIndex = 0;
      let definitionScopeIndex = 0;
      let callsiteSourcesIndex = 0;
      let callsiteLine = 0;
      let callsiteColumn = 0;
      let bindingLine = 0;
      let bindingColumn = 0;
      do {
        const semi = reader.indexOf(';');
        let genColumn = 0;
        for (; reader.pos < semi; reader.pos++) {
          genColumn = decodeInteger(reader, genColumn);
          if (!hasMoreVlq(reader, semi)) {
            const last = stack.pop();
            last[2] = genLine;
            last[3] = genColumn;
            continue;
          }
          const fields = decodeInteger(reader, 0);
          const hasDefinition = fields & 1;
          const hasCallsite = fields & 2;
          const hasScope = fields & 4;
          let callsite = null;
          let bindings = EMPTY;
          let range;
          if (hasDefinition) {
            const defSourcesIndex = decodeInteger(
              reader,
              definitionSourcesIndex
            );
            definitionScopeIndex = decodeInteger(
              reader,
              definitionSourcesIndex === defSourcesIndex
                ? definitionScopeIndex
                : 0
            );
            definitionSourcesIndex = defSourcesIndex;
            range = [
              genLine,
              genColumn,
              0,
              0,
              defSourcesIndex,
              definitionScopeIndex
            ];
          } else {
            range = [genLine, genColumn, 0, 0];
          }
          range.isScope = !!hasScope;
          if (hasCallsite) {
            const prevCsi = callsiteSourcesIndex;
            const prevLine = callsiteLine;
            callsiteSourcesIndex = decodeInteger(reader, callsiteSourcesIndex);
            const sameSource = prevCsi === callsiteSourcesIndex;
            callsiteLine = decodeInteger(reader, sameSource ? callsiteLine : 0);
            callsiteColumn = decodeInteger(
              reader,
              sameSource && prevLine === callsiteLine ? callsiteColumn : 0
            );
            callsite = [callsiteSourcesIndex, callsiteLine, callsiteColumn];
          }
          range.callsite = callsite;
          if (hasMoreVlq(reader, semi)) {
            bindings = [];
            do {
              bindingLine = genLine;
              bindingColumn = genColumn;
              const expressionsCount = decodeInteger(reader, 0);
              let expressionRanges;
              if (expressionsCount < -1) {
                expressionRanges = [[decodeInteger(reader, 0)]];
                for (let i = -1; i > expressionsCount; i--) {
                  const prevBl = bindingLine;
                  bindingLine = decodeInteger(reader, bindingLine);
                  bindingColumn = decodeInteger(
                    reader,
                    bindingLine === prevBl ? bindingColumn : 0
                  );
                  const expression = decodeInteger(reader, 0);
                  expressionRanges.push([
                    expression,
                    bindingLine,
                    bindingColumn
                  ]);
                }
              } else {
                expressionRanges = [[expressionsCount]];
              }
              bindings.push(expressionRanges);
            } while (hasMoreVlq(reader, semi));
          }
          range.bindings = bindings;
          ranges.push(range);
          stack.push(range);
        }
        genLine++;
        reader.pos = semi + 1;
      } while (reader.pos < length);
      return ranges;
    }
    function encodeGeneratedRanges(ranges) {
      if (ranges.length === 0) return '';
      const writer = new StringWriter();
      for (let i = 0; i < ranges.length; ) {
        i = _encodeGeneratedRanges(ranges, i, writer, [0, 0, 0, 0, 0, 0, 0]);
      }
      return writer.flush();
    }
    function _encodeGeneratedRanges(ranges, index, writer, state) {
      const range = ranges[index];
      const {
        0: startLine,
        1: startColumn,
        2: endLine,
        3: endColumn,
        isScope,
        callsite,
        bindings
      } = range;
      if (state[0] < startLine) {
        catchupLine(writer, state[0], startLine);
        state[0] = startLine;
        state[1] = 0;
      } else if (index > 0) {
        writer.write(comma);
      }
      state[1] = encodeInteger(writer, range[1], state[1]);
      const fields =
        (range.length === 6 ? 1 : 0) | (callsite ? 2 : 0) | (isScope ? 4 : 0);
      encodeInteger(writer, fields, 0);
      if (range.length === 6) {
        const { 4: sourcesIndex, 5: scopesIndex } = range;
        if (sourcesIndex !== state[2]) {
          state[3] = 0;
        }
        state[2] = encodeInteger(writer, sourcesIndex, state[2]);
        state[3] = encodeInteger(writer, scopesIndex, state[3]);
      }
      if (callsite) {
        const { 0: sourcesIndex, 1: callLine, 2: callColumn } = range.callsite;
        if (sourcesIndex !== state[4]) {
          state[5] = 0;
          state[6] = 0;
        } else if (callLine !== state[5]) {
          state[6] = 0;
        }
        state[4] = encodeInteger(writer, sourcesIndex, state[4]);
        state[5] = encodeInteger(writer, callLine, state[5]);
        state[6] = encodeInteger(writer, callColumn, state[6]);
      }
      if (bindings) {
        for (const binding of bindings) {
          if (binding.length > 1) encodeInteger(writer, -binding.length, 0);
          const expression = binding[0][0];
          encodeInteger(writer, expression, 0);
          let bindingStartLine = startLine;
          let bindingStartColumn = startColumn;
          for (let i = 1; i < binding.length; i++) {
            const expRange = binding[i];
            bindingStartLine = encodeInteger(
              writer,
              expRange[1],
              bindingStartLine
            );
            bindingStartColumn = encodeInteger(
              writer,
              expRange[2],
              bindingStartColumn
            );
            encodeInteger(writer, expRange[0], 0);
          }
        }
      }
      for (index++; index < ranges.length; ) {
        const next = ranges[index];
        const { 0: l, 1: c } = next;
        if (l > endLine || (l === endLine && c >= endColumn)) {
          break;
        }
        index = _encodeGeneratedRanges(ranges, index, writer, state);
      }
      if (state[0] < endLine) {
        catchupLine(writer, state[0], endLine);
        state[0] = endLine;
        state[1] = 0;
      } else {
        writer.write(comma);
      }
      state[1] = encodeInteger(writer, endColumn, state[1]);
      return index;
    }
    function catchupLine(writer, lastLine, line) {
      do {
        writer.write(semicolon);
      } while (++lastLine < line);
    }
    function decode(mappings) {
      const { length } = mappings;
      const reader = new StringReader(mappings);
      const decoded = [];
      let genColumn = 0;
      let sourcesIndex = 0;
      let sourceLine = 0;
      let sourceColumn = 0;
      let namesIndex = 0;
      do {
        const semi = reader.indexOf(';');
        const line = [];
        let sorted = true;
        let lastCol = 0;
        genColumn = 0;
        while (reader.pos < semi) {
          let seg;
          genColumn = decodeInteger(reader, genColumn);
          if (genColumn < lastCol) sorted = false;
          lastCol = genColumn;
          if (hasMoreVlq(reader, semi)) {
            sourcesIndex = decodeInteger(reader, sourcesIndex);
            sourceLine = decodeInteger(reader, sourceLine);
            sourceColumn = decodeInteger(reader, sourceColumn);
            if (hasMoreVlq(reader, semi)) {
              namesIndex = decodeInteger(reader, namesIndex);
              seg = [
                genColumn,
                sourcesIndex,
                sourceLine,
                sourceColumn,
                namesIndex
              ];
            } else {
              seg = [genColumn, sourcesIndex, sourceLine, sourceColumn];
            }
          } else {
            seg = [genColumn];
          }
          line.push(seg);
          reader.pos++;
        }
        if (!sorted) sort(line);
        decoded.push(line);
        reader.pos = semi + 1;
      } while (reader.pos <= length);
      return decoded;
    }
    function sort(line) {
      line.sort(sortComparator);
    }
    function sortComparator(a, b) {
      return a[0] - b[0];
    }
    function encode(decoded) {
      const writer = new StringWriter();
      let sourcesIndex = 0;
      let sourceLine = 0;
      let sourceColumn = 0;
      let namesIndex = 0;
      for (let i = 0; i < decoded.length; i++) {
        const line = decoded[i];
        if (i > 0) writer.write(semicolon);
        if (line.length === 0) continue;
        let genColumn = 0;
        for (let j = 0; j < line.length; j++) {
          const segment = line[j];
          if (j > 0) writer.write(comma);
          genColumn = encodeInteger(writer, segment[0], genColumn);
          if (segment.length === 1) continue;
          sourcesIndex = encodeInteger(writer, segment[1], sourcesIndex);
          sourceLine = encodeInteger(writer, segment[2], sourceLine);
          sourceColumn = encodeInteger(writer, segment[3], sourceColumn);
          if (segment.length === 4) continue;
          namesIndex = encodeInteger(writer, segment[4], namesIndex);
        }
      }
      return writer.flush();
    }
  });
})(sourcemapCodec_umd);
getDefaultExportFromCjs(sourcemapCodec_umd.exports);

var sourcemapCodec = sourcemapCodec_umd.exports;
class BitSet {
  constructor(arg) {
    this.bits = arg instanceof BitSet ? arg.bits.slice() : [];
  }
  add(n) {
    this.bits[n >> 5] |= 1 << (n & 31);
  }
  has(n) {
    return !!(this.bits[n >> 5] & (1 << (n & 31)));
  }
}
class Chunk {
  constructor(start, end, content) {
    this.start = start;
    this.end = end;
    this.original = content;
    this.intro = '';
    this.outro = '';
    this.content = content;
    this.storeName = false;
    this.edited = false;
    {
      this.previous = null;
      this.next = null;
    }
  }
  appendLeft(content) {
    this.outro += content;
  }
  appendRight(content) {
    this.intro = this.intro + content;
  }
  clone() {
    const chunk = new Chunk(this.start, this.end, this.original);
    chunk.intro = this.intro;
    chunk.outro = this.outro;
    chunk.content = this.content;
    chunk.storeName = this.storeName;
    chunk.edited = this.edited;
    return chunk;
  }
  contains(index) {
    return this.start < index && index < this.end;
  }
  eachNext(fn) {
    let chunk = this;
    while (chunk) {
      fn(chunk);
      chunk = chunk.next;
    }
  }
  eachPrevious(fn) {
    let chunk = this;
    while (chunk) {
      fn(chunk);
      chunk = chunk.previous;
    }
  }
  edit(content, storeName, contentOnly) {
    this.content = content;
    if (!contentOnly) {
      this.intro = '';
      this.outro = '';
    }
    this.storeName = storeName;
    this.edited = true;
    return this;
  }
  prependLeft(content) {
    this.outro = content + this.outro;
  }
  prependRight(content) {
    this.intro = content + this.intro;
  }
  reset() {
    this.intro = '';
    this.outro = '';
    if (this.edited) {
      this.content = this.original;
      this.storeName = false;
      this.edited = false;
    }
  }
  split(index) {
    const sliceIndex = index - this.start;
    const originalBefore = this.original.slice(0, sliceIndex);
    const originalAfter = this.original.slice(sliceIndex);
    this.original = originalBefore;
    const newChunk = new Chunk(index, this.end, originalAfter);
    newChunk.outro = this.outro;
    this.outro = '';
    this.end = index;
    if (this.edited) {
      newChunk.edit('', false);
      this.content = '';
    } else {
      this.content = originalBefore;
    }
    newChunk.next = this.next;
    if (newChunk.next) newChunk.next.previous = newChunk;
    newChunk.previous = this;
    this.next = newChunk;
    return newChunk;
  }
  toString() {
    return this.intro + this.content + this.outro;
  }
  trimEnd(rx) {
    this.outro = this.outro.replace(rx, '');
    if (this.outro.length) return true;
    const trimmed = this.content.replace(rx, '');
    if (trimmed.length) {
      if (trimmed !== this.content) {
        this.split(this.start + trimmed.length).edit('', undefined, true);
        if (this.edited) {
          this.edit(trimmed, this.storeName, true);
        }
      }
      return true;
    } else {
      this.edit('', undefined, true);
      this.intro = this.intro.replace(rx, '');
      if (this.intro.length) return true;
    }
  }
  trimStart(rx) {
    this.intro = this.intro.replace(rx, '');
    if (this.intro.length) return true;
    const trimmed = this.content.replace(rx, '');
    if (trimmed.length) {
      if (trimmed !== this.content) {
        const newChunk = this.split(this.end - trimmed.length);
        if (this.edited) {
          newChunk.edit(trimmed, this.storeName, true);
        }
        this.edit('', undefined, true);
      }
      return true;
    } else {
      this.edit('', undefined, true);
      this.outro = this.outro.replace(rx, '');
      if (this.outro.length) return true;
    }
  }
}
function getBtoa() {
  if (
    typeof globalThis !== 'undefined' &&
    typeof globalThis.btoa === 'function'
  ) {
    return str => globalThis.btoa(unescape(encodeURIComponent(str)));
  } else if (typeof Buffer === 'function') {
    return str => Buffer.from(str, 'utf-8').toString('base64');
  } else {
    return () => {
      throw new Error(
        'Unsupported environment: `window.btoa` or `Buffer` should be supported.'
      );
    };
  }
}
const btoa = getBtoa();
class SourceMap {
  constructor(properties) {
    this.version = 3;
    this.file = properties.file;
    this.sources = properties.sources;
    this.sourcesContent = properties.sourcesContent;
    this.names = properties.names;
    this.mappings = sourcemapCodec.encode(properties.mappings);
    if (typeof properties.x_google_ignoreList !== 'undefined') {
      this.x_google_ignoreList = properties.x_google_ignoreList;
    }
    if (typeof properties.debugId !== 'undefined') {
      this.debugId = properties.debugId;
    }
  }
  toString() {
    return JSON.stringify(this);
  }
  toUrl() {
    return (
      'data:application/json;charset=utf-8;base64,' + btoa(this.toString())
    );
  }
}
function guessIndent(code) {
  const lines = code.split('\n');
  const tabbed = lines.filter(line => /^\t+/.test(line));
  const spaced = lines.filter(line => /^ {2,}/.test(line));
  if (tabbed.length === 0 && spaced.length === 0) {
    return null;
  }
  if (tabbed.length >= spaced.length) {
    return '\t';
  }
  const min = spaced.reduce((previous, current) => {
    const numSpaces = /^ +/.exec(current)[0].length;
    return Math.min(numSpaces, previous);
  }, Infinity);
  return new Array(min + 1).join(' ');
}
function getRelativePath(from, to) {
  const fromParts = from.split(/[/\\]/);
  const toParts = to.split(/[/\\]/);
  fromParts.pop();
  while (fromParts[0] === toParts[0]) {
    fromParts.shift();
    toParts.shift();
  }
  if (fromParts.length) {
    let i = fromParts.length;
    while (i--) fromParts[i] = '..';
  }
  return fromParts.concat(toParts).join('/');
}
const toString = Object.prototype.toString;
function isObject$2(thing) {
  return toString.call(thing) === '[object Object]';
}
function getLocator(source) {
  const originalLines = source.split('\n');
  const lineOffsets = [];
  for (let i = 0, pos = 0; i < originalLines.length; i++) {
    lineOffsets.push(pos);
    pos += originalLines[i].length + 1;
  }
  return function locate(index) {
    let i = 0;
    let j = lineOffsets.length;
    while (i < j) {
      const m = (i + j) >> 1;
      if (index < lineOffsets[m]) {
        j = m;
      } else {
        i = m + 1;
      }
    }
    const line = i - 1;
    const column = index - lineOffsets[line];
    return { line, column };
  };
}
const wordRegex = /\w/;
class Mappings {
  constructor(hires) {
    this.hires = hires;
    this.generatedCodeLine = 0;
    this.generatedCodeColumn = 0;
    this.raw = [];
    this.rawSegments = this.raw[this.generatedCodeLine] = [];
    this.pending = null;
  }
  addEdit(sourceIndex, content, loc, nameIndex) {
    if (content.length) {
      const contentLengthMinusOne = content.length - 1;
      let contentLineEnd = content.indexOf('\n', 0);
      let previousContentLineEnd = -1;
      while (contentLineEnd >= 0 && contentLengthMinusOne > contentLineEnd) {
        const segment = [
          this.generatedCodeColumn,
          sourceIndex,
          loc.line,
          loc.column
        ];
        if (nameIndex >= 0) {
          segment.push(nameIndex);
        }
        this.rawSegments.push(segment);
        this.generatedCodeLine += 1;
        this.raw[this.generatedCodeLine] = this.rawSegments = [];
        this.generatedCodeColumn = 0;
        previousContentLineEnd = contentLineEnd;
        contentLineEnd = content.indexOf('\n', contentLineEnd + 1);
      }
      const segment = [
        this.generatedCodeColumn,
        sourceIndex,
        loc.line,
        loc.column
      ];
      if (nameIndex >= 0) {
        segment.push(nameIndex);
      }
      this.rawSegments.push(segment);
      this.advance(content.slice(previousContentLineEnd + 1));
    } else if (this.pending) {
      this.rawSegments.push(this.pending);
      this.advance(content);
    }
    this.pending = null;
  }
  addUneditedChunk(sourceIndex, chunk, original, loc, sourcemapLocations) {
    let originalCharIndex = chunk.start;
    let first = true;
    let charInHiresBoundary = false;
    while (originalCharIndex < chunk.end) {
      if (original[originalCharIndex] === '\n') {
        loc.line += 1;
        loc.column = 0;
        this.generatedCodeLine += 1;
        this.raw[this.generatedCodeLine] = this.rawSegments = [];
        this.generatedCodeColumn = 0;
        first = true;
        charInHiresBoundary = false;
      } else {
        if (this.hires || first || sourcemapLocations.has(originalCharIndex)) {
          const segment = [
            this.generatedCodeColumn,
            sourceIndex,
            loc.line,
            loc.column
          ];
          if (this.hires === 'boundary') {
            if (wordRegex.test(original[originalCharIndex])) {
              if (!charInHiresBoundary) {
                this.rawSegments.push(segment);
                charInHiresBoundary = true;
              }
            } else {
              this.rawSegments.push(segment);
              charInHiresBoundary = false;
            }
          } else {
            this.rawSegments.push(segment);
          }
        }
        loc.column += 1;
        this.generatedCodeColumn += 1;
        first = false;
      }
      originalCharIndex += 1;
    }
    this.pending = null;
  }
  advance(str) {
    if (!str) return;
    const lines = str.split('\n');
    if (lines.length > 1) {
      for (let i = 0; i < lines.length - 1; i++) {
        this.generatedCodeLine++;
        this.raw[this.generatedCodeLine] = this.rawSegments = [];
      }
      this.generatedCodeColumn = 0;
    }
    this.generatedCodeColumn += lines[lines.length - 1].length;
  }
}
const n = '\n';
const warned = {
  insertLeft: false,
  insertRight: false,
  storeName: false
};
class MagicString$1 {
  constructor(string, options = {}) {
    const chunk = new Chunk(0, string.length, string);
    Object.defineProperties(this, {
      original: { writable: true, value: string },
      outro: { writable: true, value: '' },
      intro: { writable: true, value: '' },
      firstChunk: { writable: true, value: chunk },
      lastChunk: { writable: true, value: chunk },
      lastSearchedChunk: { writable: true, value: chunk },
      byStart: { writable: true, value: {} },
      byEnd: { writable: true, value: {} },
      filename: { writable: true, value: options.filename },
      indentExclusionRanges: {
        writable: true,
        value: options.indentExclusionRanges
      },
      sourcemapLocations: { writable: true, value: new BitSet() },
      storedNames: { writable: true, value: {} },
      indentStr: { writable: true, value: undefined },
      ignoreList: { writable: true, value: options.ignoreList },
      offset: { writable: true, value: options.offset || 0 }
    });
    this.byStart[0] = chunk;
    this.byEnd[string.length] = chunk;
  }
  addSourcemapLocation(char) {
    this.sourcemapLocations.add(char);
  }
  append(content) {
    if (typeof content !== 'string')
      throw new TypeError('outro content must be a string');
    this.outro += content;
    return this;
  }
  appendLeft(index, content) {
    index = index + this.offset;
    if (typeof content !== 'string')
      throw new TypeError('inserted content must be a string');
    this._split(index);
    const chunk = this.byEnd[index];
    if (chunk) {
      chunk.appendLeft(content);
    } else {
      this.intro += content;
    }
    return this;
  }
  appendRight(index, content) {
    index = index + this.offset;
    if (typeof content !== 'string')
      throw new TypeError('inserted content must be a string');
    this._split(index);
    const chunk = this.byStart[index];
    if (chunk) {
      chunk.appendRight(content);
    } else {
      this.outro += content;
    }
    return this;
  }
  clone() {
    const cloned = new MagicString$1(this.original, {
      filename: this.filename,
      offset: this.offset
    });
    let originalChunk = this.firstChunk;
    let clonedChunk =
      (cloned.firstChunk =
      cloned.lastSearchedChunk =
        originalChunk.clone());
    while (originalChunk) {
      cloned.byStart[clonedChunk.start] = clonedChunk;
      cloned.byEnd[clonedChunk.end] = clonedChunk;
      const nextOriginalChunk = originalChunk.next;
      const nextClonedChunk = nextOriginalChunk && nextOriginalChunk.clone();
      if (nextClonedChunk) {
        clonedChunk.next = nextClonedChunk;
        nextClonedChunk.previous = clonedChunk;
        clonedChunk = nextClonedChunk;
      }
      originalChunk = nextOriginalChunk;
    }
    cloned.lastChunk = clonedChunk;
    if (this.indentExclusionRanges) {
      cloned.indentExclusionRanges = this.indentExclusionRanges.slice();
    }
    cloned.sourcemapLocations = new BitSet(this.sourcemapLocations);
    cloned.intro = this.intro;
    cloned.outro = this.outro;
    return cloned;
  }
  generateDecodedMap(options) {
    options = options || {};
    const sourceIndex = 0;
    const names = Object.keys(this.storedNames);
    const mappings = new Mappings(options.hires);
    const locate = getLocator(this.original);
    if (this.intro) {
      mappings.advance(this.intro);
    }
    this.firstChunk.eachNext(chunk => {
      const loc = locate(chunk.start);
      if (chunk.intro.length) mappings.advance(chunk.intro);
      if (chunk.edited) {
        mappings.addEdit(
          sourceIndex,
          chunk.content,
          loc,
          chunk.storeName ? names.indexOf(chunk.original) : -1
        );
      } else {
        mappings.addUneditedChunk(
          sourceIndex,
          chunk,
          this.original,
          loc,
          this.sourcemapLocations
        );
      }
      if (chunk.outro.length) mappings.advance(chunk.outro);
    });
    if (this.outro) {
      mappings.advance(this.outro);
    }
    return {
      file: options.file ? options.file.split(/[/\\]/).pop() : undefined,
      sources: [
        options.source
          ? getRelativePath(options.file || '', options.source)
          : options.file || ''
      ],
      sourcesContent: options.includeContent ? [this.original] : undefined,
      names,
      mappings: mappings.raw,
      x_google_ignoreList: this.ignoreList ? [sourceIndex] : undefined
    };
  }
  generateMap(options) {
    return new SourceMap(this.generateDecodedMap(options));
  }
  _ensureindentStr() {
    if (this.indentStr === undefined) {
      this.indentStr = guessIndent(this.original);
    }
  }
  _getRawIndentString() {
    this._ensureindentStr();
    return this.indentStr;
  }
  getIndentString() {
    this._ensureindentStr();
    return this.indentStr === null ? '\t' : this.indentStr;
  }
  indent(indentStr, options) {
    const pattern = /^[^\r\n]/gm;
    if (isObject$2(indentStr)) {
      options = indentStr;
      indentStr = undefined;
    }
    if (indentStr === undefined) {
      this._ensureindentStr();
      indentStr = this.indentStr || '\t';
    }
    if (indentStr === '') return this;
    options = options || {};
    const isExcluded = {};
    if (options.exclude) {
      const exclusions =
        typeof options.exclude[0] === 'number'
          ? [options.exclude]
          : options.exclude;
      exclusions.forEach(exclusion => {
        for (let i = exclusion[0]; i < exclusion[1]; i += 1) {
          isExcluded[i] = true;
        }
      });
    }
    let shouldIndentNextCharacter = options.indentStart !== false;
    const replacer = match => {
      if (shouldIndentNextCharacter) return `${indentStr}${match}`;
      shouldIndentNextCharacter = true;
      return match;
    };
    this.intro = this.intro.replace(pattern, replacer);
    let charIndex = 0;
    let chunk = this.firstChunk;
    while (chunk) {
      const end = chunk.end;
      if (chunk.edited) {
        if (!isExcluded[charIndex]) {
          chunk.content = chunk.content.replace(pattern, replacer);
          if (chunk.content.length) {
            shouldIndentNextCharacter =
              chunk.content[chunk.content.length - 1] === '\n';
          }
        }
      } else {
        charIndex = chunk.start;
        while (charIndex < end) {
          if (!isExcluded[charIndex]) {
            const char = this.original[charIndex];
            if (char === '\n') {
              shouldIndentNextCharacter = true;
            } else if (char !== '\r' && shouldIndentNextCharacter) {
              shouldIndentNextCharacter = false;
              if (charIndex === chunk.start) {
                chunk.prependRight(indentStr);
              } else {
                this._splitChunk(chunk, charIndex);
                chunk = chunk.next;
                chunk.prependRight(indentStr);
              }
            }
          }
          charIndex += 1;
        }
      }
      charIndex = chunk.end;
      chunk = chunk.next;
    }
    this.outro = this.outro.replace(pattern, replacer);
    return this;
  }
  insert() {
    throw new Error(
      'magicString.insert(...) is deprecated. Use prependRight(...) or appendLeft(...)'
    );
  }
  insertLeft(index, content) {
    if (!warned.insertLeft) {
      console.warn(
        'magicString.insertLeft(...) is deprecated. Use magicString.appendLeft(...) instead'
      );
      warned.insertLeft = true;
    }
    return this.appendLeft(index, content);
  }
  insertRight(index, content) {
    if (!warned.insertRight) {
      console.warn(
        'magicString.insertRight(...) is deprecated. Use magicString.prependRight(...) instead'
      );
      warned.insertRight = true;
    }
    return this.prependRight(index, content);
  }
  move(start, end, index) {
    start = start + this.offset;
    end = end + this.offset;
    index = index + this.offset;
    if (index >= start && index <= end)
      throw new Error('Cannot move a selection inside itself');
    this._split(start);
    this._split(end);
    this._split(index);
    const first = this.byStart[start];
    const last = this.byEnd[end];
    const oldLeft = first.previous;
    const oldRight = last.next;
    const newRight = this.byStart[index];
    if (!newRight && last === this.lastChunk) return this;
    const newLeft = newRight ? newRight.previous : this.lastChunk;
    if (oldLeft) oldLeft.next = oldRight;
    if (oldRight) oldRight.previous = oldLeft;
    if (newLeft) newLeft.next = first;
    if (newRight) newRight.previous = last;
    if (!first.previous) this.firstChunk = last.next;
    if (!last.next) {
      this.lastChunk = first.previous;
      this.lastChunk.next = null;
    }
    first.previous = newLeft;
    last.next = newRight || null;
    if (!newLeft) this.firstChunk = first;
    if (!newRight) this.lastChunk = last;
    return this;
  }
  overwrite(start, end, content, options) {
    options = options || {};
    return this.update(start, end, content, {
      ...options,
      overwrite: !options.contentOnly
    });
  }
  update(start, end, content, options) {
    start = start + this.offset;
    end = end + this.offset;
    if (typeof content !== 'string')
      throw new TypeError('replacement content must be a string');
    if (this.original.length !== 0) {
      while (start < 0) start += this.original.length;
      while (end < 0) end += this.original.length;
    }
    if (end > this.original.length) throw new Error('end is out of bounds');
    if (start === end)
      throw new Error(
        'Cannot overwrite a zero-length range – use appendLeft or prependRight instead'
      );
    this._split(start);
    this._split(end);
    if (options === true) {
      if (!warned.storeName) {
        console.warn(
          'The final argument to magicString.overwrite(...) should be an options object. See https://github.com/rich-harris/magic-string'
        );
        warned.storeName = true;
      }
      options = { storeName: true };
    }
    const storeName = options !== undefined ? options.storeName : false;
    const overwrite = options !== undefined ? options.overwrite : false;
    if (storeName) {
      const original = this.original.slice(start, end);
      Object.defineProperty(this.storedNames, original, {
        writable: true,
        value: true,
        enumerable: true
      });
    }
    const first = this.byStart[start];
    const last = this.byEnd[end];
    if (first) {
      let chunk = first;
      while (chunk !== last) {
        if (chunk.next !== this.byStart[chunk.end]) {
          throw new Error('Cannot overwrite across a split point');
        }
        chunk = chunk.next;
        chunk.edit('', false);
      }
      first.edit(content, storeName, !overwrite);
    } else {
      const newChunk = new Chunk(start, end, '').edit(content, storeName);
      last.next = newChunk;
      newChunk.previous = last;
    }
    return this;
  }
  prepend(content) {
    if (typeof content !== 'string')
      throw new TypeError('outro content must be a string');
    this.intro = content + this.intro;
    return this;
  }
  prependLeft(index, content) {
    index = index + this.offset;
    if (typeof content !== 'string')
      throw new TypeError('inserted content must be a string');
    this._split(index);
    const chunk = this.byEnd[index];
    if (chunk) {
      chunk.prependLeft(content);
    } else {
      this.intro = content + this.intro;
    }
    return this;
  }
  prependRight(index, content) {
    index = index + this.offset;
    if (typeof content !== 'string')
      throw new TypeError('inserted content must be a string');
    this._split(index);
    const chunk = this.byStart[index];
    if (chunk) {
      chunk.prependRight(content);
    } else {
      this.outro = content + this.outro;
    }
    return this;
  }
  remove(start, end) {
    start = start + this.offset;
    end = end + this.offset;
    if (this.original.length !== 0) {
      while (start < 0) start += this.original.length;
      while (end < 0) end += this.original.length;
    }
    if (start === end) return this;
    if (start < 0 || end > this.original.length)
      throw new Error('Character is out of bounds');
    if (start > end) throw new Error('end must be greater than start');
    this._split(start);
    this._split(end);
    let chunk = this.byStart[start];
    while (chunk) {
      chunk.intro = '';
      chunk.outro = '';
      chunk.edit('');
      chunk = end > chunk.end ? this.byStart[chunk.end] : null;
    }
    return this;
  }
  reset(start, end) {
    start = start + this.offset;
    end = end + this.offset;
    if (this.original.length !== 0) {
      while (start < 0) start += this.original.length;
      while (end < 0) end += this.original.length;
    }
    if (start === end) return this;
    if (start < 0 || end > this.original.length)
      throw new Error('Character is out of bounds');
    if (start > end) throw new Error('end must be greater than start');
    this._split(start);
    this._split(end);
    let chunk = this.byStart[start];
    while (chunk) {
      chunk.reset();
      chunk = end > chunk.end ? this.byStart[chunk.end] : null;
    }
    return this;
  }
  lastChar() {
    if (this.outro.length) return this.outro[this.outro.length - 1];
    let chunk = this.lastChunk;
    do {
      if (chunk.outro.length) return chunk.outro[chunk.outro.length - 1];
      if (chunk.content.length) return chunk.content[chunk.content.length - 1];
      if (chunk.intro.length) return chunk.intro[chunk.intro.length - 1];
    } while ((chunk = chunk.previous));
    if (this.intro.length) return this.intro[this.intro.length - 1];
    return '';
  }
  lastLine() {
    let lineIndex = this.outro.lastIndexOf(n);
    if (lineIndex !== -1) return this.outro.substr(lineIndex + 1);
    let lineStr = this.outro;
    let chunk = this.lastChunk;
    do {
      if (chunk.outro.length > 0) {
        lineIndex = chunk.outro.lastIndexOf(n);
        if (lineIndex !== -1)
          return chunk.outro.substr(lineIndex + 1) + lineStr;
        lineStr = chunk.outro + lineStr;
      }
      if (chunk.content.length > 0) {
        lineIndex = chunk.content.lastIndexOf(n);
        if (lineIndex !== -1)
          return chunk.content.substr(lineIndex + 1) + lineStr;
        lineStr = chunk.content + lineStr;
      }
      if (chunk.intro.length > 0) {
        lineIndex = chunk.intro.lastIndexOf(n);
        if (lineIndex !== -1)
          return chunk.intro.substr(lineIndex + 1) + lineStr;
        lineStr = chunk.intro + lineStr;
      }
    } while ((chunk = chunk.previous));
    lineIndex = this.intro.lastIndexOf(n);
    if (lineIndex !== -1) return this.intro.substr(lineIndex + 1) + lineStr;
    return this.intro + lineStr;
  }
  slice(start = 0, end = this.original.length - this.offset) {
    start = start + this.offset;
    end = end + this.offset;
    if (this.original.length !== 0) {
      while (start < 0) start += this.original.length;
      while (end < 0) end += this.original.length;
    }
    let result = '';
    let chunk = this.firstChunk;
    while (chunk && (chunk.start > start || chunk.end <= start)) {
      if (chunk.start < end && chunk.end >= end) {
        return result;
      }
      chunk = chunk.next;
    }
    if (chunk && chunk.edited && chunk.start !== start)
      throw new Error(
        `Cannot use replaced character ${start} as slice start anchor.`
      );
    const startChunk = chunk;
    while (chunk) {
      if (chunk.intro && (startChunk !== chunk || chunk.start === start)) {
        result += chunk.intro;
      }
      const containsEnd = chunk.start < end && chunk.end >= end;
      if (containsEnd && chunk.edited && chunk.end !== end)
        throw new Error(
          `Cannot use replaced character ${end} as slice end anchor.`
        );
      const sliceStart = startChunk === chunk ? start - chunk.start : 0;
      const sliceEnd = containsEnd
        ? chunk.content.length + end - chunk.end
        : chunk.content.length;
      result += chunk.content.slice(sliceStart, sliceEnd);
      if (chunk.outro && (!containsEnd || chunk.end === end)) {
        result += chunk.outro;
      }
      if (containsEnd) {
        break;
      }
      chunk = chunk.next;
    }
    return result;
  }
  snip(start, end) {
    const clone = this.clone();
    clone.remove(0, start);
    clone.remove(end, clone.original.length);
    return clone;
  }
  _split(index) {
    if (this.byStart[index] || this.byEnd[index]) return;
    let chunk = this.lastSearchedChunk;
    let previousChunk = chunk;
    const searchForward = index > chunk.end;
    while (chunk) {
      if (chunk.contains(index)) return this._splitChunk(chunk, index);
      chunk = searchForward ? this.byStart[chunk.end] : this.byEnd[chunk.start];
      if (chunk === previousChunk) return;
      previousChunk = chunk;
    }
  }
  _splitChunk(chunk, index) {
    if (chunk.edited && chunk.content.length) {
      const loc = getLocator(this.original)(index);
      throw new Error(
        `Cannot split a chunk that has already been edited (${loc.line}:${loc.column} – "${chunk.original}")`
      );
    }
    const newChunk = chunk.split(index);
    this.byEnd[index] = chunk;
    this.byStart[index] = newChunk;
    this.byEnd[newChunk.end] = newChunk;
    if (chunk === this.lastChunk) this.lastChunk = newChunk;
    this.lastSearchedChunk = chunk;
    return true;
  }
  toString() {
    let str = this.intro;
    let chunk = this.firstChunk;
    while (chunk) {
      str += chunk.toString();
      chunk = chunk.next;
    }
    return str + this.outro;
  }
  isEmpty() {
    let chunk = this.firstChunk;
    do {
      if (
        (chunk.intro.length && chunk.intro.trim()) ||
        (chunk.content.length && chunk.content.trim()) ||
        (chunk.outro.length && chunk.outro.trim())
      )
        return false;
    } while ((chunk = chunk.next));
    return true;
  }
  length() {
    let chunk = this.firstChunk;
    let length = 0;
    do {
      length += chunk.intro.length + chunk.content.length + chunk.outro.length;
    } while ((chunk = chunk.next));
    return length;
  }
  trimLines() {
    return this.trim('[\\r\\n]');
  }
  trim(charType) {
    return this.trimStart(charType).trimEnd(charType);
  }
  trimEndAborted(charType) {
    const rx = new RegExp((charType || '\\s') + '+$');
    this.outro = this.outro.replace(rx, '');
    if (this.outro.length) return true;
    let chunk = this.lastChunk;
    do {
      const end = chunk.end;
      const aborted = chunk.trimEnd(rx);
      if (chunk.end !== end) {
        if (this.lastChunk === chunk) {
          this.lastChunk = chunk.next;
        }
        this.byEnd[chunk.end] = chunk;
        this.byStart[chunk.next.start] = chunk.next;
        this.byEnd[chunk.next.end] = chunk.next;
      }
      if (aborted) return true;
      chunk = chunk.previous;
    } while (chunk);
    return false;
  }
  trimEnd(charType) {
    this.trimEndAborted(charType);
    return this;
  }
  trimStartAborted(charType) {
    const rx = new RegExp('^' + (charType || '\\s') + '+');
    this.intro = this.intro.replace(rx, '');
    if (this.intro.length) return true;
    let chunk = this.firstChunk;
    do {
      const end = chunk.end;
      const aborted = chunk.trimStart(rx);
      if (chunk.end !== end) {
        if (chunk === this.lastChunk) this.lastChunk = chunk.next;
        this.byEnd[chunk.end] = chunk;
        this.byStart[chunk.next.start] = chunk.next;
        this.byEnd[chunk.next.end] = chunk.next;
      }
      if (aborted) return true;
      chunk = chunk.next;
    } while (chunk);
    return false;
  }
  trimStart(charType) {
    this.trimStartAborted(charType);
    return this;
  }
  hasChanged() {
    return this.original !== this.toString();
  }
  _replaceRegexp(searchValue, replacement) {
    function getReplacement(match, str) {
      if (typeof replacement === 'string') {
        return replacement.replace(/\$(\$|&|\d+)/g, (_, i) => {
          if (i === '$') return '$';
          if (i === '&') return match[0];
          const num = +i;
          if (num < match.length) return match[+i];
          return `$${i}`;
        });
      } else {
        return replacement(...match, match.index, str, match.groups);
      }
    }
    function matchAll(re, str) {
      let match;
      const matches = [];
      while ((match = re.exec(str))) {
        matches.push(match);
      }
      return matches;
    }
    if (searchValue.global) {
      const matches = matchAll(searchValue, this.original);
      matches.forEach(match => {
        if (match.index != null) {
          const replacement = getReplacement(match, this.original);
          if (replacement !== match[0]) {
            this.overwrite(
              match.index,
              match.index + match[0].length,
              replacement
            );
          }
        }
      });
    } else {
      const match = this.original.match(searchValue);
      if (match && match.index != null) {
        const replacement = getReplacement(match, this.original);
        if (replacement !== match[0]) {
          this.overwrite(
            match.index,
            match.index + match[0].length,
            replacement
          );
        }
      }
    }
    return this;
  }
  _replaceString(string, replacement) {
    const { original } = this;
    const index = original.indexOf(string);
    if (index !== -1) {
      if (typeof replacement === 'function') {
        replacement = replacement(string, index, original);
      }
      if (string !== replacement) {
        this.overwrite(index, index + string.length, replacement);
      }
    }
    return this;
  }
  replace(searchValue, replacement) {
    if (typeof searchValue === 'string') {
      return this._replaceString(searchValue, replacement);
    }
    return this._replaceRegexp(searchValue, replacement);
  }
  _replaceAllString(string, replacement) {
    const { original } = this;
    const stringLength = string.length;
    for (
      let index = original.indexOf(string);
      index !== -1;
      index = original.indexOf(string, index + stringLength)
    ) {
      const previous = original.slice(index, index + stringLength);
      let _replacement = replacement;
      if (typeof replacement === 'function') {
        _replacement = replacement(previous, index, original);
      }
      if (previous !== _replacement)
        this.overwrite(index, index + stringLength, _replacement);
    }
    return this;
  }
  replaceAll(searchValue, replacement) {
    if (typeof searchValue === 'string') {
      return this._replaceAllString(searchValue, replacement);
    }
    if (!searchValue.global) {
      throw new TypeError(
        'MagicString.prototype.replaceAll called with a non-global RegExp argument'
      );
    }
    return this._replaceRegexp(searchValue, replacement);
  }
}
const hasOwnProp = Object.prototype.hasOwnProperty;
class Bundle {
  constructor(options = {}) {
    this.intro = options.intro || '';
    this.separator = options.separator !== undefined ? options.separator : '\n';
    this.sources = [];
    this.uniqueSources = [];
    this.uniqueSourceIndexByFilename = {};
  }
  addSource(source) {
    if (source instanceof MagicString$1) {
      return this.addSource({
        content: source,
        filename: source.filename,
        separator: this.separator
      });
    }
    if (!isObject$2(source) || !source.content) {
      throw new Error(
        'bundle.addSource() takes an object with a `content` property, which should be an instance of MagicString, and an optional `filename`'
      );
    }
    ['filename', 'ignoreList', 'indentExclusionRanges', 'separator'].forEach(
      option => {
        if (!hasOwnProp.call(source, option))
          source[option] = source.content[option];
      }
    );
    if (source.separator === undefined) {
      source.separator = this.separator;
    }
    if (source.filename) {
      if (!hasOwnProp.call(this.uniqueSourceIndexByFilename, source.filename)) {
        this.uniqueSourceIndexByFilename[source.filename] =
          this.uniqueSources.length;
        this.uniqueSources.push({
          filename: source.filename,
          content: source.content.original
        });
      } else {
        const uniqueSource =
          this.uniqueSources[this.uniqueSourceIndexByFilename[source.filename]];
        if (source.content.original !== uniqueSource.content) {
          throw new Error(
            `Illegal source: same filename (${source.filename}), different contents`
          );
        }
      }
    }
    this.sources.push(source);
    return this;
  }
  append(str, options) {
    this.addSource({
      content: new MagicString$1(str),
      separator: (options && options.separator) || ''
    });
    return this;
  }
  clone() {
    const bundle = new Bundle({
      intro: this.intro,
      separator: this.separator
    });
    this.sources.forEach(source => {
      bundle.addSource({
        filename: source.filename,
        content: source.content.clone(),
        separator: source.separator
      });
    });
    return bundle;
  }
  generateDecodedMap(options = {}) {
    const names = [];
    let x_google_ignoreList = undefined;
    this.sources.forEach(source => {
      Object.keys(source.content.storedNames).forEach(name => {
        if (!~names.indexOf(name)) names.push(name);
      });
    });
    const mappings = new Mappings(options.hires);
    if (this.intro) {
      mappings.advance(this.intro);
    }
    this.sources.forEach((source, i) => {
      if (i > 0) {
        mappings.advance(this.separator);
      }
      const sourceIndex = source.filename
        ? this.uniqueSourceIndexByFilename[source.filename]
        : -1;
      const magicString = source.content;
      const locate = getLocator(magicString.original);
      if (magicString.intro) {
        mappings.advance(magicString.intro);
      }
      magicString.firstChunk.eachNext(chunk => {
        const loc = locate(chunk.start);
        if (chunk.intro.length) mappings.advance(chunk.intro);
        if (source.filename) {
          if (chunk.edited) {
            mappings.addEdit(
              sourceIndex,
              chunk.content,
              loc,
              chunk.storeName ? names.indexOf(chunk.original) : -1
            );
          } else {
            mappings.addUneditedChunk(
              sourceIndex,
              chunk,
              magicString.original,
              loc,
              magicString.sourcemapLocations
            );
          }
        } else {
          mappings.advance(chunk.content);
        }
        if (chunk.outro.length) mappings.advance(chunk.outro);
      });
      if (magicString.outro) {
        mappings.advance(magicString.outro);
      }
      if (source.ignoreList && sourceIndex !== -1) {
        if (x_google_ignoreList === undefined) {
          x_google_ignoreList = [];
        }
        x_google_ignoreList.push(sourceIndex);
      }
    });
    return {
      file: options.file ? options.file.split(/[/\\]/).pop() : undefined,
      sources: this.uniqueSources.map(source => {
        return options.file
          ? getRelativePath(options.file, source.filename)
          : source.filename;
      }),
      sourcesContent: this.uniqueSources.map(source => {
        return options.includeContent ? source.content : null;
      }),
      names,
      mappings: mappings.raw,
      x_google_ignoreList
    };
  }
  generateMap(options) {
    return new SourceMap(this.generateDecodedMap(options));
  }
  getIndentString() {
    const indentStringCounts = {};
    this.sources.forEach(source => {
      const indentStr = source.content._getRawIndentString();
      if (indentStr === null) return;
      if (!indentStringCounts[indentStr]) indentStringCounts[indentStr] = 0;
      indentStringCounts[indentStr] += 1;
    });
    return (
      Object.keys(indentStringCounts).sort((a, b) => {
        return indentStringCounts[a] - indentStringCounts[b];
      })[0] || '\t'
    );
  }
  indent(indentStr) {
    if (!arguments.length) {
      indentStr = this.getIndentString();
    }
    if (indentStr === '') return this;
    let trailingNewline = !this.intro || this.intro.slice(-1) === '\n';
    this.sources.forEach((source, i) => {
      const separator =
        source.separator !== undefined ? source.separator : this.separator;
      const indentStart =
        trailingNewline || (i > 0 && /\r?\n$/.test(separator));
      source.content.indent(indentStr, {
        exclude: source.indentExclusionRanges,
        indentStart
      });
      trailingNewline = source.content.lastChar() === '\n';
    });
    if (this.intro) {
      this.intro =
        indentStr +
        this.intro.replace(/^[^\n]/gm, (match, index) => {
          return index > 0 ? indentStr + match : match;
        });
    }
    return this;
  }
  prepend(str) {
    this.intro = str + this.intro;
    return this;
  }
  toString() {
    const body = this.sources
      .map((source, i) => {
        const separator =
          source.separator !== undefined ? source.separator : this.separator;
        const str = (i > 0 ? separator : '') + source.content.toString();
        return str;
      })
      .join('');
    return this.intro + body;
  }
  isEmpty() {
    if (this.intro.length && this.intro.trim()) return false;
    if (this.sources.some(source => !source.content.isEmpty())) return false;
    return true;
  }
  length() {
    return this.sources.reduce(
      (length, source) => length + source.content.length(),
      this.intro.length
    );
  }
  trimLines() {
    return this.trim('[\\r\\n]');
  }
  trim(charType) {
    return this.trimStart(charType).trimEnd(charType);
  }
  trimStart(charType) {
    const rx = new RegExp('^' + (charType || '\\s') + '+');
    this.intro = this.intro.replace(rx, '');
    if (!this.intro) {
      let source;
      let i = 0;
      do {
        source = this.sources[i++];
        if (!source) {
          break;
        }
      } while (!source.content.trimStartAborted(charType));
    }
    return this;
  }
  trimEnd(charType) {
    const rx = new RegExp((charType || '\\s') + '+$');
    let source;
    let i = this.sources.length - 1;
    do {
      source = this.sources[i--];
      if (!source) {
        this.intro = this.intro.replace(rx, '');
        break;
      }
    } while (!source.content.trimEndAborted(charType));
    return this;
  }
}
MagicString$1.Bundle = Bundle;
MagicString$1.SourceMap = SourceMap;
MagicString$1.default = MagicString$1;
var magicString_cjs = MagicString$1;

function commonjsRequire(path) {
  throw new Error(
    'Could not dynamically require "' +
      path +
      '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.'
  );
}

var ejs$1 = {};

var utils$2 = {};

(function (exports) {
  var regExpChars = /[|\\{}()[\]^$+*?.]/g;
  var hasOwnProperty = Object.prototype.hasOwnProperty;
  var hasOwn = function (obj, key) {
    return hasOwnProperty.apply(obj, [key]);
  };
  exports.escapeRegExpChars = function (string) {
    if (!string) {
      return '';
    }
    return String(string).replace(regExpChars, '\\$&');
  };
  var _ENCODE_HTML_RULES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&#34;',
    "'": '&#39;'
  };
  var _MATCH_HTML = /[&<>'"]/g;
  function encode_char(c) {
    return _ENCODE_HTML_RULES[c] || c;
  }
  var escapeFuncStr =
    'var _ENCODE_HTML_RULES = {\n' +
    '      "&": "&amp;"\n' +
    '    , "<": "&lt;"\n' +
    '    , ">": "&gt;"\n' +
    '    , \'"\': "&#34;"\n' +
    '    , "\'": "&#39;"\n' +
    '    }\n' +
    '  , _MATCH_HTML = /[&<>\'"]/g;\n' +
    'function encode_char(c) {\n' +
    '  return _ENCODE_HTML_RULES[c] || c;\n' +
    '};\n';
  exports.escapeXML = function (markup) {
    return markup == undefined
      ? ''
      : String(markup).replace(_MATCH_HTML, encode_char);
  };
  function escapeXMLToString() {
    return Function.prototype.toString.call(this) + ';\n' + escapeFuncStr;
  }
  try {
    if (typeof Object.defineProperty === 'function') {
      Object.defineProperty(exports.escapeXML, 'toString', {
        value: escapeXMLToString
      });
    } else {
      exports.escapeXML.toString = escapeXMLToString;
    }
  } catch (err) {
    console.warn(
      'Unable to set escapeXML.toString (is the Function prototype frozen?)'
    );
  }
  exports.shallowCopy = function (to, from) {
    from = from || {};
    if (to !== null && to !== undefined) {
      for (var p in from) {
        if (!hasOwn(from, p)) {
          continue;
        }
        if (p === '__proto__' || p === 'constructor') {
          continue;
        }
        to[p] = from[p];
      }
    }
    return to;
  };
  exports.shallowCopyFromList = function (to, from, list) {
    list = list || [];
    from = from || {};
    if (to !== null && to !== undefined) {
      for (var i = 0; i < list.length; i++) {
        var p = list[i];
        if (typeof from[p] != 'undefined') {
          if (!hasOwn(from, p)) {
            continue;
          }
          if (p === '__proto__' || p === 'constructor') {
            continue;
          }
          to[p] = from[p];
        }
      }
    }
    return to;
  };
  exports.cache = {
    _data: {},
    set: function (key, val) {
      this._data[key] = val;
    },
    get: function (key) {
      return this._data[key];
    },
    remove: function (key) {
      delete this._data[key];
    },
    reset: function () {
      this._data = {};
    }
  };
  exports.hyphenToCamel = function (str) {
    return str.replace(/-[a-z]/g, function (match) {
      return match[1].toUpperCase();
    });
  };
  exports.createNullProtoObjWherePossible = (function () {
    if (typeof Object.create == 'function') {
      return function () {
        return Object.create(null);
      };
    }
    if (!({ __proto__: null } instanceof Object)) {
      return function () {
        return { __proto__: null };
      };
    }
    return function () {
      return {};
    };
  })();
  exports.hasOwnOnlyObject = function (obj) {
    var o = exports.createNullProtoObjWherePossible();
    for (var p in obj) {
      if (hasOwn(obj, p)) {
        o[p] = obj[p];
      }
    }
    return o;
  };
})(utils$2);

var name = 'ejs';
var description = 'Embedded JavaScript templates';
var keywords = ['template', 'engine', 'ejs'];
var version = '3.1.10';
var author = 'Matthew Eernisse <mde@fleegix.org> (http://fleegix.org)';
var license = 'Apache-2.0';
var bin = {
  ejs: './bin/cli.js'
};
var main = './lib/ejs.js';
var jsdelivr = 'ejs.min.js';
var unpkg = 'ejs.min.js';
var repository = {
  type: 'git',
  url: 'git://github.com/mde/ejs.git'
};
var bugs = 'https://github.com/mde/ejs/issues';
var homepage = 'https://github.com/mde/ejs';
var dependencies = {
  jake: '^10.8.5'
};
var devDependencies = {
  browserify: '^16.5.1',
  eslint: '^6.8.0',
  'git-directory-deploy': '^1.5.1',
  jsdoc: '^4.0.2',
  'lru-cache': '^4.0.1',
  mocha: '^10.2.0',
  'uglify-js': '^3.3.16'
};
var engines = {
  node: '>=0.10.0'
};
var scripts = {
  test: 'npx jake test'
};
var require$$3 = {
  name: name,
  description: description,
  keywords: keywords,
  version: version,
  author: author,
  license: license,
  bin: bin,
  main: main,
  jsdelivr: jsdelivr,
  unpkg: unpkg,
  repository: repository,
  bugs: bugs,
  homepage: homepage,
  dependencies: dependencies,
  devDependencies: devDependencies,
  engines: engines,
  scripts: scripts
};

(function (exports) {
  /**
   * @file Embedded JavaScript templating engine. {@link http://ejs.co}
   * @author Matthew Eernisse <mde@fleegix.org>
   * @author Tiancheng "Timothy" Gu <timothygu99@gmail.com>
   * @project EJS
   * @license {@link http://www.apache.org/licenses/LICENSE-2.0 Apache License, Version 2.0}
   */
  var fs = require$$0__default['default'];
  var path = require$$1__default['default'];
  var utils = utils$2;
  var scopeOptionWarned = false;
  var _VERSION_STRING = require$$3.version;
  var _DEFAULT_OPEN_DELIMITER = '<';
  var _DEFAULT_CLOSE_DELIMITER = '>';
  var _DEFAULT_DELIMITER = '%';
  var _DEFAULT_LOCALS_NAME = 'locals';
  var _NAME = 'ejs';
  var _REGEX_STRING = '(<%%|%%>|<%=|<%-|<%_|<%#|<%|%>|-%>|_%>)';
  var _OPTS_PASSABLE_WITH_DATA = [
    'delimiter',
    'scope',
    'context',
    'debug',
    'compileDebug',
    'client',
    '_with',
    'rmWhitespace',
    'strict',
    'filename',
    'async'
  ];
  var _OPTS_PASSABLE_WITH_DATA_EXPRESS =
    _OPTS_PASSABLE_WITH_DATA.concat('cache');
  var _BOM = /^\uFEFF/;
  var _JS_IDENTIFIER = /^[a-zA-Z_$][0-9a-zA-Z_$]*$/;
  exports.cache = utils.cache;
  exports.fileLoader = fs.readFileSync;
  exports.localsName = _DEFAULT_LOCALS_NAME;
  exports.promiseImpl = new Function('return this;')().Promise;
  exports.resolveInclude = function (name, filename, isDir) {
    var dirname = path.dirname;
    var extname = path.extname;
    var resolve = path.resolve;
    var includePath = resolve(isDir ? filename : dirname(filename), name);
    var ext = extname(name);
    if (!ext) {
      includePath += '.ejs';
    }
    return includePath;
  };
  function resolvePaths(name, paths) {
    var filePath;
    if (
      paths.some(function (v) {
        filePath = exports.resolveInclude(name, v, true);
        return fs.existsSync(filePath);
      })
    ) {
      return filePath;
    }
  }
  function getIncludePath(path, options) {
    var includePath;
    var filePath;
    var views = options.views;
    var match = /^[A-Za-z]+:\\|^\//.exec(path);
    if (match && match.length) {
      path = path.replace(/^\/*/, '');
      if (Array.isArray(options.root)) {
        includePath = resolvePaths(path, options.root);
      } else {
        includePath = exports.resolveInclude(path, options.root || '/', true);
      }
    } else {
      if (options.filename) {
        filePath = exports.resolveInclude(path, options.filename);
        if (fs.existsSync(filePath)) {
          includePath = filePath;
        }
      }
      if (!includePath && Array.isArray(views)) {
        includePath = resolvePaths(path, views);
      }
      if (!includePath && typeof options.includer !== 'function') {
        throw new Error(
          'Could not find the include file "' +
            options.escapeFunction(path) +
            '"'
        );
      }
    }
    return includePath;
  }
  function handleCache(options, template) {
    var func;
    var filename = options.filename;
    var hasTemplate = arguments.length > 1;
    if (options.cache) {
      if (!filename) {
        throw new Error('cache option requires a filename');
      }
      func = exports.cache.get(filename);
      if (func) {
        return func;
      }
      if (!hasTemplate) {
        template = fileLoader(filename).toString().replace(_BOM, '');
      }
    } else if (!hasTemplate) {
      if (!filename) {
        throw new Error(
          'Internal EJS error: no file name or template ' + 'provided'
        );
      }
      template = fileLoader(filename).toString().replace(_BOM, '');
    }
    func = exports.compile(template, options);
    if (options.cache) {
      exports.cache.set(filename, func);
    }
    return func;
  }
  function tryHandleCache(options, data, cb) {
    var result;
    if (!cb) {
      if (typeof exports.promiseImpl == 'function') {
        return new exports.promiseImpl(function (resolve, reject) {
          try {
            result = handleCache(options)(data);
            resolve(result);
          } catch (err) {
            reject(err);
          }
        });
      } else {
        throw new Error('Please provide a callback function');
      }
    } else {
      try {
        result = handleCache(options)(data);
      } catch (err) {
        return cb(err);
      }
      cb(null, result);
    }
  }
  function fileLoader(filePath) {
    return exports.fileLoader(filePath);
  }
  function includeFile(path, options) {
    var opts = utils.shallowCopy(
      utils.createNullProtoObjWherePossible(),
      options
    );
    opts.filename = getIncludePath(path, opts);
    if (typeof options.includer === 'function') {
      var includerResult = options.includer(path, opts.filename);
      if (includerResult) {
        if (includerResult.filename) {
          opts.filename = includerResult.filename;
        }
        if (includerResult.template) {
          return handleCache(opts, includerResult.template);
        }
      }
    }
    return handleCache(opts);
  }
  function rethrow(err, str, flnm, lineno, esc) {
    var lines = str.split('\n');
    var start = Math.max(lineno - 3, 0);
    var end = Math.min(lines.length, lineno + 3);
    var filename = esc(flnm);
    var context = lines
      .slice(start, end)
      .map(function (line, i) {
        var curr = i + start + 1;
        return (curr == lineno ? ' >> ' : '    ') + curr + '| ' + line;
      })
      .join('\n');
    err.path = filename;
    err.message =
      (filename || 'ejs') +
      ':' +
      lineno +
      '\n' +
      context +
      '\n\n' +
      err.message;
    throw err;
  }
  function stripSemi(str) {
    return str.replace(/;(\s*$)/, '$1');
  }
  exports.compile = function compile(template, opts) {
    var templ;
    if (opts && opts.scope) {
      if (!scopeOptionWarned) {
        console.warn(
          '`scope` option is deprecated and will be removed in EJS 3'
        );
        scopeOptionWarned = true;
      }
      if (!opts.context) {
        opts.context = opts.scope;
      }
      delete opts.scope;
    }
    templ = new Template(template, opts);
    return templ.compile();
  };
  exports.render = function (template, d, o) {
    var data = d || utils.createNullProtoObjWherePossible();
    var opts = o || utils.createNullProtoObjWherePossible();
    if (arguments.length == 2) {
      utils.shallowCopyFromList(opts, data, _OPTS_PASSABLE_WITH_DATA);
    }
    return handleCache(opts, template)(data);
  };
  exports.renderFile = function () {
    var args = Array.prototype.slice.call(arguments);
    var filename = args.shift();
    var cb;
    var opts = { filename: filename };
    var data;
    var viewOpts;
    if (typeof arguments[arguments.length - 1] == 'function') {
      cb = args.pop();
    }
    if (args.length) {
      data = args.shift();
      if (args.length) {
        utils.shallowCopy(opts, args.pop());
      } else {
        if (data.settings) {
          if (data.settings.views) {
            opts.views = data.settings.views;
          }
          if (data.settings['view cache']) {
            opts.cache = true;
          }
          viewOpts = data.settings['view options'];
          if (viewOpts) {
            utils.shallowCopy(opts, viewOpts);
          }
        }
        utils.shallowCopyFromList(opts, data, _OPTS_PASSABLE_WITH_DATA_EXPRESS);
      }
      opts.filename = filename;
    } else {
      data = utils.createNullProtoObjWherePossible();
    }
    return tryHandleCache(opts, data, cb);
  };
  exports.Template = Template;
  exports.clearCache = function () {
    exports.cache.reset();
  };
  function Template(text, optsParam) {
    var opts = utils.hasOwnOnlyObject(optsParam);
    var options = utils.createNullProtoObjWherePossible();
    this.templateText = text;
    this.mode = null;
    this.truncate = false;
    this.currentLine = 1;
    this.source = '';
    options.client = opts.client || false;
    options.escapeFunction =
      opts.escape || opts.escapeFunction || utils.escapeXML;
    options.compileDebug = opts.compileDebug !== false;
    options.debug = !!opts.debug;
    options.filename = opts.filename;
    options.openDelimiter =
      opts.openDelimiter || exports.openDelimiter || _DEFAULT_OPEN_DELIMITER;
    options.closeDelimiter =
      opts.closeDelimiter || exports.closeDelimiter || _DEFAULT_CLOSE_DELIMITER;
    options.delimiter =
      opts.delimiter || exports.delimiter || _DEFAULT_DELIMITER;
    options.strict = opts.strict || false;
    options.context = opts.context;
    options.cache = opts.cache || false;
    options.rmWhitespace = opts.rmWhitespace;
    options.root = opts.root;
    options.includer = opts.includer;
    options.outputFunctionName = opts.outputFunctionName;
    options.localsName =
      opts.localsName || exports.localsName || _DEFAULT_LOCALS_NAME;
    options.views = opts.views;
    options.async = opts.async;
    options.destructuredLocals = opts.destructuredLocals;
    options.legacyInclude =
      typeof opts.legacyInclude != 'undefined' ? !!opts.legacyInclude : true;
    if (options.strict) {
      options._with = false;
    } else {
      options._with = typeof opts._with != 'undefined' ? opts._with : true;
    }
    this.opts = options;
    this.regex = this.createRegex();
  }
  Template.modes = {
    EVAL: 'eval',
    ESCAPED: 'escaped',
    RAW: 'raw',
    COMMENT: 'comment',
    LITERAL: 'literal'
  };
  Template.prototype = {
    createRegex: function () {
      var str = _REGEX_STRING;
      var delim = utils.escapeRegExpChars(this.opts.delimiter);
      var open = utils.escapeRegExpChars(this.opts.openDelimiter);
      var close = utils.escapeRegExpChars(this.opts.closeDelimiter);
      str = str.replace(/%/g, delim).replace(/</g, open).replace(/>/g, close);
      return new RegExp(str);
    },
    compile: function () {
      var src;
      var fn;
      var opts = this.opts;
      var prepended = '';
      var appended = '';
      var escapeFn = opts.escapeFunction;
      var ctor;
      var sanitizedFilename = opts.filename
        ? JSON.stringify(opts.filename)
        : 'undefined';
      if (!this.source) {
        this.generateSource();
        prepended +=
          '  var __output = "";\n' +
          '  function __append(s) { if (s !== undefined && s !== null) __output += s }\n';
        if (opts.outputFunctionName) {
          if (!_JS_IDENTIFIER.test(opts.outputFunctionName)) {
            throw new Error('outputFunctionName is not a valid JS identifier.');
          }
          prepended +=
            '  var ' + opts.outputFunctionName + ' = __append;' + '\n';
        }
        if (opts.localsName && !_JS_IDENTIFIER.test(opts.localsName)) {
          throw new Error('localsName is not a valid JS identifier.');
        }
        if (opts.destructuredLocals && opts.destructuredLocals.length) {
          var destructuring =
            '  var __locals = (' + opts.localsName + ' || {}),\n';
          for (var i = 0; i < opts.destructuredLocals.length; i++) {
            var name = opts.destructuredLocals[i];
            if (!_JS_IDENTIFIER.test(name)) {
              throw new Error(
                'destructuredLocals[' + i + '] is not a valid JS identifier.'
              );
            }
            if (i > 0) {
              destructuring += ',\n  ';
            }
            destructuring += name + ' = __locals.' + name;
          }
          prepended += destructuring + ';\n';
        }
        if (opts._with !== false) {
          prepended += '  with (' + opts.localsName + ' || {}) {' + '\n';
          appended += '  }' + '\n';
        }
        appended += '  return __output;' + '\n';
        this.source = prepended + this.source + appended;
      }
      if (opts.compileDebug) {
        src =
          'var __line = 1' +
          '\n' +
          '  , __lines = ' +
          JSON.stringify(this.templateText) +
          '\n' +
          '  , __filename = ' +
          sanitizedFilename +
          ';' +
          '\n' +
          'try {' +
          '\n' +
          this.source +
          '} catch (e) {' +
          '\n' +
          '  rethrow(e, __lines, __filename, __line, escapeFn);' +
          '\n' +
          '}' +
          '\n';
      } else {
        src = this.source;
      }
      if (opts.client) {
        src =
          'escapeFn = escapeFn || ' + escapeFn.toString() + ';' + '\n' + src;
        if (opts.compileDebug) {
          src = 'rethrow = rethrow || ' + rethrow.toString() + ';' + '\n' + src;
        }
      }
      if (opts.strict) {
        src = '"use strict";\n' + src;
      }
      if (opts.debug) {
        console.log(src);
      }
      if (opts.compileDebug && opts.filename) {
        src = src + '\n' + '//# sourceURL=' + sanitizedFilename + '\n';
      }
      try {
        if (opts.async) {
          try {
            ctor = new Function('return (async function(){}).constructor;')();
          } catch (e) {
            if (e instanceof SyntaxError) {
              throw new Error('This environment does not support async/await');
            } else {
              throw e;
            }
          }
        } else {
          ctor = Function;
        }
        fn = new ctor(opts.localsName + ', escapeFn, include, rethrow', src);
      } catch (e) {
        if (e instanceof SyntaxError) {
          if (opts.filename) {
            e.message += ' in ' + opts.filename;
          }
          e.message += ' while compiling ejs\n\n';
          e.message +=
            'If the above error is not helpful, you may want to try EJS-Lint:\n';
          e.message += 'https://github.com/RyanZim/EJS-Lint';
          if (!opts.async) {
            e.message += '\n';
            e.message +=
              'Or, if you meant to create an async function, pass `async: true` as an option.';
          }
        }
        throw e;
      }
      var returnedFn = opts.client
        ? fn
        : function anonymous(data) {
            var include = function (path, includeData) {
              var d = utils.shallowCopy(
                utils.createNullProtoObjWherePossible(),
                data
              );
              if (includeData) {
                d = utils.shallowCopy(d, includeData);
              }
              return includeFile(path, opts)(d);
            };
            return fn.apply(opts.context, [
              data || utils.createNullProtoObjWherePossible(),
              escapeFn,
              include,
              rethrow
            ]);
          };
      if (opts.filename && typeof Object.defineProperty === 'function') {
        var filename = opts.filename;
        var basename = path.basename(filename, path.extname(filename));
        try {
          Object.defineProperty(returnedFn, 'name', {
            value: basename,
            writable: false,
            enumerable: false,
            configurable: true
          });
        } catch (e) {}
      }
      return returnedFn;
    },
    generateSource: function () {
      var opts = this.opts;
      if (opts.rmWhitespace) {
        this.templateText = this.templateText
          .replace(/[\r\n]+/g, '\n')
          .replace(/^\s+|\s+$/gm, '');
      }
      this.templateText = this.templateText
        .replace(/[ \t]*<%_/gm, '<%_')
        .replace(/_%>[ \t]*/gm, '_%>');
      var self = this;
      var matches = this.parseTemplateText();
      var d = this.opts.delimiter;
      var o = this.opts.openDelimiter;
      var c = this.opts.closeDelimiter;
      if (matches && matches.length) {
        matches.forEach(function (line, index) {
          var closing;
          if (line.indexOf(o + d) === 0 && line.indexOf(o + d + d) !== 0) {
            closing = matches[index + 2];
            if (
              !(
                closing == d + c ||
                closing == '-' + d + c ||
                closing == '_' + d + c
              )
            ) {
              throw new Error(
                'Could not find matching close tag for "' + line + '".'
              );
            }
          }
          self.scanLine(line);
        });
      }
    },
    parseTemplateText: function () {
      var str = this.templateText;
      var pat = this.regex;
      var result = pat.exec(str);
      var arr = [];
      var firstPos;
      while (result) {
        firstPos = result.index;
        if (firstPos !== 0) {
          arr.push(str.substring(0, firstPos));
          str = str.slice(firstPos);
        }
        arr.push(result[0]);
        str = str.slice(result[0].length);
        result = pat.exec(str);
      }
      if (str) {
        arr.push(str);
      }
      return arr;
    },
    _addOutput: function (line) {
      if (this.truncate) {
        line = line.replace(/^(?:\r\n|\r|\n)/, '');
        this.truncate = false;
      }
      if (!line) {
        return line;
      }
      line = line.replace(/\\/g, '\\\\');
      line = line.replace(/\n/g, '\\n');
      line = line.replace(/\r/g, '\\r');
      line = line.replace(/"/g, '\\"');
      this.source += '    ; __append("' + line + '")' + '\n';
    },
    scanLine: function (line) {
      var self = this;
      var d = this.opts.delimiter;
      var o = this.opts.openDelimiter;
      var c = this.opts.closeDelimiter;
      var newLineCount = 0;
      newLineCount = line.split('\n').length - 1;
      switch (line) {
        case o + d:
        case o + d + '_':
          this.mode = Template.modes.EVAL;
          break;
        case o + d + '=':
          this.mode = Template.modes.ESCAPED;
          break;
        case o + d + '-':
          this.mode = Template.modes.RAW;
          break;
        case o + d + '#':
          this.mode = Template.modes.COMMENT;
          break;
        case o + d + d:
          this.mode = Template.modes.LITERAL;
          this.source +=
            '    ; __append("' + line.replace(o + d + d, o + d) + '")' + '\n';
          break;
        case d + d + c:
          this.mode = Template.modes.LITERAL;
          this.source +=
            '    ; __append("' + line.replace(d + d + c, d + c) + '")' + '\n';
          break;
        case d + c:
        case '-' + d + c:
        case '_' + d + c:
          if (this.mode == Template.modes.LITERAL) {
            this._addOutput(line);
          }
          this.mode = null;
          this.truncate = line.indexOf('-') === 0 || line.indexOf('_') === 0;
          break;
        default:
          if (this.mode) {
            switch (this.mode) {
              case Template.modes.EVAL:
              case Template.modes.ESCAPED:
              case Template.modes.RAW:
                if (line.lastIndexOf('//') > line.lastIndexOf('\n')) {
                  line += '\n';
                }
            }
            switch (this.mode) {
              case Template.modes.EVAL:
                this.source += '    ; ' + line + '\n';
                break;
              case Template.modes.ESCAPED:
                this.source +=
                  '    ; __append(escapeFn(' + stripSemi(line) + '))' + '\n';
                break;
              case Template.modes.RAW:
                this.source += '    ; __append(' + stripSemi(line) + ')' + '\n';
                break;
              case Template.modes.COMMENT:
                break;
              case Template.modes.LITERAL:
                this._addOutput(line);
                break;
            }
          } else {
            this._addOutput(line);
          }
      }
      if (self.opts.compileDebug && newLineCount) {
        this.currentLine += newLineCount;
        this.source += '    ; __line = ' + this.currentLine + '\n';
      }
    }
  };
  exports.escapeXML = utils.escapeXML;
  exports.__express = exports.renderFile;
  exports.VERSION = _VERSION_STRING;
  exports.name = _NAME;
  if (typeof window != 'undefined') {
    window.ejs = exports;
  }
})(ejs$1);

var ansiStyles$1 = { exports: {} };

var colorName;
var hasRequiredColorName;
function requireColorName() {
  if (hasRequiredColorName) return colorName;
  hasRequiredColorName = 1;
  colorName = {
    aliceblue: [240, 248, 255],
    antiquewhite: [250, 235, 215],
    aqua: [0, 255, 255],
    aquamarine: [127, 255, 212],
    azure: [240, 255, 255],
    beige: [245, 245, 220],
    bisque: [255, 228, 196],
    black: [0, 0, 0],
    blanchedalmond: [255, 235, 205],
    blue: [0, 0, 255],
    blueviolet: [138, 43, 226],
    brown: [165, 42, 42],
    burlywood: [222, 184, 135],
    cadetblue: [95, 158, 160],
    chartreuse: [127, 255, 0],
    chocolate: [210, 105, 30],
    coral: [255, 127, 80],
    cornflowerblue: [100, 149, 237],
    cornsilk: [255, 248, 220],
    crimson: [220, 20, 60],
    cyan: [0, 255, 255],
    darkblue: [0, 0, 139],
    darkcyan: [0, 139, 139],
    darkgoldenrod: [184, 134, 11],
    darkgray: [169, 169, 169],
    darkgreen: [0, 100, 0],
    darkgrey: [169, 169, 169],
    darkkhaki: [189, 183, 107],
    darkmagenta: [139, 0, 139],
    darkolivegreen: [85, 107, 47],
    darkorange: [255, 140, 0],
    darkorchid: [153, 50, 204],
    darkred: [139, 0, 0],
    darksalmon: [233, 150, 122],
    darkseagreen: [143, 188, 143],
    darkslateblue: [72, 61, 139],
    darkslategray: [47, 79, 79],
    darkslategrey: [47, 79, 79],
    darkturquoise: [0, 206, 209],
    darkviolet: [148, 0, 211],
    deeppink: [255, 20, 147],
    deepskyblue: [0, 191, 255],
    dimgray: [105, 105, 105],
    dimgrey: [105, 105, 105],
    dodgerblue: [30, 144, 255],
    firebrick: [178, 34, 34],
    floralwhite: [255, 250, 240],
    forestgreen: [34, 139, 34],
    fuchsia: [255, 0, 255],
    gainsboro: [220, 220, 220],
    ghostwhite: [248, 248, 255],
    gold: [255, 215, 0],
    goldenrod: [218, 165, 32],
    gray: [128, 128, 128],
    green: [0, 128, 0],
    greenyellow: [173, 255, 47],
    grey: [128, 128, 128],
    honeydew: [240, 255, 240],
    hotpink: [255, 105, 180],
    indianred: [205, 92, 92],
    indigo: [75, 0, 130],
    ivory: [255, 255, 240],
    khaki: [240, 230, 140],
    lavender: [230, 230, 250],
    lavenderblush: [255, 240, 245],
    lawngreen: [124, 252, 0],
    lemonchiffon: [255, 250, 205],
    lightblue: [173, 216, 230],
    lightcoral: [240, 128, 128],
    lightcyan: [224, 255, 255],
    lightgoldenrodyellow: [250, 250, 210],
    lightgray: [211, 211, 211],
    lightgreen: [144, 238, 144],
    lightgrey: [211, 211, 211],
    lightpink: [255, 182, 193],
    lightsalmon: [255, 160, 122],
    lightseagreen: [32, 178, 170],
    lightskyblue: [135, 206, 250],
    lightslategray: [119, 136, 153],
    lightslategrey: [119, 136, 153],
    lightsteelblue: [176, 196, 222],
    lightyellow: [255, 255, 224],
    lime: [0, 255, 0],
    limegreen: [50, 205, 50],
    linen: [250, 240, 230],
    magenta: [255, 0, 255],
    maroon: [128, 0, 0],
    mediumaquamarine: [102, 205, 170],
    mediumblue: [0, 0, 205],
    mediumorchid: [186, 85, 211],
    mediumpurple: [147, 112, 219],
    mediumseagreen: [60, 179, 113],
    mediumslateblue: [123, 104, 238],
    mediumspringgreen: [0, 250, 154],
    mediumturquoise: [72, 209, 204],
    mediumvioletred: [199, 21, 133],
    midnightblue: [25, 25, 112],
    mintcream: [245, 255, 250],
    mistyrose: [255, 228, 225],
    moccasin: [255, 228, 181],
    navajowhite: [255, 222, 173],
    navy: [0, 0, 128],
    oldlace: [253, 245, 230],
    olive: [128, 128, 0],
    olivedrab: [107, 142, 35],
    orange: [255, 165, 0],
    orangered: [255, 69, 0],
    orchid: [218, 112, 214],
    palegoldenrod: [238, 232, 170],
    palegreen: [152, 251, 152],
    paleturquoise: [175, 238, 238],
    palevioletred: [219, 112, 147],
    papayawhip: [255, 239, 213],
    peachpuff: [255, 218, 185],
    peru: [205, 133, 63],
    pink: [255, 192, 203],
    plum: [221, 160, 221],
    powderblue: [176, 224, 230],
    purple: [128, 0, 128],
    rebeccapurple: [102, 51, 153],
    red: [255, 0, 0],
    rosybrown: [188, 143, 143],
    royalblue: [65, 105, 225],
    saddlebrown: [139, 69, 19],
    salmon: [250, 128, 114],
    sandybrown: [244, 164, 96],
    seagreen: [46, 139, 87],
    seashell: [255, 245, 238],
    sienna: [160, 82, 45],
    silver: [192, 192, 192],
    skyblue: [135, 206, 235],
    slateblue: [106, 90, 205],
    slategray: [112, 128, 144],
    slategrey: [112, 128, 144],
    snow: [255, 250, 250],
    springgreen: [0, 255, 127],
    steelblue: [70, 130, 180],
    tan: [210, 180, 140],
    teal: [0, 128, 128],
    thistle: [216, 191, 216],
    tomato: [255, 99, 71],
    turquoise: [64, 224, 208],
    violet: [238, 130, 238],
    wheat: [245, 222, 179],
    white: [255, 255, 255],
    whitesmoke: [245, 245, 245],
    yellow: [255, 255, 0],
    yellowgreen: [154, 205, 50]
  };
  return colorName;
}

var conversions;
var hasRequiredConversions;
function requireConversions() {
  if (hasRequiredConversions) return conversions;
  hasRequiredConversions = 1;
  const cssKeywords = requireColorName();
  const reverseKeywords = {};
  for (const key of Object.keys(cssKeywords)) {
    reverseKeywords[cssKeywords[key]] = key;
  }
  const convert = {
    rgb: { channels: 3, labels: 'rgb' },
    hsl: { channels: 3, labels: 'hsl' },
    hsv: { channels: 3, labels: 'hsv' },
    hwb: { channels: 3, labels: 'hwb' },
    cmyk: { channels: 4, labels: 'cmyk' },
    xyz: { channels: 3, labels: 'xyz' },
    lab: { channels: 3, labels: 'lab' },
    lch: { channels: 3, labels: 'lch' },
    hex: { channels: 1, labels: ['hex'] },
    keyword: { channels: 1, labels: ['keyword'] },
    ansi16: { channels: 1, labels: ['ansi16'] },
    ansi256: { channels: 1, labels: ['ansi256'] },
    hcg: { channels: 3, labels: ['h', 'c', 'g'] },
    apple: { channels: 3, labels: ['r16', 'g16', 'b16'] },
    gray: { channels: 1, labels: ['gray'] }
  };
  conversions = convert;
  for (const model of Object.keys(convert)) {
    if (!('channels' in convert[model])) {
      throw new Error('missing channels property: ' + model);
    }
    if (!('labels' in convert[model])) {
      throw new Error('missing channel labels property: ' + model);
    }
    if (convert[model].labels.length !== convert[model].channels) {
      throw new Error('channel and label counts mismatch: ' + model);
    }
    const { channels, labels } = convert[model];
    delete convert[model].channels;
    delete convert[model].labels;
    Object.defineProperty(convert[model], 'channels', { value: channels });
    Object.defineProperty(convert[model], 'labels', { value: labels });
  }
  convert.rgb.hsl = function (rgb) {
    const r = rgb[0] / 255;
    const g = rgb[1] / 255;
    const b = rgb[2] / 255;
    const min = Math.min(r, g, b);
    const max = Math.max(r, g, b);
    const delta = max - min;
    let h;
    let s;
    if (max === min) {
      h = 0;
    } else if (r === max) {
      h = (g - b) / delta;
    } else if (g === max) {
      h = 2 + (b - r) / delta;
    } else if (b === max) {
      h = 4 + (r - g) / delta;
    }
    h = Math.min(h * 60, 360);
    if (h < 0) {
      h += 360;
    }
    const l = (min + max) / 2;
    if (max === min) {
      s = 0;
    } else if (l <= 0.5) {
      s = delta / (max + min);
    } else {
      s = delta / (2 - max - min);
    }
    return [h, s * 100, l * 100];
  };
  convert.rgb.hsv = function (rgb) {
    let rdif;
    let gdif;
    let bdif;
    let h;
    let s;
    const r = rgb[0] / 255;
    const g = rgb[1] / 255;
    const b = rgb[2] / 255;
    const v = Math.max(r, g, b);
    const diff = v - Math.min(r, g, b);
    const diffc = function (c) {
      return (v - c) / 6 / diff + 1 / 2;
    };
    if (diff === 0) {
      h = 0;
      s = 0;
    } else {
      s = diff / v;
      rdif = diffc(r);
      gdif = diffc(g);
      bdif = diffc(b);
      if (r === v) {
        h = bdif - gdif;
      } else if (g === v) {
        h = 1 / 3 + rdif - bdif;
      } else if (b === v) {
        h = 2 / 3 + gdif - rdif;
      }
      if (h < 0) {
        h += 1;
      } else if (h > 1) {
        h -= 1;
      }
    }
    return [h * 360, s * 100, v * 100];
  };
  convert.rgb.hwb = function (rgb) {
    const r = rgb[0];
    const g = rgb[1];
    let b = rgb[2];
    const h = convert.rgb.hsl(rgb)[0];
    const w = (1 / 255) * Math.min(r, Math.min(g, b));
    b = 1 - (1 / 255) * Math.max(r, Math.max(g, b));
    return [h, w * 100, b * 100];
  };
  convert.rgb.cmyk = function (rgb) {
    const r = rgb[0] / 255;
    const g = rgb[1] / 255;
    const b = rgb[2] / 255;
    const k = Math.min(1 - r, 1 - g, 1 - b);
    const c = (1 - r - k) / (1 - k) || 0;
    const m = (1 - g - k) / (1 - k) || 0;
    const y = (1 - b - k) / (1 - k) || 0;
    return [c * 100, m * 100, y * 100, k * 100];
  };
  function comparativeDistance(x, y) {
    return (x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 + (x[2] - y[2]) ** 2;
  }
  convert.rgb.keyword = function (rgb) {
    const reversed = reverseKeywords[rgb];
    if (reversed) {
      return reversed;
    }
    let currentClosestDistance = Infinity;
    let currentClosestKeyword;
    for (const keyword of Object.keys(cssKeywords)) {
      const value = cssKeywords[keyword];
      const distance = comparativeDistance(rgb, value);
      if (distance < currentClosestDistance) {
        currentClosestDistance = distance;
        currentClosestKeyword = keyword;
      }
    }
    return currentClosestKeyword;
  };
  convert.keyword.rgb = function (keyword) {
    return cssKeywords[keyword];
  };
  convert.rgb.xyz = function (rgb) {
    let r = rgb[0] / 255;
    let g = rgb[1] / 255;
    let b = rgb[2] / 255;
    r = r > 0.04045 ? ((r + 0.055) / 1.055) ** 2.4 : r / 12.92;
    g = g > 0.04045 ? ((g + 0.055) / 1.055) ** 2.4 : g / 12.92;
    b = b > 0.04045 ? ((b + 0.055) / 1.055) ** 2.4 : b / 12.92;
    const x = r * 0.4124 + g * 0.3576 + b * 0.1805;
    const y = r * 0.2126 + g * 0.7152 + b * 0.0722;
    const z = r * 0.0193 + g * 0.1192 + b * 0.9505;
    return [x * 100, y * 100, z * 100];
  };
  convert.rgb.lab = function (rgb) {
    const xyz = convert.rgb.xyz(rgb);
    let x = xyz[0];
    let y = xyz[1];
    let z = xyz[2];
    x /= 95.047;
    y /= 100;
    z /= 108.883;
    x = x > 0.008856 ? x ** (1 / 3) : 7.787 * x + 16 / 116;
    y = y > 0.008856 ? y ** (1 / 3) : 7.787 * y + 16 / 116;
    z = z > 0.008856 ? z ** (1 / 3) : 7.787 * z + 16 / 116;
    const l = 116 * y - 16;
    const a = 500 * (x - y);
    const b = 200 * (y - z);
    return [l, a, b];
  };
  convert.hsl.rgb = function (hsl) {
    const h = hsl[0] / 360;
    const s = hsl[1] / 100;
    const l = hsl[2] / 100;
    let t2;
    let t3;
    let val;
    if (s === 0) {
      val = l * 255;
      return [val, val, val];
    }
    if (l < 0.5) {
      t2 = l * (1 + s);
    } else {
      t2 = l + s - l * s;
    }
    const t1 = 2 * l - t2;
    const rgb = [0, 0, 0];
    for (let i = 0; i < 3; i++) {
      t3 = h + (1 / 3) * -(i - 1);
      if (t3 < 0) {
        t3++;
      }
      if (t3 > 1) {
        t3--;
      }
      if (6 * t3 < 1) {
        val = t1 + (t2 - t1) * 6 * t3;
      } else if (2 * t3 < 1) {
        val = t2;
      } else if (3 * t3 < 2) {
        val = t1 + (t2 - t1) * (2 / 3 - t3) * 6;
      } else {
        val = t1;
      }
      rgb[i] = val * 255;
    }
    return rgb;
  };
  convert.hsl.hsv = function (hsl) {
    const h = hsl[0];
    let s = hsl[1] / 100;
    let l = hsl[2] / 100;
    let smin = s;
    const lmin = Math.max(l, 0.01);
    l *= 2;
    s *= l <= 1 ? l : 2 - l;
    smin *= lmin <= 1 ? lmin : 2 - lmin;
    const v = (l + s) / 2;
    const sv = l === 0 ? (2 * smin) / (lmin + smin) : (2 * s) / (l + s);
    return [h, sv * 100, v * 100];
  };
  convert.hsv.rgb = function (hsv) {
    const h = hsv[0] / 60;
    const s = hsv[1] / 100;
    let v = hsv[2] / 100;
    const hi = Math.floor(h) % 6;
    const f = h - Math.floor(h);
    const p = 255 * v * (1 - s);
    const q = 255 * v * (1 - s * f);
    const t = 255 * v * (1 - s * (1 - f));
    v *= 255;
    switch (hi) {
      case 0:
        return [v, t, p];
      case 1:
        return [q, v, p];
      case 2:
        return [p, v, t];
      case 3:
        return [p, q, v];
      case 4:
        return [t, p, v];
      case 5:
        return [v, p, q];
    }
  };
  convert.hsv.hsl = function (hsv) {
    const h = hsv[0];
    const s = hsv[1] / 100;
    const v = hsv[2] / 100;
    const vmin = Math.max(v, 0.01);
    let sl;
    let l;
    l = (2 - s) * v;
    const lmin = (2 - s) * vmin;
    sl = s * vmin;
    sl /= lmin <= 1 ? lmin : 2 - lmin;
    sl = sl || 0;
    l /= 2;
    return [h, sl * 100, l * 100];
  };
  convert.hwb.rgb = function (hwb) {
    const h = hwb[0] / 360;
    let wh = hwb[1] / 100;
    let bl = hwb[2] / 100;
    const ratio = wh + bl;
    let f;
    if (ratio > 1) {
      wh /= ratio;
      bl /= ratio;
    }
    const i = Math.floor(6 * h);
    const v = 1 - bl;
    f = 6 * h - i;
    if ((i & 0x01) !== 0) {
      f = 1 - f;
    }
    const n = wh + f * (v - wh);
    let r;
    let g;
    let b;
    switch (i) {
      default:
      case 6:
      case 0:
        r = v;
        g = n;
        b = wh;
        break;
      case 1:
        r = n;
        g = v;
        b = wh;
        break;
      case 2:
        r = wh;
        g = v;
        b = n;
        break;
      case 3:
        r = wh;
        g = n;
        b = v;
        break;
      case 4:
        r = n;
        g = wh;
        b = v;
        break;
      case 5:
        r = v;
        g = wh;
        b = n;
        break;
    }
    return [r * 255, g * 255, b * 255];
  };
  convert.cmyk.rgb = function (cmyk) {
    const c = cmyk[0] / 100;
    const m = cmyk[1] / 100;
    const y = cmyk[2] / 100;
    const k = cmyk[3] / 100;
    const r = 1 - Math.min(1, c * (1 - k) + k);
    const g = 1 - Math.min(1, m * (1 - k) + k);
    const b = 1 - Math.min(1, y * (1 - k) + k);
    return [r * 255, g * 255, b * 255];
  };
  convert.xyz.rgb = function (xyz) {
    const x = xyz[0] / 100;
    const y = xyz[1] / 100;
    const z = xyz[2] / 100;
    let r;
    let g;
    let b;
    r = x * 3.2406 + y * -1.5372 + z * -0.4986;
    g = x * -0.9689 + y * 1.8758 + z * 0.0415;
    b = x * 0.0557 + y * -0.204 + z * 1.057;
    r = r > 0.0031308 ? 1.055 * r ** (1.0 / 2.4) - 0.055 : r * 12.92;
    g = g > 0.0031308 ? 1.055 * g ** (1.0 / 2.4) - 0.055 : g * 12.92;
    b = b > 0.0031308 ? 1.055 * b ** (1.0 / 2.4) - 0.055 : b * 12.92;
    r = Math.min(Math.max(0, r), 1);
    g = Math.min(Math.max(0, g), 1);
    b = Math.min(Math.max(0, b), 1);
    return [r * 255, g * 255, b * 255];
  };
  convert.xyz.lab = function (xyz) {
    let x = xyz[0];
    let y = xyz[1];
    let z = xyz[2];
    x /= 95.047;
    y /= 100;
    z /= 108.883;
    x = x > 0.008856 ? x ** (1 / 3) : 7.787 * x + 16 / 116;
    y = y > 0.008856 ? y ** (1 / 3) : 7.787 * y + 16 / 116;
    z = z > 0.008856 ? z ** (1 / 3) : 7.787 * z + 16 / 116;
    const l = 116 * y - 16;
    const a = 500 * (x - y);
    const b = 200 * (y - z);
    return [l, a, b];
  };
  convert.lab.xyz = function (lab) {
    const l = lab[0];
    const a = lab[1];
    const b = lab[2];
    let x;
    let y;
    let z;
    y = (l + 16) / 116;
    x = a / 500 + y;
    z = y - b / 200;
    const y2 = y ** 3;
    const x2 = x ** 3;
    const z2 = z ** 3;
    y = y2 > 0.008856 ? y2 : (y - 16 / 116) / 7.787;
    x = x2 > 0.008856 ? x2 : (x - 16 / 116) / 7.787;
    z = z2 > 0.008856 ? z2 : (z - 16 / 116) / 7.787;
    x *= 95.047;
    y *= 100;
    z *= 108.883;
    return [x, y, z];
  };
  convert.lab.lch = function (lab) {
    const l = lab[0];
    const a = lab[1];
    const b = lab[2];
    let h;
    const hr = Math.atan2(b, a);
    h = (hr * 360) / 2 / Math.PI;
    if (h < 0) {
      h += 360;
    }
    const c = Math.sqrt(a * a + b * b);
    return [l, c, h];
  };
  convert.lch.lab = function (lch) {
    const l = lch[0];
    const c = lch[1];
    const h = lch[2];
    const hr = (h / 360) * 2 * Math.PI;
    const a = c * Math.cos(hr);
    const b = c * Math.sin(hr);
    return [l, a, b];
  };
  convert.rgb.ansi16 = function (args, saturation = null) {
    const [r, g, b] = args;
    let value = saturation === null ? convert.rgb.hsv(args)[2] : saturation;
    value = Math.round(value / 50);
    if (value === 0) {
      return 30;
    }
    let ansi =
      30 +
      ((Math.round(b / 255) << 2) |
        (Math.round(g / 255) << 1) |
        Math.round(r / 255));
    if (value === 2) {
      ansi += 60;
    }
    return ansi;
  };
  convert.hsv.ansi16 = function (args) {
    return convert.rgb.ansi16(convert.hsv.rgb(args), args[2]);
  };
  convert.rgb.ansi256 = function (args) {
    const r = args[0];
    const g = args[1];
    const b = args[2];
    if (r === g && g === b) {
      if (r < 8) {
        return 16;
      }
      if (r > 248) {
        return 231;
      }
      return Math.round(((r - 8) / 247) * 24) + 232;
    }
    const ansi =
      16 +
      36 * Math.round((r / 255) * 5) +
      6 * Math.round((g / 255) * 5) +
      Math.round((b / 255) * 5);
    return ansi;
  };
  convert.ansi16.rgb = function (args) {
    let color = args % 10;
    if (color === 0 || color === 7) {
      if (args > 50) {
        color += 3.5;
      }
      color = (color / 10.5) * 255;
      return [color, color, color];
    }
    const mult = (~~(args > 50) + 1) * 0.5;
    const r = (color & 1) * mult * 255;
    const g = ((color >> 1) & 1) * mult * 255;
    const b = ((color >> 2) & 1) * mult * 255;
    return [r, g, b];
  };
  convert.ansi256.rgb = function (args) {
    if (args >= 232) {
      const c = (args - 232) * 10 + 8;
      return [c, c, c];
    }
    args -= 16;
    let rem;
    const r = (Math.floor(args / 36) / 5) * 255;
    const g = (Math.floor((rem = args % 36) / 6) / 5) * 255;
    const b = ((rem % 6) / 5) * 255;
    return [r, g, b];
  };
  convert.rgb.hex = function (args) {
    const integer =
      ((Math.round(args[0]) & 0xff) << 16) +
      ((Math.round(args[1]) & 0xff) << 8) +
      (Math.round(args[2]) & 0xff);
    const string = integer.toString(16).toUpperCase();
    return '000000'.substring(string.length) + string;
  };
  convert.hex.rgb = function (args) {
    const match = args.toString(16).match(/[a-f0-9]{6}|[a-f0-9]{3}/i);
    if (!match) {
      return [0, 0, 0];
    }
    let colorString = match[0];
    if (match[0].length === 3) {
      colorString = colorString
        .split('')
        .map(char => {
          return char + char;
        })
        .join('');
    }
    const integer = parseInt(colorString, 16);
    const r = (integer >> 16) & 0xff;
    const g = (integer >> 8) & 0xff;
    const b = integer & 0xff;
    return [r, g, b];
  };
  convert.rgb.hcg = function (rgb) {
    const r = rgb[0] / 255;
    const g = rgb[1] / 255;
    const b = rgb[2] / 255;
    const max = Math.max(Math.max(r, g), b);
    const min = Math.min(Math.min(r, g), b);
    const chroma = max - min;
    let grayscale;
    let hue;
    if (chroma < 1) {
      grayscale = min / (1 - chroma);
    } else {
      grayscale = 0;
    }
    if (chroma <= 0) {
      hue = 0;
    } else if (max === r) {
      hue = ((g - b) / chroma) % 6;
    } else if (max === g) {
      hue = 2 + (b - r) / chroma;
    } else {
      hue = 4 + (r - g) / chroma;
    }
    hue /= 6;
    hue %= 1;
    return [hue * 360, chroma * 100, grayscale * 100];
  };
  convert.hsl.hcg = function (hsl) {
    const s = hsl[1] / 100;
    const l = hsl[2] / 100;
    const c = l < 0.5 ? 2.0 * s * l : 2.0 * s * (1.0 - l);
    let f = 0;
    if (c < 1.0) {
      f = (l - 0.5 * c) / (1.0 - c);
    }
    return [hsl[0], c * 100, f * 100];
  };
  convert.hsv.hcg = function (hsv) {
    const s = hsv[1] / 100;
    const v = hsv[2] / 100;
    const c = s * v;
    let f = 0;
    if (c < 1.0) {
      f = (v - c) / (1 - c);
    }
    return [hsv[0], c * 100, f * 100];
  };
  convert.hcg.rgb = function (hcg) {
    const h = hcg[0] / 360;
    const c = hcg[1] / 100;
    const g = hcg[2] / 100;
    if (c === 0.0) {
      return [g * 255, g * 255, g * 255];
    }
    const pure = [0, 0, 0];
    const hi = (h % 1) * 6;
    const v = hi % 1;
    const w = 1 - v;
    let mg = 0;
    switch (Math.floor(hi)) {
      case 0:
        pure[0] = 1;
        pure[1] = v;
        pure[2] = 0;
        break;
      case 1:
        pure[0] = w;
        pure[1] = 1;
        pure[2] = 0;
        break;
      case 2:
        pure[0] = 0;
        pure[1] = 1;
        pure[2] = v;
        break;
      case 3:
        pure[0] = 0;
        pure[1] = w;
        pure[2] = 1;
        break;
      case 4:
        pure[0] = v;
        pure[1] = 0;
        pure[2] = 1;
        break;
      default:
        pure[0] = 1;
        pure[1] = 0;
        pure[2] = w;
    }
    mg = (1.0 - c) * g;
    return [
      (c * pure[0] + mg) * 255,
      (c * pure[1] + mg) * 255,
      (c * pure[2] + mg) * 255
    ];
  };
  convert.hcg.hsv = function (hcg) {
    const c = hcg[1] / 100;
    const g = hcg[2] / 100;
    const v = c + g * (1.0 - c);
    let f = 0;
    if (v > 0.0) {
      f = c / v;
    }
    return [hcg[0], f * 100, v * 100];
  };
  convert.hcg.hsl = function (hcg) {
    const c = hcg[1] / 100;
    const g = hcg[2] / 100;
    const l = g * (1.0 - c) + 0.5 * c;
    let s = 0;
    if (l > 0.0 && l < 0.5) {
      s = c / (2 * l);
    } else if (l >= 0.5 && l < 1.0) {
      s = c / (2 * (1 - l));
    }
    return [hcg[0], s * 100, l * 100];
  };
  convert.hcg.hwb = function (hcg) {
    const c = hcg[1] / 100;
    const g = hcg[2] / 100;
    const v = c + g * (1.0 - c);
    return [hcg[0], (v - c) * 100, (1 - v) * 100];
  };
  convert.hwb.hcg = function (hwb) {
    const w = hwb[1] / 100;
    const b = hwb[2] / 100;
    const v = 1 - b;
    const c = v - w;
    let g = 0;
    if (c < 1) {
      g = (v - c) / (1 - c);
    }
    return [hwb[0], c * 100, g * 100];
  };
  convert.apple.rgb = function (apple) {
    return [
      (apple[0] / 65535) * 255,
      (apple[1] / 65535) * 255,
      (apple[2] / 65535) * 255
    ];
  };
  convert.rgb.apple = function (rgb) {
    return [
      (rgb[0] / 255) * 65535,
      (rgb[1] / 255) * 65535,
      (rgb[2] / 255) * 65535
    ];
  };
  convert.gray.rgb = function (args) {
    return [
      (args[0] / 100) * 255,
      (args[0] / 100) * 255,
      (args[0] / 100) * 255
    ];
  };
  convert.gray.hsl = function (args) {
    return [0, 0, args[0]];
  };
  convert.gray.hsv = convert.gray.hsl;
  convert.gray.hwb = function (gray) {
    return [0, 100, gray[0]];
  };
  convert.gray.cmyk = function (gray) {
    return [0, 0, 0, gray[0]];
  };
  convert.gray.lab = function (gray) {
    return [gray[0], 0, 0];
  };
  convert.gray.hex = function (gray) {
    const val = Math.round((gray[0] / 100) * 255) & 0xff;
    const integer = (val << 16) + (val << 8) + val;
    const string = integer.toString(16).toUpperCase();
    return '000000'.substring(string.length) + string;
  };
  convert.rgb.gray = function (rgb) {
    const val = (rgb[0] + rgb[1] + rgb[2]) / 3;
    return [(val / 255) * 100];
  };
  return conversions;
}

var route;
var hasRequiredRoute;
function requireRoute() {
  if (hasRequiredRoute) return route;
  hasRequiredRoute = 1;
  const conversions = requireConversions();
  function buildGraph() {
    const graph = {};
    const models = Object.keys(conversions);
    for (let len = models.length, i = 0; i < len; i++) {
      graph[models[i]] = {
        distance: -1,
        parent: null
      };
    }
    return graph;
  }
  function deriveBFS(fromModel) {
    const graph = buildGraph();
    const queue = [fromModel];
    graph[fromModel].distance = 0;
    while (queue.length) {
      const current = queue.pop();
      const adjacents = Object.keys(conversions[current]);
      for (let len = adjacents.length, i = 0; i < len; i++) {
        const adjacent = adjacents[i];
        const node = graph[adjacent];
        if (node.distance === -1) {
          node.distance = graph[current].distance + 1;
          node.parent = current;
          queue.unshift(adjacent);
        }
      }
    }
    return graph;
  }
  function link(from, to) {
    return function (args) {
      return to(from(args));
    };
  }
  function wrapConversion(toModel, graph) {
    const path = [graph[toModel].parent, toModel];
    let fn = conversions[graph[toModel].parent][toModel];
    let cur = graph[toModel].parent;
    while (graph[cur].parent) {
      path.unshift(graph[cur].parent);
      fn = link(conversions[graph[cur].parent][cur], fn);
      cur = graph[cur].parent;
    }
    fn.conversion = path;
    return fn;
  }
  route = function (fromModel) {
    const graph = deriveBFS(fromModel);
    const conversion = {};
    const models = Object.keys(graph);
    for (let len = models.length, i = 0; i < len; i++) {
      const toModel = models[i];
      const node = graph[toModel];
      if (node.parent === null) {
        continue;
      }
      conversion[toModel] = wrapConversion(toModel, graph);
    }
    return conversion;
  };
  return route;
}

var colorConvert;
var hasRequiredColorConvert;
function requireColorConvert() {
  if (hasRequiredColorConvert) return colorConvert;
  hasRequiredColorConvert = 1;
  const conversions = requireConversions();
  const route = requireRoute();
  const convert = {};
  const models = Object.keys(conversions);
  function wrapRaw(fn) {
    const wrappedFn = function (...args) {
      const arg0 = args[0];
      if (arg0 === undefined || arg0 === null) {
        return arg0;
      }
      if (arg0.length > 1) {
        args = arg0;
      }
      return fn(args);
    };
    if ('conversion' in fn) {
      wrappedFn.conversion = fn.conversion;
    }
    return wrappedFn;
  }
  function wrapRounded(fn) {
    const wrappedFn = function (...args) {
      const arg0 = args[0];
      if (arg0 === undefined || arg0 === null) {
        return arg0;
      }
      if (arg0.length > 1) {
        args = arg0;
      }
      const result = fn(args);
      if (typeof result === 'object') {
        for (let len = result.length, i = 0; i < len; i++) {
          result[i] = Math.round(result[i]);
        }
      }
      return result;
    };
    if ('conversion' in fn) {
      wrappedFn.conversion = fn.conversion;
    }
    return wrappedFn;
  }
  models.forEach(fromModel => {
    convert[fromModel] = {};
    Object.defineProperty(convert[fromModel], 'channels', {
      value: conversions[fromModel].channels
    });
    Object.defineProperty(convert[fromModel], 'labels', {
      value: conversions[fromModel].labels
    });
    const routes = route(fromModel);
    const routeModels = Object.keys(routes);
    routeModels.forEach(toModel => {
      const fn = routes[toModel];
      convert[fromModel][toModel] = wrapRounded(fn);
      convert[fromModel][toModel].raw = wrapRaw(fn);
    });
  });
  colorConvert = convert;
  return colorConvert;
}

(function (module) {
  const wrapAnsi16 =
    (fn, offset) =>
    (...args) => {
      const code = fn(...args);
      return `\u001B[${code + offset}m`;
    };
  const wrapAnsi256 =
    (fn, offset) =>
    (...args) => {
      const code = fn(...args);
      return `\u001B[${38 + offset};5;${code}m`;
    };
  const wrapAnsi16m =
    (fn, offset) =>
    (...args) => {
      const rgb = fn(...args);
      return `\u001B[${38 + offset};2;${rgb[0]};${rgb[1]};${rgb[2]}m`;
    };
  const ansi2ansi = n => n;
  const rgb2rgb = (r, g, b) => [r, g, b];
  const setLazyProperty = (object, property, get) => {
    Object.defineProperty(object, property, {
      get: () => {
        const value = get();
        Object.defineProperty(object, property, {
          value,
          enumerable: true,
          configurable: true
        });
        return value;
      },
      enumerable: true,
      configurable: true
    });
  };
  let colorConvert;
  const makeDynamicStyles = (wrap, targetSpace, identity, isBackground) => {
    if (colorConvert === undefined) {
      colorConvert = requireColorConvert();
    }
    const offset = isBackground ? 10 : 0;
    const styles = {};
    for (const [sourceSpace, suite] of Object.entries(colorConvert)) {
      const name = sourceSpace === 'ansi16' ? 'ansi' : sourceSpace;
      if (sourceSpace === targetSpace) {
        styles[name] = wrap(identity, offset);
      } else if (typeof suite === 'object') {
        styles[name] = wrap(suite[targetSpace], offset);
      }
    }
    return styles;
  };
  function assembleStyles() {
    const codes = new Map();
    const styles = {
      modifier: {
        reset: [0, 0],
        bold: [1, 22],
        dim: [2, 22],
        italic: [3, 23],
        underline: [4, 24],
        inverse: [7, 27],
        hidden: [8, 28],
        strikethrough: [9, 29]
      },
      color: {
        black: [30, 39],
        red: [31, 39],
        green: [32, 39],
        yellow: [33, 39],
        blue: [34, 39],
        magenta: [35, 39],
        cyan: [36, 39],
        white: [37, 39],
        blackBright: [90, 39],
        redBright: [91, 39],
        greenBright: [92, 39],
        yellowBright: [93, 39],
        blueBright: [94, 39],
        magentaBright: [95, 39],
        cyanBright: [96, 39],
        whiteBright: [97, 39]
      },
      bgColor: {
        bgBlack: [40, 49],
        bgRed: [41, 49],
        bgGreen: [42, 49],
        bgYellow: [43, 49],
        bgBlue: [44, 49],
        bgMagenta: [45, 49],
        bgCyan: [46, 49],
        bgWhite: [47, 49],
        bgBlackBright: [100, 49],
        bgRedBright: [101, 49],
        bgGreenBright: [102, 49],
        bgYellowBright: [103, 49],
        bgBlueBright: [104, 49],
        bgMagentaBright: [105, 49],
        bgCyanBright: [106, 49],
        bgWhiteBright: [107, 49]
      }
    };
    styles.color.gray = styles.color.blackBright;
    styles.bgColor.bgGray = styles.bgColor.bgBlackBright;
    styles.color.grey = styles.color.blackBright;
    styles.bgColor.bgGrey = styles.bgColor.bgBlackBright;
    for (const [groupName, group] of Object.entries(styles)) {
      for (const [styleName, style] of Object.entries(group)) {
        styles[styleName] = {
          open: `\u001B[${style[0]}m`,
          close: `\u001B[${style[1]}m`
        };
        group[styleName] = styles[styleName];
        codes.set(style[0], style[1]);
      }
      Object.defineProperty(styles, groupName, {
        value: group,
        enumerable: false
      });
    }
    Object.defineProperty(styles, 'codes', {
      value: codes,
      enumerable: false
    });
    styles.color.close = '\u001B[39m';
    styles.bgColor.close = '\u001B[49m';
    setLazyProperty(styles.color, 'ansi', () =>
      makeDynamicStyles(wrapAnsi16, 'ansi16', ansi2ansi, false)
    );
    setLazyProperty(styles.color, 'ansi256', () =>
      makeDynamicStyles(wrapAnsi256, 'ansi256', ansi2ansi, false)
    );
    setLazyProperty(styles.color, 'ansi16m', () =>
      makeDynamicStyles(wrapAnsi16m, 'rgb', rgb2rgb, false)
    );
    setLazyProperty(styles.bgColor, 'ansi', () =>
      makeDynamicStyles(wrapAnsi16, 'ansi16', ansi2ansi, true)
    );
    setLazyProperty(styles.bgColor, 'ansi256', () =>
      makeDynamicStyles(wrapAnsi256, 'ansi256', ansi2ansi, true)
    );
    setLazyProperty(styles.bgColor, 'ansi16m', () =>
      makeDynamicStyles(wrapAnsi16m, 'rgb', rgb2rgb, true)
    );
    return styles;
  }
  Object.defineProperty(module, 'exports', {
    enumerable: true,
    get: assembleStyles
  });
})(ansiStyles$1);

var hasFlag$1 = (flag, argv = process.argv) => {
  const prefix = flag.startsWith('-') ? '' : flag.length === 1 ? '-' : '--';
  const position = argv.indexOf(prefix + flag);
  const terminatorPosition = argv.indexOf('--');
  return (
    position !== -1 &&
    (terminatorPosition === -1 || position < terminatorPosition)
  );
};

const os = require$$0__default$1['default'];
const tty = require$$1__default$1['default'];
const hasFlag = hasFlag$1;
const { env } = process;
let forceColor;
if (
  hasFlag('no-color') ||
  hasFlag('no-colors') ||
  hasFlag('color=false') ||
  hasFlag('color=never')
) {
  forceColor = 0;
} else if (
  hasFlag('color') ||
  hasFlag('colors') ||
  hasFlag('color=true') ||
  hasFlag('color=always')
) {
  forceColor = 1;
}
if ('FORCE_COLOR' in env) {
  if (env.FORCE_COLOR === 'true') {
    forceColor = 1;
  } else if (env.FORCE_COLOR === 'false') {
    forceColor = 0;
  } else {
    forceColor =
      env.FORCE_COLOR.length === 0
        ? 1
        : Math.min(parseInt(env.FORCE_COLOR, 10), 3);
  }
}
function translateLevel(level) {
  if (level === 0) {
    return false;
  }
  return {
    level,
    hasBasic: true,
    has256: level >= 2,
    has16m: level >= 3
  };
}
function supportsColor(haveStream, streamIsTTY) {
  if (forceColor === 0) {
    return 0;
  }
  if (
    hasFlag('color=16m') ||
    hasFlag('color=full') ||
    hasFlag('color=truecolor')
  ) {
    return 3;
  }
  if (hasFlag('color=256')) {
    return 2;
  }
  if (haveStream && !streamIsTTY && forceColor === undefined) {
    return 0;
  }
  const min = forceColor || 0;
  if (env.TERM === 'dumb') {
    return min;
  }
  if (process.platform === 'win32') {
    const osRelease = os.release().split('.');
    if (Number(osRelease[0]) >= 10 && Number(osRelease[2]) >= 10586) {
      return Number(osRelease[2]) >= 14931 ? 3 : 2;
    }
    return 1;
  }
  if ('CI' in env) {
    if (
      [
        'TRAVIS',
        'CIRCLECI',
        'APPVEYOR',
        'GITLAB_CI',
        'GITHUB_ACTIONS',
        'BUILDKITE'
      ].some(sign => sign in env) ||
      env.CI_NAME === 'codeship'
    ) {
      return 1;
    }
    return min;
  }
  if ('TEAMCITY_VERSION' in env) {
    return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(env.TEAMCITY_VERSION) ? 1 : 0;
  }
  if (env.COLORTERM === 'truecolor') {
    return 3;
  }
  if ('TERM_PROGRAM' in env) {
    const version = parseInt(
      (env.TERM_PROGRAM_VERSION || '').split('.')[0],
      10
    );
    switch (env.TERM_PROGRAM) {
      case 'iTerm.app':
        return version >= 3 ? 3 : 2;
      case 'Apple_Terminal':
        return 2;
    }
  }
  if (/-256(color)?$/i.test(env.TERM)) {
    return 2;
  }
  if (
    /^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(env.TERM)
  ) {
    return 1;
  }
  if ('COLORTERM' in env) {
    return 1;
  }
  return min;
}
function getSupportLevel(stream) {
  const level = supportsColor(stream, stream && stream.isTTY);
  return translateLevel(level);
}
var supportsColor_1 = {
  supportsColor: getSupportLevel,
  stdout: translateLevel(supportsColor(true, tty.isatty(1))),
  stderr: translateLevel(supportsColor(true, tty.isatty(2)))
};

const stringReplaceAll$1 = (string, substring, replacer) => {
  let index = string.indexOf(substring);
  if (index === -1) {
    return string;
  }
  const substringLength = substring.length;
  let endIndex = 0;
  let returnValue = '';
  do {
    returnValue +=
      string.substr(endIndex, index - endIndex) + substring + replacer;
    endIndex = index + substringLength;
    index = string.indexOf(substring, endIndex);
  } while (index !== -1);
  returnValue += string.substr(endIndex);
  return returnValue;
};
const stringEncaseCRLFWithFirstIndex$1 = (string, prefix, postfix, index) => {
  let endIndex = 0;
  let returnValue = '';
  do {
    const gotCR = string[index - 1] === '\r';
    returnValue +=
      string.substr(endIndex, (gotCR ? index - 1 : index) - endIndex) +
      prefix +
      (gotCR ? '\r\n' : '\n') +
      postfix;
    endIndex = index + 1;
    index = string.indexOf('\n', endIndex);
  } while (index !== -1);
  returnValue += string.substr(endIndex);
  return returnValue;
};
var util = {
  stringReplaceAll: stringReplaceAll$1,
  stringEncaseCRLFWithFirstIndex: stringEncaseCRLFWithFirstIndex$1
};

var templates;
var hasRequiredTemplates;
function requireTemplates() {
  if (hasRequiredTemplates) return templates;
  hasRequiredTemplates = 1;
  const TEMPLATE_REGEX =
    /(?:\\(u(?:[a-f\d]{4}|\{[a-f\d]{1,6}\})|x[a-f\d]{2}|.))|(?:\{(~)?(\w+(?:\([^)]*\))?(?:\.\w+(?:\([^)]*\))?)*)(?:[ \t]|(?=\r?\n)))|(\})|((?:.|[\r\n\f])+?)/gi;
  const STYLE_REGEX = /(?:^|\.)(\w+)(?:\(([^)]*)\))?/g;
  const STRING_REGEX = /^(['"])((?:\\.|(?!\1)[^\\])*)\1$/;
  const ESCAPE_REGEX =
    /\\(u(?:[a-f\d]{4}|{[a-f\d]{1,6}})|x[a-f\d]{2}|.)|([^\\])/gi;
  const ESCAPES = new Map([
    ['n', '\n'],
    ['r', '\r'],
    ['t', '\t'],
    ['b', '\b'],
    ['f', '\f'],
    ['v', '\v'],
    ['0', '\0'],
    ['\\', '\\'],
    ['e', '\u001B'],
    ['a', '\u0007']
  ]);
  function unescape(c) {
    const u = c[0] === 'u';
    const bracket = c[1] === '{';
    if ((u && !bracket && c.length === 5) || (c[0] === 'x' && c.length === 3)) {
      return String.fromCharCode(parseInt(c.slice(1), 16));
    }
    if (u && bracket) {
      return String.fromCodePoint(parseInt(c.slice(2, -1), 16));
    }
    return ESCAPES.get(c) || c;
  }
  function parseArguments(name, arguments_) {
    const results = [];
    const chunks = arguments_.trim().split(/\s*,\s*/g);
    let matches;
    for (const chunk of chunks) {
      const number = Number(chunk);
      if (!Number.isNaN(number)) {
        results.push(number);
      } else if ((matches = chunk.match(STRING_REGEX))) {
        results.push(
          matches[2].replace(ESCAPE_REGEX, (m, escape, character) =>
            escape ? unescape(escape) : character
          )
        );
      } else {
        throw new Error(
          `Invalid Chalk template style argument: ${chunk} (in style '${name}')`
        );
      }
    }
    return results;
  }
  function parseStyle(style) {
    STYLE_REGEX.lastIndex = 0;
    const results = [];
    let matches;
    while ((matches = STYLE_REGEX.exec(style)) !== null) {
      const name = matches[1];
      if (matches[2]) {
        const args = parseArguments(name, matches[2]);
        results.push([name].concat(args));
      } else {
        results.push([name]);
      }
    }
    return results;
  }
  function buildStyle(chalk, styles) {
    const enabled = {};
    for (const layer of styles) {
      for (const style of layer.styles) {
        enabled[style[0]] = layer.inverse ? null : style.slice(1);
      }
    }
    let current = chalk;
    for (const [styleName, styles] of Object.entries(enabled)) {
      if (!Array.isArray(styles)) {
        continue;
      }
      if (!(styleName in current)) {
        throw new Error(`Unknown Chalk style: ${styleName}`);
      }
      current =
        styles.length > 0 ? current[styleName](...styles) : current[styleName];
    }
    return current;
  }
  templates = (chalk, temporary) => {
    const styles = [];
    const chunks = [];
    let chunk = [];
    temporary.replace(
      TEMPLATE_REGEX,
      (m, escapeCharacter, inverse, style, close, character) => {
        if (escapeCharacter) {
          chunk.push(unescape(escapeCharacter));
        } else if (style) {
          const string = chunk.join('');
          chunk = [];
          chunks.push(
            styles.length === 0 ? string : buildStyle(chalk, styles)(string)
          );
          styles.push({ inverse, styles: parseStyle(style) });
        } else if (close) {
          if (styles.length === 0) {
            throw new Error('Found extraneous } in Chalk template literal');
          }
          chunks.push(buildStyle(chalk, styles)(chunk.join('')));
          chunk = [];
          styles.pop();
        } else {
          chunk.push(character);
        }
      }
    );
    chunks.push(chunk.join(''));
    if (styles.length > 0) {
      const errMessage = `Chalk template literal is missing ${
        styles.length
      } closing bracket${styles.length === 1 ? '' : 's'} (\`}\`)`;
      throw new Error(errMessage);
    }
    return chunks.join('');
  };
  return templates;
}

const ansiStyles = ansiStyles$1.exports;
const { stdout: stdoutColor, stderr: stderrColor } = supportsColor_1;
const { stringReplaceAll, stringEncaseCRLFWithFirstIndex } = util;
const { isArray: isArray$1 } = Array;
const levelMapping = ['ansi', 'ansi', 'ansi256', 'ansi16m'];
const styles = Object.create(null);
const applyOptions = (object, options = {}) => {
  if (
    options.level &&
    !(
      Number.isInteger(options.level) &&
      options.level >= 0 &&
      options.level <= 3
    )
  ) {
    throw new Error('The `level` option should be an integer from 0 to 3');
  }
  const colorLevel = stdoutColor ? stdoutColor.level : 0;
  object.level = options.level === undefined ? colorLevel : options.level;
};
class ChalkClass {
  constructor(options) {
    return chalkFactory(options);
  }
}
const chalkFactory = options => {
  const chalk = {};
  applyOptions(chalk, options);
  chalk.template = (...arguments_) => chalkTag(chalk.template, ...arguments_);
  Object.setPrototypeOf(chalk, Chalk.prototype);
  Object.setPrototypeOf(chalk.template, chalk);
  chalk.template.constructor = () => {
    throw new Error(
      '`chalk.constructor()` is deprecated. Use `new chalk.Instance()` instead.'
    );
  };
  chalk.template.Instance = ChalkClass;
  return chalk.template;
};
function Chalk(options) {
  return chalkFactory(options);
}
for (const [styleName, style] of Object.entries(ansiStyles)) {
  styles[styleName] = {
    get() {
      const builder = createBuilder(
        this,
        createStyler(style.open, style.close, this._styler),
        this._isEmpty
      );
      Object.defineProperty(this, styleName, { value: builder });
      return builder;
    }
  };
}
styles.visible = {
  get() {
    const builder = createBuilder(this, this._styler, true);
    Object.defineProperty(this, 'visible', { value: builder });
    return builder;
  }
};
const usedModels = [
  'rgb',
  'hex',
  'keyword',
  'hsl',
  'hsv',
  'hwb',
  'ansi',
  'ansi256'
];
for (const model of usedModels) {
  styles[model] = {
    get() {
      const { level } = this;
      return function (...arguments_) {
        const styler = createStyler(
          ansiStyles.color[levelMapping[level]][model](...arguments_),
          ansiStyles.color.close,
          this._styler
        );
        return createBuilder(this, styler, this._isEmpty);
      };
    }
  };
}
for (const model of usedModels) {
  const bgModel = 'bg' + model[0].toUpperCase() + model.slice(1);
  styles[bgModel] = {
    get() {
      const { level } = this;
      return function (...arguments_) {
        const styler = createStyler(
          ansiStyles.bgColor[levelMapping[level]][model](...arguments_),
          ansiStyles.bgColor.close,
          this._styler
        );
        return createBuilder(this, styler, this._isEmpty);
      };
    }
  };
}
const proto = Object.defineProperties(() => {}, {
  ...styles,
  level: {
    enumerable: true,
    get() {
      return this._generator.level;
    },
    set(level) {
      this._generator.level = level;
    }
  }
});
const createStyler = (open, close, parent) => {
  let openAll;
  let closeAll;
  if (parent === undefined) {
    openAll = open;
    closeAll = close;
  } else {
    openAll = parent.openAll + open;
    closeAll = close + parent.closeAll;
  }
  return {
    open,
    close,
    openAll,
    closeAll,
    parent
  };
};
const createBuilder = (self, _styler, _isEmpty) => {
  const builder = (...arguments_) => {
    if (isArray$1(arguments_[0]) && isArray$1(arguments_[0].raw)) {
      return applyStyle(builder, chalkTag(builder, ...arguments_));
    }
    return applyStyle(
      builder,
      arguments_.length === 1 ? '' + arguments_[0] : arguments_.join(' ')
    );
  };
  Object.setPrototypeOf(builder, proto);
  builder._generator = self;
  builder._styler = _styler;
  builder._isEmpty = _isEmpty;
  return builder;
};
const applyStyle = (self, string) => {
  if (self.level <= 0 || !string) {
    return self._isEmpty ? '' : string;
  }
  let styler = self._styler;
  if (styler === undefined) {
    return string;
  }
  const { openAll, closeAll } = styler;
  if (string.indexOf('\u001B') !== -1) {
    while (styler !== undefined) {
      string = stringReplaceAll(string, styler.close, styler.open);
      styler = styler.parent;
    }
  }
  const lfIndex = string.indexOf('\n');
  if (lfIndex !== -1) {
    string = stringEncaseCRLFWithFirstIndex(string, closeAll, openAll, lfIndex);
  }
  return openAll + string + closeAll;
};
let template;
const chalkTag = (chalk, ...strings) => {
  const [firstString] = strings;
  if (!isArray$1(firstString) || !isArray$1(firstString.raw)) {
    return strings.join(' ');
  }
  const arguments_ = strings.slice(1);
  const parts = [firstString.raw[0]];
  for (let i = 1; i < firstString.length; i++) {
    parts.push(
      String(arguments_[i - 1]).replace(/[{}\\]/g, '\\$&'),
      String(firstString.raw[i])
    );
  }
  if (template === undefined) {
    template = requireTemplates();
  }
  return template(chalk, parts.join(''));
};
Object.defineProperties(Chalk.prototype, styles);
const chalk$1 = Chalk();
chalk$1.supportsColor = stdoutColor;
chalk$1.stderr = Chalk({ level: stderrColor ? stderrColor.level : 0 });
chalk$1.stderr.supportsColor = stderrColor;
var source = chalk$1;

const DEFAULT_BUILD_MODULE = 'packages';
const API_TEMPLATE_NAME = 'api-extractor.json';
const BUILD_SOURCE$1 = 'source';
const ENTER_FILE = 'index.ejs';
const SOURCE_CONFIG_NAME$1 = 'config.js';
const COMMIT_MESSAGE = [
  {
    type: 'build',
    note: '构建项目',
    eg: `build: 构建xxx项目 | build(xxx): 构建xxx项目`
  },
  {
    type: 'chore',
    note: '零散的事情/构建过程或辅助工具的变动',
    eg: `chore: 新增xxx构建方法 | chore(xxx): 新增xxx构建方法`
  },
  {
    type: 'release',
    note: '发布版本相关',
    eg: `release: 发布了v1.0.0 | chore(xxx): 发布了v1.0.0`
  },
  {
    type: 'ci',
    note: '持续集成相关',
    eg: `ci: 新增了jekins的xxx | ci(xxx): 新增了jekins的xxx`
  },
  {
    type: 'docs',
    note: '文档更新',
    eg: `docs: 更新了md文件中关于xxx的内容 | docs(xxx): 更新了md文件中关于xxx的内容`
  },
  {
    type: 'feat',
    note: '新增的内容|新的需求开发...',
    eg: `feat: 增加xxx功能的函数 | feat(xxx): 增加xxx功能的函数`
  },
  {
    type: 'fix',
    note: '修复bug等',
    eg: `fix: 修复了关于xxx的bug | fix(xxx): 修复了关于xxx的bug`
  },
  {
    type: 'merge',
    note: '代码分支相关的',
    eg: `merge: 合并了xxx分支代码 | merge(xxx): 合并了xxx分支代码`
  },
  {
    type: 'perf',
    note: '性能相关',
    eg: `perf:优化了xxx的功能 | perf(xxx):优化了xxx的功能`
  },
  {
    type: 'refactor',
    note: '代码重构相关',
    eg: `refactor: 重构了关于xxx功能的部分代码 | refactor(xxx): 重构了关于xxx功能的部分代码`
  },
  {
    type: 'revert',
    note: '还原',
    eg: `revert: 还原，回退了关于xxx功能的代码 | revert(xxx): 还原，回退了关于xxx功能的代码`
  },
  {
    type: 'style',
    note: '代码格式修改(非css样式)',
    eg: `style: 优化了eslint的xxx格式内容 | style(xxx): 优化了eslint的xxx格式内容`
  },
  {
    type: 'test',
    note: '测试用例相关',
    eg: `test: 增加了xxx功能的用例代码 | test(xxx): 增加了xxx功能的用例代码`
  }
];
var constants$2 = {
  COMMIT_MESSAGE,
  API_TEMPLATE_NAME,
  DEFAULT_BUILD_MODULE,
  BUILD_SOURCE: BUILD_SOURCE$1,
  ENTER_FILE,
  SOURCE_CONFIG_NAME: SOURCE_CONFIG_NAME$1
};

var jsYaml = {};

var loader$1 = {};

var common$5 = {};

function isNothing(subject) {
  return typeof subject === 'undefined' || subject === null;
}
function isObject$1(subject) {
  return typeof subject === 'object' && subject !== null;
}
function toArray(sequence) {
  if (Array.isArray(sequence)) return sequence;
  else if (isNothing(sequence)) return [];
  return [sequence];
}
function extend(target, source) {
  if (source) {
    const sourceKeys = Object.keys(source);
    for (
      let index = 0, length = sourceKeys.length;
      index < length;
      index += 1
    ) {
      const key = sourceKeys[index];
      target[key] = source[key];
    }
  }
  return target;
}
function repeat(string, count) {
  let result = '';
  for (let cycle = 0; cycle < count; cycle += 1) {
    result += string;
  }
  return result;
}
function isNegativeZero(number) {
  return number === 0 && Number.NEGATIVE_INFINITY === 1 / number;
}
common$5.isNothing = isNothing;
common$5.isObject = isObject$1;
common$5.toArray = toArray;
common$5.repeat = repeat;
common$5.isNegativeZero = isNegativeZero;
common$5.extend = extend;

function formatError(exception, compact) {
  let where = '';
  const message = exception.reason || '(unknown reason)';
  if (!exception.mark) return message;
  if (exception.mark.name) {
    where += 'in "' + exception.mark.name + '" ';
  }
  where +=
    '(' + (exception.mark.line + 1) + ':' + (exception.mark.column + 1) + ')';
  if (!compact && exception.mark.snippet) {
    where += '\n\n' + exception.mark.snippet;
  }
  return message + ' ' + where;
}
function YAMLException$4(reason, mark) {
  Error.call(this);
  this.name = 'YAMLException';
  this.reason = reason;
  this.mark = mark;
  this.message = formatError(this, false);
  if (Error.captureStackTrace) {
    Error.captureStackTrace(this, this.constructor);
  } else {
    this.stack = new Error().stack || '';
  }
}
YAMLException$4.prototype = Object.create(Error.prototype);
YAMLException$4.prototype.constructor = YAMLException$4;
YAMLException$4.prototype.toString = function toString(compact) {
  return this.name + ': ' + formatError(this, compact);
};
var exception = YAMLException$4;

const common$4 = common$5;
function getLine(buffer, lineStart, lineEnd, position, maxLineLength) {
  let head = '';
  let tail = '';
  const maxHalfLength = Math.floor(maxLineLength / 2) - 1;
  if (position - lineStart > maxHalfLength) {
    head = ' ... ';
    lineStart = position - maxHalfLength + head.length;
  }
  if (lineEnd - position > maxHalfLength) {
    tail = ' ...';
    lineEnd = position + maxHalfLength - tail.length;
  }
  return {
    str: head + buffer.slice(lineStart, lineEnd).replace(/\t/g, '→') + tail,
    pos: position - lineStart + head.length
  };
}
function padStart(string, max) {
  return common$4.repeat(' ', max - string.length) + string;
}
function makeSnippet$1(mark, options) {
  options = Object.create(options || null);
  if (!mark.buffer) return null;
  if (!options.maxLength) options.maxLength = 79;
  if (typeof options.indent !== 'number') options.indent = 1;
  if (typeof options.linesBefore !== 'number') options.linesBefore = 3;
  if (typeof options.linesAfter !== 'number') options.linesAfter = 2;
  const re = /\r?\n|\r|\0/g;
  const lineStarts = [0];
  const lineEnds = [];
  let match;
  let foundLineNo = -1;
  while ((match = re.exec(mark.buffer))) {
    lineEnds.push(match.index);
    lineStarts.push(match.index + match[0].length);
    if (mark.position <= match.index && foundLineNo < 0) {
      foundLineNo = lineStarts.length - 2;
    }
  }
  if (foundLineNo < 0) foundLineNo = lineStarts.length - 1;
  let result = '';
  const lineNoLength = Math.min(
    mark.line + options.linesAfter,
    lineEnds.length
  ).toString().length;
  const maxLineLength = options.maxLength - (options.indent + lineNoLength + 3);
  for (let i = 1; i <= options.linesBefore; i++) {
    if (foundLineNo - i < 0) break;
    const line = getLine(
      mark.buffer,
      lineStarts[foundLineNo - i],
      lineEnds[foundLineNo - i],
      mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo - i]),
      maxLineLength
    );
    result =
      common$4.repeat(' ', options.indent) +
      padStart((mark.line - i + 1).toString(), lineNoLength) +
      ' | ' +
      line.str +
      '\n' +
      result;
  }
  const line = getLine(
    mark.buffer,
    lineStarts[foundLineNo],
    lineEnds[foundLineNo],
    mark.position,
    maxLineLength
  );
  result +=
    common$4.repeat(' ', options.indent) +
    padStart((mark.line + 1).toString(), lineNoLength) +
    ' | ' +
    line.str +
    '\n';
  result +=
    common$4.repeat('-', options.indent + lineNoLength + 3 + line.pos) +
    '^' +
    '\n';
  for (let i = 1; i <= options.linesAfter; i++) {
    if (foundLineNo + i >= lineEnds.length) break;
    const line = getLine(
      mark.buffer,
      lineStarts[foundLineNo + i],
      lineEnds[foundLineNo + i],
      mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo + i]),
      maxLineLength
    );
    result +=
      common$4.repeat(' ', options.indent) +
      padStart((mark.line + i + 1).toString(), lineNoLength) +
      ' | ' +
      line.str +
      '\n';
  }
  return result.replace(/\n$/, '');
}
var snippet = makeSnippet$1;

var core = { exports: {} };

const YAMLException$3 = exception;
const TYPE_CONSTRUCTOR_OPTIONS = [
  'kind',
  'multi',
  'resolve',
  'construct',
  'instanceOf',
  'predicate',
  'represent',
  'representName',
  'defaultStyle',
  'styleAliases'
];
const YAML_NODE_KINDS = ['scalar', 'sequence', 'mapping'];
function compileStyleAliases(map) {
  const result = {};
  if (map !== null) {
    Object.keys(map).forEach(function (style) {
      map[style].forEach(function (alias) {
        result[String(alias)] = style;
      });
    });
  }
  return result;
}
function Type$e(tag, options) {
  options = options || {};
  Object.keys(options).forEach(function (name) {
    if (TYPE_CONSTRUCTOR_OPTIONS.indexOf(name) === -1) {
      throw new YAMLException$3(
        'Unknown option "' +
          name +
          '" is met in definition of "' +
          tag +
          '" YAML type.'
      );
    }
  });
  this.options = options;
  this.tag = tag;
  this.kind = options['kind'] || null;
  this.resolve =
    options['resolve'] ||
    function () {
      return true;
    };
  this.construct =
    options['construct'] ||
    function (data) {
      return data;
    };
  this.instanceOf = options['instanceOf'] || null;
  this.predicate = options['predicate'] || null;
  this.represent = options['represent'] || null;
  this.representName = options['representName'] || null;
  this.defaultStyle = options['defaultStyle'] || null;
  this.multi = options['multi'] || false;
  this.styleAliases = compileStyleAliases(options['styleAliases'] || null);
  if (YAML_NODE_KINDS.indexOf(this.kind) === -1) {
    throw new YAMLException$3(
      'Unknown kind "' +
        this.kind +
        '" is specified for "' +
        tag +
        '" YAML type.'
    );
  }
}
var type = Type$e;

const YAMLException$2 = exception;
const Type$d = type;
function compileList(schema, name) {
  const result = [];
  schema[name].forEach(function (currentType) {
    let newIndex = result.length;
    result.forEach(function (previousType, previousIndex) {
      if (
        previousType.tag === currentType.tag &&
        previousType.kind === currentType.kind &&
        previousType.multi === currentType.multi
      ) {
        newIndex = previousIndex;
      }
    });
    result[newIndex] = currentType;
  });
  return result;
}
function compileMap() {
  const result = {
    scalar: {},
    sequence: {},
    mapping: {},
    fallback: {},
    multi: {
      scalar: [],
      sequence: [],
      mapping: [],
      fallback: []
    }
  };
  function collectType(type) {
    if (type.multi) {
      result.multi[type.kind].push(type);
      result.multi['fallback'].push(type);
    } else {
      result[type.kind][type.tag] = result['fallback'][type.tag] = type;
    }
  }
  for (let index = 0, length = arguments.length; index < length; index += 1) {
    arguments[index].forEach(collectType);
  }
  return result;
}
function Schema$1(definition) {
  return this.extend(definition);
}
Schema$1.prototype.extend = function extend(definition) {
  let implicit = [];
  let explicit = [];
  if (definition instanceof Type$d) {
    explicit.push(definition);
  } else if (Array.isArray(definition)) {
    explicit = explicit.concat(definition);
  } else if (
    definition &&
    (Array.isArray(definition.implicit) || Array.isArray(definition.explicit))
  ) {
    if (definition.implicit) implicit = implicit.concat(definition.implicit);
    if (definition.explicit) explicit = explicit.concat(definition.explicit);
  } else {
    throw new YAMLException$2(
      'Schema.extend argument should be a Type, [ Type ], ' +
        'or a schema definition ({ implicit: [...], explicit: [...] })'
    );
  }
  implicit.forEach(function (type) {
    if (!(type instanceof Type$d)) {
      throw new YAMLException$2(
        'Specified list of YAML types (or a single Type object) contains a non-Type object.'
      );
    }
    if (type.loadKind && type.loadKind !== 'scalar') {
      throw new YAMLException$2(
        'There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.'
      );
    }
    if (type.multi) {
      throw new YAMLException$2(
        'There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.'
      );
    }
  });
  explicit.forEach(function (type) {
    if (!(type instanceof Type$d)) {
      throw new YAMLException$2(
        'Specified list of YAML types (or a single Type object) contains a non-Type object.'
      );
    }
  });
  const result = Object.create(Schema$1.prototype);
  result.implicit = (this.implicit || []).concat(implicit);
  result.explicit = (this.explicit || []).concat(explicit);
  result.compiledImplicit = compileList(result, 'implicit');
  result.compiledExplicit = compileList(result, 'explicit');
  result.compiledTypeMap = compileMap(
    result.compiledImplicit,
    result.compiledExplicit
  );
  return result;
};
var schema = Schema$1;

const Type$c = type;
var str = new Type$c('tag:yaml.org,2002:str', {
  kind: 'scalar',
  construct: function (data) {
    return data !== null ? data : '';
  }
});

const Type$b = type;
var seq = new Type$b('tag:yaml.org,2002:seq', {
  kind: 'sequence',
  construct: function (data) {
    return data !== null ? data : [];
  }
});

const Type$a = type;
var map = new Type$a('tag:yaml.org,2002:map', {
  kind: 'mapping',
  construct: function (data) {
    return data !== null ? data : {};
  }
});

const Schema = schema;
var failsafe = new Schema({
  explicit: [str, seq, map]
});

const Type$9 = type;
function resolveYamlNull(data) {
  if (data === null) return true;
  const max = data.length;
  return (
    (max === 1 && data === '~') ||
    (max === 4 && (data === 'null' || data === 'Null' || data === 'NULL'))
  );
}
function constructYamlNull() {
  return null;
}
function isNull(object) {
  return object === null;
}
var _null = new Type$9('tag:yaml.org,2002:null', {
  kind: 'scalar',
  resolve: resolveYamlNull,
  construct: constructYamlNull,
  predicate: isNull,
  represent: {
    canonical: function () {
      return '~';
    },
    lowercase: function () {
      return 'null';
    },
    uppercase: function () {
      return 'NULL';
    },
    camelcase: function () {
      return 'Null';
    },
    empty: function () {
      return '';
    }
  },
  defaultStyle: 'lowercase'
});

const Type$8 = type;
function resolveYamlBoolean(data) {
  if (data === null) return false;
  const max = data.length;
  return (
    (max === 4 && (data === 'true' || data === 'True' || data === 'TRUE')) ||
    (max === 5 && (data === 'false' || data === 'False' || data === 'FALSE'))
  );
}
function constructYamlBoolean(data) {
  return data === 'true' || data === 'True' || data === 'TRUE';
}
function isBoolean(object) {
  return Object.prototype.toString.call(object) === '[object Boolean]';
}
var bool = new Type$8('tag:yaml.org,2002:bool', {
  kind: 'scalar',
  resolve: resolveYamlBoolean,
  construct: constructYamlBoolean,
  predicate: isBoolean,
  represent: {
    lowercase: function (object) {
      return object ? 'true' : 'false';
    },
    uppercase: function (object) {
      return object ? 'TRUE' : 'FALSE';
    },
    camelcase: function (object) {
      return object ? 'True' : 'False';
    }
  },
  defaultStyle: 'lowercase'
});

const common$3 = common$5;
const Type$7 = type;
function isHexCode(c) {
  return (
    (c >= 0x30 && c <= 0x39) ||
    (c >= 0x41 && c <= 0x46) ||
    (c >= 0x61 && c <= 0x66)
  );
}
function isOctCode(c) {
  return c >= 0x30 && c <= 0x37;
}
function isDecCode(c) {
  return c >= 0x30 && c <= 0x39;
}
function resolveYamlInteger(data) {
  if (data === null) return false;
  const max = data.length;
  let index = 0;
  let hasDigits = false;
  if (!max) return false;
  let ch = data[index];
  if (ch === '-' || ch === '+') {
    ch = data[++index];
  }
  if (ch === '0') {
    if (index + 1 === max) return true;
    ch = data[++index];
    if (ch === 'b') {
      index++;
      for (; index < max; index++) {
        ch = data[index];
        if (ch !== '0' && ch !== '1') return false;
        hasDigits = true;
      }
      return hasDigits && Number.isFinite(parseYamlInteger(data));
    }
    if (ch === 'x') {
      index++;
      for (; index < max; index++) {
        if (!isHexCode(data.charCodeAt(index))) return false;
        hasDigits = true;
      }
      return hasDigits && Number.isFinite(parseYamlInteger(data));
    }
    if (ch === 'o') {
      index++;
      for (; index < max; index++) {
        if (!isOctCode(data.charCodeAt(index))) return false;
        hasDigits = true;
      }
      return hasDigits && Number.isFinite(parseYamlInteger(data));
    }
  }
  for (; index < max; index++) {
    if (!isDecCode(data.charCodeAt(index))) {
      return false;
    }
    hasDigits = true;
  }
  if (!hasDigits) return false;
  return Number.isFinite(parseYamlInteger(data));
}
function parseYamlInteger(data) {
  let value = data;
  let sign = 1;
  let ch = value[0];
  if (ch === '-' || ch === '+') {
    if (ch === '-') sign = -1;
    value = value.slice(1);
    ch = value[0];
  }
  if (value === '0') return 0;
  if (ch === '0') {
    if (value[1] === 'b') return sign * parseInt(value.slice(2), 2);
    if (value[1] === 'x') return sign * parseInt(value.slice(2), 16);
    if (value[1] === 'o') return sign * parseInt(value.slice(2), 8);
  }
  return sign * parseInt(value, 10);
}
function constructYamlInteger(data) {
  return parseYamlInteger(data);
}
function isInteger(object) {
  return (
    Object.prototype.toString.call(object) === '[object Number]' &&
    object % 1 === 0 &&
    !common$3.isNegativeZero(object)
  );
}
var int = new Type$7('tag:yaml.org,2002:int', {
  kind: 'scalar',
  resolve: resolveYamlInteger,
  construct: constructYamlInteger,
  predicate: isInteger,
  represent: {
    binary: function (obj) {
      return obj >= 0
        ? '0b' + obj.toString(2)
        : '-0b' + obj.toString(2).slice(1);
    },
    octal: function (obj) {
      return obj >= 0
        ? '0o' + obj.toString(8)
        : '-0o' + obj.toString(8).slice(1);
    },
    decimal: function (obj) {
      return obj.toString(10);
    },
    hexadecimal: function (obj) {
      return obj >= 0
        ? '0x' + obj.toString(16).toUpperCase()
        : '-0x' + obj.toString(16).toUpperCase().slice(1);
    }
  },
  defaultStyle: 'decimal',
  styleAliases: {
    binary: [2, 'bin'],
    octal: [8, 'oct'],
    decimal: [10, 'dec'],
    hexadecimal: [16, 'hex']
  }
});

const common$2 = common$5;
const Type$6 = type;
const YAML_FLOAT_PATTERN = new RegExp(
  '^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?' +
    '|\\.[0-9]+(?:[eE][-+]?[0-9]+)?' +
    '|[-+]?\\.(?:inf|Inf|INF)' +
    '|\\.(?:nan|NaN|NAN))$'
);
const YAML_FLOAT_SPECIAL_PATTERN = new RegExp(
  '^(?:' + '[-+]?\\.(?:inf|Inf|INF)' + '|\\.(?:nan|NaN|NAN))$'
);
function resolveYamlFloat(data) {
  if (data === null) return false;
  if (!YAML_FLOAT_PATTERN.test(data)) {
    return false;
  }
  if (Number.isFinite(parseFloat(data, 10))) {
    return true;
  }
  return YAML_FLOAT_SPECIAL_PATTERN.test(data);
}
function constructYamlFloat(data) {
  let value = data.toLowerCase();
  const sign = value[0] === '-' ? -1 : 1;
  if ('+-'.indexOf(value[0]) >= 0) {
    value = value.slice(1);
  }
  if (value === '.inf') {
    return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
  } else if (value === '.nan') {
    return NaN;
  }
  return sign * parseFloat(value, 10);
}
const SCIENTIFIC_WITHOUT_DOT = /^[-+]?[0-9]+e/;
function representYamlFloat(object, style) {
  if (isNaN(object)) {
    switch (style) {
      case 'lowercase':
        return '.nan';
      case 'uppercase':
        return '.NAN';
      case 'camelcase':
        return '.NaN';
    }
  } else if (Number.POSITIVE_INFINITY === object) {
    switch (style) {
      case 'lowercase':
        return '.inf';
      case 'uppercase':
        return '.INF';
      case 'camelcase':
        return '.Inf';
    }
  } else if (Number.NEGATIVE_INFINITY === object) {
    switch (style) {
      case 'lowercase':
        return '-.inf';
      case 'uppercase':
        return '-.INF';
      case 'camelcase':
        return '-.Inf';
    }
  } else if (common$2.isNegativeZero(object)) {
    return '-0.0';
  }
  const res = object.toString(10);
  return SCIENTIFIC_WITHOUT_DOT.test(res) ? res.replace('e', '.e') : res;
}
function isFloat(object) {
  return (
    Object.prototype.toString.call(object) === '[object Number]' &&
    (object % 1 !== 0 || common$2.isNegativeZero(object))
  );
}
var float = new Type$6('tag:yaml.org,2002:float', {
  kind: 'scalar',
  resolve: resolveYamlFloat,
  construct: constructYamlFloat,
  predicate: isFloat,
  represent: representYamlFloat,
  defaultStyle: 'lowercase'
});

var json = failsafe.extend({
  implicit: [_null, bool, int, float]
});

(function (module) {
  module.exports = json;
})(core);
getDefaultExportFromCjs(core.exports);

const Type$5 = type;
const YAML_DATE_REGEXP = new RegExp(
  '^([0-9][0-9][0-9][0-9])' + '-([0-9][0-9])' + '-([0-9][0-9])$'
);
const YAML_TIMESTAMP_REGEXP = new RegExp(
  '^([0-9][0-9][0-9][0-9])' +
    '-([0-9][0-9]?)' +
    '-([0-9][0-9]?)' +
    '(?:[Tt]|[ \\t]+)' +
    '([0-9][0-9]?)' +
    ':([0-9][0-9])' +
    ':([0-9][0-9])' +
    '(?:\\.([0-9]*))?' +
    '(?:[ \\t]*(Z|([-+])([0-9][0-9]?)' +
    '(?::([0-9][0-9]))?))?$'
);
function resolveYamlTimestamp(data) {
  if (data === null) return false;
  if (YAML_DATE_REGEXP.exec(data) !== null) return true;
  if (YAML_TIMESTAMP_REGEXP.exec(data) !== null) return true;
  return false;
}
function constructYamlTimestamp(data) {
  let fraction = 0;
  let delta = null;
  let match = YAML_DATE_REGEXP.exec(data);
  if (match === null) match = YAML_TIMESTAMP_REGEXP.exec(data);
  if (match === null) throw new Error('Date resolve error');
  const year = +match[1];
  const month = +match[2] - 1;
  const day = +match[3];
  if (!match[4]) {
    return new Date(Date.UTC(year, month, day));
  }
  const hour = +match[4];
  const minute = +match[5];
  const second = +match[6];
  if (match[7]) {
    fraction = match[7].slice(0, 3);
    while (fraction.length < 3) {
      fraction += '0';
    }
    fraction = +fraction;
  }
  if (match[9]) {
    const tzHour = +match[10];
    const tzMinute = +(match[11] || 0);
    delta = (tzHour * 60 + tzMinute) * 60000;
    if (match[9] === '-') delta = -delta;
  }
  const date = new Date(
    Date.UTC(year, month, day, hour, minute, second, fraction)
  );
  if (delta) date.setTime(date.getTime() - delta);
  return date;
}
function representYamlTimestamp(object) {
  return object.toISOString();
}
var timestamp = new Type$5('tag:yaml.org,2002:timestamp', {
  kind: 'scalar',
  resolve: resolveYamlTimestamp,
  construct: constructYamlTimestamp,
  instanceOf: Date,
  represent: representYamlTimestamp
});

const Type$4 = type;
function resolveYamlMerge(data) {
  return data === '<<' || data === null;
}
var merge = new Type$4('tag:yaml.org,2002:merge', {
  kind: 'scalar',
  resolve: resolveYamlMerge
});

const Type$3 = type;
const BASE64_MAP =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r';
function resolveYamlBinary(data) {
  if (data === null) return false;
  let bitlen = 0;
  const max = data.length;
  const map = BASE64_MAP;
  for (let idx = 0; idx < max; idx++) {
    const code = map.indexOf(data.charAt(idx));
    if (code > 64) continue;
    if (code < 0) return false;
    bitlen += 6;
  }
  return bitlen % 8 === 0;
}
function constructYamlBinary(data) {
  const input = data.replace(/[\r\n=]/g, '');
  const max = input.length;
  const map = BASE64_MAP;
  let bits = 0;
  const result = [];
  for (let idx = 0; idx < max; idx++) {
    if (idx % 4 === 0 && idx) {
      result.push((bits >> 16) & 0xff);
      result.push((bits >> 8) & 0xff);
      result.push(bits & 0xff);
    }
    bits = (bits << 6) | map.indexOf(input.charAt(idx));
  }
  const tailbits = (max % 4) * 6;
  if (tailbits === 0) {
    result.push((bits >> 16) & 0xff);
    result.push((bits >> 8) & 0xff);
    result.push(bits & 0xff);
  } else if (tailbits === 18) {
    result.push((bits >> 10) & 0xff);
    result.push((bits >> 2) & 0xff);
  } else if (tailbits === 12) {
    result.push((bits >> 4) & 0xff);
  }
  return new Uint8Array(result);
}
function representYamlBinary(object) {
  let result = '';
  let bits = 0;
  const max = object.length;
  const map = BASE64_MAP;
  for (let idx = 0; idx < max; idx++) {
    if (idx % 3 === 0 && idx) {
      result += map[(bits >> 18) & 0x3f];
      result += map[(bits >> 12) & 0x3f];
      result += map[(bits >> 6) & 0x3f];
      result += map[bits & 0x3f];
    }
    bits = (bits << 8) + object[idx];
  }
  const tail = max % 3;
  if (tail === 0) {
    result += map[(bits >> 18) & 0x3f];
    result += map[(bits >> 12) & 0x3f];
    result += map[(bits >> 6) & 0x3f];
    result += map[bits & 0x3f];
  } else if (tail === 2) {
    result += map[(bits >> 10) & 0x3f];
    result += map[(bits >> 4) & 0x3f];
    result += map[(bits << 2) & 0x3f];
    result += map[64];
  } else if (tail === 1) {
    result += map[(bits >> 2) & 0x3f];
    result += map[(bits << 4) & 0x3f];
    result += map[64];
    result += map[64];
  }
  return result;
}
function isBinary(obj) {
  return Object.prototype.toString.call(obj) === '[object Uint8Array]';
}
var binary = new Type$3('tag:yaml.org,2002:binary', {
  kind: 'scalar',
  resolve: resolveYamlBinary,
  construct: constructYamlBinary,
  predicate: isBinary,
  represent: representYamlBinary
});

const Type$2 = type;
const _hasOwnProperty$3 = Object.prototype.hasOwnProperty;
const _toString$2 = Object.prototype.toString;
function resolveYamlOmap(data) {
  if (data === null) return true;
  const objectKeys = [];
  const object = data;
  for (let index = 0, length = object.length; index < length; index += 1) {
    const pair = object[index];
    let pairHasKey = false;
    if (_toString$2.call(pair) !== '[object Object]') return false;
    let pairKey;
    for (pairKey in pair) {
      if (_hasOwnProperty$3.call(pair, pairKey)) {
        if (!pairHasKey) pairHasKey = true;
        else return false;
      }
    }
    if (!pairHasKey) return false;
    if (objectKeys.indexOf(pairKey) === -1) objectKeys.push(pairKey);
    else return false;
  }
  return true;
}
function constructYamlOmap(data) {
  return data !== null ? data : [];
}
var omap = new Type$2('tag:yaml.org,2002:omap', {
  kind: 'sequence',
  resolve: resolveYamlOmap,
  construct: constructYamlOmap
});

const Type$1 = type;
const _toString$1 = Object.prototype.toString;
function resolveYamlPairs(data) {
  if (data === null) return true;
  const object = data;
  const result = new Array(object.length);
  for (let index = 0, length = object.length; index < length; index += 1) {
    const pair = object[index];
    if (_toString$1.call(pair) !== '[object Object]') return false;
    const keys = Object.keys(pair);
    if (keys.length !== 1) return false;
    result[index] = [keys[0], pair[keys[0]]];
  }
  return true;
}
function constructYamlPairs(data) {
  if (data === null) return [];
  const object = data;
  const result = new Array(object.length);
  for (let index = 0, length = object.length; index < length; index += 1) {
    const pair = object[index];
    const keys = Object.keys(pair);
    result[index] = [keys[0], pair[keys[0]]];
  }
  return result;
}
var pairs = new Type$1('tag:yaml.org,2002:pairs', {
  kind: 'sequence',
  resolve: resolveYamlPairs,
  construct: constructYamlPairs
});

const Type = type;
const _hasOwnProperty$2 = Object.prototype.hasOwnProperty;
function resolveYamlSet(data) {
  if (data === null) return true;
  const object = data;
  for (const key in object) {
    if (_hasOwnProperty$2.call(object, key)) {
      if (object[key] !== null) return false;
    }
  }
  return true;
}
function constructYamlSet(data) {
  return data !== null ? data : {};
}
var set = new Type('tag:yaml.org,2002:set', {
  kind: 'mapping',
  resolve: resolveYamlSet,
  construct: constructYamlSet
});

var _default = core.exports.extend({
  implicit: [timestamp, merge],
  explicit: [binary, omap, pairs, set]
});

const common$1 = common$5;
const YAMLException$1 = exception;
const makeSnippet = snippet;
const DEFAULT_SCHEMA$1 = _default;
const _hasOwnProperty$1 = Object.prototype.hasOwnProperty;
const CONTEXT_FLOW_IN = 1;
const CONTEXT_FLOW_OUT = 2;
const CONTEXT_BLOCK_IN = 3;
const CONTEXT_BLOCK_OUT = 4;
const CHOMPING_CLIP = 1;
const CHOMPING_STRIP = 2;
const CHOMPING_KEEP = 3;
const PATTERN_NON_PRINTABLE =
  /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
const PATTERN_NON_ASCII_LINE_BREAKS = /[\x85\u2028\u2029]/;
const PATTERN_FLOW_INDICATORS = /[,\[\]{}]/;
const PATTERN_TAG_HANDLE = /^(?:!|!!|![0-9A-Za-z-]+!)$/;
const PATTERN_TAG_URI =
  /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
function _class(obj) {
  return Object.prototype.toString.call(obj);
}
function isEol(c) {
  return c === 0x0a || c === 0x0d;
}
function isWhiteSpace(c) {
  return c === 0x09 || c === 0x20;
}
function isWsOrEol(c) {
  return c === 0x09 || c === 0x20 || c === 0x0a || c === 0x0d;
}
function isFlowIndicator(c) {
  return c === 0x2c || c === 0x5b || c === 0x5d || c === 0x7b || c === 0x7d;
}
function fromHexCode(c) {
  if (c >= 0x30 && c <= 0x39) {
    return c - 0x30;
  }
  const lc = c | 0x20;
  if (lc >= 0x61 && lc <= 0x66) {
    return lc - 0x61 + 10;
  }
  return -1;
}
function escapedHexLen(c) {
  if (c === 0x78) {
    return 2;
  }
  if (c === 0x75) {
    return 4;
  }
  if (c === 0x55) {
    return 8;
  }
  return 0;
}
function fromDecimalCode(c) {
  if (c >= 0x30 && c <= 0x39) {
    return c - 0x30;
  }
  return -1;
}
function simpleEscapeSequence(c) {
  switch (c) {
    case 0x30:
      return '\x00';
    case 0x61:
      return '\x07';
    case 0x62:
      return '\x08';
    case 0x74:
      return '\x09';
    case 0x09:
      return '\x09';
    case 0x6e:
      return '\x0A';
    case 0x76:
      return '\x0B';
    case 0x66:
      return '\x0C';
    case 0x72:
      return '\x0D';
    case 0x65:
      return '\x1B';
    case 0x20:
      return ' ';
    case 0x22:
      return '\x22';
    case 0x2f:
      return '/';
    case 0x5c:
      return '\x5C';
    case 0x4e:
      return '\x85';
    case 0x5f:
      return '\xA0';
    case 0x4c:
      return '\u2028';
    case 0x50:
      return '\u2029';
    default:
      return '';
  }
}
function charFromCodepoint(c) {
  if (c <= 0xffff) {
    return String.fromCharCode(c);
  }
  return String.fromCharCode(
    ((c - 0x010000) >> 10) + 0xd800,
    ((c - 0x010000) & 0x03ff) + 0xdc00
  );
}
function setProperty(object, key, value) {
  if (key === '__proto__') {
    Object.defineProperty(object, key, {
      configurable: true,
      enumerable: true,
      writable: true,
      value: value
    });
  } else {
    object[key] = value;
  }
}
const simpleEscapeCheck = new Array(256);
const simpleEscapeMap = new Array(256);
for (let i = 0; i < 256; i++) {
  simpleEscapeCheck[i] = simpleEscapeSequence(i) ? 1 : 0;
  simpleEscapeMap[i] = simpleEscapeSequence(i);
}
function State$1(input, options) {
  this.input = input;
  this.filename = options['filename'] || null;
  this.schema = options['schema'] || DEFAULT_SCHEMA$1;
  this.onWarning = options['onWarning'] || null;
  this.legacy = options['legacy'] || false;
  this.json = options['json'] || false;
  this.listener = options['listener'] || null;
  this.maxDepth =
    typeof options['maxDepth'] === 'number' ? options['maxDepth'] : 100;
  this.maxMergeSeqLength =
    typeof options['maxMergeSeqLength'] === 'number'
      ? options['maxMergeSeqLength']
      : 20;
  this.implicitTypes = this.schema.compiledImplicit;
  this.typeMap = this.schema.compiledTypeMap;
  this.length = input.length;
  this.position = 0;
  this.line = 0;
  this.lineStart = 0;
  this.lineIndent = 0;
  this.depth = 0;
  this.firstTabInLine = -1;
  this.documents = [];
  this.anchorMapTransactions = [];
}
function generateError(state, message) {
  const mark = {
    name: state.filename,
    buffer: state.input.slice(0, -1),
    position: state.position,
    line: state.line,
    column: state.position - state.lineStart
  };
  mark.snippet = makeSnippet(mark);
  return new YAMLException$1(message, mark);
}
function throwError(state, message) {
  throw generateError(state, message);
}
function throwWarning(state, message) {
  if (state.onWarning) {
    state.onWarning.call(null, generateError(state, message));
  }
}
function storeAnchor(state, name, value) {
  const transactions = state.anchorMapTransactions;
  if (transactions.length !== 0) {
    const transaction = transactions[transactions.length - 1];
    if (!_hasOwnProperty$1.call(transaction, name)) {
      transaction[name] = {
        existed: _hasOwnProperty$1.call(state.anchorMap, name),
        value: state.anchorMap[name]
      };
    }
  }
  state.anchorMap[name] = value;
}
function beginAnchorTransaction(state) {
  state.anchorMapTransactions.push(Object.create(null));
}
function commitAnchorTransaction(state) {
  const transaction = state.anchorMapTransactions.pop();
  const transactions = state.anchorMapTransactions;
  if (transactions.length === 0) return;
  const parent = transactions[transactions.length - 1];
  const names = Object.keys(transaction);
  for (let index = 0, length = names.length; index < length; index += 1) {
    const name = names[index];
    if (!_hasOwnProperty$1.call(parent, name)) {
      parent[name] = transaction[name];
    }
  }
}
function rollbackAnchorTransaction(state) {
  const transaction = state.anchorMapTransactions.pop();
  const names = Object.keys(transaction);
  for (let index = names.length - 1; index >= 0; index -= 1) {
    const entry = transaction[names[index]];
    if (entry.existed) {
      state.anchorMap[names[index]] = entry.value;
    } else {
      delete state.anchorMap[names[index]];
    }
  }
}
function snapshotState(state) {
  return {
    position: state.position,
    line: state.line,
    lineStart: state.lineStart,
    lineIndent: state.lineIndent,
    firstTabInLine: state.firstTabInLine,
    tag: state.tag,
    anchor: state.anchor,
    kind: state.kind,
    result: state.result
  };
}
function restoreState(state, snapshot) {
  state.position = snapshot.position;
  state.line = snapshot.line;
  state.lineStart = snapshot.lineStart;
  state.lineIndent = snapshot.lineIndent;
  state.firstTabInLine = snapshot.firstTabInLine;
  state.tag = snapshot.tag;
  state.anchor = snapshot.anchor;
  state.kind = snapshot.kind;
  state.result = snapshot.result;
}
const directiveHandlers = {
  YAML: function handleYamlDirective(state, name, args) {
    if (state.version !== null) {
      throwError(state, 'duplication of %YAML directive');
    }
    if (args.length !== 1) {
      throwError(state, 'YAML directive accepts exactly one argument');
    }
    const match = /^([0-9]+)\.([0-9]+)$/.exec(args[0]);
    if (match === null) {
      throwError(state, 'ill-formed argument of the YAML directive');
    }
    const major = parseInt(match[1], 10);
    const minor = parseInt(match[2], 10);
    if (major !== 1) {
      throwError(state, 'unacceptable YAML version of the document');
    }
    state.version = args[0];
    state.checkLineBreaks = minor < 2;
    if (minor !== 1 && minor !== 2) {
      throwWarning(state, 'unsupported YAML version of the document');
    }
  },
  TAG: function handleTagDirective(state, name, args) {
    let prefix;
    if (args.length !== 2) {
      throwError(state, 'TAG directive accepts exactly two arguments');
    }
    const handle = args[0];
    prefix = args[1];
    if (!PATTERN_TAG_HANDLE.test(handle)) {
      throwError(
        state,
        'ill-formed tag handle (first argument) of the TAG directive'
      );
    }
    if (_hasOwnProperty$1.call(state.tagMap, handle)) {
      throwError(
        state,
        'there is a previously declared suffix for "' + handle + '" tag handle'
      );
    }
    if (!PATTERN_TAG_URI.test(prefix)) {
      throwError(
        state,
        'ill-formed tag prefix (second argument) of the TAG directive'
      );
    }
    try {
      prefix = decodeURIComponent(prefix);
    } catch (err) {
      throwError(state, 'tag prefix is malformed: ' + prefix);
    }
    state.tagMap[handle] = prefix;
  }
};
function captureSegment(state, start, end, checkJson) {
  if (start < end) {
    const _result = state.input.slice(start, end);
    if (checkJson) {
      for (
        let _position = 0, _length = _result.length;
        _position < _length;
        _position += 1
      ) {
        const _character = _result.charCodeAt(_position);
        if (
          !(
            _character === 0x09 ||
            (_character >= 0x20 && _character <= 0x10ffff)
          )
        ) {
          throwError(state, 'expected valid JSON character');
        }
      }
    } else if (PATTERN_NON_PRINTABLE.test(_result)) {
      throwError(state, 'the stream contains non-printable characters');
    }
    state.result += _result;
  }
}
function mergeMappings(state, destination, source, overridableKeys) {
  if (!common$1.isObject(source)) {
    throwError(
      state,
      'cannot merge mappings; the provided source object is unacceptable'
    );
  }
  const sourceKeys = Object.keys(source);
  for (
    let index = 0, quantity = sourceKeys.length;
    index < quantity;
    index += 1
  ) {
    const key = sourceKeys[index];
    if (!_hasOwnProperty$1.call(destination, key)) {
      setProperty(destination, key, source[key]);
      overridableKeys[key] = true;
    }
  }
}
function storeMappingPair(
  state,
  _result,
  overridableKeys,
  keyTag,
  keyNode,
  valueNode,
  startLine,
  startLineStart,
  startPos
) {
  if (Array.isArray(keyNode)) {
    keyNode = Array.prototype.slice.call(keyNode);
    for (
      let index = 0, quantity = keyNode.length;
      index < quantity;
      index += 1
    ) {
      if (Array.isArray(keyNode[index])) {
        throwError(state, 'nested arrays are not supported inside keys');
      }
      if (
        typeof keyNode === 'object' &&
        _class(keyNode[index]) === '[object Object]'
      ) {
        keyNode[index] = '[object Object]';
      }
    }
  }
  if (typeof keyNode === 'object' && _class(keyNode) === '[object Object]') {
    keyNode = '[object Object]';
  }
  keyNode = String(keyNode);
  if (_result === null) {
    _result = {};
  }
  if (keyTag === 'tag:yaml.org,2002:merge') {
    if (Array.isArray(valueNode)) {
      if (valueNode.length > state.maxMergeSeqLength) {
        throwError(
          state,
          'merge sequence length exceeded maxMergeSeqLength (' +
            state.maxMergeSeqLength +
            ')'
        );
      }
      const seen = new Set();
      for (
        let index = 0, quantity = valueNode.length;
        index < quantity;
        index += 1
      ) {
        const src = valueNode[index];
        if (seen.has(src)) continue;
        seen.add(src);
        mergeMappings(state, _result, src, overridableKeys);
      }
    } else {
      mergeMappings(state, _result, valueNode, overridableKeys);
    }
  } else {
    if (
      !state.json &&
      !_hasOwnProperty$1.call(overridableKeys, keyNode) &&
      _hasOwnProperty$1.call(_result, keyNode)
    ) {
      state.line = startLine || state.line;
      state.lineStart = startLineStart || state.lineStart;
      state.position = startPos || state.position;
      throwError(state, 'duplicated mapping key');
    }
    setProperty(_result, keyNode, valueNode);
    delete overridableKeys[keyNode];
  }
  return _result;
}
function readLineBreak(state) {
  const ch = state.input.charCodeAt(state.position);
  if (ch === 0x0a) {
    state.position++;
  } else if (ch === 0x0d) {
    state.position++;
    if (state.input.charCodeAt(state.position) === 0x0a) {
      state.position++;
    }
  } else {
    throwError(state, 'a line break is expected');
  }
  state.line += 1;
  state.lineStart = state.position;
  state.firstTabInLine = -1;
}
function skipSeparationSpace(state, allowComments, checkIndent) {
  let lineBreaks = 0;
  let ch = state.input.charCodeAt(state.position);
  while (ch !== 0) {
    while (isWhiteSpace(ch)) {
      if (ch === 0x09 && state.firstTabInLine === -1) {
        state.firstTabInLine = state.position;
      }
      ch = state.input.charCodeAt(++state.position);
    }
    if (allowComments && ch === 0x23) {
      do {
        ch = state.input.charCodeAt(++state.position);
      } while (ch !== 0x0a && ch !== 0x0d && ch !== 0);
    }
    if (isEol(ch)) {
      readLineBreak(state);
      ch = state.input.charCodeAt(state.position);
      lineBreaks++;
      state.lineIndent = 0;
      while (ch === 0x20) {
        state.lineIndent++;
        ch = state.input.charCodeAt(++state.position);
      }
    } else {
      break;
    }
  }
  if (
    checkIndent !== -1 &&
    lineBreaks !== 0 &&
    state.lineIndent < checkIndent
  ) {
    throwWarning(state, 'deficient indentation');
  }
  return lineBreaks;
}
function testDocumentSeparator(state) {
  let _position = state.position;
  let ch = state.input.charCodeAt(_position);
  if (
    (ch === 0x2d || ch === 0x2e) &&
    ch === state.input.charCodeAt(_position + 1) &&
    ch === state.input.charCodeAt(_position + 2)
  ) {
    _position += 3;
    ch = state.input.charCodeAt(_position);
    if (ch === 0 || isWsOrEol(ch)) {
      return true;
    }
  }
  return false;
}
function writeFoldedLines(state, count) {
  if (count === 1) {
    state.result += ' ';
  } else if (count > 1) {
    state.result += common$1.repeat('\n', count - 1);
  }
}
function readPlainScalar(state, nodeIndent, withinFlowCollection) {
  let captureStart;
  let captureEnd;
  let hasPendingContent;
  let _line;
  let _lineStart;
  let _lineIndent;
  const _kind = state.kind;
  const _result = state.result;
  let ch = state.input.charCodeAt(state.position);
  if (
    isWsOrEol(ch) ||
    isFlowIndicator(ch) ||
    ch === 0x23 ||
    ch === 0x26 ||
    ch === 0x2a ||
    ch === 0x21 ||
    ch === 0x7c ||
    ch === 0x3e ||
    ch === 0x27 ||
    ch === 0x22 ||
    ch === 0x25 ||
    ch === 0x40 ||
    ch === 0x60
  ) {
    return false;
  }
  if (ch === 0x3f || ch === 0x2d) {
    const following = state.input.charCodeAt(state.position + 1);
    if (
      isWsOrEol(following) ||
      (withinFlowCollection && isFlowIndicator(following))
    ) {
      return false;
    }
  }
  state.kind = 'scalar';
  state.result = '';
  captureStart = captureEnd = state.position;
  hasPendingContent = false;
  while (ch !== 0) {
    if (ch === 0x3a) {
      const following = state.input.charCodeAt(state.position + 1);
      if (
        isWsOrEol(following) ||
        (withinFlowCollection && isFlowIndicator(following))
      ) {
        break;
      }
    } else if (ch === 0x23) {
      const preceding = state.input.charCodeAt(state.position - 1);
      if (isWsOrEol(preceding)) {
        break;
      }
    } else if (
      (state.position === state.lineStart && testDocumentSeparator(state)) ||
      (withinFlowCollection && isFlowIndicator(ch))
    ) {
      break;
    } else if (isEol(ch)) {
      _line = state.line;
      _lineStart = state.lineStart;
      _lineIndent = state.lineIndent;
      skipSeparationSpace(state, false, -1);
      if (state.lineIndent >= nodeIndent) {
        hasPendingContent = true;
        ch = state.input.charCodeAt(state.position);
        continue;
      } else {
        state.position = captureEnd;
        state.line = _line;
        state.lineStart = _lineStart;
        state.lineIndent = _lineIndent;
        break;
      }
    }
    if (hasPendingContent) {
      captureSegment(state, captureStart, captureEnd, false);
      writeFoldedLines(state, state.line - _line);
      captureStart = captureEnd = state.position;
      hasPendingContent = false;
    }
    if (!isWhiteSpace(ch)) {
      captureEnd = state.position + 1;
    }
    ch = state.input.charCodeAt(++state.position);
  }
  captureSegment(state, captureStart, captureEnd, false);
  if (state.result) {
    return true;
  }
  state.kind = _kind;
  state.result = _result;
  return false;
}
function readSingleQuotedScalar(state, nodeIndent) {
  let captureStart;
  let captureEnd;
  let ch = state.input.charCodeAt(state.position);
  if (ch !== 0x27) {
    return false;
  }
  state.kind = 'scalar';
  state.result = '';
  state.position++;
  captureStart = captureEnd = state.position;
  while ((ch = state.input.charCodeAt(state.position)) !== 0) {
    if (ch === 0x27) {
      captureSegment(state, captureStart, state.position, true);
      ch = state.input.charCodeAt(++state.position);
      if (ch === 0x27) {
        captureStart = state.position;
        state.position++;
        captureEnd = state.position;
      } else {
        return true;
      }
    } else if (isEol(ch)) {
      captureSegment(state, captureStart, captureEnd, true);
      writeFoldedLines(state, skipSeparationSpace(state, false, nodeIndent));
      captureStart = captureEnd = state.position;
    } else if (
      state.position === state.lineStart &&
      testDocumentSeparator(state)
    ) {
      throwError(
        state,
        'unexpected end of the document within a single quoted scalar'
      );
    } else {
      state.position++;
      if (!isWhiteSpace(ch)) {
        captureEnd = state.position;
      }
    }
  }
  throwError(
    state,
    'unexpected end of the stream within a single quoted scalar'
  );
}
function readDoubleQuotedScalar(state, nodeIndent) {
  let captureStart;
  let captureEnd;
  let tmp;
  let ch = state.input.charCodeAt(state.position);
  if (ch !== 0x22) {
    return false;
  }
  state.kind = 'scalar';
  state.result = '';
  state.position++;
  captureStart = captureEnd = state.position;
  while ((ch = state.input.charCodeAt(state.position)) !== 0) {
    if (ch === 0x22) {
      captureSegment(state, captureStart, state.position, true);
      state.position++;
      return true;
    } else if (ch === 0x5c) {
      captureSegment(state, captureStart, state.position, true);
      ch = state.input.charCodeAt(++state.position);
      if (isEol(ch)) {
        skipSeparationSpace(state, false, nodeIndent);
      } else if (ch < 256 && simpleEscapeCheck[ch]) {
        state.result += simpleEscapeMap[ch];
        state.position++;
      } else if ((tmp = escapedHexLen(ch)) > 0) {
        let hexLength = tmp;
        let hexResult = 0;
        for (; hexLength > 0; hexLength--) {
          ch = state.input.charCodeAt(++state.position);
          if ((tmp = fromHexCode(ch)) >= 0) {
            hexResult = (hexResult << 4) + tmp;
          } else {
            throwError(state, 'expected hexadecimal character');
          }
        }
        state.result += charFromCodepoint(hexResult);
        state.position++;
      } else {
        throwError(state, 'unknown escape sequence');
      }
      captureStart = captureEnd = state.position;
    } else if (isEol(ch)) {
      captureSegment(state, captureStart, captureEnd, true);
      writeFoldedLines(state, skipSeparationSpace(state, false, nodeIndent));
      captureStart = captureEnd = state.position;
    } else if (
      state.position === state.lineStart &&
      testDocumentSeparator(state)
    ) {
      throwError(
        state,
        'unexpected end of the document within a double quoted scalar'
      );
    } else {
      state.position++;
      if (!isWhiteSpace(ch)) {
        captureEnd = state.position;
      }
    }
  }
  throwError(
    state,
    'unexpected end of the stream within a double quoted scalar'
  );
}
function readFlowCollection(state, nodeIndent) {
  let readNext = true;
  let _line;
  let _lineStart;
  let _pos;
  const _tag = state.tag;
  let _result;
  const _anchor = state.anchor;
  let terminator;
  let isPair;
  let isExplicitPair;
  let isMapping;
  const overridableKeys = Object.create(null);
  let keyNode;
  let keyTag;
  let valueNode;
  let ch = state.input.charCodeAt(state.position);
  if (ch === 0x5b) {
    terminator = 0x5d;
    isMapping = false;
    _result = [];
  } else if (ch === 0x7b) {
    terminator = 0x7d;
    isMapping = true;
    _result = {};
  } else {
    return false;
  }
  if (state.anchor !== null) {
    storeAnchor(state, state.anchor, _result);
  }
  ch = state.input.charCodeAt(++state.position);
  while (ch !== 0) {
    skipSeparationSpace(state, true, nodeIndent);
    ch = state.input.charCodeAt(state.position);
    if (ch === terminator) {
      state.position++;
      state.tag = _tag;
      state.anchor = _anchor;
      state.kind = isMapping ? 'mapping' : 'sequence';
      state.result = _result;
      return true;
    } else if (!readNext) {
      throwError(state, 'missed comma between flow collection entries');
    } else if (ch === 0x2c) {
      throwError(state, "expected the node content, but found ','");
    }
    keyTag = keyNode = valueNode = null;
    isPair = isExplicitPair = false;
    if (ch === 0x3f) {
      const following = state.input.charCodeAt(state.position + 1);
      if (isWsOrEol(following)) {
        isPair = isExplicitPair = true;
        state.position++;
        skipSeparationSpace(state, true, nodeIndent);
      }
    }
    _line = state.line;
    _lineStart = state.lineStart;
    _pos = state.position;
    composeNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true);
    keyTag = state.tag;
    keyNode = state.result;
    skipSeparationSpace(state, true, nodeIndent);
    ch = state.input.charCodeAt(state.position);
    if ((isExplicitPair || state.line === _line) && ch === 0x3a) {
      isPair = true;
      ch = state.input.charCodeAt(++state.position);
      skipSeparationSpace(state, true, nodeIndent);
      composeNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true);
      valueNode = state.result;
    }
    if (isMapping) {
      storeMappingPair(
        state,
        _result,
        overridableKeys,
        keyTag,
        keyNode,
        valueNode,
        _line,
        _lineStart,
        _pos
      );
    } else if (isPair) {
      _result.push(
        storeMappingPair(
          state,
          null,
          overridableKeys,
          keyTag,
          keyNode,
          valueNode,
          _line,
          _lineStart,
          _pos
        )
      );
    } else {
      _result.push(keyNode);
    }
    skipSeparationSpace(state, true, nodeIndent);
    ch = state.input.charCodeAt(state.position);
    if (ch === 0x2c) {
      readNext = true;
      ch = state.input.charCodeAt(++state.position);
    } else {
      readNext = false;
    }
  }
  throwError(state, 'unexpected end of the stream within a flow collection');
}
function readBlockScalar(state, nodeIndent) {
  let folding;
  let chomping = CHOMPING_CLIP;
  let didReadContent = false;
  let detectedIndent = false;
  let textIndent = nodeIndent;
  let emptyLines = 0;
  let atMoreIndented = false;
  let tmp;
  let ch = state.input.charCodeAt(state.position);
  if (ch === 0x7c) {
    folding = false;
  } else if (ch === 0x3e) {
    folding = true;
  } else {
    return false;
  }
  state.kind = 'scalar';
  state.result = '';
  while (ch !== 0) {
    ch = state.input.charCodeAt(++state.position);
    if (ch === 0x2b || ch === 0x2d) {
      if (CHOMPING_CLIP === chomping) {
        chomping = ch === 0x2b ? CHOMPING_KEEP : CHOMPING_STRIP;
      } else {
        throwError(state, 'repeat of a chomping mode identifier');
      }
    } else if ((tmp = fromDecimalCode(ch)) >= 0) {
      if (tmp === 0) {
        throwError(
          state,
          'bad explicit indentation width of a block scalar; it cannot be less than one'
        );
      } else if (!detectedIndent) {
        textIndent = nodeIndent + tmp - 1;
        detectedIndent = true;
      } else {
        throwError(state, 'repeat of an indentation width identifier');
      }
    } else {
      break;
    }
  }
  if (isWhiteSpace(ch)) {
    do {
      ch = state.input.charCodeAt(++state.position);
    } while (isWhiteSpace(ch));
    if (ch === 0x23) {
      do {
        ch = state.input.charCodeAt(++state.position);
      } while (!isEol(ch) && ch !== 0);
    }
  }
  while (ch !== 0) {
    readLineBreak(state);
    state.lineIndent = 0;
    ch = state.input.charCodeAt(state.position);
    while ((!detectedIndent || state.lineIndent < textIndent) && ch === 0x20) {
      state.lineIndent++;
      ch = state.input.charCodeAt(++state.position);
    }
    if (!detectedIndent && state.lineIndent > textIndent) {
      textIndent = state.lineIndent;
    }
    if (isEol(ch)) {
      emptyLines++;
      continue;
    }
    if (!detectedIndent && textIndent === 0) {
      throwError(state, 'missing indentation for block scalar');
    }
    if (state.lineIndent < textIndent) {
      if (chomping === CHOMPING_KEEP) {
        state.result += common$1.repeat(
          '\n',
          didReadContent ? 1 + emptyLines : emptyLines
        );
      } else if (chomping === CHOMPING_CLIP) {
        if (didReadContent) {
          state.result += '\n';
        }
      }
      break;
    }
    if (folding) {
      if (isWhiteSpace(ch)) {
        atMoreIndented = true;
        state.result += common$1.repeat(
          '\n',
          didReadContent ? 1 + emptyLines : emptyLines
        );
      } else if (atMoreIndented) {
        atMoreIndented = false;
        state.result += common$1.repeat('\n', emptyLines + 1);
      } else if (emptyLines === 0) {
        if (didReadContent) {
          state.result += ' ';
        }
      } else {
        state.result += common$1.repeat('\n', emptyLines);
      }
    } else {
      state.result += common$1.repeat(
        '\n',
        didReadContent ? 1 + emptyLines : emptyLines
      );
    }
    didReadContent = true;
    detectedIndent = true;
    emptyLines = 0;
    const captureStart = state.position;
    while (!isEol(ch) && ch !== 0) {
      ch = state.input.charCodeAt(++state.position);
    }
    captureSegment(state, captureStart, state.position, false);
  }
  return true;
}
function readBlockSequence(state, nodeIndent) {
  const _tag = state.tag;
  const _anchor = state.anchor;
  const _result = [];
  let detected = false;
  if (state.firstTabInLine !== -1) return false;
  if (state.anchor !== null) {
    storeAnchor(state, state.anchor, _result);
  }
  let ch = state.input.charCodeAt(state.position);
  while (ch !== 0) {
    if (state.firstTabInLine !== -1) {
      state.position = state.firstTabInLine;
      throwError(state, 'tab characters must not be used in indentation');
    }
    if (ch !== 0x2d) {
      break;
    }
    const following = state.input.charCodeAt(state.position + 1);
    if (!isWsOrEol(following)) {
      break;
    }
    detected = true;
    state.position++;
    if (skipSeparationSpace(state, true, -1)) {
      if (state.lineIndent <= nodeIndent) {
        _result.push(null);
        ch = state.input.charCodeAt(state.position);
        continue;
      }
    }
    const _line = state.line;
    composeNode(state, nodeIndent, CONTEXT_BLOCK_IN, false, true);
    _result.push(state.result);
    skipSeparationSpace(state, true, -1);
    ch = state.input.charCodeAt(state.position);
    if ((state.line === _line || state.lineIndent > nodeIndent) && ch !== 0) {
      throwError(state, 'bad indentation of a sequence entry');
    } else if (state.lineIndent < nodeIndent) {
      break;
    }
  }
  if (detected) {
    state.tag = _tag;
    state.anchor = _anchor;
    state.kind = 'sequence';
    state.result = _result;
    return true;
  }
  return false;
}
function readBlockMapping(state, nodeIndent, flowIndent) {
  let allowCompact;
  let _keyLine;
  let _keyLineStart;
  let _keyPos;
  const _tag = state.tag;
  const _anchor = state.anchor;
  const _result = {};
  const overridableKeys = Object.create(null);
  let keyTag = null;
  let keyNode = null;
  let valueNode = null;
  let atExplicitKey = false;
  let detected = false;
  if (state.firstTabInLine !== -1) return false;
  if (state.anchor !== null) {
    storeAnchor(state, state.anchor, _result);
  }
  let ch = state.input.charCodeAt(state.position);
  while (ch !== 0) {
    if (!atExplicitKey && state.firstTabInLine !== -1) {
      state.position = state.firstTabInLine;
      throwError(state, 'tab characters must not be used in indentation');
    }
    const following = state.input.charCodeAt(state.position + 1);
    const _line = state.line;
    if ((ch === 0x3f || ch === 0x3a) && isWsOrEol(following)) {
      if (ch === 0x3f) {
        if (atExplicitKey) {
          storeMappingPair(
            state,
            _result,
            overridableKeys,
            keyTag,
            keyNode,
            null,
            _keyLine,
            _keyLineStart,
            _keyPos
          );
          keyTag = keyNode = valueNode = null;
        }
        detected = true;
        atExplicitKey = true;
        allowCompact = true;
      } else if (atExplicitKey) {
        atExplicitKey = false;
        allowCompact = true;
      } else {
        throwError(
          state,
          'incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line'
        );
      }
      state.position += 1;
      ch = following;
    } else {
      _keyLine = state.line;
      _keyLineStart = state.lineStart;
      _keyPos = state.position;
      if (!composeNode(state, flowIndent, CONTEXT_FLOW_OUT, false, true)) {
        break;
      }
      if (state.line === _line) {
        ch = state.input.charCodeAt(state.position);
        while (isWhiteSpace(ch)) {
          ch = state.input.charCodeAt(++state.position);
        }
        if (ch === 0x3a) {
          ch = state.input.charCodeAt(++state.position);
          if (!isWsOrEol(ch)) {
            throwError(
              state,
              'a whitespace character is expected after the key-value separator within a block mapping'
            );
          }
          if (atExplicitKey) {
            storeMappingPair(
              state,
              _result,
              overridableKeys,
              keyTag,
              keyNode,
              null,
              _keyLine,
              _keyLineStart,
              _keyPos
            );
            keyTag = keyNode = valueNode = null;
          }
          detected = true;
          atExplicitKey = false;
          allowCompact = false;
          keyTag = state.tag;
          keyNode = state.result;
        } else if (detected) {
          throwError(
            state,
            'can not read an implicit mapping pair; a colon is missed'
          );
        } else {
          state.tag = _tag;
          state.anchor = _anchor;
          return true;
        }
      } else if (detected) {
        throwError(
          state,
          'can not read a block mapping entry; a multiline key may not be an implicit key'
        );
      } else {
        state.tag = _tag;
        state.anchor = _anchor;
        return true;
      }
    }
    if (state.line === _line || state.lineIndent > nodeIndent) {
      if (atExplicitKey) {
        _keyLine = state.line;
        _keyLineStart = state.lineStart;
        _keyPos = state.position;
      }
      if (
        composeNode(state, nodeIndent, CONTEXT_BLOCK_OUT, true, allowCompact)
      ) {
        if (atExplicitKey) {
          keyNode = state.result;
        } else {
          valueNode = state.result;
        }
      }
      if (!atExplicitKey) {
        storeMappingPair(
          state,
          _result,
          overridableKeys,
          keyTag,
          keyNode,
          valueNode,
          _keyLine,
          _keyLineStart,
          _keyPos
        );
        keyTag = keyNode = valueNode = null;
      }
      skipSeparationSpace(state, true, -1);
      ch = state.input.charCodeAt(state.position);
    }
    if ((state.line === _line || state.lineIndent > nodeIndent) && ch !== 0) {
      throwError(state, 'bad indentation of a mapping entry');
    } else if (state.lineIndent < nodeIndent) {
      break;
    }
  }
  if (atExplicitKey) {
    storeMappingPair(
      state,
      _result,
      overridableKeys,
      keyTag,
      keyNode,
      null,
      _keyLine,
      _keyLineStart,
      _keyPos
    );
  }
  if (detected) {
    state.tag = _tag;
    state.anchor = _anchor;
    state.kind = 'mapping';
    state.result = _result;
  }
  return detected;
}
function readTagProperty(state) {
  let isVerbatim = false;
  let isNamed = false;
  let tagHandle;
  let tagName;
  let ch = state.input.charCodeAt(state.position);
  if (ch !== 0x21) return false;
  if (state.tag !== null) {
    throwError(state, 'duplication of a tag property');
  }
  ch = state.input.charCodeAt(++state.position);
  if (ch === 0x3c) {
    isVerbatim = true;
    ch = state.input.charCodeAt(++state.position);
  } else if (ch === 0x21) {
    isNamed = true;
    tagHandle = '!!';
    ch = state.input.charCodeAt(++state.position);
  } else {
    tagHandle = '!';
  }
  let _position = state.position;
  if (isVerbatim) {
    do {
      ch = state.input.charCodeAt(++state.position);
    } while (ch !== 0 && ch !== 0x3e);
    if (state.position < state.length) {
      tagName = state.input.slice(_position, state.position);
      ch = state.input.charCodeAt(++state.position);
    } else {
      throwError(state, 'unexpected end of the stream within a verbatim tag');
    }
  } else {
    while (ch !== 0 && !isWsOrEol(ch)) {
      if (ch === 0x21) {
        if (!isNamed) {
          tagHandle = state.input.slice(_position - 1, state.position + 1);
          if (!PATTERN_TAG_HANDLE.test(tagHandle)) {
            throwError(
              state,
              'named tag handle cannot contain such characters'
            );
          }
          isNamed = true;
          _position = state.position + 1;
        } else {
          throwError(state, 'tag suffix cannot contain exclamation marks');
        }
      }
      ch = state.input.charCodeAt(++state.position);
    }
    tagName = state.input.slice(_position, state.position);
    if (PATTERN_FLOW_INDICATORS.test(tagName)) {
      throwError(state, 'tag suffix cannot contain flow indicator characters');
    }
  }
  if (tagName && !PATTERN_TAG_URI.test(tagName)) {
    throwError(state, 'tag name cannot contain such characters: ' + tagName);
  }
  try {
    tagName = decodeURIComponent(tagName);
  } catch (err) {
    throwError(state, 'tag name is malformed: ' + tagName);
  }
  if (isVerbatim) {
    state.tag = tagName;
  } else if (_hasOwnProperty$1.call(state.tagMap, tagHandle)) {
    state.tag = state.tagMap[tagHandle] + tagName;
  } else if (tagHandle === '!') {
    state.tag = '!' + tagName;
  } else if (tagHandle === '!!') {
    state.tag = 'tag:yaml.org,2002:' + tagName;
  } else {
    throwError(state, 'undeclared tag handle "' + tagHandle + '"');
  }
  return true;
}
function readAnchorProperty(state) {
  let ch = state.input.charCodeAt(state.position);
  if (ch !== 0x26) return false;
  if (state.anchor !== null) {
    throwError(state, 'duplication of an anchor property');
  }
  ch = state.input.charCodeAt(++state.position);
  const _position = state.position;
  while (ch !== 0 && !isWsOrEol(ch) && !isFlowIndicator(ch)) {
    ch = state.input.charCodeAt(++state.position);
  }
  if (state.position === _position) {
    throwError(
      state,
      'name of an anchor node must contain at least one character'
    );
  }
  state.anchor = state.input.slice(_position, state.position);
  return true;
}
function readAlias(state) {
  let ch = state.input.charCodeAt(state.position);
  if (ch !== 0x2a) return false;
  ch = state.input.charCodeAt(++state.position);
  const _position = state.position;
  while (ch !== 0 && !isWsOrEol(ch) && !isFlowIndicator(ch)) {
    ch = state.input.charCodeAt(++state.position);
  }
  if (state.position === _position) {
    throwError(
      state,
      'name of an alias node must contain at least one character'
    );
  }
  const alias = state.input.slice(_position, state.position);
  if (!_hasOwnProperty$1.call(state.anchorMap, alias)) {
    throwError(state, 'unidentified alias "' + alias + '"');
  }
  state.result = state.anchorMap[alias];
  skipSeparationSpace(state, true, -1);
  return true;
}
function tryReadBlockMappingFromProperty(
  state,
  propertyStart,
  nodeIndent,
  flowIndent
) {
  const fallbackState = snapshotState(state);
  beginAnchorTransaction(state);
  restoreState(state, propertyStart);
  state.tag = null;
  state.anchor = null;
  state.kind = null;
  state.result = null;
  if (
    readBlockMapping(state, nodeIndent, flowIndent) &&
    state.kind === 'mapping'
  ) {
    commitAnchorTransaction(state);
    return true;
  }
  rollbackAnchorTransaction(state);
  restoreState(state, fallbackState);
  return false;
}
function composeNode(
  state,
  parentIndent,
  nodeContext,
  allowToSeek,
  allowCompact
) {
  let allowBlockScalars;
  let allowBlockCollections;
  let indentStatus = 1;
  let atNewLine = false;
  let hasContent = false;
  let propertyStart = null;
  let type;
  let flowIndent;
  let blockIndent;
  if (state.depth >= state.maxDepth) {
    throwError(state, 'nesting exceeded maxDepth (' + state.maxDepth + ')');
  }
  state.depth += 1;
  if (state.listener !== null) {
    state.listener('open', state);
  }
  state.tag = null;
  state.anchor = null;
  state.kind = null;
  state.result = null;
  const allowBlockStyles =
    (allowBlockScalars =
    allowBlockCollections =
      CONTEXT_BLOCK_OUT === nodeContext || CONTEXT_BLOCK_IN === nodeContext);
  if (allowToSeek) {
    if (skipSeparationSpace(state, true, -1)) {
      atNewLine = true;
      if (state.lineIndent > parentIndent) {
        indentStatus = 1;
      } else if (state.lineIndent === parentIndent) {
        indentStatus = 0;
      } else if (state.lineIndent < parentIndent) {
        indentStatus = -1;
      }
    }
  }
  if (indentStatus === 1) {
    while (true) {
      const ch = state.input.charCodeAt(state.position);
      const propertyState = snapshotState(state);
      if (
        atNewLine &&
        ((ch === 0x21 && state.tag !== null) ||
          (ch === 0x26 && state.anchor !== null))
      ) {
        break;
      }
      if (!readTagProperty(state) && !readAnchorProperty(state)) {
        break;
      }
      if (propertyStart === null) {
        propertyStart = propertyState;
      }
      if (skipSeparationSpace(state, true, -1)) {
        atNewLine = true;
        allowBlockCollections = allowBlockStyles;
        if (state.lineIndent > parentIndent) {
          indentStatus = 1;
        } else if (state.lineIndent === parentIndent) {
          indentStatus = 0;
        } else if (state.lineIndent < parentIndent) {
          indentStatus = -1;
        }
      } else {
        allowBlockCollections = false;
      }
    }
  }
  if (allowBlockCollections) {
    allowBlockCollections = atNewLine || allowCompact;
  }
  if (indentStatus === 1 || CONTEXT_BLOCK_OUT === nodeContext) {
    if (CONTEXT_FLOW_IN === nodeContext || CONTEXT_FLOW_OUT === nodeContext) {
      flowIndent = parentIndent;
    } else {
      flowIndent = parentIndent + 1;
    }
    blockIndent = state.position - state.lineStart;
    if (indentStatus === 1) {
      if (
        (allowBlockCollections &&
          (readBlockSequence(state, blockIndent) ||
            readBlockMapping(state, blockIndent, flowIndent))) ||
        readFlowCollection(state, flowIndent)
      ) {
        hasContent = true;
      } else {
        const ch = state.input.charCodeAt(state.position);
        if (
          propertyStart !== null &&
          allowBlockStyles &&
          !allowBlockCollections &&
          ch !== 0x7c &&
          ch !== 0x3e &&
          tryReadBlockMappingFromProperty(
            state,
            propertyStart,
            propertyStart.position - propertyStart.lineStart,
            flowIndent
          )
        ) {
          hasContent = true;
        } else if (
          (allowBlockScalars && readBlockScalar(state, flowIndent)) ||
          readSingleQuotedScalar(state, flowIndent) ||
          readDoubleQuotedScalar(state, flowIndent)
        ) {
          hasContent = true;
        } else if (readAlias(state)) {
          hasContent = true;
          if (state.tag !== null || state.anchor !== null) {
            throwError(state, 'alias node should not have any properties');
          }
        } else if (
          readPlainScalar(state, flowIndent, CONTEXT_FLOW_IN === nodeContext)
        ) {
          hasContent = true;
          if (state.tag === null) {
            state.tag = '?';
          }
        }
        if (state.anchor !== null) {
          storeAnchor(state, state.anchor, state.result);
        }
      }
    } else if (indentStatus === 0) {
      hasContent =
        allowBlockCollections && readBlockSequence(state, blockIndent);
    }
  }
  if (state.tag === null) {
    if (state.anchor !== null) {
      storeAnchor(state, state.anchor, state.result);
    }
  } else if (state.tag === '?') {
    if (state.result !== null && state.kind !== 'scalar') {
      throwError(
        state,
        'unacceptable node kind for !<?> tag; it should be "scalar", not "' +
          state.kind +
          '"'
      );
    }
    for (
      let typeIndex = 0, typeQuantity = state.implicitTypes.length;
      typeIndex < typeQuantity;
      typeIndex += 1
    ) {
      type = state.implicitTypes[typeIndex];
      if (type.resolve(state.result)) {
        state.result = type.construct(state.result);
        state.tag = type.tag;
        if (state.anchor !== null) {
          storeAnchor(state, state.anchor, state.result);
        }
        break;
      }
    }
  } else if (state.tag !== '!') {
    if (
      _hasOwnProperty$1.call(state.typeMap[state.kind || 'fallback'], state.tag)
    ) {
      type = state.typeMap[state.kind || 'fallback'][state.tag];
    } else {
      type = null;
      const typeList = state.typeMap.multi[state.kind || 'fallback'];
      for (
        let typeIndex = 0, typeQuantity = typeList.length;
        typeIndex < typeQuantity;
        typeIndex += 1
      ) {
        if (
          state.tag.slice(0, typeList[typeIndex].tag.length) ===
          typeList[typeIndex].tag
        ) {
          type = typeList[typeIndex];
          break;
        }
      }
    }
    if (!type) {
      throwError(state, 'unknown tag !<' + state.tag + '>');
    }
    if (state.result !== null && type.kind !== state.kind) {
      throwError(
        state,
        'unacceptable node kind for !<' +
          state.tag +
          '> tag; it should be "' +
          type.kind +
          '", not "' +
          state.kind +
          '"'
      );
    }
    if (!type.resolve(state.result, state.tag)) {
      throwError(
        state,
        'cannot resolve a node with !<' + state.tag + '> explicit tag'
      );
    } else {
      state.result = type.construct(state.result, state.tag);
      if (state.anchor !== null) {
        storeAnchor(state, state.anchor, state.result);
      }
    }
  }
  if (state.listener !== null) {
    state.listener('close', state);
  }
  state.depth -= 1;
  return state.tag !== null || state.anchor !== null || hasContent;
}
function readDocument(state) {
  const documentStart = state.position;
  let hasDirectives = false;
  let ch;
  state.version = null;
  state.checkLineBreaks = state.legacy;
  state.tagMap = Object.create(null);
  state.anchorMap = Object.create(null);
  while ((ch = state.input.charCodeAt(state.position)) !== 0) {
    skipSeparationSpace(state, true, -1);
    ch = state.input.charCodeAt(state.position);
    if (state.lineIndent > 0 || ch !== 0x25) {
      break;
    }
    hasDirectives = true;
    ch = state.input.charCodeAt(++state.position);
    let _position = state.position;
    while (ch !== 0 && !isWsOrEol(ch)) {
      ch = state.input.charCodeAt(++state.position);
    }
    const directiveName = state.input.slice(_position, state.position);
    const directiveArgs = [];
    if (directiveName.length < 1) {
      throwError(
        state,
        'directive name must not be less than one character in length'
      );
    }
    while (ch !== 0) {
      while (isWhiteSpace(ch)) {
        ch = state.input.charCodeAt(++state.position);
      }
      if (ch === 0x23) {
        do {
          ch = state.input.charCodeAt(++state.position);
        } while (ch !== 0 && !isEol(ch));
        break;
      }
      if (isEol(ch)) break;
      _position = state.position;
      while (ch !== 0 && !isWsOrEol(ch)) {
        ch = state.input.charCodeAt(++state.position);
      }
      directiveArgs.push(state.input.slice(_position, state.position));
    }
    if (ch !== 0) readLineBreak(state);
    if (_hasOwnProperty$1.call(directiveHandlers, directiveName)) {
      directiveHandlers[directiveName](state, directiveName, directiveArgs);
    } else {
      throwWarning(state, 'unknown document directive "' + directiveName + '"');
    }
  }
  skipSeparationSpace(state, true, -1);
  if (
    state.lineIndent === 0 &&
    state.input.charCodeAt(state.position) === 0x2d &&
    state.input.charCodeAt(state.position + 1) === 0x2d &&
    state.input.charCodeAt(state.position + 2) === 0x2d
  ) {
    state.position += 3;
    skipSeparationSpace(state, true, -1);
  } else if (hasDirectives) {
    throwError(state, 'directives end mark is expected');
  }
  composeNode(state, state.lineIndent - 1, CONTEXT_BLOCK_OUT, false, true);
  skipSeparationSpace(state, true, -1);
  if (
    state.checkLineBreaks &&
    PATTERN_NON_ASCII_LINE_BREAKS.test(
      state.input.slice(documentStart, state.position)
    )
  ) {
    throwWarning(state, 'non-ASCII line breaks are interpreted as content');
  }
  state.documents.push(state.result);
  if (state.position === state.lineStart && testDocumentSeparator(state)) {
    if (state.input.charCodeAt(state.position) === 0x2e) {
      state.position += 3;
      skipSeparationSpace(state, true, -1);
    }
    return;
  }
  if (state.position < state.length - 1) {
    throwError(state, 'end of the stream or a document separator is expected');
  }
}
function loadDocuments(input, options) {
  input = String(input);
  options = options || {};
  if (input.length !== 0) {
    if (
      input.charCodeAt(input.length - 1) !== 0x0a &&
      input.charCodeAt(input.length - 1) !== 0x0d
    ) {
      input += '\n';
    }
    if (input.charCodeAt(0) === 0xfeff) {
      input = input.slice(1);
    }
  }
  const state = new State$1(input, options);
  const nullpos = input.indexOf('\0');
  if (nullpos !== -1) {
    state.position = nullpos;
    throwError(state, 'null byte is not allowed in input');
  }
  state.input += '\0';
  while (state.input.charCodeAt(state.position) === 0x20) {
    state.lineIndent += 1;
    state.position += 1;
  }
  while (state.position < state.length - 1) {
    readDocument(state);
  }
  return state.documents;
}
function loadAll(input, iterator, options) {
  if (
    iterator !== null &&
    typeof iterator === 'object' &&
    typeof options === 'undefined'
  ) {
    options = iterator;
    iterator = null;
  }
  const documents = loadDocuments(input, options);
  if (typeof iterator !== 'function') {
    return documents;
  }
  for (let index = 0, length = documents.length; index < length; index += 1) {
    iterator(documents[index]);
  }
}
function load(input, options) {
  const documents = loadDocuments(input, options);
  if (documents.length === 0) {
    return undefined;
  } else if (documents.length === 1) {
    return documents[0];
  }
  throw new YAMLException$1(
    'expected a single document in the stream, but found more'
  );
}
loader$1.loadAll = loadAll;
loader$1.load = load;

var dumper$1 = {};

const common = common$5;
const YAMLException = exception;
const DEFAULT_SCHEMA = _default;
const _toString = Object.prototype.toString;
const _hasOwnProperty = Object.prototype.hasOwnProperty;
const CHAR_BOM = 0xfeff;
const CHAR_TAB = 0x09;
const CHAR_LINE_FEED = 0x0a;
const CHAR_CARRIAGE_RETURN = 0x0d;
const CHAR_SPACE = 0x20;
const CHAR_EXCLAMATION = 0x21;
const CHAR_DOUBLE_QUOTE = 0x22;
const CHAR_SHARP = 0x23;
const CHAR_PERCENT = 0x25;
const CHAR_AMPERSAND = 0x26;
const CHAR_SINGLE_QUOTE = 0x27;
const CHAR_ASTERISK = 0x2a;
const CHAR_COMMA = 0x2c;
const CHAR_MINUS = 0x2d;
const CHAR_COLON = 0x3a;
const CHAR_EQUALS = 0x3d;
const CHAR_GREATER_THAN = 0x3e;
const CHAR_QUESTION = 0x3f;
const CHAR_COMMERCIAL_AT = 0x40;
const CHAR_LEFT_SQUARE_BRACKET = 0x5b;
const CHAR_RIGHT_SQUARE_BRACKET = 0x5d;
const CHAR_GRAVE_ACCENT = 0x60;
const CHAR_LEFT_CURLY_BRACKET = 0x7b;
const CHAR_VERTICAL_LINE = 0x7c;
const CHAR_RIGHT_CURLY_BRACKET = 0x7d;
const ESCAPE_SEQUENCES = {};
ESCAPE_SEQUENCES[0x00] = '\\0';
ESCAPE_SEQUENCES[0x07] = '\\a';
ESCAPE_SEQUENCES[0x08] = '\\b';
ESCAPE_SEQUENCES[0x09] = '\\t';
ESCAPE_SEQUENCES[0x0a] = '\\n';
ESCAPE_SEQUENCES[0x0b] = '\\v';
ESCAPE_SEQUENCES[0x0c] = '\\f';
ESCAPE_SEQUENCES[0x0d] = '\\r';
ESCAPE_SEQUENCES[0x1b] = '\\e';
ESCAPE_SEQUENCES[0x22] = '\\"';
ESCAPE_SEQUENCES[0x5c] = '\\\\';
ESCAPE_SEQUENCES[0x85] = '\\N';
ESCAPE_SEQUENCES[0xa0] = '\\_';
ESCAPE_SEQUENCES[0x2028] = '\\L';
ESCAPE_SEQUENCES[0x2029] = '\\P';
const DEPRECATED_BOOLEANS_SYNTAX = [
  'y',
  'Y',
  'yes',
  'Yes',
  'YES',
  'on',
  'On',
  'ON',
  'n',
  'N',
  'no',
  'No',
  'NO',
  'off',
  'Off',
  'OFF'
];
const DEPRECATED_BASE60_SYNTAX = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
function compileStyleMap(schema, map) {
  if (map === null) return {};
  const result = {};
  const keys = Object.keys(map);
  for (let index = 0, length = keys.length; index < length; index += 1) {
    let tag = keys[index];
    let style = String(map[tag]);
    if (tag.slice(0, 2) === '!!') {
      tag = 'tag:yaml.org,2002:' + tag.slice(2);
    }
    const type = schema.compiledTypeMap['fallback'][tag];
    if (type && _hasOwnProperty.call(type.styleAliases, style)) {
      style = type.styleAliases[style];
    }
    result[tag] = style;
  }
  return result;
}
function encodeHex(character) {
  let handle;
  let length;
  const string = character.toString(16).toUpperCase();
  if (character <= 0xff) {
    handle = 'x';
    length = 2;
  } else if (character <= 0xffff) {
    handle = 'u';
    length = 4;
  } else if (character <= 0xffffffff) {
    handle = 'U';
    length = 8;
  } else {
    throw new YAMLException(
      'code point within a string may not be greater than 0xFFFFFFFF'
    );
  }
  return '\\' + handle + common.repeat('0', length - string.length) + string;
}
const QUOTING_TYPE_SINGLE = 1;
const QUOTING_TYPE_DOUBLE = 2;
function State(options) {
  this.schema = options['schema'] || DEFAULT_SCHEMA;
  this.indent = Math.max(1, options['indent'] || 2);
  this.noArrayIndent = options['noArrayIndent'] || false;
  this.skipInvalid = options['skipInvalid'] || false;
  this.flowLevel = common.isNothing(options['flowLevel'])
    ? -1
    : options['flowLevel'];
  this.styleMap = compileStyleMap(this.schema, options['styles'] || null);
  this.sortKeys = options['sortKeys'] || false;
  this.lineWidth = options['lineWidth'] || 80;
  this.noRefs = options['noRefs'] || false;
  this.noCompatMode = options['noCompatMode'] || false;
  this.condenseFlow = options['condenseFlow'] || false;
  this.quotingType =
    options['quotingType'] === '"' ? QUOTING_TYPE_DOUBLE : QUOTING_TYPE_SINGLE;
  this.forceQuotes = options['forceQuotes'] || false;
  this.replacer =
    typeof options['replacer'] === 'function' ? options['replacer'] : null;
  this.implicitTypes = this.schema.compiledImplicit;
  this.explicitTypes = this.schema.compiledExplicit;
  this.tag = null;
  this.result = '';
  this.duplicates = [];
  this.usedDuplicates = null;
}
function indentString(string, spaces) {
  const ind = common.repeat(' ', spaces);
  let position = 0;
  let result = '';
  const length = string.length;
  while (position < length) {
    let line;
    const next = string.indexOf('\n', position);
    if (next === -1) {
      line = string.slice(position);
      position = length;
    } else {
      line = string.slice(position, next + 1);
      position = next + 1;
    }
    if (line.length && line !== '\n') result += ind;
    result += line;
  }
  return result;
}
function generateNextLine(state, level) {
  return '\n' + common.repeat(' ', state.indent * level);
}
function testImplicitResolving(state, str) {
  for (
    let index = 0, length = state.implicitTypes.length;
    index < length;
    index += 1
  ) {
    const type = state.implicitTypes[index];
    if (type.resolve(str)) {
      return true;
    }
  }
  return false;
}
function isWhitespace(c) {
  return c === CHAR_SPACE || c === CHAR_TAB;
}
function isPrintable(c) {
  return (
    (c >= 0x00020 && c <= 0x00007e) ||
    (c >= 0x000a1 && c <= 0x00d7ff && c !== 0x2028 && c !== 0x2029) ||
    (c >= 0x0e000 && c <= 0x00fffd && c !== CHAR_BOM) ||
    (c >= 0x10000 && c <= 0x10ffff)
  );
}
function isNsCharOrWhitespace(c) {
  return (
    isPrintable(c) &&
    c !== CHAR_BOM &&
    c !== CHAR_CARRIAGE_RETURN &&
    c !== CHAR_LINE_FEED
  );
}
function isPlainSafe(c, prev, inblock) {
  const cIsNsCharOrWhitespace = isNsCharOrWhitespace(c);
  const cIsNsChar = cIsNsCharOrWhitespace && !isWhitespace(c);
  return (
    ((inblock
      ? cIsNsCharOrWhitespace
      : cIsNsCharOrWhitespace &&
        c !== CHAR_COMMA &&
        c !== CHAR_LEFT_SQUARE_BRACKET &&
        c !== CHAR_RIGHT_SQUARE_BRACKET &&
        c !== CHAR_LEFT_CURLY_BRACKET &&
        c !== CHAR_RIGHT_CURLY_BRACKET) &&
      c !== CHAR_SHARP &&
      !(prev === CHAR_COLON && !cIsNsChar)) ||
    (isNsCharOrWhitespace(prev) && !isWhitespace(prev) && c === CHAR_SHARP) ||
    (prev === CHAR_COLON && cIsNsChar)
  );
}
function isPlainSafeFirst(c) {
  return (
    isPrintable(c) &&
    c !== CHAR_BOM &&
    !isWhitespace(c) &&
    c !== CHAR_MINUS &&
    c !== CHAR_QUESTION &&
    c !== CHAR_COLON &&
    c !== CHAR_COMMA &&
    c !== CHAR_LEFT_SQUARE_BRACKET &&
    c !== CHAR_RIGHT_SQUARE_BRACKET &&
    c !== CHAR_LEFT_CURLY_BRACKET &&
    c !== CHAR_RIGHT_CURLY_BRACKET &&
    c !== CHAR_SHARP &&
    c !== CHAR_AMPERSAND &&
    c !== CHAR_ASTERISK &&
    c !== CHAR_EXCLAMATION &&
    c !== CHAR_VERTICAL_LINE &&
    c !== CHAR_EQUALS &&
    c !== CHAR_GREATER_THAN &&
    c !== CHAR_SINGLE_QUOTE &&
    c !== CHAR_DOUBLE_QUOTE &&
    c !== CHAR_PERCENT &&
    c !== CHAR_COMMERCIAL_AT &&
    c !== CHAR_GRAVE_ACCENT
  );
}
function isPlainSafeLast(c) {
  return !isWhitespace(c) && c !== CHAR_COLON;
}
function codePointAt(string, pos) {
  const first = string.charCodeAt(pos);
  let second;
  if (first >= 0xd800 && first <= 0xdbff && pos + 1 < string.length) {
    second = string.charCodeAt(pos + 1);
    if (second >= 0xdc00 && second <= 0xdfff) {
      return (first - 0xd800) * 0x400 + second - 0xdc00 + 0x10000;
    }
  }
  return first;
}
function needIndentIndicator(string) {
  const leadingSpaceRe = /^\n* /;
  return leadingSpaceRe.test(string);
}
const STYLE_PLAIN = 1;
const STYLE_SINGLE = 2;
const STYLE_LITERAL = 3;
const STYLE_FOLDED = 4;
const STYLE_DOUBLE = 5;
function chooseScalarStyle(
  string,
  singleLineOnly,
  indentPerLevel,
  lineWidth,
  testAmbiguousType,
  quotingType,
  forceQuotes,
  inblock
) {
  let i;
  let char = 0;
  let prevChar = null;
  let hasLineBreak = false;
  let hasFoldableLine = false;
  const shouldTrackWidth = lineWidth !== -1;
  let previousLineBreak = -1;
  let plain =
    isPlainSafeFirst(codePointAt(string, 0)) &&
    isPlainSafeLast(codePointAt(string, string.length - 1));
  if (singleLineOnly || forceQuotes) {
    for (i = 0; i < string.length; char >= 0x10000 ? (i += 2) : i++) {
      char = codePointAt(string, i);
      if (!isPrintable(char)) {
        return STYLE_DOUBLE;
      }
      plain = plain && isPlainSafe(char, prevChar, inblock);
      prevChar = char;
    }
  } else {
    for (i = 0; i < string.length; char >= 0x10000 ? (i += 2) : i++) {
      char = codePointAt(string, i);
      if (char === CHAR_LINE_FEED) {
        hasLineBreak = true;
        if (shouldTrackWidth) {
          hasFoldableLine =
            hasFoldableLine ||
            (i - previousLineBreak - 1 > lineWidth &&
              string[previousLineBreak + 1] !== ' ');
          previousLineBreak = i;
        }
      } else if (!isPrintable(char)) {
        return STYLE_DOUBLE;
      }
      plain = plain && isPlainSafe(char, prevChar, inblock);
      prevChar = char;
    }
    hasFoldableLine =
      hasFoldableLine ||
      (shouldTrackWidth &&
        i - previousLineBreak - 1 > lineWidth &&
        string[previousLineBreak + 1] !== ' ');
  }
  if (!hasLineBreak && !hasFoldableLine) {
    if (plain && !forceQuotes && !testAmbiguousType(string)) {
      return STYLE_PLAIN;
    }
    return quotingType === QUOTING_TYPE_DOUBLE ? STYLE_DOUBLE : STYLE_SINGLE;
  }
  if (indentPerLevel > 9 && needIndentIndicator(string)) {
    return STYLE_DOUBLE;
  }
  if (!forceQuotes) {
    return hasFoldableLine ? STYLE_FOLDED : STYLE_LITERAL;
  }
  return quotingType === QUOTING_TYPE_DOUBLE ? STYLE_DOUBLE : STYLE_SINGLE;
}
function writeScalar(state, string, level, iskey, inblock) {
  state.dump = (function () {
    if (string.length === 0) {
      return state.quotingType === QUOTING_TYPE_DOUBLE ? '""' : "''";
    }
    if (!state.noCompatMode) {
      if (
        DEPRECATED_BOOLEANS_SYNTAX.indexOf(string) !== -1 ||
        DEPRECATED_BASE60_SYNTAX.test(string)
      ) {
        return state.quotingType === QUOTING_TYPE_DOUBLE
          ? '"' + string + '"'
          : "'" + string + "'";
      }
    }
    const indent = state.indent * Math.max(1, level);
    const lineWidth =
      state.lineWidth === -1
        ? -1
        : Math.max(Math.min(state.lineWidth, 40), state.lineWidth - indent);
    const singleLineOnly =
      iskey || (state.flowLevel > -1 && level >= state.flowLevel);
    function testAmbiguity(string) {
      return testImplicitResolving(state, string);
    }
    switch (
      chooseScalarStyle(
        string,
        singleLineOnly,
        state.indent,
        lineWidth,
        testAmbiguity,
        state.quotingType,
        state.forceQuotes && !iskey,
        inblock
      )
    ) {
      case STYLE_PLAIN:
        return string;
      case STYLE_SINGLE:
        return "'" + string.replace(/'/g, "''") + "'";
      case STYLE_LITERAL:
        return (
          '|' +
          blockHeader(string, state.indent) +
          dropEndingNewline(indentString(string, indent))
        );
      case STYLE_FOLDED:
        return (
          '>' +
          blockHeader(string, state.indent) +
          dropEndingNewline(indentString(foldString(string, lineWidth), indent))
        );
      case STYLE_DOUBLE:
        return '"' + escapeString(string) + '"';
      default:
        throw new YAMLException('impossible error: invalid scalar style');
    }
  })();
}
function blockHeader(string, indentPerLevel) {
  const indentIndicator = needIndentIndicator(string)
    ? String(indentPerLevel)
    : '';
  const clip = string[string.length - 1] === '\n';
  const keep = clip && (string[string.length - 2] === '\n' || string === '\n');
  const chomp = keep ? '+' : clip ? '' : '-';
  return indentIndicator + chomp + '\n';
}
function dropEndingNewline(string) {
  return string[string.length - 1] === '\n' ? string.slice(0, -1) : string;
}
function foldString(string, width) {
  const lineRe = /(\n+)([^\n]*)/g;
  let result = (function () {
    let nextLF = string.indexOf('\n');
    nextLF = nextLF !== -1 ? nextLF : string.length;
    lineRe.lastIndex = nextLF;
    return foldLine(string.slice(0, nextLF), width);
  })();
  let prevMoreIndented = string[0] === '\n' || string[0] === ' ';
  let moreIndented;
  let match;
  while ((match = lineRe.exec(string))) {
    const prefix = match[1];
    const line = match[2];
    moreIndented = line[0] === ' ';
    result +=
      prefix +
      (!prevMoreIndented && !moreIndented && line !== '' ? '\n' : '') +
      foldLine(line, width);
    prevMoreIndented = moreIndented;
  }
  return result;
}
function foldLine(line, width) {
  if (line === '' || line[0] === ' ') return line;
  const breakRe = / [^ ]/g;
  let match;
  let start = 0;
  let end;
  let curr = 0;
  let next = 0;
  let result = '';
  while ((match = breakRe.exec(line))) {
    next = match.index;
    if (next - start > width) {
      end = curr > start ? curr : next;
      result += '\n' + line.slice(start, end);
      start = end + 1;
    }
    curr = next;
  }
  result += '\n';
  if (line.length - start > width && curr > start) {
    result += line.slice(start, curr) + '\n' + line.slice(curr + 1);
  } else {
    result += line.slice(start);
  }
  return result.slice(1);
}
function escapeString(string) {
  let result = '';
  let char = 0;
  for (let i = 0; i < string.length; char >= 0x10000 ? (i += 2) : i++) {
    char = codePointAt(string, i);
    const escapeSeq = ESCAPE_SEQUENCES[char];
    if (!escapeSeq && isPrintable(char)) {
      result += string[i];
      if (char >= 0x10000) result += string[i + 1];
    } else {
      result += escapeSeq || encodeHex(char);
    }
  }
  return result;
}
function writeFlowSequence(state, level, object) {
  let _result = '';
  const _tag = state.tag;
  for (let index = 0, length = object.length; index < length; index += 1) {
    let value = object[index];
    if (state.replacer) {
      value = state.replacer.call(object, String(index), value);
    }
    if (
      writeNode(state, level, value, false, false) ||
      (typeof value === 'undefined' &&
        writeNode(state, level, null, false, false))
    ) {
      if (_result !== '') _result += ',' + (!state.condenseFlow ? ' ' : '');
      _result += state.dump;
    }
  }
  state.tag = _tag;
  state.dump = '[' + _result + ']';
}
function writeBlockSequence(state, level, object, compact) {
  let _result = '';
  const _tag = state.tag;
  for (let index = 0, length = object.length; index < length; index += 1) {
    let value = object[index];
    if (state.replacer) {
      value = state.replacer.call(object, String(index), value);
    }
    if (
      writeNode(state, level + 1, value, true, true, false, true) ||
      (typeof value === 'undefined' &&
        writeNode(state, level + 1, null, true, true, false, true))
    ) {
      if (!compact || _result !== '') {
        _result += generateNextLine(state, level);
      }
      if (state.dump && CHAR_LINE_FEED === state.dump.charCodeAt(0)) {
        _result += '-';
      } else {
        _result += '- ';
      }
      _result += state.dump;
    }
  }
  state.tag = _tag;
  state.dump = _result || '[]';
}
function writeFlowMapping(state, level, object) {
  let _result = '';
  const _tag = state.tag;
  const objectKeyList = Object.keys(object);
  for (
    let index = 0, length = objectKeyList.length;
    index < length;
    index += 1
  ) {
    let pairBuffer = '';
    if (_result !== '') pairBuffer += ', ';
    if (state.condenseFlow) pairBuffer += '"';
    const objectKey = objectKeyList[index];
    let objectValue = object[objectKey];
    if (state.replacer) {
      objectValue = state.replacer.call(object, objectKey, objectValue);
    }
    if (!writeNode(state, level, objectKey, false, false)) {
      continue;
    }
    if (state.dump.length > 1024) pairBuffer += '? ';
    pairBuffer +=
      state.dump +
      (state.condenseFlow ? '"' : '') +
      ':' +
      (state.condenseFlow ? '' : ' ');
    if (!writeNode(state, level, objectValue, false, false)) {
      continue;
    }
    pairBuffer += state.dump;
    _result += pairBuffer;
  }
  state.tag = _tag;
  state.dump = '{' + _result + '}';
}
function writeBlockMapping(state, level, object, compact) {
  let _result = '';
  const _tag = state.tag;
  const objectKeyList = Object.keys(object);
  if (state.sortKeys === true) {
    objectKeyList.sort();
  } else if (typeof state.sortKeys === 'function') {
    objectKeyList.sort(state.sortKeys);
  } else if (state.sortKeys) {
    throw new YAMLException('sortKeys must be a boolean or a function');
  }
  for (
    let index = 0, length = objectKeyList.length;
    index < length;
    index += 1
  ) {
    let pairBuffer = '';
    if (!compact || _result !== '') {
      pairBuffer += generateNextLine(state, level);
    }
    const objectKey = objectKeyList[index];
    let objectValue = object[objectKey];
    if (state.replacer) {
      objectValue = state.replacer.call(object, objectKey, objectValue);
    }
    if (!writeNode(state, level + 1, objectKey, true, true, true)) {
      continue;
    }
    const explicitPair =
      (state.tag !== null && state.tag !== '?') ||
      (state.dump && state.dump.length > 1024);
    if (explicitPair) {
      if (state.dump && CHAR_LINE_FEED === state.dump.charCodeAt(0)) {
        pairBuffer += '?';
      } else {
        pairBuffer += '? ';
      }
    }
    pairBuffer += state.dump;
    if (explicitPair) {
      pairBuffer += generateNextLine(state, level);
    }
    if (!writeNode(state, level + 1, objectValue, true, explicitPair)) {
      continue;
    }
    if (state.dump && CHAR_LINE_FEED === state.dump.charCodeAt(0)) {
      pairBuffer += ':';
    } else {
      pairBuffer += ': ';
    }
    pairBuffer += state.dump;
    _result += pairBuffer;
  }
  state.tag = _tag;
  state.dump = _result || '{}';
}
function detectType(state, object, explicit) {
  const typeList = explicit ? state.explicitTypes : state.implicitTypes;
  for (let index = 0, length = typeList.length; index < length; index += 1) {
    const type = typeList[index];
    if (
      (type.instanceOf || type.predicate) &&
      (!type.instanceOf ||
        (typeof object === 'object' && object instanceof type.instanceOf)) &&
      (!type.predicate || type.predicate(object))
    ) {
      if (explicit) {
        if (type.multi && type.representName) {
          state.tag = type.representName(object);
        } else {
          state.tag = type.tag;
        }
      } else {
        state.tag = '?';
      }
      if (type.represent) {
        const style = state.styleMap[type.tag] || type.defaultStyle;
        let _result;
        if (_toString.call(type.represent) === '[object Function]') {
          _result = type.represent(object, style);
        } else if (_hasOwnProperty.call(type.represent, style)) {
          _result = type.represent[style](object, style);
        } else {
          throw new YAMLException(
            '!<' + type.tag + '> tag resolver accepts not "' + style + '" style'
          );
        }
        state.dump = _result;
      }
      return true;
    }
  }
  return false;
}
function writeNode(state, level, object, block, compact, iskey, isblockseq) {
  state.tag = null;
  state.dump = object;
  if (!detectType(state, object, false)) {
    detectType(state, object, true);
  }
  const type = _toString.call(state.dump);
  const inblock = block;
  if (block) {
    block = state.flowLevel < 0 || state.flowLevel > level;
  }
  const objectOrArray = type === '[object Object]' || type === '[object Array]';
  let duplicateIndex;
  let duplicate;
  if (objectOrArray) {
    duplicateIndex = state.duplicates.indexOf(object);
    duplicate = duplicateIndex !== -1;
  }
  if (
    (state.tag !== null && state.tag !== '?') ||
    duplicate ||
    (state.indent !== 2 && level > 0)
  ) {
    compact = false;
  }
  if (duplicate && state.usedDuplicates[duplicateIndex]) {
    state.dump = '*ref_' + duplicateIndex;
  } else {
    if (objectOrArray && duplicate && !state.usedDuplicates[duplicateIndex]) {
      state.usedDuplicates[duplicateIndex] = true;
    }
    if (type === '[object Object]') {
      if (block && Object.keys(state.dump).length !== 0) {
        writeBlockMapping(state, level, state.dump, compact);
        if (duplicate) {
          state.dump = '&ref_' + duplicateIndex + state.dump;
        }
      } else {
        writeFlowMapping(state, level, state.dump);
        if (duplicate) {
          state.dump = '&ref_' + duplicateIndex + ' ' + state.dump;
        }
      }
    } else if (type === '[object Array]') {
      if (block && state.dump.length !== 0) {
        if (state.noArrayIndent && !isblockseq && level > 0) {
          writeBlockSequence(state, level - 1, state.dump, compact);
        } else {
          writeBlockSequence(state, level, state.dump, compact);
        }
        if (duplicate) {
          state.dump = '&ref_' + duplicateIndex + state.dump;
        }
      } else {
        writeFlowSequence(state, level, state.dump);
        if (duplicate) {
          state.dump = '&ref_' + duplicateIndex + ' ' + state.dump;
        }
      }
    } else if (type === '[object String]') {
      if (state.tag !== '?') {
        writeScalar(state, state.dump, level, iskey, inblock);
      }
    } else if (type === '[object Undefined]') {
      return false;
    } else {
      if (state.skipInvalid) return false;
      throw new YAMLException('unacceptable kind of an object to dump ' + type);
    }
    if (state.tag !== null && state.tag !== '?') {
      let tagStr = encodeURI(
        state.tag[0] === '!' ? state.tag.slice(1) : state.tag
      ).replace(/!/g, '%21');
      if (state.tag[0] === '!') {
        tagStr = '!' + tagStr;
      } else if (tagStr.slice(0, 18) === 'tag:yaml.org,2002:') {
        tagStr = '!!' + tagStr.slice(18);
      } else {
        tagStr = '!<' + tagStr + '>';
      }
      state.dump = tagStr + ' ' + state.dump;
    }
  }
  return true;
}
function getDuplicateReferences(object, state) {
  const objects = [];
  const duplicatesIndexes = [];
  inspectNode(object, objects, duplicatesIndexes);
  const length = duplicatesIndexes.length;
  for (let index = 0; index < length; index += 1) {
    state.duplicates.push(objects[duplicatesIndexes[index]]);
  }
  state.usedDuplicates = new Array(length);
}
function inspectNode(object, objects, duplicatesIndexes) {
  if (object !== null && typeof object === 'object') {
    const index = objects.indexOf(object);
    if (index !== -1) {
      if (duplicatesIndexes.indexOf(index) === -1) {
        duplicatesIndexes.push(index);
      }
    } else {
      objects.push(object);
      if (Array.isArray(object)) {
        for (let i = 0, length = object.length; i < length; i += 1) {
          inspectNode(object[i], objects, duplicatesIndexes);
        }
      } else {
        const objectKeyList = Object.keys(object);
        for (let i = 0, length = objectKeyList.length; i < length; i += 1) {
          inspectNode(object[objectKeyList[i]], objects, duplicatesIndexes);
        }
      }
    }
  }
}
function dump(input, options) {
  options = options || {};
  const state = new State(options);
  if (!state.noRefs) getDuplicateReferences(input, state);
  let value = input;
  if (state.replacer) {
    value = state.replacer.call({ '': value }, '', value);
  }
  if (writeNode(state, 0, value, true, true)) return state.dump + '\n';
  return '';
}
dumper$1.dump = dump;

const loader = loader$1;
const dumper = dumper$1;
function renamed(from, to) {
  return function () {
    throw new Error(
      'Function yaml.' +
        from +
        ' is removed in js-yaml 4. ' +
        'Use yaml.' +
        to +
        ' instead, which is now safe by default.'
    );
  };
}
jsYaml.Type = type;
jsYaml.Schema = schema;
jsYaml.FAILSAFE_SCHEMA = failsafe;
jsYaml.JSON_SCHEMA = json;
jsYaml.CORE_SCHEMA = core.exports;
jsYaml.DEFAULT_SCHEMA = _default;
jsYaml.load = loader.load;
jsYaml.loadAll = loader.loadAll;
jsYaml.dump = dumper.dump;
jsYaml.YAMLException = exception;
jsYaml.types = {
  binary: binary,
  float: float,
  map: map,
  null: _null,
  pairs: pairs,
  set: set,
  timestamp: timestamp,
  bool: bool,
  int: int,
  merge: merge,
  omap: omap,
  seq: seq,
  str: str
};
jsYaml.safeLoad = renamed('safeLoad', 'load');
jsYaml.safeLoadAll = renamed('safeLoadAll', 'loadAll');
jsYaml.safeDump = renamed('safeDump', 'dump');

const fs = require$$0__default['default'];
const path$1 = require$$1__default['default'];
const ejs = ejs$1;
const chalk = source;
const { BUILD_SOURCE, SOURCE_CONFIG_NAME } = constants$2;
const yaml = jsYaml;
const resolve$1 = path$1.resolve;
const log = console.log;
const dir = resolve$1(__dirname, '../packages');
const middlesDir = resolve$1(__dirname, '../middles');
const compilerPluginDir = resolve$1(__dirname, '../compiler-plugin');
chalk.level = 1;
let dirMap = {
  middles: middlesDir,
  packages: dir,
  'compiler-plugin': compilerPluginDir
};
function initModuleConfig() {
  const { packages } = loadYamlFile(
    resolve$1(process.cwd(), 'pnpm-workspace.yaml')
  );
  dirMap = packages.reduce((pre, cur) => {
    const moduleName = cur.split('/').shift();
    return Object.assign(pre, {
      [moduleName]: resolve$1(process.cwd(), moduleName)
    });
  }, {});
  return packages;
}
function getRootDir(pkg) {
  return dirMap[pkg] || dir;
}
async function setFileAuthority(path, mode = '777') {
  try {
    await fs.promises.chmod(path, mode);
  } catch (error) {
    throw new Error(`Failed to set file/folder permissions: path:${path}`);
  }
}
const getDefaultTargets = rootDir => {
  if (!rootDir) {
    rootDir = dir;
  }
  return fs.readdirSync(rootDir).filter(f => {
    const dirPath = `${rootDir}/${f}`;
    const pckPath = `${dirPath}/package.json`;
    if (!fs.existsSync(dirPath) || !fs.existsSync(pckPath)) return false;
    if (!fs.statSync(dirPath).isDirectory()) return false;
    const source = commonjsRequire(pckPath);
    return !source.private && source.buildOptions;
  });
};
function effectivePackage(name = '', path) {
  if (!name) return false;
  return getDefaultTargets(path).indexOf(name) > -1;
}
function formatTarget(targets, path) {
  if (!targets.length) return getDefaultTargets(path);
  const map = {};
  for (let index = 0; index < targets.length; index++) {
    const target = targets[index];
    map[target] = true;
  }
  const list = getDefaultTargets(path).filter(target => map[target]);
  if (list.length) {
    return list;
  }
  return targets.filter(target => {
    const targetPath = resolve$1(path, target, 'package.json');
    return fs.existsSync(targetPath);
  });
}
function existPath(filePath) {
  return fs.existsSync(filePath);
}
async function cleanResource(filePath, recursive = true) {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(filePath)) return resolve();
    const stat = fs.statSync(filePath);
    if (stat.isFile()) {
      fs.unlinkSync(filePath);
      return resolve();
    } else if (stat.isDirectory()) {
      fs.rm(filePath, { recursive }, err => {
        if (err) {
          return reject(err);
        }
        return resolve();
      });
    } else {
      return resolve();
    }
  });
}
async function readFile$1(inputFilePath, encode = 'utf-8') {
  return new Promise((resolve, reject) => {
    if (!existPath(inputFilePath)) {
      return resolve(undefined);
    }
    fs.readFile(inputFilePath, encode, function (err, data) {
      if (err) {
        reject(err);
      }
      resolve(data);
    });
  });
}
async function readJsonFile(inputFilePath, encode = 'utf-8') {
  try {
    if (!inputFilePath) return undefined;
    const file = await readFile$1(inputFilePath, encode);
    const json = JSON.parse(file);
    return json;
  } catch (error) {
    return undefined;
  }
}
function requireFetch(path) {
  delete require.cache[require.resolve(path)];
  return commonjsRequire(path);
}
function base64ToBlob(base64, contentType = '') {
  const byteChar = atob(base64.splt(';base64,')[1]);
  const byteArrays = new Uint8Array(byteChar.length);
  for (let index = 0; index < byteChar.length; index++) {
    byteArrays[index] = byteChar.charCodeAt(index);
  }
  return new Blob([byteArrays], { type: contentType });
}
async function codeIndent(filePath = '') {
  if (!filePath) return false;
  if (!fs.existsSync(filePath)) return false;
  try {
    let code = await readFile$1(filePath);
    code = code.replace(/\r|\n/g, '').replace(/\s+/g, ' ');
    await write(filePath, code);
  } catch (error) {
    throw new Error('Failed to compile worker file. Procedure!');
  }
}
async function write(path, code) {
  return new Promise(resolve => {
    fs.writeFile(path, code, 'utf-8', (err, data) => {
      if (err) {
        throw new Error('compiler confiig file fail from write', err);
      }
      resolve(data);
    });
  });
}
async function cleanDirs(dir, directoryName) {
  const pkgNameList = fs.readdirSync(dir);
  for (let index = 0; index < pkgNameList.length; index++) {
    const f = pkgNameList[index];
    let distPath = `${dir}/${f}`;
    if (directoryName) {
      distPath += `/${directoryName}`;
    }
    await cleanResource(distPath);
  }
}
async function generateTemplateFile(filePath = '', options = {}, outPath = '') {
  return new Promise((resolve, reject) => {
    if (!filePath || !outPath) return reject(new Error('The params invalid'));
    ejs.renderFile(filePath, options, function (err, code) {
      if (err) {
        return reject(
          new Error(
            `generator template file fail,filePath:${filePath},outPath:${outPath},error:${err}`
          )
        );
      }
      fs.writeFileSync(outPath, code);
      resolve(outPath);
    });
  });
}
async function copyFile(inputFile, outputFile) {
  try {
    await fs.promises.copyFile(inputFile, outputFile);
    console.log('copy file success!!');
  } catch (error) {
    throw new Error(`Copy file failed,err:${error}`);
  }
}
async function loadModuleConfig(moduleName) {
  if (!moduleName) return {};
  const filePath = resolve$1(
    process.cwd(),
    moduleName,
    BUILD_SOURCE,
    SOURCE_CONFIG_NAME
  );
  if (!existPath(filePath)) return {};
  const json = readJsonFile(filePath);
  return json;
}
async function changeDirectory(path) {
  await process.chdir(path);
}
function loadYamlFile(filePath) {
  try {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const data = yaml.load(fileContents);
    return data;
  } catch (err) {
    console.error('reading yaml file fail:', err);
  }
}
function hasOwn(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}
function findModuleSource(moduleName) {
  const modulePath = resolve$1(__dirname, `../${moduleName}`);
  if (!existPath(modulePath)) return false;
  const moduleSource = getDefaultTargets(modulePath);
  if (!Array.isArray(moduleSource)) return false;
  return { source: moduleSource, path: modulePath };
}
var utils$1 = {
  findModuleSource,
  hasOwn,
  loadYamlFile,
  initModuleConfig,
  changeDirectory,
  log,
  setFileAuthority,
  copyFile,
  resolve: resolve$1,
  loadModuleConfig,
  generateTemplateFile,
  readJsonFile,
  cleanDirs,
  dir,
  middlesDir,
  write,
  codeIndent,
  base64ToBlob,
  requireFetch,
  readFile: readFile$1,
  getDefaultTargets,
  formatTarget,
  cleanResource,
  effectivePackage,
  getRootDir,
  existPath
};

var workerReg = /\s*new\s+Worker\(\)\s*/g;
var importReg$1 = /import\s+(\w+)\s+from\s+['"]webworker::(@dswda\/\w+)['"];/g;
var commonReg$1 =
  /(var|let|const)\s+(\w+)\s+from\s+['"]webworker::(@dswda\/\w+)['"];?/g;
var placeholderWorker$1 = '__dswda_webworker_placeholder_worker_function_url__';
var regExpCharactersRegExp = /[\\^$.*+?()[\]{}|]/g;
var escapeRegExpCharacters$1 = function escapeRegExpCharacters(str) {
  return str.replace(regExpCharactersRegExp, '\\$&');
};
var DEFAULT_SUFFIX$2 = ['.js', '.jsx', '.ts', '.mjs'];
var prefix$2 = 'webworker::';
var placeholderCompilerCodeBackquoteRepalce = '__BACKTICK__';
var regWorkerUrl$2 = new RegExp(
  '(?:[\'"])' + placeholderWorker$1 + '\\d+(?:[\'"])'
);
var constants$1 = {
  placeholderCompilerCodeBackquoteRepalce:
    placeholderCompilerCodeBackquoteRepalce,
  commonReg: commonReg$1,
  workerReg: workerReg,
  importReg: importReg$1,
  placeholderWorker: placeholderWorker$1,
  regExpCharactersRegExp: regExpCharactersRegExp,
  escapeRegExpCharacters: escapeRegExpCharacters$1,
  DEFAULT_SUFFIX: DEFAULT_SUFFIX$2,
  prefix: prefix$2,
  regWorkerUrl: regWorkerUrl$2
};

function _arrayWithHoles(r) {
  if (Array.isArray(r)) return r;
}

function _iterableToArrayLimit(r, l) {
  var t =
    null == r
      ? null
      : ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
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
        if (!f && null != t['return'] && ((u = t['return']()), Object(u) !== u))
          return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}

function _arrayLikeToArray$1(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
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

function _nonIterableRest() {
  throw new TypeError(
    'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
  );
}

function _slicedToArray(r, e) {
  return (
    _arrayWithHoles(r) ||
    _iterableToArrayLimit(r, e) ||
    _unsupportedIterableToArray$1(r, e) ||
    _nonIterableRest()
  );
}

function _classCallCheck(a, n) {
  if (!(a instanceof n))
    throw new TypeError('Cannot call a class as a function');
}

function _typeof(o) {
  '@babel/helpers - typeof';
  return (
    (_typeof =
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
    _typeof(o)
  );
}

function toPrimitive(t, r) {
  if ('object' != _typeof(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || 'default');
    if ('object' != _typeof(i)) return i;
    throw new TypeError('@@toPrimitive must return a primitive value.');
  }
  return ('string' === r ? String : Number)(t);
}

function toPropertyKey(t) {
  var i = toPrimitive(t, 'string');
  return 'symbol' == _typeof(i) ? i : i + '';
}

function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    (o.enumerable = o.enumerable || !1),
      (o.configurable = !0),
      'value' in o && (o.writable = !0),
      Object.defineProperty(e, toPropertyKey(o.key), o);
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

function _defineProperty(e, r, t) {
  return (
    (r = toPropertyKey(r)) in e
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
var DEFAULT_SUFFIX$1 = constants$1.DEFAULT_SUFFIX,
  escapeRegExpCharacters = constants$1.escapeRegExpCharacters,
  importReg = constants$1.importReg,
  commonReg = constants$1.commonReg,
  prefix$1 = constants$1.prefix,
  regWorkerUrl$1 = constants$1.regWorkerUrl;
var _get = require$$1__default$2['default'].get,
  isFunction$1 = require$$1__default$2['default'].isFunction,
  isString$1 = require$$1__default$2['default'].isString;
var importRegFactofy = function importRegFactofy(prefix) {
  var model =
    arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var reg = null;
  return function () {
    if (reg) return reg;
    return (reg = new RegExp(
      importReg.toString().slice(1, -2).replace('webworker::', prefix),
      model
    ));
  };
};
var creaetImportReg;
var commonRegFactofy = function commonRegFactofy(prefix) {
  var model =
    arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var reg = null;
  return function () {
    if (reg) return reg;
    return (reg = new RegExp(
      commonReg.toString().slice(1, -2).replace('webworker::', prefix),
      model
    ));
  };
};
var creaetCommonReg;
var URLSchemeFactory = function URLSchemeFactory(prefix) {
  return function () {
    return new RegExp(prefix);
  };
};
var createScheme;
var extensionsRegFactory = function extensionsRegFactory(extensions) {
  return new RegExp(
    '('.concat(extensions.map(escapeRegExpCharacters).join('|'), ')$')
  );
};
var createExtensionsReg;
var Dependence$2 = (function () {
  function Dependence(pluginOption) {
    _classCallCheck(this, Dependence);
    _defineProperty(this, 'dep', new Map());
    _defineProperty(this, 'config', {
      canTransform: true,
      pluginOption: null,
      compilerConfig: null
    });
    this.config.pluginOption = pluginOption;
    createScheme = URLSchemeFactory(
      _get(this.config, 'pluginOption.prefix', prefix$1)
    );
    creaetImportReg = importRegFactofy(
      _get(this.config, 'pluginOption.prefix', prefix$1),
      'g'
    );
    creaetCommonReg = commonRegFactofy(
      _get(this.config, 'pluginOption.prefix', prefix$1),
      'g'
    );
    createExtensionsReg = extensionsRegFactory(
      _get(this.config, 'pluginOption.extensions', DEFAULT_SUFFIX$1)
    );
  }
  return _createClass(Dependence, [
    {
      key: 'parseFn',
      get: function get() {
        return _get(this.config, 'pluginOption.parser', null);
      }
    },
    {
      key: 'resolve',
      get: function get() {
        return _get(this.config, 'pluginOption.resolve', '');
      }
    },
    {
      key: 'alias',
      get: function get() {
        return _get(this.config, 'pluginOption.alias', []);
      }
    },
    {
      key: 'hasParseFn',
      get: function get() {
        return !!this.parseFn;
      }
    },
    {
      key: 'canTransform',
      get: function get() {
        return this.config.canTransform;
      }
    },
    {
      key: 'importReg',
      get: function get() {
        return creaetImportReg();
      }
    },
    {
      key: 'commonReg',
      get: function get() {
        return creaetCommonReg();
      }
    },
    {
      key: 'urlScheme',
      get: function get() {
        return createScheme();
      }
    },
    {
      key: 'pluginOption',
      get: function get() {
        return _get(this.config, 'pluginOption', {});
      }
    },
    {
      key: 'extensions',
      get: function get() {
        return _get(this.config, 'pluginOption.extensions', DEFAULT_SUFFIX$1);
      }
    },
    {
      key: 'prefix',
      get: function get() {
        return _get(this.config, 'pluginOption.prefix', prefix$1);
      }
    },
    {
      key: 'include',
      get: function get() {
        return _get(this.config, 'pluginOption.include', []);
      }
    },
    {
      key: 'exclude',
      get: function get() {
        return _get(this.config, 'pluginOption.exclude', []);
      }
    },
    {
      key: 'workerPath',
      get: function get() {
        return _get(this.config, 'pluginOption.workerPath', []);
      }
    },
    {
      key: 'findAlia',
      value: function findAlia(alia) {
        if (!alia || !isString$1(alia)) return false;
        for (var scope in this.alias) {
          if (scope === alia) return this.alias[scope];
        }
        return undefined;
      }
    },
    {
      key: 'checkWorker',
      value: function checkWorker(code) {
        var status =
          arguments.length > 1 && arguments[1] !== undefined
            ? arguments[1]
            : 'start';
        if (status === 'start') {
          var targetImport = this.importReg.test(code);
          this.importReg.lastIndex = 0;
          return targetImport;
        }
        if (status === 'end') {
          return regWorkerUrl$1.test(code);
        }
        return false;
      }
    },
    {
      key: 'filter',
      value: function filter(filePath) {
        var filter = _get(this.config, 'pluginOption.filter', null);
        if (!isFunction$1(filter))
          return function () {
            return true;
          };
        return filter(filePath);
      }
    },
    {
      key: 'checkExtensions',
      value: function checkExtensions(filePath) {
        return createExtensionsReg.test(filePath);
      }
    },
    {
      key: 'setConfig',
      value: function setConfig(config) {
        this.config.compilerConfig = config;
        return this;
      }
    },
    {
      key: 'inputPath',
      value: function inputPath() {
        return _get(this.config, 'compilerConfig.input', '');
      }
    },
    {
      key: 'outputPath',
      value: function outputPath() {
        return _get(this.config, 'compilerConfig.output', '');
      }
    },
    {
      key: 'setTransform',
      value: function setTransform(canTransform) {
        this.config.canTransform = canTransform;
      }
    },
    {
      key: 'hasDepConfigId',
      value: function hasDepConfigId(id) {
        var has = false;
        if (!this.dep.size) return false;
        var _iterator = _createForOfIteratorHelper(this.dep),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done; ) {
            var _step$value = _slicedToArray(_step.value, 2),
              workerUrl = _step$value[0],
              config = _step$value[1];
            if (!config || !config.id) continue;
            if (config.id === id) return true;
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        return has;
      }
    },
    {
      key: 'hasDepId',
      value: function hasDepId(id) {
        if (!this.dep.size) return false;
        return this.hasDepConfigId(id);
      }
    },
    {
      key: 'getWorkerUrlById',
      value: function getWorkerUrlById(id) {
        if (!id || !this.dep.size) return undefined;
        return this.depWorkerUrlById(id);
      }
    },
    {
      key: 'addDep',
      value: function addDep(workerUrl, options) {
        this.dep.set(workerUrl, options);
      }
    },
    {
      key: 'depHas',
      value: function depHas(workerUrl) {
        if (!this.dep.size) return false;
        return this.dep.has(workerUrl);
      }
    },
    {
      key: 'depConfig',
      value: function depConfig(workerUrl) {
        if (!this.dep.size || !this.dep.has(workerUrl)) return false;
        return this.dep.get(workerUrl);
      }
    },
    {
      key: 'depConfigById',
      value: function depConfigById(id) {
        if (!this.dep.size) return null;
        var config = null;
        var _iterator2 = _createForOfIteratorHelper(this.dep),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
            var _step2$value = _slicedToArray(_step2.value, 2),
              workerUrl = _step2$value[0],
              _config = _step2$value[1];
            if (!_config || !_config.id) continue;
            if (_config.id === id) return _config;
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
        return config;
      }
    },
    {
      key: 'depWorkerUrlById',
      value: function depWorkerUrlById(id) {
        if (!this.dep.size) return undefined;
        var url = undefined;
        var _iterator3 = _createForOfIteratorHelper(this.dep),
          _step3;
        try {
          for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
            var _step3$value = _slicedToArray(_step3.value, 2),
              workerUrl = _step3$value[0],
              config = _step3$value[1];
            if (!config || !config.id) continue;
            if (config.id === id) return workerUrl;
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
        return url;
      }
    },
    {
      key: 'find',
      value: function find(workerUrl) {
        if (!this.dep.size) return false;
        return this.dep.get(workerUrl);
      }
    },
    {
      key: 'del',
      value: function del(workerUrl) {
        this.dep.remove(workerUrl);
      }
    },
    {
      key: 'clean',
      value: function clean() {
        this.dep = new Map();
      }
    }
  ]);
})();
var Dependence_1 = Dependence$2;

var normalizePath = require$$0__default$2['default'].normalizePath;
var get = require$$1__default$2['default'].get;
var resolve = utils$1.resolve;
var Dependence$1 = Dependence_1;
var matchAll = String.prototype.matchAll;
var workerRegFactory$1 = function workerRegFactory(name) {
  return RegExp('\\s*new\\s+'.concat(name, '\\(\\)\\s*'), 'g');
};
function serializeBuffer(buffer) {
  if (!(buffer instanceof Buffer)) return false;
  if (buffer instanceof Uint8Array) return buffer.join(',');
  if (buffer instanceof ArrayBuffer) {
    var _uint = new Uint8Array(buffer);
    return _uint.join(',');
  }
  var uint8 = new Uint8Array(buffer.buffer);
  if (!uint8) return false;
  return uint8.join(',');
}
function resolveAbsolutePath(path) {
  var dep =
    arguments.length > 1 && arguments[1] !== undefined
      ? arguments[1]
      : new Dependence$1();
  if (path.startsWith('./')) {
    return resolve(path, dep.resolve || '');
  }
  if (path.startsWith('/')) {
    return path;
  }
  if (path.startsWith('@')) {
    var scopePath = dep.findAlia(path.split('/').shift());
    if (!scopePath) return resolve(path.slice(1), dep.resolve || '');
    return resolve(path.slice(1), scopePath);
  }
  return path;
}
function createParsingRules$1(dep) {
  var rule = null;
  function normalizeOption(match) {
    if (!match) return null;
    var param = {
      handler: match[1],
      from: match[2],
      input: match.slice(-1)[0],
      workerPath: ''
    };
    if (dep.hasParseFn) {
      var option = dep.parseFn(param);
      return Object.assign(match, {
        handler: get(option, 'handler', ''),
        from: get(option, 'from', ''),
        input: get(option, 'input', ''),
        workerPath: get(option, 'workerPath', '')
      });
    }
    param.from = resolveAbsolutePath(normalizePath(param.from), dep);
    return Object.assign(match, param);
  }
  function parser(code) {
    if (rule) return normalizeOption(rule.exec(code));
    rule = AnalyzeTheIntroductionRules(code, dep);
    return normalizeOption(rule.exec(code));
  }
  return parser;
}
function AnalyzeTheIntroductionRules(code, dep) {
  if (!code) return null;
  if (code.match(dep.importReg)) {
    return dep.importReg;
  }
  if (code.match(dep.commonReg)) {
    return dep.commonReg;
  }
  return null;
}
var utils = {
  createParsingRules: createParsingRules$1,
  AnalyzeTheIntroductionRules: AnalyzeTheIntroductionRules,
  matchAll: matchAll,
  workerRegFactory: workerRegFactory$1,
  serializeBuffer: serializeBuffer
};

var STATUS = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning'
};
var workerCodeName$1 = '__worker_code_storage__';
var workerCodeClosingNote$1 = '// '.concat(workerCodeName$1, ' note!!!');
var workerDefaultUrlName = '__worker_default_url__';
var workerCreateFunctionParam$1 = '__worker_create_function_param_url';
var constants = {
  STATUS: STATUS,
  workerCodeName: workerCodeName$1,
  workerCodeClosingNote: workerCodeClosingNote$1,
  workerDefaultUrlName: workerDefaultUrlName,
  workerCreateFunctionParam: workerCreateFunctionParam$1
};

var isArray = require$$1__default$2['default'].isArray,
  isFunction = require$$1__default$2['default'].isFunction,
  isObject = require$$1__default$2['default'].isObject,
  isString = require$$1__default$2['default'].isString;
var MagicString = magicString_cjs;
var path = require$$1__default['default'];
var readFile = utils$1.readFile;
var createFilter = require$$0__default$2['default'].createFilter;
var placeholderWorker = constants$1.placeholderWorker,
  DEFAULT_SUFFIX = constants$1.DEFAULT_SUFFIX,
  prefix = constants$1.prefix,
  regWorkerUrl = constants$1.regWorkerUrl;
var Dependence = Dependence_1;
var workerRegFactory = utils.workerRegFactory,
  createParsingRules = utils.createParsingRules;
var workerCodeName = constants.workerCodeName,
  workerCodeClosingNote = constants.workerCodeClosingNote,
  workerCreateFunctionParam = constants.workerCreateFunctionParam;
var workerFunction = new Function(
  workerCreateFunctionParam,
  'return `(('
    .concat(workerCreateFunctionParam, ')=>{\n    let ')
    .concat(workerCodeName, " = '${")
    .concat(workerCreateFunctionParam, " || placeholderWorker}';\n    ")
    .concat(workerCodeClosingNote, '\n    return new Worker(')
    .concat(workerCodeName, ');\n  })()`')
);
function filter(code, id, dep) {
  var status =
    arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'start';
  if (!dep.checkWorker(code, status)) return false;
  if (!dep.checkExtensions(id)) return false;
  if (!dep.filter(id)) return false;
  return true;
}
function normalizeInclude(include) {
  if (!include) return [];
  if (!isArray(include)) return [include];
  return include;
}
function normalizeExclude(exclude) {
  if (!exclude) return [];
  if (!isArray(exclude)) return [exclude];
  return exclude;
}
function normalizeExtensions(extensions) {
  if (!extensions || !isArray(extensions)) return DEFAULT_SUFFIX;
  return extensions;
}
function normalizeParser(parser) {
  if (!parser || !isFunction(parser)) return null;
  return parser;
}
function normalizeAlias(alias) {
  if (!alias) return [];
  if (!isArray(alias)) return [];
  return alias.filter(function (alia) {
    return isObject(alia);
  });
}
function normalizeResolve(resolve) {
  if (!resolve || !isString(resolve)) return '';
  return resolve;
}
function normalizeFilter(filter, options) {
  if (isFunction(filter)) {
    delete options.include;
    delete options.exclude;
    return options;
  }
  var include = options.include,
    exclude = options.exclude;
  var filterOptions = {};
  if (options.resolve) {
    filterOptions.resolve = options.resolve;
  }
  options.filter = createFilter(include, exclude, filterOptions);
  return options;
}
function getOptions(options) {
  if (!options || !isObject(options)) {
    options = {};
  }
  var _options = options,
    include = _options.include,
    exclude = _options.exclude,
    filter = _options.filter,
    workerPath = _options.workerPath,
    extensions = _options.extensions,
    parser = _options.parser,
    alias = _options.alias,
    resolve = _options.resolve;
  var pluginOptions = {
    include: normalizeInclude(include),
    exclude: normalizeExclude(exclude),
    prefix: options.prefix || prefix,
    extensions: normalizeExtensions(extensions),
    parser: normalizeParser(parser),
    workerPath: workerPath || '',
    resolve: normalizeResolve(resolve),
    alias: normalizeAlias(alias)
  };
  normalizeFilter(filter, pluginOptions);
  return pluginOptions;
}
function createWorkerPluginFactory(enterOption) {
  var options = getOptions(enterOption);
  var dep = new Dependence(options);
  return {
    name: '@dswda/rollup-plugin-worker',
    options: function options(config) {
      dep.setConfig(config);
    },
    resolveId: function resolveId(importee, importer) {
      var _this = this;
      return _asyncToGenerator(
        regenerator.mark(function _callee() {
          var path, resolveId, newId;
          return regenerator.wrap(function (_context) {
            while (1)
              switch ((_context.prev = _context.next)) {
                case 0:
                  if (dep.urlScheme.test(importee)) {
                    _context.next = 1;
                    break;
                  }
                  return _context.abrupt('return', null);
                case 1:
                  path = importee.slice(prefix.length);
                  _context.next = 2;
                  return _this.resolve(path, importer);
                case 2:
                  resolveId = _context.sent;
                  if (resolveId) {
                    _context.next = 3;
                    break;
                  }
                  throw Error(
                    "Cannot find module '"
                      .concat(path, "' from '")
                      .concat(importer, "'")
                  );
                case 3:
                  newId = resolveId.newId;
                  return _context.abrupt('return', prefix + newId);
                case 4:
                case 'end':
                  return _context.stop();
              }
          }, _callee);
        })
      )();
    },
    transform: function transform(code, id) {
      return _asyncToGenerator(
        regenerator.mark(function _callee2() {
          var sm,
            importMatch,
            importName,
            fromPath,
            workerPath,
            pckName,
            parser,
            match,
            codeReg,
            matchStart,
            matchEnd,
            workerCode,
            workerUrl;
          return regenerator.wrap(function (_context2) {
            while (1)
              switch ((_context2.prev = _context2.next)) {
                case 0:
                  if (filter(code, id, dep)) {
                    _context2.next = 1;
                    break;
                  }
                  return _context2.abrupt('return', null);
                case 1:
                  sm = new MagicString(code);
                  importMatch = null;
                  importName = '';
                  fromPath = '';
                  workerPath = '';
                  pckName = '';
                  parser = createParsingRules(dep);
                  while ((importMatch = parser(code)) !== null) {
                    importName = importMatch.handler;
                    fromPath = importMatch.from;
                    workerPath = importMatch.workerPath || '';
                    sm.remove(
                      importMatch.index,
                      importMatch.index + importMatch[0].length
                    );
                  }
                  codeReg = workerRegFactory(importName);
                case 2:
                  if (!((match = codeReg.exec(code)) !== null)) {
                    _context2.next = 4;
                    break;
                  }
                  matchStart = match.index;
                  matchEnd = match.index + match[0].length;
                  _context2.next = 3;
                  return transCode(fromPath);
                case 3:
                  workerCode = _context2.sent;
                  workerUrl = placeholderWorker + Date.now();
                  if (!workerCode) {
                    if (dep.hasDepId(id)) {
                      workerUrl = dep.getWorkerUrlById(id);
                    } else {
                      workerUrl = placeholderWorker + Date.now();
                    }
                    dep.setTransform(false);
                  }
                  workerUrl &&
                    dep.addDep(workerUrl, {
                      pckName: pckName,
                      id: id,
                      target: fromPath,
                      worker: workerPath || dep.workerPath
                    });
                  sm.overwrite(matchStart, matchEnd, workerFunction(workerUrl));
                  _context2.next = 2;
                  break;
                case 4:
                  return _context2.abrupt('return', {
                    code: sm.toString(),
                    map: sm.generateMap()
                  });
                case 5:
                case 'end':
                  return _context2.stop();
              }
          }, _callee2);
        })
      )();
    },
    renderChunk: function renderChunk(code, chunk) {
      return _asyncToGenerator(
        regenerator.mark(function _callee3() {
          var match,
            flag,
            config,
            currentPackageName,
            targetPackageName,
            inlineSource,
            materialCode,
            _ref,
            equipment,
            materials,
            sm;
          return regenerator.wrap(function (_context3) {
            while (1)
              switch ((_context3.prev = _context3.next)) {
                case 0:
                  if (filter(code, chunk.facadeModuleId, dep, 'end')) {
                    _context3.next = 1;
                    break;
                  }
                  return _context3.abrupt('return', null);
                case 1:
                  if ((match = code.match(regWorkerUrl))) {
                    _context3.next = 2;
                    break;
                  }
                  return _context3.abrupt('return', null);
                case 2:
                  flag = match[0];
                  if (flag) {
                    _context3.next = 3;
                    break;
                  }
                  return _context3.abrupt('return', null);
                case 3:
                  config = dep.depConfig(flag.slice(1, -1));
                  currentPackageName = getGlobalBundlePackageName(
                    chunk.fileName || ''
                  );
                  targetPackageName = getGlobalBundlePackageName(
                    config.target || ''
                  );
                  inlineSource =
                    currentPackageName &&
                    targetPackageName &&
                    currentPackageName === targetPackageName
                      ? code
                      : undefined;
                  _context3.next = 4;
                  return transCode(config.target, config.worker, inlineSource);
                case 4:
                  materialCode = _context3.sent;
                  if (materialCode) {
                    _context3.next = 5;
                    break;
                  }
                  return _context3.abrupt('return', null);
                case 5:
                  (_ref = materialCode || {}),
                    (equipment = _ref.equipment),
                    (materials = _ref.materials);
                  sm = new MagicString(
                    updateCode(code, regWorkerUrl, materials, equipment)
                  );
                  return _context3.abrupt('return', {
                    code: sm.toString(),
                    map: sm.generateMap()
                  });
                case 6:
                case 'end':
                  return _context3.stop();
              }
          }, _callee3);
        })
      )();
    }
  };
}
function renderUrl(bufferStr) {
  var blob = new Blob([bufferStr]);
  return URL.createObjectURL(blob);
}
function getGlobalBundlePackageName() {
  var filePath =
    arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  var baseName = path.basename(filePath);
  var match = baseName.match(/^(.*)\.global(?:-prod)?\.js$/);
  return match ? match[1] : '';
}
function transCode(_x, _x2, _x3) {
  return _transCode.apply(this, arguments);
}
function _transCode() {
  _transCode = _asyncToGenerator(
    regenerator.mark(function _callee4(filePath, workerPath, inlineSource) {
      var source, workerSource, _require, minify, minified, code, _t, _t2;
      return regenerator.wrap(
        function (_context4) {
          while (1)
            switch ((_context4.prev = _context4.next)) {
              case 0:
                if (
                  !(typeof inlineSource === 'string' && inlineSource.length)
                ) {
                  _context4.next = 1;
                  break;
                }
                _t = inlineSource;
                _context4.next = 3;
                break;
              case 1:
                _context4.next = 2;
                return readFile(filePath);
              case 2:
                _t = _context4.sent;
              case 3:
                source = _t;
                if (source) {
                  _context4.next = 4;
                  break;
                }
                return _context4.abrupt('return', false);
              case 4:
                if (!workerPath) {
                  _context4.next = 6;
                  break;
                }
                _context4.next = 5;
                return readFile(workerPath);
              case 5:
                workerSource = _context4.sent;
                if (workerSource) {
                  source = source + workerSource;
                }
              case 6:
                _context4.prev = 6;
                (_require = require('terser')), (minify = _require.minify);
                _context4.next = 7;
                return minify(source, {
                  sourceMap: false,
                  mangle: true,
                  compress: true
                });
              case 7:
                minified = _context4.sent;
                if (minified && minified.code) {
                  source = minified.code;
                }
                _context4.next = 9;
                break;
              case 8:
                _context4.prev = 8;
                _t2 = _context4['catch'](6);
                console.warn(
                  '[Rollup Worker Plugin] Terser minify failed:',
                  _t2
                );
              case 9:
                code = generatorCode(source);
                return _context4.abrupt('return', code);
              case 10:
              case 'end':
                return _context4.stop();
            }
        },
        _callee4,
        null,
        [[6, 8]]
      );
    })
  );
  return _transCode.apply(this, arguments);
}
function generatorCode(code) {
  return {
    equipment: '\n// @ts-ignore \n' + renderUrl.toString(),
    materials: ''.concat(renderUrl.name, '(').concat(JSON.stringify(code), ')')
  };
}
function updateCode(code, reg, materials, equipment) {
  code = code.replace(reg, materials);
  return (code += equipment);
}
var src = createWorkerPluginFactory;

exports['default'] = src;

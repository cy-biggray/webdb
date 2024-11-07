'use strict';
Object.defineProperty(exports, '__esModule', { value: !0 });
var e = require('lodash'),
  t = require('fs'),
  n = require('path'),
  r = require('os'),
  i = require('tty'),
  o = require('@rollup/pluginutils');
function s(e) {
  return e && 'object' == typeof e && 'default' in e ? e : { default: e };
}
var a = s(e),
  l = s(t),
  c = s(n),
  u = s(r),
  h = s(i),
  f = s(o);
function p(e, t, n, r, i, o, s) {
  try {
    var a = e[o](s),
      l = a.value;
  } catch (e) {
    return void n(e);
  }
  a.done ? t(l) : Promise.resolve(l).then(r, i);
}
function d(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var o = e.apply(t, n);
      function s(e) {
        p(o, r, i, s, a, 'next', e);
      }
      function a(e) {
        p(o, r, i, s, a, 'throw', e);
      }
      s(void 0);
    });
  };
}
'undefined' != typeof globalThis
  ? globalThis
  : 'undefined' != typeof window
  ? window
  : 'undefined' != typeof global
  ? global
  : 'undefined' != typeof self && self;
function g(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, 'default')
    ? e.default
    : e;
}
var m = { exports: {} },
  y = { exports: {} };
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
})(y),
  g(y.exports),
  (function (e) {
    var t = y.exports.default;
    function n() {
      (e.exports = n =
        function () {
          return i;
        }),
        (e.exports.__esModule = !0),
        (e.exports.default = e.exports);
      var r,
        i = {},
        o = Object.prototype,
        s = o.hasOwnProperty,
        a =
          Object.defineProperty ||
          function (e, t, n) {
            e[t] = n.value;
          },
        l = 'function' == typeof Symbol ? Symbol : {},
        c = l.iterator || '@@iterator',
        u = l.asyncIterator || '@@asyncIterator',
        h = l.toStringTag || '@@toStringTag';
      function f(e, t, n) {
        return (
          Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
          }),
          e[t]
        );
      }
      try {
        f({}, '');
      } catch (r) {
        f = function (e, t, n) {
          return (e[t] = n);
        };
      }
      function p(e, t, n, r) {
        var i = t && t.prototype instanceof w ? t : w,
          o = Object.create(i.prototype),
          s = new T(r || []);
        return a(o, '_invoke', { value: j(e, n, s) }), o;
      }
      function d(e, t, n) {
        try {
          return { type: 'normal', arg: e.call(t, n) };
        } catch (e) {
          return { type: 'throw', arg: e };
        }
      }
      i.wrap = p;
      var g = 'suspendedStart',
        m = 'suspendedYield',
        y = 'executing',
        b = 'completed',
        v = {};
      function w() {}
      function x() {}
      function k() {}
      var C = {};
      f(C, c, function () {
        return this;
      });
      var S = Object.getPrototypeOf,
        _ = S && S(S(R([])));
      _ && _ !== o && s.call(_, c) && (C = _);
      var O = (k.prototype = w.prototype = Object.create(C));
      function E(e) {
        ['next', 'throw', 'return'].forEach(function (t) {
          f(e, t, function (e) {
            return this._invoke(t, e);
          });
        });
      }
      function A(e, n) {
        function r(i, o, a, l) {
          var c = d(e[i], e, o);
          if ('throw' !== c.type) {
            var u = c.arg,
              h = u.value;
            return h && 'object' == t(h) && s.call(h, '__await')
              ? n.resolve(h.__await).then(
                  function (e) {
                    r('next', e, a, l);
                  },
                  function (e) {
                    r('throw', e, a, l);
                  }
                )
              : n.resolve(h).then(
                  function (e) {
                    (u.value = e), a(u);
                  },
                  function (e) {
                    return r('throw', e, a, l);
                  }
                );
          }
          l(c.arg);
        }
        var i;
        a(this, '_invoke', {
          value: function (e, t) {
            function o() {
              return new n(function (n, i) {
                r(e, t, n, i);
              });
            }
            return (i = i ? i.then(o, o) : o());
          }
        });
      }
      function j(e, t, n) {
        var i = g;
        return function (o, s) {
          if (i === y) throw Error('Generator is already running');
          if (i === b) {
            if ('throw' === o) throw s;
            return { value: r, done: !0 };
          }
          for (n.method = o, n.arg = s; ; ) {
            var a = n.delegate;
            if (a) {
              var l = I(a, n);
              if (l) {
                if (l === v) continue;
                return l;
              }
            }
            if ('next' === n.method) n.sent = n._sent = n.arg;
            else if ('throw' === n.method) {
              if (i === g) throw ((i = b), n.arg);
              n.dispatchException(n.arg);
            } else 'return' === n.method && n.abrupt('return', n.arg);
            i = y;
            var c = d(e, t, n);
            if ('normal' === c.type) {
              if (((i = n.done ? b : m), c.arg === v)) continue;
              return { value: c.arg, done: n.done };
            }
            'throw' === c.type &&
              ((i = b), (n.method = 'throw'), (n.arg = c.arg));
          }
        };
      }
      function I(e, t) {
        var n = t.method,
          i = e.iterator[n];
        if (i === r)
          return (
            (t.delegate = null),
            ('throw' === n &&
              e.iterator.return &&
              ((t.method = 'return'),
              (t.arg = r),
              I(e, t),
              'throw' === t.method)) ||
              ('return' !== n &&
                ((t.method = 'throw'),
                (t.arg = new TypeError(
                  "The iterator does not provide a '" + n + "' method"
                )))),
            v
          );
        var o = d(i, e.iterator, t.arg);
        if ('throw' === o.type)
          return (t.method = 'throw'), (t.arg = o.arg), (t.delegate = null), v;
        var s = o.arg;
        return s
          ? s.done
            ? ((t[e.resultName] = s.value),
              (t.next = e.nextLoc),
              'return' !== t.method && ((t.method = 'next'), (t.arg = r)),
              (t.delegate = null),
              v)
            : s
          : ((t.method = 'throw'),
            (t.arg = new TypeError('iterator result is not an object')),
            (t.delegate = null),
            v);
      }
      function L(e) {
        var t = { tryLoc: e[0] };
        1 in e && (t.catchLoc = e[1]),
          2 in e && ((t.finallyLoc = e[2]), (t.afterLoc = e[3])),
          this.tryEntries.push(t);
      }
      function M(e) {
        var t = e.completion || {};
        (t.type = 'normal'), delete t.arg, (e.completion = t);
      }
      function T(e) {
        (this.tryEntries = [{ tryLoc: 'root' }]),
          e.forEach(L, this),
          this.reset(!0);
      }
      function R(e) {
        if (e || '' === e) {
          var n = e[c];
          if (n) return n.call(e);
          if ('function' == typeof e.next) return e;
          if (!isNaN(e.length)) {
            var i = -1,
              o = function t() {
                for (; ++i < e.length; )
                  if (s.call(e, i)) return (t.value = e[i]), (t.done = !1), t;
                return (t.value = r), (t.done = !0), t;
              };
            return (o.next = o);
          }
        }
        throw new TypeError(t(e) + ' is not iterable');
      }
      return (
        (x.prototype = k),
        a(O, 'constructor', { value: k, configurable: !0 }),
        a(k, 'constructor', { value: x, configurable: !0 }),
        (x.displayName = f(k, h, 'GeneratorFunction')),
        (i.isGeneratorFunction = function (e) {
          var t = 'function' == typeof e && e.constructor;
          return (
            !!t &&
            (t === x || 'GeneratorFunction' === (t.displayName || t.name))
          );
        }),
        (i.mark = function (e) {
          return (
            Object.setPrototypeOf
              ? Object.setPrototypeOf(e, k)
              : ((e.__proto__ = k), f(e, h, 'GeneratorFunction')),
            (e.prototype = Object.create(O)),
            e
          );
        }),
        (i.awrap = function (e) {
          return { __await: e };
        }),
        E(A.prototype),
        f(A.prototype, u, function () {
          return this;
        }),
        (i.AsyncIterator = A),
        (i.async = function (e, t, n, r, o) {
          void 0 === o && (o = Promise);
          var s = new A(p(e, t, n, r), o);
          return i.isGeneratorFunction(t)
            ? s
            : s.next().then(function (e) {
                return e.done ? e.value : s.next();
              });
        }),
        E(O),
        f(O, h, 'Generator'),
        f(O, c, function () {
          return this;
        }),
        f(O, 'toString', function () {
          return '[object Generator]';
        }),
        (i.keys = function (e) {
          var t = Object(e),
            n = [];
          for (var r in t) n.push(r);
          return (
            n.reverse(),
            function e() {
              for (; n.length; ) {
                var r = n.pop();
                if (r in t) return (e.value = r), (e.done = !1), e;
              }
              return (e.done = !0), e;
            }
          );
        }),
        (i.values = R),
        (T.prototype = {
          constructor: T,
          reset: function (e) {
            if (
              ((this.prev = 0),
              (this.next = 0),
              (this.sent = this._sent = r),
              (this.done = !1),
              (this.delegate = null),
              (this.method = 'next'),
              (this.arg = r),
              this.tryEntries.forEach(M),
              !e)
            )
              for (var t in this)
                't' === t.charAt(0) &&
                  s.call(this, t) &&
                  !isNaN(+t.slice(1)) &&
                  (this[t] = r);
          },
          stop: function () {
            this.done = !0;
            var e = this.tryEntries[0].completion;
            if ('throw' === e.type) throw e.arg;
            return this.rval;
          },
          dispatchException: function (e) {
            if (this.done) throw e;
            var t = this;
            function n(n, i) {
              return (
                (a.type = 'throw'),
                (a.arg = e),
                (t.next = n),
                i && ((t.method = 'next'), (t.arg = r)),
                !!i
              );
            }
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
              var o = this.tryEntries[i],
                a = o.completion;
              if ('root' === o.tryLoc) return n('end');
              if (o.tryLoc <= this.prev) {
                var l = s.call(o, 'catchLoc'),
                  c = s.call(o, 'finallyLoc');
                if (l && c) {
                  if (this.prev < o.catchLoc) return n(o.catchLoc, !0);
                  if (this.prev < o.finallyLoc) return n(o.finallyLoc);
                } else if (l) {
                  if (this.prev < o.catchLoc) return n(o.catchLoc, !0);
                } else {
                  if (!c) throw Error('try statement without catch or finally');
                  if (this.prev < o.finallyLoc) return n(o.finallyLoc);
                }
              }
            }
          },
          abrupt: function (e, t) {
            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
              var r = this.tryEntries[n];
              if (
                r.tryLoc <= this.prev &&
                s.call(r, 'finallyLoc') &&
                this.prev < r.finallyLoc
              ) {
                var i = r;
                break;
              }
            }
            i &&
              ('break' === e || 'continue' === e) &&
              i.tryLoc <= t &&
              t <= i.finallyLoc &&
              (i = null);
            var o = i ? i.completion : {};
            return (
              (o.type = e),
              (o.arg = t),
              i
                ? ((this.method = 'next'), (this.next = i.finallyLoc), v)
                : this.complete(o)
            );
          },
          complete: function (e, t) {
            if ('throw' === e.type) throw e.arg;
            return (
              'break' === e.type || 'continue' === e.type
                ? (this.next = e.arg)
                : 'return' === e.type
                ? ((this.rval = this.arg = e.arg),
                  (this.method = 'return'),
                  (this.next = 'end'))
                : 'normal' === e.type && t && (this.next = t),
              v
            );
          },
          finish: function (e) {
            for (var t = this.tryEntries.length - 1; t >= 0; --t) {
              var n = this.tryEntries[t];
              if (n.finallyLoc === e)
                return this.complete(n.completion, n.afterLoc), M(n), v;
            }
          },
          catch: function (e) {
            for (var t = this.tryEntries.length - 1; t >= 0; --t) {
              var n = this.tryEntries[t];
              if (n.tryLoc === e) {
                var r = n.completion;
                if ('throw' === r.type) {
                  var i = r.arg;
                  M(n);
                }
                return i;
              }
            }
            throw Error('illegal catch attempt');
          },
          delegateYield: function (e, t, n) {
            return (
              (this.delegate = { iterator: R(e), resultName: t, nextLoc: n }),
              'next' === this.method && (this.arg = r),
              v
            );
          }
        }),
        i
      );
    }
    (e.exports = n),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(m),
  g(m.exports);
var b = m.exports(),
  v = b;
try {
  regeneratorRuntime = b;
} catch (e) {
  'object' == typeof globalThis
    ? (globalThis.regeneratorRuntime = b)
    : Function('r', 'regeneratorRuntime = r')(b);
}
var w = { exports: {} };
!(function (e) {
  const t = ','.charCodeAt(0),
    n = ';'.charCodeAt(0),
    r = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',
    i = new Uint8Array(64),
    o = new Uint8Array(128);
  for (let e = 0; e < r.length; e++) {
    const t = r.charCodeAt(e);
    (i[e] = t), (o[t] = e);
  }
  function s(e, t) {
    let n = 0,
      r = 0,
      i = 0;
    do {
      const t = e.next();
      (i = o[t]), (n |= (31 & i) << r), (r += 5);
    } while (32 & i);
    const s = 1 & n;
    return (n >>>= 1), s && (n = -2147483648 | -n), t + n;
  }
  function a(e, t, n) {
    let r = t - n;
    r = r < 0 ? (-r << 1) | 1 : r << 1;
    do {
      let t = 31 & r;
      (r >>>= 5), r > 0 && (t |= 32), e.write(i[t]);
    } while (r > 0);
    return t;
  }
  function l(e, n) {
    return !(e.pos >= n) && e.peek() !== t;
  }
  const c = 16384,
    u =
      'undefined' != typeof TextDecoder
        ? new TextDecoder()
        : 'undefined' != typeof Buffer
        ? {
            decode: e =>
              Buffer.from(e.buffer, e.byteOffset, e.byteLength).toString()
          }
        : {
            decode(e) {
              let t = '';
              for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
              return t;
            }
          };
  class h {
    constructor() {
      (this.pos = 0), (this.out = ''), (this.buffer = new Uint8Array(c));
    }
    write(e) {
      const { buffer: t } = this;
      (t[this.pos++] = e),
        this.pos === c && ((this.out += u.decode(t)), (this.pos = 0));
    }
    flush() {
      const { buffer: e, out: t, pos: n } = this;
      return n > 0 ? t + u.decode(e.subarray(0, n)) : t;
    }
  }
  class f {
    constructor(e) {
      (this.pos = 0), (this.buffer = e);
    }
    next() {
      return this.buffer.charCodeAt(this.pos++);
    }
    peek() {
      return this.buffer.charCodeAt(this.pos);
    }
    indexOf(e) {
      const { buffer: t, pos: n } = this,
        r = t.indexOf(e, n);
      return -1 === r ? t.length : r;
    }
  }
  const p = [];
  function d(e) {
    const { length: t } = e,
      n = new f(e),
      r = [],
      i = [];
    let o = 0;
    for (; n.pos < t; n.pos++) {
      o = s(n, o);
      const e = s(n, 0);
      if (!l(n, t)) {
        const t = i.pop();
        (t[2] = o), (t[3] = e);
        continue;
      }
      const a = s(n, 0),
        c = 1 & s(n, 0) ? [o, e, 0, 0, a, s(n, 0)] : [o, e, 0, 0, a];
      let u = p;
      if (l(n, t)) {
        u = [];
        do {
          const e = s(n, 0);
          u.push(e);
        } while (l(n, t));
      }
      (c.vars = u), r.push(c), i.push(c);
    }
    return r;
  }
  function g(e) {
    const t = new h();
    for (let n = 0; n < e.length; ) n = m(e, n, t, [0]);
    return t.flush();
  }
  function m(e, n, r, i) {
    const o = e[n],
      { 0: s, 1: l, 2: c, 3: u, 4: h, vars: f } = o;
    n > 0 && r.write(t),
      (i[0] = a(r, s, i[0])),
      a(r, l, 0),
      a(r, h, 0),
      a(r, 6 === o.length ? 1 : 0, 0),
      6 === o.length && a(r, o[5], 0);
    for (const e of f) a(r, e, 0);
    for (n++; n < e.length; ) {
      const t = e[n],
        { 0: o, 1: s } = t;
      if (o > c || (o === c && s >= u)) break;
      n = m(e, n, r, i);
    }
    return r.write(t), (i[0] = a(r, c, i[0])), a(r, u, 0), n;
  }
  function y(e) {
    const { length: t } = e,
      n = new f(e),
      r = [],
      i = [];
    let o = 0,
      a = 0,
      c = 0,
      u = 0,
      h = 0,
      d = 0,
      g = 0,
      m = 0;
    do {
      const e = n.indexOf(';');
      let t = 0;
      for (; n.pos < e; n.pos++) {
        if (((t = s(n, t)), !l(n, e))) {
          const e = i.pop();
          (e[2] = o), (e[3] = t);
          continue;
        }
        const f = s(n, 0),
          y = 2 & f,
          b = 4 & f;
        let v,
          w = null,
          x = p;
        if (1 & f) {
          const e = s(n, a);
          (c = s(n, a === e ? c : 0)), (a = e), (v = [o, t, 0, 0, e, c]);
        } else v = [o, t, 0, 0];
        if (((v.isScope = !!b), y)) {
          const e = u,
            t = h;
          u = s(n, u);
          const r = e === u;
          (h = s(n, r ? h : 0)),
            (d = s(n, r && t === h ? d : 0)),
            (w = [u, h, d]);
        }
        if (((v.callsite = w), l(n, e))) {
          x = [];
          do {
            (g = o), (m = t);
            const e = s(n, 0);
            let r;
            if (e < -1) {
              r = [[s(n, 0)]];
              for (let t = -1; t > e; t--) {
                const e = g;
                (g = s(n, g)), (m = s(n, g === e ? m : 0));
                const t = s(n, 0);
                r.push([t, g, m]);
              }
            } else r = [[e]];
            x.push(r);
          } while (l(n, e));
        }
        (v.bindings = x), r.push(v), i.push(v);
      }
      o++, (n.pos = e + 1);
    } while (n.pos < t);
    return r;
  }
  function b(e) {
    if (0 === e.length) return '';
    const t = new h();
    for (let n = 0; n < e.length; ) n = v(e, n, t, [0, 0, 0, 0, 0, 0, 0]);
    return t.flush();
  }
  function v(e, n, r, i) {
    const o = e[n],
      { 0: s, 1: l, 2: c, 3: u, isScope: h, callsite: f, bindings: p } = o;
    if (
      (i[0] < s ? (w(r, i[0], s), (i[0] = s), (i[1] = 0)) : n > 0 && r.write(t),
      (i[1] = a(r, o[1], i[1])),
      a(r, (6 === o.length ? 1 : 0) | (f ? 2 : 0) | (h ? 4 : 0), 0),
      6 === o.length)
    ) {
      const { 4: e, 5: t } = o;
      e !== i[2] && (i[3] = 0), (i[2] = a(r, e, i[2])), (i[3] = a(r, t, i[3]));
    }
    if (f) {
      const { 0: e, 1: t, 2: n } = o.callsite;
      e !== i[4] ? ((i[5] = 0), (i[6] = 0)) : t !== i[5] && (i[6] = 0),
        (i[4] = a(r, e, i[4])),
        (i[5] = a(r, t, i[5])),
        (i[6] = a(r, n, i[6]));
    }
    if (p)
      for (const e of p) {
        e.length > 1 && a(r, -e.length, 0), a(r, e[0][0], 0);
        let t = s,
          n = l;
        for (let i = 1; i < e.length; i++) {
          const o = e[i];
          (t = a(r, o[1], t)), (n = a(r, o[2], n)), a(r, o[0], 0);
        }
      }
    for (n++; n < e.length; ) {
      const t = e[n],
        { 0: o, 1: s } = t;
      if (o > c || (o === c && s >= u)) break;
      n = v(e, n, r, i);
    }
    return (
      i[0] < c ? (w(r, i[0], c), (i[0] = c), (i[1] = 0)) : r.write(t),
      (i[1] = a(r, u, i[1])),
      n
    );
  }
  function w(e, t, r) {
    do {
      e.write(n);
    } while (++t < r);
  }
  function x(e) {
    const { length: t } = e,
      n = new f(e),
      r = [];
    let i = 0,
      o = 0,
      a = 0,
      c = 0,
      u = 0;
    do {
      const e = n.indexOf(';'),
        t = [];
      let h = !0,
        f = 0;
      for (i = 0; n.pos < e; ) {
        let r;
        (i = s(n, i)),
          i < f && (h = !1),
          (f = i),
          l(n, e)
            ? ((o = s(n, o)),
              (a = s(n, a)),
              (c = s(n, c)),
              l(n, e)
                ? ((u = s(n, u)), (r = [i, o, a, c, u]))
                : (r = [i, o, a, c]))
            : (r = [i]),
          t.push(r),
          n.pos++;
      }
      h || k(t), r.push(t), (n.pos = e + 1);
    } while (n.pos <= t);
    return r;
  }
  function k(e) {
    e.sort(C);
  }
  function C(e, t) {
    return e[0] - t[0];
  }
  function S(e) {
    const r = new h();
    let i = 0,
      o = 0,
      s = 0,
      l = 0;
    for (let c = 0; c < e.length; c++) {
      const u = e[c];
      if ((c > 0 && r.write(n), 0 === u.length)) continue;
      let h = 0;
      for (let e = 0; e < u.length; e++) {
        const n = u[e];
        e > 0 && r.write(t),
          (h = a(r, n[0], h)),
          1 !== n.length &&
            ((i = a(r, n[1], i)),
            (o = a(r, n[2], o)),
            (s = a(r, n[3], s)),
            4 !== n.length && (l = a(r, n[4], l)));
      }
    }
    return r.flush();
  }
  (e.decode = x),
    (e.decodeGeneratedRanges = y),
    (e.decodeOriginalScopes = d),
    (e.encode = S),
    (e.encodeGeneratedRanges = b),
    (e.encodeOriginalScopes = g),
    Object.defineProperty(e, '__esModule', { value: !0 });
})(w.exports),
  g(w.exports);
var x = w.exports;
class k {
  constructor(e) {
    this.bits = e instanceof k ? e.bits.slice() : [];
  }
  add(e) {
    this.bits[e >> 5] |= 1 << (31 & e);
  }
  has(e) {
    return !!(this.bits[e >> 5] & (1 << (31 & e)));
  }
}
class C {
  constructor(e, t, n) {
    (this.start = e),
      (this.end = t),
      (this.original = n),
      (this.intro = ''),
      (this.outro = ''),
      (this.content = n),
      (this.storeName = !1),
      (this.edited = !1),
      (this.previous = null),
      (this.next = null);
  }
  appendLeft(e) {
    this.outro += e;
  }
  appendRight(e) {
    this.intro = this.intro + e;
  }
  clone() {
    const e = new C(this.start, this.end, this.original);
    return (
      (e.intro = this.intro),
      (e.outro = this.outro),
      (e.content = this.content),
      (e.storeName = this.storeName),
      (e.edited = this.edited),
      e
    );
  }
  contains(e) {
    return this.start < e && e < this.end;
  }
  eachNext(e) {
    let t = this;
    for (; t; ) e(t), (t = t.next);
  }
  eachPrevious(e) {
    let t = this;
    for (; t; ) e(t), (t = t.previous);
  }
  edit(e, t, n) {
    return (
      (this.content = e),
      n || ((this.intro = ''), (this.outro = '')),
      (this.storeName = t),
      (this.edited = !0),
      this
    );
  }
  prependLeft(e) {
    this.outro = e + this.outro;
  }
  prependRight(e) {
    this.intro = e + this.intro;
  }
  reset() {
    (this.intro = ''),
      (this.outro = ''),
      this.edited &&
        ((this.content = this.original),
        (this.storeName = !1),
        (this.edited = !1));
  }
  split(e) {
    const t = e - this.start,
      n = this.original.slice(0, t),
      r = this.original.slice(t);
    this.original = n;
    const i = new C(e, this.end, r);
    return (
      (i.outro = this.outro),
      (this.outro = ''),
      (this.end = e),
      this.edited ? (i.edit('', !1), (this.content = '')) : (this.content = n),
      (i.next = this.next),
      i.next && (i.next.previous = i),
      (i.previous = this),
      (this.next = i),
      i
    );
  }
  toString() {
    return this.intro + this.content + this.outro;
  }
  trimEnd(e) {
    if (((this.outro = this.outro.replace(e, '')), this.outro.length))
      return !0;
    const t = this.content.replace(e, '');
    return t.length
      ? (t !== this.content &&
          (this.split(this.start + t.length).edit('', void 0, !0),
          this.edited && this.edit(t, this.storeName, !0)),
        !0)
      : (this.edit('', void 0, !0),
        (this.intro = this.intro.replace(e, '')),
        !!this.intro.length || void 0);
  }
  trimStart(e) {
    if (((this.intro = this.intro.replace(e, '')), this.intro.length))
      return !0;
    const t = this.content.replace(e, '');
    if (t.length) {
      if (t !== this.content) {
        const e = this.split(this.end - t.length);
        this.edited && e.edit(t, this.storeName, !0), this.edit('', void 0, !0);
      }
      return !0;
    }
    return (
      this.edit('', void 0, !0),
      (this.outro = this.outro.replace(e, '')),
      !!this.outro.length || void 0
    );
  }
}
const S =
  'undefined' != typeof globalThis && 'function' == typeof globalThis.btoa
    ? e => globalThis.btoa(unescape(encodeURIComponent(e)))
    : 'function' == typeof Buffer
    ? e => Buffer.from(e, 'utf-8').toString('base64')
    : () => {
        throw new Error(
          'Unsupported environment: `window.btoa` or `Buffer` should be supported.'
        );
      };
class _ {
  constructor(e) {
    (this.version = 3),
      (this.file = e.file),
      (this.sources = e.sources),
      (this.sourcesContent = e.sourcesContent),
      (this.names = e.names),
      (this.mappings = x.encode(e.mappings)),
      void 0 !== e.x_google_ignoreList &&
        (this.x_google_ignoreList = e.x_google_ignoreList);
  }
  toString() {
    return JSON.stringify(this);
  }
  toUrl() {
    return 'data:application/json;charset=utf-8;base64,' + S(this.toString());
  }
}
function O(e, t) {
  const n = e.split(/[/\\]/),
    r = t.split(/[/\\]/);
  for (n.pop(); n[0] === r[0]; ) n.shift(), r.shift();
  if (n.length) {
    let e = n.length;
    for (; e--; ) n[e] = '..';
  }
  return n.concat(r).join('/');
}
const E = Object.prototype.toString;
function A(e) {
  return '[object Object]' === E.call(e);
}
function j(e) {
  const t = e.split('\n'),
    n = [];
  for (let e = 0, r = 0; e < t.length; e++) n.push(r), (r += t[e].length + 1);
  return function (e) {
    let t = 0,
      r = n.length;
    for (; t < r; ) {
      const i = (t + r) >> 1;
      e < n[i] ? (r = i) : (t = i + 1);
    }
    const i = t - 1;
    return { line: i, column: e - n[i] };
  };
}
const I = /\w/;
class L {
  constructor(e) {
    (this.hires = e),
      (this.generatedCodeLine = 0),
      (this.generatedCodeColumn = 0),
      (this.raw = []),
      (this.rawSegments = this.raw[this.generatedCodeLine] = []),
      (this.pending = null);
  }
  addEdit(e, t, n, r) {
    if (t.length) {
      const i = t.length - 1;
      let o = t.indexOf('\n', 0),
        s = -1;
      for (; o >= 0 && i > o; ) {
        const i = [this.generatedCodeColumn, e, n.line, n.column];
        r >= 0 && i.push(r),
          this.rawSegments.push(i),
          (this.generatedCodeLine += 1),
          (this.raw[this.generatedCodeLine] = this.rawSegments = []),
          (this.generatedCodeColumn = 0),
          (s = o),
          (o = t.indexOf('\n', o + 1));
      }
      const a = [this.generatedCodeColumn, e, n.line, n.column];
      r >= 0 && a.push(r),
        this.rawSegments.push(a),
        this.advance(t.slice(s + 1));
    } else
      this.pending && (this.rawSegments.push(this.pending), this.advance(t));
    this.pending = null;
  }
  addUneditedChunk(e, t, n, r, i) {
    let o = t.start,
      s = !0,
      a = !1;
    for (; o < t.end; ) {
      if (this.hires || s || i.has(o)) {
        const t = [this.generatedCodeColumn, e, r.line, r.column];
        'boundary' === this.hires
          ? I.test(n[o])
            ? a || (this.rawSegments.push(t), (a = !0))
            : (this.rawSegments.push(t), (a = !1))
          : this.rawSegments.push(t);
      }
      '\n' === n[o]
        ? ((r.line += 1),
          (r.column = 0),
          (this.generatedCodeLine += 1),
          (this.raw[this.generatedCodeLine] = this.rawSegments = []),
          (this.generatedCodeColumn = 0),
          (s = !0))
        : ((r.column += 1), (this.generatedCodeColumn += 1), (s = !1)),
        (o += 1);
    }
    this.pending = null;
  }
  advance(e) {
    if (!e) return;
    const t = e.split('\n');
    if (t.length > 1) {
      for (let e = 0; e < t.length - 1; e++)
        this.generatedCodeLine++,
          (this.raw[this.generatedCodeLine] = this.rawSegments = []);
      this.generatedCodeColumn = 0;
    }
    this.generatedCodeColumn += t[t.length - 1].length;
  }
}
const M = '\n',
  T = { insertLeft: !1, insertRight: !1, storeName: !1 };
class R {
  constructor(e, t = {}) {
    const n = new C(0, e.length, e);
    Object.defineProperties(this, {
      original: { writable: !0, value: e },
      outro: { writable: !0, value: '' },
      intro: { writable: !0, value: '' },
      firstChunk: { writable: !0, value: n },
      lastChunk: { writable: !0, value: n },
      lastSearchedChunk: { writable: !0, value: n },
      byStart: { writable: !0, value: {} },
      byEnd: { writable: !0, value: {} },
      filename: { writable: !0, value: t.filename },
      indentExclusionRanges: { writable: !0, value: t.indentExclusionRanges },
      sourcemapLocations: { writable: !0, value: new k() },
      storedNames: { writable: !0, value: {} },
      indentStr: { writable: !0, value: void 0 },
      ignoreList: { writable: !0, value: t.ignoreList }
    }),
      (this.byStart[0] = n),
      (this.byEnd[e.length] = n);
  }
  addSourcemapLocation(e) {
    this.sourcemapLocations.add(e);
  }
  append(e) {
    if ('string' != typeof e)
      throw new TypeError('outro content must be a string');
    return (this.outro += e), this;
  }
  appendLeft(e, t) {
    if ('string' != typeof t)
      throw new TypeError('inserted content must be a string');
    this._split(e);
    const n = this.byEnd[e];
    return n ? n.appendLeft(t) : (this.intro += t), this;
  }
  appendRight(e, t) {
    if ('string' != typeof t)
      throw new TypeError('inserted content must be a string');
    this._split(e);
    const n = this.byStart[e];
    return n ? n.appendRight(t) : (this.outro += t), this;
  }
  clone() {
    const e = new R(this.original, { filename: this.filename });
    let t = this.firstChunk,
      n = (e.firstChunk = e.lastSearchedChunk = t.clone());
    for (; t; ) {
      (e.byStart[n.start] = n), (e.byEnd[n.end] = n);
      const r = t.next,
        i = r && r.clone();
      i && ((n.next = i), (i.previous = n), (n = i)), (t = r);
    }
    return (
      (e.lastChunk = n),
      this.indentExclusionRanges &&
        (e.indentExclusionRanges = this.indentExclusionRanges.slice()),
      (e.sourcemapLocations = new k(this.sourcemapLocations)),
      (e.intro = this.intro),
      (e.outro = this.outro),
      e
    );
  }
  generateDecodedMap(e) {
    e = e || {};
    const t = Object.keys(this.storedNames),
      n = new L(e.hires),
      r = j(this.original);
    return (
      this.intro && n.advance(this.intro),
      this.firstChunk.eachNext(e => {
        const i = r(e.start);
        e.intro.length && n.advance(e.intro),
          e.edited
            ? n.addEdit(
                0,
                e.content,
                i,
                e.storeName ? t.indexOf(e.original) : -1
              )
            : n.addUneditedChunk(
                0,
                e,
                this.original,
                i,
                this.sourcemapLocations
              ),
          e.outro.length && n.advance(e.outro);
      }),
      {
        file: e.file ? e.file.split(/[/\\]/).pop() : void 0,
        sources: [e.source ? O(e.file || '', e.source) : e.file || ''],
        sourcesContent: e.includeContent ? [this.original] : void 0,
        names: t,
        mappings: n.raw,
        x_google_ignoreList: this.ignoreList ? [0] : void 0
      }
    );
  }
  generateMap(e) {
    return new _(this.generateDecodedMap(e));
  }
  _ensureindentStr() {
    void 0 === this.indentStr &&
      (this.indentStr = (function (e) {
        const t = e.split('\n'),
          n = t.filter(e => /^\t+/.test(e)),
          r = t.filter(e => /^ {2,}/.test(e));
        if (0 === n.length && 0 === r.length) return null;
        if (n.length >= r.length) return '\t';
        const i = r.reduce((e, t) => {
          const n = /^ +/.exec(t)[0].length;
          return Math.min(n, e);
        }, 1 / 0);
        return new Array(i + 1).join(' ');
      })(this.original));
  }
  _getRawIndentString() {
    return this._ensureindentStr(), this.indentStr;
  }
  getIndentString() {
    return (
      this._ensureindentStr(), null === this.indentStr ? '\t' : this.indentStr
    );
  }
  indent(e, t) {
    const n = /^[^\r\n]/gm;
    if (
      (A(e) && ((t = e), (e = void 0)),
      void 0 === e && (this._ensureindentStr(), (e = this.indentStr || '\t')),
      '' === e)
    )
      return this;
    const r = {};
    if ((t = t || {}).exclude) {
      ('number' == typeof t.exclude[0] ? [t.exclude] : t.exclude).forEach(e => {
        for (let t = e[0]; t < e[1]; t += 1) r[t] = !0;
      });
    }
    let i = !1 !== t.indentStart;
    const o = t => (i ? `${e}${t}` : ((i = !0), t));
    this.intro = this.intro.replace(n, o);
    let s = 0,
      a = this.firstChunk;
    for (; a; ) {
      const t = a.end;
      if (a.edited)
        r[s] ||
          ((a.content = a.content.replace(n, o)),
          a.content.length && (i = '\n' === a.content[a.content.length - 1]));
      else
        for (s = a.start; s < t; ) {
          if (!r[s]) {
            const t = this.original[s];
            '\n' === t
              ? (i = !0)
              : '\r' !== t &&
                i &&
                ((i = !1),
                s === a.start || (this._splitChunk(a, s), (a = a.next)),
                a.prependRight(e));
          }
          s += 1;
        }
      (s = a.end), (a = a.next);
    }
    return (this.outro = this.outro.replace(n, o)), this;
  }
  insert() {
    throw new Error(
      'magicString.insert(...) is deprecated. Use prependRight(...) or appendLeft(...)'
    );
  }
  insertLeft(e, t) {
    return (
      T.insertLeft ||
        (console.warn(
          'magicString.insertLeft(...) is deprecated. Use magicString.appendLeft(...) instead'
        ),
        (T.insertLeft = !0)),
      this.appendLeft(e, t)
    );
  }
  insertRight(e, t) {
    return (
      T.insertRight ||
        (console.warn(
          'magicString.insertRight(...) is deprecated. Use magicString.prependRight(...) instead'
        ),
        (T.insertRight = !0)),
      this.prependRight(e, t)
    );
  }
  move(e, t, n) {
    if (n >= e && n <= t)
      throw new Error('Cannot move a selection inside itself');
    this._split(e), this._split(t), this._split(n);
    const r = this.byStart[e],
      i = this.byEnd[t],
      o = r.previous,
      s = i.next,
      a = this.byStart[n];
    if (!a && i === this.lastChunk) return this;
    const l = a ? a.previous : this.lastChunk;
    return (
      o && (o.next = s),
      s && (s.previous = o),
      l && (l.next = r),
      a && (a.previous = i),
      r.previous || (this.firstChunk = i.next),
      i.next || ((this.lastChunk = r.previous), (this.lastChunk.next = null)),
      (r.previous = l),
      (i.next = a || null),
      l || (this.firstChunk = r),
      a || (this.lastChunk = i),
      this
    );
  }
  overwrite(e, t, n, r) {
    return (
      (r = r || {}), this.update(e, t, n, { ...r, overwrite: !r.contentOnly })
    );
  }
  update(e, t, n, r) {
    if ('string' != typeof n)
      throw new TypeError('replacement content must be a string');
    if (0 !== this.original.length) {
      for (; e < 0; ) e += this.original.length;
      for (; t < 0; ) t += this.original.length;
    }
    if (t > this.original.length) throw new Error('end is out of bounds');
    if (e === t)
      throw new Error(
        'Cannot overwrite a zero-length range – use appendLeft or prependRight instead'
      );
    this._split(e),
      this._split(t),
      !0 === r &&
        (T.storeName ||
          (console.warn(
            'The final argument to magicString.overwrite(...) should be an options object. See https://github.com/rich-harris/magic-string'
          ),
          (T.storeName = !0)),
        (r = { storeName: !0 }));
    const i = void 0 !== r && r.storeName,
      o = void 0 !== r && r.overwrite;
    if (i) {
      const n = this.original.slice(e, t);
      Object.defineProperty(this.storedNames, n, {
        writable: !0,
        value: !0,
        enumerable: !0
      });
    }
    const s = this.byStart[e],
      a = this.byEnd[t];
    if (s) {
      let e = s;
      for (; e !== a; ) {
        if (e.next !== this.byStart[e.end])
          throw new Error('Cannot overwrite across a split point');
        (e = e.next), e.edit('', !1);
      }
      s.edit(n, i, !o);
    } else {
      const r = new C(e, t, '').edit(n, i);
      (a.next = r), (r.previous = a);
    }
    return this;
  }
  prepend(e) {
    if ('string' != typeof e)
      throw new TypeError('outro content must be a string');
    return (this.intro = e + this.intro), this;
  }
  prependLeft(e, t) {
    if ('string' != typeof t)
      throw new TypeError('inserted content must be a string');
    this._split(e);
    const n = this.byEnd[e];
    return n ? n.prependLeft(t) : (this.intro = t + this.intro), this;
  }
  prependRight(e, t) {
    if ('string' != typeof t)
      throw new TypeError('inserted content must be a string');
    this._split(e);
    const n = this.byStart[e];
    return n ? n.prependRight(t) : (this.outro = t + this.outro), this;
  }
  remove(e, t) {
    if (0 !== this.original.length) {
      for (; e < 0; ) e += this.original.length;
      for (; t < 0; ) t += this.original.length;
    }
    if (e === t) return this;
    if (e < 0 || t > this.original.length)
      throw new Error('Character is out of bounds');
    if (e > t) throw new Error('end must be greater than start');
    this._split(e), this._split(t);
    let n = this.byStart[e];
    for (; n; )
      (n.intro = ''),
        (n.outro = ''),
        n.edit(''),
        (n = t > n.end ? this.byStart[n.end] : null);
    return this;
  }
  reset(e, t) {
    if (0 !== this.original.length) {
      for (; e < 0; ) e += this.original.length;
      for (; t < 0; ) t += this.original.length;
    }
    if (e === t) return this;
    if (e < 0 || t > this.original.length)
      throw new Error('Character is out of bounds');
    if (e > t) throw new Error('end must be greater than start');
    this._split(e), this._split(t);
    let n = this.byStart[e];
    for (; n; ) n.reset(), (n = t > n.end ? this.byStart[n.end] : null);
    return this;
  }
  lastChar() {
    if (this.outro.length) return this.outro[this.outro.length - 1];
    let e = this.lastChunk;
    do {
      if (e.outro.length) return e.outro[e.outro.length - 1];
      if (e.content.length) return e.content[e.content.length - 1];
      if (e.intro.length) return e.intro[e.intro.length - 1];
    } while ((e = e.previous));
    return this.intro.length ? this.intro[this.intro.length - 1] : '';
  }
  lastLine() {
    let e = this.outro.lastIndexOf(M);
    if (-1 !== e) return this.outro.substr(e + 1);
    let t = this.outro,
      n = this.lastChunk;
    do {
      if (n.outro.length > 0) {
        if (((e = n.outro.lastIndexOf(M)), -1 !== e))
          return n.outro.substr(e + 1) + t;
        t = n.outro + t;
      }
      if (n.content.length > 0) {
        if (((e = n.content.lastIndexOf(M)), -1 !== e))
          return n.content.substr(e + 1) + t;
        t = n.content + t;
      }
      if (n.intro.length > 0) {
        if (((e = n.intro.lastIndexOf(M)), -1 !== e))
          return n.intro.substr(e + 1) + t;
        t = n.intro + t;
      }
    } while ((n = n.previous));
    return (
      (e = this.intro.lastIndexOf(M)),
      -1 !== e ? this.intro.substr(e + 1) + t : this.intro + t
    );
  }
  slice(e = 0, t = this.original.length) {
    if (0 !== this.original.length) {
      for (; e < 0; ) e += this.original.length;
      for (; t < 0; ) t += this.original.length;
    }
    let n = '',
      r = this.firstChunk;
    for (; r && (r.start > e || r.end <= e); ) {
      if (r.start < t && r.end >= t) return n;
      r = r.next;
    }
    if (r && r.edited && r.start !== e)
      throw new Error(
        `Cannot use replaced character ${e} as slice start anchor.`
      );
    const i = r;
    for (; r; ) {
      !r.intro || (i === r && r.start !== e) || (n += r.intro);
      const o = r.start < t && r.end >= t;
      if (o && r.edited && r.end !== t)
        throw new Error(
          `Cannot use replaced character ${t} as slice end anchor.`
        );
      const s = i === r ? e - r.start : 0,
        a = o ? r.content.length + t - r.end : r.content.length;
      if (
        ((n += r.content.slice(s, a)),
        !r.outro || (o && r.end !== t) || (n += r.outro),
        o)
      )
        break;
      r = r.next;
    }
    return n;
  }
  snip(e, t) {
    const n = this.clone();
    return n.remove(0, e), n.remove(t, n.original.length), n;
  }
  _split(e) {
    if (this.byStart[e] || this.byEnd[e]) return;
    let t = this.lastSearchedChunk;
    const n = e > t.end;
    for (; t; ) {
      if (t.contains(e)) return this._splitChunk(t, e);
      t = n ? this.byStart[t.end] : this.byEnd[t.start];
    }
  }
  _splitChunk(e, t) {
    if (e.edited && e.content.length) {
      const n = j(this.original)(t);
      throw new Error(
        `Cannot split a chunk that has already been edited (${n.line}:${n.column} – "${e.original}")`
      );
    }
    const n = e.split(t);
    return (
      (this.byEnd[t] = e),
      (this.byStart[t] = n),
      (this.byEnd[n.end] = n),
      e === this.lastChunk && (this.lastChunk = n),
      (this.lastSearchedChunk = e),
      !0
    );
  }
  toString() {
    let e = this.intro,
      t = this.firstChunk;
    for (; t; ) (e += t.toString()), (t = t.next);
    return e + this.outro;
  }
  isEmpty() {
    let e = this.firstChunk;
    do {
      if (
        (e.intro.length && e.intro.trim()) ||
        (e.content.length && e.content.trim()) ||
        (e.outro.length && e.outro.trim())
      )
        return !1;
    } while ((e = e.next));
    return !0;
  }
  length() {
    let e = this.firstChunk,
      t = 0;
    do {
      t += e.intro.length + e.content.length + e.outro.length;
    } while ((e = e.next));
    return t;
  }
  trimLines() {
    return this.trim('[\\r\\n]');
  }
  trim(e) {
    return this.trimStart(e).trimEnd(e);
  }
  trimEndAborted(e) {
    const t = new RegExp((e || '\\s') + '+$');
    if (((this.outro = this.outro.replace(t, '')), this.outro.length))
      return !0;
    let n = this.lastChunk;
    do {
      const e = n.end,
        r = n.trimEnd(t);
      if (
        (n.end !== e &&
          (this.lastChunk === n && (this.lastChunk = n.next),
          (this.byEnd[n.end] = n),
          (this.byStart[n.next.start] = n.next),
          (this.byEnd[n.next.end] = n.next)),
        r)
      )
        return !0;
      n = n.previous;
    } while (n);
    return !1;
  }
  trimEnd(e) {
    return this.trimEndAborted(e), this;
  }
  trimStartAborted(e) {
    const t = new RegExp('^' + (e || '\\s') + '+');
    if (((this.intro = this.intro.replace(t, '')), this.intro.length))
      return !0;
    let n = this.firstChunk;
    do {
      const e = n.end,
        r = n.trimStart(t);
      if (
        (n.end !== e &&
          (n === this.lastChunk && (this.lastChunk = n.next),
          (this.byEnd[n.end] = n),
          (this.byStart[n.next.start] = n.next),
          (this.byEnd[n.next.end] = n.next)),
        r)
      )
        return !0;
      n = n.next;
    } while (n);
    return !1;
  }
  trimStart(e) {
    return this.trimStartAborted(e), this;
  }
  hasChanged() {
    return this.original !== this.toString();
  }
  _replaceRegexp(e, t) {
    function n(e, n) {
      return 'string' == typeof t
        ? t.replace(/\$(\$|&|\d+)/g, (t, n) => {
            if ('$' === n) return '$';
            if ('&' === n) return e[0];
            return +n < e.length ? e[+n] : `$${n}`;
          })
        : t(...e, e.index, n, e.groups);
    }
    if (e.global) {
      const t = (function (e, t) {
        let n;
        const r = [];
        for (; (n = e.exec(t)); ) r.push(n);
        return r;
      })(e, this.original);
      t.forEach(e => {
        if (null != e.index) {
          const t = n(e, this.original);
          t !== e[0] && this.overwrite(e.index, e.index + e[0].length, t);
        }
      });
    } else {
      const t = this.original.match(e);
      if (t && null != t.index) {
        const e = n(t, this.original);
        e !== t[0] && this.overwrite(t.index, t.index + t[0].length, e);
      }
    }
    return this;
  }
  _replaceString(e, t) {
    const { original: n } = this,
      r = n.indexOf(e);
    return -1 !== r && this.overwrite(r, r + e.length, t), this;
  }
  replace(e, t) {
    return 'string' == typeof e
      ? this._replaceString(e, t)
      : this._replaceRegexp(e, t);
  }
  _replaceAllString(e, t) {
    const { original: n } = this,
      r = e.length;
    for (let i = n.indexOf(e); -1 !== i; i = n.indexOf(e, i + r)) {
      n.slice(i, i + r) !== t && this.overwrite(i, i + r, t);
    }
    return this;
  }
  replaceAll(e, t) {
    if ('string' == typeof e) return this._replaceAllString(e, t);
    if (!e.global)
      throw new TypeError(
        'MagicString.prototype.replaceAll called with a non-global RegExp argument'
      );
    return this._replaceRegexp(e, t);
  }
}
const N = Object.prototype.hasOwnProperty;
class F {
  constructor(e = {}) {
    (this.intro = e.intro || ''),
      (this.separator = void 0 !== e.separator ? e.separator : '\n'),
      (this.sources = []),
      (this.uniqueSources = []),
      (this.uniqueSourceIndexByFilename = {});
  }
  addSource(e) {
    if (e instanceof R)
      return this.addSource({
        content: e,
        filename: e.filename,
        separator: this.separator
      });
    if (!A(e) || !e.content)
      throw new Error(
        'bundle.addSource() takes an object with a `content` property, which should be an instance of MagicString, and an optional `filename`'
      );
    if (
      (['filename', 'ignoreList', 'indentExclusionRanges', 'separator'].forEach(
        t => {
          N.call(e, t) || (e[t] = e.content[t]);
        }
      ),
      void 0 === e.separator && (e.separator = this.separator),
      e.filename)
    )
      if (N.call(this.uniqueSourceIndexByFilename, e.filename)) {
        const t =
          this.uniqueSources[this.uniqueSourceIndexByFilename[e.filename]];
        if (e.content.original !== t.content)
          throw new Error(
            `Illegal source: same filename (${e.filename}), different contents`
          );
      } else
        (this.uniqueSourceIndexByFilename[e.filename] =
          this.uniqueSources.length),
          this.uniqueSources.push({
            filename: e.filename,
            content: e.content.original
          });
    return this.sources.push(e), this;
  }
  append(e, t) {
    return (
      this.addSource({
        content: new R(e),
        separator: (t && t.separator) || ''
      }),
      this
    );
  }
  clone() {
    const e = new F({ intro: this.intro, separator: this.separator });
    return (
      this.sources.forEach(t => {
        e.addSource({
          filename: t.filename,
          content: t.content.clone(),
          separator: t.separator
        });
      }),
      e
    );
  }
  generateDecodedMap(e = {}) {
    const t = [];
    let n;
    this.sources.forEach(e => {
      Object.keys(e.content.storedNames).forEach(e => {
        ~t.indexOf(e) || t.push(e);
      });
    });
    const r = new L(e.hires);
    return (
      this.intro && r.advance(this.intro),
      this.sources.forEach((e, i) => {
        i > 0 && r.advance(this.separator);
        const o = e.filename
            ? this.uniqueSourceIndexByFilename[e.filename]
            : -1,
          s = e.content,
          a = j(s.original);
        s.intro && r.advance(s.intro),
          s.firstChunk.eachNext(n => {
            const i = a(n.start);
            n.intro.length && r.advance(n.intro),
              e.filename
                ? n.edited
                  ? r.addEdit(
                      o,
                      n.content,
                      i,
                      n.storeName ? t.indexOf(n.original) : -1
                    )
                  : r.addUneditedChunk(
                      o,
                      n,
                      s.original,
                      i,
                      s.sourcemapLocations
                    )
                : r.advance(n.content),
              n.outro.length && r.advance(n.outro);
          }),
          s.outro && r.advance(s.outro),
          e.ignoreList && -1 !== o && (void 0 === n && (n = []), n.push(o));
      }),
      {
        file: e.file ? e.file.split(/[/\\]/).pop() : void 0,
        sources: this.uniqueSources.map(t =>
          e.file ? O(e.file, t.filename) : t.filename
        ),
        sourcesContent: this.uniqueSources.map(t =>
          e.includeContent ? t.content : null
        ),
        names: t,
        mappings: r.raw,
        x_google_ignoreList: n
      }
    );
  }
  generateMap(e) {
    return new _(this.generateDecodedMap(e));
  }
  getIndentString() {
    const e = {};
    return (
      this.sources.forEach(t => {
        const n = t.content._getRawIndentString();
        null !== n && (e[n] || (e[n] = 0), (e[n] += 1));
      }),
      Object.keys(e).sort((t, n) => e[t] - e[n])[0] || '\t'
    );
  }
  indent(e) {
    if ((arguments.length || (e = this.getIndentString()), '' === e))
      return this;
    let t = !this.intro || '\n' === this.intro.slice(-1);
    return (
      this.sources.forEach((n, r) => {
        const i = void 0 !== n.separator ? n.separator : this.separator,
          o = t || (r > 0 && /\r?\n$/.test(i));
        n.content.indent(e, {
          exclude: n.indentExclusionRanges,
          indentStart: o
        }),
          (t = '\n' === n.content.lastChar());
      }),
      this.intro &&
        (this.intro =
          e + this.intro.replace(/^[^\n]/gm, (t, n) => (n > 0 ? e + t : t))),
      this
    );
  }
  prepend(e) {
    return (this.intro = e + this.intro), this;
  }
  toString() {
    const e = this.sources
      .map((e, t) => {
        const n = void 0 !== e.separator ? e.separator : this.separator;
        return (t > 0 ? n : '') + e.content.toString();
      })
      .join('');
    return this.intro + e;
  }
  isEmpty() {
    return (
      (!this.intro.length || !this.intro.trim()) &&
      !this.sources.some(e => !e.content.isEmpty())
    );
  }
  length() {
    return this.sources.reduce(
      (e, t) => e + t.content.length(),
      this.intro.length
    );
  }
  trimLines() {
    return this.trim('[\\r\\n]');
  }
  trim(e) {
    return this.trimStart(e).trimEnd(e);
  }
  trimStart(e) {
    const t = new RegExp('^' + (e || '\\s') + '+');
    if (((this.intro = this.intro.replace(t, '')), !this.intro)) {
      let t,
        n = 0;
      do {
        if (((t = this.sources[n++]), !t)) break;
      } while (!t.content.trimStartAborted(e));
    }
    return this;
  }
  trimEnd(e) {
    const t = new RegExp((e || '\\s') + '+$');
    let n,
      r = this.sources.length - 1;
    do {
      if (((n = this.sources[r--]), !n)) {
        this.intro = this.intro.replace(t, '');
        break;
      }
    } while (!n.content.trimEndAborted(e));
    return this;
  }
}
(R.Bundle = F), (R.SourceMap = _), (R.default = R);
var P = R;
function D(e) {
  throw new Error(
    'Could not dynamically require "' +
      e +
      '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.'
  );
}
var U = {},
  $ = {};
!(function (e) {
  var t = /[|\\{}()[\]^$+*?.]/g,
    n = Object.prototype.hasOwnProperty,
    r = function (e, t) {
      return n.apply(e, [t]);
    };
  e.escapeRegExpChars = function (e) {
    return e ? String(e).replace(t, '\\$&') : '';
  };
  var i = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&#34;',
      "'": '&#39;'
    },
    o = /[&<>'"]/g;
  function s(e) {
    return i[e] || e;
  }
  function a() {
    return (
      Function.prototype.toString.call(this) +
      ';\nvar _ENCODE_HTML_RULES = {\n      "&": "&amp;"\n    , "<": "&lt;"\n    , ">": "&gt;"\n    , \'"\': "&#34;"\n    , "\'": "&#39;"\n    }\n  , _MATCH_HTML = /[&<>\'"]/g;\nfunction encode_char(c) {\n  return _ENCODE_HTML_RULES[c] || c;\n};\n'
    );
  }
  e.escapeXML = function (e) {
    return null == e ? '' : String(e).replace(o, s);
  };
  try {
    'function' == typeof Object.defineProperty
      ? Object.defineProperty(e.escapeXML, 'toString', { value: a })
      : (e.escapeXML.toString = a);
  } catch (e) {
    console.warn(
      'Unable to set escapeXML.toString (is the Function prototype frozen?)'
    );
  }
  (e.shallowCopy = function (e, t) {
    if (((t = t || {}), null != e))
      for (var n in t)
        r(t, n) && '__proto__' !== n && 'constructor' !== n && (e[n] = t[n]);
    return e;
  }),
    (e.shallowCopyFromList = function (e, t, n) {
      if (((n = n || []), (t = t || {}), null != e))
        for (var i = 0; i < n.length; i++) {
          var o = n[i];
          if (void 0 !== t[o]) {
            if (!r(t, o)) continue;
            if ('__proto__' === o || 'constructor' === o) continue;
            e[o] = t[o];
          }
        }
      return e;
    }),
    (e.cache = {
      _data: {},
      set: function (e, t) {
        this._data[e] = t;
      },
      get: function (e) {
        return this._data[e];
      },
      remove: function (e) {
        delete this._data[e];
      },
      reset: function () {
        this._data = {};
      }
    }),
    (e.hyphenToCamel = function (e) {
      return e.replace(/-[a-z]/g, function (e) {
        return e[1].toUpperCase();
      });
    }),
    (e.createNullProtoObjWherePossible =
      'function' == typeof Object.create
        ? function () {
            return Object.create(null);
          }
        : { __proto__: null } instanceof Object
        ? function () {
            return {};
          }
        : function () {
            return { __proto__: null };
          }),
    (e.hasOwnOnlyObject = function (t) {
      var n = e.createNullProtoObjWherePossible();
      for (var i in t) r(t, i) && (n[i] = t[i]);
      return n;
    });
})($);
var B = '3.1.10';
!(function (e) {
  /**
   * @file Embedded JavaScript templating engine. {@link http://ejs.co}
   * @author Matthew Eernisse <mde@fleegix.org>
   * @author Tiancheng "Timothy" Gu <timothygu99@gmail.com>
   * @project EJS
   * @license {@link http://www.apache.org/licenses/LICENSE-2.0 Apache License, Version 2.0}
   */
  var t = l.default,
    n = c.default,
    r = $,
    i = !1,
    o = B,
    s = 'locals',
    a = [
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
    ],
    u = a.concat('cache'),
    h = /^\uFEFF/,
    f = /^[a-zA-Z_$][0-9a-zA-Z_$]*$/;
  function p(n, r) {
    var i;
    if (
      r.some(function (r) {
        return (i = e.resolveInclude(n, r, !0)), t.existsSync(i);
      })
    )
      return i;
  }
  function d(t, n) {
    var r,
      i = t.filename,
      o = arguments.length > 1;
    if (t.cache) {
      if (!i) throw new Error('cache option requires a filename');
      if ((r = e.cache.get(i))) return r;
      o || (n = g(i).toString().replace(h, ''));
    } else if (!o) {
      if (!i)
        throw new Error(
          'Internal EJS error: no file name or template provided'
        );
      n = g(i).toString().replace(h, '');
    }
    return (r = e.compile(n, t)), t.cache && e.cache.set(i, r), r;
  }
  function g(t) {
    return e.fileLoader(t);
  }
  function m(n, i) {
    var o = r.shallowCopy(r.createNullProtoObjWherePossible(), i);
    if (
      ((o.filename = (function (n, r) {
        var i,
          o,
          s = r.views,
          a = /^[A-Za-z]+:\\|^\//.exec(n);
        if (a && a.length)
          (n = n.replace(/^\/*/, '')),
            (i = Array.isArray(r.root)
              ? p(n, r.root)
              : e.resolveInclude(n, r.root || '/', !0));
        else if (
          (r.filename &&
            ((o = e.resolveInclude(n, r.filename)), t.existsSync(o) && (i = o)),
          !i && Array.isArray(s) && (i = p(n, s)),
          !i && 'function' != typeof r.includer)
        )
          throw new Error(
            'Could not find the include file "' + r.escapeFunction(n) + '"'
          );
        return i;
      })(n, o)),
      'function' == typeof i.includer)
    ) {
      var s = i.includer(n, o.filename);
      if (s && (s.filename && (o.filename = s.filename), s.template))
        return d(o, s.template);
    }
    return d(o);
  }
  function y(e, t, n, r, i) {
    var o = t.split('\n'),
      s = Math.max(r - 3, 0),
      a = Math.min(o.length, r + 3),
      l = i(n),
      c = o
        .slice(s, a)
        .map(function (e, t) {
          var n = t + s + 1;
          return (n == r ? ' >> ' : '    ') + n + '| ' + e;
        })
        .join('\n');
    throw (
      ((e.path = l),
      (e.message = (l || 'ejs') + ':' + r + '\n' + c + '\n\n' + e.message),
      e)
    );
  }
  function b(e) {
    return e.replace(/;(\s*$)/, '$1');
  }
  function v(t, n) {
    var i = r.hasOwnOnlyObject(n),
      o = r.createNullProtoObjWherePossible();
    (this.templateText = t),
      (this.mode = null),
      (this.truncate = !1),
      (this.currentLine = 1),
      (this.source = ''),
      (o.client = i.client || !1),
      (o.escapeFunction = i.escape || i.escapeFunction || r.escapeXML),
      (o.compileDebug = !1 !== i.compileDebug),
      (o.debug = !!i.debug),
      (o.filename = i.filename),
      (o.openDelimiter = i.openDelimiter || e.openDelimiter || '<'),
      (o.closeDelimiter = i.closeDelimiter || e.closeDelimiter || '>'),
      (o.delimiter = i.delimiter || e.delimiter || '%'),
      (o.strict = i.strict || !1),
      (o.context = i.context),
      (o.cache = i.cache || !1),
      (o.rmWhitespace = i.rmWhitespace),
      (o.root = i.root),
      (o.includer = i.includer),
      (o.outputFunctionName = i.outputFunctionName),
      (o.localsName = i.localsName || e.localsName || s),
      (o.views = i.views),
      (o.async = i.async),
      (o.destructuredLocals = i.destructuredLocals),
      (o.legacyInclude = void 0 === i.legacyInclude || !!i.legacyInclude),
      o.strict ? (o._with = !1) : (o._with = void 0 === i._with || i._with),
      (this.opts = o),
      (this.regex = this.createRegex());
  }
  (e.cache = r.cache),
    (e.fileLoader = t.readFileSync),
    (e.localsName = s),
    (e.promiseImpl = new Function('return this;')().Promise),
    (e.resolveInclude = function (e, t, r) {
      var i = n.dirname,
        o = n.extname,
        s = (0, n.resolve)(r ? t : i(t), e);
      return o(e) || (s += '.ejs'), s;
    }),
    (e.compile = function (e, t) {
      return (
        t &&
          t.scope &&
          (i ||
            (console.warn(
              '`scope` option is deprecated and will be removed in EJS 3'
            ),
            (i = !0)),
          t.context || (t.context = t.scope),
          delete t.scope),
        new v(e, t).compile()
      );
    }),
    (e.render = function (e, t, n) {
      var i = t || r.createNullProtoObjWherePossible(),
        o = n || r.createNullProtoObjWherePossible();
      return (
        2 == arguments.length && r.shallowCopyFromList(o, i, a), d(o, e)(i)
      );
    }),
    (e.renderFile = function () {
      var t,
        n,
        i,
        o = Array.prototype.slice.call(arguments),
        s = o.shift(),
        a = { filename: s };
      return (
        'function' == typeof arguments[arguments.length - 1] && (t = o.pop()),
        o.length
          ? ((n = o.shift()),
            o.length
              ? r.shallowCopy(a, o.pop())
              : (n.settings &&
                  (n.settings.views && (a.views = n.settings.views),
                  n.settings['view cache'] && (a.cache = !0),
                  (i = n.settings['view options']) && r.shallowCopy(a, i)),
                r.shallowCopyFromList(a, n, u)),
            (a.filename = s))
          : (n = r.createNullProtoObjWherePossible()),
        (function (t, n, r) {
          var i;
          if (!r) {
            if ('function' == typeof e.promiseImpl)
              return new e.promiseImpl(function (e, r) {
                try {
                  e((i = d(t)(n)));
                } catch (e) {
                  r(e);
                }
              });
            throw new Error('Please provide a callback function');
          }
          try {
            i = d(t)(n);
          } catch (e) {
            return r(e);
          }
          r(null, i);
        })(a, n, t)
      );
    }),
    (e.Template = v),
    (e.clearCache = function () {
      e.cache.reset();
    }),
    (v.modes = {
      EVAL: 'eval',
      ESCAPED: 'escaped',
      RAW: 'raw',
      COMMENT: 'comment',
      LITERAL: 'literal'
    }),
    (v.prototype = {
      createRegex: function () {
        var e = '(<%%|%%>|<%=|<%-|<%_|<%#|<%|%>|-%>|_%>)',
          t = r.escapeRegExpChars(this.opts.delimiter),
          n = r.escapeRegExpChars(this.opts.openDelimiter),
          i = r.escapeRegExpChars(this.opts.closeDelimiter);
        return (
          (e = e.replace(/%/g, t).replace(/</g, n).replace(/>/g, i)),
          new RegExp(e)
        );
      },
      compile: function () {
        var e,
          t,
          i,
          o = this.opts,
          s = '',
          a = '',
          l = o.escapeFunction,
          c = o.filename ? JSON.stringify(o.filename) : 'undefined';
        if (!this.source) {
          if (
            (this.generateSource(),
            (s +=
              '  var __output = "";\n  function __append(s) { if (s !== undefined && s !== null) __output += s }\n'),
            o.outputFunctionName)
          ) {
            if (!f.test(o.outputFunctionName))
              throw new Error(
                'outputFunctionName is not a valid JS identifier.'
              );
            s += '  var ' + o.outputFunctionName + ' = __append;\n';
          }
          if (o.localsName && !f.test(o.localsName))
            throw new Error('localsName is not a valid JS identifier.');
          if (o.destructuredLocals && o.destructuredLocals.length) {
            for (
              var u = '  var __locals = (' + o.localsName + ' || {}),\n', h = 0;
              h < o.destructuredLocals.length;
              h++
            ) {
              var p = o.destructuredLocals[h];
              if (!f.test(p))
                throw new Error(
                  'destructuredLocals[' + h + '] is not a valid JS identifier.'
                );
              h > 0 && (u += ',\n  '), (u += p + ' = __locals.' + p);
            }
            s += u + ';\n';
          }
          !1 !== o._with &&
            ((s += '  with (' + o.localsName + ' || {}) {\n'), (a += '  }\n')),
            (a += '  return __output;\n'),
            (this.source = s + this.source + a);
        }
        (e = o.compileDebug
          ? 'var __line = 1\n  , __lines = ' +
            JSON.stringify(this.templateText) +
            '\n  , __filename = ' +
            c +
            ';\ntry {\n' +
            this.source +
            '} catch (e) {\n  rethrow(e, __lines, __filename, __line, escapeFn);\n}\n'
          : this.source),
          o.client &&
            ((e = 'escapeFn = escapeFn || ' + l.toString() + ';\n' + e),
            o.compileDebug &&
              (e = 'rethrow = rethrow || ' + y.toString() + ';\n' + e)),
          o.strict && (e = '"use strict";\n' + e),
          o.debug && console.log(e),
          o.compileDebug &&
            o.filename &&
            (e = e + '\n//# sourceURL=' + c + '\n');
        try {
          if (o.async)
            try {
              i = new Function('return (async function(){}).constructor;')();
            } catch (e) {
              throw e instanceof SyntaxError
                ? new Error('This environment does not support async/await')
                : e;
            }
          else i = Function;
          t = new i(o.localsName + ', escapeFn, include, rethrow', e);
        } catch (e) {
          throw (
            (e instanceof SyntaxError &&
              (o.filename && (e.message += ' in ' + o.filename),
              (e.message += ' while compiling ejs\n\n'),
              (e.message +=
                'If the above error is not helpful, you may want to try EJS-Lint:\n'),
              (e.message += 'https://github.com/RyanZim/EJS-Lint'),
              o.async ||
                ((e.message += '\n'),
                (e.message +=
                  'Or, if you meant to create an async function, pass `async: true` as an option.'))),
            e)
          );
        }
        var d = o.client
          ? t
          : function (e) {
              return t.apply(o.context, [
                e || r.createNullProtoObjWherePossible(),
                l,
                function (t, n) {
                  var i = r.shallowCopy(r.createNullProtoObjWherePossible(), e);
                  return n && (i = r.shallowCopy(i, n)), m(t, o)(i);
                },
                y
              ]);
            };
        if (o.filename && 'function' == typeof Object.defineProperty) {
          var g = o.filename,
            b = n.basename(g, n.extname(g));
          try {
            Object.defineProperty(d, 'name', {
              value: b,
              writable: !1,
              enumerable: !1,
              configurable: !0
            });
          } catch (e) {}
        }
        return d;
      },
      generateSource: function () {
        this.opts.rmWhitespace &&
          (this.templateText = this.templateText
            .replace(/[\r\n]+/g, '\n')
            .replace(/^\s+|\s+$/gm, '')),
          (this.templateText = this.templateText
            .replace(/[ \t]*<%_/gm, '<%_')
            .replace(/_%>[ \t]*/gm, '_%>'));
        var e = this,
          t = this.parseTemplateText(),
          n = this.opts.delimiter,
          r = this.opts.openDelimiter,
          i = this.opts.closeDelimiter;
        t &&
          t.length &&
          t.forEach(function (o, s) {
            var a;
            if (
              0 === o.indexOf(r + n) &&
              0 !== o.indexOf(r + n + n) &&
              (a = t[s + 2]) != n + i &&
              a != '-' + n + i &&
              a != '_' + n + i
            )
              throw new Error(
                'Could not find matching close tag for "' + o + '".'
              );
            e.scanLine(o);
          });
      },
      parseTemplateText: function () {
        for (
          var e, t = this.templateText, n = this.regex, r = n.exec(t), i = [];
          r;

        )
          0 !== (e = r.index) && (i.push(t.substring(0, e)), (t = t.slice(e))),
            i.push(r[0]),
            (t = t.slice(r[0].length)),
            (r = n.exec(t));
        return t && i.push(t), i;
      },
      _addOutput: function (e) {
        if (
          (this.truncate &&
            ((e = e.replace(/^(?:\r\n|\r|\n)/, '')), (this.truncate = !1)),
          !e)
        )
          return e;
        (e = (e = (e = (e = e.replace(/\\/g, '\\\\')).replace(
          /\n/g,
          '\\n'
        )).replace(/\r/g, '\\r')).replace(/"/g, '\\"')),
          (this.source += '    ; __append("' + e + '")\n');
      },
      scanLine: function (e) {
        var t,
          n = this.opts.delimiter,
          r = this.opts.openDelimiter,
          i = this.opts.closeDelimiter;
        switch (((t = e.split('\n').length - 1), e)) {
          case r + n:
          case r + n + '_':
            this.mode = v.modes.EVAL;
            break;
          case r + n + '=':
            this.mode = v.modes.ESCAPED;
            break;
          case r + n + '-':
            this.mode = v.modes.RAW;
            break;
          case r + n + '#':
            this.mode = v.modes.COMMENT;
            break;
          case r + n + n:
            (this.mode = v.modes.LITERAL),
              (this.source +=
                '    ; __append("' + e.replace(r + n + n, r + n) + '")\n');
            break;
          case n + n + i:
            (this.mode = v.modes.LITERAL),
              (this.source +=
                '    ; __append("' + e.replace(n + n + i, n + i) + '")\n');
            break;
          case n + i:
          case '-' + n + i:
          case '_' + n + i:
            this.mode == v.modes.LITERAL && this._addOutput(e),
              (this.mode = null),
              (this.truncate = 0 === e.indexOf('-') || 0 === e.indexOf('_'));
            break;
          default:
            if (this.mode) {
              switch (this.mode) {
                case v.modes.EVAL:
                case v.modes.ESCAPED:
                case v.modes.RAW:
                  e.lastIndexOf('//') > e.lastIndexOf('\n') && (e += '\n');
              }
              switch (this.mode) {
                case v.modes.EVAL:
                  this.source += '    ; ' + e + '\n';
                  break;
                case v.modes.ESCAPED:
                  this.source += '    ; __append(escapeFn(' + b(e) + '))\n';
                  break;
                case v.modes.RAW:
                  this.source += '    ; __append(' + b(e) + ')\n';
                  break;
                case v.modes.COMMENT:
                  break;
                case v.modes.LITERAL:
                  this._addOutput(e);
              }
            } else this._addOutput(e);
        }
        this.opts.compileDebug &&
          t &&
          ((this.currentLine += t),
          (this.source += '    ; __line = ' + this.currentLine + '\n'));
      }
    }),
    (e.escapeXML = r.escapeXML),
    (e.__express = e.renderFile),
    (e.VERSION = o),
    (e.name = 'ejs'),
    'undefined' != typeof window && (window.ejs = e);
})(U);
var q,
  W,
  G,
  Y,
  z,
  V,
  J,
  K,
  H = { exports: {} };
function X() {
  if (Y) return G;
  Y = 1;
  const e = W
      ? q
      : ((W = 1),
        (q = {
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
        })),
    t = {};
  for (const n of Object.keys(e)) t[e[n]] = n;
  const n = {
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
  G = n;
  for (const e of Object.keys(n)) {
    if (!('channels' in n[e]))
      throw new Error('missing channels property: ' + e);
    if (!('labels' in n[e]))
      throw new Error('missing channel labels property: ' + e);
    if (n[e].labels.length !== n[e].channels)
      throw new Error('channel and label counts mismatch: ' + e);
    const { channels: t, labels: r } = n[e];
    delete n[e].channels,
      delete n[e].labels,
      Object.defineProperty(n[e], 'channels', { value: t }),
      Object.defineProperty(n[e], 'labels', { value: r });
  }
  return (
    (n.rgb.hsl = function (e) {
      const t = e[0] / 255,
        n = e[1] / 255,
        r = e[2] / 255,
        i = Math.min(t, n, r),
        o = Math.max(t, n, r),
        s = o - i;
      let a, l;
      o === i
        ? (a = 0)
        : t === o
        ? (a = (n - r) / s)
        : n === o
        ? (a = 2 + (r - t) / s)
        : r === o && (a = 4 + (t - n) / s),
        (a = Math.min(60 * a, 360)),
        a < 0 && (a += 360);
      const c = (i + o) / 2;
      return (
        (l = o === i ? 0 : c <= 0.5 ? s / (o + i) : s / (2 - o - i)),
        [a, 100 * l, 100 * c]
      );
    }),
    (n.rgb.hsv = function (e) {
      let t, n, r, i, o;
      const s = e[0] / 255,
        a = e[1] / 255,
        l = e[2] / 255,
        c = Math.max(s, a, l),
        u = c - Math.min(s, a, l),
        h = function (e) {
          return (c - e) / 6 / u + 0.5;
        };
      return (
        0 === u
          ? ((i = 0), (o = 0))
          : ((o = u / c),
            (t = h(s)),
            (n = h(a)),
            (r = h(l)),
            s === c
              ? (i = r - n)
              : a === c
              ? (i = 1 / 3 + t - r)
              : l === c && (i = 2 / 3 + n - t),
            i < 0 ? (i += 1) : i > 1 && (i -= 1)),
        [360 * i, 100 * o, 100 * c]
      );
    }),
    (n.rgb.hwb = function (e) {
      const t = e[0],
        r = e[1];
      let i = e[2];
      const o = n.rgb.hsl(e)[0],
        s = (1 / 255) * Math.min(t, Math.min(r, i));
      return (
        (i = 1 - (1 / 255) * Math.max(t, Math.max(r, i))), [o, 100 * s, 100 * i]
      );
    }),
    (n.rgb.cmyk = function (e) {
      const t = e[0] / 255,
        n = e[1] / 255,
        r = e[2] / 255,
        i = Math.min(1 - t, 1 - n, 1 - r);
      return [
        100 * ((1 - t - i) / (1 - i) || 0),
        100 * ((1 - n - i) / (1 - i) || 0),
        100 * ((1 - r - i) / (1 - i) || 0),
        100 * i
      ];
    }),
    (n.rgb.keyword = function (n) {
      const r = t[n];
      if (r) return r;
      let i,
        o = 1 / 0;
      for (const t of Object.keys(e)) {
        const r = e[t],
          l =
            ((a = r),
            ((s = n)[0] - a[0]) ** 2 + (s[1] - a[1]) ** 2 + (s[2] - a[2]) ** 2);
        l < o && ((o = l), (i = t));
      }
      var s, a;
      return i;
    }),
    (n.keyword.rgb = function (t) {
      return e[t];
    }),
    (n.rgb.xyz = function (e) {
      let t = e[0] / 255,
        n = e[1] / 255,
        r = e[2] / 255;
      (t = t > 0.04045 ? ((t + 0.055) / 1.055) ** 2.4 : t / 12.92),
        (n = n > 0.04045 ? ((n + 0.055) / 1.055) ** 2.4 : n / 12.92),
        (r = r > 0.04045 ? ((r + 0.055) / 1.055) ** 2.4 : r / 12.92);
      return [
        100 * (0.4124 * t + 0.3576 * n + 0.1805 * r),
        100 * (0.2126 * t + 0.7152 * n + 0.0722 * r),
        100 * (0.0193 * t + 0.1192 * n + 0.9505 * r)
      ];
    }),
    (n.rgb.lab = function (e) {
      const t = n.rgb.xyz(e);
      let r = t[0],
        i = t[1],
        o = t[2];
      (r /= 95.047),
        (i /= 100),
        (o /= 108.883),
        (r = r > 0.008856 ? r ** (1 / 3) : 7.787 * r + 16 / 116),
        (i = i > 0.008856 ? i ** (1 / 3) : 7.787 * i + 16 / 116),
        (o = o > 0.008856 ? o ** (1 / 3) : 7.787 * o + 16 / 116);
      return [116 * i - 16, 500 * (r - i), 200 * (i - o)];
    }),
    (n.hsl.rgb = function (e) {
      const t = e[0] / 360,
        n = e[1] / 100,
        r = e[2] / 100;
      let i, o, s;
      if (0 === n) return (s = 255 * r), [s, s, s];
      i = r < 0.5 ? r * (1 + n) : r + n - r * n;
      const a = 2 * r - i,
        l = [0, 0, 0];
      for (let e = 0; e < 3; e++)
        (o = t + (1 / 3) * -(e - 1)),
          o < 0 && o++,
          o > 1 && o--,
          (s =
            6 * o < 1
              ? a + 6 * (i - a) * o
              : 2 * o < 1
              ? i
              : 3 * o < 2
              ? a + (i - a) * (2 / 3 - o) * 6
              : a),
          (l[e] = 255 * s);
      return l;
    }),
    (n.hsl.hsv = function (e) {
      const t = e[0];
      let n = e[1] / 100,
        r = e[2] / 100,
        i = n;
      const o = Math.max(r, 0.01);
      (r *= 2), (n *= r <= 1 ? r : 2 - r), (i *= o <= 1 ? o : 2 - o);
      return [
        t,
        100 * (0 === r ? (2 * i) / (o + i) : (2 * n) / (r + n)),
        100 * ((r + n) / 2)
      ];
    }),
    (n.hsv.rgb = function (e) {
      const t = e[0] / 60,
        n = e[1] / 100;
      let r = e[2] / 100;
      const i = Math.floor(t) % 6,
        o = t - Math.floor(t),
        s = 255 * r * (1 - n),
        a = 255 * r * (1 - n * o),
        l = 255 * r * (1 - n * (1 - o));
      switch (((r *= 255), i)) {
        case 0:
          return [r, l, s];
        case 1:
          return [a, r, s];
        case 2:
          return [s, r, l];
        case 3:
          return [s, a, r];
        case 4:
          return [l, s, r];
        case 5:
          return [r, s, a];
      }
    }),
    (n.hsv.hsl = function (e) {
      const t = e[0],
        n = e[1] / 100,
        r = e[2] / 100,
        i = Math.max(r, 0.01);
      let o, s;
      s = (2 - n) * r;
      const a = (2 - n) * i;
      return (
        (o = n * i),
        (o /= a <= 1 ? a : 2 - a),
        (o = o || 0),
        (s /= 2),
        [t, 100 * o, 100 * s]
      );
    }),
    (n.hwb.rgb = function (e) {
      const t = e[0] / 360;
      let n = e[1] / 100,
        r = e[2] / 100;
      const i = n + r;
      let o;
      i > 1 && ((n /= i), (r /= i));
      const s = Math.floor(6 * t),
        a = 1 - r;
      (o = 6 * t - s), 1 & s && (o = 1 - o);
      const l = n + o * (a - n);
      let c, u, h;
      switch (s) {
        default:
        case 6:
        case 0:
          (c = a), (u = l), (h = n);
          break;
        case 1:
          (c = l), (u = a), (h = n);
          break;
        case 2:
          (c = n), (u = a), (h = l);
          break;
        case 3:
          (c = n), (u = l), (h = a);
          break;
        case 4:
          (c = l), (u = n), (h = a);
          break;
        case 5:
          (c = a), (u = n), (h = l);
      }
      return [255 * c, 255 * u, 255 * h];
    }),
    (n.cmyk.rgb = function (e) {
      const t = e[0] / 100,
        n = e[1] / 100,
        r = e[2] / 100,
        i = e[3] / 100;
      return [
        255 * (1 - Math.min(1, t * (1 - i) + i)),
        255 * (1 - Math.min(1, n * (1 - i) + i)),
        255 * (1 - Math.min(1, r * (1 - i) + i))
      ];
    }),
    (n.xyz.rgb = function (e) {
      const t = e[0] / 100,
        n = e[1] / 100,
        r = e[2] / 100;
      let i, o, s;
      return (
        (i = 3.2406 * t + -1.5372 * n + -0.4986 * r),
        (o = -0.9689 * t + 1.8758 * n + 0.0415 * r),
        (s = 0.0557 * t + -0.204 * n + 1.057 * r),
        (i = i > 0.0031308 ? 1.055 * i ** (1 / 2.4) - 0.055 : 12.92 * i),
        (o = o > 0.0031308 ? 1.055 * o ** (1 / 2.4) - 0.055 : 12.92 * o),
        (s = s > 0.0031308 ? 1.055 * s ** (1 / 2.4) - 0.055 : 12.92 * s),
        (i = Math.min(Math.max(0, i), 1)),
        (o = Math.min(Math.max(0, o), 1)),
        (s = Math.min(Math.max(0, s), 1)),
        [255 * i, 255 * o, 255 * s]
      );
    }),
    (n.xyz.lab = function (e) {
      let t = e[0],
        n = e[1],
        r = e[2];
      (t /= 95.047),
        (n /= 100),
        (r /= 108.883),
        (t = t > 0.008856 ? t ** (1 / 3) : 7.787 * t + 16 / 116),
        (n = n > 0.008856 ? n ** (1 / 3) : 7.787 * n + 16 / 116),
        (r = r > 0.008856 ? r ** (1 / 3) : 7.787 * r + 16 / 116);
      return [116 * n - 16, 500 * (t - n), 200 * (n - r)];
    }),
    (n.lab.xyz = function (e) {
      let t, n, r;
      (n = (e[0] + 16) / 116), (t = e[1] / 500 + n), (r = n - e[2] / 200);
      const i = n ** 3,
        o = t ** 3,
        s = r ** 3;
      return (
        (n = i > 0.008856 ? i : (n - 16 / 116) / 7.787),
        (t = o > 0.008856 ? o : (t - 16 / 116) / 7.787),
        (r = s > 0.008856 ? s : (r - 16 / 116) / 7.787),
        (t *= 95.047),
        (n *= 100),
        (r *= 108.883),
        [t, n, r]
      );
    }),
    (n.lab.lch = function (e) {
      const t = e[0],
        n = e[1],
        r = e[2];
      let i;
      (i = (360 * Math.atan2(r, n)) / 2 / Math.PI), i < 0 && (i += 360);
      return [t, Math.sqrt(n * n + r * r), i];
    }),
    (n.lch.lab = function (e) {
      const t = e[0],
        n = e[1],
        r = (e[2] / 360) * 2 * Math.PI;
      return [t, n * Math.cos(r), n * Math.sin(r)];
    }),
    (n.rgb.ansi16 = function (e, t = null) {
      const [r, i, o] = e;
      let s = null === t ? n.rgb.hsv(e)[2] : t;
      if (((s = Math.round(s / 50)), 0 === s)) return 30;
      let a =
        30 +
        ((Math.round(o / 255) << 2) |
          (Math.round(i / 255) << 1) |
          Math.round(r / 255));
      return 2 === s && (a += 60), a;
    }),
    (n.hsv.ansi16 = function (e) {
      return n.rgb.ansi16(n.hsv.rgb(e), e[2]);
    }),
    (n.rgb.ansi256 = function (e) {
      const t = e[0],
        n = e[1],
        r = e[2];
      if (t === n && n === r)
        return t < 8
          ? 16
          : t > 248
          ? 231
          : Math.round(((t - 8) / 247) * 24) + 232;
      return (
        16 +
        36 * Math.round((t / 255) * 5) +
        6 * Math.round((n / 255) * 5) +
        Math.round((r / 255) * 5)
      );
    }),
    (n.ansi16.rgb = function (e) {
      let t = e % 10;
      if (0 === t || 7 === t)
        return e > 50 && (t += 3.5), (t = (t / 10.5) * 255), [t, t, t];
      const n = 0.5 * (1 + ~~(e > 50));
      return [
        (1 & t) * n * 255,
        ((t >> 1) & 1) * n * 255,
        ((t >> 2) & 1) * n * 255
      ];
    }),
    (n.ansi256.rgb = function (e) {
      if (e >= 232) {
        const t = 10 * (e - 232) + 8;
        return [t, t, t];
      }
      let t;
      e -= 16;
      return [
        (Math.floor(e / 36) / 5) * 255,
        (Math.floor((t = e % 36) / 6) / 5) * 255,
        ((t % 6) / 5) * 255
      ];
    }),
    (n.rgb.hex = function (e) {
      const t = (
        ((255 & Math.round(e[0])) << 16) +
        ((255 & Math.round(e[1])) << 8) +
        (255 & Math.round(e[2]))
      )
        .toString(16)
        .toUpperCase();
      return '000000'.substring(t.length) + t;
    }),
    (n.hex.rgb = function (e) {
      const t = e.toString(16).match(/[a-f0-9]{6}|[a-f0-9]{3}/i);
      if (!t) return [0, 0, 0];
      let n = t[0];
      3 === t[0].length &&
        (n = n
          .split('')
          .map(e => e + e)
          .join(''));
      const r = parseInt(n, 16);
      return [(r >> 16) & 255, (r >> 8) & 255, 255 & r];
    }),
    (n.rgb.hcg = function (e) {
      const t = e[0] / 255,
        n = e[1] / 255,
        r = e[2] / 255,
        i = Math.max(Math.max(t, n), r),
        o = Math.min(Math.min(t, n), r),
        s = i - o;
      let a, l;
      return (
        (a = s < 1 ? o / (1 - s) : 0),
        (l =
          s <= 0
            ? 0
            : i === t
            ? ((n - r) / s) % 6
            : i === n
            ? 2 + (r - t) / s
            : 4 + (t - n) / s),
        (l /= 6),
        (l %= 1),
        [360 * l, 100 * s, 100 * a]
      );
    }),
    (n.hsl.hcg = function (e) {
      const t = e[1] / 100,
        n = e[2] / 100,
        r = n < 0.5 ? 2 * t * n : 2 * t * (1 - n);
      let i = 0;
      return r < 1 && (i = (n - 0.5 * r) / (1 - r)), [e[0], 100 * r, 100 * i];
    }),
    (n.hsv.hcg = function (e) {
      const t = e[1] / 100,
        n = e[2] / 100,
        r = t * n;
      let i = 0;
      return r < 1 && (i = (n - r) / (1 - r)), [e[0], 100 * r, 100 * i];
    }),
    (n.hcg.rgb = function (e) {
      const t = e[0] / 360,
        n = e[1] / 100,
        r = e[2] / 100;
      if (0 === n) return [255 * r, 255 * r, 255 * r];
      const i = [0, 0, 0],
        o = (t % 1) * 6,
        s = o % 1,
        a = 1 - s;
      let l = 0;
      switch (Math.floor(o)) {
        case 0:
          (i[0] = 1), (i[1] = s), (i[2] = 0);
          break;
        case 1:
          (i[0] = a), (i[1] = 1), (i[2] = 0);
          break;
        case 2:
          (i[0] = 0), (i[1] = 1), (i[2] = s);
          break;
        case 3:
          (i[0] = 0), (i[1] = a), (i[2] = 1);
          break;
        case 4:
          (i[0] = s), (i[1] = 0), (i[2] = 1);
          break;
        default:
          (i[0] = 1), (i[1] = 0), (i[2] = a);
      }
      return (
        (l = (1 - n) * r),
        [255 * (n * i[0] + l), 255 * (n * i[1] + l), 255 * (n * i[2] + l)]
      );
    }),
    (n.hcg.hsv = function (e) {
      const t = e[1] / 100,
        n = t + (e[2] / 100) * (1 - t);
      let r = 0;
      return n > 0 && (r = t / n), [e[0], 100 * r, 100 * n];
    }),
    (n.hcg.hsl = function (e) {
      const t = e[1] / 100,
        n = (e[2] / 100) * (1 - t) + 0.5 * t;
      let r = 0;
      return (
        n > 0 && n < 0.5
          ? (r = t / (2 * n))
          : n >= 0.5 && n < 1 && (r = t / (2 * (1 - n))),
        [e[0], 100 * r, 100 * n]
      );
    }),
    (n.hcg.hwb = function (e) {
      const t = e[1] / 100,
        n = t + (e[2] / 100) * (1 - t);
      return [e[0], 100 * (n - t), 100 * (1 - n)];
    }),
    (n.hwb.hcg = function (e) {
      const t = e[1] / 100,
        n = 1 - e[2] / 100,
        r = n - t;
      let i = 0;
      return r < 1 && (i = (n - r) / (1 - r)), [e[0], 100 * r, 100 * i];
    }),
    (n.apple.rgb = function (e) {
      return [(e[0] / 65535) * 255, (e[1] / 65535) * 255, (e[2] / 65535) * 255];
    }),
    (n.rgb.apple = function (e) {
      return [(e[0] / 255) * 65535, (e[1] / 255) * 65535, (e[2] / 255) * 65535];
    }),
    (n.gray.rgb = function (e) {
      return [(e[0] / 100) * 255, (e[0] / 100) * 255, (e[0] / 100) * 255];
    }),
    (n.gray.hsl = function (e) {
      return [0, 0, e[0]];
    }),
    (n.gray.hsv = n.gray.hsl),
    (n.gray.hwb = function (e) {
      return [0, 100, e[0]];
    }),
    (n.gray.cmyk = function (e) {
      return [0, 0, 0, e[0]];
    }),
    (n.gray.lab = function (e) {
      return [e[0], 0, 0];
    }),
    (n.gray.hex = function (e) {
      const t = 255 & Math.round((e[0] / 100) * 255),
        n = ((t << 16) + (t << 8) + t).toString(16).toUpperCase();
      return '000000'.substring(n.length) + n;
    }),
    (n.rgb.gray = function (e) {
      return [((e[0] + e[1] + e[2]) / 3 / 255) * 100];
    }),
    G
  );
}
function Z() {
  if (V) return z;
  V = 1;
  const e = X();
  function t(t) {
    const n = (function () {
        const t = {},
          n = Object.keys(e);
        for (let e = n.length, r = 0; r < e; r++)
          t[n[r]] = { distance: -1, parent: null };
        return t;
      })(),
      r = [t];
    for (n[t].distance = 0; r.length; ) {
      const t = r.pop(),
        i = Object.keys(e[t]);
      for (let e = i.length, o = 0; o < e; o++) {
        const e = i[o],
          s = n[e];
        -1 === s.distance &&
          ((s.distance = n[t].distance + 1), (s.parent = t), r.unshift(e));
      }
    }
    return n;
  }
  function n(e, t) {
    return function (n) {
      return t(e(n));
    };
  }
  function r(t, r) {
    const i = [r[t].parent, t];
    let o = e[r[t].parent][t],
      s = r[t].parent;
    for (; r[s].parent; )
      i.unshift(r[s].parent), (o = n(e[r[s].parent][s], o)), (s = r[s].parent);
    return (o.conversion = i), o;
  }
  return (
    (z = function (e) {
      const n = t(e),
        i = {},
        o = Object.keys(n);
      for (let e = o.length, t = 0; t < e; t++) {
        const e = o[t];
        null !== n[e].parent && (i[e] = r(e, n));
      }
      return i;
    }),
    z
  );
}
function Q() {
  if (K) return J;
  K = 1;
  const e = X(),
    t = Z(),
    n = {};
  return (
    Object.keys(e).forEach(r => {
      (n[r] = {}),
        Object.defineProperty(n[r], 'channels', { value: e[r].channels }),
        Object.defineProperty(n[r], 'labels', { value: e[r].labels });
      const i = t(r);
      Object.keys(i).forEach(e => {
        const t = i[e];
        (n[r][e] = (function (e) {
          const t = function (...t) {
            const n = t[0];
            if (null == n) return n;
            n.length > 1 && (t = n);
            const r = e(t);
            if ('object' == typeof r)
              for (let e = r.length, t = 0; t < e; t++) r[t] = Math.round(r[t]);
            return r;
          };
          return 'conversion' in e && (t.conversion = e.conversion), t;
        })(t)),
          (n[r][e].raw = (function (e) {
            const t = function (...t) {
              const n = t[0];
              return null == n ? n : (n.length > 1 && (t = n), e(t));
            };
            return 'conversion' in e && (t.conversion = e.conversion), t;
          })(t));
      });
    }),
    (J = n)
  );
}
!(function (e) {
  const t =
      (e, t) =>
      (...n) =>
        `[${e(...n) + t}m`,
    n =
      (e, t) =>
      (...n) => {
        const r = e(...n);
        return `[${38 + t};5;${r}m`;
      },
    r =
      (e, t) =>
      (...n) => {
        const r = e(...n);
        return `[${38 + t};2;${r[0]};${r[1]};${r[2]}m`;
      },
    i = e => e,
    o = (e, t, n) => [e, t, n],
    s = (e, t, n) => {
      Object.defineProperty(e, t, {
        get: () => {
          const r = n();
          return (
            Object.defineProperty(e, t, {
              value: r,
              enumerable: !0,
              configurable: !0
            }),
            r
          );
        },
        enumerable: !0,
        configurable: !0
      });
    };
  let a;
  const l = (e, t, n, r) => {
    void 0 === a && (a = Q());
    const i = r ? 10 : 0,
      o = {};
    for (const [r, s] of Object.entries(a)) {
      const a = 'ansi16' === r ? 'ansi' : r;
      r === t ? (o[a] = e(n, i)) : 'object' == typeof s && (o[a] = e(s[t], i));
    }
    return o;
  };
  Object.defineProperty(e, 'exports', {
    enumerable: !0,
    get: function () {
      const e = new Map(),
        a = {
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
      (a.color.gray = a.color.blackBright),
        (a.bgColor.bgGray = a.bgColor.bgBlackBright),
        (a.color.grey = a.color.blackBright),
        (a.bgColor.bgGrey = a.bgColor.bgBlackBright);
      for (const [t, n] of Object.entries(a)) {
        for (const [t, r] of Object.entries(n))
          (a[t] = { open: `[${r[0]}m`, close: `[${r[1]}m` }),
            (n[t] = a[t]),
            e.set(r[0], r[1]);
        Object.defineProperty(a, t, { value: n, enumerable: !1 });
      }
      return (
        Object.defineProperty(a, 'codes', { value: e, enumerable: !1 }),
        (a.color.close = '[39m'),
        (a.bgColor.close = '[49m'),
        s(a.color, 'ansi', () => l(t, 'ansi16', i, !1)),
        s(a.color, 'ansi256', () => l(n, 'ansi256', i, !1)),
        s(a.color, 'ansi16m', () => l(r, 'rgb', o, !1)),
        s(a.bgColor, 'ansi', () => l(t, 'ansi16', i, !0)),
        s(a.bgColor, 'ansi256', () => l(n, 'ansi256', i, !0)),
        s(a.bgColor, 'ansi16m', () => l(r, 'rgb', o, !0)),
        a
      );
    }
  });
})(H);
const ee = u.default,
  te = h.default,
  ne = (e, t = process.argv) => {
    const n = e.startsWith('-') ? '' : 1 === e.length ? '-' : '--',
      r = t.indexOf(n + e),
      i = t.indexOf('--');
    return -1 !== r && (-1 === i || r < i);
  },
  { env: re } = process;
let ie;
function oe(e) {
  return 0 !== e && { level: e, hasBasic: !0, has256: e >= 2, has16m: e >= 3 };
}
function se(e, t) {
  if (0 === ie) return 0;
  if (ne('color=16m') || ne('color=full') || ne('color=truecolor')) return 3;
  if (ne('color=256')) return 2;
  if (e && !t && void 0 === ie) return 0;
  const n = ie || 0;
  if ('dumb' === re.TERM) return n;
  if ('win32' === process.platform) {
    const e = ee.release().split('.');
    return Number(e[0]) >= 10 && Number(e[2]) >= 10586
      ? Number(e[2]) >= 14931
        ? 3
        : 2
      : 1;
  }
  if ('CI' in re)
    return [
      'TRAVIS',
      'CIRCLECI',
      'APPVEYOR',
      'GITLAB_CI',
      'GITHUB_ACTIONS',
      'BUILDKITE'
    ].some(e => e in re) || 'codeship' === re.CI_NAME
      ? 1
      : n;
  if ('TEAMCITY_VERSION' in re)
    return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(re.TEAMCITY_VERSION) ? 1 : 0;
  if ('truecolor' === re.COLORTERM) return 3;
  if ('TERM_PROGRAM' in re) {
    const e = parseInt((re.TERM_PROGRAM_VERSION || '').split('.')[0], 10);
    switch (re.TERM_PROGRAM) {
      case 'iTerm.app':
        return e >= 3 ? 3 : 2;
      case 'Apple_Terminal':
        return 2;
    }
  }
  return /-256(color)?$/i.test(re.TERM)
    ? 2
    : /^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(
        re.TERM
      ) || 'COLORTERM' in re
    ? 1
    : n;
}
ne('no-color') || ne('no-colors') || ne('color=false') || ne('color=never')
  ? (ie = 0)
  : (ne('color') || ne('colors') || ne('color=true') || ne('color=always')) &&
    (ie = 1),
  'FORCE_COLOR' in re &&
    (ie =
      'true' === re.FORCE_COLOR
        ? 1
        : 'false' === re.FORCE_COLOR
        ? 0
        : 0 === re.FORCE_COLOR.length
        ? 1
        : Math.min(parseInt(re.FORCE_COLOR, 10), 3));
var ae = {
  supportsColor: function (e) {
    return oe(se(e, e && e.isTTY));
  },
  stdout: oe(se(!0, te.isatty(1))),
  stderr: oe(se(!0, te.isatty(2)))
};
var le,
  ce,
  ue = {
    stringReplaceAll: (e, t, n) => {
      let r = e.indexOf(t);
      if (-1 === r) return e;
      const i = t.length;
      let o = 0,
        s = '';
      do {
        (s += e.substr(o, r - o) + t + n), (o = r + i), (r = e.indexOf(t, o));
      } while (-1 !== r);
      return (s += e.substr(o)), s;
    },
    stringEncaseCRLFWithFirstIndex: (e, t, n, r) => {
      let i = 0,
        o = '';
      do {
        const s = '\r' === e[r - 1];
        (o += e.substr(i, (s ? r - 1 : r) - i) + t + (s ? '\r\n' : '\n') + n),
          (i = r + 1),
          (r = e.indexOf('\n', i));
      } while (-1 !== r);
      return (o += e.substr(i)), o;
    }
  };
const he = H.exports,
  { stdout: fe, stderr: pe } = ae,
  { stringReplaceAll: de, stringEncaseCRLFWithFirstIndex: ge } = ue,
  { isArray: me } = Array,
  ye = ['ansi', 'ansi', 'ansi256', 'ansi16m'],
  be = Object.create(null);
class ve {
  constructor(e) {
    return we(e);
  }
}
const we = e => {
  const t = {};
  return (
    ((e, t = {}) => {
      if (
        t.level &&
        !(Number.isInteger(t.level) && t.level >= 0 && t.level <= 3)
      )
        throw new Error('The `level` option should be an integer from 0 to 3');
      const n = fe ? fe.level : 0;
      e.level = void 0 === t.level ? n : t.level;
    })(t, e),
    (t.template = (...e) => Ae(t.template, ...e)),
    Object.setPrototypeOf(t, xe.prototype),
    Object.setPrototypeOf(t.template, t),
    (t.template.constructor = () => {
      throw new Error(
        '`chalk.constructor()` is deprecated. Use `new chalk.Instance()` instead.'
      );
    }),
    (t.template.Instance = ve),
    t.template
  );
};
function xe(e) {
  return we(e);
}
for (const [e, t] of Object.entries(he))
  be[e] = {
    get() {
      const n = _e(this, Se(t.open, t.close, this._styler), this._isEmpty);
      return Object.defineProperty(this, e, { value: n }), n;
    }
  };
be.visible = {
  get() {
    const e = _e(this, this._styler, !0);
    return Object.defineProperty(this, 'visible', { value: e }), e;
  }
};
const ke = ['rgb', 'hex', 'keyword', 'hsl', 'hsv', 'hwb', 'ansi', 'ansi256'];
for (const e of ke)
  be[e] = {
    get() {
      const { level: t } = this;
      return function (...n) {
        const r = Se(he.color[ye[t]][e](...n), he.color.close, this._styler);
        return _e(this, r, this._isEmpty);
      };
    }
  };
for (const e of ke) {
  be['bg' + e[0].toUpperCase() + e.slice(1)] = {
    get() {
      const { level: t } = this;
      return function (...n) {
        const r = Se(
          he.bgColor[ye[t]][e](...n),
          he.bgColor.close,
          this._styler
        );
        return _e(this, r, this._isEmpty);
      };
    }
  };
}
const Ce = Object.defineProperties(() => {}, {
    ...be,
    level: {
      enumerable: !0,
      get() {
        return this._generator.level;
      },
      set(e) {
        this._generator.level = e;
      }
    }
  }),
  Se = (e, t, n) => {
    let r, i;
    return (
      void 0 === n
        ? ((r = e), (i = t))
        : ((r = n.openAll + e), (i = t + n.closeAll)),
      { open: e, close: t, openAll: r, closeAll: i, parent: n }
    );
  },
  _e = (e, t, n) => {
    const r = (...e) =>
      me(e[0]) && me(e[0].raw)
        ? Oe(r, Ae(r, ...e))
        : Oe(r, 1 === e.length ? '' + e[0] : e.join(' '));
    return (
      Object.setPrototypeOf(r, Ce),
      (r._generator = e),
      (r._styler = t),
      (r._isEmpty = n),
      r
    );
  },
  Oe = (e, t) => {
    if (e.level <= 0 || !t) return e._isEmpty ? '' : t;
    let n = e._styler;
    if (void 0 === n) return t;
    const { openAll: r, closeAll: i } = n;
    if (-1 !== t.indexOf(''))
      for (; void 0 !== n; ) (t = de(t, n.close, n.open)), (n = n.parent);
    const o = t.indexOf('\n');
    return -1 !== o && (t = ge(t, i, r, o)), r + t + i;
  };
let Ee;
const Ae = (e, ...t) => {
  const [n] = t;
  if (!me(n) || !me(n.raw)) return t.join(' ');
  const r = t.slice(1),
    i = [n.raw[0]];
  for (let e = 1; e < n.length; e++)
    i.push(String(r[e - 1]).replace(/[{}\\]/g, '\\$&'), String(n.raw[e]));
  return (
    void 0 === Ee &&
      (Ee = (function () {
        if (ce) return le;
        ce = 1;
        const e =
            /(?:\\(u(?:[a-f\d]{4}|\{[a-f\d]{1,6}\})|x[a-f\d]{2}|.))|(?:\{(~)?(\w+(?:\([^)]*\))?(?:\.\w+(?:\([^)]*\))?)*)(?:[ \t]|(?=\r?\n)))|(\})|((?:.|[\r\n\f])+?)/gi,
          t = /(?:^|\.)(\w+)(?:\(([^)]*)\))?/g,
          n = /^(['"])((?:\\.|(?!\1)[^\\])*)\1$/,
          r = /\\(u(?:[a-f\d]{4}|{[a-f\d]{1,6}})|x[a-f\d]{2}|.)|([^\\])/gi,
          i = new Map([
            ['n', '\n'],
            ['r', '\r'],
            ['t', '\t'],
            ['b', '\b'],
            ['f', '\f'],
            ['v', '\v'],
            ['0', '\0'],
            ['\\', '\\'],
            ['e', ''],
            ['a', '']
          ]);
        function o(e) {
          const t = 'u' === e[0],
            n = '{' === e[1];
          return (t && !n && 5 === e.length) || ('x' === e[0] && 3 === e.length)
            ? String.fromCharCode(parseInt(e.slice(1), 16))
            : t && n
            ? String.fromCodePoint(parseInt(e.slice(2, -1), 16))
            : i.get(e) || e;
        }
        function s(e, t) {
          const i = [],
            s = t.trim().split(/\s*,\s*/g);
          let a;
          for (const t of s) {
            const s = Number(t);
            if (Number.isNaN(s)) {
              if (!(a = t.match(n)))
                throw new Error(
                  `Invalid Chalk template style argument: ${t} (in style '${e}')`
                );
              i.push(a[2].replace(r, (e, t, n) => (t ? o(t) : n)));
            } else i.push(s);
          }
          return i;
        }
        function a(e) {
          t.lastIndex = 0;
          const n = [];
          let r;
          for (; null !== (r = t.exec(e)); ) {
            const e = r[1];
            if (r[2]) {
              const t = s(e, r[2]);
              n.push([e].concat(t));
            } else n.push([e]);
          }
          return n;
        }
        function l(e, t) {
          const n = {};
          for (const e of t)
            for (const t of e.styles) n[t[0]] = e.inverse ? null : t.slice(1);
          let r = e;
          for (const [e, t] of Object.entries(n))
            if (Array.isArray(t)) {
              if (!(e in r)) throw new Error(`Unknown Chalk style: ${e}`);
              r = t.length > 0 ? r[e](...t) : r[e];
            }
          return r;
        }
        return (
          (le = (t, n) => {
            const r = [],
              i = [];
            let s = [];
            if (
              (n.replace(e, (e, n, c, u, h, f) => {
                if (n) s.push(o(n));
                else if (u) {
                  const e = s.join('');
                  (s = []),
                    i.push(0 === r.length ? e : l(t, r)(e)),
                    r.push({ inverse: c, styles: a(u) });
                } else if (h) {
                  if (0 === r.length)
                    throw new Error(
                      'Found extraneous } in Chalk template literal'
                    );
                  i.push(l(t, r)(s.join(''))), (s = []), r.pop();
                } else s.push(f);
              }),
              i.push(s.join('')),
              r.length > 0)
            ) {
              const e = `Chalk template literal is missing ${
                r.length
              } closing bracket${1 === r.length ? '' : 's'} (\`}\`)`;
              throw new Error(e);
            }
            return i.join('');
          }),
          le
        );
      })()),
    Ee(e, i.join(''))
  );
};
Object.defineProperties(xe.prototype, be);
const je = xe();
(je.supportsColor = fe),
  (je.stderr = xe({ level: pe ? pe.level : 0 })),
  (je.stderr.supportsColor = pe);
var Ie = je;
var Le = {
    COMMIT_MESSAGE: [
      {
        type: 'build',
        note: '构建项目',
        eg: 'build: 构建xxx项目 | build(xxx): 构建xxx项目'
      },
      {
        type: 'chore',
        note: '零散的事情/构建过程或辅助工具的变动',
        eg: 'chore: 新增xxx构建方法 | chore(xxx): 新增xxx构建方法'
      },
      {
        type: 'release',
        note: '发布版本相关',
        eg: 'release: 发布了v1.0.0 | chore(xxx): 发布了v1.0.0'
      },
      {
        type: 'ci',
        note: '持续集成相关',
        eg: 'ci: 新增了jekins的xxx | ci(xxx): 新增了jekins的xxx'
      },
      {
        type: 'docs',
        note: '文档更新',
        eg: 'docs: 更新了md文件中关于xxx的内容 | docs(xxx): 更新了md文件中关于xxx的内容'
      },
      {
        type: 'feat',
        note: '新增的内容|新的需求开发...',
        eg: 'feat: 增加xxx功能的函数 | feat(xxx): 增加xxx功能的函数'
      },
      {
        type: 'fix',
        note: '修复bug等',
        eg: 'fix: 修复了关于xxx的bug | fix(xxx): 修复了关于xxx的bug'
      },
      {
        type: 'merge',
        note: '代码分支相关的',
        eg: 'merge: 合并了xxx分支代码 | merge(xxx): 合并了xxx分支代码'
      },
      {
        type: 'perf',
        note: '性能相关',
        eg: 'perf:优化了xxx的功能 | perf(xxx):优化了xxx的功能'
      },
      {
        type: 'refactor',
        note: '代码重构相关',
        eg: 'refactor: 重构了关于xxx功能的部分代码 | refactor(xxx): 重构了关于xxx功能的部分代码'
      },
      {
        type: 'revert',
        note: '还原',
        eg: 'revert: 还原，回退了关于xxx功能的代码 | revert(xxx): 还原，回退了关于xxx功能的代码'
      },
      {
        type: 'style',
        note: '代码格式修改(非css样式)',
        eg: 'style: 优化了eslint的xxx格式内容 | style(xxx): 优化了eslint的xxx格式内容'
      },
      {
        type: 'test',
        note: '测试用例相关',
        eg: 'test: 增加了xxx功能的用例代码 | test(xxx): 增加了xxx功能的用例代码'
      }
    ],
    API_TEMPLATE_NAME: 'api-extractor.json',
    DEFAULT_BUILD_MODULE: 'packages',
    BUILD_SOURCE: 'source',
    ENTER_FILE: 'index.ejs',
    SOURCE_CONFIG_NAME: 'config.js'
  },
  Me = {},
  Te = {},
  Re = {};
function Ne(e) {
  return null == e;
}
function Fe(e, t) {
  var n = '',
    r = e.reason || '(unknown reason)';
  return e.mark
    ? (e.mark.name && (n += 'in "' + e.mark.name + '" '),
      (n += '(' + (e.mark.line + 1) + ':' + (e.mark.column + 1) + ')'),
      !t && e.mark.snippet && (n += '\n\n' + e.mark.snippet),
      r + ' ' + n)
    : r;
}
function Pe(e, t) {
  Error.call(this),
    (this.name = 'YAMLException'),
    (this.reason = e),
    (this.mark = t),
    (this.message = Fe(this, !1)),
    Error.captureStackTrace
      ? Error.captureStackTrace(this, this.constructor)
      : (this.stack = new Error().stack || '');
}
(Re.isNothing = Ne),
  (Re.isObject = function (e) {
    return 'object' == typeof e && null !== e;
  }),
  (Re.toArray = function (e) {
    return Array.isArray(e) ? e : Ne(e) ? [] : [e];
  }),
  (Re.repeat = function (e, t) {
    var n,
      r = '';
    for (n = 0; n < t; n += 1) r += e;
    return r;
  }),
  (Re.isNegativeZero = function (e) {
    return 0 === e && Number.NEGATIVE_INFINITY === 1 / e;
  }),
  (Re.extend = function (e, t) {
    var n, r, i, o;
    if (t)
      for (n = 0, r = (o = Object.keys(t)).length; n < r; n += 1)
        e[(i = o[n])] = t[i];
    return e;
  }),
  (Pe.prototype = Object.create(Error.prototype)),
  (Pe.prototype.constructor = Pe),
  (Pe.prototype.toString = function (e) {
    return this.name + ': ' + Fe(this, e);
  });
var De = Pe,
  Ue = Re;
function $e(e, t, n, r, i) {
  var o = '',
    s = '',
    a = Math.floor(i / 2) - 1;
  return (
    r - t > a && (t = r - a + (o = ' ... ').length),
    n - r > a && (n = r + a - (s = ' ...').length),
    { str: o + e.slice(t, n).replace(/\t/g, '→') + s, pos: r - t + o.length }
  );
}
function Be(e, t) {
  return Ue.repeat(' ', t - e.length) + e;
}
var qe = function (e, t) {
    if (((t = Object.create(t || null)), !e.buffer)) return null;
    t.maxLength || (t.maxLength = 79),
      'number' != typeof t.indent && (t.indent = 1),
      'number' != typeof t.linesBefore && (t.linesBefore = 3),
      'number' != typeof t.linesAfter && (t.linesAfter = 2);
    for (
      var n, r = /\r?\n|\r|\0/g, i = [0], o = [], s = -1;
      (n = r.exec(e.buffer));

    )
      o.push(n.index),
        i.push(n.index + n[0].length),
        e.position <= n.index && s < 0 && (s = i.length - 2);
    s < 0 && (s = i.length - 1);
    var a,
      l,
      c = '',
      u = Math.min(e.line + t.linesAfter, o.length).toString().length,
      h = t.maxLength - (t.indent + u + 3);
    for (a = 1; a <= t.linesBefore && !(s - a < 0); a++)
      (l = $e(e.buffer, i[s - a], o[s - a], e.position - (i[s] - i[s - a]), h)),
        (c =
          Ue.repeat(' ', t.indent) +
          Be((e.line - a + 1).toString(), u) +
          ' | ' +
          l.str +
          '\n' +
          c);
    for (
      l = $e(e.buffer, i[s], o[s], e.position, h),
        c +=
          Ue.repeat(' ', t.indent) +
          Be((e.line + 1).toString(), u) +
          ' | ' +
          l.str +
          '\n',
        c += Ue.repeat('-', t.indent + u + 3 + l.pos) + '^\n',
        a = 1;
      a <= t.linesAfter && !(s + a >= o.length);
      a++
    )
      (l = $e(e.buffer, i[s + a], o[s + a], e.position - (i[s] - i[s + a]), h)),
        (c +=
          Ue.repeat(' ', t.indent) +
          Be((e.line + a + 1).toString(), u) +
          ' | ' +
          l.str +
          '\n');
    return c.replace(/\n$/, '');
  },
  We = { exports: {} },
  Ge = De,
  Ye = [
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
  ],
  ze = ['scalar', 'sequence', 'mapping'];
var Ve = function (e, t) {
    if (
      ((t = t || {}),
      Object.keys(t).forEach(function (t) {
        if (-1 === Ye.indexOf(t))
          throw new Ge(
            'Unknown option "' +
              t +
              '" is met in definition of "' +
              e +
              '" YAML type.'
          );
      }),
      (this.options = t),
      (this.tag = e),
      (this.kind = t.kind || null),
      (this.resolve =
        t.resolve ||
        function () {
          return !0;
        }),
      (this.construct =
        t.construct ||
        function (e) {
          return e;
        }),
      (this.instanceOf = t.instanceOf || null),
      (this.predicate = t.predicate || null),
      (this.represent = t.represent || null),
      (this.representName = t.representName || null),
      (this.defaultStyle = t.defaultStyle || null),
      (this.multi = t.multi || !1),
      (this.styleAliases = (function (e) {
        var t = {};
        return (
          null !== e &&
            Object.keys(e).forEach(function (n) {
              e[n].forEach(function (e) {
                t[String(e)] = n;
              });
            }),
          t
        );
      })(t.styleAliases || null)),
      -1 === ze.indexOf(this.kind))
    )
      throw new Ge(
        'Unknown kind "' +
          this.kind +
          '" is specified for "' +
          e +
          '" YAML type.'
      );
  },
  Je = De,
  Ke = Ve;
function He(e, t) {
  var n = [];
  return (
    e[t].forEach(function (e) {
      var t = n.length;
      n.forEach(function (n, r) {
        n.tag === e.tag && n.kind === e.kind && n.multi === e.multi && (t = r);
      }),
        (n[t] = e);
    }),
    n
  );
}
function Xe(e) {
  return this.extend(e);
}
Xe.prototype.extend = function (e) {
  var t = [],
    n = [];
  if (e instanceof Ke) n.push(e);
  else if (Array.isArray(e)) n = n.concat(e);
  else {
    if (!e || (!Array.isArray(e.implicit) && !Array.isArray(e.explicit)))
      throw new Je(
        'Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })'
      );
    e.implicit && (t = t.concat(e.implicit)),
      e.explicit && (n = n.concat(e.explicit));
  }
  t.forEach(function (e) {
    if (!(e instanceof Ke))
      throw new Je(
        'Specified list of YAML types (or a single Type object) contains a non-Type object.'
      );
    if (e.loadKind && 'scalar' !== e.loadKind)
      throw new Je(
        'There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.'
      );
    if (e.multi)
      throw new Je(
        'There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.'
      );
  }),
    n.forEach(function (e) {
      if (!(e instanceof Ke))
        throw new Je(
          'Specified list of YAML types (or a single Type object) contains a non-Type object.'
        );
    });
  var r = Object.create(Xe.prototype);
  return (
    (r.implicit = (this.implicit || []).concat(t)),
    (r.explicit = (this.explicit || []).concat(n)),
    (r.compiledImplicit = He(r, 'implicit')),
    (r.compiledExplicit = He(r, 'explicit')),
    (r.compiledTypeMap = (function () {
      var e,
        t,
        n = {
          scalar: {},
          sequence: {},
          mapping: {},
          fallback: {},
          multi: { scalar: [], sequence: [], mapping: [], fallback: [] }
        };
      function r(e) {
        e.multi
          ? (n.multi[e.kind].push(e), n.multi.fallback.push(e))
          : (n[e.kind][e.tag] = n.fallback[e.tag] = e);
      }
      for (e = 0, t = arguments.length; e < t; e += 1) arguments[e].forEach(r);
      return n;
    })(r.compiledImplicit, r.compiledExplicit)),
    r
  );
};
var Ze = Xe,
  Qe = new Ve('tag:yaml.org,2002:str', {
    kind: 'scalar',
    construct: function (e) {
      return null !== e ? e : '';
    }
  }),
  et = new Ve('tag:yaml.org,2002:seq', {
    kind: 'sequence',
    construct: function (e) {
      return null !== e ? e : [];
    }
  }),
  tt = new Ve('tag:yaml.org,2002:map', {
    kind: 'mapping',
    construct: function (e) {
      return null !== e ? e : {};
    }
  }),
  nt = new Ze({ explicit: [Qe, et, tt] });
var rt = new Ve('tag:yaml.org,2002:null', {
  kind: 'scalar',
  resolve: function (e) {
    if (null === e) return !0;
    var t = e.length;
    return (
      (1 === t && '~' === e) ||
      (4 === t && ('null' === e || 'Null' === e || 'NULL' === e))
    );
  },
  construct: function () {
    return null;
  },
  predicate: function (e) {
    return null === e;
  },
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
var it = new Ve('tag:yaml.org,2002:bool', {
    kind: 'scalar',
    resolve: function (e) {
      if (null === e) return !1;
      var t = e.length;
      return (
        (4 === t && ('true' === e || 'True' === e || 'TRUE' === e)) ||
        (5 === t && ('false' === e || 'False' === e || 'FALSE' === e))
      );
    },
    construct: function (e) {
      return 'true' === e || 'True' === e || 'TRUE' === e;
    },
    predicate: function (e) {
      return '[object Boolean]' === Object.prototype.toString.call(e);
    },
    represent: {
      lowercase: function (e) {
        return e ? 'true' : 'false';
      },
      uppercase: function (e) {
        return e ? 'TRUE' : 'FALSE';
      },
      camelcase: function (e) {
        return e ? 'True' : 'False';
      }
    },
    defaultStyle: 'lowercase'
  }),
  ot = Re;
function st(e) {
  return 48 <= e && e <= 55;
}
function at(e) {
  return 48 <= e && e <= 57;
}
var lt = new Ve('tag:yaml.org,2002:int', {
    kind: 'scalar',
    resolve: function (e) {
      if (null === e) return !1;
      var t,
        n,
        r = e.length,
        i = 0,
        o = !1;
      if (!r) return !1;
      if ((('-' !== (t = e[i]) && '+' !== t) || (t = e[++i]), '0' === t)) {
        if (i + 1 === r) return !0;
        if ('b' === (t = e[++i])) {
          for (i++; i < r; i++)
            if ('_' !== (t = e[i])) {
              if ('0' !== t && '1' !== t) return !1;
              o = !0;
            }
          return o && '_' !== t;
        }
        if ('x' === t) {
          for (i++; i < r; i++)
            if ('_' !== (t = e[i])) {
              if (
                !(
                  (48 <= (n = e.charCodeAt(i)) && n <= 57) ||
                  (65 <= n && n <= 70) ||
                  (97 <= n && n <= 102)
                )
              )
                return !1;
              o = !0;
            }
          return o && '_' !== t;
        }
        if ('o' === t) {
          for (i++; i < r; i++)
            if ('_' !== (t = e[i])) {
              if (!st(e.charCodeAt(i))) return !1;
              o = !0;
            }
          return o && '_' !== t;
        }
      }
      if ('_' === t) return !1;
      for (; i < r; i++)
        if ('_' !== (t = e[i])) {
          if (!at(e.charCodeAt(i))) return !1;
          o = !0;
        }
      return !(!o || '_' === t);
    },
    construct: function (e) {
      var t,
        n = e,
        r = 1;
      if (
        (-1 !== n.indexOf('_') && (n = n.replace(/_/g, '')),
        ('-' !== (t = n[0]) && '+' !== t) ||
          ('-' === t && (r = -1), (t = (n = n.slice(1))[0])),
        '0' === n)
      )
        return 0;
      if ('0' === t) {
        if ('b' === n[1]) return r * parseInt(n.slice(2), 2);
        if ('x' === n[1]) return r * parseInt(n.slice(2), 16);
        if ('o' === n[1]) return r * parseInt(n.slice(2), 8);
      }
      return r * parseInt(n, 10);
    },
    predicate: function (e) {
      return (
        '[object Number]' === Object.prototype.toString.call(e) &&
        e % 1 == 0 &&
        !ot.isNegativeZero(e)
      );
    },
    represent: {
      binary: function (e) {
        return e >= 0 ? '0b' + e.toString(2) : '-0b' + e.toString(2).slice(1);
      },
      octal: function (e) {
        return e >= 0 ? '0o' + e.toString(8) : '-0o' + e.toString(8).slice(1);
      },
      decimal: function (e) {
        return e.toString(10);
      },
      hexadecimal: function (e) {
        return e >= 0
          ? '0x' + e.toString(16).toUpperCase()
          : '-0x' + e.toString(16).toUpperCase().slice(1);
      }
    },
    defaultStyle: 'decimal',
    styleAliases: {
      binary: [2, 'bin'],
      octal: [8, 'oct'],
      decimal: [10, 'dec'],
      hexadecimal: [16, 'hex']
    }
  }),
  ct = Re,
  ut = Ve,
  ht = new RegExp(
    '^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$'
  );
var ft = /^[-+]?[0-9]+e/;
var pt = new ut('tag:yaml.org,2002:float', {
    kind: 'scalar',
    resolve: function (e) {
      return null !== e && !(!ht.test(e) || '_' === e[e.length - 1]);
    },
    construct: function (e) {
      var t, n;
      return (
        (n = '-' === (t = e.replace(/_/g, '').toLowerCase())[0] ? -1 : 1),
        '+-'.indexOf(t[0]) >= 0 && (t = t.slice(1)),
        '.inf' === t
          ? 1 === n
            ? Number.POSITIVE_INFINITY
            : Number.NEGATIVE_INFINITY
          : '.nan' === t
          ? NaN
          : n * parseFloat(t, 10)
      );
    },
    predicate: function (e) {
      return (
        '[object Number]' === Object.prototype.toString.call(e) &&
        (e % 1 != 0 || ct.isNegativeZero(e))
      );
    },
    represent: function (e, t) {
      var n;
      if (isNaN(e))
        switch (t) {
          case 'lowercase':
            return '.nan';
          case 'uppercase':
            return '.NAN';
          case 'camelcase':
            return '.NaN';
        }
      else if (Number.POSITIVE_INFINITY === e)
        switch (t) {
          case 'lowercase':
            return '.inf';
          case 'uppercase':
            return '.INF';
          case 'camelcase':
            return '.Inf';
        }
      else if (Number.NEGATIVE_INFINITY === e)
        switch (t) {
          case 'lowercase':
            return '-.inf';
          case 'uppercase':
            return '-.INF';
          case 'camelcase':
            return '-.Inf';
        }
      else if (ct.isNegativeZero(e)) return '-0.0';
      return (n = e.toString(10)), ft.test(n) ? n.replace('e', '.e') : n;
    },
    defaultStyle: 'lowercase'
  }),
  dt = nt.extend({ implicit: [rt, it, lt, pt] });
(We.exports = dt), g(We.exports);
var gt = Ve,
  mt = new RegExp('^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$'),
  yt = new RegExp(
    '^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$'
  );
var bt = new gt('tag:yaml.org,2002:timestamp', {
  kind: 'scalar',
  resolve: function (e) {
    return null !== e && (null !== mt.exec(e) || null !== yt.exec(e));
  },
  construct: function (e) {
    var t,
      n,
      r,
      i,
      o,
      s,
      a,
      l,
      c = 0,
      u = null;
    if ((null === (t = mt.exec(e)) && (t = yt.exec(e)), null === t))
      throw new Error('Date resolve error');
    if (((n = +t[1]), (r = +t[2] - 1), (i = +t[3]), !t[4]))
      return new Date(Date.UTC(n, r, i));
    if (((o = +t[4]), (s = +t[5]), (a = +t[6]), t[7])) {
      for (c = t[7].slice(0, 3); c.length < 3; ) c += '0';
      c = +c;
    }
    return (
      t[9] &&
        ((u = 6e4 * (60 * +t[10] + +(t[11] || 0))), '-' === t[9] && (u = -u)),
      (l = new Date(Date.UTC(n, r, i, o, s, a, c))),
      u && l.setTime(l.getTime() - u),
      l
    );
  },
  instanceOf: Date,
  represent: function (e) {
    return e.toISOString();
  }
});
var vt = new Ve('tag:yaml.org,2002:merge', {
    kind: 'scalar',
    resolve: function (e) {
      return '<<' === e || null === e;
    }
  }),
  wt = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r';
var xt = new Ve('tag:yaml.org,2002:binary', {
    kind: 'scalar',
    resolve: function (e) {
      if (null === e) return !1;
      var t,
        n,
        r = 0,
        i = e.length,
        o = wt;
      for (n = 0; n < i; n++)
        if (!((t = o.indexOf(e.charAt(n))) > 64)) {
          if (t < 0) return !1;
          r += 6;
        }
      return r % 8 == 0;
    },
    construct: function (e) {
      var t,
        n,
        r = e.replace(/[\r\n=]/g, ''),
        i = r.length,
        o = wt,
        s = 0,
        a = [];
      for (t = 0; t < i; t++)
        t % 4 == 0 &&
          t &&
          (a.push((s >> 16) & 255), a.push((s >> 8) & 255), a.push(255 & s)),
          (s = (s << 6) | o.indexOf(r.charAt(t)));
      return (
        0 === (n = (i % 4) * 6)
          ? (a.push((s >> 16) & 255), a.push((s >> 8) & 255), a.push(255 & s))
          : 18 === n
          ? (a.push((s >> 10) & 255), a.push((s >> 2) & 255))
          : 12 === n && a.push((s >> 4) & 255),
        new Uint8Array(a)
      );
    },
    predicate: function (e) {
      return '[object Uint8Array]' === Object.prototype.toString.call(e);
    },
    represent: function (e) {
      var t,
        n,
        r = '',
        i = 0,
        o = e.length,
        s = wt;
      for (t = 0; t < o; t++)
        t % 3 == 0 &&
          t &&
          ((r += s[(i >> 18) & 63]),
          (r += s[(i >> 12) & 63]),
          (r += s[(i >> 6) & 63]),
          (r += s[63 & i])),
          (i = (i << 8) + e[t]);
      return (
        0 === (n = o % 3)
          ? ((r += s[(i >> 18) & 63]),
            (r += s[(i >> 12) & 63]),
            (r += s[(i >> 6) & 63]),
            (r += s[63 & i]))
          : 2 === n
          ? ((r += s[(i >> 10) & 63]),
            (r += s[(i >> 4) & 63]),
            (r += s[(i << 2) & 63]),
            (r += s[64]))
          : 1 === n &&
            ((r += s[(i >> 2) & 63]),
            (r += s[(i << 4) & 63]),
            (r += s[64]),
            (r += s[64])),
        r
      );
    }
  }),
  kt = Ve,
  Ct = Object.prototype.hasOwnProperty,
  St = Object.prototype.toString;
var _t = new kt('tag:yaml.org,2002:omap', {
    kind: 'sequence',
    resolve: function (e) {
      if (null === e) return !0;
      var t,
        n,
        r,
        i,
        o,
        s = [],
        a = e;
      for (t = 0, n = a.length; t < n; t += 1) {
        if (((r = a[t]), (o = !1), '[object Object]' !== St.call(r))) return !1;
        for (i in r)
          if (Ct.call(r, i)) {
            if (o) return !1;
            o = !0;
          }
        if (!o) return !1;
        if (-1 !== s.indexOf(i)) return !1;
        s.push(i);
      }
      return !0;
    },
    construct: function (e) {
      return null !== e ? e : [];
    }
  }),
  Ot = Ve,
  Et = Object.prototype.toString;
var At = new Ot('tag:yaml.org,2002:pairs', {
    kind: 'sequence',
    resolve: function (e) {
      if (null === e) return !0;
      var t,
        n,
        r,
        i,
        o,
        s = e;
      for (o = new Array(s.length), t = 0, n = s.length; t < n; t += 1) {
        if (((r = s[t]), '[object Object]' !== Et.call(r))) return !1;
        if (1 !== (i = Object.keys(r)).length) return !1;
        o[t] = [i[0], r[i[0]]];
      }
      return !0;
    },
    construct: function (e) {
      if (null === e) return [];
      var t,
        n,
        r,
        i,
        o,
        s = e;
      for (o = new Array(s.length), t = 0, n = s.length; t < n; t += 1)
        (r = s[t]), (i = Object.keys(r)), (o[t] = [i[0], r[i[0]]]);
      return o;
    }
  }),
  jt = Ve,
  It = Object.prototype.hasOwnProperty;
var Lt = new jt('tag:yaml.org,2002:set', {
    kind: 'mapping',
    resolve: function (e) {
      if (null === e) return !0;
      var t,
        n = e;
      for (t in n) if (It.call(n, t) && null !== n[t]) return !1;
      return !0;
    },
    construct: function (e) {
      return null !== e ? e : {};
    }
  }),
  Mt = We.exports.extend({ implicit: [bt, vt], explicit: [xt, _t, At, Lt] }),
  Tt = Re,
  Rt = De,
  Nt = qe,
  Ft = Mt,
  Pt = Object.prototype.hasOwnProperty,
  Dt = 1,
  Ut = 2,
  $t = 3,
  Bt = 4,
  qt = 1,
  Wt = 2,
  Gt = 3,
  Yt =
    /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
  zt = /[\x85\u2028\u2029]/,
  Vt = /[,\[\]\{\}]/,
  Jt = /^(?:!|!!|![a-z\-]+!)$/i,
  Kt =
    /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;
function Ht(e) {
  return Object.prototype.toString.call(e);
}
function Xt(e) {
  return 10 === e || 13 === e;
}
function Zt(e) {
  return 9 === e || 32 === e;
}
function Qt(e) {
  return 9 === e || 32 === e || 10 === e || 13 === e;
}
function en(e) {
  return 44 === e || 91 === e || 93 === e || 123 === e || 125 === e;
}
function tn(e) {
  var t;
  return 48 <= e && e <= 57
    ? e - 48
    : 97 <= (t = 32 | e) && t <= 102
    ? t - 97 + 10
    : -1;
}
function nn(e) {
  return 48 === e
    ? '\0'
    : 97 === e
    ? ''
    : 98 === e
    ? '\b'
    : 116 === e || 9 === e
    ? '\t'
    : 110 === e
    ? '\n'
    : 118 === e
    ? '\v'
    : 102 === e
    ? '\f'
    : 114 === e
    ? '\r'
    : 101 === e
    ? ''
    : 32 === e
    ? ' '
    : 34 === e
    ? '"'
    : 47 === e
    ? '/'
    : 92 === e
    ? '\\'
    : 78 === e
    ? ''
    : 95 === e
    ? ' '
    : 76 === e
    ? '\u2028'
    : 80 === e
    ? '\u2029'
    : '';
}
function rn(e) {
  return e <= 65535
    ? String.fromCharCode(e)
    : String.fromCharCode(
        55296 + ((e - 65536) >> 10),
        56320 + ((e - 65536) & 1023)
      );
}
for (var on = new Array(256), sn = new Array(256), an = 0; an < 256; an++)
  (on[an] = nn(an) ? 1 : 0), (sn[an] = nn(an));
function ln(e, t) {
  (this.input = e),
    (this.filename = t.filename || null),
    (this.schema = t.schema || Ft),
    (this.onWarning = t.onWarning || null),
    (this.legacy = t.legacy || !1),
    (this.json = t.json || !1),
    (this.listener = t.listener || null),
    (this.implicitTypes = this.schema.compiledImplicit),
    (this.typeMap = this.schema.compiledTypeMap),
    (this.length = e.length),
    (this.position = 0),
    (this.line = 0),
    (this.lineStart = 0),
    (this.lineIndent = 0),
    (this.firstTabInLine = -1),
    (this.documents = []);
}
function cn(e, t) {
  var n = {
    name: e.filename,
    buffer: e.input.slice(0, -1),
    position: e.position,
    line: e.line,
    column: e.position - e.lineStart
  };
  return (n.snippet = Nt(n)), new Rt(t, n);
}
function un(e, t) {
  throw cn(e, t);
}
function hn(e, t) {
  e.onWarning && e.onWarning.call(null, cn(e, t));
}
var fn = {
  YAML: function (e, t, n) {
    var r, i, o;
    null !== e.version && un(e, 'duplication of %YAML directive'),
      1 !== n.length && un(e, 'YAML directive accepts exactly one argument'),
      null === (r = /^([0-9]+)\.([0-9]+)$/.exec(n[0])) &&
        un(e, 'ill-formed argument of the YAML directive'),
      (i = parseInt(r[1], 10)),
      (o = parseInt(r[2], 10)),
      1 !== i && un(e, 'unacceptable YAML version of the document'),
      (e.version = n[0]),
      (e.checkLineBreaks = o < 2),
      1 !== o && 2 !== o && hn(e, 'unsupported YAML version of the document');
  },
  TAG: function (e, t, n) {
    var r, i;
    2 !== n.length && un(e, 'TAG directive accepts exactly two arguments'),
      (r = n[0]),
      (i = n[1]),
      Jt.test(r) ||
        un(e, 'ill-formed tag handle (first argument) of the TAG directive'),
      Pt.call(e.tagMap, r) &&
        un(
          e,
          'there is a previously declared suffix for "' + r + '" tag handle'
        ),
      Kt.test(i) ||
        un(e, 'ill-formed tag prefix (second argument) of the TAG directive');
    try {
      i = decodeURIComponent(i);
    } catch (t) {
      un(e, 'tag prefix is malformed: ' + i);
    }
    e.tagMap[r] = i;
  }
};
function pn(e, t, n, r) {
  var i, o, s, a;
  if (t < n) {
    if (((a = e.input.slice(t, n)), r))
      for (i = 0, o = a.length; i < o; i += 1)
        9 === (s = a.charCodeAt(i)) ||
          (32 <= s && s <= 1114111) ||
          un(e, 'expected valid JSON character');
    else Yt.test(a) && un(e, 'the stream contains non-printable characters');
    e.result += a;
  }
}
function dn(e, t, n, r) {
  var i, o, s, a;
  for (
    Tt.isObject(n) ||
      un(
        e,
        'cannot merge mappings; the provided source object is unacceptable'
      ),
      s = 0,
      a = (i = Object.keys(n)).length;
    s < a;
    s += 1
  )
    (o = i[s]), Pt.call(t, o) || ((t[o] = n[o]), (r[o] = !0));
}
function gn(e, t, n, r, i, o, s, a, l) {
  var c, u;
  if (Array.isArray(i))
    for (c = 0, u = (i = Array.prototype.slice.call(i)).length; c < u; c += 1)
      Array.isArray(i[c]) &&
        un(e, 'nested arrays are not supported inside keys'),
        'object' == typeof i &&
          '[object Object]' === Ht(i[c]) &&
          (i[c] = '[object Object]');
  if (
    ('object' == typeof i &&
      '[object Object]' === Ht(i) &&
      (i = '[object Object]'),
    (i = String(i)),
    null === t && (t = {}),
    'tag:yaml.org,2002:merge' === r)
  )
    if (Array.isArray(o))
      for (c = 0, u = o.length; c < u; c += 1) dn(e, t, o[c], n);
    else dn(e, t, o, n);
  else
    e.json ||
      Pt.call(n, i) ||
      !Pt.call(t, i) ||
      ((e.line = s || e.line),
      (e.lineStart = a || e.lineStart),
      (e.position = l || e.position),
      un(e, 'duplicated mapping key')),
      '__proto__' === i
        ? Object.defineProperty(t, i, {
            configurable: !0,
            enumerable: !0,
            writable: !0,
            value: o
          })
        : (t[i] = o),
      delete n[i];
  return t;
}
function mn(e) {
  var t;
  10 === (t = e.input.charCodeAt(e.position))
    ? e.position++
    : 13 === t
    ? (e.position++, 10 === e.input.charCodeAt(e.position) && e.position++)
    : un(e, 'a line break is expected'),
    (e.line += 1),
    (e.lineStart = e.position),
    (e.firstTabInLine = -1);
}
function yn(e, t, n) {
  for (var r = 0, i = e.input.charCodeAt(e.position); 0 !== i; ) {
    for (; Zt(i); )
      9 === i && -1 === e.firstTabInLine && (e.firstTabInLine = e.position),
        (i = e.input.charCodeAt(++e.position));
    if (t && 35 === i)
      do {
        i = e.input.charCodeAt(++e.position);
      } while (10 !== i && 13 !== i && 0 !== i);
    if (!Xt(i)) break;
    for (
      mn(e), i = e.input.charCodeAt(e.position), r++, e.lineIndent = 0;
      32 === i;

    )
      e.lineIndent++, (i = e.input.charCodeAt(++e.position));
  }
  return (
    -1 !== n && 0 !== r && e.lineIndent < n && hn(e, 'deficient indentation'), r
  );
}
function bn(e) {
  var t,
    n = e.position;
  return !(
    (45 !== (t = e.input.charCodeAt(n)) && 46 !== t) ||
    t !== e.input.charCodeAt(n + 1) ||
    t !== e.input.charCodeAt(n + 2) ||
    ((n += 3), 0 !== (t = e.input.charCodeAt(n)) && !Qt(t))
  );
}
function vn(e, t) {
  1 === t ? (e.result += ' ') : t > 1 && (e.result += Tt.repeat('\n', t - 1));
}
function wn(e, t) {
  var n,
    r,
    i = e.tag,
    o = e.anchor,
    s = [],
    a = !1;
  if (-1 !== e.firstTabInLine) return !1;
  for (
    null !== e.anchor && (e.anchorMap[e.anchor] = s),
      r = e.input.charCodeAt(e.position);
    0 !== r &&
    (-1 !== e.firstTabInLine &&
      ((e.position = e.firstTabInLine),
      un(e, 'tab characters must not be used in indentation')),
    45 === r) &&
    Qt(e.input.charCodeAt(e.position + 1));

  )
    if (((a = !0), e.position++, yn(e, !0, -1) && e.lineIndent <= t))
      s.push(null), (r = e.input.charCodeAt(e.position));
    else if (
      ((n = e.line),
      Cn(e, t, $t, !1, !0),
      s.push(e.result),
      yn(e, !0, -1),
      (r = e.input.charCodeAt(e.position)),
      (e.line === n || e.lineIndent > t) && 0 !== r)
    )
      un(e, 'bad indentation of a sequence entry');
    else if (e.lineIndent < t) break;
  return (
    !!a &&
    ((e.tag = i), (e.anchor = o), (e.kind = 'sequence'), (e.result = s), !0)
  );
}
function xn(e) {
  var t,
    n,
    r,
    i,
    o = !1,
    s = !1;
  if (33 !== (i = e.input.charCodeAt(e.position))) return !1;
  if (
    (null !== e.tag && un(e, 'duplication of a tag property'),
    60 === (i = e.input.charCodeAt(++e.position))
      ? ((o = !0), (i = e.input.charCodeAt(++e.position)))
      : 33 === i
      ? ((s = !0), (n = '!!'), (i = e.input.charCodeAt(++e.position)))
      : (n = '!'),
    (t = e.position),
    o)
  ) {
    do {
      i = e.input.charCodeAt(++e.position);
    } while (0 !== i && 62 !== i);
    e.position < e.length
      ? ((r = e.input.slice(t, e.position)),
        (i = e.input.charCodeAt(++e.position)))
      : un(e, 'unexpected end of the stream within a verbatim tag');
  } else {
    for (; 0 !== i && !Qt(i); )
      33 === i &&
        (s
          ? un(e, 'tag suffix cannot contain exclamation marks')
          : ((n = e.input.slice(t - 1, e.position + 1)),
            Jt.test(n) ||
              un(e, 'named tag handle cannot contain such characters'),
            (s = !0),
            (t = e.position + 1))),
        (i = e.input.charCodeAt(++e.position));
    (r = e.input.slice(t, e.position)),
      Vt.test(r) &&
        un(e, 'tag suffix cannot contain flow indicator characters');
  }
  r && !Kt.test(r) && un(e, 'tag name cannot contain such characters: ' + r);
  try {
    r = decodeURIComponent(r);
  } catch (t) {
    un(e, 'tag name is malformed: ' + r);
  }
  return (
    o
      ? (e.tag = r)
      : Pt.call(e.tagMap, n)
      ? (e.tag = e.tagMap[n] + r)
      : '!' === n
      ? (e.tag = '!' + r)
      : '!!' === n
      ? (e.tag = 'tag:yaml.org,2002:' + r)
      : un(e, 'undeclared tag handle "' + n + '"'),
    !0
  );
}
function kn(e) {
  var t, n;
  if (38 !== (n = e.input.charCodeAt(e.position))) return !1;
  for (
    null !== e.anchor && un(e, 'duplication of an anchor property'),
      n = e.input.charCodeAt(++e.position),
      t = e.position;
    0 !== n && !Qt(n) && !en(n);

  )
    n = e.input.charCodeAt(++e.position);
  return (
    e.position === t &&
      un(e, 'name of an anchor node must contain at least one character'),
    (e.anchor = e.input.slice(t, e.position)),
    !0
  );
}
function Cn(e, t, n, r, i) {
  var o,
    s,
    a,
    l,
    c,
    u,
    h,
    f,
    p,
    d = 1,
    g = !1,
    m = !1;
  if (
    (null !== e.listener && e.listener('open', e),
    (e.tag = null),
    (e.anchor = null),
    (e.kind = null),
    (e.result = null),
    (o = s = a = Bt === n || $t === n),
    r &&
      yn(e, !0, -1) &&
      ((g = !0),
      e.lineIndent > t
        ? (d = 1)
        : e.lineIndent === t
        ? (d = 0)
        : e.lineIndent < t && (d = -1)),
    1 === d)
  )
    for (; xn(e) || kn(e); )
      yn(e, !0, -1)
        ? ((g = !0),
          (a = o),
          e.lineIndent > t
            ? (d = 1)
            : e.lineIndent === t
            ? (d = 0)
            : e.lineIndent < t && (d = -1))
        : (a = !1);
  if (
    (a && (a = g || i),
    (1 !== d && Bt !== n) ||
      ((f = Dt === n || Ut === n ? t : t + 1),
      (p = e.position - e.lineStart),
      1 === d
        ? (a &&
            (wn(e, p) ||
              (function (e, t, n) {
                var r,
                  i,
                  o,
                  s,
                  a,
                  l,
                  c,
                  u = e.tag,
                  h = e.anchor,
                  f = {},
                  p = Object.create(null),
                  d = null,
                  g = null,
                  m = null,
                  y = !1,
                  b = !1;
                if (-1 !== e.firstTabInLine) return !1;
                for (
                  null !== e.anchor && (e.anchorMap[e.anchor] = f),
                    c = e.input.charCodeAt(e.position);
                  0 !== c;

                ) {
                  if (
                    (y ||
                      -1 === e.firstTabInLine ||
                      ((e.position = e.firstTabInLine),
                      un(e, 'tab characters must not be used in indentation')),
                    (r = e.input.charCodeAt(e.position + 1)),
                    (o = e.line),
                    (63 !== c && 58 !== c) || !Qt(r))
                  ) {
                    if (
                      ((s = e.line),
                      (a = e.lineStart),
                      (l = e.position),
                      !Cn(e, n, Ut, !1, !0))
                    )
                      break;
                    if (e.line === o) {
                      for (c = e.input.charCodeAt(e.position); Zt(c); )
                        c = e.input.charCodeAt(++e.position);
                      if (58 === c)
                        Qt((c = e.input.charCodeAt(++e.position))) ||
                          un(
                            e,
                            'a whitespace character is expected after the key-value separator within a block mapping'
                          ),
                          y &&
                            (gn(e, f, p, d, g, null, s, a, l),
                            (d = g = m = null)),
                          (b = !0),
                          (y = !1),
                          (i = !1),
                          (d = e.tag),
                          (g = e.result);
                      else {
                        if (!b) return (e.tag = u), (e.anchor = h), !0;
                        un(
                          e,
                          'can not read an implicit mapping pair; a colon is missed'
                        );
                      }
                    } else {
                      if (!b) return (e.tag = u), (e.anchor = h), !0;
                      un(
                        e,
                        'can not read a block mapping entry; a multiline key may not be an implicit key'
                      );
                    }
                  } else
                    63 === c
                      ? (y &&
                          (gn(e, f, p, d, g, null, s, a, l),
                          (d = g = m = null)),
                        (b = !0),
                        (y = !0),
                        (i = !0))
                      : y
                      ? ((y = !1), (i = !0))
                      : un(
                          e,
                          'incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line'
                        ),
                      (e.position += 1),
                      (c = r);
                  if (
                    ((e.line === o || e.lineIndent > t) &&
                      (y && ((s = e.line), (a = e.lineStart), (l = e.position)),
                      Cn(e, t, Bt, !0, i) &&
                        (y ? (g = e.result) : (m = e.result)),
                      y || (gn(e, f, p, d, g, m, s, a, l), (d = g = m = null)),
                      yn(e, !0, -1),
                      (c = e.input.charCodeAt(e.position))),
                    (e.line === o || e.lineIndent > t) && 0 !== c)
                  )
                    un(e, 'bad indentation of a mapping entry');
                  else if (e.lineIndent < t) break;
                }
                return (
                  y && gn(e, f, p, d, g, null, s, a, l),
                  b &&
                    ((e.tag = u),
                    (e.anchor = h),
                    (e.kind = 'mapping'),
                    (e.result = f)),
                  b
                );
              })(e, p, f))) ||
          (function (e, t) {
            var n,
              r,
              i,
              o,
              s,
              a,
              l,
              c,
              u,
              h,
              f,
              p,
              d = !0,
              g = e.tag,
              m = e.anchor,
              y = Object.create(null);
            if (91 === (p = e.input.charCodeAt(e.position)))
              (s = 93), (c = !1), (o = []);
            else {
              if (123 !== p) return !1;
              (s = 125), (c = !0), (o = {});
            }
            for (
              null !== e.anchor && (e.anchorMap[e.anchor] = o),
                p = e.input.charCodeAt(++e.position);
              0 !== p;

            ) {
              if ((yn(e, !0, t), (p = e.input.charCodeAt(e.position)) === s))
                return (
                  e.position++,
                  (e.tag = g),
                  (e.anchor = m),
                  (e.kind = c ? 'mapping' : 'sequence'),
                  (e.result = o),
                  !0
                );
              d
                ? 44 === p && un(e, "expected the node content, but found ','")
                : un(e, 'missed comma between flow collection entries'),
                (f = null),
                (a = l = !1),
                63 === p &&
                  Qt(e.input.charCodeAt(e.position + 1)) &&
                  ((a = l = !0), e.position++, yn(e, !0, t)),
                (n = e.line),
                (r = e.lineStart),
                (i = e.position),
                Cn(e, t, Dt, !1, !0),
                (h = e.tag),
                (u = e.result),
                yn(e, !0, t),
                (p = e.input.charCodeAt(e.position)),
                (!l && e.line !== n) ||
                  58 !== p ||
                  ((a = !0),
                  (p = e.input.charCodeAt(++e.position)),
                  yn(e, !0, t),
                  Cn(e, t, Dt, !1, !0),
                  (f = e.result)),
                c
                  ? gn(e, o, y, h, u, f, n, r, i)
                  : a
                  ? o.push(gn(e, null, y, h, u, f, n, r, i))
                  : o.push(u),
                yn(e, !0, t),
                44 === (p = e.input.charCodeAt(e.position))
                  ? ((d = !0), (p = e.input.charCodeAt(++e.position)))
                  : (d = !1);
            }
            un(e, 'unexpected end of the stream within a flow collection');
          })(e, f)
          ? (m = !0)
          : ((s &&
              (function (e, t) {
                var n,
                  r,
                  i,
                  o,
                  s,
                  a = qt,
                  l = !1,
                  c = !1,
                  u = t,
                  h = 0,
                  f = !1;
                if (124 === (o = e.input.charCodeAt(e.position))) r = !1;
                else {
                  if (62 !== o) return !1;
                  r = !0;
                }
                for (e.kind = 'scalar', e.result = ''; 0 !== o; )
                  if (43 === (o = e.input.charCodeAt(++e.position)) || 45 === o)
                    qt === a
                      ? (a = 43 === o ? Gt : Wt)
                      : un(e, 'repeat of a chomping mode identifier');
                  else {
                    if (!((i = 48 <= (s = o) && s <= 57 ? s - 48 : -1) >= 0))
                      break;
                    0 === i
                      ? un(
                          e,
                          'bad explicit indentation width of a block scalar; it cannot be less than one'
                        )
                      : c
                      ? un(e, 'repeat of an indentation width identifier')
                      : ((u = t + i - 1), (c = !0));
                  }
                if (Zt(o)) {
                  do {
                    o = e.input.charCodeAt(++e.position);
                  } while (Zt(o));
                  if (35 === o)
                    do {
                      o = e.input.charCodeAt(++e.position);
                    } while (!Xt(o) && 0 !== o);
                }
                for (; 0 !== o; ) {
                  for (
                    mn(e), e.lineIndent = 0, o = e.input.charCodeAt(e.position);
                    (!c || e.lineIndent < u) && 32 === o;

                  )
                    e.lineIndent++, (o = e.input.charCodeAt(++e.position));
                  if ((!c && e.lineIndent > u && (u = e.lineIndent), Xt(o)))
                    h++;
                  else {
                    if (e.lineIndent < u) {
                      a === Gt
                        ? (e.result += Tt.repeat('\n', l ? 1 + h : h))
                        : a === qt && l && (e.result += '\n');
                      break;
                    }
                    for (
                      r
                        ? Zt(o)
                          ? ((f = !0),
                            (e.result += Tt.repeat('\n', l ? 1 + h : h)))
                          : f
                          ? ((f = !1), (e.result += Tt.repeat('\n', h + 1)))
                          : 0 === h
                          ? l && (e.result += ' ')
                          : (e.result += Tt.repeat('\n', h))
                        : (e.result += Tt.repeat('\n', l ? 1 + h : h)),
                        l = !0,
                        c = !0,
                        h = 0,
                        n = e.position;
                      !Xt(o) && 0 !== o;

                    )
                      o = e.input.charCodeAt(++e.position);
                    pn(e, n, e.position, !1);
                  }
                }
                return !0;
              })(e, f)) ||
            (function (e, t) {
              var n, r, i;
              if (39 !== (n = e.input.charCodeAt(e.position))) return !1;
              for (
                e.kind = 'scalar',
                  e.result = '',
                  e.position++,
                  r = i = e.position;
                0 !== (n = e.input.charCodeAt(e.position));

              )
                if (39 === n) {
                  if (
                    (pn(e, r, e.position, !0),
                    39 !== (n = e.input.charCodeAt(++e.position)))
                  )
                    return !0;
                  (r = e.position), e.position++, (i = e.position);
                } else
                  Xt(n)
                    ? (pn(e, r, i, !0),
                      vn(e, yn(e, !1, t)),
                      (r = i = e.position))
                    : e.position === e.lineStart && bn(e)
                    ? un(
                        e,
                        'unexpected end of the document within a single quoted scalar'
                      )
                    : (e.position++, (i = e.position));
              un(
                e,
                'unexpected end of the stream within a single quoted scalar'
              );
            })(e, f) ||
            (function (e, t) {
              var n, r, i, o, s, a, l;
              if (34 !== (a = e.input.charCodeAt(e.position))) return !1;
              for (
                e.kind = 'scalar',
                  e.result = '',
                  e.position++,
                  n = r = e.position;
                0 !== (a = e.input.charCodeAt(e.position));

              ) {
                if (34 === a) return pn(e, n, e.position, !0), e.position++, !0;
                if (92 === a) {
                  if (
                    (pn(e, n, e.position, !0),
                    Xt((a = e.input.charCodeAt(++e.position))))
                  )
                    yn(e, !1, t);
                  else if (a < 256 && on[a]) (e.result += sn[a]), e.position++;
                  else if (
                    (s =
                      120 === (l = a) ? 2 : 117 === l ? 4 : 85 === l ? 8 : 0) >
                    0
                  ) {
                    for (i = s, o = 0; i > 0; i--)
                      (s = tn((a = e.input.charCodeAt(++e.position)))) >= 0
                        ? (o = (o << 4) + s)
                        : un(e, 'expected hexadecimal character');
                    (e.result += rn(o)), e.position++;
                  } else un(e, 'unknown escape sequence');
                  n = r = e.position;
                } else
                  Xt(a)
                    ? (pn(e, n, r, !0),
                      vn(e, yn(e, !1, t)),
                      (n = r = e.position))
                    : e.position === e.lineStart && bn(e)
                    ? un(
                        e,
                        'unexpected end of the document within a double quoted scalar'
                      )
                    : (e.position++, (r = e.position));
              }
              un(
                e,
                'unexpected end of the stream within a double quoted scalar'
              );
            })(e, f)
              ? (m = !0)
              : !(function (e) {
                  var t, n, r;
                  if (42 !== (r = e.input.charCodeAt(e.position))) return !1;
                  for (
                    r = e.input.charCodeAt(++e.position), t = e.position;
                    0 !== r && !Qt(r) && !en(r);

                  )
                    r = e.input.charCodeAt(++e.position);
                  return (
                    e.position === t &&
                      un(
                        e,
                        'name of an alias node must contain at least one character'
                      ),
                    (n = e.input.slice(t, e.position)),
                    Pt.call(e.anchorMap, n) ||
                      un(e, 'unidentified alias "' + n + '"'),
                    (e.result = e.anchorMap[n]),
                    yn(e, !0, -1),
                    !0
                  );
                })(e)
              ? (function (e, t, n) {
                  var r,
                    i,
                    o,
                    s,
                    a,
                    l,
                    c,
                    u,
                    h = e.kind,
                    f = e.result;
                  if (
                    Qt((u = e.input.charCodeAt(e.position))) ||
                    en(u) ||
                    35 === u ||
                    38 === u ||
                    42 === u ||
                    33 === u ||
                    124 === u ||
                    62 === u ||
                    39 === u ||
                    34 === u ||
                    37 === u ||
                    64 === u ||
                    96 === u
                  )
                    return !1;
                  if (
                    (63 === u || 45 === u) &&
                    (Qt((r = e.input.charCodeAt(e.position + 1))) ||
                      (n && en(r)))
                  )
                    return !1;
                  for (
                    e.kind = 'scalar',
                      e.result = '',
                      i = o = e.position,
                      s = !1;
                    0 !== u;

                  ) {
                    if (58 === u) {
                      if (
                        Qt((r = e.input.charCodeAt(e.position + 1))) ||
                        (n && en(r))
                      )
                        break;
                    } else if (35 === u) {
                      if (Qt(e.input.charCodeAt(e.position - 1))) break;
                    } else {
                      if ((e.position === e.lineStart && bn(e)) || (n && en(u)))
                        break;
                      if (Xt(u)) {
                        if (
                          ((a = e.line),
                          (l = e.lineStart),
                          (c = e.lineIndent),
                          yn(e, !1, -1),
                          e.lineIndent >= t)
                        ) {
                          (s = !0), (u = e.input.charCodeAt(e.position));
                          continue;
                        }
                        (e.position = o),
                          (e.line = a),
                          (e.lineStart = l),
                          (e.lineIndent = c);
                        break;
                      }
                    }
                    s &&
                      (pn(e, i, o, !1),
                      vn(e, e.line - a),
                      (i = o = e.position),
                      (s = !1)),
                      Zt(u) || (o = e.position + 1),
                      (u = e.input.charCodeAt(++e.position));
                  }
                  return (
                    pn(e, i, o, !1),
                    !!e.result || ((e.kind = h), (e.result = f), !1)
                  );
                })(e, f, Dt === n) &&
                ((m = !0), null === e.tag && (e.tag = '?'))
              : ((m = !0),
                (null === e.tag && null === e.anchor) ||
                  un(e, 'alias node should not have any properties')),
            null !== e.anchor && (e.anchorMap[e.anchor] = e.result))
        : 0 === d && (m = a && wn(e, p))),
    null === e.tag)
  )
    null !== e.anchor && (e.anchorMap[e.anchor] = e.result);
  else if ('?' === e.tag) {
    for (
      null !== e.result &&
        'scalar' !== e.kind &&
        un(
          e,
          'unacceptable node kind for !<?> tag; it should be "scalar", not "' +
            e.kind +
            '"'
        ),
        l = 0,
        c = e.implicitTypes.length;
      l < c;
      l += 1
    )
      if ((h = e.implicitTypes[l]).resolve(e.result)) {
        (e.result = h.construct(e.result)),
          (e.tag = h.tag),
          null !== e.anchor && (e.anchorMap[e.anchor] = e.result);
        break;
      }
  } else if ('!' !== e.tag) {
    if (Pt.call(e.typeMap[e.kind || 'fallback'], e.tag))
      h = e.typeMap[e.kind || 'fallback'][e.tag];
    else
      for (
        h = null, l = 0, c = (u = e.typeMap.multi[e.kind || 'fallback']).length;
        l < c;
        l += 1
      )
        if (e.tag.slice(0, u[l].tag.length) === u[l].tag) {
          h = u[l];
          break;
        }
    h || un(e, 'unknown tag !<' + e.tag + '>'),
      null !== e.result &&
        h.kind !== e.kind &&
        un(
          e,
          'unacceptable node kind for !<' +
            e.tag +
            '> tag; it should be "' +
            h.kind +
            '", not "' +
            e.kind +
            '"'
        ),
      h.resolve(e.result, e.tag)
        ? ((e.result = h.construct(e.result, e.tag)),
          null !== e.anchor && (e.anchorMap[e.anchor] = e.result))
        : un(e, 'cannot resolve a node with !<' + e.tag + '> explicit tag');
  }
  return (
    null !== e.listener && e.listener('close', e),
    null !== e.tag || null !== e.anchor || m
  );
}
function Sn(e) {
  var t,
    n,
    r,
    i,
    o = e.position,
    s = !1;
  for (
    e.version = null,
      e.checkLineBreaks = e.legacy,
      e.tagMap = Object.create(null),
      e.anchorMap = Object.create(null);
    0 !== (i = e.input.charCodeAt(e.position)) &&
    (yn(e, !0, -1),
    (i = e.input.charCodeAt(e.position)),
    !(e.lineIndent > 0 || 37 !== i));

  ) {
    for (
      s = !0, i = e.input.charCodeAt(++e.position), t = e.position;
      0 !== i && !Qt(i);

    )
      i = e.input.charCodeAt(++e.position);
    for (
      r = [],
        (n = e.input.slice(t, e.position)).length < 1 &&
          un(e, 'directive name must not be less than one character in length');
      0 !== i;

    ) {
      for (; Zt(i); ) i = e.input.charCodeAt(++e.position);
      if (35 === i) {
        do {
          i = e.input.charCodeAt(++e.position);
        } while (0 !== i && !Xt(i));
        break;
      }
      if (Xt(i)) break;
      for (t = e.position; 0 !== i && !Qt(i); )
        i = e.input.charCodeAt(++e.position);
      r.push(e.input.slice(t, e.position));
    }
    0 !== i && mn(e),
      Pt.call(fn, n)
        ? fn[n](e, n, r)
        : hn(e, 'unknown document directive "' + n + '"');
  }
  yn(e, !0, -1),
    0 === e.lineIndent &&
    45 === e.input.charCodeAt(e.position) &&
    45 === e.input.charCodeAt(e.position + 1) &&
    45 === e.input.charCodeAt(e.position + 2)
      ? ((e.position += 3), yn(e, !0, -1))
      : s && un(e, 'directives end mark is expected'),
    Cn(e, e.lineIndent - 1, Bt, !1, !0),
    yn(e, !0, -1),
    e.checkLineBreaks &&
      zt.test(e.input.slice(o, e.position)) &&
      hn(e, 'non-ASCII line breaks are interpreted as content'),
    e.documents.push(e.result),
    e.position === e.lineStart && bn(e)
      ? 46 === e.input.charCodeAt(e.position) &&
        ((e.position += 3), yn(e, !0, -1))
      : e.position < e.length - 1 &&
        un(e, 'end of the stream or a document separator is expected');
}
function _n(e, t) {
  (t = t || {}),
    0 !== (e = String(e)).length &&
      (10 !== e.charCodeAt(e.length - 1) &&
        13 !== e.charCodeAt(e.length - 1) &&
        (e += '\n'),
      65279 === e.charCodeAt(0) && (e = e.slice(1)));
  var n = new ln(e, t),
    r = e.indexOf('\0');
  for (
    -1 !== r && ((n.position = r), un(n, 'null byte is not allowed in input')),
      n.input += '\0';
    32 === n.input.charCodeAt(n.position);

  )
    (n.lineIndent += 1), (n.position += 1);
  for (; n.position < n.length - 1; ) Sn(n);
  return n.documents;
}
(Te.loadAll = function (e, t, n) {
  null !== t && 'object' == typeof t && void 0 === n && ((n = t), (t = null));
  var r = _n(e, n);
  if ('function' != typeof t) return r;
  for (var i = 0, o = r.length; i < o; i += 1) t(r[i]);
}),
  (Te.load = function (e, t) {
    var n = _n(e, t);
    if (0 !== n.length) {
      if (1 === n.length) return n[0];
      throw new Rt('expected a single document in the stream, but found more');
    }
  });
var On = {},
  En = Re,
  An = De,
  jn = Mt,
  In = Object.prototype.toString,
  Ln = Object.prototype.hasOwnProperty,
  Mn = 65279,
  Tn = 9,
  Rn = 10,
  Nn = 13,
  Fn = 32,
  Pn = 33,
  Dn = 34,
  Un = 35,
  $n = 37,
  Bn = 38,
  qn = 39,
  Wn = 42,
  Gn = 44,
  Yn = 45,
  zn = 58,
  Vn = 61,
  Jn = 62,
  Kn = 63,
  Hn = 64,
  Xn = 91,
  Zn = 93,
  Qn = 96,
  er = 123,
  tr = 124,
  nr = 125,
  rr = {
    0: '\\0',
    7: '\\a',
    8: '\\b',
    9: '\\t',
    10: '\\n',
    11: '\\v',
    12: '\\f',
    13: '\\r',
    27: '\\e',
    34: '\\"',
    92: '\\\\',
    133: '\\N',
    160: '\\_',
    8232: '\\L',
    8233: '\\P'
  },
  ir = [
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
  ],
  or = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
function sr(e) {
  var t, n, r;
  if (((t = e.toString(16).toUpperCase()), e <= 255)) (n = 'x'), (r = 2);
  else if (e <= 65535) (n = 'u'), (r = 4);
  else {
    if (!(e <= 4294967295))
      throw new An(
        'code point within a string may not be greater than 0xFFFFFFFF'
      );
    (n = 'U'), (r = 8);
  }
  return '\\' + n + En.repeat('0', r - t.length) + t;
}
var ar = 1,
  lr = 2;
function cr(e) {
  (this.schema = e.schema || jn),
    (this.indent = Math.max(1, e.indent || 2)),
    (this.noArrayIndent = e.noArrayIndent || !1),
    (this.skipInvalid = e.skipInvalid || !1),
    (this.flowLevel = En.isNothing(e.flowLevel) ? -1 : e.flowLevel),
    (this.styleMap = (function (e, t) {
      var n, r, i, o, s, a, l;
      if (null === t) return {};
      for (n = {}, i = 0, o = (r = Object.keys(t)).length; i < o; i += 1)
        (s = r[i]),
          (a = String(t[s])),
          '!!' === s.slice(0, 2) && (s = 'tag:yaml.org,2002:' + s.slice(2)),
          (l = e.compiledTypeMap.fallback[s]) &&
            Ln.call(l.styleAliases, a) &&
            (a = l.styleAliases[a]),
          (n[s] = a);
      return n;
    })(this.schema, e.styles || null)),
    (this.sortKeys = e.sortKeys || !1),
    (this.lineWidth = e.lineWidth || 80),
    (this.noRefs = e.noRefs || !1),
    (this.noCompatMode = e.noCompatMode || !1),
    (this.condenseFlow = e.condenseFlow || !1),
    (this.quotingType = '"' === e.quotingType ? lr : ar),
    (this.forceQuotes = e.forceQuotes || !1),
    (this.replacer = 'function' == typeof e.replacer ? e.replacer : null),
    (this.implicitTypes = this.schema.compiledImplicit),
    (this.explicitTypes = this.schema.compiledExplicit),
    (this.tag = null),
    (this.result = ''),
    (this.duplicates = []),
    (this.usedDuplicates = null);
}
function ur(e, t) {
  for (
    var n, r = En.repeat(' ', t), i = 0, o = -1, s = '', a = e.length;
    i < a;

  )
    -1 === (o = e.indexOf('\n', i))
      ? ((n = e.slice(i)), (i = a))
      : ((n = e.slice(i, o + 1)), (i = o + 1)),
      n.length && '\n' !== n && (s += r),
      (s += n);
  return s;
}
function hr(e, t) {
  return '\n' + En.repeat(' ', e.indent * t);
}
function fr(e) {
  return e === Fn || e === Tn;
}
function pr(e) {
  return (
    (32 <= e && e <= 126) ||
    (161 <= e && e <= 55295 && 8232 !== e && 8233 !== e) ||
    (57344 <= e && e <= 65533 && e !== Mn) ||
    (65536 <= e && e <= 1114111)
  );
}
function dr(e) {
  return pr(e) && e !== Mn && e !== Nn && e !== Rn;
}
function gr(e, t, n) {
  var r = dr(e),
    i = r && !fr(e);
  return (
    ((n ? r : r && e !== Gn && e !== Xn && e !== Zn && e !== er && e !== nr) &&
      e !== Un &&
      !(t === zn && !i)) ||
    (dr(t) && !fr(t) && e === Un) ||
    (t === zn && i)
  );
}
function mr(e, t) {
  var n,
    r = e.charCodeAt(t);
  return r >= 55296 &&
    r <= 56319 &&
    t + 1 < e.length &&
    (n = e.charCodeAt(t + 1)) >= 56320 &&
    n <= 57343
    ? 1024 * (r - 55296) + n - 56320 + 65536
    : r;
}
function yr(e) {
  return /^\n* /.test(e);
}
var br = 1,
  vr = 2,
  wr = 3,
  xr = 4,
  kr = 5;
function Cr(e, t, n, r, i, o, s, a) {
  var l,
    c,
    u = 0,
    h = null,
    f = !1,
    p = !1,
    d = -1 !== r,
    g = -1,
    m =
      pr((c = mr(e, 0))) &&
      c !== Mn &&
      !fr(c) &&
      c !== Yn &&
      c !== Kn &&
      c !== zn &&
      c !== Gn &&
      c !== Xn &&
      c !== Zn &&
      c !== er &&
      c !== nr &&
      c !== Un &&
      c !== Bn &&
      c !== Wn &&
      c !== Pn &&
      c !== tr &&
      c !== Vn &&
      c !== Jn &&
      c !== qn &&
      c !== Dn &&
      c !== $n &&
      c !== Hn &&
      c !== Qn &&
      (function (e) {
        return !fr(e) && e !== zn;
      })(mr(e, e.length - 1));
  if (t || s)
    for (l = 0; l < e.length; u >= 65536 ? (l += 2) : l++) {
      if (!pr((u = mr(e, l)))) return kr;
      (m = m && gr(u, h, a)), (h = u);
    }
  else {
    for (l = 0; l < e.length; u >= 65536 ? (l += 2) : l++) {
      if ((u = mr(e, l)) === Rn)
        (f = !0),
          d && ((p = p || (l - g - 1 > r && ' ' !== e[g + 1])), (g = l));
      else if (!pr(u)) return kr;
      (m = m && gr(u, h, a)), (h = u);
    }
    p = p || (d && l - g - 1 > r && ' ' !== e[g + 1]);
  }
  return f || p
    ? n > 9 && yr(e)
      ? kr
      : s
      ? o === lr
        ? kr
        : vr
      : p
      ? xr
      : wr
    : !m || s || i(e)
    ? o === lr
      ? kr
      : vr
    : br;
}
function Sr(e, t, n, r, i) {
  e.dump = (function () {
    if (0 === t.length) return e.quotingType === lr ? '""' : "''";
    if (!e.noCompatMode && (-1 !== ir.indexOf(t) || or.test(t)))
      return e.quotingType === lr ? '"' + t + '"' : "'" + t + "'";
    var o = e.indent * Math.max(1, n),
      s =
        -1 === e.lineWidth
          ? -1
          : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - o),
      a = r || (e.flowLevel > -1 && n >= e.flowLevel);
    switch (
      Cr(
        t,
        a,
        e.indent,
        s,
        function (t) {
          return (function (e, t) {
            var n, r;
            for (n = 0, r = e.implicitTypes.length; n < r; n += 1)
              if (e.implicitTypes[n].resolve(t)) return !0;
            return !1;
          })(e, t);
        },
        e.quotingType,
        e.forceQuotes && !r,
        i
      )
    ) {
      case br:
        return t;
      case vr:
        return "'" + t.replace(/'/g, "''") + "'";
      case wr:
        return '|' + _r(t, e.indent) + Or(ur(t, o));
      case xr:
        return (
          '>' +
          _r(t, e.indent) +
          Or(
            ur(
              (function (e, t) {
                var n,
                  r,
                  i = /(\n+)([^\n]*)/g,
                  o =
                    ((a = e.indexOf('\n')),
                    (a = -1 !== a ? a : e.length),
                    (i.lastIndex = a),
                    Er(e.slice(0, a), t)),
                  s = '\n' === e[0] || ' ' === e[0];
                var a;
                for (; (r = i.exec(e)); ) {
                  var l = r[1],
                    c = r[2];
                  (n = ' ' === c[0]),
                    (o += l + (s || n || '' === c ? '' : '\n') + Er(c, t)),
                    (s = n);
                }
                return o;
              })(t, s),
              o
            )
          )
        );
      case kr:
        return (
          '"' +
          (function (e) {
            for (
              var t, n = '', r = 0, i = 0;
              i < e.length;
              r >= 65536 ? (i += 2) : i++
            )
              (r = mr(e, i)),
                !(t = rr[r]) && pr(r)
                  ? ((n += e[i]), r >= 65536 && (n += e[i + 1]))
                  : (n += t || sr(r));
            return n;
          })(t) +
          '"'
        );
      default:
        throw new An('impossible error: invalid scalar style');
    }
  })();
}
function _r(e, t) {
  var n = yr(e) ? String(t) : '',
    r = '\n' === e[e.length - 1];
  return (
    n +
    (r && ('\n' === e[e.length - 2] || '\n' === e) ? '+' : r ? '' : '-') +
    '\n'
  );
}
function Or(e) {
  return '\n' === e[e.length - 1] ? e.slice(0, -1) : e;
}
function Er(e, t) {
  if ('' === e || ' ' === e[0]) return e;
  for (var n, r, i = / [^ ]/g, o = 0, s = 0, a = 0, l = ''; (n = i.exec(e)); )
    (a = n.index) - o > t &&
      ((r = s > o ? s : a), (l += '\n' + e.slice(o, r)), (o = r + 1)),
      (s = a);
  return (
    (l += '\n'),
    e.length - o > t && s > o
      ? (l += e.slice(o, s) + '\n' + e.slice(s + 1))
      : (l += e.slice(o)),
    l.slice(1)
  );
}
function Ar(e, t, n, r) {
  var i,
    o,
    s,
    a = '',
    l = e.tag;
  for (i = 0, o = n.length; i < o; i += 1)
    (s = n[i]),
      e.replacer && (s = e.replacer.call(n, String(i), s)),
      (Ir(e, t + 1, s, !0, !0, !1, !0) ||
        (void 0 === s && Ir(e, t + 1, null, !0, !0, !1, !0))) &&
        ((r && '' === a) || (a += hr(e, t)),
        e.dump && Rn === e.dump.charCodeAt(0) ? (a += '-') : (a += '- '),
        (a += e.dump));
  (e.tag = l), (e.dump = a || '[]');
}
function jr(e, t, n) {
  var r, i, o, s, a, l;
  for (
    o = 0, s = (i = n ? e.explicitTypes : e.implicitTypes).length;
    o < s;
    o += 1
  )
    if (
      ((a = i[o]).instanceOf || a.predicate) &&
      (!a.instanceOf || ('object' == typeof t && t instanceof a.instanceOf)) &&
      (!a.predicate || a.predicate(t))
    ) {
      if (
        (n
          ? a.multi && a.representName
            ? (e.tag = a.representName(t))
            : (e.tag = a.tag)
          : (e.tag = '?'),
        a.represent)
      ) {
        if (
          ((l = e.styleMap[a.tag] || a.defaultStyle),
          '[object Function]' === In.call(a.represent))
        )
          r = a.represent(t, l);
        else {
          if (!Ln.call(a.represent, l))
            throw new An(
              '!<' + a.tag + '> tag resolver accepts not "' + l + '" style'
            );
          r = a.represent[l](t, l);
        }
        e.dump = r;
      }
      return !0;
    }
  return !1;
}
function Ir(e, t, n, r, i, o, s) {
  (e.tag = null), (e.dump = n), jr(e, n, !1) || jr(e, n, !0);
  var a,
    l = In.call(e.dump),
    c = r;
  r && (r = e.flowLevel < 0 || e.flowLevel > t);
  var u,
    h,
    f = '[object Object]' === l || '[object Array]' === l;
  if (
    (f && (h = -1 !== (u = e.duplicates.indexOf(n))),
    ((null !== e.tag && '?' !== e.tag) || h || (2 !== e.indent && t > 0)) &&
      (i = !1),
    h && e.usedDuplicates[u])
  )
    e.dump = '*ref_' + u;
  else {
    if (
      (f && h && !e.usedDuplicates[u] && (e.usedDuplicates[u] = !0),
      '[object Object]' === l)
    )
      r && 0 !== Object.keys(e.dump).length
        ? (!(function (e, t, n, r) {
            var i,
              o,
              s,
              a,
              l,
              c,
              u = '',
              h = e.tag,
              f = Object.keys(n);
            if (!0 === e.sortKeys) f.sort();
            else if ('function' == typeof e.sortKeys) f.sort(e.sortKeys);
            else if (e.sortKeys)
              throw new An('sortKeys must be a boolean or a function');
            for (i = 0, o = f.length; i < o; i += 1)
              (c = ''),
                (r && '' === u) || (c += hr(e, t)),
                (a = n[(s = f[i])]),
                e.replacer && (a = e.replacer.call(n, s, a)),
                Ir(e, t + 1, s, !0, !0, !0) &&
                  ((l =
                    (null !== e.tag && '?' !== e.tag) ||
                    (e.dump && e.dump.length > 1024)) &&
                    (e.dump && Rn === e.dump.charCodeAt(0)
                      ? (c += '?')
                      : (c += '? ')),
                  (c += e.dump),
                  l && (c += hr(e, t)),
                  Ir(e, t + 1, a, !0, l) &&
                    (e.dump && Rn === e.dump.charCodeAt(0)
                      ? (c += ':')
                      : (c += ': '),
                    (u += c += e.dump)));
            (e.tag = h), (e.dump = u || '{}');
          })(e, t, e.dump, i),
          h && (e.dump = '&ref_' + u + e.dump))
        : (!(function (e, t, n) {
            var r,
              i,
              o,
              s,
              a,
              l = '',
              c = e.tag,
              u = Object.keys(n);
            for (r = 0, i = u.length; r < i; r += 1)
              (a = ''),
                '' !== l && (a += ', '),
                e.condenseFlow && (a += '"'),
                (s = n[(o = u[r])]),
                e.replacer && (s = e.replacer.call(n, o, s)),
                Ir(e, t, o, !1, !1) &&
                  (e.dump.length > 1024 && (a += '? '),
                  (a +=
                    e.dump +
                    (e.condenseFlow ? '"' : '') +
                    ':' +
                    (e.condenseFlow ? '' : ' ')),
                  Ir(e, t, s, !1, !1) && (l += a += e.dump));
            (e.tag = c), (e.dump = '{' + l + '}');
          })(e, t, e.dump),
          h && (e.dump = '&ref_' + u + ' ' + e.dump));
    else if ('[object Array]' === l)
      r && 0 !== e.dump.length
        ? (e.noArrayIndent && !s && t > 0
            ? Ar(e, t - 1, e.dump, i)
            : Ar(e, t, e.dump, i),
          h && (e.dump = '&ref_' + u + e.dump))
        : (!(function (e, t, n) {
            var r,
              i,
              o,
              s = '',
              a = e.tag;
            for (r = 0, i = n.length; r < i; r += 1)
              (o = n[r]),
                e.replacer && (o = e.replacer.call(n, String(r), o)),
                (Ir(e, t, o, !1, !1) ||
                  (void 0 === o && Ir(e, t, null, !1, !1))) &&
                  ('' !== s && (s += ',' + (e.condenseFlow ? '' : ' ')),
                  (s += e.dump));
            (e.tag = a), (e.dump = '[' + s + ']');
          })(e, t, e.dump),
          h && (e.dump = '&ref_' + u + ' ' + e.dump));
    else {
      if ('[object String]' !== l) {
        if ('[object Undefined]' === l) return !1;
        if (e.skipInvalid) return !1;
        throw new An('unacceptable kind of an object to dump ' + l);
      }
      '?' !== e.tag && Sr(e, e.dump, t, o, c);
    }
    null !== e.tag &&
      '?' !== e.tag &&
      ((a = encodeURI('!' === e.tag[0] ? e.tag.slice(1) : e.tag).replace(
        /!/g,
        '%21'
      )),
      (a =
        '!' === e.tag[0]
          ? '!' + a
          : 'tag:yaml.org,2002:' === a.slice(0, 18)
          ? '!!' + a.slice(18)
          : '!<' + a + '>'),
      (e.dump = a + ' ' + e.dump));
  }
  return !0;
}
function Lr(e, t) {
  var n,
    r,
    i = [],
    o = [];
  for (Mr(e, i, o), n = 0, r = o.length; n < r; n += 1)
    t.duplicates.push(i[o[n]]);
  t.usedDuplicates = new Array(r);
}
function Mr(e, t, n) {
  var r, i, o;
  if (null !== e && 'object' == typeof e)
    if (-1 !== (i = t.indexOf(e))) -1 === n.indexOf(i) && n.push(i);
    else if ((t.push(e), Array.isArray(e)))
      for (i = 0, o = e.length; i < o; i += 1) Mr(e[i], t, n);
    else
      for (i = 0, o = (r = Object.keys(e)).length; i < o; i += 1)
        Mr(e[r[i]], t, n);
}
On.dump = function (e, t) {
  var n = new cr((t = t || {}));
  n.noRefs || Lr(e, n);
  var r = e;
  return (
    n.replacer && (r = n.replacer.call({ '': r }, '', r)),
    Ir(n, 0, r, !0, !0) ? n.dump + '\n' : ''
  );
};
var Tr = Te,
  Rr = On;
function Nr(e, t) {
  return function () {
    throw new Error(
      'Function yaml.' +
        e +
        ' is removed in js-yaml 4. Use yaml.' +
        t +
        ' instead, which is now safe by default.'
    );
  };
}
(Me.Type = Ve),
  (Me.Schema = Ze),
  (Me.FAILSAFE_SCHEMA = nt),
  (Me.JSON_SCHEMA = dt),
  (Me.CORE_SCHEMA = We.exports),
  (Me.DEFAULT_SCHEMA = Mt),
  (Me.load = Tr.load),
  (Me.loadAll = Tr.loadAll),
  (Me.dump = Rr.dump),
  (Me.YAMLException = De),
  (Me.types = {
    binary: xt,
    float: pt,
    map: tt,
    null: rt,
    pairs: At,
    set: Lt,
    timestamp: bt,
    bool: it,
    int: lt,
    merge: vt,
    omap: _t,
    seq: et,
    str: Qe
  }),
  (Me.safeLoad = Nr('safeLoad', 'load')),
  (Me.safeLoadAll = Nr('safeLoadAll', 'loadAll')),
  (Me.safeDump = Nr('safeDump', 'dump'));
const Fr = l.default,
  Pr = c.default,
  Dr = U,
  Ur = Ie,
  { BUILD_SOURCE: $r, SOURCE_CONFIG_NAME: Br } = Le,
  qr = Me,
  Wr = Pr.resolve,
  Gr = console.log,
  Yr = Wr(__dirname, '../packages'),
  zr = Wr(__dirname, '../middles'),
  Vr = Wr(__dirname, '../compiler-plugin');
Ur.level = 1;
let Jr = { middles: zr, packages: Yr, 'compiler-plugin': Vr };
const Kr = e => (
  e || (e = Yr),
  Fr.readdirSync(e).filter(t => {
    const n = `${e}/${t}`,
      r = `${n}/package.json`;
    if (!Fr.existsSync(n) || !Fr.existsSync(r)) return !1;
    if (!Fr.statSync(n).isDirectory()) return !1;
    const i = D(r);
    return !i.private && i.buildOptions;
  })
);
function Hr(e) {
  return Fr.existsSync(e);
}
async function Xr(e, t = !0) {
  return new Promise((n, r) => {
    if (!Fr.existsSync(e)) return n();
    const i = Fr.statSync(e);
    return i.isFile()
      ? (Fr.unlinkSync(e), n())
      : i.isDirectory()
      ? void Fr.rm(e, { recursive: t }, e => (e ? r(e) : n()))
      : n();
  });
}
async function Zr(e, t = 'utf-8') {
  return new Promise((n, r) => {
    if (!Hr(e)) return n(void 0);
    Fr.readFile(e, t, function (e, t) {
      e && r(e), n(t);
    });
  });
}
async function Qr(e, t = 'utf-8') {
  try {
    if (!e) return;
    const n = await Zr(e, t);
    return JSON.parse(n);
  } catch (e) {
    return;
  }
}
async function ei(e, t) {
  return new Promise(n => {
    Fr.writeFile(e, t, 'utf-8', (e, t) => {
      if (e) throw new Error('compiler confiig file fail from write', e);
      n(t);
    });
  });
}
function ti(e) {
  try {
    const t = Fr.readFileSync(e, 'utf8');
    return qr.load(t);
  } catch (e) {
    console.error('reading yaml file fail:', e);
  }
}
var ni = {
    findModuleSource: function (e) {
      const t = Wr(__dirname, `../${e}`);
      if (!Hr(t)) return !1;
      const n = Kr(t);
      return !!Array.isArray(n) && { source: n, path: t };
    },
    hasOwn: function (e, t) {
      return Object.prototype.hasOwnProperty.call(e, t);
    },
    loadYamlFile: ti,
    initModuleConfig: function () {
      const { packages: e } = ti(Wr(process.cwd(), 'pnpm-workspace.yaml'));
      return (
        (Jr = e.reduce((e, t) => {
          const n = t.split('/').shift();
          return Object.assign(e, { [n]: Wr(process.cwd(), n) });
        }, {})),
        e
      );
    },
    changeDirectory: async function (e) {
      await process.chdir(e);
    },
    log: Gr,
    setFileAuthority: async function (e, t = '777') {
      try {
        await Fr.promises.chmod(e, t);
      } catch (t) {
        throw new Error(`Failed to set file/folder permissions: path:${e}`);
      }
    },
    copyFile: async function (e, t) {
      try {
        await Fr.promises.copyFile(e, t), console.log('copy file success!!');
      } catch (e) {
        throw new Error(`Copy file failed,err:${e}`);
      }
    },
    resolve: Wr,
    loadModuleConfig: async function (e) {
      if (!e) return {};
      const t = Wr(process.cwd(), e, $r, Br);
      return Hr(t) ? Qr(t) : {};
    },
    generateTemplateFile: async function (e = '', t = {}, n = '') {
      return new Promise((r, i) => {
        if (!e || !n) return i(new Error('The params invalid'));
        Dr.renderFile(e, t, function (t, o) {
          if (t)
            return i(
              new Error(
                `generator template file fail,filePath:${e},outPath:${n},error:${t}`
              )
            );
          Fr.writeFileSync(n, o), r(n);
        });
      });
    },
    readJsonFile: Qr,
    cleanDirs: async function (e, t) {
      const n = Fr.readdirSync(e);
      for (let r = 0; r < n.length; r++) {
        let i = `${e}/${n[r]}`;
        t && (i += `/${t}`), await Xr(i);
      }
    },
    dir: Yr,
    middlesDir: zr,
    write: ei,
    codeIndent: async function (e = '') {
      if (!e) return !1;
      if (!Fr.existsSync(e)) return !1;
      try {
        let t = await Zr(e);
        (t = t.replace(/\r|\n/g, '').replace(/\s+/g, ' ')), await ei(e, t);
      } catch (e) {
        throw new Error('Failed to compile worker file. Procedure!');
      }
    },
    base64ToBlob: function (e, t = '') {
      const n = atob(e.splt(';base64,')[1]),
        r = new Uint8Array(n.length);
      for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
      return new Blob([r], { type: t });
    },
    requireFetch: function (e) {
      return delete require.cache[require.resolve(e)], D(e);
    },
    readFile: Zr,
    getDefaultTargets: Kr,
    formatTarget: function (e, t) {
      if (!e.length) return Kr(t);
      const n = {};
      for (let t = 0; t < e.length; t++) {
        const r = e[t];
        n[r] = !0;
      }
      const r = Kr(t).filter(e => n[e]);
      return r.length ? r : Kr(t);
    },
    cleanResource: Xr,
    effectivePackage: function (e = '', t) {
      return !!e && Kr(t).indexOf(e) > -1;
    },
    getRootDir: function (e) {
      return Jr[e] || Yr;
    },
    existPath: Hr
  },
  ri = '__dswda_webworker_placeholder_worker_function_url__',
  ii = /[\\^$.*+?()[\]{}|]/g,
  oi = new RegExp('(?:[\'"])' + ri + '\\d+(?:[\'"])'),
  si = {
    placeholderCompilerCodeBackquoteRepalce: '__BACKTICK__',
    commonReg:
      /(var|let|const)\s+(\w+)\s+from\s+['"]webworker::(@dswda\/\w+)['"];?/g,
    workerReg: /\s*new\s+Worker\(\)\s*/g,
    importReg: /import\s+(\w+)\s+from\s+['"]webworker::(@dswda\/\w+)['"];/g,
    placeholderWorker: ri,
    regExpCharactersRegExp: ii,
    escapeRegExpCharacters: function (e) {
      return e.replace(ii, '\\$&');
    },
    DEFAULT_SUFFIX: ['.js', '.jsx', '.ts', '.mjs'],
    prefix: 'webworker::',
    regWorkerUrl: oi
  };
function ai(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function li(e, t) {
  return (
    (function (e) {
      if (Array.isArray(e)) return e;
    })(e) ||
    (function (e, t) {
      var n =
        null == e
          ? null
          : ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
            e['@@iterator'];
      if (null != n) {
        var r,
          i,
          o,
          s,
          a = [],
          l = !0,
          c = !1;
        try {
          if (((o = (n = n.call(e)).next), 0 === t)) {
            if (Object(n) !== n) return;
            l = !1;
          } else
            for (
              ;
              !(l = (r = o.call(n)).done) && (a.push(r.value), a.length !== t);
              l = !0
            );
        } catch (e) {
          (c = !0), (i = e);
        } finally {
          try {
            if (!l && null != n.return && ((s = n.return()), Object(s) !== s))
              return;
          } finally {
            if (c) throw i;
          }
        }
        return a;
      }
    })(e, t) ||
    (function (e, t) {
      if (e) {
        if ('string' == typeof e) return ai(e, t);
        var n = {}.toString.call(e).slice(8, -1);
        return (
          'Object' === n && e.constructor && (n = e.constructor.name),
          'Map' === n || 'Set' === n
            ? Array.from(e)
            : 'Arguments' === n ||
              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
            ? ai(e, t)
            : void 0
        );
      }
    })(e, t) ||
    (function () {
      throw new TypeError(
        'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
      );
    })()
  );
}
function ci(e) {
  return (
    (ci =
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
    ci(e)
  );
}
function ui(e) {
  var t = (function (e, t) {
    if ('object' != ci(e) || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (void 0 !== n) {
      var r = n.call(e, t || 'default');
      if ('object' != ci(r)) return r;
      throw new TypeError('@@toPrimitive must return a primitive value.');
    }
    return ('string' === t ? String : Number)(e);
  })(e, 'string');
  return 'symbol' == ci(t) ? t : t + '';
}
function hi(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    (r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      'value' in r && (r.writable = !0),
      Object.defineProperty(e, ui(r.key), r);
  }
}
function fi(e, t, n) {
  return (
    (t = ui(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0
        })
      : (e[t] = n),
    e
  );
}
function pi(e, t) {
  var n =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!n) {
    if (
      Array.isArray(e) ||
      (n = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return di(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === n && e.constructor && (n = e.constructor.name),
            'Map' === n || 'Set' === n
              ? Array.from(e)
              : 'Arguments' === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? di(e, t)
              : void 0
          );
        }
      })(e)) ||
      (t && e && 'number' == typeof e.length)
    ) {
      n && (e = n);
      var r = 0,
        i = function () {};
      return {
        s: i,
        n: function () {
          return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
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
  var o,
    s = !0,
    a = !1;
  return {
    s: function () {
      n = n.call(e);
    },
    n: function () {
      var e = n.next();
      return (s = e.done), e;
    },
    e: function (e) {
      (a = !0), (o = e);
    },
    f: function () {
      try {
        s || null == n.return || n.return();
      } finally {
        if (a) throw o;
      }
    }
  };
}
function di(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
var gi,
  mi,
  yi,
  bi,
  vi,
  wi,
  xi,
  ki = si.DEFAULT_SUFFIX,
  Ci = si.escapeRegExpCharacters,
  Si = si.importReg,
  _i = si.commonReg,
  Oi = si.prefix,
  Ei = si.regWorkerUrl,
  Ai = a.default.get,
  ji = a.default.isFunction,
  Ii = a.default.isString,
  Li =
    ((vi = function e(t) {
      var n;
      !(function (e, t) {
        if (!(e instanceof t))
          throw new TypeError('Cannot call a class as a function');
      })(this, e),
        fi(this, 'dep', new Map()),
        fi(this, 'config', {
          canTransform: !0,
          pluginOption: null,
          compilerConfig: null
        }),
        (this.config.pluginOption = t),
        (yi = (function (e) {
          return function () {
            return new RegExp(e);
          };
        })(Ai(this.config, 'pluginOption.prefix', Oi))),
        (gi = (function (e) {
          var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : '',
            n = null;
          return function () {
            return (
              n ||
              (n = new RegExp(
                Si.toString().slice(1, -2).replace('webworker::', e),
                t
              ))
            );
          };
        })(Ai(this.config, 'pluginOption.prefix', Oi), 'g')),
        (mi = (function (e) {
          var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : '',
            n = null;
          return function () {
            return (
              n ||
              (n = new RegExp(
                _i.toString().slice(1, -2).replace('webworker::', e),
                t
              ))
            );
          };
        })(Ai(this.config, 'pluginOption.prefix', Oi), 'g')),
        (n = Ai(this.config, 'pluginOption.extensions', ki)),
        (bi = new RegExp('('.concat(n.map(Ci).join('|'), ')$')));
    }),
    (wi = [
      {
        key: 'parseFn',
        get: function () {
          return Ai(this.config, 'pluginOption.parser', null);
        }
      },
      {
        key: 'resolve',
        get: function () {
          return Ai(this.config, 'pluginOption.resolve', '');
        }
      },
      {
        key: 'alias',
        get: function () {
          return Ai(this.config, 'pluginOption.alias', []);
        }
      },
      {
        key: 'hasParseFn',
        get: function () {
          return !!this.parseFn;
        }
      },
      {
        key: 'canTransform',
        get: function () {
          return this.config.canTransform;
        }
      },
      {
        key: 'importReg',
        get: function () {
          return gi();
        }
      },
      {
        key: 'commonReg',
        get: function () {
          return mi();
        }
      },
      {
        key: 'urlScheme',
        get: function () {
          return yi();
        }
      },
      {
        key: 'pluginOption',
        get: function () {
          return Ai(this.config, 'pluginOption', {});
        }
      },
      {
        key: 'extensions',
        get: function () {
          return Ai(this.config, 'pluginOption.extensions', ki);
        }
      },
      {
        key: 'prefix',
        get: function () {
          return Ai(this.config, 'pluginOption.prefix', Oi);
        }
      },
      {
        key: 'include',
        get: function () {
          return Ai(this.config, 'pluginOption.include', []);
        }
      },
      {
        key: 'exclude',
        get: function () {
          return Ai(this.config, 'pluginOption.exclude', []);
        }
      },
      {
        key: 'workerPath',
        get: function () {
          return Ai(this.config, 'pluginOption.workerPath', []);
        }
      },
      {
        key: 'findAlia',
        value: function (e) {
          if (!e || !Ii(e)) return !1;
          for (var t in this.alias) if (t === e) return this.alias[t];
        }
      },
      {
        key: 'checkWorker',
        value: function (e) {
          var t =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : 'start';
          if ('start' === t) {
            var n = this.importReg.test(e);
            return (this.importReg.lastIndex = 0), n;
          }
          return 'end' === t && Ei.test(e);
        }
      },
      {
        key: 'filter',
        value: function (e) {
          var t = Ai(this.config, 'pluginOption.filter', null);
          return ji(t)
            ? t(e)
            : function () {
                return !0;
              };
        }
      },
      {
        key: 'checkExtensions',
        value: function (e) {
          return bi.test(e);
        }
      },
      {
        key: 'setConfig',
        value: function (e) {
          return (this.config.compilerConfig = e), this;
        }
      },
      {
        key: 'inputPath',
        value: function () {
          return Ai(this.config, 'compilerConfig.input', '');
        }
      },
      {
        key: 'outputPath',
        value: function () {
          return Ai(this.config, 'compilerConfig.output', '');
        }
      },
      {
        key: 'setTransform',
        value: function (e) {
          this.config.canTransform = e;
        }
      },
      {
        key: 'hasDepConfigId',
        value: function (e) {
          if (!this.dep.size) return !1;
          var t,
            n = pi(this.dep);
          try {
            for (n.s(); !(t = n.n()).done; ) {
              var r = li(t.value, 2),
                i = (r[0], r[1]);
              if (i && i.id && i.id === e) return !0;
            }
          } catch (e) {
            n.e(e);
          } finally {
            n.f();
          }
          return !1;
        }
      },
      {
        key: 'hasDepId',
        value: function (e) {
          return !!this.dep.size && this.hasDepConfigId(e);
        }
      },
      {
        key: 'getWorkerUrlById',
        value: function (e) {
          if (e && this.dep.size) return this.depWorkerUrlById(e);
        }
      },
      {
        key: 'addDep',
        value: function (e, t) {
          this.dep.set(e, t);
        }
      },
      {
        key: 'depHas',
        value: function (e) {
          return !!this.dep.size && this.dep.has(e);
        }
      },
      {
        key: 'depConfig',
        value: function (e) {
          return !(!this.dep.size || !this.dep.has(e)) && this.dep.get(e);
        }
      },
      {
        key: 'depConfigById',
        value: function (e) {
          if (!this.dep.size) return null;
          var t,
            n = pi(this.dep);
          try {
            for (n.s(); !(t = n.n()).done; ) {
              var r = li(t.value, 2),
                i = (r[0], r[1]);
              if (i && i.id && i.id === e) return i;
            }
          } catch (e) {
            n.e(e);
          } finally {
            n.f();
          }
          return null;
        }
      },
      {
        key: 'depWorkerUrlById',
        value: function (e) {
          if (this.dep.size) {
            var t,
              n = pi(this.dep);
            try {
              for (n.s(); !(t = n.n()).done; ) {
                var r = li(t.value, 2),
                  i = r[0],
                  o = r[1];
                if (o && o.id && o.id === e) return i;
              }
            } catch (e) {
              n.e(e);
            } finally {
              n.f();
            }
          }
        }
      },
      {
        key: 'find',
        value: function (e) {
          return !!this.dep.size && this.dep.get(e);
        }
      },
      {
        key: 'del',
        value: function (e) {
          this.dep.remove(e);
        }
      },
      {
        key: 'clean',
        value: function () {
          this.dep = new Map();
        }
      }
    ]),
    wi && hi(vi.prototype, wi),
    xi && hi(vi, xi),
    Object.defineProperty(vi, 'prototype', { writable: !1 }),
    vi),
  Mi = Li,
  Ti = f.default.normalizePath,
  Ri = a.default.get,
  Ni = ni.resolve,
  Fi = Mi;
function Pi(e, t) {
  return e
    ? e.match(t.importReg)
      ? t.importReg
      : e.match(t.commonReg)
      ? t.commonReg
      : null
    : null;
}
var Di = function (e) {
    var t = null;
    function n(t) {
      if (!t) return null;
      var n = { handler: t[1], from: t[2], input: t.slice(-1)[0] };
      if (e.hasParseFn) {
        var r = e.parseFn(n);
        return Object.assign(t, {
          handler: Ri(r, 'handler', ''),
          from: Ri(r, 'from', ''),
          input: Ri(r, 'input', '')
        });
      }
      return (
        (n.from = (function (e) {
          var t =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : new Fi();
          if (e.startsWith('./')) return Ni(e, t.resolve || '');
          if (e.startsWith('/')) return e;
          if (e.startsWith('@')) {
            var n = t.findAlia(e.split('/').shift());
            return Ni(e.slice(1), n || t.resolve || '');
          }
          return e;
        })(Ti(n.from), e)),
        Object.assign(t, n)
      );
    }
    return function (r) {
      return n(t ? t.exec(r) : (t = Pi(r, e)).exec(r));
    };
  },
  Ui =
    (String.prototype.matchAll,
    function (e) {
      return RegExp('\\s*new\\s+'.concat(e, '\\(\\)\\s*'), 'g');
    }),
  $i = '__worker_code_storage__',
  Bi = {
    STATUS: { SUCCESS: 'success', ERROR: 'error', WARNING: 'warning' },
    workerCodeName: $i,
    workerCodeClosingNote: '// '.concat($i, ' note!!!'),
    workerDefaultUrlName: '__worker_default_url__',
    workerCreateFunctionParam: '__worker_create_function_param_url'
  },
  qi = a.default.isArray,
  Wi = a.default.isFunction,
  Gi = a.default.isObject,
  Yi = a.default.isString,
  zi = P,
  Vi = ni.readFile,
  Ji = f.default.createFilter,
  Ki = si.placeholderWorker,
  Hi = si.DEFAULT_SUFFIX,
  Xi = si.prefix,
  Zi = si.regWorkerUrl,
  Qi = si.placeholderCompilerCodeBackquoteRepalce,
  eo = Mi,
  to = Ui,
  no = Di,
  ro = Bi.workerCodeName,
  io = Bi.workerCodeClosingNote,
  oo = Bi.workerCreateFunctionParam,
  so = new Function(
    oo,
    'return `(('
      .concat(oo, ')=>{\n    let ')
      .concat(ro, " = '${")
      .concat(oo, " || placeholderWorker}';\n    ")
      .concat(io, '\n    new Worker(')
      .concat(ro, ');\n  })()`')
  );
function ao(e, t, n) {
  var r =
    arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 'start';
  return !!n.checkWorker(e, r) && !!n.checkExtensions(t) && !!n.filter(t);
}
function lo(e) {
  return e ? (qi(e) ? e : [e]) : [];
}
function co(e) {
  return e ? (qi(e) ? e : [e]) : [];
}
function uo(e) {
  return e && qi(e) ? e : Hi;
}
function ho(e) {
  return e && Wi(e) ? e : null;
}
function fo(e) {
  return e && qi(e)
    ? e.filter(function (e) {
        return Gi(e);
      })
    : [];
}
function po(e) {
  return e && Yi(e) ? e : '';
}
function go(e) {
  (e && Gi(e)) || (e = {});
  var t = e,
    n = t.include,
    r = t.exclude,
    i = t.filter,
    o = t.workerPath,
    s = t.extensions,
    a = t.parser,
    l = t.alias,
    c = t.resolve,
    u = {
      include: lo(n),
      exclude: co(r),
      prefix: e.prefix || Xi,
      extensions: uo(s),
      parser: ho(a),
      workerPath: o || '',
      resolve: po(c),
      alias: fo(l)
    };
  return (
    (function (e, t) {
      if (Wi(e)) return delete t.include, delete t.exclude, t;
      var n = t.include,
        r = t.exclude,
        i = {};
      t.resolve && (i.resolve = t.resolve), (t.filter = Ji(n, r, i));
    })(i, u),
    u
  );
}
function mo(e) {
  var t = new Blob([e.replaceAll(Qi, '`')]);
  return URL.createObjectURL(t);
}
function yo(e, t) {
  return bo.apply(this, arguments);
}
function bo() {
  return (
    (bo = d(
      v.mark(function e(t, n) {
        var r, i, o;
        return v.wrap(function (e) {
          for (;;)
            switch ((e.prev = e.next)) {
              case 0:
                return (e.next = 2), Vi(t);
              case 2:
                if ((r = e.sent)) {
                  e.next = 5;
                  break;
                }
                return e.abrupt('return', !1);
              case 5:
                if (!n) {
                  e.next = 10;
                  break;
                }
                return (e.next = 8), Vi(n);
              case 8:
                (i = e.sent) && (r += i);
              case 10:
                return (o = vo(r)), e.abrupt('return', o);
              case 12:
              case 'end':
                return e.stop();
            }
        }, e);
      })
    )),
    bo.apply(this, arguments)
  );
}
function vo(e) {
  var t = e.replaceAll('`', Qi);
  return (
    (t = t.replace(/(["'])([\s\S]*?)\1/g, function (e, t, n) {
      return t + n.replace(/\\n/g, '') + t;
    })),
    {
      equipment:
        '\n// @ts-ignore \n' +
        mo
          .toString()
          .replaceAll(
            'placeholderCompilerCodeBackquoteRepalce',
            "'".concat(Qi, "'")
          ),
      materials: ''.concat(mo.name, '(`').concat(t, '`)')
    }
  );
}
function wo(e, t, n, r) {
  return (e = e.replace(t, n)) + r;
}
var xo = function (e) {
  var t = go(e),
    n = new eo(t);
  return {
    name: '@dswda/rollup-plugin-worker',
    options: function (e) {
      n.setConfig(e);
    },
    resolveId: function (e, t) {
      var r = this;
      return d(
        v.mark(function i() {
          var o, s, a;
          return v.wrap(function (i) {
            for (;;)
              switch ((i.prev = i.next)) {
                case 0:
                  if (n.urlScheme.test(e)) {
                    i.next = 2;
                    break;
                  }
                  return i.abrupt('return', null);
                case 2:
                  return (
                    (o = e.slice(Xi.length)), (i.next = 5), r.resolve(o, t)
                  );
                case 5:
                  if ((s = i.sent)) {
                    i.next = 8;
                    break;
                  }
                  throw Error(
                    "Cannot find module '".concat(o, "' from '").concat(t, "'")
                  );
                case 8:
                  return (a = s.newId), i.abrupt('return', Xi + a);
                case 10:
                case 'end':
                  return i.stop();
              }
          }, i);
        })
      )();
    },
    transform: function (e, t) {
      return d(
        v.mark(function r() {
          var i, o, s, a, l, c, u, h, f, p, d, g;
          return v.wrap(function (r) {
            for (;;)
              switch ((r.prev = r.next)) {
                case 0:
                  if (ao(e, t, n)) {
                    r.next = 2;
                    break;
                  }
                  return r.abrupt('return', null);
                case 2:
                  for (
                    i = new zi(e), o = null, s = '', a = '', l = '', c = no(n);
                    null !== (o = c(e));

                  )
                    (s = o.handler),
                      (a = o.from),
                      i.remove(o.index, o.index + o[0].length);
                  h = to(s);
                case 10:
                  if (null === (u = h.exec(e))) {
                    r.next = 23;
                    break;
                  }
                  return (
                    (f = u.index),
                    (p = u.index + u[0].length),
                    (r.next = 15),
                    yo(a)
                  );
                case 15:
                  (d = r.sent),
                    (g = Ki + Date.now()),
                    d ||
                      ((g = n.hasDepId(t)
                        ? n.getWorkerUrlById(t)
                        : Ki + Date.now()),
                      n.setTransform(!1)),
                    g &&
                      n.addDep(g, {
                        pckName: l,
                        id: t,
                        target: a,
                        worker: n.workerPath
                      }),
                    i.overwrite(f, p, so(g)),
                    (r.next = 10);
                  break;
                case 23:
                  return r.abrupt('return', {
                    code: i.toString(),
                    map: i.generateMap()
                  });
                case 24:
                case 'end':
                  return r.stop();
              }
          }, r);
        })
      )();
    },
    renderChunk: function (e, t) {
      return d(
        v.mark(function r() {
          var i, o, s, a, l, c, u, h;
          return v.wrap(function (r) {
            for (;;)
              switch ((r.prev = r.next)) {
                case 0:
                  if (ao(e, t.facadeModuleId, n, 'end')) {
                    r.next = 2;
                    break;
                  }
                  return r.abrupt('return', null);
                case 2:
                  if ((i = e.match(Zi))) {
                    r.next = 4;
                    break;
                  }
                  return r.abrupt('return', null);
                case 4:
                  if ((o = i[0])) {
                    r.next = 7;
                    break;
                  }
                  return r.abrupt('return', null);
                case 7:
                  return (
                    (s = n.depConfig(o.slice(1, -1))),
                    (r.next = 10),
                    yo(s.target, s.worker)
                  );
                case 10:
                  if ((a = r.sent)) {
                    r.next = 13;
                    break;
                  }
                  return r.abrupt('return', null);
                case 13:
                  return (
                    (c = (l = a || {}).equipment),
                    (u = l.materials),
                    (h = new zi(wo(e, Zi, u, c))),
                    r.abrupt('return', {
                      code: h.toString(),
                      map: h.generateMap()
                    })
                  );
                case 16:
                case 'end':
                  return r.stop();
              }
          }, r);
        })
      )();
    }
  };
};
exports.default = xo;

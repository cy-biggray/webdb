'use strict';
Object.defineProperty(exports, '__esModule', { value: !0 });
var e = require('lodash'),
  t = require('path'),
  n = require('fs'),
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
var m,
  b = { exports: {} },
  y = { exports: {} };
((m = y).exports = function (e, t) {
  (this.v = e), (this.k = t);
}),
  (m.exports.__esModule = !0),
  (m.exports.default = m.exports),
  g(y.exports);
var x = { exports: {} },
  w = { exports: {} };
!(function (e) {
  function t(n, r, i, o) {
    var s = Object.defineProperty;
    try {
      s({}, '', {});
    } catch (n) {
      s = 0;
    }
    (e.exports = t =
      function (e, n, r, i) {
        function o(n, r) {
          t(e, n, function (e) {
            return this._invoke(n, r, e);
          });
        }
        n
          ? s
            ? s(e, n, {
                value: r,
                enumerable: !i,
                configurable: !i,
                writable: !i
              })
            : (e[n] = r)
          : (o('next', 0), o('throw', 1), o('return', 2));
      }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports),
      t(n, r, i, o);
  }
  (e.exports = t), (e.exports.__esModule = !0), (e.exports.default = e.exports);
})(w),
  g(w.exports),
  (function (e) {
    var t = w.exports;
    function n() {
      var r,
        i,
        o = 'function' == typeof Symbol ? Symbol : {},
        s = o.iterator || '@@iterator',
        a = o.toStringTag || '@@toStringTag';
      function l(e, n, o, s) {
        var a = n && n.prototype instanceof u ? n : u,
          l = Object.create(a.prototype);
        return (
          t(
            l,
            '_invoke',
            (function (e, t, n) {
              var o,
                s,
                a,
                l = 0,
                u = n || [],
                h = !1,
                f = {
                  p: 0,
                  n: 0,
                  v: r,
                  a: p,
                  f: p.bind(r, 4),
                  d: function (e, t) {
                    return (o = e), (s = 0), (a = r), (f.n = t), c;
                  }
                };
              function p(e, t) {
                for (s = e, a = t, i = 0; !h && l && !n && i < u.length; i++) {
                  var n,
                    o = u[i],
                    p = f.p,
                    d = o[2];
                  e > 3
                    ? (n = d === t) &&
                      ((a = o[(s = o[4]) ? 5 : ((s = 3), 3)]),
                      (o[4] = o[5] = r))
                    : o[0] <= p &&
                      ((n = e < 2 && p < o[1])
                        ? ((s = 0), (f.v = t), (f.n = o[1]))
                        : p < d &&
                          (n = e < 3 || o[0] > t || t > d) &&
                          ((o[4] = e), (o[5] = t), (f.n = d), (s = 0)));
                }
                if (n || e > 1) return c;
                throw ((h = !0), t);
              }
              return function (n, u, d) {
                if (l > 1) throw TypeError('Generator is already running');
                for (
                  h && 1 === u && p(u, d), s = u, a = d;
                  (i = s < 2 ? r : a) || !h;

                ) {
                  o ||
                    (s
                      ? s < 3
                        ? (s > 1 && (f.n = -1), p(s, a))
                        : (f.n = a)
                      : (f.v = a));
                  try {
                    if (((l = 2), o)) {
                      if ((s || (n = 'next'), (i = o[n]))) {
                        if (!(i = i.call(o, a)))
                          throw TypeError('iterator result is not an object');
                        if (!i.done) return i;
                        (a = i.value), s < 2 && (s = 0);
                      } else
                        1 === s && (i = o.return) && i.call(o),
                          s < 2 &&
                            ((a = TypeError(
                              "The iterator does not provide a '" +
                                n +
                                "' method"
                            )),
                            (s = 1));
                      o = r;
                    } else if ((i = (h = f.n < 0) ? a : e.call(t, f)) !== c)
                      break;
                  } catch (e) {
                    (o = r), (s = 1), (a = e);
                  } finally {
                    l = 1;
                  }
                }
                return { value: i, done: h };
              };
            })(e, o, s),
            !0
          ),
          l
        );
      }
      var c = {};
      function u() {}
      function h() {}
      function f() {}
      i = Object.getPrototypeOf;
      var p = [][s]
          ? i(i([][s]()))
          : (t((i = {}), s, function () {
              return this;
            }),
            i),
        d = (f.prototype = u.prototype = Object.create(p));
      function g(e) {
        return (
          Object.setPrototypeOf
            ? Object.setPrototypeOf(e, f)
            : ((e.__proto__ = f), t(e, a, 'GeneratorFunction')),
          (e.prototype = Object.create(d)),
          e
        );
      }
      return (
        (h.prototype = f),
        t(d, 'constructor', f),
        t(f, 'constructor', h),
        (h.displayName = 'GeneratorFunction'),
        t(f, a, 'GeneratorFunction'),
        t(d),
        t(d, a, 'Generator'),
        t(d, s, function () {
          return this;
        }),
        t(d, 'toString', function () {
          return '[object Generator]';
        }),
        ((e.exports = n =
          function () {
            return { w: l, m: g };
          }),
        (e.exports.__esModule = !0),
        (e.exports.default = e.exports))()
      );
    }
    (e.exports = n),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(x),
  g(x.exports);
var v = { exports: {} },
  k = { exports: {} },
  C = { exports: {} };
!(function (e) {
  var t = y.exports,
    n = w.exports;
  (e.exports = function e(r, i) {
    function o(e, n, s, a) {
      try {
        var l = r[e](n),
          c = l.value;
        return c instanceof t
          ? i.resolve(c.v).then(
              function (e) {
                o('next', e, s, a);
              },
              function (e) {
                o('throw', e, s, a);
              }
            )
          : i.resolve(c).then(
              function (e) {
                (l.value = e), s(l);
              },
              function (e) {
                return o('throw', e, s, a);
              }
            );
      } catch (e) {
        a(e);
      }
    }
    var s;
    this.next ||
      (n(e.prototype),
      n(
        e.prototype,
        ('function' == typeof Symbol && Symbol.asyncIterator) ||
          '@asyncIterator',
        function () {
          return this;
        }
      )),
      n(
        this,
        '_invoke',
        function (e, t, n) {
          function r() {
            return new i(function (t, r) {
              o(e, n, t, r);
            });
          }
          return (s = s ? s.then(r, r) : r());
        },
        !0
      );
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(C),
  g(C.exports),
  (function (e) {
    var t = x.exports,
      n = C.exports;
    (e.exports = function (e, r, i, o, s) {
      return new n(t().w(e, r, i, o), s || Promise);
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(k),
  g(k.exports),
  (function (e) {
    var t = k.exports;
    (e.exports = function (e, n, r, i, o) {
      var s = t(e, n, r, i, o);
      return s.next().then(function (e) {
        return e.done ? e.value : s.next();
      });
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(v),
  g(v.exports);
var S = { exports: {} };
!(function (e) {
  (e.exports = function (e) {
    var t = Object(e),
      n = [];
    for (var r in t) n.unshift(r);
    return function e() {
      for (; n.length; )
        if ((r = n.pop()) in t) return (e.value = r), (e.done = !1), e;
      return (e.done = !0), e;
    };
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(S),
  g(S.exports);
var O = { exports: {} },
  _ = { exports: {} };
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
})(_),
  g(_.exports),
  (function (e) {
    var t = _.exports.default;
    (e.exports = function (e) {
      if (null != e) {
        var n =
            e[('function' == typeof Symbol && Symbol.iterator) || '@@iterator'],
          r = 0;
        if (n) return n.call(e);
        if ('function' == typeof e.next) return e;
        if (!isNaN(e.length))
          return {
            next: function () {
              return (
                e && r >= e.length && (e = void 0),
                { value: e && e[r++], done: !e }
              );
            }
          };
      }
      throw new TypeError(t(e) + ' is not iterable');
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(O),
  g(O.exports),
  (function (e) {
    var t = y.exports,
      n = x.exports,
      r = v.exports,
      i = k.exports,
      o = C.exports,
      s = S.exports,
      a = O.exports;
    function l() {
      var c = n(),
        u = c.m(l),
        h = (Object.getPrototypeOf ? Object.getPrototypeOf(u) : u.__proto__)
          .constructor;
      function f(e) {
        var t = 'function' == typeof e && e.constructor;
        return (
          !!t && (t === h || 'GeneratorFunction' === (t.displayName || t.name))
        );
      }
      var p = { throw: 1, return: 2, break: 3, continue: 3 };
      function d(e) {
        var t, n;
        return function (r) {
          t ||
            ((t = {
              stop: function () {
                return n(r.a, 2);
              },
              catch: function () {
                return r.v;
              },
              abrupt: function (e, t) {
                return n(r.a, p[e], t);
              },
              delegateYield: function (e, i, o) {
                return (t.resultName = i), n(r.d, a(e), o);
              },
              finish: function (e) {
                return n(r.f, e);
              }
            }),
            (n = function (e, n, i) {
              (r.p = t.prev), (r.n = t.next);
              try {
                return e(n, i);
              } finally {
                t.next = r.n;
              }
            })),
            t.resultName && ((t[t.resultName] = r.v), (t.resultName = void 0)),
            (t.sent = r.v),
            (t.next = r.n);
          try {
            return e.call(this, t);
          } finally {
            (r.p = t.prev), (r.n = t.next);
          }
        };
      }
      return ((e.exports = l =
        function () {
          return {
            wrap: function (e, t, n, r) {
              return c.w(d(e), t, n, r && r.reverse());
            },
            isGeneratorFunction: f,
            mark: c.m,
            awrap: function (e, n) {
              return new t(e, n);
            },
            AsyncIterator: o,
            async: function (e, t, n, o, s) {
              return (f(t) ? i : r)(d(e), t, n, o, s);
            },
            keys: s,
            values: a
          };
        }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports))();
    }
    (e.exports = l),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(b),
  g(b.exports);
var A = b.exports(),
  E = A;
try {
  regeneratorRuntime = A;
} catch (e) {
  'object' == typeof globalThis
    ? (globalThis.regeneratorRuntime = A)
    : Function('r', 'regeneratorRuntime = r')(A);
}
var j = { exports: {} };
!(function (e) {
  var t;
  !(function (e) {
    var t = Object.defineProperty,
      n = Object.getOwnPropertyDescriptor,
      r = Object.getOwnPropertyNames,
      i = Object.prototype.hasOwnProperty,
      o = (e, n) => {
        for (var r in n) t(e, r, { get: n[r], enumerable: !0 });
      },
      s = (e, o, s, a) => {
        if ((o && 'object' == typeof o) || 'function' == typeof o)
          for (let l of r(o))
            i.call(e, l) ||
              l === s ||
              t(e, l, {
                get: () => o[l],
                enumerable: !(a = n(o, l)) || a.enumerable
              });
        return e;
      },
      a = e => s(t({}, '__esModule', { value: !0 }), e),
      l = {};
    o(l, {
      decode: () => j,
      decodeGeneratedRanges: () => O,
      decodeOriginalScopes: () => k,
      encode: () => T,
      encodeGeneratedRanges: () => _,
      encodeOriginalScopes: () => C
    }),
      (e.exports = a(l));
    var c = ','.charCodeAt(0),
      u = ';'.charCodeAt(0),
      h = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',
      f = new Uint8Array(64),
      p = new Uint8Array(128);
    for (let e = 0; e < h.length; e++) {
      const t = h.charCodeAt(e);
      (f[e] = t), (p[t] = e);
    }
    function d(e, t) {
      let n = 0,
        r = 0,
        i = 0;
      do {
        const t = e.next();
        (i = p[t]), (n |= (31 & i) << r), (r += 5);
      } while (32 & i);
      const o = 1 & n;
      return (n >>>= 1), o && (n = -2147483648 | -n), t + n;
    }
    function g(e, t, n) {
      let r = t - n;
      r = r < 0 ? (-r << 1) | 1 : r << 1;
      do {
        let t = 31 & r;
        (r >>>= 5), r > 0 && (t |= 32), e.write(f[t]);
      } while (r > 0);
      return t;
    }
    function m(e, t) {
      return !(e.pos >= t) && e.peek() !== c;
    }
    var b = 16384,
      y =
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
                for (let n = 0; n < e.length; n++)
                  t += String.fromCharCode(e[n]);
                return t;
              }
            },
      x = class {
        constructor() {
          (this.pos = 0), (this.out = ''), (this.buffer = new Uint8Array(b));
        }
        write(e) {
          const { buffer: t } = this;
          (t[this.pos++] = e),
            this.pos === b && ((this.out += y.decode(t)), (this.pos = 0));
        }
        flush() {
          const { buffer: e, out: t, pos: n } = this;
          return n > 0 ? t + y.decode(e.subarray(0, n)) : t;
        }
      },
      w = class {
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
      },
      v = [];
    function k(e) {
      const { length: t } = e,
        n = new w(e),
        r = [],
        i = [];
      let o = 0;
      for (; n.pos < t; n.pos++) {
        o = d(n, o);
        const e = d(n, 0);
        if (!m(n, t)) {
          const t = i.pop();
          (t[2] = o), (t[3] = e);
          continue;
        }
        const s = d(n, 0),
          a = 1 & d(n, 0) ? [o, e, 0, 0, s, d(n, 0)] : [o, e, 0, 0, s];
        let l = v;
        if (m(n, t)) {
          l = [];
          do {
            const e = d(n, 0);
            l.push(e);
          } while (m(n, t));
        }
        (a.vars = l), r.push(a), i.push(a);
      }
      return r;
    }
    function C(e) {
      const t = new x();
      for (let n = 0; n < e.length; ) n = S(e, n, t, [0]);
      return t.flush();
    }
    function S(e, t, n, r) {
      const i = e[t],
        { 0: o, 1: s, 2: a, 3: l, 4: u, vars: h } = i;
      t > 0 && n.write(c),
        (r[0] = g(n, o, r[0])),
        g(n, s, 0),
        g(n, u, 0),
        g(n, 6 === i.length ? 1 : 0, 0),
        6 === i.length && g(n, i[5], 0);
      for (const e of h) g(n, e, 0);
      for (t++; t < e.length; ) {
        const i = e[t],
          { 0: o, 1: s } = i;
        if (o > a || (o === a && s >= l)) break;
        t = S(e, t, n, r);
      }
      return n.write(c), (r[0] = g(n, a, r[0])), g(n, l, 0), t;
    }
    function O(e) {
      const { length: t } = e,
        n = new w(e),
        r = [],
        i = [];
      let o = 0,
        s = 0,
        a = 0,
        l = 0,
        c = 0,
        u = 0,
        h = 0,
        f = 0;
      do {
        const e = n.indexOf(';');
        let t = 0;
        for (; n.pos < e; n.pos++) {
          if (((t = d(n, t)), !m(n, e))) {
            const e = i.pop();
            (e[2] = o), (e[3] = t);
            continue;
          }
          const p = d(n, 0),
            g = 2 & p,
            b = 4 & p;
          let y,
            x = null,
            w = v;
          if (1 & p) {
            const e = d(n, s);
            (a = d(n, s === e ? a : 0)), (s = e), (y = [o, t, 0, 0, e, a]);
          } else y = [o, t, 0, 0];
          if (((y.isScope = !!b), g)) {
            const e = l,
              t = c;
            l = d(n, l);
            const r = e === l;
            (c = d(n, r ? c : 0)),
              (u = d(n, r && t === c ? u : 0)),
              (x = [l, c, u]);
          }
          if (((y.callsite = x), m(n, e))) {
            w = [];
            do {
              (h = o), (f = t);
              const e = d(n, 0);
              let r;
              if (e < -1) {
                r = [[d(n, 0)]];
                for (let t = -1; t > e; t--) {
                  const e = h;
                  (h = d(n, h)), (f = d(n, h === e ? f : 0));
                  const t = d(n, 0);
                  r.push([t, h, f]);
                }
              } else r = [[e]];
              w.push(r);
            } while (m(n, e));
          }
          (y.bindings = w), r.push(y), i.push(y);
        }
        o++, (n.pos = e + 1);
      } while (n.pos < t);
      return r;
    }
    function _(e) {
      if (0 === e.length) return '';
      const t = new x();
      for (let n = 0; n < e.length; ) n = A(e, n, t, [0, 0, 0, 0, 0, 0, 0]);
      return t.flush();
    }
    function A(e, t, n, r) {
      const i = e[t],
        { 0: o, 1: s, 2: a, 3: l, isScope: u, callsite: h, bindings: f } = i;
      if (
        (r[0] < o
          ? (E(n, r[0], o), (r[0] = o), (r[1] = 0))
          : t > 0 && n.write(c),
        (r[1] = g(n, i[1], r[1])),
        g(n, (6 === i.length ? 1 : 0) | (h ? 2 : 0) | (u ? 4 : 0), 0),
        6 === i.length)
      ) {
        const { 4: e, 5: t } = i;
        e !== r[2] && (r[3] = 0),
          (r[2] = g(n, e, r[2])),
          (r[3] = g(n, t, r[3]));
      }
      if (h) {
        const { 0: e, 1: t, 2: o } = i.callsite;
        e !== r[4] ? ((r[5] = 0), (r[6] = 0)) : t !== r[5] && (r[6] = 0),
          (r[4] = g(n, e, r[4])),
          (r[5] = g(n, t, r[5])),
          (r[6] = g(n, o, r[6]));
      }
      if (f)
        for (const e of f) {
          e.length > 1 && g(n, -e.length, 0), g(n, e[0][0], 0);
          let t = o,
            r = s;
          for (let i = 1; i < e.length; i++) {
            const o = e[i];
            (t = g(n, o[1], t)), (r = g(n, o[2], r)), g(n, o[0], 0);
          }
        }
      for (t++; t < e.length; ) {
        const i = e[t],
          { 0: o, 1: s } = i;
        if (o > a || (o === a && s >= l)) break;
        t = A(e, t, n, r);
      }
      return (
        r[0] < a ? (E(n, r[0], a), (r[0] = a), (r[1] = 0)) : n.write(c),
        (r[1] = g(n, l, r[1])),
        t
      );
    }
    function E(e, t, n) {
      do {
        e.write(u);
      } while (++t < n);
    }
    function j(e) {
      const { length: t } = e,
        n = new w(e),
        r = [];
      let i = 0,
        o = 0,
        s = 0,
        a = 0,
        l = 0;
      do {
        const e = n.indexOf(';'),
          t = [];
        let c = !0,
          u = 0;
        for (i = 0; n.pos < e; ) {
          let r;
          (i = d(n, i)),
            i < u && (c = !1),
            (u = i),
            m(n, e)
              ? ((o = d(n, o)),
                (s = d(n, s)),
                (a = d(n, a)),
                m(n, e)
                  ? ((l = d(n, l)), (r = [i, o, s, a, l]))
                  : (r = [i, o, s, a]))
              : (r = [i]),
            t.push(r),
            n.pos++;
        }
        c || I(t), r.push(t), (n.pos = e + 1);
      } while (n.pos <= t);
      return r;
    }
    function I(e) {
      e.sort(M);
    }
    function M(e, t) {
      return e[0] - t[0];
    }
    function T(e) {
      const t = new x();
      let n = 0,
        r = 0,
        i = 0,
        o = 0;
      for (let s = 0; s < e.length; s++) {
        const a = e[s];
        if ((s > 0 && t.write(u), 0 === a.length)) continue;
        let l = 0;
        for (let e = 0; e < a.length; e++) {
          const s = a[e];
          e > 0 && t.write(c),
            (l = g(t, s[0], l)),
            1 !== s.length &&
              ((n = g(t, s[1], n)),
              (r = g(t, s[2], r)),
              (i = g(t, s[3], i)),
              4 !== s.length && (o = g(t, s[4], o)));
        }
      }
      return t.flush();
    }
  })(e),
    (e.exports = 'default' in (t = e).exports ? t.exports.default : t.exports);
})(j),
  g(j.exports);
var I = j.exports;
class M {
  constructor(e) {
    this.bits = e instanceof M ? e.bits.slice() : [];
  }
  add(e) {
    this.bits[e >> 5] |= 1 << (31 & e);
  }
  has(e) {
    return !!(this.bits[e >> 5] & (1 << (31 & e)));
  }
}
class T {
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
    const e = new T(this.start, this.end, this.original);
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
    const i = new T(e, this.end, r);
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
const L =
  'undefined' != typeof globalThis && 'function' == typeof globalThis.btoa
    ? e => globalThis.btoa(unescape(encodeURIComponent(e)))
    : 'function' == typeof Buffer
    ? e => Buffer.from(e, 'utf-8').toString('base64')
    : () => {
        throw new Error(
          'Unsupported environment: `window.btoa` or `Buffer` should be supported.'
        );
      };
class N {
  constructor(e) {
    (this.version = 3),
      (this.file = e.file),
      (this.sources = e.sources),
      (this.sourcesContent = e.sourcesContent),
      (this.names = e.names),
      (this.mappings = I.encode(e.mappings)),
      void 0 !== e.x_google_ignoreList &&
        (this.x_google_ignoreList = e.x_google_ignoreList),
      void 0 !== e.debugId && (this.debugId = e.debugId);
  }
  toString() {
    return JSON.stringify(this);
  }
  toUrl() {
    return 'data:application/json;charset=utf-8;base64,' + L(this.toString());
  }
}
function F(e, t) {
  const n = e.split(/[/\\]/),
    r = t.split(/[/\\]/);
  for (n.pop(); n[0] === r[0]; ) n.shift(), r.shift();
  if (n.length) {
    let e = n.length;
    for (; e--; ) n[e] = '..';
  }
  return n.concat(r).join('/');
}
const R = Object.prototype.toString;
function P(e) {
  return '[object Object]' === R.call(e);
}
function D(e) {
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
const U = /\w/;
class $ {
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
      if ('\n' === n[o])
        (r.line += 1),
          (r.column = 0),
          (this.generatedCodeLine += 1),
          (this.raw[this.generatedCodeLine] = this.rawSegments = []),
          (this.generatedCodeColumn = 0),
          (s = !0),
          (a = !1);
      else {
        if (this.hires || s || i.has(o)) {
          const t = [this.generatedCodeColumn, e, r.line, r.column];
          'boundary' === this.hires
            ? U.test(n[o])
              ? a || (this.rawSegments.push(t), (a = !0))
              : (this.rawSegments.push(t), (a = !1))
            : this.rawSegments.push(t);
        }
        (r.column += 1), (this.generatedCodeColumn += 1), (s = !1);
      }
      o += 1;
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
const q = '\n',
  B = { insertLeft: !1, insertRight: !1, storeName: !1 };
class W {
  constructor(e, t = {}) {
    const n = new T(0, e.length, e);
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
      sourcemapLocations: { writable: !0, value: new M() },
      storedNames: { writable: !0, value: {} },
      indentStr: { writable: !0, value: void 0 },
      ignoreList: { writable: !0, value: t.ignoreList },
      offset: { writable: !0, value: t.offset || 0 }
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
    if (((e += this.offset), 'string' != typeof t))
      throw new TypeError('inserted content must be a string');
    this._split(e);
    const n = this.byEnd[e];
    return n ? n.appendLeft(t) : (this.intro += t), this;
  }
  appendRight(e, t) {
    if (((e += this.offset), 'string' != typeof t))
      throw new TypeError('inserted content must be a string');
    this._split(e);
    const n = this.byStart[e];
    return n ? n.appendRight(t) : (this.outro += t), this;
  }
  clone() {
    const e = new W(this.original, {
      filename: this.filename,
      offset: this.offset
    });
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
      (e.sourcemapLocations = new M(this.sourcemapLocations)),
      (e.intro = this.intro),
      (e.outro = this.outro),
      e
    );
  }
  generateDecodedMap(e) {
    e = e || {};
    const t = Object.keys(this.storedNames),
      n = new $(e.hires),
      r = D(this.original);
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
      this.outro && n.advance(this.outro),
      {
        file: e.file ? e.file.split(/[/\\]/).pop() : void 0,
        sources: [e.source ? F(e.file || '', e.source) : e.file || ''],
        sourcesContent: e.includeContent ? [this.original] : void 0,
        names: t,
        mappings: n.raw,
        x_google_ignoreList: this.ignoreList ? [0] : void 0
      }
    );
  }
  generateMap(e) {
    return new N(this.generateDecodedMap(e));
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
      (P(e) && ((t = e), (e = void 0)),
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
      B.insertLeft ||
        (console.warn(
          'magicString.insertLeft(...) is deprecated. Use magicString.appendLeft(...) instead'
        ),
        (B.insertLeft = !0)),
      this.appendLeft(e, t)
    );
  }
  insertRight(e, t) {
    return (
      B.insertRight ||
        (console.warn(
          'magicString.insertRight(...) is deprecated. Use magicString.prependRight(...) instead'
        ),
        (B.insertRight = !0)),
      this.prependRight(e, t)
    );
  }
  move(e, t, n) {
    if (
      ((e += this.offset),
      (t += this.offset),
      (n += this.offset) >= e && n <= t)
    )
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
    if (((e += this.offset), (t += this.offset), 'string' != typeof n))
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
        (B.storeName ||
          (console.warn(
            'The final argument to magicString.overwrite(...) should be an options object. See https://github.com/rich-harris/magic-string'
          ),
          (B.storeName = !0)),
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
      const r = new T(e, t, '').edit(n, i);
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
    if (((e += this.offset), 'string' != typeof t))
      throw new TypeError('inserted content must be a string');
    this._split(e);
    const n = this.byEnd[e];
    return n ? n.prependLeft(t) : (this.intro = t + this.intro), this;
  }
  prependRight(e, t) {
    if (((e += this.offset), 'string' != typeof t))
      throw new TypeError('inserted content must be a string');
    this._split(e);
    const n = this.byStart[e];
    return n ? n.prependRight(t) : (this.outro = t + this.outro), this;
  }
  remove(e, t) {
    if (((e += this.offset), (t += this.offset), 0 !== this.original.length)) {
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
    if (((e += this.offset), (t += this.offset), 0 !== this.original.length)) {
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
    let e = this.outro.lastIndexOf(q);
    if (-1 !== e) return this.outro.substr(e + 1);
    let t = this.outro,
      n = this.lastChunk;
    do {
      if (n.outro.length > 0) {
        if (((e = n.outro.lastIndexOf(q)), -1 !== e))
          return n.outro.substr(e + 1) + t;
        t = n.outro + t;
      }
      if (n.content.length > 0) {
        if (((e = n.content.lastIndexOf(q)), -1 !== e))
          return n.content.substr(e + 1) + t;
        t = n.content + t;
      }
      if (n.intro.length > 0) {
        if (((e = n.intro.lastIndexOf(q)), -1 !== e))
          return n.intro.substr(e + 1) + t;
        t = n.intro + t;
      }
    } while ((n = n.previous));
    return (
      (e = this.intro.lastIndexOf(q)),
      -1 !== e ? this.intro.substr(e + 1) + t : this.intro + t
    );
  }
  slice(e = 0, t = this.original.length - this.offset) {
    if (((e += this.offset), (t += this.offset), 0 !== this.original.length)) {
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
    let t = this.lastSearchedChunk,
      n = t;
    const r = e > t.end;
    for (; t; ) {
      if (t.contains(e)) return this._splitChunk(t, e);
      if (((t = r ? this.byStart[t.end] : this.byEnd[t.start]), t === n))
        return;
      n = t;
    }
  }
  _splitChunk(e, t) {
    if (e.edited && e.content.length) {
      const n = D(this.original)(t);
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
    return (
      -1 !== r &&
        ('function' == typeof t && (t = t(e, r, n)),
        e !== t && this.overwrite(r, r + e.length, t)),
      this
    );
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
      const e = n.slice(i, i + r);
      let o = t;
      'function' == typeof t && (o = t(e, i, n)),
        e !== o && this.overwrite(i, i + r, o);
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
const G = Object.prototype.hasOwnProperty;
class Y {
  constructor(e = {}) {
    (this.intro = e.intro || ''),
      (this.separator = void 0 !== e.separator ? e.separator : '\n'),
      (this.sources = []),
      (this.uniqueSources = []),
      (this.uniqueSourceIndexByFilename = {});
  }
  addSource(e) {
    if (e instanceof W)
      return this.addSource({
        content: e,
        filename: e.filename,
        separator: this.separator
      });
    if (!P(e) || !e.content)
      throw new Error(
        'bundle.addSource() takes an object with a `content` property, which should be an instance of MagicString, and an optional `filename`'
      );
    if (
      (['filename', 'ignoreList', 'indentExclusionRanges', 'separator'].forEach(
        t => {
          G.call(e, t) || (e[t] = e.content[t]);
        }
      ),
      void 0 === e.separator && (e.separator = this.separator),
      e.filename)
    )
      if (G.call(this.uniqueSourceIndexByFilename, e.filename)) {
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
        content: new W(e),
        separator: (t && t.separator) || ''
      }),
      this
    );
  }
  clone() {
    const e = new Y({ intro: this.intro, separator: this.separator });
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
    const r = new $(e.hires);
    return (
      this.intro && r.advance(this.intro),
      this.sources.forEach((e, i) => {
        i > 0 && r.advance(this.separator);
        const o = e.filename
            ? this.uniqueSourceIndexByFilename[e.filename]
            : -1,
          s = e.content,
          a = D(s.original);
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
          e.file ? F(e.file, t.filename) : t.filename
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
    return new N(this.generateDecodedMap(e));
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
(W.Bundle = Y), (W.SourceMap = N), (W.default = W);
var z = W;
function J(e) {
  throw new Error(
    'Could not dynamically require "' +
      e +
      '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.'
  );
}
var V = {},
  K = {};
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
})(K);
var H = '3.1.10';
!(function (e) {
  var t = c.default,
    n = l.default,
    r = K,
    i = !1,
    o = H,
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
  function b(e, t, n, r, i) {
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
  function y(e) {
    return e.replace(/;(\s*$)/, '$1');
  }
  function x(t, n) {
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
        new x(e, t).compile()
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
    (e.Template = x),
    (e.clearCache = function () {
      e.cache.reset();
    }),
    (x.modes = {
      EVAL: 'eval',
      ESCAPED: 'escaped',
      RAW: 'raw',
      COMMENT: 'comment',
      LITERAL: 'literal'
    }),
    (x.prototype = {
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
              (e = 'rethrow = rethrow || ' + b.toString() + ';\n' + e)),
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
                b
              ]);
            };
        if (o.filename && 'function' == typeof Object.defineProperty) {
          var g = o.filename,
            y = n.basename(g, n.extname(g));
          try {
            Object.defineProperty(d, 'name', {
              value: y,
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
            this.mode = x.modes.EVAL;
            break;
          case r + n + '=':
            this.mode = x.modes.ESCAPED;
            break;
          case r + n + '-':
            this.mode = x.modes.RAW;
            break;
          case r + n + '#':
            this.mode = x.modes.COMMENT;
            break;
          case r + n + n:
            (this.mode = x.modes.LITERAL),
              (this.source +=
                '    ; __append("' + e.replace(r + n + n, r + n) + '")\n');
            break;
          case n + n + i:
            (this.mode = x.modes.LITERAL),
              (this.source +=
                '    ; __append("' + e.replace(n + n + i, n + i) + '")\n');
            break;
          case n + i:
          case '-' + n + i:
          case '_' + n + i:
            this.mode == x.modes.LITERAL && this._addOutput(e),
              (this.mode = null),
              (this.truncate = 0 === e.indexOf('-') || 0 === e.indexOf('_'));
            break;
          default:
            if (this.mode) {
              switch (this.mode) {
                case x.modes.EVAL:
                case x.modes.ESCAPED:
                case x.modes.RAW:
                  e.lastIndexOf('//') > e.lastIndexOf('\n') && (e += '\n');
              }
              switch (this.mode) {
                case x.modes.EVAL:
                  this.source += '    ; ' + e + '\n';
                  break;
                case x.modes.ESCAPED:
                  this.source += '    ; __append(escapeFn(' + y(e) + '))\n';
                  break;
                case x.modes.RAW:
                  this.source += '    ; __append(' + y(e) + ')\n';
                  break;
                case x.modes.COMMENT:
                  break;
                case x.modes.LITERAL:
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
})(V);
var X,
  Z,
  Q,
  ee,
  te,
  ne,
  re,
  ie,
  oe = { exports: {} };
function se() {
  if (ee) return Q;
  ee = 1;
  const e = Z
      ? X
      : ((Z = 1),
        (X = {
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
  Q = n;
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
  function r(e, t) {
    return (e[0] - t[0]) ** 2 + (e[1] - t[1]) ** 2 + (e[2] - t[2]) ** 2;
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
      const i = t[n];
      if (i) return i;
      let o,
        s = 1 / 0;
      for (const t of Object.keys(e)) {
        const i = r(n, e[t]);
        i < s && ((s = i), (o = t));
      }
      return o;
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
    Q
  );
}
function ae() {
  if (ne) return te;
  ne = 1;
  const e = se();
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
  return (te = function (e) {
    const n = t(e),
      i = {},
      o = Object.keys(n);
    for (let e = o.length, t = 0; t < e; t++) {
      const e = o[t];
      null !== n[e].parent && (i[e] = r(e, n));
    }
    return i;
  });
}
function le() {
  if (ie) return re;
  ie = 1;
  const e = se(),
    t = ae(),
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
    (re = n)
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
    void 0 === a && (a = le());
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
})(oe);
const ce = u.default,
  ue = h.default,
  he = (e, t = process.argv) => {
    const n = e.startsWith('-') ? '' : 1 === e.length ? '-' : '--',
      r = t.indexOf(n + e),
      i = t.indexOf('--');
    return -1 !== r && (-1 === i || r < i);
  },
  { env: fe } = process;
let pe;
function de(e) {
  return 0 !== e && { level: e, hasBasic: !0, has256: e >= 2, has16m: e >= 3 };
}
function ge(e, t) {
  if (0 === pe) return 0;
  if (he('color=16m') || he('color=full') || he('color=truecolor')) return 3;
  if (he('color=256')) return 2;
  if (e && !t && void 0 === pe) return 0;
  const n = pe || 0;
  if ('dumb' === fe.TERM) return n;
  if ('win32' === process.platform) {
    const e = ce.release().split('.');
    return Number(e[0]) >= 10 && Number(e[2]) >= 10586
      ? Number(e[2]) >= 14931
        ? 3
        : 2
      : 1;
  }
  if ('CI' in fe)
    return [
      'TRAVIS',
      'CIRCLECI',
      'APPVEYOR',
      'GITLAB_CI',
      'GITHUB_ACTIONS',
      'BUILDKITE'
    ].some(e => e in fe) || 'codeship' === fe.CI_NAME
      ? 1
      : n;
  if ('TEAMCITY_VERSION' in fe)
    return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(fe.TEAMCITY_VERSION) ? 1 : 0;
  if ('truecolor' === fe.COLORTERM) return 3;
  if ('TERM_PROGRAM' in fe) {
    const e = parseInt((fe.TERM_PROGRAM_VERSION || '').split('.')[0], 10);
    switch (fe.TERM_PROGRAM) {
      case 'iTerm.app':
        return e >= 3 ? 3 : 2;
      case 'Apple_Terminal':
        return 2;
    }
  }
  return /-256(color)?$/i.test(fe.TERM)
    ? 2
    : /^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(
        fe.TERM
      ) || 'COLORTERM' in fe
    ? 1
    : n;
}
he('no-color') || he('no-colors') || he('color=false') || he('color=never')
  ? (pe = 0)
  : (he('color') || he('colors') || he('color=true') || he('color=always')) &&
    (pe = 1),
  'FORCE_COLOR' in fe &&
    (pe =
      'true' === fe.FORCE_COLOR
        ? 1
        : 'false' === fe.FORCE_COLOR
        ? 0
        : 0 === fe.FORCE_COLOR.length
        ? 1
        : Math.min(parseInt(fe.FORCE_COLOR, 10), 3));
var me = {
  supportsColor: function (e) {
    return de(ge(e, e && e.isTTY));
  },
  stdout: de(ge(!0, ue.isatty(1))),
  stderr: de(ge(!0, ue.isatty(2)))
};
var be,
  ye,
  xe = {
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
const we = oe.exports,
  { stdout: ve, stderr: ke } = me,
  { stringReplaceAll: Ce, stringEncaseCRLFWithFirstIndex: Se } = xe,
  { isArray: Oe } = Array,
  _e = ['ansi', 'ansi', 'ansi256', 'ansi16m'],
  Ae = Object.create(null);
class Ee {
  constructor(e) {
    return je(e);
  }
}
const je = e => {
  const t = {};
  return (
    ((e, t = {}) => {
      if (
        t.level &&
        !(Number.isInteger(t.level) && t.level >= 0 && t.level <= 3)
      )
        throw new Error('The `level` option should be an integer from 0 to 3');
      const n = ve ? ve.level : 0;
      e.level = void 0 === t.level ? n : t.level;
    })(t, e),
    (t.template = (...e) => Pe(t.template, ...e)),
    Object.setPrototypeOf(t, Ie.prototype),
    Object.setPrototypeOf(t.template, t),
    (t.template.constructor = () => {
      throw new Error(
        '`chalk.constructor()` is deprecated. Use `new chalk.Instance()` instead.'
      );
    }),
    (t.template.Instance = Ee),
    t.template
  );
};
function Ie(e) {
  return je(e);
}
for (const [e, t] of Object.entries(we))
  Ae[e] = {
    get() {
      const n = Ne(this, Le(t.open, t.close, this._styler), this._isEmpty);
      return Object.defineProperty(this, e, { value: n }), n;
    }
  };
Ae.visible = {
  get() {
    const e = Ne(this, this._styler, !0);
    return Object.defineProperty(this, 'visible', { value: e }), e;
  }
};
const Me = ['rgb', 'hex', 'keyword', 'hsl', 'hsv', 'hwb', 'ansi', 'ansi256'];
for (const e of Me)
  Ae[e] = {
    get() {
      const { level: t } = this;
      return function (...n) {
        const r = Le(we.color[_e[t]][e](...n), we.color.close, this._styler);
        return Ne(this, r, this._isEmpty);
      };
    }
  };
for (const e of Me) {
  Ae['bg' + e[0].toUpperCase() + e.slice(1)] = {
    get() {
      const { level: t } = this;
      return function (...n) {
        const r = Le(
          we.bgColor[_e[t]][e](...n),
          we.bgColor.close,
          this._styler
        );
        return Ne(this, r, this._isEmpty);
      };
    }
  };
}
const Te = Object.defineProperties(() => {}, {
    ...Ae,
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
  Le = (e, t, n) => {
    let r, i;
    return (
      void 0 === n
        ? ((r = e), (i = t))
        : ((r = n.openAll + e), (i = t + n.closeAll)),
      { open: e, close: t, openAll: r, closeAll: i, parent: n }
    );
  },
  Ne = (e, t, n) => {
    const r = (...e) =>
      Oe(e[0]) && Oe(e[0].raw)
        ? Fe(r, Pe(r, ...e))
        : Fe(r, 1 === e.length ? '' + e[0] : e.join(' '));
    return (
      Object.setPrototypeOf(r, Te),
      (r._generator = e),
      (r._styler = t),
      (r._isEmpty = n),
      r
    );
  },
  Fe = (e, t) => {
    if (e.level <= 0 || !t) return e._isEmpty ? '' : t;
    let n = e._styler;
    if (void 0 === n) return t;
    const { openAll: r, closeAll: i } = n;
    if (-1 !== t.indexOf(''))
      for (; void 0 !== n; ) (t = Ce(t, n.close, n.open)), (n = n.parent);
    const o = t.indexOf('\n');
    return -1 !== o && (t = Se(t, i, r, o)), r + t + i;
  };
let Re;
const Pe = (e, ...t) => {
  const [n] = t;
  if (!Oe(n) || !Oe(n.raw)) return t.join(' ');
  const r = t.slice(1),
    i = [n.raw[0]];
  for (let e = 1; e < n.length; e++)
    i.push(String(r[e - 1]).replace(/[{}\\]/g, '\\$&'), String(n.raw[e]));
  return (
    void 0 === Re &&
      (Re = (function () {
        if (ye) return be;
        ye = 1;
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
          (be = (t, n) => {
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
          be
        );
      })()),
    Re(e, i.join(''))
  );
};
Object.defineProperties(Ie.prototype, Ae);
const De = Ie();
(De.supportsColor = ve),
  (De.stderr = Ie({ level: ke ? ke.level : 0 })),
  (De.stderr.supportsColor = ke);
var Ue = De;
var $e = {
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
  qe = {},
  Be = {},
  We = {};
function Ge(e) {
  return null == e;
}
function Ye(e, t) {
  let n = '';
  const r = e.reason || '(unknown reason)';
  return e.mark
    ? (e.mark.name && (n += 'in "' + e.mark.name + '" '),
      (n += '(' + (e.mark.line + 1) + ':' + (e.mark.column + 1) + ')'),
      !t && e.mark.snippet && (n += '\n\n' + e.mark.snippet),
      r + ' ' + n)
    : r;
}
function ze(e, t) {
  Error.call(this),
    (this.name = 'YAMLException'),
    (this.reason = e),
    (this.mark = t),
    (this.message = Ye(this, !1)),
    Error.captureStackTrace
      ? Error.captureStackTrace(this, this.constructor)
      : (this.stack = new Error().stack || '');
}
(We.isNothing = Ge),
  (We.isObject = function (e) {
    return 'object' == typeof e && null !== e;
  }),
  (We.toArray = function (e) {
    return Array.isArray(e) ? e : Ge(e) ? [] : [e];
  }),
  (We.repeat = function (e, t) {
    let n = '';
    for (let r = 0; r < t; r += 1) n += e;
    return n;
  }),
  (We.isNegativeZero = function (e) {
    return 0 === e && Number.NEGATIVE_INFINITY === 1 / e;
  }),
  (We.extend = function (e, t) {
    if (t) {
      const n = Object.keys(t);
      for (let r = 0, i = n.length; r < i; r += 1) {
        const i = n[r];
        e[i] = t[i];
      }
    }
    return e;
  }),
  (ze.prototype = Object.create(Error.prototype)),
  (ze.prototype.constructor = ze),
  (ze.prototype.toString = function (e) {
    return this.name + ': ' + Ye(this, e);
  });
var Je = ze;
const Ve = We;
function Ke(e, t, n, r, i) {
  let o = '',
    s = '';
  const a = Math.floor(i / 2) - 1;
  return (
    r - t > a && ((o = ' ... '), (t = r - a + o.length)),
    n - r > a && ((s = ' ...'), (n = r + a - s.length)),
    { str: o + e.slice(t, n).replace(/\t/g, '→') + s, pos: r - t + o.length }
  );
}
function He(e, t) {
  return Ve.repeat(' ', t - e.length) + e;
}
var Xe = function (e, t) {
    if (((t = Object.create(t || null)), !e.buffer)) return null;
    t.maxLength || (t.maxLength = 79),
      'number' != typeof t.indent && (t.indent = 1),
      'number' != typeof t.linesBefore && (t.linesBefore = 3),
      'number' != typeof t.linesAfter && (t.linesAfter = 2);
    const n = /\r?\n|\r|\0/g,
      r = [0],
      i = [];
    let o,
      s = -1;
    for (; (o = n.exec(e.buffer)); )
      i.push(o.index),
        r.push(o.index + o[0].length),
        e.position <= o.index && s < 0 && (s = r.length - 2);
    s < 0 && (s = r.length - 1);
    let a = '';
    const l = Math.min(e.line + t.linesAfter, i.length).toString().length,
      c = t.maxLength - (t.indent + l + 3);
    for (let n = 1; n <= t.linesBefore && !(s - n < 0); n++) {
      const o = Ke(
        e.buffer,
        r[s - n],
        i[s - n],
        e.position - (r[s] - r[s - n]),
        c
      );
      a =
        Ve.repeat(' ', t.indent) +
        He((e.line - n + 1).toString(), l) +
        ' | ' +
        o.str +
        '\n' +
        a;
    }
    const u = Ke(e.buffer, r[s], i[s], e.position, c);
    (a +=
      Ve.repeat(' ', t.indent) +
      He((e.line + 1).toString(), l) +
      ' | ' +
      u.str +
      '\n'),
      (a += Ve.repeat('-', t.indent + l + 3 + u.pos) + '^\n');
    for (let n = 1; n <= t.linesAfter && !(s + n >= i.length); n++) {
      const o = Ke(
        e.buffer,
        r[s + n],
        i[s + n],
        e.position - (r[s] - r[s + n]),
        c
      );
      a +=
        Ve.repeat(' ', t.indent) +
        He((e.line + n + 1).toString(), l) +
        ' | ' +
        o.str +
        '\n';
    }
    return a.replace(/\n$/, '');
  },
  Ze = { exports: {} };
const Qe = Je,
  et = [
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
  tt = ['scalar', 'sequence', 'mapping'];
var nt = function (e, t) {
  if (
    ((t = t || {}),
    Object.keys(t).forEach(function (t) {
      if (-1 === et.indexOf(t))
        throw new Qe(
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
      const t = {};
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
    -1 === tt.indexOf(this.kind))
  )
    throw new Qe(
      'Unknown kind "' + this.kind + '" is specified for "' + e + '" YAML type.'
    );
};
const rt = Je,
  it = nt;
function ot(e, t) {
  const n = [];
  return (
    e[t].forEach(function (e) {
      let t = n.length;
      n.forEach(function (n, r) {
        n.tag === e.tag && n.kind === e.kind && n.multi === e.multi && (t = r);
      }),
        (n[t] = e);
    }),
    n
  );
}
function st(e) {
  return this.extend(e);
}
st.prototype.extend = function (e) {
  let t = [],
    n = [];
  if (e instanceof it) n.push(e);
  else if (Array.isArray(e)) n = n.concat(e);
  else {
    if (!e || (!Array.isArray(e.implicit) && !Array.isArray(e.explicit)))
      throw new rt(
        'Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })'
      );
    e.implicit && (t = t.concat(e.implicit)),
      e.explicit && (n = n.concat(e.explicit));
  }
  t.forEach(function (e) {
    if (!(e instanceof it))
      throw new rt(
        'Specified list of YAML types (or a single Type object) contains a non-Type object.'
      );
    if (e.loadKind && 'scalar' !== e.loadKind)
      throw new rt(
        'There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.'
      );
    if (e.multi)
      throw new rt(
        'There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.'
      );
  }),
    n.forEach(function (e) {
      if (!(e instanceof it))
        throw new rt(
          'Specified list of YAML types (or a single Type object) contains a non-Type object.'
        );
    });
  const r = Object.create(st.prototype);
  return (
    (r.implicit = (this.implicit || []).concat(t)),
    (r.explicit = (this.explicit || []).concat(n)),
    (r.compiledImplicit = ot(r, 'implicit')),
    (r.compiledExplicit = ot(r, 'explicit')),
    (r.compiledTypeMap = (function () {
      const e = {
        scalar: {},
        sequence: {},
        mapping: {},
        fallback: {},
        multi: { scalar: [], sequence: [], mapping: [], fallback: [] }
      };
      function t(t) {
        t.multi
          ? (e.multi[t.kind].push(t), e.multi.fallback.push(t))
          : (e[t.kind][t.tag] = e.fallback[t.tag] = t);
      }
      for (let e = 0, n = arguments.length; e < n; e += 1)
        arguments[e].forEach(t);
      return e;
    })(r.compiledImplicit, r.compiledExplicit)),
    r
  );
};
var at = st;
var lt = new nt('tag:yaml.org,2002:str', {
  kind: 'scalar',
  construct: function (e) {
    return null !== e ? e : '';
  }
});
var ct = new nt('tag:yaml.org,2002:seq', {
  kind: 'sequence',
  construct: function (e) {
    return null !== e ? e : [];
  }
});
var ut = new nt('tag:yaml.org,2002:map', {
  kind: 'mapping',
  construct: function (e) {
    return null !== e ? e : {};
  }
});
var ht = new at({ explicit: [lt, ct, ut] });
var ft = new nt('tag:yaml.org,2002:null', {
  kind: 'scalar',
  resolve: function (e) {
    if (null === e) return !0;
    const t = e.length;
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
var pt = new nt('tag:yaml.org,2002:bool', {
  kind: 'scalar',
  resolve: function (e) {
    if (null === e) return !1;
    const t = e.length;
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
});
const dt = We;
function gt(e) {
  return (e >= 48 && e <= 57) || (e >= 65 && e <= 70) || (e >= 97 && e <= 102);
}
function mt(e) {
  return e >= 48 && e <= 55;
}
function bt(e) {
  return e >= 48 && e <= 57;
}
function yt(e) {
  let t = e,
    n = 1,
    r = t[0];
  if (
    (('-' !== r && '+' !== r) ||
      ('-' === r && (n = -1), (t = t.slice(1)), (r = t[0])),
    '0' === t)
  )
    return 0;
  if ('0' === r) {
    if ('b' === t[1]) return n * parseInt(t.slice(2), 2);
    if ('x' === t[1]) return n * parseInt(t.slice(2), 16);
    if ('o' === t[1]) return n * parseInt(t.slice(2), 8);
  }
  return n * parseInt(t, 10);
}
var xt = new nt('tag:yaml.org,2002:int', {
  kind: 'scalar',
  resolve: function (e) {
    if (null === e) return !1;
    const t = e.length;
    let n = 0,
      r = !1;
    if (!t) return !1;
    let i = e[n];
    if ((('-' !== i && '+' !== i) || (i = e[++n]), '0' === i)) {
      if (n + 1 === t) return !0;
      if (((i = e[++n]), 'b' === i)) {
        for (n++; n < t; n++) {
          if (((i = e[n]), '0' !== i && '1' !== i)) return !1;
          r = !0;
        }
        return r && Number.isFinite(yt(e));
      }
      if ('x' === i) {
        for (n++; n < t; n++) {
          if (!gt(e.charCodeAt(n))) return !1;
          r = !0;
        }
        return r && Number.isFinite(yt(e));
      }
      if ('o' === i) {
        for (n++; n < t; n++) {
          if (!mt(e.charCodeAt(n))) return !1;
          r = !0;
        }
        return r && Number.isFinite(yt(e));
      }
    }
    for (; n < t; n++) {
      if (!bt(e.charCodeAt(n))) return !1;
      r = !0;
    }
    return !!r && Number.isFinite(yt(e));
  },
  construct: function (e) {
    return yt(e);
  },
  predicate: function (e) {
    return (
      '[object Number]' === Object.prototype.toString.call(e) &&
      e % 1 == 0 &&
      !dt.isNegativeZero(e)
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
});
const wt = We,
  vt = nt,
  kt = new RegExp(
    '^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$'
  ),
  Ct = new RegExp('^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$');
const St = /^[-+]?[0-9]+e/;
var Ot = new vt('tag:yaml.org,2002:float', {
    kind: 'scalar',
    resolve: function (e) {
      return (
        null !== e &&
        !!kt.test(e) &&
        (!!Number.isFinite(parseFloat(e, 10)) || Ct.test(e))
      );
    },
    construct: function (e) {
      let t = e.toLowerCase();
      const n = '-' === t[0] ? -1 : 1;
      return (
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
        (e % 1 != 0 || wt.isNegativeZero(e))
      );
    },
    represent: function (e, t) {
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
      else if (wt.isNegativeZero(e)) return '-0.0';
      const n = e.toString(10);
      return St.test(n) ? n.replace('e', '.e') : n;
    },
    defaultStyle: 'lowercase'
  }),
  _t = ht.extend({ implicit: [ft, pt, xt, Ot] });
(Ze.exports = _t), g(Ze.exports);
const At = nt,
  Et = new RegExp('^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$'),
  jt = new RegExp(
    '^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$'
  );
var It = new At('tag:yaml.org,2002:timestamp', {
  kind: 'scalar',
  resolve: function (e) {
    return null !== e && (null !== Et.exec(e) || null !== jt.exec(e));
  },
  construct: function (e) {
    let t = 0,
      n = null,
      r = Et.exec(e);
    if ((null === r && (r = jt.exec(e)), null === r))
      throw new Error('Date resolve error');
    const i = +r[1],
      o = +r[2] - 1,
      s = +r[3];
    if (!r[4]) return new Date(Date.UTC(i, o, s));
    const a = +r[4],
      l = +r[5],
      c = +r[6];
    if (r[7]) {
      for (t = r[7].slice(0, 3); t.length < 3; ) t += '0';
      t = +t;
    }
    if (r[9]) {
      (n = 6e4 * (60 * +r[10] + +(r[11] || 0))), '-' === r[9] && (n = -n);
    }
    const u = new Date(Date.UTC(i, o, s, a, l, c, t));
    return n && u.setTime(u.getTime() - n), u;
  },
  instanceOf: Date,
  represent: function (e) {
    return e.toISOString();
  }
});
var Mt = new nt('tag:yaml.org,2002:merge', {
  kind: 'scalar',
  resolve: function (e) {
    return '<<' === e || null === e;
  }
});
const Tt =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r';
var Lt = new nt('tag:yaml.org,2002:binary', {
  kind: 'scalar',
  resolve: function (e) {
    if (null === e) return !1;
    let t = 0;
    const n = e.length,
      r = Tt;
    for (let i = 0; i < n; i++) {
      const n = r.indexOf(e.charAt(i));
      if (!(n > 64)) {
        if (n < 0) return !1;
        t += 6;
      }
    }
    return t % 8 == 0;
  },
  construct: function (e) {
    const t = e.replace(/[\r\n=]/g, ''),
      n = t.length,
      r = Tt;
    let i = 0;
    const o = [];
    for (let e = 0; e < n; e++)
      e % 4 == 0 &&
        e &&
        (o.push((i >> 16) & 255), o.push((i >> 8) & 255), o.push(255 & i)),
        (i = (i << 6) | r.indexOf(t.charAt(e)));
    const s = (n % 4) * 6;
    return (
      0 === s
        ? (o.push((i >> 16) & 255), o.push((i >> 8) & 255), o.push(255 & i))
        : 18 === s
        ? (o.push((i >> 10) & 255), o.push((i >> 2) & 255))
        : 12 === s && o.push((i >> 4) & 255),
      new Uint8Array(o)
    );
  },
  predicate: function (e) {
    return '[object Uint8Array]' === Object.prototype.toString.call(e);
  },
  represent: function (e) {
    let t = '',
      n = 0;
    const r = e.length,
      i = Tt;
    for (let o = 0; o < r; o++)
      o % 3 == 0 &&
        o &&
        ((t += i[(n >> 18) & 63]),
        (t += i[(n >> 12) & 63]),
        (t += i[(n >> 6) & 63]),
        (t += i[63 & n])),
        (n = (n << 8) + e[o]);
    const o = r % 3;
    return (
      0 === o
        ? ((t += i[(n >> 18) & 63]),
          (t += i[(n >> 12) & 63]),
          (t += i[(n >> 6) & 63]),
          (t += i[63 & n]))
        : 2 === o
        ? ((t += i[(n >> 10) & 63]),
          (t += i[(n >> 4) & 63]),
          (t += i[(n << 2) & 63]),
          (t += i[64]))
        : 1 === o &&
          ((t += i[(n >> 2) & 63]),
          (t += i[(n << 4) & 63]),
          (t += i[64]),
          (t += i[64])),
      t
    );
  }
});
const Nt = nt,
  Ft = Object.prototype.hasOwnProperty,
  Rt = Object.prototype.toString;
var Pt = new Nt('tag:yaml.org,2002:omap', {
  kind: 'sequence',
  resolve: function (e) {
    if (null === e) return !0;
    const t = [],
      n = e;
    for (let e = 0, r = n.length; e < r; e += 1) {
      const r = n[e];
      let i,
        o = !1;
      if ('[object Object]' !== Rt.call(r)) return !1;
      for (i in r)
        if (Ft.call(r, i)) {
          if (o) return !1;
          o = !0;
        }
      if (!o) return !1;
      if (-1 !== t.indexOf(i)) return !1;
      t.push(i);
    }
    return !0;
  },
  construct: function (e) {
    return null !== e ? e : [];
  }
});
const Dt = nt,
  Ut = Object.prototype.toString;
var $t = new Dt('tag:yaml.org,2002:pairs', {
  kind: 'sequence',
  resolve: function (e) {
    if (null === e) return !0;
    const t = e,
      n = new Array(t.length);
    for (let e = 0, r = t.length; e < r; e += 1) {
      const r = t[e];
      if ('[object Object]' !== Ut.call(r)) return !1;
      const i = Object.keys(r);
      if (1 !== i.length) return !1;
      n[e] = [i[0], r[i[0]]];
    }
    return !0;
  },
  construct: function (e) {
    if (null === e) return [];
    const t = e,
      n = new Array(t.length);
    for (let e = 0, r = t.length; e < r; e += 1) {
      const r = t[e],
        i = Object.keys(r);
      n[e] = [i[0], r[i[0]]];
    }
    return n;
  }
});
const qt = nt,
  Bt = Object.prototype.hasOwnProperty;
var Wt = new qt('tag:yaml.org,2002:set', {
    kind: 'mapping',
    resolve: function (e) {
      if (null === e) return !0;
      const t = e;
      for (const e in t) if (Bt.call(t, e) && null !== t[e]) return !1;
      return !0;
    },
    construct: function (e) {
      return null !== e ? e : {};
    }
  }),
  Gt = Ze.exports.extend({ implicit: [It, Mt], explicit: [Lt, Pt, $t, Wt] });
const Yt = We,
  zt = Je,
  Jt = Xe,
  Vt = Gt,
  Kt = Object.prototype.hasOwnProperty,
  Ht =
    /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
  Xt = /[\x85\u2028\u2029]/,
  Zt = /[,\[\]{}]/,
  Qt = /^(?:!|!!|![0-9A-Za-z-]+!)$/,
  en = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
function tn(e) {
  return Object.prototype.toString.call(e);
}
function nn(e) {
  return 10 === e || 13 === e;
}
function rn(e) {
  return 9 === e || 32 === e;
}
function on(e) {
  return 9 === e || 32 === e || 10 === e || 13 === e;
}
function sn(e) {
  return 44 === e || 91 === e || 93 === e || 123 === e || 125 === e;
}
function an(e) {
  if (e >= 48 && e <= 57) return e - 48;
  const t = 32 | e;
  return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
}
function ln(e) {
  return 120 === e ? 2 : 117 === e ? 4 : 85 === e ? 8 : 0;
}
function cn(e) {
  return e >= 48 && e <= 57 ? e - 48 : -1;
}
function un(e) {
  switch (e) {
    case 48:
      return '\0';
    case 97:
      return '';
    case 98:
      return '\b';
    case 116:
    case 9:
      return '\t';
    case 110:
      return '\n';
    case 118:
      return '\v';
    case 102:
      return '\f';
    case 114:
      return '\r';
    case 101:
      return '';
    case 32:
      return ' ';
    case 34:
      return '"';
    case 47:
      return '/';
    case 92:
      return '\\';
    case 78:
      return '';
    case 95:
      return ' ';
    case 76:
      return '\u2028';
    case 80:
      return '\u2029';
    default:
      return '';
  }
}
function hn(e) {
  return e <= 65535
    ? String.fromCharCode(e)
    : String.fromCharCode(
        55296 + ((e - 65536) >> 10),
        56320 + ((e - 65536) & 1023)
      );
}
function fn(e, t, n) {
  '__proto__' === t
    ? Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: n
      })
    : (e[t] = n);
}
const pn = new Array(256),
  dn = new Array(256);
for (let e = 0; e < 256; e++) (pn[e] = un(e) ? 1 : 0), (dn[e] = un(e));
function gn(e, t) {
  (this.input = e),
    (this.filename = t.filename || null),
    (this.schema = t.schema || Vt),
    (this.onWarning = t.onWarning || null),
    (this.legacy = t.legacy || !1),
    (this.json = t.json || !1),
    (this.listener = t.listener || null),
    (this.maxDepth = 'number' == typeof t.maxDepth ? t.maxDepth : 100),
    (this.maxMergeSeqLength =
      'number' == typeof t.maxMergeSeqLength ? t.maxMergeSeqLength : 20),
    (this.implicitTypes = this.schema.compiledImplicit),
    (this.typeMap = this.schema.compiledTypeMap),
    (this.length = e.length),
    (this.position = 0),
    (this.line = 0),
    (this.lineStart = 0),
    (this.lineIndent = 0),
    (this.depth = 0),
    (this.firstTabInLine = -1),
    (this.documents = []),
    (this.anchorMapTransactions = []);
}
function mn(e, t) {
  const n = {
    name: e.filename,
    buffer: e.input.slice(0, -1),
    position: e.position,
    line: e.line,
    column: e.position - e.lineStart
  };
  return (n.snippet = Jt(n)), new zt(t, n);
}
function bn(e, t) {
  throw mn(e, t);
}
function yn(e, t) {
  e.onWarning && e.onWarning.call(null, mn(e, t));
}
function xn(e, t, n) {
  const r = e.anchorMapTransactions;
  if (0 !== r.length) {
    const n = r[r.length - 1];
    Kt.call(n, t) ||
      (n[t] = { existed: Kt.call(e.anchorMap, t), value: e.anchorMap[t] });
  }
  e.anchorMap[t] = n;
}
function wn(e) {
  return {
    position: e.position,
    line: e.line,
    lineStart: e.lineStart,
    lineIndent: e.lineIndent,
    firstTabInLine: e.firstTabInLine,
    tag: e.tag,
    anchor: e.anchor,
    kind: e.kind,
    result: e.result
  };
}
function vn(e, t) {
  (e.position = t.position),
    (e.line = t.line),
    (e.lineStart = t.lineStart),
    (e.lineIndent = t.lineIndent),
    (e.firstTabInLine = t.firstTabInLine),
    (e.tag = t.tag),
    (e.anchor = t.anchor),
    (e.kind = t.kind),
    (e.result = t.result);
}
const kn = {
  YAML: function (e, t, n) {
    null !== e.version && bn(e, 'duplication of %YAML directive'),
      1 !== n.length && bn(e, 'YAML directive accepts exactly one argument');
    const r = /^([0-9]+)\.([0-9]+)$/.exec(n[0]);
    null === r && bn(e, 'ill-formed argument of the YAML directive');
    const i = parseInt(r[1], 10),
      o = parseInt(r[2], 10);
    1 !== i && bn(e, 'unacceptable YAML version of the document'),
      (e.version = n[0]),
      (e.checkLineBreaks = o < 2),
      1 !== o && 2 !== o && yn(e, 'unsupported YAML version of the document');
  },
  TAG: function (e, t, n) {
    let r;
    2 !== n.length && bn(e, 'TAG directive accepts exactly two arguments');
    const i = n[0];
    (r = n[1]),
      Qt.test(i) ||
        bn(e, 'ill-formed tag handle (first argument) of the TAG directive'),
      Kt.call(e.tagMap, i) &&
        bn(
          e,
          'there is a previously declared suffix for "' + i + '" tag handle'
        ),
      en.test(r) ||
        bn(e, 'ill-formed tag prefix (second argument) of the TAG directive');
    try {
      r = decodeURIComponent(r);
    } catch (t) {
      bn(e, 'tag prefix is malformed: ' + r);
    }
    e.tagMap[i] = r;
  }
};
function Cn(e, t, n, r) {
  if (t < n) {
    const i = e.input.slice(t, n);
    if (r)
      for (let t = 0, n = i.length; t < n; t += 1) {
        const n = i.charCodeAt(t);
        9 === n ||
          (n >= 32 && n <= 1114111) ||
          bn(e, 'expected valid JSON character');
      }
    else Ht.test(i) && bn(e, 'the stream contains non-printable characters');
    e.result += i;
  }
}
function Sn(e, t, n, r) {
  Yt.isObject(n) ||
    bn(e, 'cannot merge mappings; the provided source object is unacceptable');
  const i = Object.keys(n);
  for (let e = 0, o = i.length; e < o; e += 1) {
    const o = i[e];
    Kt.call(t, o) || (fn(t, o, n[o]), (r[o] = !0));
  }
}
function On(e, t, n, r, i, o, s, a, l) {
  if (Array.isArray(i))
    for (
      let t = 0, n = (i = Array.prototype.slice.call(i)).length;
      t < n;
      t += 1
    )
      Array.isArray(i[t]) &&
        bn(e, 'nested arrays are not supported inside keys'),
        'object' == typeof i &&
          '[object Object]' === tn(i[t]) &&
          (i[t] = '[object Object]');
  if (
    ('object' == typeof i &&
      '[object Object]' === tn(i) &&
      (i = '[object Object]'),
    (i = String(i)),
    null === t && (t = {}),
    'tag:yaml.org,2002:merge' === r)
  )
    if (Array.isArray(o)) {
      o.length > e.maxMergeSeqLength &&
        bn(
          e,
          'merge sequence length exceeded maxMergeSeqLength (' +
            e.maxMergeSeqLength +
            ')'
        );
      const r = new Set();
      for (let i = 0, s = o.length; i < s; i += 1) {
        const s = o[i];
        r.has(s) || (r.add(s), Sn(e, t, s, n));
      }
    } else Sn(e, t, o, n);
  else
    e.json ||
      Kt.call(n, i) ||
      !Kt.call(t, i) ||
      ((e.line = s || e.line),
      (e.lineStart = a || e.lineStart),
      (e.position = l || e.position),
      bn(e, 'duplicated mapping key')),
      fn(t, i, o),
      delete n[i];
  return t;
}
function _n(e) {
  const t = e.input.charCodeAt(e.position);
  10 === t
    ? e.position++
    : 13 === t
    ? (e.position++, 10 === e.input.charCodeAt(e.position) && e.position++)
    : bn(e, 'a line break is expected'),
    (e.line += 1),
    (e.lineStart = e.position),
    (e.firstTabInLine = -1);
}
function An(e, t, n) {
  let r = 0,
    i = e.input.charCodeAt(e.position);
  for (; 0 !== i; ) {
    for (; rn(i); )
      9 === i && -1 === e.firstTabInLine && (e.firstTabInLine = e.position),
        (i = e.input.charCodeAt(++e.position));
    if (t && 35 === i)
      do {
        i = e.input.charCodeAt(++e.position);
      } while (10 !== i && 13 !== i && 0 !== i);
    if (!nn(i)) break;
    for (
      _n(e), i = e.input.charCodeAt(e.position), r++, e.lineIndent = 0;
      32 === i;

    )
      e.lineIndent++, (i = e.input.charCodeAt(++e.position));
  }
  return (
    -1 !== n && 0 !== r && e.lineIndent < n && yn(e, 'deficient indentation'), r
  );
}
function En(e) {
  let t = e.position,
    n = e.input.charCodeAt(t);
  return !(
    (45 !== n && 46 !== n) ||
    n !== e.input.charCodeAt(t + 1) ||
    n !== e.input.charCodeAt(t + 2) ||
    ((t += 3), (n = e.input.charCodeAt(t)), 0 !== n && !on(n))
  );
}
function jn(e, t) {
  1 === t ? (e.result += ' ') : t > 1 && (e.result += Yt.repeat('\n', t - 1));
}
function In(e, t) {
  const n = e.tag,
    r = e.anchor,
    i = [];
  let o = !1;
  if (-1 !== e.firstTabInLine) return !1;
  null !== e.anchor && xn(e, e.anchor, i);
  let s = e.input.charCodeAt(e.position);
  for (
    ;
    0 !== s &&
    (-1 !== e.firstTabInLine &&
      ((e.position = e.firstTabInLine),
      bn(e, 'tab characters must not be used in indentation')),
    45 === s);

  ) {
    if (!on(e.input.charCodeAt(e.position + 1))) break;
    if (((o = !0), e.position++, An(e, !0, -1) && e.lineIndent <= t)) {
      i.push(null), (s = e.input.charCodeAt(e.position));
      continue;
    }
    const n = e.line;
    if (
      (Fn(e, t, 3, !1, !0),
      i.push(e.result),
      An(e, !0, -1),
      (s = e.input.charCodeAt(e.position)),
      (e.line === n || e.lineIndent > t) && 0 !== s)
    )
      bn(e, 'bad indentation of a sequence entry');
    else if (e.lineIndent < t) break;
  }
  return (
    !!o &&
    ((e.tag = n), (e.anchor = r), (e.kind = 'sequence'), (e.result = i), !0)
  );
}
function Mn(e, t, n) {
  let r, i, o, s;
  const a = e.tag,
    l = e.anchor,
    c = {},
    u = Object.create(null);
  let h = null,
    f = null,
    p = null,
    d = !1,
    g = !1;
  if (-1 !== e.firstTabInLine) return !1;
  null !== e.anchor && xn(e, e.anchor, c);
  let m = e.input.charCodeAt(e.position);
  for (; 0 !== m; ) {
    d ||
      -1 === e.firstTabInLine ||
      ((e.position = e.firstTabInLine),
      bn(e, 'tab characters must not be used in indentation'));
    const b = e.input.charCodeAt(e.position + 1),
      y = e.line;
    if ((63 !== m && 58 !== m) || !on(b)) {
      if (
        ((i = e.line),
        (o = e.lineStart),
        (s = e.position),
        !Fn(e, n, 2, !1, !0))
      )
        break;
      if (e.line === y) {
        for (m = e.input.charCodeAt(e.position); rn(m); )
          m = e.input.charCodeAt(++e.position);
        if (58 === m)
          (m = e.input.charCodeAt(++e.position)),
            on(m) ||
              bn(
                e,
                'a whitespace character is expected after the key-value separator within a block mapping'
              ),
            d && (On(e, c, u, h, f, null, i, o, s), (h = f = p = null)),
            (g = !0),
            (d = !1),
            (r = !1),
            (h = e.tag),
            (f = e.result);
        else {
          if (!g) return (e.tag = a), (e.anchor = l), !0;
          bn(e, 'can not read an implicit mapping pair; a colon is missed');
        }
      } else {
        if (!g) return (e.tag = a), (e.anchor = l), !0;
        bn(
          e,
          'can not read a block mapping entry; a multiline key may not be an implicit key'
        );
      }
    } else
      63 === m
        ? (d && (On(e, c, u, h, f, null, i, o, s), (h = f = p = null)),
          (g = !0),
          (d = !0),
          (r = !0))
        : d
        ? ((d = !1), (r = !0))
        : bn(
            e,
            'incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line'
          ),
        (e.position += 1),
        (m = b);
    if (
      ((e.line === y || e.lineIndent > t) &&
        (d && ((i = e.line), (o = e.lineStart), (s = e.position)),
        Fn(e, t, 4, !0, r) && (d ? (f = e.result) : (p = e.result)),
        d || (On(e, c, u, h, f, p, i, o, s), (h = f = p = null)),
        An(e, !0, -1),
        (m = e.input.charCodeAt(e.position))),
      (e.line === y || e.lineIndent > t) && 0 !== m)
    )
      bn(e, 'bad indentation of a mapping entry');
    else if (e.lineIndent < t) break;
  }
  return (
    d && On(e, c, u, h, f, null, i, o, s),
    g && ((e.tag = a), (e.anchor = l), (e.kind = 'mapping'), (e.result = c)),
    g
  );
}
function Tn(e) {
  let t,
    n,
    r = !1,
    i = !1,
    o = e.input.charCodeAt(e.position);
  if (33 !== o) return !1;
  null !== e.tag && bn(e, 'duplication of a tag property'),
    (o = e.input.charCodeAt(++e.position)),
    60 === o
      ? ((r = !0), (o = e.input.charCodeAt(++e.position)))
      : 33 === o
      ? ((i = !0), (t = '!!'), (o = e.input.charCodeAt(++e.position)))
      : (t = '!');
  let s = e.position;
  if (r) {
    do {
      o = e.input.charCodeAt(++e.position);
    } while (0 !== o && 62 !== o);
    e.position < e.length
      ? ((n = e.input.slice(s, e.position)),
        (o = e.input.charCodeAt(++e.position)))
      : bn(e, 'unexpected end of the stream within a verbatim tag');
  } else {
    for (; 0 !== o && !on(o); )
      33 === o &&
        (i
          ? bn(e, 'tag suffix cannot contain exclamation marks')
          : ((t = e.input.slice(s - 1, e.position + 1)),
            Qt.test(t) ||
              bn(e, 'named tag handle cannot contain such characters'),
            (i = !0),
            (s = e.position + 1))),
        (o = e.input.charCodeAt(++e.position));
    (n = e.input.slice(s, e.position)),
      Zt.test(n) &&
        bn(e, 'tag suffix cannot contain flow indicator characters');
  }
  n && !en.test(n) && bn(e, 'tag name cannot contain such characters: ' + n);
  try {
    n = decodeURIComponent(n);
  } catch (t) {
    bn(e, 'tag name is malformed: ' + n);
  }
  return (
    r
      ? (e.tag = n)
      : Kt.call(e.tagMap, t)
      ? (e.tag = e.tagMap[t] + n)
      : '!' === t
      ? (e.tag = '!' + n)
      : '!!' === t
      ? (e.tag = 'tag:yaml.org,2002:' + n)
      : bn(e, 'undeclared tag handle "' + t + '"'),
    !0
  );
}
function Ln(e) {
  let t = e.input.charCodeAt(e.position);
  if (38 !== t) return !1;
  null !== e.anchor && bn(e, 'duplication of an anchor property'),
    (t = e.input.charCodeAt(++e.position));
  const n = e.position;
  for (; 0 !== t && !on(t) && !sn(t); ) t = e.input.charCodeAt(++e.position);
  return (
    e.position === n &&
      bn(e, 'name of an anchor node must contain at least one character'),
    (e.anchor = e.input.slice(n, e.position)),
    !0
  );
}
function Nn(e, t, n, r) {
  const i = wn(e);
  return (
    (function (e) {
      e.anchorMapTransactions.push(Object.create(null));
    })(e),
    vn(e, t),
    (e.tag = null),
    (e.anchor = null),
    (e.kind = null),
    (e.result = null),
    Mn(e, n, r) && 'mapping' === e.kind
      ? ((function (e) {
          const t = e.anchorMapTransactions.pop(),
            n = e.anchorMapTransactions;
          if (0 === n.length) return;
          const r = n[n.length - 1],
            i = Object.keys(t);
          for (let e = 0, n = i.length; e < n; e += 1) {
            const n = i[e];
            Kt.call(r, n) || (r[n] = t[n]);
          }
        })(e),
        !0)
      : ((function (e) {
          const t = e.anchorMapTransactions.pop(),
            n = Object.keys(t);
          for (let r = n.length - 1; r >= 0; r -= 1) {
            const i = t[n[r]];
            i.existed
              ? (e.anchorMap[n[r]] = i.value)
              : delete e.anchorMap[n[r]];
          }
        })(e),
        vn(e, i),
        !1)
  );
}
function Fn(e, t, n, r, i) {
  let o,
    s,
    a,
    l,
    c,
    u = 1,
    h = !1,
    f = !1,
    p = null;
  e.depth >= e.maxDepth &&
    bn(e, 'nesting exceeded maxDepth (' + e.maxDepth + ')'),
    (e.depth += 1),
    null !== e.listener && e.listener('open', e),
    (e.tag = null),
    (e.anchor = null),
    (e.kind = null),
    (e.result = null);
  const d = (o = s = 4 === n || 3 === n);
  if (
    (r &&
      An(e, !0, -1) &&
      ((h = !0),
      e.lineIndent > t
        ? (u = 1)
        : e.lineIndent === t
        ? (u = 0)
        : e.lineIndent < t && (u = -1)),
    1 === u)
  )
    for (;;) {
      const n = e.input.charCodeAt(e.position),
        r = wn(e);
      if (
        h &&
        ((33 === n && null !== e.tag) || (38 === n && null !== e.anchor))
      )
        break;
      if (!Tn(e) && !Ln(e)) break;
      null === p && (p = r),
        An(e, !0, -1)
          ? ((h = !0),
            (s = d),
            e.lineIndent > t
              ? (u = 1)
              : e.lineIndent === t
              ? (u = 0)
              : e.lineIndent < t && (u = -1))
          : (s = !1);
    }
  if ((s && (s = h || i), 1 === u || 4 === n))
    if (
      ((l = 1 === n || 2 === n ? t : t + 1),
      (c = e.position - e.lineStart),
      1 === u)
    )
      if (
        (s && (In(e, c) || Mn(e, c, l))) ||
        (function (e, t) {
          let n,
            r,
            i,
            o = !0;
          const s = e.tag;
          let a;
          const l = e.anchor;
          let c, u, h, f;
          const p = Object.create(null);
          let d,
            g,
            m,
            b = e.input.charCodeAt(e.position);
          if (91 === b) (c = 93), (f = !1), (a = []);
          else {
            if (123 !== b) return !1;
            (c = 125), (f = !0), (a = {});
          }
          for (
            null !== e.anchor && xn(e, e.anchor, a),
              b = e.input.charCodeAt(++e.position);
            0 !== b;

          ) {
            if ((An(e, !0, t), (b = e.input.charCodeAt(e.position)), b === c))
              return (
                e.position++,
                (e.tag = s),
                (e.anchor = l),
                (e.kind = f ? 'mapping' : 'sequence'),
                (e.result = a),
                !0
              );
            o
              ? 44 === b && bn(e, "expected the node content, but found ','")
              : bn(e, 'missed comma between flow collection entries'),
              (g = d = m = null),
              (u = h = !1),
              63 === b &&
                on(e.input.charCodeAt(e.position + 1)) &&
                ((u = h = !0), e.position++, An(e, !0, t)),
              (n = e.line),
              (r = e.lineStart),
              (i = e.position),
              Fn(e, t, 1, !1, !0),
              (g = e.tag),
              (d = e.result),
              An(e, !0, t),
              (b = e.input.charCodeAt(e.position)),
              (!h && e.line !== n) ||
                58 !== b ||
                ((u = !0),
                (b = e.input.charCodeAt(++e.position)),
                An(e, !0, t),
                Fn(e, t, 1, !1, !0),
                (m = e.result)),
              f
                ? On(e, a, p, g, d, m, n, r, i)
                : u
                ? a.push(On(e, null, p, g, d, m, n, r, i))
                : a.push(d),
              An(e, !0, t),
              (b = e.input.charCodeAt(e.position)),
              44 === b
                ? ((o = !0), (b = e.input.charCodeAt(++e.position)))
                : (o = !1);
          }
          bn(e, 'unexpected end of the stream within a flow collection');
        })(e, l)
      )
        f = !0;
      else {
        const t = e.input.charCodeAt(e.position);
        (null !== p &&
          d &&
          !s &&
          124 !== t &&
          62 !== t &&
          Nn(e, p, p.position - p.lineStart, l)) ||
        (o &&
          (function (e, t) {
            let n,
              r,
              i = 1,
              o = !1,
              s = !1,
              a = t,
              l = 0,
              c = !1,
              u = e.input.charCodeAt(e.position);
            if (124 === u) n = !1;
            else {
              if (62 !== u) return !1;
              n = !0;
            }
            for (e.kind = 'scalar', e.result = ''; 0 !== u; )
              if (
                ((u = e.input.charCodeAt(++e.position)), 43 === u || 45 === u)
              )
                1 === i
                  ? (i = 43 === u ? 3 : 2)
                  : bn(e, 'repeat of a chomping mode identifier');
              else {
                if (!((r = cn(u)) >= 0)) break;
                0 === r
                  ? bn(
                      e,
                      'bad explicit indentation width of a block scalar; it cannot be less than one'
                    )
                  : s
                  ? bn(e, 'repeat of an indentation width identifier')
                  : ((a = t + r - 1), (s = !0));
              }
            if (rn(u)) {
              do {
                u = e.input.charCodeAt(++e.position);
              } while (rn(u));
              if (35 === u)
                do {
                  u = e.input.charCodeAt(++e.position);
                } while (!nn(u) && 0 !== u);
            }
            for (; 0 !== u; ) {
              for (
                _n(e), e.lineIndent = 0, u = e.input.charCodeAt(e.position);
                (!s || e.lineIndent < a) && 32 === u;

              )
                e.lineIndent++, (u = e.input.charCodeAt(++e.position));
              if ((!s && e.lineIndent > a && (a = e.lineIndent), nn(u))) {
                l++;
                continue;
              }
              if (
                (s || 0 !== a || bn(e, 'missing indentation for block scalar'),
                e.lineIndent < a)
              ) {
                3 === i
                  ? (e.result += Yt.repeat('\n', o ? 1 + l : l))
                  : 1 === i && o && (e.result += '\n');
                break;
              }
              n
                ? rn(u)
                  ? ((c = !0), (e.result += Yt.repeat('\n', o ? 1 + l : l)))
                  : c
                  ? ((c = !1), (e.result += Yt.repeat('\n', l + 1)))
                  : 0 === l
                  ? o && (e.result += ' ')
                  : (e.result += Yt.repeat('\n', l))
                : (e.result += Yt.repeat('\n', o ? 1 + l : l)),
                (o = !0),
                (s = !0),
                (l = 0);
              const t = e.position;
              for (; !nn(u) && 0 !== u; ) u = e.input.charCodeAt(++e.position);
              Cn(e, t, e.position, !1);
            }
            return !0;
          })(e, l)) ||
        (function (e, t) {
          let n,
            r,
            i = e.input.charCodeAt(e.position);
          if (39 !== i) return !1;
          for (
            e.kind = 'scalar', e.result = '', e.position++, n = r = e.position;
            0 !== (i = e.input.charCodeAt(e.position));

          )
            if (39 === i) {
              if (
                (Cn(e, n, e.position, !0),
                (i = e.input.charCodeAt(++e.position)),
                39 !== i)
              )
                return !0;
              (n = e.position), e.position++, (r = e.position);
            } else
              nn(i)
                ? (Cn(e, n, r, !0), jn(e, An(e, !1, t)), (n = r = e.position))
                : e.position === e.lineStart && En(e)
                ? bn(
                    e,
                    'unexpected end of the document within a single quoted scalar'
                  )
                : (e.position++, rn(i) || (r = e.position));
          bn(e, 'unexpected end of the stream within a single quoted scalar');
        })(e, l) ||
        (function (e, t) {
          let n,
            r,
            i,
            o = e.input.charCodeAt(e.position);
          if (34 !== o) return !1;
          for (
            e.kind = 'scalar', e.result = '', e.position++, n = r = e.position;
            0 !== (o = e.input.charCodeAt(e.position));

          ) {
            if (34 === o) return Cn(e, n, e.position, !0), e.position++, !0;
            if (92 === o) {
              if (
                (Cn(e, n, e.position, !0),
                (o = e.input.charCodeAt(++e.position)),
                nn(o))
              )
                An(e, !1, t);
              else if (o < 256 && pn[o]) (e.result += dn[o]), e.position++;
              else if ((i = ln(o)) > 0) {
                let t = i,
                  n = 0;
                for (; t > 0; t--)
                  (o = e.input.charCodeAt(++e.position)),
                    (i = an(o)) >= 0
                      ? (n = (n << 4) + i)
                      : bn(e, 'expected hexadecimal character');
                (e.result += hn(n)), e.position++;
              } else bn(e, 'unknown escape sequence');
              n = r = e.position;
            } else
              nn(o)
                ? (Cn(e, n, r, !0), jn(e, An(e, !1, t)), (n = r = e.position))
                : e.position === e.lineStart && En(e)
                ? bn(
                    e,
                    'unexpected end of the document within a double quoted scalar'
                  )
                : (e.position++, rn(o) || (r = e.position));
          }
          bn(e, 'unexpected end of the stream within a double quoted scalar');
        })(e, l)
          ? (f = !0)
          : !(function (e) {
              let t = e.input.charCodeAt(e.position);
              if (42 !== t) return !1;
              t = e.input.charCodeAt(++e.position);
              const n = e.position;
              for (; 0 !== t && !on(t) && !sn(t); )
                t = e.input.charCodeAt(++e.position);
              e.position === n &&
                bn(
                  e,
                  'name of an alias node must contain at least one character'
                );
              const r = e.input.slice(n, e.position);
              return (
                Kt.call(e.anchorMap, r) ||
                  bn(e, 'unidentified alias "' + r + '"'),
                (e.result = e.anchorMap[r]),
                An(e, !0, -1),
                !0
              );
            })(e)
          ? (function (e, t, n) {
              let r, i, o, s, a, l;
              const c = e.kind,
                u = e.result;
              let h = e.input.charCodeAt(e.position);
              if (
                on(h) ||
                sn(h) ||
                35 === h ||
                38 === h ||
                42 === h ||
                33 === h ||
                124 === h ||
                62 === h ||
                39 === h ||
                34 === h ||
                37 === h ||
                64 === h ||
                96 === h
              )
                return !1;
              if (63 === h || 45 === h) {
                const t = e.input.charCodeAt(e.position + 1);
                if (on(t) || (n && sn(t))) return !1;
              }
              for (
                e.kind = 'scalar', e.result = '', r = i = e.position, o = !1;
                0 !== h;

              ) {
                if (58 === h) {
                  const t = e.input.charCodeAt(e.position + 1);
                  if (on(t) || (n && sn(t))) break;
                } else if (35 === h) {
                  if (on(e.input.charCodeAt(e.position - 1))) break;
                } else {
                  if ((e.position === e.lineStart && En(e)) || (n && sn(h)))
                    break;
                  if (nn(h)) {
                    if (
                      ((s = e.line),
                      (a = e.lineStart),
                      (l = e.lineIndent),
                      An(e, !1, -1),
                      e.lineIndent >= t)
                    ) {
                      (o = !0), (h = e.input.charCodeAt(e.position));
                      continue;
                    }
                    (e.position = i),
                      (e.line = s),
                      (e.lineStart = a),
                      (e.lineIndent = l);
                    break;
                  }
                }
                o &&
                  (Cn(e, r, i, !1),
                  jn(e, e.line - s),
                  (r = i = e.position),
                  (o = !1)),
                  rn(h) || (i = e.position + 1),
                  (h = e.input.charCodeAt(++e.position));
              }
              return (
                Cn(e, r, i, !1),
                !!e.result || ((e.kind = c), (e.result = u), !1)
              );
            })(e, l, 1 === n) && ((f = !0), null === e.tag && (e.tag = '?'))
          : ((f = !0),
            (null === e.tag && null === e.anchor) ||
              bn(e, 'alias node should not have any properties')),
          null !== e.anchor && xn(e, e.anchor, e.result);
      }
    else 0 === u && (f = s && In(e, c));
  if (null === e.tag) null !== e.anchor && xn(e, e.anchor, e.result);
  else if ('?' === e.tag) {
    null !== e.result &&
      'scalar' !== e.kind &&
      bn(
        e,
        'unacceptable node kind for !<?> tag; it should be "scalar", not "' +
          e.kind +
          '"'
      );
    for (let t = 0, n = e.implicitTypes.length; t < n; t += 1)
      if (((a = e.implicitTypes[t]), a.resolve(e.result))) {
        (e.result = a.construct(e.result)),
          (e.tag = a.tag),
          null !== e.anchor && xn(e, e.anchor, e.result);
        break;
      }
  } else if ('!' !== e.tag) {
    if (Kt.call(e.typeMap[e.kind || 'fallback'], e.tag))
      a = e.typeMap[e.kind || 'fallback'][e.tag];
    else {
      a = null;
      const t = e.typeMap.multi[e.kind || 'fallback'];
      for (let n = 0, r = t.length; n < r; n += 1)
        if (e.tag.slice(0, t[n].tag.length) === t[n].tag) {
          a = t[n];
          break;
        }
    }
    a || bn(e, 'unknown tag !<' + e.tag + '>'),
      null !== e.result &&
        a.kind !== e.kind &&
        bn(
          e,
          'unacceptable node kind for !<' +
            e.tag +
            '> tag; it should be "' +
            a.kind +
            '", not "' +
            e.kind +
            '"'
        ),
      a.resolve(e.result, e.tag)
        ? ((e.result = a.construct(e.result, e.tag)),
          null !== e.anchor && xn(e, e.anchor, e.result))
        : bn(e, 'cannot resolve a node with !<' + e.tag + '> explicit tag');
  }
  return (
    null !== e.listener && e.listener('close', e),
    (e.depth -= 1),
    null !== e.tag || null !== e.anchor || f
  );
}
function Rn(e) {
  const t = e.position;
  let n,
    r = !1;
  for (
    e.version = null,
      e.checkLineBreaks = e.legacy,
      e.tagMap = Object.create(null),
      e.anchorMap = Object.create(null);
    0 !== (n = e.input.charCodeAt(e.position)) &&
    (An(e, !0, -1),
    (n = e.input.charCodeAt(e.position)),
    !(e.lineIndent > 0 || 37 !== n));

  ) {
    (r = !0), (n = e.input.charCodeAt(++e.position));
    let t = e.position;
    for (; 0 !== n && !on(n); ) n = e.input.charCodeAt(++e.position);
    const i = e.input.slice(t, e.position),
      o = [];
    for (
      i.length < 1 &&
      bn(e, 'directive name must not be less than one character in length');
      0 !== n;

    ) {
      for (; rn(n); ) n = e.input.charCodeAt(++e.position);
      if (35 === n) {
        do {
          n = e.input.charCodeAt(++e.position);
        } while (0 !== n && !nn(n));
        break;
      }
      if (nn(n)) break;
      for (t = e.position; 0 !== n && !on(n); )
        n = e.input.charCodeAt(++e.position);
      o.push(e.input.slice(t, e.position));
    }
    0 !== n && _n(e),
      Kt.call(kn, i)
        ? kn[i](e, i, o)
        : yn(e, 'unknown document directive "' + i + '"');
  }
  An(e, !0, -1),
    0 === e.lineIndent &&
    45 === e.input.charCodeAt(e.position) &&
    45 === e.input.charCodeAt(e.position + 1) &&
    45 === e.input.charCodeAt(e.position + 2)
      ? ((e.position += 3), An(e, !0, -1))
      : r && bn(e, 'directives end mark is expected'),
    Fn(e, e.lineIndent - 1, 4, !1, !0),
    An(e, !0, -1),
    e.checkLineBreaks &&
      Xt.test(e.input.slice(t, e.position)) &&
      yn(e, 'non-ASCII line breaks are interpreted as content'),
    e.documents.push(e.result),
    e.position === e.lineStart && En(e)
      ? 46 === e.input.charCodeAt(e.position) &&
        ((e.position += 3), An(e, !0, -1))
      : e.position < e.length - 1 &&
        bn(e, 'end of the stream or a document separator is expected');
}
function Pn(e, t) {
  (t = t || {}),
    0 !== (e = String(e)).length &&
      (10 !== e.charCodeAt(e.length - 1) &&
        13 !== e.charCodeAt(e.length - 1) &&
        (e += '\n'),
      65279 === e.charCodeAt(0) && (e = e.slice(1)));
  const n = new gn(e, t),
    r = e.indexOf('\0');
  for (
    -1 !== r && ((n.position = r), bn(n, 'null byte is not allowed in input')),
      n.input += '\0';
    32 === n.input.charCodeAt(n.position);

  )
    (n.lineIndent += 1), (n.position += 1);
  for (; n.position < n.length - 1; ) Rn(n);
  return n.documents;
}
(Be.loadAll = function (e, t, n) {
  null !== t && 'object' == typeof t && void 0 === n && ((n = t), (t = null));
  const r = Pn(e, n);
  if ('function' != typeof t) return r;
  for (let e = 0, n = r.length; e < n; e += 1) t(r[e]);
}),
  (Be.load = function (e, t) {
    const n = Pn(e, t);
    if (0 !== n.length) {
      if (1 === n.length) return n[0];
      throw new zt('expected a single document in the stream, but found more');
    }
  });
var Dn = {};
const Un = We,
  $n = Je,
  qn = Gt,
  Bn = Object.prototype.toString,
  Wn = Object.prototype.hasOwnProperty,
  Gn = 65279,
  Yn = {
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
  zn = [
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
  Jn = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
function Vn(e) {
  let t, n;
  const r = e.toString(16).toUpperCase();
  if (e <= 255) (t = 'x'), (n = 2);
  else if (e <= 65535) (t = 'u'), (n = 4);
  else {
    if (!(e <= 4294967295))
      throw new $n(
        'code point within a string may not be greater than 0xFFFFFFFF'
      );
    (t = 'U'), (n = 8);
  }
  return '\\' + t + Un.repeat('0', n - r.length) + r;
}
function Kn(e) {
  (this.schema = e.schema || qn),
    (this.indent = Math.max(1, e.indent || 2)),
    (this.noArrayIndent = e.noArrayIndent || !1),
    (this.skipInvalid = e.skipInvalid || !1),
    (this.flowLevel = Un.isNothing(e.flowLevel) ? -1 : e.flowLevel),
    (this.styleMap = (function (e, t) {
      if (null === t) return {};
      const n = {},
        r = Object.keys(t);
      for (let i = 0, o = r.length; i < o; i += 1) {
        let o = r[i],
          s = String(t[o]);
        '!!' === o.slice(0, 2) && (o = 'tag:yaml.org,2002:' + o.slice(2));
        const a = e.compiledTypeMap.fallback[o];
        a && Wn.call(a.styleAliases, s) && (s = a.styleAliases[s]), (n[o] = s);
      }
      return n;
    })(this.schema, e.styles || null)),
    (this.sortKeys = e.sortKeys || !1),
    (this.lineWidth = e.lineWidth || 80),
    (this.noRefs = e.noRefs || !1),
    (this.noCompatMode = e.noCompatMode || !1),
    (this.condenseFlow = e.condenseFlow || !1),
    (this.quotingType = '"' === e.quotingType ? 2 : 1),
    (this.forceQuotes = e.forceQuotes || !1),
    (this.replacer = 'function' == typeof e.replacer ? e.replacer : null),
    (this.implicitTypes = this.schema.compiledImplicit),
    (this.explicitTypes = this.schema.compiledExplicit),
    (this.tag = null),
    (this.result = ''),
    (this.duplicates = []),
    (this.usedDuplicates = null);
}
function Hn(e, t) {
  const n = Un.repeat(' ', t);
  let r = 0,
    i = '';
  const o = e.length;
  for (; r < o; ) {
    let t;
    const s = e.indexOf('\n', r);
    -1 === s
      ? ((t = e.slice(r)), (r = o))
      : ((t = e.slice(r, s + 1)), (r = s + 1)),
      t.length && '\n' !== t && (i += n),
      (i += t);
  }
  return i;
}
function Xn(e, t) {
  return '\n' + Un.repeat(' ', e.indent * t);
}
function Zn(e) {
  return 32 === e || 9 === e;
}
function Qn(e) {
  return (
    (e >= 32 && e <= 126) ||
    (e >= 161 && e <= 55295 && 8232 !== e && 8233 !== e) ||
    (e >= 57344 && e <= 65533 && e !== Gn) ||
    (e >= 65536 && e <= 1114111)
  );
}
function er(e) {
  return Qn(e) && e !== Gn && 13 !== e && 10 !== e;
}
function tr(e, t, n) {
  const r = er(e),
    i = r && !Zn(e);
  return (
    ((n
      ? r
      : r && 44 !== e && 91 !== e && 93 !== e && 123 !== e && 125 !== e) &&
      35 !== e &&
      !(58 === t && !i)) ||
    (er(t) && !Zn(t) && 35 === e) ||
    (58 === t && i)
  );
}
function nr(e, t) {
  const n = e.charCodeAt(t);
  let r;
  return n >= 55296 &&
    n <= 56319 &&
    t + 1 < e.length &&
    ((r = e.charCodeAt(t + 1)), r >= 56320 && r <= 57343)
    ? 1024 * (n - 55296) + r - 56320 + 65536
    : n;
}
function rr(e) {
  return /^\n* /.test(e);
}
function ir(e, t, n, r, i, o, s, a) {
  let l,
    c = 0,
    u = null,
    h = !1,
    f = !1;
  const p = -1 !== r;
  let d = -1,
    g =
      Qn((m = nr(e, 0))) &&
      m !== Gn &&
      !Zn(m) &&
      45 !== m &&
      63 !== m &&
      58 !== m &&
      44 !== m &&
      91 !== m &&
      93 !== m &&
      123 !== m &&
      125 !== m &&
      35 !== m &&
      38 !== m &&
      42 !== m &&
      33 !== m &&
      124 !== m &&
      61 !== m &&
      62 !== m &&
      39 !== m &&
      34 !== m &&
      37 !== m &&
      64 !== m &&
      96 !== m &&
      (function (e) {
        return !Zn(e) && 58 !== e;
      })(nr(e, e.length - 1));
  var m;
  if (t || s)
    for (l = 0; l < e.length; c >= 65536 ? (l += 2) : l++) {
      if (((c = nr(e, l)), !Qn(c))) return 5;
      (g = g && tr(c, u, a)), (u = c);
    }
  else {
    for (l = 0; l < e.length; c >= 65536 ? (l += 2) : l++) {
      if (((c = nr(e, l)), 10 === c))
        (h = !0),
          p && ((f = f || (l - d - 1 > r && ' ' !== e[d + 1])), (d = l));
      else if (!Qn(c)) return 5;
      (g = g && tr(c, u, a)), (u = c);
    }
    f = f || (p && l - d - 1 > r && ' ' !== e[d + 1]);
  }
  return h || f
    ? n > 9 && rr(e)
      ? 5
      : s
      ? 2 === o
        ? 5
        : 2
      : f
      ? 4
      : 3
    : !g || s || i(e)
    ? 2 === o
      ? 5
      : 2
    : 1;
}
function or(e, t, n, r, i) {
  e.dump = (function () {
    if (0 === t.length) return 2 === e.quotingType ? '""' : "''";
    if (!e.noCompatMode && (-1 !== zn.indexOf(t) || Jn.test(t)))
      return 2 === e.quotingType ? '"' + t + '"' : "'" + t + "'";
    const o = e.indent * Math.max(1, n),
      s =
        -1 === e.lineWidth
          ? -1
          : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - o),
      a = r || (e.flowLevel > -1 && n >= e.flowLevel);
    switch (
      ir(
        t,
        a,
        e.indent,
        s,
        function (t) {
          return (function (e, t) {
            for (let n = 0, r = e.implicitTypes.length; n < r; n += 1)
              if (e.implicitTypes[n].resolve(t)) return !0;
            return !1;
          })(e, t);
        },
        e.quotingType,
        e.forceQuotes && !r,
        i
      )
    ) {
      case 1:
        return t;
      case 2:
        return "'" + t.replace(/'/g, "''") + "'";
      case 3:
        return '|' + sr(t, e.indent) + ar(Hn(t, o));
      case 4:
        return (
          '>' +
          sr(t, e.indent) +
          ar(
            Hn(
              (function (e, t) {
                const n = /(\n+)([^\n]*)/g;
                let r,
                  i,
                  o = (function () {
                    let r = e.indexOf('\n');
                    return (
                      (r = -1 !== r ? r : e.length),
                      (n.lastIndex = r),
                      lr(e.slice(0, r), t)
                    );
                  })(),
                  s = '\n' === e[0] || ' ' === e[0];
                for (; (i = n.exec(e)); ) {
                  const e = i[1],
                    n = i[2];
                  (r = ' ' === n[0]),
                    (o += e + (s || r || '' === n ? '' : '\n') + lr(n, t)),
                    (s = r);
                }
                return o;
              })(t, s),
              o
            )
          )
        );
      case 5:
        return (
          '"' +
          (function (e) {
            let t = '',
              n = 0;
            for (let r = 0; r < e.length; n >= 65536 ? (r += 2) : r++) {
              n = nr(e, r);
              const i = Yn[n];
              !i && Qn(n)
                ? ((t += e[r]), n >= 65536 && (t += e[r + 1]))
                : (t += i || Vn(n));
            }
            return t;
          })(t) +
          '"'
        );
      default:
        throw new $n('impossible error: invalid scalar style');
    }
  })();
}
function sr(e, t) {
  const n = rr(e) ? String(t) : '',
    r = '\n' === e[e.length - 1];
  return (
    n +
    (r && ('\n' === e[e.length - 2] || '\n' === e) ? '+' : r ? '' : '-') +
    '\n'
  );
}
function ar(e) {
  return '\n' === e[e.length - 1] ? e.slice(0, -1) : e;
}
function lr(e, t) {
  if ('' === e || ' ' === e[0]) return e;
  const n = / [^ ]/g;
  let r,
    i,
    o = 0,
    s = 0,
    a = 0,
    l = '';
  for (; (r = n.exec(e)); )
    (a = r.index),
      a - o > t &&
        ((i = s > o ? s : a), (l += '\n' + e.slice(o, i)), (o = i + 1)),
      (s = a);
  return (
    (l += '\n'),
    e.length - o > t && s > o
      ? (l += e.slice(o, s) + '\n' + e.slice(s + 1))
      : (l += e.slice(o)),
    l.slice(1)
  );
}
function cr(e, t, n, r) {
  let i = '';
  const o = e.tag;
  for (let o = 0, s = n.length; o < s; o += 1) {
    let s = n[o];
    e.replacer && (s = e.replacer.call(n, String(o), s)),
      (hr(e, t + 1, s, !0, !0, !1, !0) ||
        (void 0 === s && hr(e, t + 1, null, !0, !0, !1, !0))) &&
        ((r && '' === i) || (i += Xn(e, t)),
        e.dump && 10 === e.dump.charCodeAt(0) ? (i += '-') : (i += '- '),
        (i += e.dump));
  }
  (e.tag = o), (e.dump = i || '[]');
}
function ur(e, t, n) {
  const r = n ? e.explicitTypes : e.implicitTypes;
  for (let i = 0, o = r.length; i < o; i += 1) {
    const o = r[i];
    if (
      (o.instanceOf || o.predicate) &&
      (!o.instanceOf || ('object' == typeof t && t instanceof o.instanceOf)) &&
      (!o.predicate || o.predicate(t))
    ) {
      if (
        (n
          ? o.multi && o.representName
            ? (e.tag = o.representName(t))
            : (e.tag = o.tag)
          : (e.tag = '?'),
        o.represent)
      ) {
        const n = e.styleMap[o.tag] || o.defaultStyle;
        let r;
        if ('[object Function]' === Bn.call(o.represent)) r = o.represent(t, n);
        else {
          if (!Wn.call(o.represent, n))
            throw new $n(
              '!<' + o.tag + '> tag resolver accepts not "' + n + '" style'
            );
          r = o.represent[n](t, n);
        }
        e.dump = r;
      }
      return !0;
    }
  }
  return !1;
}
function hr(e, t, n, r, i, o, s) {
  (e.tag = null), (e.dump = n), ur(e, n, !1) || ur(e, n, !0);
  const a = Bn.call(e.dump),
    l = r;
  r && (r = e.flowLevel < 0 || e.flowLevel > t);
  const c = '[object Object]' === a || '[object Array]' === a;
  let u, h;
  if (
    (c && ((u = e.duplicates.indexOf(n)), (h = -1 !== u)),
    ((null !== e.tag && '?' !== e.tag) || h || (2 !== e.indent && t > 0)) &&
      (i = !1),
    h && e.usedDuplicates[u])
  )
    e.dump = '*ref_' + u;
  else {
    if (
      (c && h && !e.usedDuplicates[u] && (e.usedDuplicates[u] = !0),
      '[object Object]' === a)
    )
      r && 0 !== Object.keys(e.dump).length
        ? (!(function (e, t, n, r) {
            let i = '';
            const o = e.tag,
              s = Object.keys(n);
            if (!0 === e.sortKeys) s.sort();
            else if ('function' == typeof e.sortKeys) s.sort(e.sortKeys);
            else if (e.sortKeys)
              throw new $n('sortKeys must be a boolean or a function');
            for (let o = 0, a = s.length; o < a; o += 1) {
              let a = '';
              (r && '' === i) || (a += Xn(e, t));
              const l = s[o];
              let c = n[l];
              if (
                (e.replacer && (c = e.replacer.call(n, l, c)),
                !hr(e, t + 1, l, !0, !0, !0))
              )
                continue;
              const u =
                (null !== e.tag && '?' !== e.tag) ||
                (e.dump && e.dump.length > 1024);
              u &&
                (e.dump && 10 === e.dump.charCodeAt(0)
                  ? (a += '?')
                  : (a += '? ')),
                (a += e.dump),
                u && (a += Xn(e, t)),
                hr(e, t + 1, c, !0, u) &&
                  (e.dump && 10 === e.dump.charCodeAt(0)
                    ? (a += ':')
                    : (a += ': '),
                  (a += e.dump),
                  (i += a));
            }
            (e.tag = o), (e.dump = i || '{}');
          })(e, t, e.dump, i),
          h && (e.dump = '&ref_' + u + e.dump))
        : (!(function (e, t, n) {
            let r = '';
            const i = e.tag,
              o = Object.keys(n);
            for (let i = 0, s = o.length; i < s; i += 1) {
              let s = '';
              '' !== r && (s += ', '), e.condenseFlow && (s += '"');
              const a = o[i];
              let l = n[a];
              e.replacer && (l = e.replacer.call(n, a, l)),
                hr(e, t, a, !1, !1) &&
                  (e.dump.length > 1024 && (s += '? '),
                  (s +=
                    e.dump +
                    (e.condenseFlow ? '"' : '') +
                    ':' +
                    (e.condenseFlow ? '' : ' ')),
                  hr(e, t, l, !1, !1) && ((s += e.dump), (r += s)));
            }
            (e.tag = i), (e.dump = '{' + r + '}');
          })(e, t, e.dump),
          h && (e.dump = '&ref_' + u + ' ' + e.dump));
    else if ('[object Array]' === a)
      r && 0 !== e.dump.length
        ? (e.noArrayIndent && !s && t > 0
            ? cr(e, t - 1, e.dump, i)
            : cr(e, t, e.dump, i),
          h && (e.dump = '&ref_' + u + e.dump))
        : (!(function (e, t, n) {
            let r = '';
            const i = e.tag;
            for (let i = 0, o = n.length; i < o; i += 1) {
              let o = n[i];
              e.replacer && (o = e.replacer.call(n, String(i), o)),
                (hr(e, t, o, !1, !1) ||
                  (void 0 === o && hr(e, t, null, !1, !1))) &&
                  ('' !== r && (r += ',' + (e.condenseFlow ? '' : ' ')),
                  (r += e.dump));
            }
            (e.tag = i), (e.dump = '[' + r + ']');
          })(e, t, e.dump),
          h && (e.dump = '&ref_' + u + ' ' + e.dump));
    else {
      if ('[object String]' !== a) {
        if ('[object Undefined]' === a) return !1;
        if (e.skipInvalid) return !1;
        throw new $n('unacceptable kind of an object to dump ' + a);
      }
      '?' !== e.tag && or(e, e.dump, t, o, l);
    }
    if (null !== e.tag && '?' !== e.tag) {
      let t = encodeURI('!' === e.tag[0] ? e.tag.slice(1) : e.tag).replace(
        /!/g,
        '%21'
      );
      (t =
        '!' === e.tag[0]
          ? '!' + t
          : 'tag:yaml.org,2002:' === t.slice(0, 18)
          ? '!!' + t.slice(18)
          : '!<' + t + '>'),
        (e.dump = t + ' ' + e.dump);
    }
  }
  return !0;
}
function fr(e, t) {
  const n = [],
    r = [];
  pr(e, n, r);
  const i = r.length;
  for (let e = 0; e < i; e += 1) t.duplicates.push(n[r[e]]);
  t.usedDuplicates = new Array(i);
}
function pr(e, t, n) {
  if (null !== e && 'object' == typeof e) {
    const r = t.indexOf(e);
    if (-1 !== r) -1 === n.indexOf(r) && n.push(r);
    else if ((t.push(e), Array.isArray(e)))
      for (let r = 0, i = e.length; r < i; r += 1) pr(e[r], t, n);
    else {
      const r = Object.keys(e);
      for (let i = 0, o = r.length; i < o; i += 1) pr(e[r[i]], t, n);
    }
  }
}
Dn.dump = function (e, t) {
  const n = new Kn((t = t || {}));
  n.noRefs || fr(e, n);
  let r = e;
  return (
    n.replacer && (r = n.replacer.call({ '': r }, '', r)),
    hr(n, 0, r, !0, !0) ? n.dump + '\n' : ''
  );
};
const dr = Be,
  gr = Dn;
function mr(e, t) {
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
(qe.Type = nt),
  (qe.Schema = at),
  (qe.FAILSAFE_SCHEMA = ht),
  (qe.JSON_SCHEMA = _t),
  (qe.CORE_SCHEMA = Ze.exports),
  (qe.DEFAULT_SCHEMA = Gt),
  (qe.load = dr.load),
  (qe.loadAll = dr.loadAll),
  (qe.dump = gr.dump),
  (qe.YAMLException = Je),
  (qe.types = {
    binary: Lt,
    float: Ot,
    map: ut,
    null: ft,
    pairs: $t,
    set: Wt,
    timestamp: It,
    bool: pt,
    int: xt,
    merge: Mt,
    omap: Pt,
    seq: ct,
    str: lt
  }),
  (qe.safeLoad = mr('safeLoad', 'load')),
  (qe.safeLoadAll = mr('safeLoadAll', 'loadAll')),
  (qe.safeDump = mr('safeDump', 'dump'));
const br = c.default,
  yr = l.default,
  xr = V,
  wr = Ue,
  { BUILD_SOURCE: vr, SOURCE_CONFIG_NAME: kr } = $e,
  Cr = qe,
  Sr = yr.resolve,
  Or = console.log,
  _r = Sr(__dirname, '../packages'),
  Ar = Sr(__dirname, '../middles'),
  Er = Sr(__dirname, '../compiler-plugin');
wr.level = 1;
let jr = { middles: Ar, packages: _r, 'compiler-plugin': Er };
const Ir = e => (
  e || (e = _r),
  br.readdirSync(e).filter(t => {
    const n = `${e}/${t}`,
      r = `${n}/package.json`;
    if (!br.existsSync(n) || !br.existsSync(r)) return !1;
    if (!br.statSync(n).isDirectory()) return !1;
    const i = J(r);
    return !i.private && i.buildOptions;
  })
);
function Mr(e) {
  return br.existsSync(e);
}
async function Tr(e, t = !0) {
  return new Promise((n, r) => {
    if (!br.existsSync(e)) return n();
    const i = br.statSync(e);
    return i.isFile()
      ? (br.unlinkSync(e), n())
      : i.isDirectory()
      ? void br.rm(e, { recursive: t }, e => (e ? r(e) : n()))
      : n();
  });
}
async function Lr(e, t = 'utf-8') {
  return new Promise((n, r) => {
    if (!Mr(e)) return n(void 0);
    br.readFile(e, t, function (e, t) {
      e && r(e), n(t);
    });
  });
}
async function Nr(e, t = 'utf-8') {
  try {
    if (!e) return;
    const n = await Lr(e, t);
    return JSON.parse(n);
  } catch (e) {
    return;
  }
}
async function Fr(e, t) {
  return new Promise(n => {
    br.writeFile(e, t, 'utf-8', (e, t) => {
      if (e) throw new Error('compiler confiig file fail from write', e);
      n(t);
    });
  });
}
function Rr(e) {
  try {
    const t = br.readFileSync(e, 'utf8');
    return Cr.load(t);
  } catch (e) {
    console.error('reading yaml file fail:', e);
  }
}
var Pr = {
    findModuleSource: function (e) {
      const t = Sr(__dirname, `../${e}`);
      if (!Mr(t)) return !1;
      const n = Ir(t);
      return !!Array.isArray(n) && { source: n, path: t };
    },
    hasOwn: function (e, t) {
      return Object.prototype.hasOwnProperty.call(e, t);
    },
    loadYamlFile: Rr,
    initModuleConfig: function () {
      const { packages: e } = Rr(Sr(process.cwd(), 'pnpm-workspace.yaml'));
      return (
        (jr = e.reduce((e, t) => {
          const n = t.split('/').shift();
          return Object.assign(e, { [n]: Sr(process.cwd(), n) });
        }, {})),
        e
      );
    },
    changeDirectory: async function (e) {
      await process.chdir(e);
    },
    log: Or,
    setFileAuthority: async function (e, t = '777') {
      try {
        await br.promises.chmod(e, t);
      } catch (t) {
        throw new Error(`Failed to set file/folder permissions: path:${e}`);
      }
    },
    copyFile: async function (e, t) {
      try {
        await br.promises.copyFile(e, t), console.log('copy file success!!');
      } catch (e) {
        throw new Error(`Copy file failed,err:${e}`);
      }
    },
    resolve: Sr,
    loadModuleConfig: async function (e) {
      if (!e) return {};
      const t = Sr(process.cwd(), e, vr, kr);
      return Mr(t) ? Nr(t) : {};
    },
    generateTemplateFile: async function (e = '', t = {}, n = '') {
      return new Promise((r, i) => {
        if (!e || !n) return i(new Error('The params invalid'));
        xr.renderFile(e, t, function (t, o) {
          if (t)
            return i(
              new Error(
                `generator template file fail,filePath:${e},outPath:${n},error:${t}`
              )
            );
          br.writeFileSync(n, o), r(n);
        });
      });
    },
    readJsonFile: Nr,
    cleanDirs: async function (e, t) {
      const n = br.readdirSync(e);
      for (let r = 0; r < n.length; r++) {
        let i = `${e}/${n[r]}`;
        t && (i += `/${t}`), await Tr(i);
      }
    },
    dir: _r,
    middlesDir: Ar,
    write: Fr,
    codeIndent: async function (e = '') {
      if (!e) return !1;
      if (!br.existsSync(e)) return !1;
      try {
        let t = await Lr(e);
        (t = t.replace(/\r|\n/g, '').replace(/\s+/g, ' ')), await Fr(e, t);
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
      return delete require.cache[require.resolve(e)], J(e);
    },
    readFile: Lr,
    getDefaultTargets: Ir,
    formatTarget: function (e, t) {
      if (!e.length) return Ir(t);
      const n = {};
      for (let t = 0; t < e.length; t++) {
        const r = e[t];
        n[r] = !0;
      }
      const r = Ir(t).filter(e => n[e]);
      return r.length
        ? r
        : e.filter(e => {
            const n = Sr(t, e, 'package.json');
            return br.existsSync(n);
          });
    },
    cleanResource: Tr,
    effectivePackage: function (e = '', t) {
      return !!e && Ir(t).indexOf(e) > -1;
    },
    getRootDir: function (e) {
      return jr[e] || _r;
    },
    existPath: Mr
  },
  Dr = '__dswda_webworker_placeholder_worker_function_url__',
  Ur = /[\\^$.*+?()[\]{}|]/g,
  $r = new RegExp('(?:[\'"])' + Dr + '\\d+(?:[\'"])'),
  qr = {
    placeholderCompilerCodeBackquoteRepalce: '__BACKTICK__',
    commonReg:
      /(var|let|const)\s+(\w+)\s+from\s+['"]webworker::(@dswda\/\w+)['"];?/g,
    workerReg: /\s*new\s+Worker\(\)\s*/g,
    importReg: /import\s+(\w+)\s+from\s+['"]webworker::(@dswda\/\w+)['"];/g,
    placeholderWorker: Dr,
    regExpCharactersRegExp: Ur,
    escapeRegExpCharacters: function (e) {
      return e.replace(Ur, '\\$&');
    },
    DEFAULT_SUFFIX: ['.js', '.jsx', '.ts', '.mjs'],
    prefix: 'webworker::',
    regWorkerUrl: $r
  };
function Br(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Wr(e, t) {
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
        if ('string' == typeof e) return Br(e, t);
        var n = {}.toString.call(e).slice(8, -1);
        return (
          'Object' === n && e.constructor && (n = e.constructor.name),
          'Map' === n || 'Set' === n
            ? Array.from(e)
            : 'Arguments' === n ||
              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
            ? Br(e, t)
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
function Gr(e) {
  return (
    (Gr =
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
    Gr(e)
  );
}
function Yr(e) {
  var t = (function (e, t) {
    if ('object' != Gr(e) || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (void 0 !== n) {
      var r = n.call(e, t || 'default');
      if ('object' != Gr(r)) return r;
      throw new TypeError('@@toPrimitive must return a primitive value.');
    }
    return ('string' === t ? String : Number)(e);
  })(e, 'string');
  return 'symbol' == Gr(t) ? t : t + '';
}
function zr(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    (r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      'value' in r && (r.writable = !0),
      Object.defineProperty(e, Yr(r.key), r);
  }
}
function Jr(e, t, n) {
  return (
    (t = Yr(t)) in e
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
function Vr(e, t) {
  var n =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!n) {
    if (
      Array.isArray(e) ||
      (n = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return Kr(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === n && e.constructor && (n = e.constructor.name),
            'Map' === n || 'Set' === n
              ? Array.from(e)
              : 'Arguments' === n ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
              ? Kr(e, t)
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
function Kr(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
var Hr,
  Xr,
  Zr,
  Qr,
  ei,
  ti,
  ni,
  ri = qr.DEFAULT_SUFFIX,
  ii = qr.escapeRegExpCharacters,
  oi = qr.importReg,
  si = qr.commonReg,
  ai = qr.prefix,
  li = qr.regWorkerUrl,
  ci = a.default.get,
  ui = a.default.isFunction,
  hi = a.default.isString,
  fi =
    ((ei = function e(t) {
      var n;
      !(function (e, t) {
        if (!(e instanceof t))
          throw new TypeError('Cannot call a class as a function');
      })(this, e),
        Jr(this, 'dep', new Map()),
        Jr(this, 'config', {
          canTransform: !0,
          pluginOption: null,
          compilerConfig: null
        }),
        (this.config.pluginOption = t),
        (Zr = (function (e) {
          return function () {
            return new RegExp(e);
          };
        })(ci(this.config, 'pluginOption.prefix', ai))),
        (Hr = (function (e) {
          var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : '',
            n = null;
          return function () {
            return (
              n ||
              (n = new RegExp(
                oi.toString().slice(1, -2).replace('webworker::', e),
                t
              ))
            );
          };
        })(ci(this.config, 'pluginOption.prefix', ai), 'g')),
        (Xr = (function (e) {
          var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : '',
            n = null;
          return function () {
            return (
              n ||
              (n = new RegExp(
                si.toString().slice(1, -2).replace('webworker::', e),
                t
              ))
            );
          };
        })(ci(this.config, 'pluginOption.prefix', ai), 'g')),
        (n = ci(this.config, 'pluginOption.extensions', ri)),
        (Qr = new RegExp('('.concat(n.map(ii).join('|'), ')$')));
    }),
    (ti = [
      {
        key: 'parseFn',
        get: function () {
          return ci(this.config, 'pluginOption.parser', null);
        }
      },
      {
        key: 'resolve',
        get: function () {
          return ci(this.config, 'pluginOption.resolve', '');
        }
      },
      {
        key: 'alias',
        get: function () {
          return ci(this.config, 'pluginOption.alias', []);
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
          return Hr();
        }
      },
      {
        key: 'commonReg',
        get: function () {
          return Xr();
        }
      },
      {
        key: 'urlScheme',
        get: function () {
          return Zr();
        }
      },
      {
        key: 'pluginOption',
        get: function () {
          return ci(this.config, 'pluginOption', {});
        }
      },
      {
        key: 'extensions',
        get: function () {
          return ci(this.config, 'pluginOption.extensions', ri);
        }
      },
      {
        key: 'prefix',
        get: function () {
          return ci(this.config, 'pluginOption.prefix', ai);
        }
      },
      {
        key: 'include',
        get: function () {
          return ci(this.config, 'pluginOption.include', []);
        }
      },
      {
        key: 'exclude',
        get: function () {
          return ci(this.config, 'pluginOption.exclude', []);
        }
      },
      {
        key: 'workerPath',
        get: function () {
          return ci(this.config, 'pluginOption.workerPath', []);
        }
      },
      {
        key: 'findAlia',
        value: function (e) {
          if (!e || !hi(e)) return !1;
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
          return 'end' === t && li.test(e);
        }
      },
      {
        key: 'filter',
        value: function (e) {
          var t = ci(this.config, 'pluginOption.filter', null);
          return ui(t)
            ? t(e)
            : function () {
                return !0;
              };
        }
      },
      {
        key: 'checkExtensions',
        value: function (e) {
          return Qr.test(e);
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
          return ci(this.config, 'compilerConfig.input', '');
        }
      },
      {
        key: 'outputPath',
        value: function () {
          return ci(this.config, 'compilerConfig.output', '');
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
            n = Vr(this.dep);
          try {
            for (n.s(); !(t = n.n()).done; ) {
              var r = Wr(t.value, 2),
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
            n = Vr(this.dep);
          try {
            for (n.s(); !(t = n.n()).done; ) {
              var r = Wr(t.value, 2),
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
              n = Vr(this.dep);
            try {
              for (n.s(); !(t = n.n()).done; ) {
                var r = Wr(t.value, 2),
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
    ti && zr(ei.prototype, ti),
    ni && zr(ei, ni),
    Object.defineProperty(ei, 'prototype', { writable: !1 }),
    ei),
  pi = fi,
  di = f.default.normalizePath,
  gi = a.default.get,
  mi = Pr.resolve,
  bi = pi;
function yi(e, t) {
  return e
    ? e.match(t.importReg)
      ? t.importReg
      : e.match(t.commonReg)
      ? t.commonReg
      : null
    : null;
}
var xi = function (e) {
    var t = null;
    function n(t) {
      if (!t) return null;
      var n = {
        handler: t[1],
        from: t[2],
        input: t.slice(-1)[0],
        workerPath: ''
      };
      if (e.hasParseFn) {
        var r = e.parseFn(n);
        return Object.assign(t, {
          handler: gi(r, 'handler', ''),
          from: gi(r, 'from', ''),
          input: gi(r, 'input', ''),
          workerPath: gi(r, 'workerPath', '')
        });
      }
      return (
        (n.from = (function (e) {
          var t =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : new bi();
          if (e.startsWith('./')) return mi(e, t.resolve || '');
          if (e.startsWith('/')) return e;
          if (e.startsWith('@')) {
            var n = t.findAlia(e.split('/').shift());
            return mi(e.slice(1), n || t.resolve || '');
          }
          return e;
        })(di(n.from), e)),
        Object.assign(t, n)
      );
    }
    return function (r) {
      return n(t ? t.exec(r) : (t = yi(r, e)).exec(r));
    };
  },
  wi =
    (String.prototype.matchAll,
    function (e) {
      return RegExp('\\s*new\\s+'.concat(e, '\\(\\)\\s*'), 'g');
    }),
  vi = '__worker_code_storage__',
  ki = {
    STATUS: { SUCCESS: 'success', ERROR: 'error', WARNING: 'warning' },
    workerCodeName: vi,
    workerCodeClosingNote: '// '.concat(vi, ' note!!!'),
    workerDefaultUrlName: '__worker_default_url__',
    workerCreateFunctionParam: '__worker_create_function_param_url'
  },
  Ci = a.default.isArray,
  Si = a.default.isFunction,
  Oi = a.default.isObject,
  _i = a.default.isString,
  Ai = z,
  Ei = l.default,
  ji = Pr.readFile,
  Ii = f.default.createFilter,
  Mi = qr.placeholderWorker,
  Ti = qr.DEFAULT_SUFFIX,
  Li = qr.prefix,
  Ni = qr.regWorkerUrl,
  Fi = pi,
  Ri = wi,
  Pi = xi,
  Di = ki.workerCodeName,
  Ui = ki.workerCodeClosingNote,
  $i = ki.workerCreateFunctionParam,
  qi = new Function(
    $i,
    'return `(('
      .concat($i, ')=>{\n    let ')
      .concat(Di, " = '${")
      .concat($i, " || placeholderWorker}';\n    ")
      .concat(Ui, '\n    return new Worker(')
      .concat(Di, ');\n  })()`')
  );
function Bi(e, t, n) {
  var r =
    arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 'start';
  return !!n.checkWorker(e, r) && !!n.checkExtensions(t) && !!n.filter(t);
}
function Wi(e) {
  return e ? (Ci(e) ? e : [e]) : [];
}
function Gi(e) {
  return e ? (Ci(e) ? e : [e]) : [];
}
function Yi(e) {
  return e && Ci(e) ? e : Ti;
}
function zi(e) {
  return e && Si(e) ? e : null;
}
function Ji(e) {
  return e && Ci(e)
    ? e.filter(function (e) {
        return Oi(e);
      })
    : [];
}
function Vi(e) {
  return e && _i(e) ? e : '';
}
function Ki(e) {
  (e && Oi(e)) || (e = {});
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
      include: Wi(n),
      exclude: Gi(r),
      prefix: e.prefix || Li,
      extensions: Yi(s),
      parser: zi(a),
      workerPath: o || '',
      resolve: Vi(c),
      alias: Ji(l)
    };
  return (
    (function (e, t) {
      if (Si(e)) return delete t.include, delete t.exclude, t;
      var n = t.include,
        r = t.exclude,
        i = {};
      t.resolve && (i.resolve = t.resolve), (t.filter = Ii(n, r, i));
    })(i, u),
    u
  );
}
function Hi(e) {
  var t = new Blob([e]);
  return URL.createObjectURL(t);
}
function Xi() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '',
    t = Ei.basename(e).match(/^(.*)\.global(?:-prod)?\.js$/);
  return t ? t[1] : '';
}
function Zi(e, t, n) {
  return Qi.apply(this, arguments);
}
function Qi() {
  return (
    (Qi = d(
      E.mark(function e(t, n, r) {
        var i, o, s, a, l, c, u, h;
        return E.wrap(
          function (e) {
            for (;;)
              switch ((e.prev = e.next)) {
                case 0:
                  if ('string' != typeof r || !r.length) {
                    e.next = 1;
                    break;
                  }
                  (u = r), (e.next = 3);
                  break;
                case 1:
                  return (e.next = 2), ji(t);
                case 2:
                  u = e.sent;
                case 3:
                  if ((i = u)) {
                    e.next = 4;
                    break;
                  }
                  return e.abrupt('return', !1);
                case 4:
                  if (!n) {
                    e.next = 6;
                    break;
                  }
                  return (e.next = 5), ji(n);
                case 5:
                  (o = e.sent) && (i += o);
                case 6:
                  return (
                    (e.prev = 6),
                    (s = require('terser')),
                    (a = s.minify),
                    (e.next = 7),
                    a(i, { sourceMap: !1, mangle: !0, compress: !0 })
                  );
                case 7:
                  (l = e.sent) && l.code && (i = l.code), (e.next = 9);
                  break;
                case 8:
                  (e.prev = 8),
                    (h = e.catch(6)),
                    console.warn(
                      '[Rollup Worker Plugin] Terser minify failed:',
                      h
                    );
                case 9:
                  return (c = eo(i)), e.abrupt('return', c);
                case 10:
                case 'end':
                  return e.stop();
              }
          },
          e,
          null,
          [[6, 8]]
        );
      })
    )),
    Qi.apply(this, arguments)
  );
}
function eo(e) {
  return {
    equipment: '\n// @ts-ignore \n' + Hi.toString(),
    materials: ''.concat(Hi.name, '(').concat(JSON.stringify(e), ')')
  };
}
function to(e, t, n, r) {
  return (e = e.replace(t, n)) + r;
}
var no = function (e) {
  var t = Ki(e),
    n = new Fi(t);
  return {
    name: '@dswda/rollup-plugin-worker',
    options: function (e) {
      n.setConfig(e);
    },
    resolveId: function (e, t) {
      var r = this;
      return d(
        E.mark(function i() {
          var o, s, a;
          return E.wrap(function (i) {
            for (;;)
              switch ((i.prev = i.next)) {
                case 0:
                  if (n.urlScheme.test(e)) {
                    i.next = 1;
                    break;
                  }
                  return i.abrupt('return', null);
                case 1:
                  return (
                    (o = e.slice(Li.length)), (i.next = 2), r.resolve(o, t)
                  );
                case 2:
                  if ((s = i.sent)) {
                    i.next = 3;
                    break;
                  }
                  throw Error(
                    "Cannot find module '".concat(o, "' from '").concat(t, "'")
                  );
                case 3:
                  return (a = s.newId), i.abrupt('return', Li + a);
                case 4:
                case 'end':
                  return i.stop();
              }
          }, i);
        })
      )();
    },
    transform: function (e, t) {
      return d(
        E.mark(function r() {
          var i, o, s, a, l, c, u, h, f, p, d, g, m;
          return E.wrap(function (r) {
            for (;;)
              switch ((r.prev = r.next)) {
                case 0:
                  if (Bi(e, t, n)) {
                    r.next = 1;
                    break;
                  }
                  return r.abrupt('return', null);
                case 1:
                  for (
                    i = new Ai(e),
                      o = null,
                      s = '',
                      a = '',
                      l = '',
                      c = '',
                      u = Pi(n);
                    null !== (o = u(e));

                  )
                    (s = o.handler),
                      (a = o.from),
                      (l = o.workerPath || ''),
                      i.remove(o.index, o.index + o[0].length);
                  f = Ri(s);
                case 2:
                  if (null === (h = f.exec(e))) {
                    r.next = 4;
                    break;
                  }
                  return (
                    (p = h.index),
                    (d = h.index + h[0].length),
                    (r.next = 3),
                    Zi(a)
                  );
                case 3:
                  (g = r.sent),
                    (m = Mi + Date.now()),
                    g ||
                      ((m = n.hasDepId(t)
                        ? n.getWorkerUrlById(t)
                        : Mi + Date.now()),
                      n.setTransform(!1)),
                    m &&
                      n.addDep(m, {
                        pckName: c,
                        id: t,
                        target: a,
                        worker: l || n.workerPath
                      }),
                    i.overwrite(p, d, qi(m)),
                    (r.next = 2);
                  break;
                case 4:
                  return r.abrupt('return', {
                    code: i.toString(),
                    map: i.generateMap()
                  });
                case 5:
                case 'end':
                  return r.stop();
              }
          }, r);
        })
      )();
    },
    renderChunk: function (e, t) {
      return d(
        E.mark(function r() {
          var i, o, s, a, l, c, u, h, f, p, d;
          return E.wrap(function (r) {
            for (;;)
              switch ((r.prev = r.next)) {
                case 0:
                  if (Bi(e, t.facadeModuleId, n, 'end')) {
                    r.next = 1;
                    break;
                  }
                  return r.abrupt('return', null);
                case 1:
                  if ((i = e.match(Ni))) {
                    r.next = 2;
                    break;
                  }
                  return r.abrupt('return', null);
                case 2:
                  if ((o = i[0])) {
                    r.next = 3;
                    break;
                  }
                  return r.abrupt('return', null);
                case 3:
                  return (
                    (s = n.depConfig(o.slice(1, -1))),
                    (a = Xi(t.fileName || '')),
                    (l = Xi(s.target || '')),
                    (c = a && l && a === l ? e : void 0),
                    (r.next = 4),
                    Zi(s.target, s.worker, c)
                  );
                case 4:
                  if ((u = r.sent)) {
                    r.next = 5;
                    break;
                  }
                  return r.abrupt('return', null);
                case 5:
                  return (
                    (f = (h = u || {}).equipment),
                    (p = h.materials),
                    (d = new Ai(to(e, Ni, p, f))),
                    r.abrupt('return', {
                      code: d.toString(),
                      map: d.generateMap()
                    })
                  );
                case 6:
                case 'end':
                  return r.stop();
              }
          }, r);
        })
      )();
    }
  };
};
exports.default = no;

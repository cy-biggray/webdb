'use strict';
function e(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, 'default')
    ? e.default
    : e;
}
Object.defineProperty(exports, '__esModule', { value: !0 });
var t,
  r = { exports: {} };
((t = r).exports = function (e, t) {
  if (!(e instanceof t))
    throw new TypeError('Cannot call a class as a function');
}),
  (t.exports.__esModule = !0),
  (t.exports.default = t.exports);
var o = e(r.exports),
  n = { exports: {} },
  s = { exports: {} },
  u = { exports: {} };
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
  (e.exports = t), (e.exports.__esModule = !0), (e.exports.default = e.exports);
})(u),
  e(u.exports);
var p = { exports: {} };
!(function (e) {
  var t = u.exports.default;
  (e.exports = function (e, r) {
    if ('object' != t(e) || !e) return e;
    var o = e[Symbol.toPrimitive];
    if (void 0 !== o) {
      var n = o.call(e, r || 'default');
      if ('object' != t(n)) return n;
      throw new TypeError('@@toPrimitive must return a primitive value.');
    }
    return ('string' === r ? String : Number)(e);
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(p),
  e(p.exports),
  (function (e) {
    var t = u.exports.default,
      r = p.exports;
    (e.exports = function (e) {
      var o = r(e, 'string');
      return 'symbol' == t(o) ? o : o + '';
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(s),
  e(s.exports),
  (function (e) {
    var t = s.exports;
    function r(e, r) {
      for (var o = 0; o < r.length; o++) {
        var n = r[o];
        (n.enumerable = n.enumerable || !1),
          (n.configurable = !0),
          'value' in n && (n.writable = !0),
          Object.defineProperty(e, t(n.key), n);
      }
    }
    (e.exports = function (e, t, o) {
      return (
        t && r(e.prototype, t),
        o && r(e, o),
        Object.defineProperty(e, 'prototype', { writable: !1 }),
        e
      );
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(n);
var i = e(n.exports),
  a = require('../build/parser.js'),
  l = (function () {
    return i(
      function e() {
        o(this, e);
      },
      [
        {
          key: 'parse',
          value: function (e) {
            return a.parse(e);
          }
        }
      ]
    );
  })();
exports.default = l;

var parserSql = (function (e) {
  'use strict';
  function t(e) {
    return e &&
      e.__esModule &&
      Object.prototype.hasOwnProperty.call(e, 'default')
      ? e.default
      : e;
  }
  var r,
    o = { exports: {} };
  ((r = o).exports = function (e, t) {
    if (!(e instanceof t))
      throw new TypeError('Cannot call a class as a function');
  }),
    (r.exports.__esModule = !0),
    (r.exports.default = r.exports);
  var n = t(o.exports),
    s = { exports: {} },
    u = { exports: {} },
    p = { exports: {} };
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
  })(p),
    t(p.exports);
  var a = { exports: {} };
  !(function (e) {
    var t = p.exports.default;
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
  })(a),
    t(a.exports),
    (function (e) {
      var t = p.exports.default,
        r = a.exports;
      (e.exports = function (e) {
        var o = r(e, 'string');
        return 'symbol' == t(o) ? o : o + '';
      }),
        (e.exports.__esModule = !0),
        (e.exports.default = e.exports);
    })(u),
    t(u.exports),
    (function (e) {
      var t = u.exports;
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
    })(s);
  var i = t(s.exports),
    l = require('../build/parser.js'),
    f = (function () {
      return i(
        function e() {
          n(this, e);
        },
        [
          {
            key: 'parse',
            value: function (e) {
              return l.parse(e);
            }
          }
        ]
      );
    })();
  return (
    (e.default = f), Object.defineProperty(e, '__esModule', { value: !0 }), e
  );
})({});

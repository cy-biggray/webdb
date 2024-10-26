var parserSql = (function (exports) {
  'use strict';

  function getDefaultExportFromCjs(x) {
    return x &&
      x.__esModule &&
      Object.prototype.hasOwnProperty.call(x, 'default')
      ? x['default']
      : x;
  }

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

  var parser = require('../build/parser.js');
  var Parser = /*#__PURE__*/ (function () {
    function Parser() {
      _classCallCheck(this, Parser);
    }
    return _createClass(Parser, [
      {
        key: 'parse',
        value: function parse(sql) {
          return parser.parse(sql);
        }
      }
    ]);
  })();

  exports['default'] = Parser;

  Object.defineProperty(exports, '__esModule', { value: true });

  return exports;
})({});

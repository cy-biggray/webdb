var parserSql = (function (exports) {
  'use strict';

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

  var parserMini = {};

  (function (exports) {
    var __assign =
      (commonjsGlobal && commonjsGlobal.__assign) ||
      function () {
        return (
          (__assign =
            Object.assign ||
            function (r) {
              for (var n, t = 1, e = arguments.length; t < e; t++)
                for (var u in (n = arguments[t]))
                  Object.prototype.hasOwnProperty.call(n, u) && (r[u] = n[u]);
              return r;
            }),
          __assign.apply(this, arguments)
        );
      };
    Object.defineProperty(exports, '__esModule', { value: !0 }),
      (exports.PeggySyntaxError = exports.parse = void 0);
    var peggyParser = (function () {
      function r(n, t, e, u) {
        var o = Error.call(this, n);
        return (
          Object.setPrototypeOf && Object.setPrototypeOf(o, r.prototype),
          (o.expected = t),
          (o.found = e),
          (o.location = u),
          (o.name = 'SyntaxError'),
          o
        );
      }
      function n(r, n, t) {
        return (
          (t = t || ' '),
          r.length > n
            ? r
            : ((n -= r.length), r + (t += t.repeat(n)).slice(0, n))
        );
      }
      return (
        (function (r, n) {
          function t() {
            this.constructor = r;
          }
          (t.prototype = n.prototype), (r.prototype = new t());
        })(r, Error),
        (r.prototype.format = function (r) {
          var t = 'Error: ' + this.message;
          if (this.location) {
            var e,
              u = null;
            for (e = 0; e < r.length; e++)
              if (r[e].source === this.location.source) {
                u = r[e].text.split(/\r\n|\n|\r/g);
                break;
              }
            var o = this.location.start,
              i =
                this.location.source &&
                'function' == typeof this.location.source.offset
                  ? this.location.source.offset(o)
                  : o,
              a = this.location.source + ':' + i.line + ':' + i.column;
            if (u) {
              var c = this.location.end,
                f = n('', i.line.toString().length, ' '),
                s = u[o.line - 1],
                l =
                  (o.line === c.line ? c.column : s.length + 1) - o.column || 1;
              t +=
                '\n --\x3e ' +
                a +
                '\n' +
                f +
                ' |\n' +
                i.line +
                ' | ' +
                s +
                '\n' +
                f +
                ' | ' +
                n('', o.column - 1, ' ') +
                n('', l, '^');
            } else t += '\n at ' + a;
          }
          return t;
        }),
        (r.buildMessage = function (r, n) {
          var t = {
            literal: function (r) {
              return '"' + u(r.text) + '"';
            },
            class: function (r) {
              var n = r.parts.map(function (r) {
                return Array.isArray(r) ? o(r[0]) + '-' + o(r[1]) : o(r);
              });
              return '[' + (r.inverted ? '^' : '') + n.join('') + ']';
            },
            any: function () {
              return 'any character';
            },
            end: function () {
              return 'end of input';
            },
            other: function (r) {
              return r.description;
            }
          };
          function e(r) {
            return r.charCodeAt(0).toString(16).toUpperCase();
          }
          function u(r) {
            return r
              .replace(/\\/g, '\\\\')
              .replace(/"/g, '\\"')
              .replace(/\0/g, '\\0')
              .replace(/\t/g, '\\t')
              .replace(/\n/g, '\\n')
              .replace(/\r/g, '\\r')
              .replace(/[\x00-\x0F]/g, function (r) {
                return '\\x0' + e(r);
              })
              .replace(/[\x10-\x1F\x7F-\x9F]/g, function (r) {
                return '\\x' + e(r);
              });
          }
          function o(r) {
            return r
              .replace(/\\/g, '\\\\')
              .replace(/\]/g, '\\]')
              .replace(/\^/g, '\\^')
              .replace(/-/g, '\\-')
              .replace(/\0/g, '\\0')
              .replace(/\t/g, '\\t')
              .replace(/\n/g, '\\n')
              .replace(/\r/g, '\\r')
              .replace(/[\x00-\x0F]/g, function (r) {
                return '\\x0' + e(r);
              })
              .replace(/[\x10-\x1F\x7F-\x9F]/g, function (r) {
                return '\\x' + e(r);
              });
          }
          function i(r) {
            return t[r.type](r);
          }
          return (
            'Expected ' +
            (function (r) {
              var n,
                t,
                e = r.map(i);
              if ((e.sort(), e.length > 0)) {
                for (n = 1, t = 1; n < e.length; n++)
                  e[n - 1] !== e[n] && ((e[t] = e[n]), t++);
                e.length = t;
              }
              switch (e.length) {
                case 1:
                  return e[0];
                case 2:
                  return e[0] + ' or ' + e[1];
                default:
                  return e.slice(0, -1).join(', ') + ', or ' + e[e.length - 1];
              }
            })(r) +
            ' but ' +
            (function (r) {
              return r ? '"' + u(r) + '"' : 'end of input';
            })(n) +
            ' found.'
          );
        }),
        {
          StartRules: ['start'],
          SyntaxError: r,
          parse: function (n, t) {
            var e,
              u = {},
              o = (t = void 0 !== t ? t : {}).grammarSource,
              i = { start: le },
              a = le,
              c = '/*',
              f = '*/',
              s = '--',
              l = '#',
              v = ';',
              p = 'order',
              h = 'by',
              d = ',',
              g = '"',
              C = "'",
              b = '`',
              A = 'desc',
              E = 'asc',
              m = 'limit',
              L = 'offset',
              w = '(',
              y = ')',
              x = 'select',
              O = 'distinct',
              S = 'all',
              R = '*',
              T = '.',
              F = 'as',
              I = 'from',
              N = 'left',
              _ = 'outer',
              j = 'join',
              P = 'right',
              D = 'inner',
              U = 'on',
              $ = 'or',
              k = 'and',
              z = 'true',
              J = 'false',
              M = 'null',
              Z = 'not',
              H = 'like',
              G = '>=',
              B = '>',
              K = '<=',
              W = '<>',
              Y = '<',
              q = '==',
              V = '=',
              Q = '!=',
              X = 'where',
              rr = 'delete',
              nr = 'into',
              tr = 'insert',
              er = 'replace',
              ur = 'values',
              or = 'set',
              ir = 'update',
              ar = /^[ \t\n\r]/,
              cr = /^[\n\r]/,
              fr = /^[A-Za-z_]/,
              sr = /^[A-Za-z0-9_:]/,
              lr = /^[^"]/,
              vr = /^[^']/,
              pr = /^[^`]/,
              hr = /^[0-9]/,
              dr = /^[A-Za-z0-9_]/,
              gr = ie([' ', '\t', '\n', '\r'], !1, !1),
              Cr = oe('/*', !1),
              br = oe('*/', !1),
              Ar = { type: 'any' },
              Er = oe('--', !1),
              mr = oe('#', !1),
              Lr = ie(['\n', '\r'], !1, !1),
              wr = oe(';', !1),
              yr = oe('ORDER', !0),
              xr = ie([['A', 'Z'], ['a', 'z'], '_'], !1, !1),
              Or = oe('BY', !0),
              Sr = oe(',', !1),
              Rr = ie([['A', 'Z'], ['a', 'z'], ['0', '9'], '_', ':'], !1, !1),
              Tr = oe('"', !1),
              Fr = ie(['"'], !0, !1),
              Ir = oe("'", !1),
              Nr = ie(["'"], !0, !1),
              _r = oe('`', !1),
              jr = ie(['`'], !0, !1),
              Pr = oe('DESC', !0),
              Dr = oe('ASC', !0),
              Ur = oe('LIMIT', !0),
              $r = ie([['0', '9']], !1, !1),
              kr = oe('OFFSET', !0),
              zr = oe('(', !1),
              Jr = oe(')', !1),
              Mr = oe('SELECT', !0),
              Zr = oe('DISTINCT', !0),
              Hr = oe('ALL', !0),
              Gr = oe('*', !1),
              Br = ie([['A', 'Z'], ['a', 'z'], ['0', '9'], '_'], !1, !1),
              Kr = oe('.', !1),
              Wr = oe('AS', !0),
              Yr = oe('FROM', !0),
              qr = oe('LEFT', !0),
              Vr = oe('OUTER', !0),
              Qr = oe('JOIN', !0),
              Xr = oe('RIGHT', !0),
              rn = oe('INNER', !0),
              nn = oe('ON', !0),
              tn = oe('OR', !0),
              en = oe('AND', !0),
              un = oe('TRUE', !0),
              on = oe('FALSE', !0),
              an = oe('NULL', !0),
              cn = oe('NOT', !0),
              fn = oe('LIKE', !0),
              sn = oe('>=', !1),
              ln = oe('>', !1),
              vn = oe('<=', !1),
              pn = oe('<>', !1),
              hn = oe('<', !1),
              dn = oe('==', !1),
              gn = oe('=', !1),
              Cn = oe('!=', !1),
              bn = oe('WHERE', !0),
              An = oe('DELETE', !0),
              En = oe('INTO', !0),
              mn = oe('INSERT', !0),
              Ln = oe('REPLACE', !0),
              wn = oe('VALUES', !0),
              yn = oe('SET', !0),
              xn = oe('UPDATE', !0),
              On = function (r) {
                return r;
              },
              Sn = function (r, n) {
                return r;
              },
              Rn = function (r, n, t, e) {
                return r;
              },
              Tn = function (r) {
                return r;
              },
              Fn = function (r, n) {
                var t = [];
                return (
                  r && t.push(r),
                  n &&
                    (t = t.concat(
                      n.map(function (r) {
                        return r.pop();
                      })
                    )),
                  t
                );
              },
              In = function (r, n) {
                return { field: r, sequence: n || 'ASC' };
              },
              Nn = function (r) {
                return !0 === vu[r.toUpperCase()];
              },
              _n = function (r) {
                return r;
              },
              jn = function (r, n) {
                return r + n.join('');
              },
              Pn = function (r) {
                return r;
              },
              Dn = function (r) {
                return r.join('');
              },
              Un = function (r) {
                return r.join('');
              },
              $n = function (r) {
                return r.join('');
              },
              kn = function () {
                return 'DESC';
              },
              zn = function () {
                return 'ASC';
              },
              Jn = function (r, n) {
                return n ? r + ',' + n[2] : r;
              },
              Mn = function (r) {
                return r;
              },
              Zn = function (r) {
                return r.join('');
              },
              Hn = function () {
                return 'OFFSET';
              },
              Gn = function (r) {
                return __assign(__assign({}, r[2]), { parentheses_symbol: !0 });
              },
              Bn = function (r, n, t, e, u, o) {
                return {
                  from: t.froms || '',
                  fields: n,
                  join: t.joins || [],
                  where: e,
                  order: u,
                  limit: o
                };
              },
              Kn = function () {
                return 'DISTINCT';
              },
              Wn = function (r, n) {
                return [{ name: '*' }];
              },
              Yn = function (r, n) {
                var t = [];
                return (
                  r && t.push(r),
                  n &&
                    (t = t.concat(
                      n.map(function (r) {
                        return r.pop();
                      })
                    )),
                  t
                );
              },
              qn = function () {
                return 'ALL';
              },
              Vn = function (r) {
                r && r[0];
                return { name: '*' };
              },
              Qn = function (r, n) {
                return { name: r[0] + '' + r[2] + r[4], as: n };
              },
              Xn = function (r, n) {
                return { name: r, as: n };
              },
              rt = function (r) {
                return !0 === vu[r.toUpperCase()];
              },
              nt = function (r) {
                return r;
              },
              tt = function (r) {
                return r;
              },
              et = function (r, n) {
                return r + n.join('');
              },
              ut = function (r) {
                return r;
              },
              ot = function (r) {
                return r;
              },
              it = function (r) {
                if (!0 === vu[r.toUpperCase()])
                  throw new Error(
                    'Error: ' +
                      JSON.stringify(r) +
                      ' is a reserved word, can not as alias clause'
                  );
                return !1;
              },
              at = function (r) {
                return r;
              },
              ct = function (r) {
                return r;
              },
              ft = function (r) {
                return r;
              },
              st = function (r, n) {
                var t = [],
                  e = [];
                if ((r && t.push(r), !n)) return { froms: t, joins: e };
                for (var u = 0; u < n.length; u++) {
                  var o = n[u];
                  o.type ? e.push(o) : t.push(o);
                }
                return { froms: t, joins: e };
              },
              lt = function (r, n) {
                return { name: r, as: n || '' };
              },
              vt = function (r, n) {
                return n ? r + '.' + n[3] : r;
              },
              pt = function (r) {
                return r;
              },
              ht = function (r) {
                return r;
              },
              dt = function (r, n, t) {
                var e = n || {};
                return { name: e.name, as: e.as, type: r, on: t || [] };
              },
              gt = function () {
                return 'LEFT JOIN';
              },
              Ct = function () {
                return 'RIGHT JOIN';
              },
              bt = function () {
                return 'INNER JOIN';
              },
              At = function (r) {
                return r;
              },
              Et = function (r, n) {
                var t = [];
                if ((r && (t = t.concat(r)), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e].pop();
                  t = t.concat(u);
                }
                return t;
              },
              mt = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  t.push(u.pop());
                }
                return t;
              },
              Lt = function () {
                return 'OR';
              },
              wt = function (r, n) {
                var t = {};
                if ((r && Object.assign(t, r), n))
                  for (var e = 0; e < n.length; e++) {
                    var u = n[e].pop();
                    Object.assign(t, u);
                  }
                return t;
              },
              yt = function () {
                return 'AND';
              },
              xt = function (r, n) {
                var t;
                return ((t = {})[r] = n), t;
              },
              Ot = function (r) {
                return r;
              },
              St = function (r, n) {
                return { attr: 'like', value: n };
              },
              Rt = function () {
                return !0;
              },
              Tt = function () {
                return !1;
              },
              Ft = function () {
                return null;
              },
              It = function (r) {
                return r[0] + ' ' + r[2];
              },
              Nt = function () {
                return 'NOT';
              },
              _t = function () {
                return 'LIKE';
              },
              jt = function (r) {
                return vu[r.toUpperCase()];
              },
              Pt = function (r) {
                return { attr: r[0][1], value: r[0][3] };
              },
              Dt = function (r) {
                return r;
              },
              Ut = function (r, n, t, e, u) {
                return { from: n.froms, where: t, order: e, limit: u };
              },
              $t = function (r, n, t) {
                return { into: n, values: t };
              },
              kt = function () {
                return 'insert';
              },
              zt = function () {
                return 'replace';
              },
              Jt = function (r) {
                return r;
              },
              Mt = function (r, n) {
                return r;
              },
              Zt = function (r) {
                return r;
              },
              Ht = function (r, n) {
                var t = [];
                return (
                  r && t.push(r.pop()),
                  n &&
                    n.forEach(function (r) {
                      return t.push(r.pop().pop());
                    }),
                  t
                );
              },
              Gt = function (r, n, t) {
                return { into: n, values: t };
              },
              Bt = function () {
                return 'SET';
              },
              Kt = function (r, n) {
                var t = [];
                return (
                  r && t.push(r),
                  n &&
                    n.forEach(function (r) {
                      return t.push(r.pop());
                    }),
                  t
                );
              },
              Wt = function (r, n, t) {
                var e = { key: { name: n, table: '' }, value: t };
                return r && (e.key.table = r[0]), e;
              },
              Yt = function (r, n, t) {
                return {
                  column: n,
                  value: t,
                  table: r && r[0],
                  keyword: 'values'
                };
              },
              qt = function (r, n) {
                return r + '.' + n;
              },
              Vt = function (r) {
                return r;
              },
              Qt = function (r) {
                return r;
              },
              Xt = function (r, n, t, e, u) {
                return {
                  from: r.froms || '',
                  set: n || [],
                  where: t,
                  order: e,
                  limit: u
                };
              },
              re = 0 | t.peg$currPos,
              ne = [{ line: 1, column: 1 }],
              te = re,
              ee = t.peg$maxFailExpected || [],
              ue = 0 | t.peg$silentFails;
            if (t.startRule) {
              if (!(t.startRule in i))
                throw new Error(
                  'Can\'t start parsing from rule "' + t.startRule + '".'
                );
              a = i[t.startRule];
            }
            function oe(r, n) {
              return { type: 'literal', text: r, ignoreCase: n };
            }
            function ie(r, n, t) {
              return { type: 'class', parts: r, inverted: n, ignoreCase: t };
            }
            function ae(r) {
              var t,
                e = ne[r];
              if (e) return e;
              if (r >= ne.length) t = ne.length - 1;
              else for (t = r; !ne[--t]; );
              for (e = { line: (e = ne[t]).line, column: e.column }; t < r; )
                10 === n.charCodeAt(t)
                  ? (e.line++, (e.column = 1))
                  : e.column++,
                  t++;
              return (ne[r] = e), e;
            }
            function ce(r, n, t) {
              var e = ae(r),
                u = ae(n),
                i = {
                  source: o,
                  start: { offset: r, line: e.line, column: e.column },
                  end: { offset: n, line: u.line, column: u.column }
                };
              return (
                t &&
                  o &&
                  'function' == typeof o.offset &&
                  ((i.start = o.offset(i.start)), (i.end = o.offset(i.end))),
                i
              );
            }
            function fe(r) {
              re < te || (re > te && ((te = re), (ee = [])), ee.push(r));
            }
            function se(n, t, e) {
              return new r(r.buildMessage(n, t), n, t, e);
            }
            function le() {
              var r, t;
              return (
                (r = re),
                ve(),
                (t = (function () {
                  var r, t, e, o, i, a;
                  if (
                    ((r = re),
                    (t = (function () {
                      var r;
                      (r = (function () {
                        var r, n;
                        (r = re),
                          (n = Te()),
                          n !== u
                            ? (ve(),
                              be() === u && null,
                              ve(),
                              Oe() === u && null,
                              (r = Rn(n)))
                            : ((re = r), (r = u));
                        return r;
                      })()),
                        r === u &&
                          ((r = (function () {
                            var r, t, e, o, i, a, c;
                            (r = re),
                              (t = (function () {
                                var r, t, e, o;
                                (r = re),
                                  (t = n.substr(re, 6)),
                                  t.toLowerCase() === ir
                                    ? (re += 6)
                                    : ((t = u), 0 === ue && fe(xn));
                                t !== u
                                  ? ((e = re),
                                    ue++,
                                    (o = Ae()),
                                    ue--,
                                    o === u
                                      ? (e = void 0)
                                      : ((re = e), (e = u)),
                                    e !== u
                                      ? (r = t = [t, e])
                                      : ((re = r), (r = u)))
                                  : ((re = r), (r = u));
                                return r;
                              })()),
                              t !== u
                                ? (ve(),
                                  (e = ze()) !== u
                                    ? (ve(),
                                      cu() !== u
                                        ? (ve(),
                                          (o = fu()) !== u
                                            ? (ve(),
                                              (i = nu()) === u && (i = null),
                                              ve(),
                                              (a = be()) === u && (a = null),
                                              ve(),
                                              (c = Oe()) === u && (c = null),
                                              (r = Xt(e, o, i, a, c)))
                                            : ((re = r), (r = u)))
                                        : ((re = r), (r = u)))
                                    : ((re = r), (r = u)))
                                : ((re = r), (r = u));
                            return r;
                          })()),
                          r === u &&
                            ((r = (function () {
                              var r, n, t, e;
                              (r = re),
                                (n = eu()),
                                n !== u
                                  ? (ve(),
                                    tu() === u && null,
                                    ve(),
                                    (t = Me()) !== u
                                      ? (ve(),
                                        (e = (function () {
                                          var r, n, t;
                                          (r = re),
                                            (n = uu()),
                                            n !== u
                                              ? (ve(),
                                                (t = (function () {
                                                  var r, n, t, e, o, i, a, c;
                                                  if (
                                                    ((r = re),
                                                    (n = ou()),
                                                    n !== u)
                                                  ) {
                                                    for (
                                                      t = [],
                                                        e = re,
                                                        o = ve(),
                                                        (i = Ee()) !== u
                                                          ? ((a = ve()),
                                                            (c = ou()) !== u
                                                              ? (e = o =
                                                                  [o, i, a, c])
                                                              : ((re = e),
                                                                (e = u)))
                                                          : ((re = e), (e = u));
                                                      e !== u;

                                                    )
                                                      t.push(e),
                                                        (e = re),
                                                        (o = ve()),
                                                        (i = Ee()) !== u
                                                          ? ((a = ve()),
                                                            (c = ou()) !== u
                                                              ? (e = o =
                                                                  [o, i, a, c])
                                                              : ((re = e),
                                                                (e = u)))
                                                          : ((re = e), (e = u));
                                                    r = Mt(n);
                                                  } else (re = r), (r = u);
                                                  return r;
                                                })()),
                                                t !== u
                                                  ? (r = Jt(t))
                                                  : ((re = r), (r = u)))
                                              : ((re = r), (r = u));
                                          return r;
                                        })()),
                                        e !== u
                                          ? (ve(), (r = $t(n, t, e)))
                                          : ((re = r), (r = u)))
                                      : ((re = r), (r = u)))
                                  : ((re = r), (r = u));
                              return r;
                            })()),
                            r === u &&
                              ((r = (function () {
                                var r, n, t, e;
                                (r = re),
                                  (n = eu()),
                                  n !== u
                                    ? (ve(),
                                      tu() !== u
                                        ? (ve(),
                                          (t = Me()) !== u
                                            ? (ve(),
                                              cu() !== u
                                                ? (ve(),
                                                  (e = fu()) !== u
                                                    ? (ve(), (r = Gt(n, t, e)))
                                                    : ((re = r), (r = u)))
                                                : ((re = r), (r = u)))
                                            : ((re = r), (r = u)))
                                        : ((re = r), (r = u)))
                                    : ((re = r), (r = u));
                                return r;
                              })()),
                              r === u &&
                                (r = (function () {
                                  var r, t, e, o, i, a, c;
                                  (r = re),
                                    (t = (function () {
                                      var r, t, e, o;
                                      (r = re),
                                        (t = n.substr(re, 6)),
                                        t.toLowerCase() === rr
                                          ? (re += 6)
                                          : ((t = u), 0 === ue && fe(An));
                                      t !== u
                                        ? ((e = re),
                                          ue++,
                                          (o = Ae()),
                                          ue--,
                                          o === u
                                            ? (e = void 0)
                                            : ((re = e), (e = u)),
                                          e !== u
                                            ? (r = t = [t, e])
                                            : ((re = r), (r = u)))
                                        : ((re = r), (r = u));
                                      return r;
                                    })()),
                                    t !== u
                                      ? (ve(),
                                        (e = ze()) === u && (e = null),
                                        ve(),
                                        (o = ke()) !== u
                                          ? (ve(),
                                            (i = nu()) === u && (i = null),
                                            ve(),
                                            (a = be()) === u && (a = null),
                                            ve(),
                                            (c = Oe()) === u && (c = null),
                                            (r = Ut(e, o, i, a, c)))
                                          : ((re = r), (r = u)))
                                      : ((re = r), (r = u));
                                  return r;
                                })()))));
                      return r;
                    })()),
                    t !== u)
                  ) {
                    for (
                      e = [],
                        o = re,
                        i = ve(),
                        (a = Ce()) !== u
                          ? (o = i = [i, a])
                          : ((re = o), (o = u));
                      o !== u;

                    )
                      e.push(o),
                        (o = re),
                        (i = ve()),
                        (a = Ce()) !== u
                          ? (o = i = [i, a])
                          : ((re = o), (o = u));
                    r = Sn(t);
                  } else (re = r), (r = u);
                  return r;
                })()),
                t !== u ? (r = On(t)) : ((re = r), (r = u)),
                r
              );
            }
            function ve() {
              var r, n;
              for (r = [], (n = pe()) === u && (n = he()); n !== u; )
                r.push(n), (n = pe()) === u && (n = he());
              return r;
            }
            function pe() {
              var r;
              return (
                (r = n.charAt(re)),
                ar.test(r) ? re++ : ((r = u), 0 === ue && fe(gr)),
                r
              );
            }
            function he() {
              var r;
              return (
                (r = (function () {
                  var r, t, e, o, i, a;
                  (r = re),
                    n.substr(re, 2) === c
                      ? ((t = c), (re += 2))
                      : ((t = u), 0 === ue && fe(Cr));
                  if (t !== u) {
                    for (
                      e = [],
                        o = re,
                        i = re,
                        ue++,
                        n.substr(re, 2) === f
                          ? ((a = f), (re += 2))
                          : ((a = u), 0 === ue && fe(br)),
                        ue--,
                        a === u ? (i = void 0) : ((re = i), (i = u)),
                        i !== u && (a = de()) !== u
                          ? (o = i = [i, a])
                          : ((re = o), (o = u));
                      o !== u;

                    )
                      e.push(o),
                        (o = re),
                        (i = re),
                        ue++,
                        n.substr(re, 2) === f
                          ? ((a = f), (re += 2))
                          : ((a = u), 0 === ue && fe(br)),
                        ue--,
                        a === u ? (i = void 0) : ((re = i), (i = u)),
                        i !== u && (a = de()) !== u
                          ? (o = i = [i, a])
                          : ((re = o), (o = u));
                    n.substr(re, 2) === f
                      ? ((o = f), (re += 2))
                      : ((o = u), 0 === ue && fe(br)),
                      o !== u ? (r = t = [t, e, o]) : ((re = r), (r = u));
                  } else (re = r), (r = u);
                  return r;
                })()) === u &&
                  (r = (function () {
                    var r, t, e, o, i, a;
                    (r = re),
                      n.substr(re, 2) === s
                        ? ((t = s), (re += 2))
                        : ((t = u), 0 === ue && fe(Er));
                    if (t !== u) {
                      for (
                        e = [],
                          o = re,
                          i = re,
                          ue++,
                          a = ge(),
                          ue--,
                          a === u ? (i = void 0) : ((re = i), (i = u)),
                          i !== u && (a = de()) !== u
                            ? (o = i = [i, a])
                            : ((re = o), (o = u));
                        o !== u;

                      )
                        e.push(o),
                          (o = re),
                          (i = re),
                          ue++,
                          (a = ge()),
                          ue--,
                          a === u ? (i = void 0) : ((re = i), (i = u)),
                          i !== u && (a = de()) !== u
                            ? (o = i = [i, a])
                            : ((re = o), (o = u));
                      r = t = [t, e];
                    } else (re = r), (r = u);
                    return r;
                  })()) === u &&
                  (r = (function () {
                    var r, t, e, o, i, a;
                    (r = re),
                      35 === n.charCodeAt(re)
                        ? ((t = l), re++)
                        : ((t = u), 0 === ue && fe(mr));
                    if (t !== u) {
                      for (
                        e = [],
                          o = re,
                          i = re,
                          ue++,
                          a = ge(),
                          ue--,
                          a === u ? (i = void 0) : ((re = i), (i = u)),
                          i !== u && (a = de()) !== u
                            ? (o = i = [i, a])
                            : ((re = o), (o = u));
                        o !== u;

                      )
                        e.push(o),
                          (o = re),
                          (i = re),
                          ue++,
                          (a = ge()),
                          ue--,
                          a === u ? (i = void 0) : ((re = i), (i = u)),
                          i !== u && (a = de()) !== u
                            ? (o = i = [i, a])
                            : ((re = o), (o = u));
                      r = t = [t, e];
                    } else (re = r), (r = u);
                    return r;
                  })()),
                r
              );
            }
            function de() {
              var r;
              return (
                n.length > re
                  ? ((r = n.charAt(re)), re++)
                  : ((r = u), 0 === ue && fe(Ar)),
                r
              );
            }
            function ge() {
              var r, t;
              if (
                ((r = (function () {
                  var r, t;
                  (r = re),
                    ue++,
                    n.length > re
                      ? ((t = n.charAt(re)), re++)
                      : ((t = u), 0 === ue && fe(Ar));
                  ue--, t === u ? (r = void 0) : ((re = r), (r = u));
                  return r;
                })()),
                r === u)
              )
                if (
                  ((r = []),
                  (t = n.charAt(re)),
                  cr.test(t) ? re++ : ((t = u), 0 === ue && fe(Lr)),
                  t !== u)
                )
                  for (; t !== u; )
                    r.push(t),
                      (t = n.charAt(re)),
                      cr.test(t) ? re++ : ((t = u), 0 === ue && fe(Lr));
                else r = u;
              return r;
            }
            function Ce() {
              var r;
              return (
                59 === n.charCodeAt(re)
                  ? ((r = v), re++)
                  : ((r = u), 0 === ue && fe(wr)),
                r
              );
            }
            function be() {
              var r, t, e, o;
              return (
                (r = re),
                (t = (function () {
                  var r, t, e, o;
                  (r = re),
                    (t = n.substr(re, 5)),
                    t.toLowerCase() === p
                      ? (re += 5)
                      : ((t = u), 0 === ue && fe(yr));
                  t !== u
                    ? ((e = re),
                      ue++,
                      (o = Ae()),
                      ue--,
                      o === u ? (e = void 0) : ((re = e), (e = u)),
                      e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                    : ((re = r), (r = u));
                  return r;
                })()),
                t !== u
                  ? (ve(),
                    (e = (function () {
                      var r, t, e, o;
                      (r = re),
                        (t = n.substr(re, 2)),
                        t.toLowerCase() === h
                          ? (re += 2)
                          : ((t = u), 0 === ue && fe(Or));
                      t !== u
                        ? ((e = re),
                          ue++,
                          (o = Ae()),
                          ue--,
                          o === u ? (e = void 0) : ((re = e), (e = u)),
                          e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                        : ((re = r), (r = u));
                      return r;
                    })()),
                    e !== u
                      ? (ve(),
                        (o = (function () {
                          var r, n, t, e, o, i, a, c;
                          if (((r = re), (n = me()), n !== u)) {
                            for (
                              t = [],
                                e = re,
                                o = ve(),
                                (i = Ee()) !== u
                                  ? ((a = ve()),
                                    (c = me()) !== u
                                      ? (e = o = [o, i, a, c])
                                      : ((re = e), (e = u)))
                                  : ((re = e), (e = u));
                              e !== u;

                            )
                              t.push(e),
                                (e = re),
                                (o = ve()),
                                (i = Ee()) !== u
                                  ? ((a = ve()),
                                    (c = me()) !== u
                                      ? (e = o = [o, i, a, c])
                                      : ((re = e), (e = u)))
                                  : ((re = e), (e = u));
                            r = Fn(n, t);
                          } else (re = r), (r = u);
                          return r;
                        })()),
                        o !== u ? (r = Tn(o)) : ((re = r), (r = u)))
                      : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function Ae() {
              var r;
              return (
                (r = n.charAt(re)),
                fr.test(r) ? re++ : ((r = u), 0 === ue && fe(xr)),
                r
              );
            }
            function Ee() {
              var r;
              return (
                44 === n.charCodeAt(re)
                  ? ((r = d), re++)
                  : ((r = u), 0 === ue && fe(Sr)),
                r
              );
            }
            function me() {
              var r, t, e;
              return (
                (r = re),
                (t = Le()) !== u
                  ? (ve(),
                    (e = (function () {
                      var r, t, e, o;
                      (r = re),
                        (t = n.substr(re, 4)),
                        t.toLowerCase() === A
                          ? (re += 4)
                          : ((t = u), 0 === ue && fe(Pr));
                      t !== u
                        ? ((e = re),
                          ue++,
                          (o = Ae()),
                          ue--,
                          o === u ? (e = void 0) : ((re = e), (e = u)),
                          e !== u ? (r = kn()) : ((re = r), (r = u)))
                        : ((re = r), (r = u));
                      return r;
                    })()),
                    e === u &&
                      (e = (function () {
                        var r, t, e, o;
                        (r = re),
                          (t = n.substr(re, 3)),
                          t.toLowerCase() === E
                            ? (re += 3)
                            : ((t = u), 0 === ue && fe(Dr));
                        t !== u
                          ? ((e = re),
                            ue++,
                            (o = Ae()),
                            ue--,
                            o === u ? (e = void 0) : ((re = e), (e = u)),
                            e !== u ? (r = zn()) : ((re = r), (r = u)))
                          : ((re = r), (r = u));
                        return r;
                      })()),
                    e === u && (e = null),
                    (r = In(t, e)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function Le() {
              var r, n;
              return (
                (r = re),
                (n = we()) !== u
                  ? (Nn(n) ? u : void 0) !== u
                    ? (r = _n(n))
                    : ((re = r), (r = u))
                  : ((re = r), (r = u)),
                r === u && (r = xe()),
                r
              );
            }
            function we() {
              var r, n, t, e;
              if (((r = re), (n = Ae()) !== u)) {
                for (t = [], e = ye(); e !== u; ) t.push(e), (e = ye());
                r = jn(n, t);
              } else (re = r), (r = u);
              return r;
            }
            function ye() {
              var r;
              return (
                (r = n.charAt(re)),
                sr.test(r) ? re++ : ((r = u), 0 === ue && fe(Rr)),
                r
              );
            }
            function xe() {
              var t;
              return (
                (t = (function () {
                  var r, t, e, o;
                  (r = re),
                    34 === n.charCodeAt(re)
                      ? ((t = g), re++)
                      : ((t = u), 0 === ue && fe(Tr));
                  if (t !== u) {
                    if (
                      ((e = []),
                      (o = n.charAt(re)),
                      lr.test(o) ? re++ : ((o = u), 0 === ue && fe(Fr)),
                      o !== u)
                    )
                      for (; o !== u; )
                        e.push(o),
                          (o = n.charAt(re)),
                          lr.test(o) ? re++ : ((o = u), 0 === ue && fe(Fr));
                    else e = u;
                    e !== u
                      ? (34 === n.charCodeAt(re)
                          ? ((o = g), re++)
                          : ((o = u), 0 === ue && fe(Tr)),
                        o !== u ? (r = Dn(e)) : ((re = r), (r = u)))
                      : ((re = r), (r = u));
                  } else (re = r), (r = u);
                  return r;
                })()),
                t === u &&
                  ((t = (function () {
                    var r, t, e, o;
                    (r = re),
                      39 === n.charCodeAt(re)
                        ? ((t = C), re++)
                        : ((t = u), 0 === ue && fe(Ir));
                    if (t !== u) {
                      if (
                        ((e = []),
                        (o = n.charAt(re)),
                        vr.test(o) ? re++ : ((o = u), 0 === ue && fe(Nr)),
                        o !== u)
                      )
                        for (; o !== u; )
                          e.push(o),
                            (o = n.charAt(re)),
                            vr.test(o) ? re++ : ((o = u), 0 === ue && fe(Nr));
                      else e = u;
                      e !== u
                        ? (39 === n.charCodeAt(re)
                            ? ((o = C), re++)
                            : ((o = u), 0 === ue && fe(Ir)),
                          o !== u ? (r = Un(e)) : ((re = r), (r = u)))
                        : ((re = r), (r = u));
                    } else (re = r), (r = u);
                    return r;
                  })()),
                  t === u &&
                    (t = (function () {
                      var r, t, e, o;
                      (r = re),
                        96 === n.charCodeAt(re)
                          ? ((t = b), re++)
                          : ((t = u), 0 === ue && fe(_r));
                      if (t !== u) {
                        if (
                          ((e = []),
                          (o = n.charAt(re)),
                          pr.test(o) ? re++ : ((o = u), 0 === ue && fe(jr)),
                          o !== u)
                        )
                          for (; o !== u; )
                            e.push(o),
                              (o = n.charAt(re)),
                              pr.test(o) ? re++ : ((o = u), 0 === ue && fe(jr));
                        else e = u;
                        e !== u
                          ? (96 === n.charCodeAt(re)
                              ? ((o = b), re++)
                              : ((o = u), 0 === ue && fe(_r)),
                            o !== u ? (r = $n(e)) : ((re = r), (r = u)))
                          : ((re = r), (r = u));
                      } else (re = r), (r = u);
                      return r;
                    })())),
                t !== u && (t = Pn(t)),
                t
              );
            }
            function Oe() {
              var r, t, e, o, i, a, c;
              return (
                (r = re),
                (t = (function () {
                  var r, t, e, o;
                  (r = re),
                    (t = n.substr(re, 5)),
                    t.toLowerCase() === m
                      ? (re += 5)
                      : ((t = u), 0 === ue && fe(Ur));
                  t !== u
                    ? ((e = re),
                      ue++,
                      (o = Ae()),
                      ue--,
                      o === u ? (e = void 0) : ((re = e), (e = u)),
                      e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                    : ((re = r), (r = u));
                  return r;
                })()),
                t !== u
                  ? (ve(),
                    (e = Se()) !== u
                      ? (ve(),
                        (o = re),
                        (i = Ee()) === u &&
                          (i = (function () {
                            var r, t, e, o;
                            (r = re),
                              (t = n.substr(re, 6)),
                              t.toLowerCase() === L
                                ? (re += 6)
                                : ((t = u), 0 === ue && fe(kr));
                            t !== u
                              ? ((e = re),
                                ue++,
                                (o = Ae()),
                                ue--,
                                o === u ? (e = void 0) : ((re = e), (e = u)),
                                e !== u ? (r = Hn()) : ((re = r), (r = u)))
                              : ((re = r), (r = u));
                            return r;
                          })()),
                        i !== u
                          ? ((a = ve()),
                            (c = Se()) !== u
                              ? (o = i = [i, a, c])
                              : ((re = o), (o = u)))
                          : ((re = o), (o = u)),
                        o === u && (o = null),
                        (r = Jn(e, o)))
                      : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function Se() {
              var n;
              return (
                (n = (function () {
                  var r, n, t;
                  if (((r = re), (n = []), (t = Re()) !== u))
                    for (; t !== u; ) n.push(t), (t = Re());
                  else n = u;
                  n !== u && (n = Zn(n));
                  return (r = n), r;
                })()),
                n !== u && (n = Mn(n)),
                n
              );
            }
            function Re() {
              var r;
              return (
                (r = n.charAt(re)),
                hr.test(r) ? re++ : ((r = u), 0 === ue && fe($r)),
                r
              );
            }
            function Te() {
              var r, t, e, o, i, a, c;
              return (
                (r = (function () {
                  var r, t, e, o, i, a, c, f;
                  (r = re),
                    ve(),
                    (t = (function () {
                      var r, t, e, o;
                      (r = re),
                        (t = n.substr(re, 6)),
                        t.toLowerCase() === x
                          ? (re += 6)
                          : ((t = u), 0 === ue && fe(Mr));
                      t !== u
                        ? ((e = re),
                          ue++,
                          (o = Ae()),
                          ue--,
                          o === u ? (e = void 0) : ((re = e), (e = u)),
                          e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                        : ((re = r), (r = u));
                      return r;
                    })()),
                    t !== u && Fe() !== u
                      ? ((e = (function () {
                          var r, t, e, o;
                          (r = re),
                            (t = n.substr(re, 8)),
                            t.toLowerCase() === O
                              ? (re += 8)
                              : ((t = u), 0 === ue && fe(Zr));
                          t !== u
                            ? ((e = re),
                              ue++,
                              (o = Ae()),
                              ue--,
                              o === u ? (e = void 0) : ((re = e), (e = u)),
                              e !== u ? (r = Kn()) : ((re = r), (r = u)))
                            : ((re = r), (r = u));
                          return r;
                        })()),
                        e === u && (e = null),
                        ve(),
                        (o = (function () {
                          var r, t, e, o, i, a, c, f;
                          (r = re),
                            (t = (function () {
                              var r, t, e, o;
                              (r = re),
                                (t = n.substr(re, 3)),
                                t.toLowerCase() === S
                                  ? (re += 3)
                                  : ((t = u), 0 === ue && fe(Hr));
                              t !== u
                                ? ((e = re),
                                  ue++,
                                  (o = Ae()),
                                  ue--,
                                  o === u ? (e = void 0) : ((re = e), (e = u)),
                                  e !== u ? (r = qn()) : ((re = r), (r = u)))
                                : ((re = r), (r = u));
                              return r;
                            })()),
                            t === u &&
                              ((t = re),
                              (e = Ie()) !== u
                                ? ((o = re),
                                  ue++,
                                  (i = Ae()),
                                  ue--,
                                  i === u ? (o = void 0) : ((re = o), (o = u)),
                                  o !== u
                                    ? (t = e = [e, o])
                                    : ((re = t), (t = u)))
                                : ((re = t), (t = u)),
                              t === u && (t = Ie()));
                          if (t !== u) {
                            for (
                              e = [],
                                o = re,
                                i = ve(),
                                (a = Ee()) !== u
                                  ? ((c = ve()),
                                    (f = Ne()) !== u
                                      ? (o = i = [i, a, c, f])
                                      : ((re = o), (o = u)))
                                  : ((re = o), (o = u));
                              o !== u;

                            )
                              e.push(o),
                                (o = re),
                                (i = ve()),
                                (a = Ee()) !== u
                                  ? ((c = ve()),
                                    (f = Ne()) !== u
                                      ? (o = i = [i, a, c, f])
                                      : ((re = o), (o = u)))
                                  : ((re = o), (o = u));
                            r = Wn();
                          } else (re = r), (r = u);
                          if (r === u)
                            if (((r = re), (t = Ne()) !== u)) {
                              for (
                                e = [],
                                  o = re,
                                  i = ve(),
                                  (a = Ee()) !== u
                                    ? ((c = ve()),
                                      (f = Ne()) !== u
                                        ? (o = i = [i, a, c, f])
                                        : ((re = o), (o = u)))
                                    : ((re = o), (o = u));
                                o !== u;

                              )
                                e.push(o),
                                  (o = re),
                                  (i = ve()),
                                  (a = Ee()) !== u
                                    ? ((c = ve()),
                                      (f = Ne()) !== u
                                        ? (o = i = [i, a, c, f])
                                        : ((re = o), (o = u)))
                                    : ((re = o), (o = u));
                              r = Yn(t, e);
                            } else (re = r), (r = u);
                          return r;
                        })()),
                        o !== u
                          ? (ve(),
                            (i = ke()) === u && (i = null),
                            ve(),
                            (a = nu()) === u && (a = null),
                            ve(),
                            (c = be()) === u && (c = null),
                            ve(),
                            (f = Oe()) === u && (f = null),
                            (r = Bn(e, o, i, a, c, f)))
                          : ((re = r), (r = u)))
                      : ((re = r), (r = u));
                  return r;
                })()),
                r === u &&
                  ((r = re),
                  (t = re),
                  40 === n.charCodeAt(re)
                    ? ((e = w), re++)
                    : ((e = u), 0 === ue && fe(zr)),
                  e !== u
                    ? ((o = ve()),
                      (i = Te()) !== u
                        ? ((a = ve()),
                          41 === n.charCodeAt(re)
                            ? ((c = y), re++)
                            : ((c = u), 0 === ue && fe(Jr)),
                          c !== u
                            ? (t = e = [e, o, i, a, c])
                            : ((re = t), (t = u)))
                        : ((re = t), (t = u)))
                    : ((re = t), (t = u)),
                  t !== u && (t = Gn(t)),
                  (r = t)),
                r
              );
            }
            function Fe() {
              var r, n;
              if (((r = []), (n = pe()) === u && (n = he()), n !== u))
                for (; n !== u; ) r.push(n), (n = pe()) === u && (n = he());
              else r = u;
              return r;
            }
            function Ie() {
              var r;
              return (
                42 === n.charCodeAt(re)
                  ? ((r = R), re++)
                  : ((r = u), 0 === ue && fe(Gr)),
                r
              );
            }
            function Ne() {
              var r, n, t, e, o, i, a;
              return (
                (r = re),
                (n = re),
                (t = _e()) !== u
                  ? ((e = ve()),
                    (o = De()) !== u
                      ? (n = t = [t, e, o])
                      : ((re = n), (n = u)))
                  : ((re = n), (n = u)),
                n === u && (n = null),
                (t = ve()),
                (e = Ie()) !== u ? (r = Vn(n)) : ((re = r), (r = u)),
                r === u &&
                  ((r = re),
                  (n = re),
                  (t = _e()) !== u
                    ? ((e = ve()),
                      (o = De()) !== u
                        ? ((i = ve()),
                          (a = _e()) !== u
                            ? (n = t = [t, e, o, i, a])
                            : ((re = n), (n = u)))
                        : ((re = n), (n = u)))
                    : ((re = n), (n = u)),
                  n !== u
                    ? ((t = ve()),
                      (e = Ue()) === u && (e = null),
                      (r = Qn(n, e)))
                    : ((re = r), (r = u)),
                  r === u &&
                    ((r = re),
                    (n = _e()) !== u
                      ? ((t = ve()),
                        (e = Ue()) === u && (e = null),
                        (r = Xn(n, e)))
                      : ((re = r), (r = u)))),
                r
              );
            }
            function _e() {
              var r, n;
              return (
                (r = re),
                (n = je()) !== u
                  ? (rt(n) ? u : void 0) !== u
                    ? (r = nt(n))
                    : ((re = r), (r = u))
                  : ((re = r), (r = u)),
                r === u && ((r = re), (n = xe()) !== u && (n = tt(n)), (r = n)),
                r
              );
            }
            function je() {
              var r, n, t, e;
              if (((r = re), (n = Ae()) !== u)) {
                for (t = [], e = Pe(); e !== u; ) t.push(e), (e = Pe());
                r = et(n, t);
              } else (re = r), (r = u);
              return r;
            }
            function Pe() {
              var r;
              return (
                (r = n.charAt(re)),
                dr.test(r) ? re++ : ((r = u), 0 === ue && fe(Br)),
                r
              );
            }
            function De() {
              var r;
              return (
                46 === n.charCodeAt(re)
                  ? ((r = T), re++)
                  : ((r = u), 0 === ue && fe(Kr)),
                r
              );
            }
            function Ue() {
              var r, n;
              return (
                (r = re),
                $e() !== u && Fe() !== u
                  ? ((n = (function () {
                      var r, n;
                      (r = re),
                        (n = je()),
                        n !== u
                          ? (it(n) ? u : void 0) !== u
                            ? (r = at(n))
                            : ((re = r), (r = u))
                          : ((re = r), (r = u));
                      r === u &&
                        ((r = re), (n = xe()) !== u && (n = ct(n)), (r = n));
                      return r;
                    })()),
                    n !== u ? (r = ut(n)) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r === u &&
                  ((r = re),
                  $e() === u && null,
                  ve(),
                  (n = _e()) !== u ? (r = ot(n)) : ((re = r), (r = u))),
                r
              );
            }
            function $e() {
              var r, t, e, o;
              return (
                (r = re),
                (t = n.substr(re, 2)).toLowerCase() === F
                  ? (re += 2)
                  : ((t = u), 0 === ue && fe(Wr)),
                t !== u
                  ? ((e = re),
                    ue++,
                    (o = Ae()),
                    ue--,
                    o === u ? (e = void 0) : ((re = e), (e = u)),
                    e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function ke() {
              var r, t, e;
              return (
                (r = re),
                (t = (function () {
                  var r, t, e, o;
                  (r = re),
                    (t = n.substr(re, 4)),
                    t.toLowerCase() === I
                      ? (re += 4)
                      : ((t = u), 0 === ue && fe(Yr));
                  t !== u
                    ? ((e = re),
                      ue++,
                      (o = Ae()),
                      ue--,
                      o === u ? (e = void 0) : ((re = e), (e = u)),
                      e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                    : ((re = r), (r = u));
                  return r;
                })()),
                t !== u
                  ? (ve(), (e = ze()) !== u ? (r = ft(e)) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function ze() {
              var r, n, t, e;
              if (((r = re), (n = Je()) !== u)) {
                for (t = [], e = Ze(); e !== u; ) t.push(e), (e = Ze());
                r = st(n, t);
              } else (re = r), (r = u);
              return r;
            }
            function Je() {
              var r, n, t;
              return (
                (r = re),
                (n = Me()) !== u
                  ? (ve(), (t = Ue()) === u && (t = null), (r = lt(n, t)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function Me() {
              var r, n, t, e, o, i, a;
              return (
                (r = re),
                (n = _e()) !== u
                  ? ((t = re),
                    (e = ve()),
                    (o = De()) !== u
                      ? ((i = ve()),
                        (a = _e()) !== u
                          ? (t = e = [e, o, i, a])
                          : ((re = t), (t = u)))
                      : ((re = t), (t = u)),
                    t === u && (t = null),
                    (r = vt(n, t)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function Ze() {
              var r, t, e;
              return (
                (r = re),
                ve(),
                (t = Ee()) !== u
                  ? (ve(), (e = Je()) !== u ? (r = pt(e)) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r === u &&
                  ((r = re),
                  ve(),
                  (t = (function () {
                    var r, t, e, o;
                    (r = re),
                      (t = (function () {
                        var r, t, e;
                        (r = re),
                          (t = (function () {
                            var r, t, e, o;
                            (r = re),
                              (t = n.substr(re, 4)),
                              t.toLowerCase() === N
                                ? (re += 4)
                                : ((t = u), 0 === ue && fe(qr));
                            t !== u
                              ? ((e = re),
                                ue++,
                                (o = Ae()),
                                ue--,
                                o === u ? (e = void 0) : ((re = e), (e = u)),
                                e !== u
                                  ? (r = t = [t, e])
                                  : ((re = r), (r = u)))
                              : ((re = r), (r = u));
                            return r;
                          })()),
                          t !== u
                            ? ((e = ve()),
                              He() === u && null,
                              ve(),
                              Ge() !== u ? (r = gt()) : ((re = r), (r = u)))
                            : ((re = r), (r = u));
                        r === u &&
                          ((r = re),
                          (t = (function () {
                            var r, t, e, o;
                            (r = re),
                              (t = n.substr(re, 5)),
                              t.toLowerCase() === P
                                ? (re += 5)
                                : ((t = u), 0 === ue && fe(Xr));
                            t !== u
                              ? ((e = re),
                                ue++,
                                (o = Ae()),
                                ue--,
                                o === u ? (e = void 0) : ((re = e), (e = u)),
                                e !== u
                                  ? (r = t = [t, e])
                                  : ((re = r), (r = u)))
                              : ((re = r), (r = u));
                            return r;
                          })()),
                          t !== u
                            ? ((e = ve()),
                              He() === u && null,
                              ve(),
                              Ge() !== u ? (r = Ct()) : ((re = r), (r = u)))
                            : ((re = r), (r = u)),
                          r === u &&
                            ((r = re),
                            (t = re),
                            (e = (function () {
                              var r, t, e, o;
                              (r = re),
                                (t = n.substr(re, 5)),
                                t.toLowerCase() === D
                                  ? (re += 5)
                                  : ((t = u), 0 === ue && fe(rn));
                              t !== u
                                ? ((e = re),
                                  ue++,
                                  (o = Ae()),
                                  ue--,
                                  o === u ? (e = void 0) : ((re = e), (e = u)),
                                  e !== u
                                    ? (r = t = [t, e])
                                    : ((re = r), (r = u)))
                                : ((re = r), (r = u));
                              return r;
                            })()),
                            e !== u ? (t = e = [e, ve()]) : ((re = t), (t = u)),
                            t === u && (t = null),
                            (e = Ge()) !== u
                              ? (r = bt())
                              : ((re = r), (r = u))));
                        return r;
                      })()),
                      t !== u
                        ? (ve(),
                          (e = Je()) !== u
                            ? (ve(),
                              (o = (function () {
                                var r, t, e;
                                (r = re),
                                  (t = (function () {
                                    var r, t, e, o;
                                    (r = re),
                                      (t = n.substr(re, 2)),
                                      t.toLowerCase() === U
                                        ? (re += 2)
                                        : ((t = u), 0 === ue && fe(nn));
                                    t !== u
                                      ? ((e = re),
                                        ue++,
                                        (o = Ae()),
                                        ue--,
                                        o === u
                                          ? (e = void 0)
                                          : ((re = e), (e = u)),
                                        e !== u
                                          ? (r = t = [t, e])
                                          : ((re = r), (r = u)))
                                      : ((re = r), (r = u));
                                    return r;
                                  })()),
                                  t !== u
                                    ? (ve(),
                                      (e = Be()) !== u
                                        ? (r = At(e))
                                        : ((re = r), (r = u)))
                                    : ((re = r), (r = u));
                                return r;
                              })()),
                              o === u && (o = null),
                              (r = dt(t, e, o)))
                            : ((re = r), (r = u)))
                        : ((re = r), (r = u));
                    return r;
                  })()),
                  t !== u ? (r = ht(t)) : ((re = r), (r = u))),
                r
              );
            }
            function He() {
              var r, t, e, o;
              return (
                (r = re),
                (t = n.substr(re, 5)).toLowerCase() === _
                  ? (re += 5)
                  : ((t = u), 0 === ue && fe(Vr)),
                t !== u
                  ? ((e = re),
                    ue++,
                    (o = Ae()),
                    ue--,
                    o === u ? (e = void 0) : ((re = e), (e = u)),
                    e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function Ge() {
              var r, t, e, o;
              return (
                (r = re),
                (t = n.substr(re, 4)).toLowerCase() === j
                  ? (re += 4)
                  : ((t = u), 0 === ue && fe(Qr)),
                t !== u
                  ? ((e = re),
                    ue++,
                    (o = Ae()),
                    ue--,
                    o === u ? (e = void 0) : ((re = e), (e = u)),
                    e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function Be() {
              var r, n, t, e, o, i, a, c;
              if (((r = re), (n = Ke()) !== u)) {
                for (
                  t = [],
                    e = re,
                    o = ve(),
                    (i = qe()) === u && (i = We()) === u && (i = Ee()),
                    i !== u
                      ? ((a = ve()),
                        (c = Ke()) !== u
                          ? (e = o = [o, i, a, c])
                          : ((re = e), (e = u)))
                      : ((re = e), (e = u));
                  e !== u;

                )
                  t.push(e),
                    (e = re),
                    (o = ve()),
                    (i = qe()) === u && (i = We()) === u && (i = Ee()),
                    i !== u
                      ? ((a = ve()),
                        (c = Ke()) !== u
                          ? (e = o = [o, i, a, c])
                          : ((re = e), (e = u)))
                      : ((re = e), (e = u));
                r = Et(n, t);
              } else (re = r), (r = u);
              return r;
            }
            function Ke() {
              var r, n, t, e, o, i, a, c;
              if (((r = re), (n = Ye()) !== u)) {
                for (
                  t = [],
                    e = re,
                    (o = Fe()) !== u && (i = We()) !== u
                      ? ((a = ve()),
                        (c = Ye()) !== u
                          ? (e = o = [o, i, a, c])
                          : ((re = e), (e = u)))
                      : ((re = e), (e = u));
                  e !== u;

                )
                  t.push(e),
                    (e = re),
                    (o = Fe()) !== u && (i = We()) !== u
                      ? ((a = ve()),
                        (c = Ye()) !== u
                          ? (e = o = [o, i, a, c])
                          : ((re = e), (e = u)))
                      : ((re = e), (e = u));
                r = mt(n, t);
              } else (re = r), (r = u);
              return r;
            }
            function We() {
              var r, t, e, o;
              return (
                (r = re),
                (t = n.substr(re, 2)).toLowerCase() === $
                  ? (re += 2)
                  : ((t = u), 0 === ue && fe(tn)),
                t !== u
                  ? ((e = re),
                    ue++,
                    (o = Ae()),
                    ue--,
                    o === u ? (e = void 0) : ((re = e), (e = u)),
                    e !== u ? (r = Lt()) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function Ye() {
              var r, n, t, e, o, i, a, c;
              if (((r = re), (n = Ve()) !== u)) {
                for (
                  t = [],
                    e = re,
                    (o = Fe()) !== u && (i = qe()) !== u
                      ? ((a = ve()),
                        (c = Ve()) !== u
                          ? (e = o = [o, i, a, c])
                          : ((re = e), (e = u)))
                      : ((re = e), (e = u));
                  e !== u;

                )
                  t.push(e),
                    (e = re),
                    (o = Fe()) !== u && (i = qe()) !== u
                      ? ((a = ve()),
                        (c = Ve()) !== u
                          ? (e = o = [o, i, a, c])
                          : ((re = e), (e = u)))
                      : ((re = e), (e = u));
                r = wt(n, t);
              } else (re = r), (r = u);
              return r;
            }
            function qe() {
              var r, t, e, o;
              return (
                (r = re),
                (t = n.substr(re, 3)).toLowerCase() === k
                  ? (re += 3)
                  : ((t = u), 0 === ue && fe(en)),
                t !== u
                  ? ((e = re),
                    ue++,
                    (o = Ae()),
                    ue--,
                    o === u ? (e = void 0) : ((re = e), (e = u)),
                    e !== u ? (r = yt()) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function Ve() {
              var r, t, e;
              return (
                (r = re),
                (t = Qe()) !== u
                  ? (ve(),
                    (e = (function () {
                      var r;
                      (r = (function () {
                        var r, n, t, e, o, i, a, c;
                        (r = re),
                          (n = []),
                          (t = re),
                          (e = ve()),
                          (o = ru()) !== u
                            ? ((i = ve()),
                              (a = Qe()) !== u
                                ? (c = (c = jt(a)) ? u : void 0) !== u
                                  ? (t = e = [e, o, i, a, c])
                                  : ((re = t), (t = u))
                                : ((re = t), (t = u)))
                            : ((re = t), (t = u));
                        if (t !== u)
                          for (; t !== u; )
                            n.push(t),
                              (t = re),
                              (e = ve()),
                              (o = ru()) !== u
                                ? ((i = ve()),
                                  (a = Qe()) !== u
                                    ? (c = (c = jt(a)) ? u : void 0) !== u
                                      ? (t = e = [e, o, i, a, c])
                                      : ((re = t), (t = u))
                                    : ((re = t), (t = u)))
                                : ((re = t), (t = u));
                        else n = u;
                        n !== u && (n = Pt(n));
                        return (r = n), r;
                      })()),
                        r === u &&
                          (r = (function () {
                            var r, t, e;
                            (r = re),
                              (t = (function () {
                                var r, t, e, o, i;
                                (r = re),
                                  (t = re),
                                  (e = (function () {
                                    var r, t, e, o;
                                    (r = re),
                                      (t = n.substr(re, 3)),
                                      t.toLowerCase() === Z
                                        ? (re += 3)
                                        : ((t = u), 0 === ue && fe(cn));
                                    t !== u
                                      ? ((e = re),
                                        ue++,
                                        (o = Ae()),
                                        ue--,
                                        o === u
                                          ? (e = void 0)
                                          : ((re = e), (e = u)),
                                        e !== u
                                          ? (r = Nt())
                                          : ((re = r), (r = u)))
                                      : ((re = r), (r = u));
                                    return r;
                                  })()),
                                  e !== u
                                    ? ((o = ve()),
                                      (i = Xe()) !== u
                                        ? (t = e = [e, o, i])
                                        : ((re = t), (t = u)))
                                    : ((re = t), (t = u));
                                t !== u && (t = It(t));
                                (r = t), r === u && (r = Xe());
                                return r;
                              })()),
                              t !== u
                                ? (ve(),
                                  (e = (function () {
                                    var r;
                                    (r = Se()),
                                      r === u &&
                                        ((r = (function () {
                                          var r, t;
                                          (r = re),
                                            (t = (function () {
                                              var r, t, e, o;
                                              (r = re),
                                                (t = n.substr(re, 4)),
                                                t.toLowerCase() === z
                                                  ? (re += 4)
                                                  : ((t = u),
                                                    0 === ue && fe(un));
                                              t !== u
                                                ? ((e = re),
                                                  ue++,
                                                  (o = Ae()),
                                                  ue--,
                                                  o === u
                                                    ? (e = void 0)
                                                    : ((re = e), (e = u)),
                                                  e !== u
                                                    ? (r = t = [t, e])
                                                    : ((re = r), (r = u)))
                                                : ((re = r), (r = u));
                                              return r;
                                            })()),
                                            t !== u && (t = Rt());
                                          (r = t),
                                            r === u &&
                                              ((r = re),
                                              (t = (function () {
                                                var r, t, e, o;
                                                (r = re),
                                                  (t = n.substr(re, 5)),
                                                  t.toLowerCase() === J
                                                    ? (re += 5)
                                                    : ((t = u),
                                                      0 === ue && fe(on));
                                                t !== u
                                                  ? ((e = re),
                                                    ue++,
                                                    (o = Ae()),
                                                    ue--,
                                                    o === u
                                                      ? (e = void 0)
                                                      : ((re = e), (e = u)),
                                                    e !== u
                                                      ? (r = t = [t, e])
                                                      : ((re = r), (r = u)))
                                                  : ((re = r), (r = u));
                                                return r;
                                              })()),
                                              t !== u && (t = Tt()),
                                              (r = t));
                                          return r;
                                        })()),
                                        r === u &&
                                          (r = (function () {
                                            var r, t;
                                            (r = re),
                                              (t = (function () {
                                                var r, t, e, o;
                                                (r = re),
                                                  (t = n.substr(re, 4)),
                                                  t.toLowerCase() === M
                                                    ? (re += 4)
                                                    : ((t = u),
                                                      0 === ue && fe(an));
                                                t !== u
                                                  ? ((e = re),
                                                    ue++,
                                                    (o = Ae()),
                                                    ue--,
                                                    o === u
                                                      ? (e = void 0)
                                                      : ((re = e), (e = u)),
                                                    e !== u
                                                      ? (r = t = [t, e])
                                                      : ((re = r), (r = u)))
                                                  : ((re = r), (r = u));
                                                return r;
                                              })()),
                                              t !== u && (t = Ft());
                                            return (r = t), r;
                                          })()));
                                    return r;
                                  })()),
                                  e !== u
                                    ? (r = St(t, e))
                                    : ((re = r), (r = u)))
                                : ((re = r), (r = u));
                            return r;
                          })());
                      return r;
                    })()),
                    e === u && (e = null),
                    (r = xt(t, e)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function Qe() {
              var n;
              return (n = Me()) !== u && (n = Ot(n)), n;
            }
            function Xe() {
              var r, t, e, o;
              return (
                (r = re),
                (t = n.substr(re, 4)).toLowerCase() === H
                  ? (re += 4)
                  : ((t = u), 0 === ue && fe(fn)),
                t !== u
                  ? ((e = re),
                    ue++,
                    (o = Ae()),
                    ue--,
                    o === u ? (e = void 0) : ((re = e), (e = u)),
                    e !== u ? (r = _t()) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function ru() {
              var r;
              return (
                n.substr(re, 2) === G
                  ? ((r = G), (re += 2))
                  : ((r = u), 0 === ue && fe(sn)),
                r === u &&
                  (62 === n.charCodeAt(re)
                    ? ((r = B), re++)
                    : ((r = u), 0 === ue && fe(ln)),
                  r === u &&
                    (n.substr(re, 2) === K
                      ? ((r = K), (re += 2))
                      : ((r = u), 0 === ue && fe(vn)),
                    r === u &&
                      (n.substr(re, 2) === W
                        ? ((r = W), (re += 2))
                        : ((r = u), 0 === ue && fe(pn)),
                      r === u &&
                        (60 === n.charCodeAt(re)
                          ? ((r = Y), re++)
                          : ((r = u), 0 === ue && fe(hn)),
                        r === u &&
                          (n.substr(re, 2) === q
                            ? ((r = q), (re += 2))
                            : ((r = u), 0 === ue && fe(dn)),
                          r === u &&
                            (61 === n.charCodeAt(re)
                              ? ((r = V), re++)
                              : ((r = u), 0 === ue && fe(gn)),
                            r === u &&
                              (n.substr(re, 2) === Q
                                ? ((r = Q), (re += 2))
                                : ((r = u), 0 === ue && fe(Cn))))))))),
                r
              );
            }
            function nu() {
              var r, t, e;
              return (
                (r = re),
                (t = (function () {
                  var r, t, e, o;
                  (r = re),
                    (t = n.substr(re, 5)),
                    t.toLowerCase() === X
                      ? (re += 5)
                      : ((t = u), 0 === ue && fe(bn));
                  t !== u
                    ? ((e = re),
                      ue++,
                      (o = Ae()),
                      ue--,
                      o === u ? (e = void 0) : ((re = e), (e = u)),
                      e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                    : ((re = r), (r = u));
                  return r;
                })()),
                t !== u
                  ? (ve(), (e = Be()) !== u ? (r = Dt(e)) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function tu() {
              var r, t, e, o;
              return (
                (r = re),
                (t = n.substr(re, 4)).toLowerCase() === nr
                  ? (re += 4)
                  : ((t = u), 0 === ue && fe(En)),
                t !== u
                  ? ((e = re),
                    ue++,
                    (o = Ae()),
                    ue--,
                    o === u ? (e = void 0) : ((re = e), (e = u)),
                    e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function eu() {
              var r, t;
              return (
                (r = re),
                (t = (function () {
                  var r, t, e, o;
                  (r = re),
                    (t = n.substr(re, 6)),
                    t.toLowerCase() === tr
                      ? (re += 6)
                      : ((t = u), 0 === ue && fe(mn));
                  t !== u
                    ? ((e = re),
                      ue++,
                      (o = Ae()),
                      ue--,
                      o === u ? (e = void 0) : ((re = e), (e = u)),
                      e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                    : ((re = r), (r = u));
                  return r;
                })()),
                t !== u && (t = kt()),
                (r = t) === u &&
                  ((r = re),
                  (t = (function () {
                    var r, t, e, o;
                    (r = re),
                      (t = n.substr(re, 7)),
                      t.toLowerCase() === er
                        ? (re += 7)
                        : ((t = u), 0 === ue && fe(Ln));
                    t !== u
                      ? ((e = re),
                        ue++,
                        (o = Ae()),
                        ue--,
                        o === u ? (e = void 0) : ((re = e), (e = u)),
                        e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                      : ((re = r), (r = u));
                    return r;
                  })()),
                  t !== u && (t = zt()),
                  (r = t)),
                r
              );
            }
            function uu() {
              var r, t, e, o;
              return (
                (r = re),
                (t = n.substr(re, 6)).toLowerCase() === ur
                  ? (re += 6)
                  : ((t = u), 0 === ue && fe(wn)),
                t !== u
                  ? ((e = re),
                    ue++,
                    (o = Ae()),
                    ue--,
                    o === u ? (e = void 0) : ((re = e), (e = u)),
                    e !== u ? (r = t = [t, e]) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function ou() {
              var r, n;
              return (
                (r = re),
                iu() !== u
                  ? (ve(),
                    (n = (function () {
                      var r, n, t, e, o, i, a, c;
                      if (((r = re), (n = Ke()), n !== u)) {
                        for (
                          t = [],
                            e = re,
                            o = ve(),
                            (i = Ee()) !== u
                              ? ((a = ve()),
                                (c = Ke()) !== u
                                  ? (e = o = [o, i, a, c])
                                  : ((re = e), (e = u)))
                              : ((re = e), (e = u));
                          e !== u;

                        )
                          t.push(e),
                            (e = re),
                            (o = ve()),
                            (i = Ee()) !== u
                              ? ((a = ve()),
                                (c = Ke()) !== u
                                  ? (e = o = [o, i, a, c])
                                  : ((re = e), (e = u)))
                              : ((re = e), (e = u));
                        r = Ht(n, t);
                      } else (re = r), (r = u);
                      return r;
                    })()),
                    n !== u
                      ? (ve(), au() !== u ? (r = Zt(n)) : ((re = r), (r = u)))
                      : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function iu() {
              var r;
              return (
                40 === n.charCodeAt(re)
                  ? ((r = w), re++)
                  : ((r = u), 0 === ue && fe(zr)),
                r
              );
            }
            function au() {
              var r;
              return (
                41 === n.charCodeAt(re)
                  ? ((r = y), re++)
                  : ((r = u), 0 === ue && fe(Jr)),
                r
              );
            }
            function cu() {
              var r, t, e, o;
              return (
                (r = re),
                (t = n.substr(re, 3)).toLowerCase() === or
                  ? (re += 3)
                  : ((t = u), 0 === ue && fe(yn)),
                t !== u
                  ? ((e = re),
                    ue++,
                    (o = Ae()),
                    ue--,
                    o === u ? (e = void 0) : ((re = e), (e = u)),
                    e !== u ? (r = Bt()) : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r
              );
            }
            function fu() {
              var r, n, t, e, o, i, a, c;
              if (((r = re), (n = su()) !== u)) {
                for (
                  t = [],
                    e = re,
                    o = ve(),
                    (i = Ee()) !== u
                      ? ((a = ve()),
                        (c = su()) !== u
                          ? (e = o = [o, i, a, c])
                          : ((re = e), (e = u)))
                      : ((re = e), (e = u));
                  e !== u;

                )
                  t.push(e),
                    (e = re),
                    (o = ve()),
                    (i = Ee()) !== u
                      ? ((a = ve()),
                        (c = su()) !== u
                          ? (e = o = [o, i, a, c])
                          : ((re = e), (e = u)))
                      : ((re = e), (e = u));
                r = Kt(n, t);
              } else (re = r), (r = u);
              return r;
            }
            function su() {
              var r, t, e, o, i, a, c, f;
              return (
                (r = re),
                (t = re),
                (e = _e()) !== u
                  ? ((o = ve()),
                    (i = De()) !== u
                      ? (t = e = [e, o, i])
                      : ((re = t), (t = u)))
                  : ((re = t), (t = u)),
                t === u && (t = null),
                (e = ve()),
                (o = lu()) !== u
                  ? ((i = ve()),
                    61 === n.charCodeAt(re)
                      ? ((a = V), re++)
                      : ((a = u), 0 === ue && fe(gn)),
                    a !== u
                      ? (ve(),
                        (c = Qe()) !== u
                          ? (r = Wt(t, o, c))
                          : ((re = r), (r = u)))
                      : ((re = r), (r = u)))
                  : ((re = r), (r = u)),
                r === u &&
                  ((r = re),
                  (t = re),
                  (e = _e()) !== u
                    ? ((o = ve()),
                      (i = De()) !== u
                        ? (t = e = [e, o, i])
                        : ((re = t), (t = u)))
                    : ((re = t), (t = u)),
                  t === u && (t = null),
                  (e = ve()),
                  (o = lu()) !== u
                    ? ((i = ve()),
                      61 === n.charCodeAt(re)
                        ? ((a = V), re++)
                        : ((a = u), 0 === ue && fe(gn)),
                      a !== u
                        ? (ve(),
                          (c = uu()) !== u
                            ? (ve(),
                              iu() !== u
                                ? (ve(),
                                  (f = (function () {
                                    var r, n, t;
                                    (r = re),
                                      (n = _e()),
                                      n !== u
                                        ? (ve(),
                                          De() !== u
                                            ? (ve(),
                                              (t = Le()) !== u
                                                ? (r = qt(n, t))
                                                : ((re = r), (r = u)))
                                            : ((re = r), (r = u)))
                                        : ((re = r), (r = u));
                                    r === u &&
                                      ((r = re),
                                      (n = Le()) !== u && (n = Vt(n)),
                                      (r = n));
                                    return r;
                                  })()),
                                  f !== u
                                    ? (ve(),
                                      au() !== u
                                        ? (r = Yt(t, o, f))
                                        : ((re = r), (r = u)))
                                    : ((re = r), (r = u)))
                                : ((re = r), (r = u)))
                            : ((re = r), (r = u)))
                        : ((re = r), (r = u)))
                    : ((re = r), (r = u))),
                r
              );
            }
            function lu() {
              var r, n;
              return (
                (r = re),
                (n = we()) !== u && (n = Qt(n)),
                (r = n) === u && (r = xe()),
                r
              );
            }
            var vu = {
              FROM: !0,
              JOIN: !0,
              ON: !0,
              WHERE: !0,
              ORDER: !0,
              BY: !0,
              GROUP: !0,
              LEFT: !0,
              RIGHT: !0,
              SET: !0
            };
            if (((e = a()), t.peg$library))
              return {
                peg$result: e,
                peg$currPos: re,
                peg$FAILED: u,
                peg$maxFailExpected: ee,
                peg$maxFailPos: te
              };
            if (e !== u && re === n.length) return e;
            throw (
              (e !== u && re < n.length && fe({ type: 'end' }),
              se(
                ee,
                te < n.length ? n.charAt(te) : null,
                te < n.length ? ce(te, te + 1) : ce(te, te)
              ))
            );
          }
        }
      );
    })();
    (peggyParser.SyntaxError.prototype.name = 'PeggySyntaxError'),
      (exports.parse = peggyParser.parse),
      (exports.PeggySyntaxError = peggyParser.SyntaxError);
  })(parserMini);
  var parser = getDefaultExportFromCjs(parserMini);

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

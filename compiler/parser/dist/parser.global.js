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
      var r = {};
      function n(r, t, e, u) {
        var o = Error.call(this, r);
        return (
          Object.setPrototypeOf && Object.setPrototypeOf(o, n.prototype),
          (o.expected = t),
          (o.found = e),
          (o.location = u),
          (o.name = 'SyntaxError'),
          o
        );
      }
      function t(r, n, t) {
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
        })(n, Error),
        (n.prototype.format = function (r) {
          var n = 'Error: ' + this.message;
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
              var s = this.location.end,
                f = t('', i.line.toString().length, ' '),
                c = u[o.line - 1],
                l =
                  (o.line === s.line ? s.column : c.length + 1) - o.column || 1;
              n +=
                '\n --\x3e ' +
                a +
                '\n' +
                f +
                ' |\n' +
                i.line +
                ' | ' +
                c +
                '\n' +
                f +
                ' | ' +
                t('', o.column - 1, ' ') +
                t('', l, '^');
            } else n += '\n at ' + a;
          }
          return n;
        }),
        (n.buildMessage = function (r, n) {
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
          SyntaxError: n,
          parse: function (t, e) {
            var u,
              o = {},
              i = (e = void 0 !== e ? e : {}).grammarSource,
              a = { start: Uo },
              s = Uo,
              f = '/*',
              c = '*/',
              l = '--',
              v = '#',
              p = ';',
              h = 'init config',
              d = 'order',
              C = 'by',
              b = ',',
              L = '"',
              g = "'",
              w = '`',
              m = 'desc',
              A = 'asc',
              y = 'limit',
              E = 'offset',
              O = '(',
              T = ')',
              x = 'select',
              R = 'distinct',
              S = 'all',
              N = '*',
              I = '.',
              j = 'as',
              F = 'from',
              _ = 'left',
              D = 'outer',
              P = 'join',
              U = 'right',
              M = 'inner',
              k = 'on',
              H = 'where',
              $ = 'or',
              B = 'and',
              K = 'true',
              z = 'false',
              J = 'null',
              Y = 'not',
              Z = 'like',
              q = '>=',
              G = '>',
              W = '<=',
              V = '<>',
              Q = '<',
              X = '==',
              rr = '=',
              nr = '!=',
              tr = 'delete',
              er = 'into',
              ur = 'insert',
              or = 'replace',
              ir = 'values',
              ar = 'set',
              sr = 'update',
              fr = 'drop',
              cr = 'table',
              lr = 'create',
              vr = 'database',
              pr = 'charset',
              hr = 'collate',
              dr = 'default',
              Cr = 'character',
              br = 'object',
              Lr = 'array',
              gr = 'date',
              wr = 'file',
              mr = 'arraybuffer',
              Ar = 'typedarray',
              yr = 'dataview',
              Er = 'map',
              Or = 'number',
              Tr = 'string',
              xr = 'boolean',
              Rr = 'undefined',
              Sr = 'symbol',
              Nr = 'bigint',
              Ir = 'blob',
              jr = 'auto_increment',
              Fr = 'autoincrement',
              _r = 'unique',
              Dr = 'key',
              Pr = 'primary',
              Ur = 'not null',
              Mr = 'alter',
              kr = 'add',
              Hr = 'column',
              $r = 'modify',
              Br = 'change',
              Kr = 'after',
              zr = 'first',
              Jr = 'rename',
              Yr = 'to',
              Zr = /^[ \t\n\r]/,
              qr = /^[\n\r]/,
              Gr = /^[A-Za-z_]/,
              Wr = /^[A-Za-z0-9_:]/,
              Vr = /^[^"]/,
              Qr = /^[^']/,
              Xr = /^[^`]/,
              rn = /^[0-9]/,
              nn = /^[A-Za-z0-9_]/,
              tn = /^[{'"]/,
              en = /^['"}]/,
              un = jo([' ', '\t', '\n', '\r'], !1, !1),
              on = Io('/*', !1),
              an = Io('*/', !1),
              sn = { type: 'any' },
              fn = Io('--', !1),
              cn = Io('#', !1),
              ln = jo(['\n', '\r'], !1, !1),
              vn = Io(';', !1),
              pn = Io('init config', !1),
              hn = Io('ORDER', !0),
              dn = jo([['A', 'Z'], ['a', 'z'], '_'], !1, !1),
              Cn = Io('BY', !0),
              bn = Io(',', !1),
              Ln = jo([['A', 'Z'], ['a', 'z'], ['0', '9'], '_', ':'], !1, !1),
              gn = Io('"', !1),
              wn = jo(['"'], !0, !1),
              mn = Io("'", !1),
              An = jo(["'"], !0, !1),
              yn = Io('`', !1),
              En = jo(['`'], !0, !1),
              On = Io('DESC', !0),
              Tn = Io('ASC', !0),
              xn = Io('LIMIT', !0),
              Rn = jo([['0', '9']], !1, !1),
              Sn = Io('OFFSET', !0),
              Nn = Io('(', !1),
              In = Io(')', !1),
              jn = Io('SELECT', !0),
              Fn = Io('DISTINCT', !0),
              _n = Io('ALL', !0),
              Dn = Io('*', !1),
              Pn = jo([['A', 'Z'], ['a', 'z'], ['0', '9'], '_'], !1, !1),
              Un = Io('.', !1),
              Mn = Io('AS', !0),
              kn = Io('FROM', !0),
              Hn = Io('LEFT', !0),
              $n = Io('OUTER', !0),
              Bn = Io('JOIN', !0),
              Kn = Io('RIGHT', !0),
              zn = Io('INNER', !0),
              Jn = Io('ON', !0),
              Yn = Io('WHERE', !0),
              Zn = Io('OR', !0),
              qn = Io('AND', !0),
              Gn = Io('TRUE', !0),
              Wn = Io('FALSE', !0),
              Vn = Io('NULL', !0),
              Qn = Io('NOT', !0),
              Xn = Io('LIKE', !0),
              rt = Io('>=', !1),
              nt = Io('>', !1),
              tt = Io('<=', !1),
              et = Io('<>', !1),
              ut = Io('<', !1),
              ot = Io('==', !1),
              it = Io('=', !1),
              at = Io('!=', !1),
              st = jo(['{', "'", '"'], !1, !1),
              ft = jo(["'", '"', '}'], !1, !1),
              ct = Io('DELETE', !0),
              lt = Io('INTO', !0),
              vt = Io('INSERT', !0),
              pt = Io('REPLACE', !0),
              ht = Io('VALUES', !0),
              dt = Io('SET', !0),
              Ct = Io('UPDATE', !0),
              bt = Io('DROP', !0),
              Lt = Io('TABLE', !0),
              gt = Io('CREATE', !0),
              wt = Io('DATABASE', !0),
              mt = Io('CHARSET', !0),
              At = Io('COLLATE', !0),
              yt = Io('DEFAULT', !0),
              Et = Io('CHARACTER', !0),
              Ot = Io('object', !0),
              Tt = Io('array', !0),
              xt = Io('date', !0),
              Rt = Io('file', !0),
              St = Io('arraybuffer', !0),
              Nt = Io('typedarray', !0),
              It = Io('dataview', !0),
              jt = Io('map', !0),
              Ft = Io('set', !0),
              _t = Io('number', !0),
              Dt = Io('string', !0),
              Pt = Io('boolean', !0),
              Ut = Io('undefined', !0),
              Mt = Io('null', !0),
              kt = Io('symbol', !0),
              Ht = Io('bigint', !0),
              $t = Io('blob', !0),
              Bt = Io('AUTO_INCREMENT', !0),
              Kt = Io('AUTOINCREMENT', !0),
              zt = Io('UNIQUE', !0),
              Jt = Io('KEY', !0),
              Yt = Io('PRIMARY', !0),
              Zt = Io('NOT NULL', !0),
              qt = Io('ALTER', !0),
              Gt = Io('ADD', !0),
              Wt = Io('COLUMN', !0),
              Vt = Io('MODIFY', !0),
              Qt = Io('CHANGE', !0),
              Xt = Io('after', !0),
              re = Io('first', !0),
              ne = Io('RENAME', !0),
              te = Io('TO', !0),
              ee = function (r) {
                return r;
              },
              ue = function (r, n) {
                return r;
              },
              oe = function () {
                return 'success!!';
              },
              ie = function (r, n, t, e) {
                return r;
              },
              ae = function (r) {
                return r;
              },
              se = function (r, n) {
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
              fe = function (r, n) {
                return { field: r, sequence: n || 'ASC' };
              },
              ce = function (r) {
                return !0 === ta[r.toUpperCase()];
              },
              le = function (r) {
                return r;
              },
              ve = function (r, n) {
                return r + n.join('');
              },
              pe = function (r) {
                return r;
              },
              he = function (r) {
                return r.join('');
              },
              de = function (r) {
                return r.join('');
              },
              Ce = function (r) {
                return r.join('');
              },
              be = function () {
                return 'DESC';
              },
              Le = function () {
                return 'ASC';
              },
              ge = function (r, n) {
                return n ? r + ',' + n[2] : r;
              },
              we = function (r) {
                return r;
              },
              me = function (r) {
                return r.join('');
              },
              Ae = function () {
                return 'OFFSET';
              },
              ye = function (r) {
                return __assign(__assign({}, r[2]), { parentheses_symbol: !0 });
              },
              Ee = function (r, n, t, e, u, o) {
                return {
                  from: t.froms || '',
                  fields: n,
                  join: t.joins || [],
                  where: e,
                  order: u,
                  limit: o
                };
              },
              Oe = function () {
                return 'DISTINCT';
              },
              Te = function (r, n) {
                return [{ name: '*' }];
              },
              xe = function (r, n) {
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
              Re = function () {
                return 'ALL';
              },
              Se = function (r) {
                r && r[0];
                return { name: '*' };
              },
              Ne = function (r, n) {
                return { name: r[0] + '' + r[2] + r[4], as: n };
              },
              Ie = function (r, n) {
                return { name: r, as: n };
              },
              je = function (r) {
                return !0 === ta[r.toUpperCase()];
              },
              Fe = function (r) {
                return r;
              },
              _e = function (r) {
                return r;
              },
              De = function (r, n) {
                return r + n.join('');
              },
              Pe = function (r) {
                return r;
              },
              Ue = function (r) {
                return r;
              },
              Me = function (r) {
                if (!0 === ta[r.toUpperCase()])
                  throw new Error(
                    'Error: ' +
                      JSON.stringify(r) +
                      ' is a reserved word, can not as alias clause'
                  );
                return !1;
              },
              ke = function (r) {
                return r;
              },
              He = function (r) {
                return r;
              },
              $e = function (r) {
                return r;
              },
              Be = function (r, n) {
                var t = [],
                  e = [];
                if ((r && t.push(r), !n)) return { froms: t, joins: e };
                for (var u = 0; u < n.length; u++) {
                  var o = n[u];
                  o.type ? e.push(o) : t.push(o);
                }
                return { froms: t, joins: e };
              },
              Ke = function (r, n) {
                return { name: r, as: n || '' };
              },
              ze = function (r, n) {
                return n ? r + '.' + n[3] : r;
              },
              Je = function (r) {
                return r;
              },
              Ye = function (r) {
                return r;
              },
              Ze = function (r, n, t) {
                var e = n || {};
                return { name: e.name, as: e.as, type: r, on: t || [] };
              },
              qe = function () {
                return 'LEFT JOIN';
              },
              Ge = function () {
                return 'RIGHT JOIN';
              },
              We = function () {
                return 'INNER JOIN';
              },
              Ve = function (r) {
                return r;
              },
              Qe = function (r) {
                return r;
              },
              Xe = function (r, n) {
                var t = [];
                if ((r && (t = t.concat(r)), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e].pop();
                  t = t.concat(u);
                }
                return t;
              },
              ru = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  t.push(u.pop());
                }
                return t;
              },
              nu = function () {
                return 'OR';
              },
              tu = function (r, n) {
                var t = {};
                if ((r && Object.assign(t, r), n))
                  for (var e = 0; e < n.length; e++) {
                    var u = n[e].pop();
                    Object.assign(t, u);
                  }
                return t;
              },
              eu = function () {
                return 'AND';
              },
              uu = function (r, n) {
                var t;
                return ((t = {})[r] = n), t;
              },
              ou = function (r) {
                return r;
              },
              iu = function (r, n) {
                return { attr: 'like', value: n };
              },
              au = function () {
                return !0;
              },
              su = function () {
                return !1;
              },
              fu = function () {
                return 'null';
              },
              cu = function (r) {
                return r[0] + ' ' + r[2];
              },
              lu = function () {
                return 'NOT';
              },
              vu = function () {
                return 'LIKE';
              },
              pu = function (r) {
                return (
                  '[object String]' === Object.prototype.toString.call(r) &&
                  ta[r.toUpperCase()]
                );
              },
              hu = function (r) {
                return { attr: r[0][1], value: r[0][3] };
              },
              du = function (r, n) {
                return n ? r + '.' + n[3] : r;
              },
              Cu = function (r, n, t) {
                if ((r && !t) || (!r && t))
                  throw new Error('ident effective parm identifier error');
                var e = n.join('');
                if (!r && !t) return e;
                if (r.match(/'"/)) return r + e + t;
                var u = ea && ea(e);
                return u || e;
              },
              bu = function (r, n, t, e, u) {
                return { from: n.froms, where: t, order: e, limit: u };
              },
              Lu = function (r, n, t) {
                return { into: n, values: t };
              },
              gu = function () {
                return 'insert';
              },
              wu = function () {
                return 'replace';
              },
              mu = function (r) {
                return r;
              },
              Au = function (r, n) {
                return r;
              },
              yu = function (r) {
                return r;
              },
              Eu = function (r, n) {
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
              Ou = function (r, n, t) {
                return { into: n, values: t };
              },
              Tu = function () {
                return 'SET';
              },
              xu = function (r, n) {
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
              Ru = function (r, n, t) {
                var e = { key: { name: n, table: '' }, value: t };
                return r && (e.key.table = r[0]), e;
              },
              Su = function (r, n, t) {
                return {
                  column: n,
                  value: t,
                  table: r && r[0],
                  keyword: 'values'
                };
              },
              Nu = function (r, n) {
                return r + '.' + n;
              },
              Iu = function (r) {
                return r;
              },
              ju = function (r) {
                return r;
              },
              Fu = function (r, n, t, e, u) {
                return {
                  from: r.froms || '',
                  set: n || [],
                  where: t,
                  order: e,
                  limit: u
                };
              },
              _u = function (r, n, t) {
                var e = t.froms || [];
                return (
                  e.length &&
                    (e = e
                      .map(function (r) {
                        return r.name;
                      })
                      .filter(Boolean)),
                  { type: 'drop', table: e }
                );
              },
              Du = function () {
                return 'DROP';
              },
              Pu = function () {
                return 'TABLE';
              },
              Uu = function (r, n, t) {
                var e = t.froms || [];
                return (
                  e.length &&
                    (e = e
                      .map(function (r) {
                        return r.name;
                      })
                      .filter(Boolean)),
                  { type: 'drop', database: e }
                );
              },
              Mu = function (r, n, t) {
                var e = { name: n, fields: [], primaryKey: '', auto: !1 };
                if (!t) return e;
                for (var u = 0; u < t.length; u++) {
                  var o = t[u];
                  o.primaryKey && (e.primaryKey = !0),
                    o.autoIncrement && (e.autoIncrement = !0),
                    e.fields.push(o);
                }
                return e;
              },
              ku = function (r, n, t, e) {
                return { type: 'createDatabase', name: t, definition: e };
              },
              Hu = function () {
                return 'DATABASE';
              },
              $u = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  if (u) {
                    var o = u[3];
                    o && t.push(o);
                  }
                }
                return t;
              },
              Bu = function (r, n) {
                return r;
              },
              Ku = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && Array.isArray(u) && t.push(u[1]);
                }
                return t;
              },
              zu = function (r, n, t, e) {
                var u =
                    (r &&
                      ''
                        .concat(r[0].toLowerCase(), ' ')
                        .concat(n.toLowerCase())) ||
                    n.toLowerCase(),
                  o = !1;
                return (
                  u.startsWith('default ') &&
                    ((u = u.replace(/^default /, '')), (o = !0)),
                  { keyword: u, op: t, value: e, defaultKeyword: o }
                );
              },
              Ju = function () {
                return 'CHARACTER SET';
              },
              Yu = function (r, n, t) {
                return (
                  t || (t = {}),
                  {
                    name: r,
                    type: n,
                    autoIncrement: !!t.auto_increment,
                    unique: !!t['unique key'],
                    primaryKey: !!t['primary key'],
                    notNull: !!t['not null']
                  }
                );
              },
              Zu = function (r) {
                return r;
              },
              qu = function (r) {
                return r.toLowerCase();
              },
              Gu = function (r) {
                return r.toLowerCase();
              },
              Wu = function (r) {
                return r.toLowerCase();
              },
              Vu = function (r) {
                return r.toLowerCase();
              },
              Qu = function (r) {
                return r.toLowerCase();
              },
              Xu = function (r) {
                return r.toLowerCase();
              },
              ro = function (r) {
                return r.toLowerCase();
              },
              no = function (r) {
                return r.toLowerCase();
              },
              to = function (r) {
                return r.toLowerCase();
              },
              eo = function (r, n) {
                var t = {};
                if ((r && (t[r] = r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  if (u) {
                    var o = u[1];
                    o && (t[o] = o);
                  }
                }
                return t;
              },
              uo = function () {
                return 'blob';
              },
              oo = function (r) {
                return r;
              },
              io = function (r) {
                return r;
              },
              ao = function (r) {
                return r.toLowerCase();
              },
              so = function (r) {
                var n = ['unique'];
                return r && n.push(r), n.join(' ').toLowerCase('');
              },
              fo = function (r) {
                var n = [];
                return (
                  r && n.push('primary'),
                  n.push('key'),
                  n.join(' ').toLowerCase('')
                );
              },
              co = function () {
                return 'not null';
              },
              lo = function (r) {
                return r;
              },
              vo = function (r, n) {
                return { name: r, actions: n || [] };
              },
              po = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n || !n.length)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && u.length && t.push(u[3]);
                }
                return t;
              },
              ho = function (r, n) {
                return { action: 'add', field: n };
              },
              Co = function () {
                return 'ADD';
              },
              bo = function () {
                return 'COLUMN';
              },
              Lo = function (r, n) {
                return { action: 'drop', field: { name: n } };
              },
              go = function (r, n, t) {
                return { action: 'modify', field: n };
              },
              wo = function () {
                return 'MODIFY';
              },
              mo = function (r, n, t, e) {
                return { action: 'change', field: t };
              },
              Ao = function (r, n) {
                return { keyword: r, expr: n };
              },
              yo = function (r) {
                return r;
              },
              Eo = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n || !n.length)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && u.length && t.push(u[3]);
                }
                return t;
              },
              Oo = function (r, n) {
                return { oldName: r, name: n };
              },
              To = 0 | e.peg$currPos,
              xo = [{ line: 1, column: 1 }],
              Ro = To,
              So = e.peg$maxFailExpected || [],
              No = 0 | e.peg$silentFails;
            if (e.startRule) {
              if (!(e.startRule in a))
                throw new Error(
                  'Can\'t start parsing from rule "' + e.startRule + '".'
                );
              s = a[e.startRule];
            }
            function Io(r, n) {
              return { type: 'literal', text: r, ignoreCase: n };
            }
            function jo(r, n, t) {
              return { type: 'class', parts: r, inverted: n, ignoreCase: t };
            }
            function Fo(r) {
              var n,
                e = xo[r];
              if (e) return e;
              if (r >= xo.length) n = xo.length - 1;
              else for (n = r; !xo[--n]; );
              for (e = { line: (e = xo[n]).line, column: e.column }; n < r; )
                10 === t.charCodeAt(n)
                  ? (e.line++, (e.column = 1))
                  : e.column++,
                  n++;
              return (xo[r] = e), e;
            }
            function _o(r, n, t) {
              var e = Fo(r),
                u = Fo(n),
                o = {
                  source: i,
                  start: { offset: r, line: e.line, column: e.column },
                  end: { offset: n, line: u.line, column: u.column }
                };
              return (
                t &&
                  i &&
                  'function' == typeof i.offset &&
                  ((o.start = i.offset(o.start)), (o.end = i.offset(o.end))),
                o
              );
            }
            function Do(r) {
              To < Ro || (To > Ro && ((Ro = To), (So = [])), So.push(r));
            }
            function Po(r, t, e) {
              return new n(n.buildMessage(r, t), r, t, e);
            }
            function Uo() {
              var r, n;
              return (
                (r = To),
                Mo(),
                (n = (function () {
                  var r, n, e, u, i, a;
                  if (
                    ((r = To),
                    (n = (function () {
                      var r;
                      (r = (function () {
                        var r, n;
                        (r = To),
                          (n = ui()),
                          n !== o
                            ? (Mo(),
                              zo() === o && null,
                              Mo(),
                              ni() === o && null,
                              (r = ie(n)))
                            : ((To = r), (r = o));
                        return r;
                      })()),
                        r === o &&
                          ((r = (function () {
                            var r, n, e, u, i, a, s;
                            (r = To),
                              (n = (function () {
                                var r, n, e, u;
                                (r = To),
                                  (n = t.substr(To, 6)),
                                  n.toLowerCase() === sr
                                    ? (To += 6)
                                    : ((n = o), 0 === No && Do(Ct));
                                n !== o
                                  ? ((e = To),
                                    No++,
                                    (u = Jo()),
                                    No--,
                                    u === o
                                      ? (e = void 0)
                                      : ((To = e), (e = o)),
                                    e !== o
                                      ? (r = n = [n, e])
                                      : ((To = r), (r = o)))
                                  : ((To = r), (r = o));
                                return r;
                              })()),
                              n !== o
                                ? (Mo(),
                                  (e = di()) !== o
                                    ? (Mo(),
                                      Hi() !== o
                                        ? (Mo(),
                                          (u = $i()) !== o
                                            ? (Mo(),
                                              (i = mi()) === o && (i = null),
                                              Mo(),
                                              (a = zo()) === o && (a = null),
                                              Mo(),
                                              (s = ni()) === o && (s = null),
                                              (r = Fu(e, u, i, a, s)))
                                            : ((To = r), (r = o)))
                                        : ((To = r), (r = o)))
                                    : ((To = r), (r = o)))
                                : ((To = r), (r = o));
                            return r;
                          })()),
                          r === o &&
                            ((r = (function () {
                              var r, n, t, e;
                              (r = To),
                                (n = Di()),
                                n !== o
                                  ? (Mo(),
                                    _i() === o && null,
                                    Mo(),
                                    (t = bi()) !== o
                                      ? (Mo(),
                                        (e = (function () {
                                          var r, n, t;
                                          (r = To),
                                            (n = Pi()),
                                            n !== o
                                              ? (Mo(),
                                                (t = (function () {
                                                  var r, n, t, e, u, i, a, s;
                                                  if (
                                                    ((r = To),
                                                    (n = Ui()),
                                                    n !== o)
                                                  ) {
                                                    for (
                                                      t = [],
                                                        e = To,
                                                        u = Mo(),
                                                        (i = Yo()) !== o
                                                          ? ((a = Mo()),
                                                            (s = Ui()) !== o
                                                              ? (e = u =
                                                                  [u, i, a, s])
                                                              : ((To = e),
                                                                (e = o)))
                                                          : ((To = e), (e = o));
                                                      e !== o;

                                                    )
                                                      t.push(e),
                                                        (e = To),
                                                        (u = Mo()),
                                                        (i = Yo()) !== o
                                                          ? ((a = Mo()),
                                                            (s = Ui()) !== o
                                                              ? (e = u =
                                                                  [u, i, a, s])
                                                              : ((To = e),
                                                                (e = o)))
                                                          : ((To = e), (e = o));
                                                    r = Au(n);
                                                  } else (To = r), (r = o);
                                                  return r;
                                                })()),
                                                t !== o
                                                  ? (r = mu(t))
                                                  : ((To = r), (r = o)))
                                              : ((To = r), (r = o));
                                          return r;
                                        })()),
                                        e !== o
                                          ? (Mo(), (r = Lu(n, t, e)))
                                          : ((To = r), (r = o)))
                                      : ((To = r), (r = o)))
                                  : ((To = r), (r = o));
                              return r;
                            })()),
                            r === o &&
                              ((r = (function () {
                                var r, n, t, e;
                                (r = To),
                                  (n = Di()),
                                  n !== o
                                    ? (Mo(),
                                      _i() !== o
                                        ? (Mo(),
                                          (t = bi()) !== o
                                            ? (Mo(),
                                              Hi() !== o
                                                ? (Mo(),
                                                  (e = $i()) !== o
                                                    ? (Mo(), (r = Ou(n, t, e)))
                                                    : ((To = r), (r = o)))
                                                : ((To = r), (r = o)))
                                            : ((To = r), (r = o)))
                                        : ((To = r), (r = o)))
                                    : ((To = r), (r = o));
                                return r;
                              })()),
                              r === o &&
                                ((r = (function () {
                                  var r, n, e, u, i, a, s;
                                  (r = To),
                                    (n = (function () {
                                      var r, n, e, u;
                                      (r = To),
                                        (n = t.substr(To, 6)),
                                        n.toLowerCase() === tr
                                          ? (To += 6)
                                          : ((n = o), 0 === No && Do(ct));
                                      n !== o
                                        ? ((e = To),
                                          No++,
                                          (u = Jo()),
                                          No--,
                                          u === o
                                            ? (e = void 0)
                                            : ((To = e), (e = o)),
                                          e !== o
                                            ? (r = n = [n, e])
                                            : ((To = r), (r = o)))
                                        : ((To = r), (r = o));
                                      return r;
                                    })()),
                                    n !== o
                                      ? (Mo(),
                                        (e = di()) === o && (e = null),
                                        Mo(),
                                        (u = hi()) !== o
                                          ? (Mo(),
                                            (i = mi()) === o && (i = null),
                                            Mo(),
                                            (a = zo()) === o && (a = null),
                                            Mo(),
                                            (s = ni()) === o && (s = null),
                                            (r = bu(e, u, i, a, s)))
                                          : ((To = r), (r = o)))
                                      : ((To = r), (r = o));
                                  return r;
                                })()),
                                r === o &&
                                  ((r = (function () {
                                    var r;
                                    (r = (function () {
                                      var r, n, t, e;
                                      (r = To),
                                        (n = Ji()),
                                        n !== o
                                          ? (Mo(),
                                            (t = Yi()) !== o
                                              ? (Mo(),
                                                (e = di()) !== o
                                                  ? (r = _u(n, t, e))
                                                  : ((To = r), (r = o)))
                                              : ((To = r), (r = o)))
                                          : ((To = r), (r = o));
                                      return r;
                                    })()),
                                      r === o &&
                                        (r = (function () {
                                          var r, n, t, e;
                                          (r = To),
                                            (n = Ji()),
                                            n !== o
                                              ? (Mo(),
                                                (t = Yi()) !== o
                                                  ? (Mo(),
                                                    (e = di()) !== o
                                                      ? (r = Uu(n, t, e))
                                                      : ((To = r), (r = o)))
                                                  : ((To = r), (r = o)))
                                              : ((To = r), (r = o));
                                          return r;
                                        })());
                                    return r;
                                  })()),
                                  r === o &&
                                    ((r = (function () {
                                      var r;
                                      (r = (function () {
                                        var r, n, t, e;
                                        (r = To),
                                          (n = Zi()),
                                          n !== o
                                            ? (Mo(),
                                              Yi() !== o
                                                ? (Mo(),
                                                  (t = bi()) !== o
                                                    ? (Mo(),
                                                      (e = (function () {
                                                        var r,
                                                          n,
                                                          t,
                                                          e,
                                                          u,
                                                          i,
                                                          a,
                                                          s,
                                                          f;
                                                        if (
                                                          ((r = To),
                                                          (n = Mi()),
                                                          n !== o)
                                                        )
                                                          if (
                                                            (Mo(),
                                                            (t = Wi()) !== o)
                                                          ) {
                                                            for (
                                                              e = [],
                                                                u = To,
                                                                i = Mo(),
                                                                (a = Yo()) !== o
                                                                  ? ((s = Mo()),
                                                                    (f =
                                                                      Wi()) !==
                                                                    o
                                                                      ? (u = i =
                                                                          [
                                                                            i,
                                                                            a,
                                                                            s,
                                                                            f
                                                                          ])
                                                                      : ((To =
                                                                          u),
                                                                        (u =
                                                                          o)))
                                                                  : ((To = u),
                                                                    (u = o));
                                                              u !== o;

                                                            )
                                                              e.push(u),
                                                                (u = To),
                                                                (i = Mo()),
                                                                (a = Yo()) !== o
                                                                  ? ((s = Mo()),
                                                                    (f =
                                                                      Wi()) !==
                                                                    o
                                                                      ? (u = i =
                                                                          [
                                                                            i,
                                                                            a,
                                                                            s,
                                                                            f
                                                                          ])
                                                                      : ((To =
                                                                          u),
                                                                        (u =
                                                                          o)))
                                                                  : ((To = u),
                                                                    (u = o));
                                                            (u = Mo()),
                                                              (i = ki()) !== o
                                                                ? (r = $u(t, e))
                                                                : ((To = r),
                                                                  (r = o));
                                                          } else
                                                            (To = r), (r = o);
                                                        else (To = r), (r = o);
                                                        return r;
                                                      })()),
                                                      e === o && (e = null),
                                                      Mo(),
                                                      (r = Mu(n, t, e)))
                                                    : ((To = r), (r = o)))
                                                : ((To = r), (r = o)))
                                            : ((To = r), (r = o));
                                        return r;
                                      })()),
                                        r === o &&
                                          (r = (function () {
                                            var r, n, e, u, i;
                                            (r = To),
                                              (n = Zi()),
                                              n !== o
                                                ? (Mo(),
                                                  (e = (function () {
                                                    var r, n, e, u;
                                                    (r = To),
                                                      (n = t.substr(To, 8)),
                                                      n.toLowerCase() === vr
                                                        ? (To += 8)
                                                        : ((n = o),
                                                          0 === No && Do(wt));
                                                    n !== o
                                                      ? ((e = To),
                                                        No++,
                                                        (u = Jo()),
                                                        No--,
                                                        u === o
                                                          ? (e = void 0)
                                                          : ((To = e), (e = o)),
                                                        e !== o
                                                          ? (r = Hu())
                                                          : ((To = r), (r = o)))
                                                      : ((To = r), (r = o));
                                                    return r;
                                                  })()),
                                                  e !== o
                                                    ? (Mo(),
                                                      (u = (function () {
                                                        var r, n, t, e, u, i, a;
                                                        (r = To),
                                                          (n = fi()),
                                                          n === o && (n = ri());
                                                        n !== o
                                                          ? ((t = To),
                                                            (e = Mo()),
                                                            (u = li()) !== o
                                                              ? ((i = Mo()),
                                                                (a = fi()) ===
                                                                  o &&
                                                                  (a = ri()),
                                                                a !== o
                                                                  ? (t = e =
                                                                      [
                                                                        e,
                                                                        u,
                                                                        i,
                                                                        a
                                                                      ])
                                                                  : ((To = t),
                                                                    (t = o)))
                                                              : ((To = t),
                                                                (t = o)),
                                                            t === o &&
                                                              (t = null),
                                                            (r = Bu(n)))
                                                          : ((To = r), (r = o));
                                                        return r;
                                                      })()),
                                                      u !== o
                                                        ? (Mo(),
                                                          (i = (function () {
                                                            var r,
                                                              n,
                                                              t,
                                                              e,
                                                              u,
                                                              i;
                                                            if (
                                                              ((r = To),
                                                              (n = qi()),
                                                              n !== o)
                                                            ) {
                                                              for (
                                                                t = [],
                                                                  e = To,
                                                                  u = Mo(),
                                                                  (i = qi()) !==
                                                                  o
                                                                    ? (e = u =
                                                                        [u, i])
                                                                    : ((To = e),
                                                                      (e = o));
                                                                e !== o;

                                                              )
                                                                t.push(e),
                                                                  (e = To),
                                                                  (u = Mo()),
                                                                  (i = qi()) !==
                                                                  o
                                                                    ? (e = u =
                                                                        [u, i])
                                                                    : ((To = e),
                                                                      (e = o));
                                                              r = Ku(n, t);
                                                            } else
                                                              (To = r), (r = o);
                                                            return r;
                                                          })()),
                                                          i === o && (i = null),
                                                          (r = ku(n, e, u, i)))
                                                        : ((To = r), (r = o)))
                                                    : ((To = r), (r = o)))
                                                : ((To = r), (r = o));
                                            return r;
                                          })());
                                      return r;
                                    })()),
                                    r === o &&
                                      ((r = (function () {
                                        var r, n, e;
                                        (r = To),
                                          (n = (function () {
                                            var r, n, e, u;
                                            (r = To),
                                              (n = t.substr(To, 6)),
                                              n.toLowerCase() === Jr
                                                ? (To += 6)
                                                : ((n = o), 0 === No && Do(ne));
                                            n !== o
                                              ? ((e = To),
                                                No++,
                                                (u = Jo()),
                                                No--,
                                                u === o
                                                  ? (e = void 0)
                                                  : ((To = e), (e = o)),
                                                e !== o
                                                  ? (r = n = [n, e])
                                                  : ((To = r), (r = o)))
                                              : ((To = r), (r = o));
                                            return r;
                                          })()),
                                          n !== o
                                            ? (Mo(),
                                              Yi() !== o
                                                ? (Mo(),
                                                  (e = (function () {
                                                    var r, n, t, e, u, i, a, s;
                                                    if (
                                                      ((r = To),
                                                      (n = na()),
                                                      n !== o)
                                                    ) {
                                                      for (
                                                        t = [],
                                                          e = To,
                                                          u = Mo(),
                                                          (i = Yo()) !== o
                                                            ? ((a = Mo()),
                                                              (s = na()) !== o
                                                                ? (e = u =
                                                                    [
                                                                      u,
                                                                      i,
                                                                      a,
                                                                      s
                                                                    ])
                                                                : ((To = e),
                                                                  (e = o)))
                                                            : ((To = e),
                                                              (e = o));
                                                        e !== o;

                                                      )
                                                        t.push(e),
                                                          (e = To),
                                                          (u = Mo()),
                                                          (i = Yo()) !== o
                                                            ? ((a = Mo()),
                                                              (s = na()) !== o
                                                                ? (e = u =
                                                                    [
                                                                      u,
                                                                      i,
                                                                      a,
                                                                      s
                                                                    ])
                                                                : ((To = e),
                                                                  (e = o)))
                                                            : ((To = e),
                                                              (e = o));
                                                      r = Eo(n, t);
                                                    } else (To = r), (r = o);
                                                    return r;
                                                  })()),
                                                  e !== o
                                                    ? (r = yo(e))
                                                    : ((To = r), (r = o)))
                                                : ((To = r), (r = o)))
                                            : ((To = r), (r = o));
                                        return r;
                                      })()),
                                      r === o &&
                                        (r = (function () {
                                          var r, n, e, u;
                                          (r = To),
                                            (n = (function () {
                                              var r, n, e, u;
                                              (r = To),
                                                (n = t.substr(To, 5)),
                                                n.toLowerCase() === Mr
                                                  ? (To += 5)
                                                  : ((n = o),
                                                    0 === No && Do(qt));
                                              n !== o
                                                ? ((e = To),
                                                  No++,
                                                  (u = Jo()),
                                                  No--,
                                                  u === o
                                                    ? (e = void 0)
                                                    : ((To = e), (e = o)),
                                                  e !== o
                                                    ? (r = n = [n, e])
                                                    : ((To = r), (r = o)))
                                                : ((To = r), (r = o));
                                              return r;
                                            })()),
                                            n !== o
                                              ? (Mo(),
                                                Yi() !== o
                                                  ? (Mo(),
                                                    (e = bi()) !== o
                                                      ? (Mo(),
                                                        (u = (function () {
                                                          var r,
                                                            n,
                                                            t,
                                                            e,
                                                            u,
                                                            i,
                                                            a,
                                                            s;
                                                          if (
                                                            ((r = To),
                                                            (n = Qi()),
                                                            n !== o)
                                                          ) {
                                                            for (
                                                              t = [],
                                                                e = To,
                                                                u = Mo(),
                                                                (i = Yo()) !== o
                                                                  ? ((a = Mo()),
                                                                    (s =
                                                                      Qi()) !==
                                                                    o
                                                                      ? (e = u =
                                                                          [
                                                                            u,
                                                                            i,
                                                                            a,
                                                                            s
                                                                          ])
                                                                      : ((To =
                                                                          e),
                                                                        (e =
                                                                          o)))
                                                                  : ((To = e),
                                                                    (e = o));
                                                              e !== o;

                                                            )
                                                              t.push(e),
                                                                (e = To),
                                                                (u = Mo()),
                                                                (i = Yo()) !== o
                                                                  ? ((a = Mo()),
                                                                    (s =
                                                                      Qi()) !==
                                                                    o
                                                                      ? (e = u =
                                                                          [
                                                                            u,
                                                                            i,
                                                                            a,
                                                                            s
                                                                          ])
                                                                      : ((To =
                                                                          e),
                                                                        (e =
                                                                          o)))
                                                                  : ((To = e),
                                                                    (e = o));
                                                            r = po(n, t);
                                                          } else
                                                            (To = r), (r = o);
                                                          return r;
                                                        })()),
                                                        u !== o
                                                          ? (r = vo(e, u))
                                                          : ((To = r), (r = o)))
                                                      : ((To = r), (r = o)))
                                                  : ((To = r), (r = o)))
                                              : ((To = r), (r = o));
                                          return r;
                                        })()))))))));
                      return r;
                    })()),
                    n !== o)
                  ) {
                    for (
                      e = [],
                        u = To,
                        i = Mo(),
                        (a = Ko()) !== o
                          ? (u = i = [i, a])
                          : ((To = u), (u = o));
                      u !== o;

                    )
                      e.push(u),
                        (u = To),
                        (i = Mo()),
                        (a = Ko()) !== o
                          ? (u = i = [i, a])
                          : ((To = u), (u = o));
                    r = ue(n);
                  } else (To = r), (r = o);
                  return r;
                })()),
                n !== o ? (r = ee(n)) : ((To = r), (r = o)),
                r === o &&
                  (r = (function () {
                    var r, n;
                    (r = To),
                      t.substr(To, 11) === h
                        ? ((n = h), (To += 11))
                        : ((n = o), 0 === No && Do(pn));
                    n !== o && (n = oe());
                    return (r = n), r;
                  })()),
                r
              );
            }
            function Mo() {
              var r, n;
              for (r = [], (n = ko()) === o && (n = Ho()); n !== o; )
                r.push(n), (n = ko()) === o && (n = Ho());
              return r;
            }
            function ko() {
              var r;
              return (
                (r = t.charAt(To)),
                Zr.test(r) ? To++ : ((r = o), 0 === No && Do(un)),
                r
              );
            }
            function Ho() {
              var r;
              return (
                (r = (function () {
                  var r, n, e, u, i, a;
                  (r = To),
                    t.substr(To, 2) === f
                      ? ((n = f), (To += 2))
                      : ((n = o), 0 === No && Do(on));
                  if (n !== o) {
                    for (
                      e = [],
                        u = To,
                        i = To,
                        No++,
                        t.substr(To, 2) === c
                          ? ((a = c), (To += 2))
                          : ((a = o), 0 === No && Do(an)),
                        No--,
                        a === o ? (i = void 0) : ((To = i), (i = o)),
                        i !== o && (a = $o()) !== o
                          ? (u = i = [i, a])
                          : ((To = u), (u = o));
                      u !== o;

                    )
                      e.push(u),
                        (u = To),
                        (i = To),
                        No++,
                        t.substr(To, 2) === c
                          ? ((a = c), (To += 2))
                          : ((a = o), 0 === No && Do(an)),
                        No--,
                        a === o ? (i = void 0) : ((To = i), (i = o)),
                        i !== o && (a = $o()) !== o
                          ? (u = i = [i, a])
                          : ((To = u), (u = o));
                    t.substr(To, 2) === c
                      ? ((u = c), (To += 2))
                      : ((u = o), 0 === No && Do(an)),
                      u !== o ? (r = n = [n, e, u]) : ((To = r), (r = o));
                  } else (To = r), (r = o);
                  return r;
                })()) === o &&
                  (r = (function () {
                    var r, n, e, u, i, a;
                    (r = To),
                      t.substr(To, 2) === l
                        ? ((n = l), (To += 2))
                        : ((n = o), 0 === No && Do(fn));
                    if (n !== o) {
                      for (
                        e = [],
                          u = To,
                          i = To,
                          No++,
                          a = Bo(),
                          No--,
                          a === o ? (i = void 0) : ((To = i), (i = o)),
                          i !== o && (a = $o()) !== o
                            ? (u = i = [i, a])
                            : ((To = u), (u = o));
                        u !== o;

                      )
                        e.push(u),
                          (u = To),
                          (i = To),
                          No++,
                          (a = Bo()),
                          No--,
                          a === o ? (i = void 0) : ((To = i), (i = o)),
                          i !== o && (a = $o()) !== o
                            ? (u = i = [i, a])
                            : ((To = u), (u = o));
                      r = n = [n, e];
                    } else (To = r), (r = o);
                    return r;
                  })()) === o &&
                  (r = (function () {
                    var r, n, e, u, i, a;
                    (r = To),
                      35 === t.charCodeAt(To)
                        ? ((n = v), To++)
                        : ((n = o), 0 === No && Do(cn));
                    if (n !== o) {
                      for (
                        e = [],
                          u = To,
                          i = To,
                          No++,
                          a = Bo(),
                          No--,
                          a === o ? (i = void 0) : ((To = i), (i = o)),
                          i !== o && (a = $o()) !== o
                            ? (u = i = [i, a])
                            : ((To = u), (u = o));
                        u !== o;

                      )
                        e.push(u),
                          (u = To),
                          (i = To),
                          No++,
                          (a = Bo()),
                          No--,
                          a === o ? (i = void 0) : ((To = i), (i = o)),
                          i !== o && (a = $o()) !== o
                            ? (u = i = [i, a])
                            : ((To = u), (u = o));
                      r = n = [n, e];
                    } else (To = r), (r = o);
                    return r;
                  })()),
                r
              );
            }
            function $o() {
              var r;
              return (
                t.length > To
                  ? ((r = t.charAt(To)), To++)
                  : ((r = o), 0 === No && Do(sn)),
                r
              );
            }
            function Bo() {
              var r, n;
              if (
                ((r = (function () {
                  var r, n;
                  (r = To),
                    No++,
                    t.length > To
                      ? ((n = t.charAt(To)), To++)
                      : ((n = o), 0 === No && Do(sn));
                  No--, n === o ? (r = void 0) : ((To = r), (r = o));
                  return r;
                })()),
                r === o)
              )
                if (
                  ((r = []),
                  (n = t.charAt(To)),
                  qr.test(n) ? To++ : ((n = o), 0 === No && Do(ln)),
                  n !== o)
                )
                  for (; n !== o; )
                    r.push(n),
                      (n = t.charAt(To)),
                      qr.test(n) ? To++ : ((n = o), 0 === No && Do(ln));
                else r = o;
              return r;
            }
            function Ko() {
              var r;
              return (
                59 === t.charCodeAt(To)
                  ? ((r = p), To++)
                  : ((r = o), 0 === No && Do(vn)),
                r
              );
            }
            function zo() {
              var r, n, e, u;
              return (
                (r = To),
                (n = (function () {
                  var r, n, e, u;
                  (r = To),
                    (n = t.substr(To, 5)),
                    n.toLowerCase() === d
                      ? (To += 5)
                      : ((n = o), 0 === No && Do(hn));
                  n !== o
                    ? ((e = To),
                      No++,
                      (u = Jo()),
                      No--,
                      u === o ? (e = void 0) : ((To = e), (e = o)),
                      e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                    : ((To = r), (r = o));
                  return r;
                })()),
                n !== o
                  ? (Mo(),
                    (e = (function () {
                      var r, n, e, u;
                      (r = To),
                        (n = t.substr(To, 2)),
                        n.toLowerCase() === C
                          ? (To += 2)
                          : ((n = o), 0 === No && Do(Cn));
                      n !== o
                        ? ((e = To),
                          No++,
                          (u = Jo()),
                          No--,
                          u === o ? (e = void 0) : ((To = e), (e = o)),
                          e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                        : ((To = r), (r = o));
                      return r;
                    })()),
                    e !== o
                      ? (Mo(),
                        (u = (function () {
                          var r, n, t, e, u, i, a, s;
                          if (((r = To), (n = Zo()), n !== o)) {
                            for (
                              t = [],
                                e = To,
                                u = Mo(),
                                (i = Yo()) !== o
                                  ? ((a = Mo()),
                                    (s = Zo()) !== o
                                      ? (e = u = [u, i, a, s])
                                      : ((To = e), (e = o)))
                                  : ((To = e), (e = o));
                              e !== o;

                            )
                              t.push(e),
                                (e = To),
                                (u = Mo()),
                                (i = Yo()) !== o
                                  ? ((a = Mo()),
                                    (s = Zo()) !== o
                                      ? (e = u = [u, i, a, s])
                                      : ((To = e), (e = o)))
                                  : ((To = e), (e = o));
                            r = se(n, t);
                          } else (To = r), (r = o);
                          return r;
                        })()),
                        u !== o ? (r = ae(u)) : ((To = r), (r = o)))
                      : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Jo() {
              var r;
              return (
                (r = t.charAt(To)),
                Gr.test(r) ? To++ : ((r = o), 0 === No && Do(dn)),
                r
              );
            }
            function Yo() {
              var r;
              return (
                44 === t.charCodeAt(To)
                  ? ((r = b), To++)
                  : ((r = o), 0 === No && Do(bn)),
                r
              );
            }
            function Zo() {
              var r, n, e;
              return (
                (r = To),
                (n = qo()) !== o
                  ? (Mo(),
                    (e = (function () {
                      var r, n, e, u;
                      (r = To),
                        (n = t.substr(To, 4)),
                        n.toLowerCase() === m
                          ? (To += 4)
                          : ((n = o), 0 === No && Do(On));
                      n !== o
                        ? ((e = To),
                          No++,
                          (u = Jo()),
                          No--,
                          u === o ? (e = void 0) : ((To = e), (e = o)),
                          e !== o ? (r = be()) : ((To = r), (r = o)))
                        : ((To = r), (r = o));
                      return r;
                    })()),
                    e === o &&
                      (e = (function () {
                        var r, n, e, u;
                        (r = To),
                          (n = t.substr(To, 3)),
                          n.toLowerCase() === A
                            ? (To += 3)
                            : ((n = o), 0 === No && Do(Tn));
                        n !== o
                          ? ((e = To),
                            No++,
                            (u = Jo()),
                            No--,
                            u === o ? (e = void 0) : ((To = e), (e = o)),
                            e !== o ? (r = Le()) : ((To = r), (r = o)))
                          : ((To = r), (r = o));
                        return r;
                      })()),
                    e === o && (e = null),
                    (r = fe(n, e)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function qo() {
              var r, n;
              return (
                (r = To),
                (n = Go()) !== o
                  ? (ce(n) ? o : void 0) !== o
                    ? (r = le(n))
                    : ((To = r), (r = o))
                  : ((To = r), (r = o)),
                r === o && (r = Vo()),
                r
              );
            }
            function Go() {
              var r, n, t, e;
              if (((r = To), (n = Jo()) !== o)) {
                for (t = [], e = Wo(); e !== o; ) t.push(e), (e = Wo());
                r = ve(n, t);
              } else (To = r), (r = o);
              return r;
            }
            function Wo() {
              var r;
              return (
                (r = t.charAt(To)),
                Wr.test(r) ? To++ : ((r = o), 0 === No && Do(Ln)),
                r
              );
            }
            function Vo() {
              var n;
              return (
                (n = Qo()) === o && (n = Xo()) === o && (n = ri()),
                n !== o && (n = pe(n)),
                n
              );
            }
            function Qo() {
              var r, n, e, u;
              if (
                ((r = To),
                34 === t.charCodeAt(To)
                  ? ((n = L), To++)
                  : ((n = o), 0 === No && Do(gn)),
                n !== o)
              ) {
                if (
                  ((e = []),
                  (u = t.charAt(To)),
                  Vr.test(u) ? To++ : ((u = o), 0 === No && Do(wn)),
                  u !== o)
                )
                  for (; u !== o; )
                    e.push(u),
                      (u = t.charAt(To)),
                      Vr.test(u) ? To++ : ((u = o), 0 === No && Do(wn));
                else e = o;
                e !== o
                  ? (34 === t.charCodeAt(To)
                      ? ((u = L), To++)
                      : ((u = o), 0 === No && Do(gn)),
                    u !== o ? (r = he(e)) : ((To = r), (r = o)))
                  : ((To = r), (r = o));
              } else (To = r), (r = o);
              return r;
            }
            function Xo() {
              var r, n, e, u;
              if (
                ((r = To),
                39 === t.charCodeAt(To)
                  ? ((n = g), To++)
                  : ((n = o), 0 === No && Do(mn)),
                n !== o)
              ) {
                if (
                  ((e = []),
                  (u = t.charAt(To)),
                  Qr.test(u) ? To++ : ((u = o), 0 === No && Do(An)),
                  u !== o)
                )
                  for (; u !== o; )
                    e.push(u),
                      (u = t.charAt(To)),
                      Qr.test(u) ? To++ : ((u = o), 0 === No && Do(An));
                else e = o;
                e !== o
                  ? (39 === t.charCodeAt(To)
                      ? ((u = g), To++)
                      : ((u = o), 0 === No && Do(mn)),
                    u !== o ? (r = de(e)) : ((To = r), (r = o)))
                  : ((To = r), (r = o));
              } else (To = r), (r = o);
              return r;
            }
            function ri() {
              var r, n, e, u;
              if (
                ((r = To),
                96 === t.charCodeAt(To)
                  ? ((n = w), To++)
                  : ((n = o), 0 === No && Do(yn)),
                n !== o)
              ) {
                if (
                  ((e = []),
                  (u = t.charAt(To)),
                  Xr.test(u) ? To++ : ((u = o), 0 === No && Do(En)),
                  u !== o)
                )
                  for (; u !== o; )
                    e.push(u),
                      (u = t.charAt(To)),
                      Xr.test(u) ? To++ : ((u = o), 0 === No && Do(En));
                else e = o;
                e !== o
                  ? (96 === t.charCodeAt(To)
                      ? ((u = w), To++)
                      : ((u = o), 0 === No && Do(yn)),
                    u !== o ? (r = Ce(e)) : ((To = r), (r = o)))
                  : ((To = r), (r = o));
              } else (To = r), (r = o);
              return r;
            }
            function ni() {
              var r, n, e, u, i, a, s;
              return (
                (r = To),
                (n = (function () {
                  var r, n, e, u;
                  (r = To),
                    (n = t.substr(To, 5)),
                    n.toLowerCase() === y
                      ? (To += 5)
                      : ((n = o), 0 === No && Do(xn));
                  n !== o
                    ? ((e = To),
                      No++,
                      (u = Jo()),
                      No--,
                      u === o ? (e = void 0) : ((To = e), (e = o)),
                      e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                    : ((To = r), (r = o));
                  return r;
                })()),
                n !== o
                  ? (Mo(),
                    (e = ti()) !== o
                      ? (Mo(),
                        (u = To),
                        (i = Yo()) === o &&
                          (i = (function () {
                            var r, n, e, u;
                            (r = To),
                              (n = t.substr(To, 6)),
                              n.toLowerCase() === E
                                ? (To += 6)
                                : ((n = o), 0 === No && Do(Sn));
                            n !== o
                              ? ((e = To),
                                No++,
                                (u = Jo()),
                                No--,
                                u === o ? (e = void 0) : ((To = e), (e = o)),
                                e !== o ? (r = Ae()) : ((To = r), (r = o)))
                              : ((To = r), (r = o));
                            return r;
                          })()),
                        i !== o
                          ? ((a = Mo()),
                            (s = ti()) !== o
                              ? (u = i = [i, a, s])
                              : ((To = u), (u = o)))
                          : ((To = u), (u = o)),
                        u === o && (u = null),
                        (r = ge(e, u)))
                      : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function ti() {
              var n;
              return (
                (n = (function () {
                  var r, n, t;
                  if (((r = To), (n = []), (t = ei()) !== o))
                    for (; t !== o; ) n.push(t), (t = ei());
                  else n = o;
                  n !== o && (n = me(n));
                  return (r = n), r;
                })()),
                n !== o && (n = we(n)),
                n
              );
            }
            function ei() {
              var r;
              return (
                (r = t.charAt(To)),
                rn.test(r) ? To++ : ((r = o), 0 === No && Do(Rn)),
                r
              );
            }
            function ui() {
              var r, n, e, u, i, a, s;
              return (
                (r = (function () {
                  var r, n, e, u, i, a, s, f;
                  (r = To),
                    Mo(),
                    (n = (function () {
                      var r, n, e, u;
                      (r = To),
                        (n = t.substr(To, 6)),
                        n.toLowerCase() === x
                          ? (To += 6)
                          : ((n = o), 0 === No && Do(jn));
                      n !== o
                        ? ((e = To),
                          No++,
                          (u = Jo()),
                          No--,
                          u === o ? (e = void 0) : ((To = e), (e = o)),
                          e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                        : ((To = r), (r = o));
                      return r;
                    })()),
                    n !== o && oi() !== o
                      ? ((e = (function () {
                          var r, n, e, u;
                          (r = To),
                            (n = t.substr(To, 8)),
                            n.toLowerCase() === R
                              ? (To += 8)
                              : ((n = o), 0 === No && Do(Fn));
                          n !== o
                            ? ((e = To),
                              No++,
                              (u = Jo()),
                              No--,
                              u === o ? (e = void 0) : ((To = e), (e = o)),
                              e !== o ? (r = Oe()) : ((To = r), (r = o)))
                            : ((To = r), (r = o));
                          return r;
                        })()),
                        e === o && (e = null),
                        Mo(),
                        (u = (function () {
                          var r, n, e, u, i, a, s, f;
                          (r = To),
                            (n = (function () {
                              var r, n, e, u;
                              (r = To),
                                (n = t.substr(To, 3)),
                                n.toLowerCase() === S
                                  ? (To += 3)
                                  : ((n = o), 0 === No && Do(_n));
                              n !== o
                                ? ((e = To),
                                  No++,
                                  (u = Jo()),
                                  No--,
                                  u === o ? (e = void 0) : ((To = e), (e = o)),
                                  e !== o ? (r = Re()) : ((To = r), (r = o)))
                                : ((To = r), (r = o));
                              return r;
                            })()),
                            n === o &&
                              ((n = To),
                              (e = ii()) !== o
                                ? ((u = To),
                                  No++,
                                  (i = Jo()),
                                  No--,
                                  i === o ? (u = void 0) : ((To = u), (u = o)),
                                  u !== o
                                    ? (n = e = [e, u])
                                    : ((To = n), (n = o)))
                                : ((To = n), (n = o)),
                              n === o && (n = ii()));
                          if (n !== o) {
                            for (
                              e = [],
                                u = To,
                                i = Mo(),
                                (a = Yo()) !== o
                                  ? ((s = Mo()),
                                    (f = ai()) !== o
                                      ? (u = i = [i, a, s, f])
                                      : ((To = u), (u = o)))
                                  : ((To = u), (u = o));
                              u !== o;

                            )
                              e.push(u),
                                (u = To),
                                (i = Mo()),
                                (a = Yo()) !== o
                                  ? ((s = Mo()),
                                    (f = ai()) !== o
                                      ? (u = i = [i, a, s, f])
                                      : ((To = u), (u = o)))
                                  : ((To = u), (u = o));
                            r = Te();
                          } else (To = r), (r = o);
                          if (r === o)
                            if (((r = To), (n = ai()) !== o)) {
                              for (
                                e = [],
                                  u = To,
                                  i = Mo(),
                                  (a = Yo()) !== o
                                    ? ((s = Mo()),
                                      (f = ai()) !== o
                                        ? (u = i = [i, a, s, f])
                                        : ((To = u), (u = o)))
                                    : ((To = u), (u = o));
                                u !== o;

                              )
                                e.push(u),
                                  (u = To),
                                  (i = Mo()),
                                  (a = Yo()) !== o
                                    ? ((s = Mo()),
                                      (f = ai()) !== o
                                        ? (u = i = [i, a, s, f])
                                        : ((To = u), (u = o)))
                                    : ((To = u), (u = o));
                              r = xe(n, e);
                            } else (To = r), (r = o);
                          return r;
                        })()),
                        u !== o
                          ? (Mo(),
                            (i = hi()) === o && (i = null),
                            Mo(),
                            (a = mi()) === o && (a = null),
                            Mo(),
                            (s = zo()) === o && (s = null),
                            Mo(),
                            (f = ni()) === o && (f = null),
                            (r = Ee(e, u, i, a, s, f)))
                          : ((To = r), (r = o)))
                      : ((To = r), (r = o));
                  return r;
                })()),
                r === o &&
                  ((r = To),
                  (n = To),
                  40 === t.charCodeAt(To)
                    ? ((e = O), To++)
                    : ((e = o), 0 === No && Do(Nn)),
                  e !== o
                    ? ((u = Mo()),
                      (i = ui()) !== o
                        ? ((a = Mo()),
                          41 === t.charCodeAt(To)
                            ? ((s = T), To++)
                            : ((s = o), 0 === No && Do(In)),
                          s !== o
                            ? (n = e = [e, u, i, a, s])
                            : ((To = n), (n = o)))
                        : ((To = n), (n = o)))
                    : ((To = n), (n = o)),
                  n !== o && (n = ye(n)),
                  (r = n)),
                r
              );
            }
            function oi() {
              var r, n;
              if (((r = []), (n = ko()) === o && (n = Ho()), n !== o))
                for (; n !== o; ) r.push(n), (n = ko()) === o && (n = Ho());
              else r = o;
              return r;
            }
            function ii() {
              var r;
              return (
                42 === t.charCodeAt(To)
                  ? ((r = N), To++)
                  : ((r = o), 0 === No && Do(Dn)),
                r
              );
            }
            function ai() {
              var r, n, t, e, u, i, a;
              return (
                (r = To),
                (n = To),
                (t = si()) !== o
                  ? ((e = Mo()),
                    (u = li()) !== o
                      ? (n = t = [t, e, u])
                      : ((To = n), (n = o)))
                  : ((To = n), (n = o)),
                n === o && (n = null),
                (t = Mo()),
                (e = ii()) !== o ? (r = Se(n)) : ((To = r), (r = o)),
                r === o &&
                  ((r = To),
                  (n = To),
                  (t = si()) !== o
                    ? ((e = Mo()),
                      (u = li()) !== o
                        ? ((i = Mo()),
                          (a = si()) !== o
                            ? (n = t = [t, e, u, i, a])
                            : ((To = n), (n = o)))
                        : ((To = n), (n = o)))
                    : ((To = n), (n = o)),
                  n !== o
                    ? ((t = Mo()),
                      (e = vi()) === o && (e = null),
                      (r = Ne(n, e)))
                    : ((To = r), (r = o)),
                  r === o &&
                    ((r = To),
                    (n = si()) !== o
                      ? ((t = Mo()),
                        (e = vi()) === o && (e = null),
                        (r = Ie(n, e)))
                      : ((To = r), (r = o)))),
                r
              );
            }
            function si() {
              var r, n;
              return (
                (r = To),
                (n = fi()) !== o
                  ? (je(n) ? o : void 0) !== o
                    ? (r = Fe(n))
                    : ((To = r), (r = o))
                  : ((To = r), (r = o)),
                r === o && ((r = To), (n = Vo()) !== o && (n = _e(n)), (r = n)),
                r
              );
            }
            function fi() {
              var r, n, t, e;
              if (((r = To), (n = Jo()) !== o)) {
                for (t = [], e = ci(); e !== o; ) t.push(e), (e = ci());
                r = De(n, t);
              } else (To = r), (r = o);
              return r;
            }
            function ci() {
              var r;
              return (
                (r = t.charAt(To)),
                nn.test(r) ? To++ : ((r = o), 0 === No && Do(Pn)),
                r
              );
            }
            function li() {
              var r;
              return (
                46 === t.charCodeAt(To)
                  ? ((r = I), To++)
                  : ((r = o), 0 === No && Do(Un)),
                r
              );
            }
            function vi() {
              var r, n;
              return (
                (r = To),
                pi() !== o && oi() !== o
                  ? ((n = (function () {
                      var r, n;
                      (r = To),
                        (n = fi()),
                        n !== o
                          ? (Me(n) ? o : void 0) !== o
                            ? (r = ke(n))
                            : ((To = r), (r = o))
                          : ((To = r), (r = o));
                      r === o &&
                        ((r = To), (n = Vo()) !== o && (n = He(n)), (r = n));
                      return r;
                    })()),
                    n !== o ? (r = Pe(n)) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r === o &&
                  ((r = To),
                  pi() === o && null,
                  Mo(),
                  (n = si()) !== o ? (r = Ue(n)) : ((To = r), (r = o))),
                r
              );
            }
            function pi() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 2)).toLowerCase() === j
                  ? (To += 2)
                  : ((n = o), 0 === No && Do(Mn)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function hi() {
              var r, n, e;
              return (
                (r = To),
                (n = (function () {
                  var r, n, e, u;
                  (r = To),
                    (n = t.substr(To, 4)),
                    n.toLowerCase() === F
                      ? (To += 4)
                      : ((n = o), 0 === No && Do(kn));
                  n !== o
                    ? ((e = To),
                      No++,
                      (u = Jo()),
                      No--,
                      u === o ? (e = void 0) : ((To = e), (e = o)),
                      e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                    : ((To = r), (r = o));
                  return r;
                })()),
                n !== o
                  ? (Mo(), (e = di()) !== o ? (r = $e(e)) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function di() {
              var r, n, t, e;
              if (((r = To), (n = Ci()) !== o)) {
                for (t = [], e = Li(); e !== o; ) t.push(e), (e = Li());
                r = Be(n, t);
              } else (To = r), (r = o);
              return r;
            }
            function Ci() {
              var r, n, t;
              return (
                (r = To),
                (n = bi()) !== o
                  ? (Mo(), (t = vi()) === o && (t = null), (r = Ke(n, t)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function bi() {
              var r, n, t, e, u, i, a;
              return (
                (r = To),
                (n = si()) !== o
                  ? ((t = To),
                    (e = Mo()),
                    (u = li()) !== o
                      ? ((i = Mo()),
                        (a = si()) !== o
                          ? (t = e = [e, u, i, a])
                          : ((To = t), (t = o)))
                      : ((To = t), (t = o)),
                    t === o && (t = null),
                    (r = ze(n, t)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Li() {
              var r, n, e;
              return (
                (r = To),
                Mo(),
                (n = Yo()) !== o
                  ? (Mo(), (e = Ci()) !== o ? (r = Je(e)) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r === o &&
                  ((r = To),
                  Mo(),
                  (n = (function () {
                    var r, n, e, u;
                    (r = To),
                      (n = (function () {
                        var r, n, e;
                        (r = To),
                          (n = (function () {
                            var r, n, e, u;
                            (r = To),
                              (n = t.substr(To, 4)),
                              n.toLowerCase() === _
                                ? (To += 4)
                                : ((n = o), 0 === No && Do(Hn));
                            n !== o
                              ? ((e = To),
                                No++,
                                (u = Jo()),
                                No--,
                                u === o ? (e = void 0) : ((To = e), (e = o)),
                                e !== o
                                  ? (r = n = [n, e])
                                  : ((To = r), (r = o)))
                              : ((To = r), (r = o));
                            return r;
                          })()),
                          n !== o
                            ? ((e = Mo()),
                              gi() === o && null,
                              Mo(),
                              wi() !== o ? (r = qe()) : ((To = r), (r = o)))
                            : ((To = r), (r = o));
                        r === o &&
                          ((r = To),
                          (n = (function () {
                            var r, n, e, u;
                            (r = To),
                              (n = t.substr(To, 5)),
                              n.toLowerCase() === U
                                ? (To += 5)
                                : ((n = o), 0 === No && Do(Kn));
                            n !== o
                              ? ((e = To),
                                No++,
                                (u = Jo()),
                                No--,
                                u === o ? (e = void 0) : ((To = e), (e = o)),
                                e !== o
                                  ? (r = n = [n, e])
                                  : ((To = r), (r = o)))
                              : ((To = r), (r = o));
                            return r;
                          })()),
                          n !== o
                            ? ((e = Mo()),
                              gi() === o && null,
                              Mo(),
                              wi() !== o ? (r = Ge()) : ((To = r), (r = o)))
                            : ((To = r), (r = o)),
                          r === o &&
                            ((r = To),
                            (n = To),
                            (e = (function () {
                              var r, n, e, u;
                              (r = To),
                                (n = t.substr(To, 5)),
                                n.toLowerCase() === M
                                  ? (To += 5)
                                  : ((n = o), 0 === No && Do(zn));
                              n !== o
                                ? ((e = To),
                                  No++,
                                  (u = Jo()),
                                  No--,
                                  u === o ? (e = void 0) : ((To = e), (e = o)),
                                  e !== o
                                    ? (r = n = [n, e])
                                    : ((To = r), (r = o)))
                                : ((To = r), (r = o));
                              return r;
                            })()),
                            e !== o ? (n = e = [e, Mo()]) : ((To = n), (n = o)),
                            n === o && (n = null),
                            (e = wi()) !== o
                              ? (r = We())
                              : ((To = r), (r = o))));
                        return r;
                      })()),
                      n !== o
                        ? (Mo(),
                          (e = Ci()) !== o
                            ? (Mo(),
                              (u = (function () {
                                var r, n, e;
                                (r = To),
                                  (n = (function () {
                                    var r, n, e, u;
                                    (r = To),
                                      (n = t.substr(To, 2)),
                                      n.toLowerCase() === k
                                        ? (To += 2)
                                        : ((n = o), 0 === No && Do(Jn));
                                    n !== o
                                      ? ((e = To),
                                        No++,
                                        (u = Jo()),
                                        No--,
                                        u === o
                                          ? (e = void 0)
                                          : ((To = e), (e = o)),
                                        e !== o
                                          ? (r = n = [n, e])
                                          : ((To = r), (r = o)))
                                      : ((To = r), (r = o));
                                    return r;
                                  })()),
                                  n !== o
                                    ? (Mo(),
                                      (e = Ai()) !== o
                                        ? (r = Ve(e))
                                        : ((To = r), (r = o)))
                                    : ((To = r), (r = o));
                                return r;
                              })()),
                              u === o && (u = null),
                              (r = Ze(n, e, u)))
                            : ((To = r), (r = o)))
                        : ((To = r), (r = o));
                    return r;
                  })()),
                  n !== o ? (r = Ye(n)) : ((To = r), (r = o))),
                r
              );
            }
            function gi() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 5)).toLowerCase() === D
                  ? (To += 5)
                  : ((n = o), 0 === No && Do($n)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function wi() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 4)).toLowerCase() === P
                  ? (To += 4)
                  : ((n = o), 0 === No && Do(Bn)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function mi() {
              var r, n, e;
              return (
                (r = To),
                (n = (function () {
                  var r, n, e, u;
                  (r = To),
                    (n = t.substr(To, 5)),
                    n.toLowerCase() === H
                      ? (To += 5)
                      : ((n = o), 0 === No && Do(Yn));
                  n !== o
                    ? ((e = To),
                      No++,
                      (u = Jo()),
                      No--,
                      u === o ? (e = void 0) : ((To = e), (e = o)),
                      e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                    : ((To = r), (r = o));
                  return r;
                })()),
                n !== o
                  ? (Mo(), (e = Ai()) !== o ? (r = Qe(e)) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Ai() {
              var r, n, t, e, u, i, a, s;
              if (((r = To), (n = yi()) !== o)) {
                for (
                  t = [],
                    e = To,
                    u = Mo(),
                    (i = Ti()) === o && (i = Ei()) === o && (i = Yo()),
                    i !== o
                      ? ((a = Mo()),
                        (s = yi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((To = e), (e = o)))
                      : ((To = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = To),
                    (u = Mo()),
                    (i = Ti()) === o && (i = Ei()) === o && (i = Yo()),
                    i !== o
                      ? ((a = Mo()),
                        (s = yi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((To = e), (e = o)))
                      : ((To = e), (e = o));
                r = Xe(n, t);
              } else (To = r), (r = o);
              return r;
            }
            function yi() {
              var r, n, t, e, u, i, a, s;
              if (((r = To), (n = Oi()) !== o)) {
                for (
                  t = [],
                    e = To,
                    (u = oi()) !== o && (i = Ei()) !== o
                      ? ((a = Mo()),
                        (s = Oi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((To = e), (e = o)))
                      : ((To = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = To),
                    (u = oi()) !== o && (i = Ei()) !== o
                      ? ((a = Mo()),
                        (s = Oi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((To = e), (e = o)))
                      : ((To = e), (e = o));
                r = ru(n, t);
              } else (To = r), (r = o);
              return r;
            }
            function Ei() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 2)).toLowerCase() === $
                  ? (To += 2)
                  : ((n = o), 0 === No && Do(Zn)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = nu()) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Oi() {
              var r, n, t, e, u, i, a, s;
              if (((r = To), (n = xi()) !== o)) {
                for (
                  t = [],
                    e = To,
                    (u = oi()) !== o && (i = Ti()) !== o
                      ? ((a = Mo()),
                        (s = xi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((To = e), (e = o)))
                      : ((To = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = To),
                    (u = oi()) !== o && (i = Ti()) !== o
                      ? ((a = Mo()),
                        (s = xi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((To = e), (e = o)))
                      : ((To = e), (e = o));
                r = tu(n, t);
              } else (To = r), (r = o);
              return r;
            }
            function Ti() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 3)).toLowerCase() === B
                  ? (To += 3)
                  : ((n = o), 0 === No && Do(qn)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = eu()) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function xi() {
              var r, n, e;
              return (
                (r = To),
                (n = Ri()) !== o
                  ? (Mo(),
                    (e = (function () {
                      var r;
                      (r = (function () {
                        var r, n, t, e, u, i, a, s;
                        (r = To),
                          (n = []),
                          (t = To),
                          (e = Mo()),
                          (u = Ii()) !== o
                            ? ((i = Mo()),
                              (a = ji()),
                              (s = (s = pu(a)) ? o : void 0) !== o
                                ? (t = e = [e, u, i, a, s])
                                : ((To = t), (t = o)))
                            : ((To = t), (t = o));
                        if (t !== o)
                          for (; t !== o; )
                            n.push(t),
                              (t = To),
                              (e = Mo()),
                              (u = Ii()) !== o
                                ? ((i = Mo()),
                                  (a = ji()),
                                  (s = (s = pu(a)) ? o : void 0) !== o
                                    ? (t = e = [e, u, i, a, s])
                                    : ((To = t), (t = o)))
                                : ((To = t), (t = o));
                        else n = o;
                        n !== o && (n = hu(n));
                        return (r = n), r;
                      })()),
                        r === o &&
                          (r = (function () {
                            var r, n, e;
                            (r = To),
                              (n = (function () {
                                var r, n, e, u, i;
                                (r = To),
                                  (n = To),
                                  (e = (function () {
                                    var r, n, e, u;
                                    (r = To),
                                      (n = t.substr(To, 3)),
                                      n.toLowerCase() === Y
                                        ? (To += 3)
                                        : ((n = o), 0 === No && Do(Qn));
                                    n !== o
                                      ? ((e = To),
                                        No++,
                                        (u = Jo()),
                                        No--,
                                        u === o
                                          ? (e = void 0)
                                          : ((To = e), (e = o)),
                                        e !== o
                                          ? (r = lu())
                                          : ((To = r), (r = o)))
                                      : ((To = r), (r = o));
                                    return r;
                                  })()),
                                  e !== o
                                    ? ((u = Mo()),
                                      (i = Ni()) !== o
                                        ? (n = e = [e, u, i])
                                        : ((To = n), (n = o)))
                                    : ((To = n), (n = o));
                                n !== o && (n = cu(n));
                                (r = n), r === o && (r = Ni());
                                return r;
                              })()),
                              n !== o
                                ? (Mo(),
                                  (e = (function () {
                                    var r;
                                    (r = ti()),
                                      r === o &&
                                        ((r = (function () {
                                          var r, n;
                                          (r = To),
                                            (n = (function () {
                                              var r, n, e, u;
                                              (r = To),
                                                (n = t.substr(To, 4)),
                                                n.toLowerCase() === K
                                                  ? (To += 4)
                                                  : ((n = o),
                                                    0 === No && Do(Gn));
                                              n !== o
                                                ? ((e = To),
                                                  No++,
                                                  (u = Jo()),
                                                  No--,
                                                  u === o
                                                    ? (e = void 0)
                                                    : ((To = e), (e = o)),
                                                  e !== o
                                                    ? (r = n = [n, e])
                                                    : ((To = r), (r = o)))
                                                : ((To = r), (r = o));
                                              return r;
                                            })()),
                                            n !== o && (n = au());
                                          (r = n),
                                            r === o &&
                                              ((r = To),
                                              (n = (function () {
                                                var r, n, e, u;
                                                (r = To),
                                                  (n = t.substr(To, 5)),
                                                  n.toLowerCase() === z
                                                    ? (To += 5)
                                                    : ((n = o),
                                                      0 === No && Do(Wn));
                                                n !== o
                                                  ? ((e = To),
                                                    No++,
                                                    (u = Jo()),
                                                    No--,
                                                    u === o
                                                      ? (e = void 0)
                                                      : ((To = e), (e = o)),
                                                    e !== o
                                                      ? (r = n = [n, e])
                                                      : ((To = r), (r = o)))
                                                  : ((To = r), (r = o));
                                                return r;
                                              })()),
                                              n !== o && (n = su()),
                                              (r = n));
                                          return r;
                                        })()),
                                        r === o && (r = Si()));
                                    return r;
                                  })()),
                                  e !== o
                                    ? (r = iu(n, e))
                                    : ((To = r), (r = o)))
                                : ((To = r), (r = o));
                            return r;
                          })());
                      return r;
                    })()),
                    e === o && (e = null),
                    (r = uu(n, e)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Ri() {
              var n;
              return (n = bi()) !== o && (n = ou(n)), n;
            }
            function Si() {
              var n;
              return (
                (n = (function () {
                  var r, n, e, u;
                  (r = To),
                    (n = t.substr(To, 4)),
                    n.toLowerCase() === J
                      ? (To += 4)
                      : ((n = o), 0 === No && Do(Vn));
                  n !== o
                    ? ((e = To),
                      No++,
                      (u = Jo()),
                      No--,
                      u === o ? (e = void 0) : ((To = e), (e = o)),
                      e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                    : ((To = r), (r = o));
                  return r;
                })()),
                n !== o && (n = fu()),
                n
              );
            }
            function Ni() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 4)).toLowerCase() === Z
                  ? (To += 4)
                  : ((n = o), 0 === No && Do(Xn)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = vu()) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Ii() {
              var r;
              return (
                t.substr(To, 2) === q
                  ? ((r = q), (To += 2))
                  : ((r = o), 0 === No && Do(rt)),
                r === o &&
                  (62 === t.charCodeAt(To)
                    ? ((r = G), To++)
                    : ((r = o), 0 === No && Do(nt)),
                  r === o &&
                    (t.substr(To, 2) === W
                      ? ((r = W), (To += 2))
                      : ((r = o), 0 === No && Do(tt)),
                    r === o &&
                      (t.substr(To, 2) === V
                        ? ((r = V), (To += 2))
                        : ((r = o), 0 === No && Do(et)),
                      r === o &&
                        (60 === t.charCodeAt(To)
                          ? ((r = Q), To++)
                          : ((r = o), 0 === No && Do(ut)),
                        r === o &&
                          (t.substr(To, 2) === X
                            ? ((r = X), (To += 2))
                            : ((r = o), 0 === No && Do(ot)),
                          r === o &&
                            (61 === t.charCodeAt(To)
                              ? ((r = rr), To++)
                              : ((r = o), 0 === No && Do(it)),
                            r === o &&
                              (t.substr(To, 2) === nr
                                ? ((r = nr), (To += 2))
                                : ((r = o), 0 === No && Do(at))))))))),
                r
              );
            }
            function ji() {
              var n, t, e, u;
              return (
                (n = Fi()),
                (t = To),
                (e = Mo()),
                (u = li()) !== o
                  ? (t = e = [e, u, Mo(), Fi()])
                  : ((To = t), (t = o)),
                t === o && (t = null),
                du(n, t)
              );
            }
            function Fi() {
              var n, e, u;
              for (
                n = t.charAt(To),
                  tn.test(n) ? To++ : ((n = o), 0 === No && Do(st)),
                  n === o && (n = null),
                  e = [],
                  u = ci();
                u !== o;

              )
                e.push(u), (u = ci());
              return (
                (u = t.charAt(To)),
                en.test(u) ? To++ : ((u = o), 0 === No && Do(ft)),
                u === o && (u = null),
                Cu(n, e, u)
              );
            }
            function _i() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 4)).toLowerCase() === er
                  ? (To += 4)
                  : ((n = o), 0 === No && Do(lt)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Di() {
              var r, n;
              return (
                (r = To),
                (n = (function () {
                  var r, n, e, u;
                  (r = To),
                    (n = t.substr(To, 6)),
                    n.toLowerCase() === ur
                      ? (To += 6)
                      : ((n = o), 0 === No && Do(vt));
                  n !== o
                    ? ((e = To),
                      No++,
                      (u = Jo()),
                      No--,
                      u === o ? (e = void 0) : ((To = e), (e = o)),
                      e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                    : ((To = r), (r = o));
                  return r;
                })()),
                n !== o && (n = gu()),
                (r = n) === o &&
                  ((r = To),
                  (n = (function () {
                    var r, n, e, u;
                    (r = To),
                      (n = t.substr(To, 7)),
                      n.toLowerCase() === or
                        ? (To += 7)
                        : ((n = o), 0 === No && Do(pt));
                    n !== o
                      ? ((e = To),
                        No++,
                        (u = Jo()),
                        No--,
                        u === o ? (e = void 0) : ((To = e), (e = o)),
                        e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                      : ((To = r), (r = o));
                    return r;
                  })()),
                  n !== o && (n = wu()),
                  (r = n)),
                r
              );
            }
            function Pi() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 6)).toLowerCase() === ir
                  ? (To += 6)
                  : ((n = o), 0 === No && Do(ht)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Ui() {
              var r, n;
              return (
                (r = To),
                Mi() !== o
                  ? (Mo(),
                    (n = (function () {
                      var r, n, t, e, u, i, a, s;
                      if (((r = To), (n = yi()), n !== o)) {
                        for (
                          t = [],
                            e = To,
                            u = Mo(),
                            (i = Yo()) !== o
                              ? ((a = Mo()),
                                (s = yi()) !== o
                                  ? (e = u = [u, i, a, s])
                                  : ((To = e), (e = o)))
                              : ((To = e), (e = o));
                          e !== o;

                        )
                          t.push(e),
                            (e = To),
                            (u = Mo()),
                            (i = Yo()) !== o
                              ? ((a = Mo()),
                                (s = yi()) !== o
                                  ? (e = u = [u, i, a, s])
                                  : ((To = e), (e = o)))
                              : ((To = e), (e = o));
                        r = Eu(n, t);
                      } else (To = r), (r = o);
                      return r;
                    })()),
                    n !== o
                      ? (Mo(), ki() !== o ? (r = yu(n)) : ((To = r), (r = o)))
                      : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Mi() {
              var r;
              return (
                40 === t.charCodeAt(To)
                  ? ((r = O), To++)
                  : ((r = o), 0 === No && Do(Nn)),
                r
              );
            }
            function ki() {
              var r;
              return (
                41 === t.charCodeAt(To)
                  ? ((r = T), To++)
                  : ((r = o), 0 === No && Do(In)),
                r
              );
            }
            function Hi() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 3)).toLowerCase() === ar
                  ? (To += 3)
                  : ((n = o), 0 === No && Do(dt)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = Tu()) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function $i() {
              var r, n, t, e, u, i, a, s;
              if (((r = To), (n = Bi()) !== o)) {
                for (
                  t = [],
                    e = To,
                    u = Mo(),
                    (i = Yo()) !== o
                      ? ((a = Mo()),
                        (s = Bi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((To = e), (e = o)))
                      : ((To = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = To),
                    (u = Mo()),
                    (i = Yo()) !== o
                      ? ((a = Mo()),
                        (s = Bi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((To = e), (e = o)))
                      : ((To = e), (e = o));
                r = xu(n, t);
              } else (To = r), (r = o);
              return r;
            }
            function Bi() {
              var r, n, e, u, i, a, s, f;
              return (
                (r = To),
                (n = To),
                (e = si()) !== o
                  ? ((u = Mo()),
                    (i = li()) !== o
                      ? (n = e = [e, u, i])
                      : ((To = n), (n = o)))
                  : ((To = n), (n = o)),
                n === o && (n = null),
                (e = Mo()),
                (u = zi()) !== o
                  ? ((i = Mo()),
                    61 === t.charCodeAt(To)
                      ? ((a = rr), To++)
                      : ((a = o), 0 === No && Do(it)),
                    a !== o
                      ? (Mo(),
                        (s = Ri()) !== o
                          ? (r = Ru(n, u, s))
                          : ((To = r), (r = o)))
                      : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r === o &&
                  ((r = To),
                  (n = To),
                  (e = si()) !== o
                    ? ((u = Mo()),
                      (i = li()) !== o
                        ? (n = e = [e, u, i])
                        : ((To = n), (n = o)))
                    : ((To = n), (n = o)),
                  n === o && (n = null),
                  (e = Mo()),
                  (u = zi()) !== o
                    ? ((i = Mo()),
                      61 === t.charCodeAt(To)
                        ? ((a = rr), To++)
                        : ((a = o), 0 === No && Do(it)),
                      a !== o
                        ? (Mo(),
                          (s = Pi()) !== o
                            ? (Mo(),
                              Mi() !== o
                                ? (Mo(),
                                  (f = Ki()) !== o
                                    ? (Mo(),
                                      ki() !== o
                                        ? (r = Su(n, u, f))
                                        : ((To = r), (r = o)))
                                    : ((To = r), (r = o)))
                                : ((To = r), (r = o)))
                            : ((To = r), (r = o)))
                        : ((To = r), (r = o)))
                    : ((To = r), (r = o))),
                r
              );
            }
            function Ki() {
              var r, n, t;
              return (
                (r = To),
                (n = si()) !== o
                  ? (Mo(),
                    li() !== o
                      ? (Mo(),
                        (t = qo()) !== o ? (r = Nu(n, t)) : ((To = r), (r = o)))
                      : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r === o && ((r = To), (n = qo()) !== o && (n = Iu(n)), (r = n)),
                r
              );
            }
            function zi() {
              var r, n;
              return (
                (r = To),
                (n = Go()) !== o && (n = ju(n)),
                (r = n) === o && (r = Vo()),
                r
              );
            }
            function Ji() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 4)).toLowerCase() === fr
                  ? (To += 4)
                  : ((n = o), 0 === No && Do(bt)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = Du()) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Yi() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 5)).toLowerCase() === cr
                  ? (To += 5)
                  : ((n = o), 0 === No && Do(Lt)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = Pu()) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Zi() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 6)).toLowerCase() === lr
                  ? (To += 6)
                  : ((n = o), 0 === No && Do(gt)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function qi() {
              var r, n, e, u, i;
              return (
                (r = To),
                (n = Gi()) === o && (n = null),
                Mo(),
                (e = (function () {
                  var r, n, e;
                  (r = To),
                    (n = t.substr(To, 9)),
                    n.toLowerCase() === Cr
                      ? (To += 9)
                      : ((n = o), 0 === No && Do(Et));
                  n !== o
                    ? (Mo(),
                      (e = t.substr(To, 3)).toLowerCase() === ar
                        ? (To += 3)
                        : ((e = o), 0 === No && Do(dt)),
                      e !== o ? (r = Ju()) : ((To = r), (r = o)))
                    : ((To = r), (r = o));
                  return r;
                })()),
                e === o &&
                  ((e = t.substr(To, 7)).toLowerCase() === pr
                    ? (To += 7)
                    : ((e = o), 0 === No && Do(mt)),
                  e === o &&
                    ((e = t.substr(To, 7)).toLowerCase() === hr
                      ? (To += 7)
                      : ((e = o), 0 === No && Do(At)))),
                e !== o
                  ? (Mo(),
                    (u = (function () {
                      var r;
                      61 === t.charCodeAt(To)
                        ? ((r = rr), To++)
                        : ((r = o), 0 === No && Do(it));
                      return r;
                    })()),
                    u === o && (u = null),
                    Mo(),
                    (i = (function () {
                      var r;
                      (r = (function () {
                        var r, n;
                        (r = To), (n = fi()), n !== o && (n = Zu(n));
                        return (r = n), r;
                      })()),
                        r === o &&
                          (r = (function () {
                            var r;
                            (r = Qo()),
                              r === o && (r = Xo()) === o && (r = ri());
                            return r;
                          })());
                      return r;
                    })()),
                    i !== o ? (r = zu(n, e, u, i)) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Gi() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 7)).toLowerCase() === dr
                  ? (To += 7)
                  : ((n = o), 0 === No && Do(yt)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Wi() {
              var r, n, e, u;
              return (
                (r = To),
                (n = zi()) !== o
                  ? (Mo(),
                    (e = (function () {
                      var r, n;
                      (r = (function () {
                        var r;
                        (r = t.substr(To, 6)),
                          r.toLowerCase() === Or
                            ? (To += 6)
                            : ((r = o), 0 === No && Do(_t));
                        r === o &&
                          ((r = t.substr(To, 6)).toLowerCase() === Tr
                            ? (To += 6)
                            : ((r = o), 0 === No && Do(Dt)),
                          r === o &&
                            ((r = t.substr(To, 7)).toLowerCase() === xr
                              ? (To += 7)
                              : ((r = o), 0 === No && Do(Pt)),
                            r === o &&
                              ((r = t.substr(To, 9)).toLowerCase() === Rr
                                ? (To += 9)
                                : ((r = o), 0 === No && Do(Ut)),
                              r === o &&
                                ((r = t.substr(To, 4)).toLowerCase() === J
                                  ? (To += 4)
                                  : ((r = o), 0 === No && Do(Mt)),
                                r === o &&
                                  ((r = t.substr(To, 6)).toLowerCase() === Sr
                                    ? (To += 6)
                                    : ((r = o), 0 === No && Do(kt)),
                                  r === o &&
                                    ((r = t.substr(To, 6)).toLowerCase() === Nr
                                      ? (To += 6)
                                      : ((r = o), 0 === No && Do(Ht))))))));
                        return r;
                      })()),
                        r === o &&
                          ((r = To),
                          (n = t.substr(To, 6)).toLowerCase() === br
                            ? (To += 6)
                            : ((n = o), 0 === No && Do(Ot)),
                          n !== o && (n = qu(n)),
                          (r = n) === o &&
                            ((r = To),
                            (n = t.substr(To, 5)).toLowerCase() === Lr
                              ? (To += 5)
                              : ((n = o), 0 === No && Do(Tt)),
                            n !== o && (n = Gu(n)),
                            (r = n) === o &&
                              ((r = To),
                              (n = t.substr(To, 4)).toLowerCase() === gr
                                ? (To += 4)
                                : ((n = o), 0 === No && Do(xt)),
                              n !== o && (n = Wu(n)),
                              (r = n) === o &&
                                ((r = (function () {
                                  var r, n;
                                  (r = To),
                                    (n = t.substr(To, 4)),
                                    n.toLowerCase() === Ir
                                      ? (To += 4)
                                      : ((n = o), 0 === No && Do($t));
                                  n !== o && (n = uo());
                                  return (r = n), r;
                                })()),
                                r === o &&
                                  ((r = To),
                                  (n = t.substr(To, 4)).toLowerCase() === wr
                                    ? (To += 4)
                                    : ((n = o), 0 === No && Do(Rt)),
                                  n !== o && (n = Vu(n)),
                                  (r = n) === o &&
                                    ((r = To),
                                    (n = t.substr(To, 11)).toLowerCase() === mr
                                      ? (To += 11)
                                      : ((n = o), 0 === No && Do(St)),
                                    n !== o && (n = Qu(n)),
                                    (r = n) === o &&
                                      ((r = To),
                                      (n = t.substr(To, 10)).toLowerCase() ===
                                      Ar
                                        ? (To += 10)
                                        : ((n = o), 0 === No && Do(Nt)),
                                      n !== o && (n = Xu(n)),
                                      (r = n) === o &&
                                        ((r = To),
                                        (n = t.substr(To, 8)).toLowerCase() ===
                                        yr
                                          ? (To += 8)
                                          : ((n = o), 0 === No && Do(It)),
                                        n !== o && (n = ro(n)),
                                        (r = n) === o &&
                                          ((r = To),
                                          (n = t.substr(
                                            To,
                                            3
                                          )).toLowerCase() === Er
                                            ? (To += 3)
                                            : ((n = o), 0 === No && Do(jt)),
                                          n !== o && (n = no(n)),
                                          (r = n) === o &&
                                            ((r = To),
                                            (n = t.substr(
                                              To,
                                              3
                                            )).toLowerCase() === ar
                                              ? (To += 3)
                                              : ((n = o), 0 === No && Do(Ft)),
                                            n !== o && (n = to(n)),
                                            (r = n)))))))))));
                      return r;
                    })()),
                    e === o && (e = null),
                    Mo(),
                    (u = (function () {
                      var r, n, t, e, u, i;
                      if (((r = To), (n = Vi()), n !== o)) {
                        for (
                          Mo(),
                            t = [],
                            e = To,
                            u = Mo(),
                            (i = Vi()) !== o
                              ? (e = u = [u, i])
                              : ((To = e), (e = o));
                          e !== o;

                        )
                          t.push(e),
                            (e = To),
                            (u = Mo()),
                            (i = Vi()) !== o
                              ? (e = u = [u, i])
                              : ((To = e), (e = o));
                        r = eo(n, t);
                      } else (To = r), (r = o);
                      return r;
                    })()),
                    u === o && (u = null),
                    (r = Yu(n, e, u)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function Vi() {
              var r, n, e;
              return (
                (r = To),
                (n = (function () {
                  var r, n;
                  (r = To),
                    (n = (function () {
                      var r, n, e, u;
                      (r = To),
                        (n = t.substr(To, 8)),
                        n.toLowerCase() === Ur
                          ? (To += 8)
                          : ((n = o), 0 === No && Do(Zt));
                      n !== o
                        ? ((e = To),
                          No++,
                          (u = Jo()),
                          No--,
                          u === o ? (e = void 0) : ((To = e), (e = o)),
                          e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                        : ((To = r), (r = o));
                      return r;
                    })()),
                    n !== o && (n = co());
                  return (r = n), r;
                })()),
                n === o && (n = Si()),
                n !== o && (n = oo(n)),
                (r = n) === o &&
                  ((r = To),
                  (n = (function () {
                    var r, n, t;
                    (r = To),
                      (n = Gi()),
                      n !== o
                        ? (Mo(),
                          (t = yi()) !== o ? (r = lo(t)) : ((To = r), (r = o)))
                        : ((To = r), (r = o));
                    return r;
                  })()),
                  n !== o && (n = io(n)),
                  (r = n) === o &&
                    ((r = To),
                    (n = t.substr(To, 14)).toLowerCase() === jr
                      ? (To += 14)
                      : ((n = o), 0 === No && Do(Bt)),
                    n === o &&
                      ((n = t.substr(To, 13)).toLowerCase() === Fr
                        ? (To += 13)
                        : ((n = o), 0 === No && Do(Kt))),
                    n !== o && (n = ao(n)),
                    (r = n) === o &&
                      ((r = To),
                      (n = t.substr(To, 6)).toLowerCase() === _r
                        ? (To += 6)
                        : ((n = o), 0 === No && Do(zt)),
                      n !== o
                        ? (Mo(),
                          (e = t.substr(To, 3)).toLowerCase() === Dr
                            ? (To += 3)
                            : ((e = o), 0 === No && Do(Jt)),
                          e === o && (e = null),
                          (r = so(e)))
                        : ((To = r), (r = o)),
                      r === o &&
                        ((r = To),
                        (n = t.substr(To, 7)).toLowerCase() === Pr
                          ? (To += 7)
                          : ((n = o), 0 === No && Do(Yt)),
                        n === o && (n = null),
                        Mo(),
                        (e = t.substr(To, 3)).toLowerCase() === Dr
                          ? (To += 3)
                          : ((e = o), 0 === No && Do(Jt)),
                        e !== o ? (r = fo(n)) : ((To = r), (r = o)))))),
                r
              );
            }
            function Qi() {
              var r;
              return (
                (r = (function () {
                  var r, n, e, u;
                  (r = To),
                    (n = (function () {
                      var r, n, e, u;
                      (r = To),
                        (n = t.substr(To, 3)).toLowerCase() === kr
                          ? (To += 3)
                          : ((n = o), 0 === No && Do(Gt));
                      n !== o
                        ? ((e = To),
                          No++,
                          (u = Jo()),
                          No--,
                          u === o ? (e = void 0) : ((To = e), (e = o)),
                          e !== o ? (r = Co()) : ((To = r), (r = o)))
                        : ((To = r), (r = o));
                      return r;
                    })()),
                    n !== o
                      ? (Mo(),
                        (e = Xi()) === o && (e = null),
                        Mo(),
                        (u = Wi()) !== o ? (r = ho(e, u)) : ((To = r), (r = o)))
                      : ((To = r), (r = o));
                  return r;
                })()) === o &&
                  (r = (function () {
                    var r, n, t;
                    (r = To),
                      Ji() !== o
                        ? (Mo(),
                          (n = Xi()) === o && (n = null),
                          Mo(),
                          (t = Ki()) !== o
                            ? (r = Lo(n, t))
                            : ((To = r), (r = o)))
                        : ((To = r), (r = o));
                    return r;
                  })()) === o &&
                  (r = (function () {
                    var r, n, e, u;
                    (r = To),
                      (n = (function () {
                        var r, n, e, u;
                        (r = To),
                          (n = t.substr(To, 6)).toLowerCase() === $r
                            ? (To += 6)
                            : ((n = o), 0 === No && Do(Vt));
                        n !== o
                          ? ((e = To),
                            No++,
                            (u = Jo()),
                            No--,
                            u === o ? (e = void 0) : ((To = e), (e = o)),
                            e !== o ? (r = wo()) : ((To = r), (r = o)))
                          : ((To = r), (r = o));
                        return r;
                      })()),
                      n !== o
                        ? (Mo(),
                          (e = Xi()) === o && (e = null),
                          Mo(),
                          (u = Wi()) !== o
                            ? (Mo(), ra() === o && null, (r = go(e, u)))
                            : ((To = r), (r = o)))
                        : ((To = r), (r = o));
                    return r;
                  })()) === o &&
                  (r = (function () {
                    var r, n, e, u, i;
                    (r = To),
                      (n = t.substr(To, 6)).toLowerCase() === Br
                        ? (To += 6)
                        : ((n = o), 0 === No && Do(Qt));
                    n !== o
                      ? (Mo(),
                        (e = Xi()) === o && (e = null),
                        Mo(),
                        (u = Ki()) !== o
                          ? (Mo(),
                            (i = Wi()) !== o
                              ? (Mo(), ra() === o && null, (r = mo(e, u, i)))
                              : ((To = r), (r = o)))
                          : ((To = r), (r = o)))
                      : ((To = r), (r = o));
                    return r;
                  })()),
                r
              );
            }
            function Xi() {
              var r, n, e, u;
              return (
                (r = To),
                (n = t.substr(To, 6)).toLowerCase() === Hr
                  ? (To += 6)
                  : ((n = o), 0 === No && Do(Wt)),
                n !== o
                  ? ((e = To),
                    No++,
                    (u = Jo()),
                    No--,
                    u === o ? (e = void 0) : ((To = e), (e = o)),
                    e !== o ? (r = bo()) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function ra() {
              var r, n, e;
              return (
                (r = To),
                (n = t.substr(To, 5)).toLowerCase() === Kr
                  ? (To += 5)
                  : ((n = o), 0 === No && Do(Xt)),
                n === o &&
                  ((n = t.substr(To, 5)).toLowerCase() === zr
                    ? (To += 5)
                    : ((n = o), 0 === No && Do(re))),
                n !== o
                  ? (Mo(),
                    (e = Ki()) !== o ? (r = Ao(n, e)) : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            function na() {
              var r, n, e, u;
              return (
                (r = To),
                (n = bi()) !== o
                  ? (Mo(),
                    (e = (function () {
                      var r, n, e, u;
                      (r = To),
                        (n = t.substr(To, 2)),
                        n.toLowerCase() === Yr
                          ? (To += 2)
                          : ((n = o), 0 === No && Do(te));
                      n !== o
                        ? ((e = To),
                          No++,
                          (u = Jo()),
                          No--,
                          u === o ? (e = void 0) : ((To = e), (e = o)),
                          e !== o ? (r = n = [n, e]) : ((To = r), (r = o)))
                        : ((To = r), (r = o));
                      return r;
                    })()),
                    e !== o
                      ? (Mo(),
                        (u = bi()) !== o ? (r = Oo(n, u)) : ((To = r), (r = o)))
                      : ((To = r), (r = o)))
                  : ((To = r), (r = o)),
                r
              );
            }
            var ta = {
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
            function ea(n) {
              return r[n] || void 0;
            }
            if (
              ('init config' === t && (r = e),
              (exports.config = function () {
                return r;
              }),
              (exports.getConfigValue = ea),
              (u = s()),
              e.peg$library)
            )
              return {
                peg$result: u,
                peg$currPos: To,
                peg$FAILED: o,
                peg$maxFailExpected: So,
                peg$maxFailPos: Ro
              };
            if (u !== o && To === t.length) return u;
            throw (
              (u !== o && To < t.length && Do({ type: 'end' }),
              Po(
                So,
                Ro < t.length ? t.charAt(Ro) : null,
                Ro < t.length ? _o(Ro, Ro + 1) : _o(Ro, Ro)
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
      parser.parse('init config');
    }
    return _createClass(Parser, [
      {
        key: 'parse',
        value: function parse(sql) {
          return parser.parse(sql);
        }
      },
      {
        key: 'config',
        value: function config(options) {
          parser.parse('init config', {
            options: options
          });
          return true;
        }
      },
      {
        key: 'getConfig',
        value: function getConfig() {
          // @ts-ignore
          return parser.config();
        }
      },
      {
        key: 'getConfigValue',
        value: function getConfigValue(key) {
          // @ts-ignore
          return parser.getConfigValue(key);
        }
      }
    ]);
  })();

  exports['default'] = Parser;

  Object.defineProperty(exports, '__esModule', { value: true });

  return exports;
})({});

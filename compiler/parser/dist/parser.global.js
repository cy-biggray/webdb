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
              a = { start: ti },
              s = ti,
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
              T = '(',
              O = ')',
              x = 'select',
              R = 'distinct',
              N = 'all',
              S = '*',
              I = '.',
              j = 'as',
              F = 'from',
              _ = 'left',
              D = 'outer',
              P = 'join',
              U = 'right',
              M = 'inner',
              k = 'on',
              B = 'or',
              H = 'and',
              $ = 'true',
              K = 'false',
              G = 'null',
              z = 'not',
              J = 'like',
              Y = '>=',
              Z = '>',
              q = '<=',
              W = '<>',
              V = '<',
              Q = '==',
              X = '=',
              rr = '!=',
              nr = 'in',
              tr = 'between',
              er = 'is',
              ur = 'where',
              or = 'group',
              ir = 'having',
              ar = 'delete',
              sr = 'into',
              fr = 'insert',
              cr = 'replace',
              lr = 'values',
              vr = 'set',
              pr = 'update',
              hr = 'drop',
              dr = 'table',
              Cr = 'database',
              br = 'create',
              Lr = 'charset',
              gr = 'collate',
              wr = 'default',
              mr = 'character',
              Ar = 'object',
              yr = 'array',
              Er = 'date',
              Tr = 'file',
              Or = 'arraybuffer',
              xr = 'typedarray',
              Rr = 'dataview',
              Nr = 'map',
              Sr = 'number',
              Ir = 'string',
              jr = 'boolean',
              Fr = 'undefined',
              _r = 'symbol',
              Dr = 'bigint',
              Pr = 'blob',
              Ur = 'auto_increment',
              Mr = 'autoincrement',
              kr = 'unique',
              Br = 'key',
              Hr = 'primary',
              $r = 'not null',
              Kr = 'alter',
              Gr = 'add',
              zr = 'column',
              Jr = 'modify',
              Yr = 'change',
              Zr = 'after',
              qr = 'first',
              Wr = 'rename',
              Vr = 'to',
              Qr = /^[ \t\n\r]/,
              Xr = /^[\n\r]/,
              rn = /^[A-Za-z_]/,
              nn = /^[A-Za-z0-9_:]/,
              tn = /^[^"]/,
              en = /^[^']/,
              un = /^[^`]/,
              on = /^[0-9]/,
              an = /^[A-Za-z0-9_]/,
              sn = /^[{'"]/,
              fn = /^['"}]/,
              cn = Vo([' ', '\t', '\n', '\r'], !1, !1),
              ln = Wo('/*', !1),
              vn = Wo('*/', !1),
              pn = { type: 'any' },
              hn = Wo('--', !1),
              dn = Wo('#', !1),
              Cn = Vo(['\n', '\r'], !1, !1),
              bn = Wo(';', !1),
              Ln = Wo('init config', !1),
              gn = Wo('ORDER', !0),
              wn = Vo([['A', 'Z'], ['a', 'z'], '_'], !1, !1),
              mn = Wo('BY', !0),
              An = Wo(',', !1),
              yn = Vo([['A', 'Z'], ['a', 'z'], ['0', '9'], '_', ':'], !1, !1),
              En = Wo('"', !1),
              Tn = Vo(['"'], !0, !1),
              On = Wo("'", !1),
              xn = Vo(["'"], !0, !1),
              Rn = Wo('`', !1),
              Nn = Vo(['`'], !0, !1),
              Sn = Wo('DESC', !0),
              In = Wo('ASC', !0),
              jn = Wo('LIMIT', !0),
              Fn = Vo([['0', '9']], !1, !1),
              _n = Wo('OFFSET', !0),
              Dn = Wo('(', !1),
              Pn = Wo(')', !1),
              Un = Wo('SELECT', !0),
              Mn = Wo('DISTINCT', !0),
              kn = Wo('ALL', !0),
              Bn = Wo('*', !1),
              Hn = Vo([['A', 'Z'], ['a', 'z'], ['0', '9'], '_'], !1, !1),
              $n = Wo('.', !1),
              Kn = Wo('AS', !0),
              Gn = Wo('FROM', !0),
              zn = Wo('LEFT', !0),
              Jn = Wo('OUTER', !0),
              Yn = Wo('JOIN', !0),
              Zn = Wo('RIGHT', !0),
              qn = Wo('INNER', !0),
              Wn = Wo('ON', !0),
              Vn = Wo('OR', !0),
              Qn = Wo('AND', !0),
              Xn = Wo('TRUE', !0),
              rt = Wo('FALSE', !0),
              nt = Wo('NULL', !0),
              tt = Wo('NOT', !0),
              et = Wo('LIKE', !0),
              ut = Wo('>=', !1),
              ot = Wo('>', !1),
              it = Wo('<=', !1),
              at = Wo('<>', !1),
              st = Wo('<', !1),
              ft = Wo('==', !1),
              ct = Wo('=', !1),
              lt = Wo('!=', !1),
              vt = Vo(['{', "'", '"'], !1, !1),
              pt = Vo(["'", '"', '}'], !1, !1),
              ht = Wo('IN', !0),
              dt = Wo('BETWEEN', !0),
              Ct = Wo('IS', !0),
              bt = Wo('WHERE', !0),
              Lt = Wo('GROUP', !0),
              gt = Wo('HAVING', !0),
              wt = Wo('DELETE', !0),
              mt = Wo('INTO', !0),
              At = Wo('INSERT', !0),
              yt = Wo('REPLACE', !0),
              Et = Wo('VALUES', !0),
              Tt = Wo('SET', !0),
              Ot = Wo('UPDATE', !0),
              xt = Wo('DROP', !0),
              Rt = Wo('TABLE', !0),
              Nt = Wo('DATABASE', !0),
              St = Wo('CREATE', !0),
              It = Wo('CHARSET', !0),
              jt = Wo('COLLATE', !0),
              Ft = Wo('DEFAULT', !0),
              _t = Wo('CHARACTER', !0),
              Dt = Wo('object', !0),
              Pt = Wo('array', !0),
              Ut = Wo('date', !0),
              Mt = Wo('file', !0),
              kt = Wo('arraybuffer', !0),
              Bt = Wo('typedarray', !0),
              Ht = Wo('dataview', !0),
              $t = Wo('map', !0),
              Kt = Wo('set', !0),
              Gt = Wo('number', !0),
              zt = Wo('string', !0),
              Jt = Wo('boolean', !0),
              Yt = Wo('undefined', !0),
              Zt = Wo('null', !0),
              qt = Wo('symbol', !0),
              Wt = Wo('bigint', !0),
              Vt = Wo('blob', !0),
              Qt = Wo('AUTO_INCREMENT', !0),
              Xt = Wo('AUTOINCREMENT', !0),
              re = Wo('UNIQUE', !0),
              ne = Wo('KEY', !0),
              te = Wo('PRIMARY', !0),
              ee = Wo('NOT NULL', !0),
              ue = Wo('ALTER', !0),
              oe = Wo('ADD', !0),
              ie = Wo('COLUMN', !0),
              ae = Wo('MODIFY', !0),
              se = Wo('CHANGE', !0),
              fe = Wo('after', !0),
              ce = Wo('first', !0),
              le = Wo('RENAME', !0),
              ve = Wo('TO', !0),
              pe = function (r) {
                return r;
              },
              he = function (r, n) {
                return r;
              },
              de = function () {
                return 'success!!';
              },
              Ce = function (r, n, t, e) {
                return r;
              },
              be = function (r) {
                return r;
              },
              Le = function (r, n) {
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
              ge = function (r, n) {
                return { field: r, sequence: n || 'ASC' };
              },
              we = function (r) {
                return !0 === Ia[r.toUpperCase()];
              },
              me = function (r) {
                return r;
              },
              Ae = function (r, n) {
                return r + n.join('');
              },
              ye = function (r) {
                return r;
              },
              Ee = function (r) {
                return r.join('');
              },
              Te = function (r) {
                return r.join('');
              },
              Oe = function (r) {
                return r.join('');
              },
              xe = function () {
                return 'DESC';
              },
              Re = function () {
                return 'ASC';
              },
              Ne = function (r, n) {
                return n ? r + ',' + n[2] : r;
              },
              Se = function (r) {
                return r;
              },
              Ie = function (r) {
                return r.join('');
              },
              je = function () {
                return 'OFFSET';
              },
              Fe = function (r) {
                return __assign(__assign({}, r[2]), { parentheses_symbol: !0 });
              },
              _e = function (r, n, t, e, u, o, i, a) {
                return {
                  from: t.froms || '',
                  fields: n,
                  join: t.joins || [],
                  where: e,
                  groupBy: u,
                  having: o,
                  order: i,
                  limit: a
                };
              },
              De = function () {
                return 'DISTINCT';
              },
              Pe = function (r, n) {
                return [{ name: '*' }];
              },
              Ue = function (r, n) {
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
              Me = function () {
                return 'ALL';
              },
              ke = function (r) {
                r && r[0];
                return { name: '*' };
              },
              Be = function (r, n) {
                return { name: r[0] + '' + r[2] + r[4], as: n };
              },
              He = function (r, n) {
                return { name: r, as: n };
              },
              $e = function (r) {
                return !0 === Ia[r.toUpperCase()];
              },
              Ke = function (r) {
                return r;
              },
              Ge = function (r) {
                return r;
              },
              ze = function (r, n) {
                return r + n.join('');
              },
              Je = function (r) {
                return r;
              },
              Ye = function (r) {
                return r;
              },
              Ze = function (r) {
                if (!0 === Ia[r.toUpperCase()])
                  throw new Error(
                    'Error: ' +
                      JSON.stringify(r) +
                      ' is a reserved word, can not as alias clause'
                  );
                return !1;
              },
              qe = function (r) {
                return r;
              },
              We = function (r) {
                return r;
              },
              Ve = function (r) {
                return r;
              },
              Qe = function (r, n) {
                var t = [],
                  e = [];
                if ((r && t.push(r), !n)) return { froms: t, joins: e };
                for (var u = 0; u < n.length; u++) {
                  var o = n[u];
                  o.type ? e.push(o) : t.push(o);
                }
                return { froms: t, joins: e };
              },
              Xe = function (r, n) {
                return { name: r, as: n || '' };
              },
              ru = function (r, n) {
                return n ? r + '.' + n[3] : r;
              },
              nu = function (r) {
                return r;
              },
              tu = function (r) {
                return r;
              },
              eu = function (r, n, t) {
                var e = n || {};
                return { name: e.name, as: e.as, type: r, on: t || [] };
              },
              uu = function () {
                return 'LEFT JOIN';
              },
              ou = function () {
                return 'RIGHT JOIN';
              },
              iu = function () {
                return 'INNER JOIN';
              },
              au = function (r) {
                return r;
              },
              su = function (r, n) {
                var t = [];
                if ((r && (t = t.concat(r)), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e].pop();
                  t = t.concat(u);
                }
                return t;
              },
              fu = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  t.push(u.pop());
                }
                return t;
              },
              cu = function () {
                return 'OR';
              },
              lu = function (r, n) {
                var t = {};
                if ((r && Object.assign(t, r), n))
                  for (var e = 0; e < n.length; e++) {
                    var u = n[e].pop();
                    Object.assign(t, u);
                  }
                return t;
              },
              vu = function () {
                return 'AND';
              },
              pu = function (r, n) {
                var t;
                return ((t = {})[r] = n), t;
              },
              hu = function (r) {
                return r;
              },
              du = function (r, n) {
                return { attr: 'like', value: n };
              },
              Cu = function () {
                return !0;
              },
              bu = function () {
                return !1;
              },
              Lu = function () {
                return 'null';
              },
              gu = function (r) {
                return r[0] + ' ' + r[2];
              },
              wu = function () {
                return 'NOT';
              },
              mu = function () {
                return 'LIKE';
              },
              Au = function (r) {
                return (
                  '[object String]' === Object.prototype.toString.call(r) &&
                  Ia[r.toUpperCase()]
                );
              },
              yu = function (r) {
                return { attr: r[0][1], value: r[0][3] };
              },
              Eu = function (r, n) {
                return n ? r + '.' + n[3] : r;
              },
              Tu = function (r, n, t) {
                if ((r && !t) || (!r && t))
                  throw new Error('ident effective parm identifier error');
                var e = n.join('');
                if (!r && !t) return e;
                if (r.match(/'"/)) return r + e + t;
                var u = ja && ja(e);
                return u || e;
              },
              Ou = function (r, n) {
                var t = [r];
                return (
                  n &&
                    (t = t.concat(
                      n.map(function (r) {
                        return r[3];
                      })
                    )),
                  { attr: 'in', value: t }
                );
              },
              xu = function () {
                return 'IN';
              },
              Ru = function (r, n) {
                return { attr: 'between', value: [r, n] };
              },
              Nu = function () {
                return 'BETWEEN';
              },
              Su = function (r, n) {
                return { attr: r ? '!=' : '=', value: n };
              },
              Iu = function () {
                return 'IS';
              },
              ju = function () {
                return null;
              },
              Fu = function (r) {
                return r;
              },
              _u = function (r, n) {
                var t = [r];
                return (
                  n &&
                    (t = t.concat(
                      n.map(function (r) {
                        return r[3];
                      })
                    )),
                  t.join(',')
                );
              },
              Du = function (r, n) {
                return r + '.' + n;
              },
              Pu = function (r) {
                return r;
              },
              Uu = function (r) {
                return r.trim();
              },
              Mu = function (r, n, t, e, u) {
                return { from: n.froms, where: t, order: e, limit: u };
              },
              ku = function (r, n, t) {
                return { into: n, values: t };
              },
              Bu = function () {
                return 'insert';
              },
              Hu = function () {
                return 'replace';
              },
              $u = function (r) {
                return r;
              },
              Ku = function (r, n) {
                var t = [r];
                return (
                  n &&
                    n.length &&
                    n.forEach(function (r) {
                      return t.push(r[3]);
                    }),
                  t
                );
              },
              Gu = function (r) {
                return r;
              },
              zu = function (r, n) {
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
              Ju = function (r, n, t) {
                return { into: n, values: t };
              },
              Yu = function () {
                return 'SET';
              },
              Zu = function (r, n) {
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
              qu = function (r, n, t) {
                var e = { key: { name: n, table: '' }, value: t };
                return r && (e.key.table = r[0]), e;
              },
              Wu = function (r, n, t) {
                return {
                  column: n,
                  value: t,
                  table: r && r[0],
                  keyword: 'values'
                };
              },
              Vu = function (r) {
                return r;
              },
              Qu = function (r, n, t, e, u) {
                return {
                  from: r.froms || '',
                  set: n || [],
                  where: t,
                  order: e,
                  limit: u
                };
              },
              Xu = function (r, n, t) {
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
              ro = function () {
                return 'DROP';
              },
              no = function () {
                return 'TABLE';
              },
              to = function (r, n, t) {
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
              eo = function () {
                return 'DATABASE';
              },
              uo = function (r, n, t) {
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
              oo = function (r, n, t, e) {
                return { type: 'createDatabase', name: t, definition: e };
              },
              io = function (r, n) {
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
              ao = function (r, n) {
                return r;
              },
              so = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && Array.isArray(u) && t.push(u[1]);
                }
                return t;
              },
              fo = function (r, n, t, e) {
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
              co = function () {
                return 'CHARACTER SET';
              },
              lo = function (r, n, t) {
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
              vo = function (r) {
                return r;
              },
              po = function (r) {
                return r.toLowerCase();
              },
              ho = function (r) {
                return r.toLowerCase();
              },
              Co = function (r) {
                return r.toLowerCase();
              },
              bo = function (r) {
                return r.toLowerCase();
              },
              Lo = function (r) {
                return r.toLowerCase();
              },
              go = function (r) {
                return r.toLowerCase();
              },
              wo = function (r) {
                return r.toLowerCase();
              },
              mo = function (r) {
                return r.toLowerCase();
              },
              Ao = function (r) {
                return r.toLowerCase();
              },
              yo = function (r, n) {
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
              Eo = function () {
                return 'blob';
              },
              To = function (r) {
                return r;
              },
              Oo = function (r) {
                return r;
              },
              xo = function (r) {
                return r.toLowerCase();
              },
              Ro = function (r) {
                var n = ['unique'];
                return r && n.push(r), n.join(' ').toLowerCase('');
              },
              No = function (r) {
                var n = [];
                return (
                  r && n.push('primary'),
                  n.push('key'),
                  n.join(' ').toLowerCase('')
                );
              },
              So = function () {
                return 'not null';
              },
              Io = function (r) {
                return r;
              },
              jo = function (r, n) {
                return { name: r, actions: n || [] };
              },
              Fo = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n || !n.length)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && u.length && t.push(u[3]);
                }
                return t;
              },
              _o = function (r, n) {
                return { action: 'add', field: n };
              },
              Do = function () {
                return 'ADD';
              },
              Po = function () {
                return 'COLUMN';
              },
              Uo = function (r, n) {
                return { action: 'drop', field: { name: n } };
              },
              Mo = function (r, n, t) {
                return { action: 'modify', field: n };
              },
              ko = function () {
                return 'MODIFY';
              },
              Bo = function (r, n, t, e) {
                return { action: 'change', field: t };
              },
              Ho = function (r, n) {
                return { keyword: r, expr: n };
              },
              $o = function (r) {
                return r;
              },
              Ko = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n || !n.length)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && u.length && t.push(u[3]);
                }
                return t;
              },
              Go = function (r, n) {
                return { oldName: r, name: n };
              },
              zo = 0 | e.peg$currPos,
              Jo = [{ line: 1, column: 1 }],
              Yo = zo,
              Zo = e.peg$maxFailExpected || [],
              qo = 0 | e.peg$silentFails;
            if (e.startRule) {
              if (!(e.startRule in a))
                throw new Error(
                  'Can\'t start parsing from rule "' + e.startRule + '".'
                );
              s = a[e.startRule];
            }
            function Wo(r, n) {
              return { type: 'literal', text: r, ignoreCase: n };
            }
            function Vo(r, n, t) {
              return { type: 'class', parts: r, inverted: n, ignoreCase: t };
            }
            function Qo(r) {
              var n,
                e = Jo[r];
              if (e) return e;
              if (r >= Jo.length) n = Jo.length - 1;
              else for (n = r; !Jo[--n]; );
              for (e = { line: (e = Jo[n]).line, column: e.column }; n < r; )
                10 === t.charCodeAt(n)
                  ? (e.line++, (e.column = 1))
                  : e.column++,
                  n++;
              return (Jo[r] = e), e;
            }
            function Xo(r, n, t) {
              var e = Qo(r),
                u = Qo(n),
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
            function ri(r) {
              zo < Yo || (zo > Yo && ((Yo = zo), (Zo = [])), Zo.push(r));
            }
            function ni(r, t, e) {
              return new n(n.buildMessage(r, t), r, t, e);
            }
            function ti() {
              var r, n;
              return (
                (r = zo),
                ei(),
                (n = (function () {
                  var r, n, e, u, i, a;
                  if (
                    ((r = zo),
                    (n = (function () {
                      var r;
                      (r = (function () {
                        var r, n;
                        (r = zo),
                          (n = Oi()),
                          n !== o
                            ? (ei(),
                              fi() === o && null,
                              ei(),
                              Ai() === o && null,
                              (r = Ce(n)))
                            : ((zo = r), (r = o));
                        return r;
                      })()),
                        r === o &&
                          ((r = (function () {
                            var r, n, e, u, i, a, s;
                            (r = zo),
                              (n = (function () {
                                var r, n, e, u;
                                (r = zo),
                                  (n = t.substr(zo, 6)),
                                  n.toLowerCase() === pr
                                    ? (zo += 6)
                                    : ((n = o), 0 === qo && ri(Ot));
                                n !== o
                                  ? ((e = zo),
                                    qo++,
                                    (u = li()),
                                    qo--,
                                    u === o
                                      ? (e = void 0)
                                      : ((zo = e), (e = o)),
                                    e !== o
                                      ? (r = n = [n, e])
                                      : ((zo = r), (r = o)))
                                  : ((zo = r), (r = o));
                                return r;
                              })()),
                              n !== o
                                ? (ei(),
                                  (e = Ui()) !== o
                                    ? (ei(),
                                      da() !== o
                                        ? (ei(),
                                          (u = Ca()) !== o
                                            ? (ei(),
                                              (i = sa()) === o && (i = null),
                                              ei(),
                                              (a = fi()) === o && (a = null),
                                              ei(),
                                              (s = Ai()) === o && (s = null),
                                              (r = Qu(e, u, i, a, s)))
                                            : ((zo = r), (r = o)))
                                        : ((zo = r), (r = o)))
                                    : ((zo = r), (r = o)))
                                : ((zo = r), (r = o));
                            return r;
                          })()),
                          r === o &&
                            ((r = (function () {
                              var r, n, t, e;
                              (r = zo),
                                (n = va()),
                                n !== o
                                  ? (ei(),
                                    la() === o && null,
                                    ei(),
                                    (t = ki()) !== o
                                      ? (ei(),
                                        (e = (function () {
                                          var r, n, t;
                                          (r = zo),
                                            (n = pa()),
                                            n !== o
                                              ? (ei(),
                                                (t = (function () {
                                                  var r, n, t, e, u, i, a, s;
                                                  if (
                                                    ((r = zo),
                                                    (n = ha()),
                                                    n !== o)
                                                  ) {
                                                    for (
                                                      t = [],
                                                        e = zo,
                                                        u = ei(),
                                                        (i = pi()) !== o
                                                          ? ((a = ei()),
                                                            (s = ha()) !== o
                                                              ? (e = u =
                                                                  [u, i, a, s])
                                                              : ((zo = e),
                                                                (e = o)))
                                                          : ((zo = e), (e = o));
                                                      e !== o;

                                                    )
                                                      t.push(e),
                                                        (e = zo),
                                                        (u = ei()),
                                                        (i = pi()) !== o
                                                          ? ((a = ei()),
                                                            (s = ha()) !== o
                                                              ? (e = u =
                                                                  [u, i, a, s])
                                                              : ((zo = e),
                                                                (e = o)))
                                                          : ((zo = e), (e = o));
                                                    r = Ku(n, t);
                                                  } else (zo = r), (r = o);
                                                  return r;
                                                })()),
                                                t !== o
                                                  ? (r = $u(t))
                                                  : ((zo = r), (r = o)))
                                              : ((zo = r), (r = o));
                                          return r;
                                        })()),
                                        e !== o
                                          ? (ei(), (r = ku(n, t, e)))
                                          : ((zo = r), (r = o)))
                                      : ((zo = r), (r = o)))
                                  : ((zo = r), (r = o));
                              return r;
                            })()),
                            r === o &&
                              ((r = (function () {
                                var r, n, t, e;
                                (r = zo),
                                  (n = va()),
                                  n !== o
                                    ? (ei(),
                                      la() !== o
                                        ? (ei(),
                                          (t = ki()) !== o
                                            ? (ei(),
                                              da() !== o
                                                ? (ei(),
                                                  (e = Ca()) !== o
                                                    ? (ei(), (r = Ju(n, t, e)))
                                                    : ((zo = r), (r = o)))
                                                : ((zo = r), (r = o)))
                                            : ((zo = r), (r = o)))
                                        : ((zo = r), (r = o)))
                                    : ((zo = r), (r = o));
                                return r;
                              })()),
                              r === o &&
                                ((r = (function () {
                                  var r, n, e, u, i, a, s;
                                  (r = zo),
                                    (n = (function () {
                                      var r, n, e, u;
                                      (r = zo),
                                        (n = t.substr(zo, 6)),
                                        n.toLowerCase() === ar
                                          ? (zo += 6)
                                          : ((n = o), 0 === qo && ri(wt));
                                      n !== o
                                        ? ((e = zo),
                                          qo++,
                                          (u = li()),
                                          qo--,
                                          u === o
                                            ? (e = void 0)
                                            : ((zo = e), (e = o)),
                                          e !== o
                                            ? (r = n = [n, e])
                                            : ((zo = r), (r = o)))
                                        : ((zo = r), (r = o));
                                      return r;
                                    })()),
                                    n !== o
                                      ? (ei(),
                                        (e = Ui()) === o && (e = null),
                                        ei(),
                                        (u = Pi()) !== o
                                          ? (ei(),
                                            (i = sa()) === o && (i = null),
                                            ei(),
                                            (a = fi()) === o && (a = null),
                                            ei(),
                                            (s = Ai()) === o && (s = null),
                                            (r = Mu(e, u, i, a, s)))
                                          : ((zo = r), (r = o)))
                                      : ((zo = r), (r = o));
                                  return r;
                                })()),
                                r === o &&
                                  ((r = (function () {
                                    var r;
                                    (r = (function () {
                                      var r, n, t, e;
                                      (r = zo),
                                        (n = ga()),
                                        n !== o
                                          ? (ei(),
                                            (t = wa()) !== o
                                              ? (ei(),
                                                (e = Ui()) !== o
                                                  ? (r = Xu(n, t, e))
                                                  : ((zo = r), (r = o)))
                                              : ((zo = r), (r = o)))
                                          : ((zo = r), (r = o));
                                      return r;
                                    })()),
                                      r === o &&
                                        (r = (function () {
                                          var r, n, t, e;
                                          (r = zo),
                                            (n = ga()),
                                            n !== o
                                              ? (ei(),
                                                (t = ma()) !== o
                                                  ? (ei(),
                                                    (e = Ui()) !== o
                                                      ? (r = to(n, t, e))
                                                      : ((zo = r), (r = o)))
                                                  : ((zo = r), (r = o)))
                                              : ((zo = r), (r = o));
                                          return r;
                                        })());
                                    return r;
                                  })()),
                                  r === o &&
                                    ((r = (function () {
                                      var r;
                                      (r = (function () {
                                        var r, n, t, e;
                                        (r = zo),
                                          (n = Aa()),
                                          n !== o
                                            ? (ei(),
                                              wa() !== o
                                                ? (ei(),
                                                  (t = ki()) !== o
                                                    ? (ei(),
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
                                                          ((r = zo),
                                                          (n = ua()),
                                                          n !== o)
                                                        )
                                                          if (
                                                            (ei(),
                                                            (t = Ta()) !== o)
                                                          ) {
                                                            for (
                                                              e = [],
                                                                u = zo,
                                                                i = ei(),
                                                                (a = pi()) !== o
                                                                  ? ((s = ei()),
                                                                    (f =
                                                                      Ta()) !==
                                                                    o
                                                                      ? (u = i =
                                                                          [
                                                                            i,
                                                                            a,
                                                                            s,
                                                                            f
                                                                          ])
                                                                      : ((zo =
                                                                          u),
                                                                        (u =
                                                                          o)))
                                                                  : ((zo = u),
                                                                    (u = o));
                                                              u !== o;

                                                            )
                                                              e.push(u),
                                                                (u = zo),
                                                                (i = ei()),
                                                                (a = pi()) !== o
                                                                  ? ((s = ei()),
                                                                    (f =
                                                                      Ta()) !==
                                                                    o
                                                                      ? (u = i =
                                                                          [
                                                                            i,
                                                                            a,
                                                                            s,
                                                                            f
                                                                          ])
                                                                      : ((zo =
                                                                          u),
                                                                        (u =
                                                                          o)))
                                                                  : ((zo = u),
                                                                    (u = o));
                                                            (u = ei()),
                                                              (i = oa()) !== o
                                                                ? (r = io(t, e))
                                                                : ((zo = r),
                                                                  (r = o));
                                                          } else
                                                            (zo = r), (r = o);
                                                        else (zo = r), (r = o);
                                                        return r;
                                                      })()),
                                                      e === o && (e = null),
                                                      ei(),
                                                      (r = uo(n, t, e)))
                                                    : ((zo = r), (r = o)))
                                                : ((zo = r), (r = o)))
                                            : ((zo = r), (r = o));
                                        return r;
                                      })()),
                                        r === o &&
                                          (r = (function () {
                                            var r, n, t, e, u;
                                            (r = zo),
                                              (n = Aa()),
                                              n !== o
                                                ? (ei(),
                                                  (t = ma()) !== o
                                                    ? (ei(),
                                                      (e = (function () {
                                                        var r, n, t, e, u, i, a;
                                                        (r = zo),
                                                          (n = Ii()),
                                                          n === o && (n = mi());
                                                        n !== o
                                                          ? ((t = zo),
                                                            (e = ei()),
                                                            (u = Fi()) !== o
                                                              ? ((i = ei()),
                                                                (a = Ii()) ===
                                                                  o &&
                                                                  (a = mi()),
                                                                a !== o
                                                                  ? (t = e =
                                                                      [
                                                                        e,
                                                                        u,
                                                                        i,
                                                                        a
                                                                      ])
                                                                  : ((zo = t),
                                                                    (t = o)))
                                                              : ((zo = t),
                                                                (t = o)),
                                                            t === o &&
                                                              (t = null),
                                                            (r = ao(n)))
                                                          : ((zo = r), (r = o));
                                                        return r;
                                                      })()),
                                                      e !== o
                                                        ? (ei(),
                                                          (u = (function () {
                                                            var r,
                                                              n,
                                                              t,
                                                              e,
                                                              u,
                                                              i;
                                                            if (
                                                              ((r = zo),
                                                              (n = ya()),
                                                              n !== o)
                                                            ) {
                                                              for (
                                                                t = [],
                                                                  e = zo,
                                                                  u = ei(),
                                                                  (i = ya()) !==
                                                                  o
                                                                    ? (e = u =
                                                                        [u, i])
                                                                    : ((zo = e),
                                                                      (e = o));
                                                                e !== o;

                                                              )
                                                                t.push(e),
                                                                  (e = zo),
                                                                  (u = ei()),
                                                                  (i = ya()) !==
                                                                  o
                                                                    ? (e = u =
                                                                        [u, i])
                                                                    : ((zo = e),
                                                                      (e = o));
                                                              r = so(n, t);
                                                            } else
                                                              (zo = r), (r = o);
                                                            return r;
                                                          })()),
                                                          u === o && (u = null),
                                                          (r = oo(n, t, e, u)))
                                                        : ((zo = r), (r = o)))
                                                    : ((zo = r), (r = o)))
                                                : ((zo = r), (r = o));
                                            return r;
                                          })());
                                      return r;
                                    })()),
                                    r === o &&
                                      ((r = (function () {
                                        var r, n, e;
                                        (r = zo),
                                          (n = (function () {
                                            var r, n, e, u;
                                            (r = zo),
                                              (n = t.substr(zo, 6)),
                                              n.toLowerCase() === Wr
                                                ? (zo += 6)
                                                : ((n = o), 0 === qo && ri(le));
                                            n !== o
                                              ? ((e = zo),
                                                qo++,
                                                (u = li()),
                                                qo--,
                                                u === o
                                                  ? (e = void 0)
                                                  : ((zo = e), (e = o)),
                                                e !== o
                                                  ? (r = n = [n, e])
                                                  : ((zo = r), (r = o)))
                                              : ((zo = r), (r = o));
                                            return r;
                                          })()),
                                          n !== o
                                            ? (ei(),
                                              wa() !== o
                                                ? (ei(),
                                                  (e = (function () {
                                                    var r, n, t, e, u, i, a, s;
                                                    if (
                                                      ((r = zo),
                                                      (n = Sa()),
                                                      n !== o)
                                                    ) {
                                                      for (
                                                        t = [],
                                                          e = zo,
                                                          u = ei(),
                                                          (i = pi()) !== o
                                                            ? ((a = ei()),
                                                              (s = Sa()) !== o
                                                                ? (e = u =
                                                                    [
                                                                      u,
                                                                      i,
                                                                      a,
                                                                      s
                                                                    ])
                                                                : ((zo = e),
                                                                  (e = o)))
                                                            : ((zo = e),
                                                              (e = o));
                                                        e !== o;

                                                      )
                                                        t.push(e),
                                                          (e = zo),
                                                          (u = ei()),
                                                          (i = pi()) !== o
                                                            ? ((a = ei()),
                                                              (s = Sa()) !== o
                                                                ? (e = u =
                                                                    [
                                                                      u,
                                                                      i,
                                                                      a,
                                                                      s
                                                                    ])
                                                                : ((zo = e),
                                                                  (e = o)))
                                                            : ((zo = e),
                                                              (e = o));
                                                      r = Ko(n, t);
                                                    } else (zo = r), (r = o);
                                                    return r;
                                                  })()),
                                                  e !== o
                                                    ? (r = $o(e))
                                                    : ((zo = r), (r = o)))
                                                : ((zo = r), (r = o)))
                                            : ((zo = r), (r = o));
                                        return r;
                                      })()),
                                      r === o &&
                                        (r = (function () {
                                          var r, n, e, u;
                                          (r = zo),
                                            (n = (function () {
                                              var r, n, e, u;
                                              (r = zo),
                                                (n = t.substr(zo, 5)),
                                                n.toLowerCase() === Kr
                                                  ? (zo += 5)
                                                  : ((n = o),
                                                    0 === qo && ri(ue));
                                              n !== o
                                                ? ((e = zo),
                                                  qo++,
                                                  (u = li()),
                                                  qo--,
                                                  u === o
                                                    ? (e = void 0)
                                                    : ((zo = e), (e = o)),
                                                  e !== o
                                                    ? (r = n = [n, e])
                                                    : ((zo = r), (r = o)))
                                                : ((zo = r), (r = o));
                                              return r;
                                            })()),
                                            n !== o
                                              ? (ei(),
                                                wa() !== o
                                                  ? (ei(),
                                                    (e = ki()) !== o
                                                      ? (ei(),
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
                                                            ((r = zo),
                                                            (n = xa()),
                                                            n !== o)
                                                          ) {
                                                            for (
                                                              t = [],
                                                                e = zo,
                                                                u = ei(),
                                                                (i = pi()) !== o
                                                                  ? ((a = ei()),
                                                                    (s =
                                                                      xa()) !==
                                                                    o
                                                                      ? (e = u =
                                                                          [
                                                                            u,
                                                                            i,
                                                                            a,
                                                                            s
                                                                          ])
                                                                      : ((zo =
                                                                          e),
                                                                        (e =
                                                                          o)))
                                                                  : ((zo = e),
                                                                    (e = o));
                                                              e !== o;

                                                            )
                                                              t.push(e),
                                                                (e = zo),
                                                                (u = ei()),
                                                                (i = pi()) !== o
                                                                  ? ((a = ei()),
                                                                    (s =
                                                                      xa()) !==
                                                                    o
                                                                      ? (e = u =
                                                                          [
                                                                            u,
                                                                            i,
                                                                            a,
                                                                            s
                                                                          ])
                                                                      : ((zo =
                                                                          e),
                                                                        (e =
                                                                          o)))
                                                                  : ((zo = e),
                                                                    (e = o));
                                                            r = Fo(n, t);
                                                          } else
                                                            (zo = r), (r = o);
                                                          return r;
                                                        })()),
                                                        u !== o
                                                          ? (r = jo(e, u))
                                                          : ((zo = r), (r = o)))
                                                      : ((zo = r), (r = o)))
                                                  : ((zo = r), (r = o)))
                                              : ((zo = r), (r = o));
                                          return r;
                                        })()))))))));
                      return r;
                    })()),
                    n !== o)
                  ) {
                    for (
                      e = [],
                        u = zo,
                        i = ei(),
                        (a = si()) !== o
                          ? (u = i = [i, a])
                          : ((zo = u), (u = o));
                      u !== o;

                    )
                      e.push(u),
                        (u = zo),
                        (i = ei()),
                        (a = si()) !== o
                          ? (u = i = [i, a])
                          : ((zo = u), (u = o));
                    r = he(n);
                  } else (zo = r), (r = o);
                  return r;
                })()),
                n !== o ? (r = pe(n)) : ((zo = r), (r = o)),
                r === o &&
                  (r = (function () {
                    var r, n;
                    (r = zo),
                      t.substr(zo, 11) === h
                        ? ((n = h), (zo += 11))
                        : ((n = o), 0 === qo && ri(Ln));
                    n !== o && (n = de());
                    return (r = n), r;
                  })()),
                r
              );
            }
            function ei() {
              var r, n;
              for (r = [], (n = ui()) === o && (n = oi()); n !== o; )
                r.push(n), (n = ui()) === o && (n = oi());
              return r;
            }
            function ui() {
              var r;
              return (
                (r = t.charAt(zo)),
                Qr.test(r) ? zo++ : ((r = o), 0 === qo && ri(cn)),
                r
              );
            }
            function oi() {
              var r;
              return (
                (r = (function () {
                  var r, n, e, u, i, a;
                  (r = zo),
                    t.substr(zo, 2) === f
                      ? ((n = f), (zo += 2))
                      : ((n = o), 0 === qo && ri(ln));
                  if (n !== o) {
                    for (
                      e = [],
                        u = zo,
                        i = zo,
                        qo++,
                        t.substr(zo, 2) === c
                          ? ((a = c), (zo += 2))
                          : ((a = o), 0 === qo && ri(vn)),
                        qo--,
                        a === o ? (i = void 0) : ((zo = i), (i = o)),
                        i !== o && (a = ii()) !== o
                          ? (u = i = [i, a])
                          : ((zo = u), (u = o));
                      u !== o;

                    )
                      e.push(u),
                        (u = zo),
                        (i = zo),
                        qo++,
                        t.substr(zo, 2) === c
                          ? ((a = c), (zo += 2))
                          : ((a = o), 0 === qo && ri(vn)),
                        qo--,
                        a === o ? (i = void 0) : ((zo = i), (i = o)),
                        i !== o && (a = ii()) !== o
                          ? (u = i = [i, a])
                          : ((zo = u), (u = o));
                    t.substr(zo, 2) === c
                      ? ((u = c), (zo += 2))
                      : ((u = o), 0 === qo && ri(vn)),
                      u !== o ? (r = n = [n, e, u]) : ((zo = r), (r = o));
                  } else (zo = r), (r = o);
                  return r;
                })()) === o &&
                  (r = (function () {
                    var r, n, e, u, i, a;
                    (r = zo),
                      t.substr(zo, 2) === l
                        ? ((n = l), (zo += 2))
                        : ((n = o), 0 === qo && ri(hn));
                    if (n !== o) {
                      for (
                        e = [],
                          u = zo,
                          i = zo,
                          qo++,
                          a = ai(),
                          qo--,
                          a === o ? (i = void 0) : ((zo = i), (i = o)),
                          i !== o && (a = ii()) !== o
                            ? (u = i = [i, a])
                            : ((zo = u), (u = o));
                        u !== o;

                      )
                        e.push(u),
                          (u = zo),
                          (i = zo),
                          qo++,
                          (a = ai()),
                          qo--,
                          a === o ? (i = void 0) : ((zo = i), (i = o)),
                          i !== o && (a = ii()) !== o
                            ? (u = i = [i, a])
                            : ((zo = u), (u = o));
                      r = n = [n, e];
                    } else (zo = r), (r = o);
                    return r;
                  })()) === o &&
                  (r = (function () {
                    var r, n, e, u, i, a;
                    (r = zo),
                      35 === t.charCodeAt(zo)
                        ? ((n = v), zo++)
                        : ((n = o), 0 === qo && ri(dn));
                    if (n !== o) {
                      for (
                        e = [],
                          u = zo,
                          i = zo,
                          qo++,
                          a = ai(),
                          qo--,
                          a === o ? (i = void 0) : ((zo = i), (i = o)),
                          i !== o && (a = ii()) !== o
                            ? (u = i = [i, a])
                            : ((zo = u), (u = o));
                        u !== o;

                      )
                        e.push(u),
                          (u = zo),
                          (i = zo),
                          qo++,
                          (a = ai()),
                          qo--,
                          a === o ? (i = void 0) : ((zo = i), (i = o)),
                          i !== o && (a = ii()) !== o
                            ? (u = i = [i, a])
                            : ((zo = u), (u = o));
                      r = n = [n, e];
                    } else (zo = r), (r = o);
                    return r;
                  })()),
                r
              );
            }
            function ii() {
              var r;
              return (
                t.length > zo
                  ? ((r = t.charAt(zo)), zo++)
                  : ((r = o), 0 === qo && ri(pn)),
                r
              );
            }
            function ai() {
              var r, n;
              if (
                ((r = (function () {
                  var r, n;
                  (r = zo),
                    qo++,
                    t.length > zo
                      ? ((n = t.charAt(zo)), zo++)
                      : ((n = o), 0 === qo && ri(pn));
                  qo--, n === o ? (r = void 0) : ((zo = r), (r = o));
                  return r;
                })()),
                r === o)
              )
                if (
                  ((r = []),
                  (n = t.charAt(zo)),
                  Xr.test(n) ? zo++ : ((n = o), 0 === qo && ri(Cn)),
                  n !== o)
                )
                  for (; n !== o; )
                    r.push(n),
                      (n = t.charAt(zo)),
                      Xr.test(n) ? zo++ : ((n = o), 0 === qo && ri(Cn));
                else r = o;
              return r;
            }
            function si() {
              var r;
              return (
                59 === t.charCodeAt(zo)
                  ? ((r = p), zo++)
                  : ((r = o), 0 === qo && ri(bn)),
                r
              );
            }
            function fi() {
              var r, n;
              return (
                (r = zo),
                ci() !== o
                  ? (ei(),
                    vi() !== o
                      ? (ei(),
                        (n = (function () {
                          var r, n, t, e, u, i, a, s;
                          if (((r = zo), (n = hi()), n !== o)) {
                            for (
                              t = [],
                                e = zo,
                                u = ei(),
                                (i = pi()) !== o
                                  ? ((a = ei()),
                                    (s = hi()) !== o
                                      ? (e = u = [u, i, a, s])
                                      : ((zo = e), (e = o)))
                                  : ((zo = e), (e = o));
                              e !== o;

                            )
                              t.push(e),
                                (e = zo),
                                (u = ei()),
                                (i = pi()) !== o
                                  ? ((a = ei()),
                                    (s = hi()) !== o
                                      ? (e = u = [u, i, a, s])
                                      : ((zo = e), (e = o)))
                                  : ((zo = e), (e = o));
                            r = Le(n, t);
                          } else (zo = r), (r = o);
                          return r;
                        })()),
                        n !== o ? (r = be(n)) : ((zo = r), (r = o)))
                      : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function ci() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 5)).toLowerCase() === d
                  ? (zo += 5)
                  : ((n = o), 0 === qo && ri(gn)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function li() {
              var r;
              return (
                (r = t.charAt(zo)),
                rn.test(r) ? zo++ : ((r = o), 0 === qo && ri(wn)),
                r
              );
            }
            function vi() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 2)).toLowerCase() === C
                  ? (zo += 2)
                  : ((n = o), 0 === qo && ri(mn)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function pi() {
              var r;
              return (
                44 === t.charCodeAt(zo)
                  ? ((r = b), zo++)
                  : ((r = o), 0 === qo && ri(An)),
                r
              );
            }
            function hi() {
              var r, n, e;
              return (
                (r = zo),
                (n = di()) !== o
                  ? (ei(),
                    (e = (function () {
                      var r, n, e, u;
                      (r = zo),
                        (n = t.substr(zo, 4)),
                        n.toLowerCase() === m
                          ? (zo += 4)
                          : ((n = o), 0 === qo && ri(Sn));
                      n !== o
                        ? ((e = zo),
                          qo++,
                          (u = li()),
                          qo--,
                          u === o ? (e = void 0) : ((zo = e), (e = o)),
                          e !== o ? (r = xe()) : ((zo = r), (r = o)))
                        : ((zo = r), (r = o));
                      return r;
                    })()),
                    e === o &&
                      (e = (function () {
                        var r, n, e, u;
                        (r = zo),
                          (n = t.substr(zo, 3)),
                          n.toLowerCase() === A
                            ? (zo += 3)
                            : ((n = o), 0 === qo && ri(In));
                        n !== o
                          ? ((e = zo),
                            qo++,
                            (u = li()),
                            qo--,
                            u === o ? (e = void 0) : ((zo = e), (e = o)),
                            e !== o ? (r = Re()) : ((zo = r), (r = o)))
                          : ((zo = r), (r = o));
                        return r;
                      })()),
                    e === o && (e = null),
                    (r = ge(n, e)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function di() {
              var r, n;
              return (
                (r = zo),
                (n = Ci()) !== o
                  ? (we(n) ? o : void 0) !== o
                    ? (r = me(n))
                    : ((zo = r), (r = o))
                  : ((zo = r), (r = o)),
                r === o && (r = Li()),
                r
              );
            }
            function Ci() {
              var r, n, t, e;
              if (((r = zo), (n = li()) !== o)) {
                for (t = [], e = bi(); e !== o; ) t.push(e), (e = bi());
                r = Ae(n, t);
              } else (zo = r), (r = o);
              return r;
            }
            function bi() {
              var r;
              return (
                (r = t.charAt(zo)),
                nn.test(r) ? zo++ : ((r = o), 0 === qo && ri(yn)),
                r
              );
            }
            function Li() {
              var n;
              return (
                (n = gi()) === o && (n = wi()) === o && (n = mi()),
                n !== o && (n = ye(n)),
                n
              );
            }
            function gi() {
              var r, n, e, u;
              if (
                ((r = zo),
                34 === t.charCodeAt(zo)
                  ? ((n = L), zo++)
                  : ((n = o), 0 === qo && ri(En)),
                n !== o)
              ) {
                if (
                  ((e = []),
                  (u = t.charAt(zo)),
                  tn.test(u) ? zo++ : ((u = o), 0 === qo && ri(Tn)),
                  u !== o)
                )
                  for (; u !== o; )
                    e.push(u),
                      (u = t.charAt(zo)),
                      tn.test(u) ? zo++ : ((u = o), 0 === qo && ri(Tn));
                else e = o;
                e !== o
                  ? (34 === t.charCodeAt(zo)
                      ? ((u = L), zo++)
                      : ((u = o), 0 === qo && ri(En)),
                    u !== o ? (r = Ee(e)) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o));
              } else (zo = r), (r = o);
              return r;
            }
            function wi() {
              var r, n, e, u;
              if (
                ((r = zo),
                39 === t.charCodeAt(zo)
                  ? ((n = g), zo++)
                  : ((n = o), 0 === qo && ri(On)),
                n !== o)
              ) {
                if (
                  ((e = []),
                  (u = t.charAt(zo)),
                  en.test(u) ? zo++ : ((u = o), 0 === qo && ri(xn)),
                  u !== o)
                )
                  for (; u !== o; )
                    e.push(u),
                      (u = t.charAt(zo)),
                      en.test(u) ? zo++ : ((u = o), 0 === qo && ri(xn));
                else e = o;
                e !== o
                  ? (39 === t.charCodeAt(zo)
                      ? ((u = g), zo++)
                      : ((u = o), 0 === qo && ri(On)),
                    u !== o ? (r = Te(e)) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o));
              } else (zo = r), (r = o);
              return r;
            }
            function mi() {
              var r, n, e, u;
              if (
                ((r = zo),
                96 === t.charCodeAt(zo)
                  ? ((n = w), zo++)
                  : ((n = o), 0 === qo && ri(Rn)),
                n !== o)
              ) {
                if (
                  ((e = []),
                  (u = t.charAt(zo)),
                  un.test(u) ? zo++ : ((u = o), 0 === qo && ri(Nn)),
                  u !== o)
                )
                  for (; u !== o; )
                    e.push(u),
                      (u = t.charAt(zo)),
                      un.test(u) ? zo++ : ((u = o), 0 === qo && ri(Nn));
                else e = o;
                e !== o
                  ? (96 === t.charCodeAt(zo)
                      ? ((u = w), zo++)
                      : ((u = o), 0 === qo && ri(Rn)),
                    u !== o ? (r = Oe(e)) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o));
              } else (zo = r), (r = o);
              return r;
            }
            function Ai() {
              var r, n, e, u, i, a;
              return (
                (r = zo),
                yi() !== o
                  ? (ei(),
                    (n = Ei()) !== o
                      ? (ei(),
                        (e = zo),
                        (u = pi()) === o &&
                          (u = (function () {
                            var r, n, e, u;
                            (r = zo),
                              (n = t.substr(zo, 6)),
                              n.toLowerCase() === E
                                ? (zo += 6)
                                : ((n = o), 0 === qo && ri(_n));
                            n !== o
                              ? ((e = zo),
                                qo++,
                                (u = li()),
                                qo--,
                                u === o ? (e = void 0) : ((zo = e), (e = o)),
                                e !== o ? (r = je()) : ((zo = r), (r = o)))
                              : ((zo = r), (r = o));
                            return r;
                          })()),
                        u !== o
                          ? ((i = ei()),
                            (a = Ei()) !== o
                              ? (e = u = [u, i, a])
                              : ((zo = e), (e = o)))
                          : ((zo = e), (e = o)),
                        e === o && (e = null),
                        (r = Ne(n, e)))
                      : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function yi() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 5)).toLowerCase() === y
                  ? (zo += 5)
                  : ((n = o), 0 === qo && ri(jn)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Ei() {
              var n;
              return (
                (n = (function () {
                  var r, n, t;
                  if (((r = zo), (n = []), (t = Ti()) !== o))
                    for (; t !== o; ) n.push(t), (t = Ti());
                  else n = o;
                  n !== o && (n = Ie(n));
                  return (r = n), r;
                })()),
                n !== o && (n = Se(n)),
                n
              );
            }
            function Ti() {
              var r;
              return (
                (r = t.charAt(zo)),
                on.test(r) ? zo++ : ((r = o), 0 === qo && ri(Fn)),
                r
              );
            }
            function Oi() {
              var r, n, e, u, i, a, s;
              return (
                (r = (function () {
                  var r, n, e, u, i, a, s, f, c, l;
                  (r = zo),
                    ei(),
                    (n = (function () {
                      var r, n, e, u;
                      (r = zo),
                        (n = t.substr(zo, 6)),
                        n.toLowerCase() === x
                          ? (zo += 6)
                          : ((n = o), 0 === qo && ri(Un));
                      n !== o
                        ? ((e = zo),
                          qo++,
                          (u = li()),
                          qo--,
                          u === o ? (e = void 0) : ((zo = e), (e = o)),
                          e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                        : ((zo = r), (r = o));
                      return r;
                    })()),
                    n !== o && xi() !== o
                      ? ((e = (function () {
                          var r, n, e, u;
                          (r = zo),
                            (n = t.substr(zo, 8)),
                            n.toLowerCase() === R
                              ? (zo += 8)
                              : ((n = o), 0 === qo && ri(Mn));
                          n !== o
                            ? ((e = zo),
                              qo++,
                              (u = li()),
                              qo--,
                              u === o ? (e = void 0) : ((zo = e), (e = o)),
                              e !== o ? (r = De()) : ((zo = r), (r = o)))
                            : ((zo = r), (r = o));
                          return r;
                        })()),
                        e === o && (e = null),
                        ei(),
                        (u = (function () {
                          var r, n, e, u, i, a, s, f;
                          (r = zo),
                            (n = (function () {
                              var r, n, e, u;
                              (r = zo),
                                (n = t.substr(zo, 3)),
                                n.toLowerCase() === N
                                  ? (zo += 3)
                                  : ((n = o), 0 === qo && ri(kn));
                              n !== o
                                ? ((e = zo),
                                  qo++,
                                  (u = li()),
                                  qo--,
                                  u === o ? (e = void 0) : ((zo = e), (e = o)),
                                  e !== o ? (r = Me()) : ((zo = r), (r = o)))
                                : ((zo = r), (r = o));
                              return r;
                            })()),
                            n === o &&
                              ((n = zo),
                              (e = Ri()) !== o
                                ? ((u = zo),
                                  qo++,
                                  (i = li()),
                                  qo--,
                                  i === o ? (u = void 0) : ((zo = u), (u = o)),
                                  u !== o
                                    ? (n = e = [e, u])
                                    : ((zo = n), (n = o)))
                                : ((zo = n), (n = o)),
                              n === o && (n = Ri()));
                          if (n !== o) {
                            for (
                              e = [],
                                u = zo,
                                i = ei(),
                                (a = pi()) !== o
                                  ? ((s = ei()),
                                    (f = Ni()) !== o
                                      ? (u = i = [i, a, s, f])
                                      : ((zo = u), (u = o)))
                                  : ((zo = u), (u = o));
                              u !== o;

                            )
                              e.push(u),
                                (u = zo),
                                (i = ei()),
                                (a = pi()) !== o
                                  ? ((s = ei()),
                                    (f = Ni()) !== o
                                      ? (u = i = [i, a, s, f])
                                      : ((zo = u), (u = o)))
                                  : ((zo = u), (u = o));
                            r = Pe();
                          } else (zo = r), (r = o);
                          if (r === o)
                            if (((r = zo), (n = Ni()) !== o)) {
                              for (
                                e = [],
                                  u = zo,
                                  i = ei(),
                                  (a = pi()) !== o
                                    ? ((s = ei()),
                                      (f = Ni()) !== o
                                        ? (u = i = [i, a, s, f])
                                        : ((zo = u), (u = o)))
                                    : ((zo = u), (u = o));
                                u !== o;

                              )
                                e.push(u),
                                  (u = zo),
                                  (i = ei()),
                                  (a = pi()) !== o
                                    ? ((s = ei()),
                                      (f = Ni()) !== o
                                        ? (u = i = [i, a, s, f])
                                        : ((zo = u), (u = o)))
                                    : ((zo = u), (u = o));
                              r = Ue(n, e);
                            } else (zo = r), (r = o);
                          return r;
                        })()),
                        u !== o
                          ? (ei(),
                            (i = Pi()) === o && (i = null),
                            ei(),
                            (a = sa()) === o && (a = null),
                            ei(),
                            (s = (function () {
                              var r, n, e, u, i, a, s, f, c;
                              if (
                                ((r = zo),
                                (n = (function () {
                                  var r, n, e, u;
                                  (r = zo),
                                    (n = t.substr(zo, 5)),
                                    n.toLowerCase() === or
                                      ? (zo += 5)
                                      : ((n = o), 0 === qo && ri(Lt));
                                  n !== o
                                    ? ((e = zo),
                                      qo++,
                                      (u = li()),
                                      qo--,
                                      u === o
                                        ? (e = void 0)
                                        : ((zo = e), (e = o)),
                                      e !== o
                                        ? (r = n = [n, e])
                                        : ((zo = r), (r = o)))
                                    : ((zo = r), (r = o));
                                  return r;
                                })()),
                                n !== o)
                              )
                                if ((ei(), vi() !== o))
                                  if ((ei(), (e = fa()) !== o)) {
                                    for (
                                      u = [],
                                        i = zo,
                                        a = ei(),
                                        (s = pi()) !== o
                                          ? ((f = ei()),
                                            (c = fa()) !== o
                                              ? (i = a = [a, s, f, c])
                                              : ((zo = i), (i = o)))
                                          : ((zo = i), (i = o));
                                      i !== o;

                                    )
                                      u.push(i),
                                        (i = zo),
                                        (a = ei()),
                                        (s = pi()) !== o
                                          ? ((f = ei()),
                                            (c = fa()) !== o
                                              ? (i = a = [a, s, f, c])
                                              : ((zo = i), (i = o)))
                                          : ((zo = i), (i = o));
                                    r = _u(e, u);
                                  } else (zo = r), (r = o);
                                else (zo = r), (r = o);
                              else (zo = r), (r = o);
                              return r;
                            })()),
                            s === o && (s = null),
                            ei(),
                            (f = (function () {
                              var r, n, e, u, i, a, s;
                              if (
                                ((r = zo),
                                (n = (function () {
                                  var r, n, e, u;
                                  (r = zo),
                                    (n = t.substr(zo, 6)),
                                    n.toLowerCase() === ir
                                      ? (zo += 6)
                                      : ((n = o), 0 === qo && ri(gt));
                                  n !== o
                                    ? ((e = zo),
                                      qo++,
                                      (u = li()),
                                      qo--,
                                      u === o
                                        ? (e = void 0)
                                        : ((zo = e), (e = o)),
                                      e !== o
                                        ? (r = n = [n, e])
                                        : ((zo = r), (r = o)))
                                    : ((zo = r), (r = o));
                                  return r;
                                })()),
                                n !== o)
                              ) {
                                if (
                                  (ei(),
                                  (e = zo),
                                  (u = []),
                                  (i = zo),
                                  (a = zo),
                                  qo++,
                                  (s = ca()),
                                  qo--,
                                  s === o ? (a = void 0) : ((zo = a), (a = o)),
                                  a !== o
                                    ? (t.length > zo
                                        ? ((s = t.charAt(zo)), zo++)
                                        : ((s = o), 0 === qo && ri(pn)),
                                      s !== o
                                        ? (i = a = [a, s])
                                        : ((zo = i), (i = o)))
                                    : ((zo = i), (i = o)),
                                  i !== o)
                                )
                                  for (; i !== o; )
                                    u.push(i),
                                      (i = zo),
                                      (a = zo),
                                      qo++,
                                      (s = ca()),
                                      qo--,
                                      s === o
                                        ? (a = void 0)
                                        : ((zo = a), (a = o)),
                                      a !== o
                                        ? (t.length > zo
                                            ? ((s = t.charAt(zo)), zo++)
                                            : ((s = o), 0 === qo && ri(pn)),
                                          s !== o
                                            ? (i = a = [a, s])
                                            : ((zo = i), (i = o)))
                                        : ((zo = i), (i = o));
                                else u = o;
                                (e = u !== o ? t.substring(e, zo) : u) !== o
                                  ? (r = Uu(e))
                                  : ((zo = r), (r = o));
                              } else (zo = r), (r = o);
                              return r;
                            })()),
                            f === o && (f = null),
                            ei(),
                            (c = fi()) === o && (c = null),
                            ei(),
                            (l = Ai()) === o && (l = null),
                            (r = _e(e, u, i, a, s, f, c, l)))
                          : ((zo = r), (r = o)))
                      : ((zo = r), (r = o));
                  return r;
                })()),
                r === o &&
                  ((r = zo),
                  (n = zo),
                  40 === t.charCodeAt(zo)
                    ? ((e = T), zo++)
                    : ((e = o), 0 === qo && ri(Dn)),
                  e !== o
                    ? ((u = ei()),
                      (i = Oi()) !== o
                        ? ((a = ei()),
                          41 === t.charCodeAt(zo)
                            ? ((s = O), zo++)
                            : ((s = o), 0 === qo && ri(Pn)),
                          s !== o
                            ? (n = e = [e, u, i, a, s])
                            : ((zo = n), (n = o)))
                        : ((zo = n), (n = o)))
                    : ((zo = n), (n = o)),
                  n !== o && (n = Fe(n)),
                  (r = n)),
                r
              );
            }
            function xi() {
              var r, n;
              if (((r = []), (n = ui()) === o && (n = oi()), n !== o))
                for (; n !== o; ) r.push(n), (n = ui()) === o && (n = oi());
              else r = o;
              return r;
            }
            function Ri() {
              var r;
              return (
                42 === t.charCodeAt(zo)
                  ? ((r = S), zo++)
                  : ((r = o), 0 === qo && ri(Bn)),
                r
              );
            }
            function Ni() {
              var r, n, t, e, u, i, a;
              return (
                (r = zo),
                (n = zo),
                (t = Si()) !== o
                  ? ((e = ei()),
                    (u = Fi()) !== o
                      ? (n = t = [t, e, u])
                      : ((zo = n), (n = o)))
                  : ((zo = n), (n = o)),
                n === o && (n = null),
                (t = ei()),
                (e = Ri()) !== o ? (r = ke(n)) : ((zo = r), (r = o)),
                r === o &&
                  ((r = zo),
                  (n = zo),
                  (t = Si()) !== o
                    ? ((e = ei()),
                      (u = Fi()) !== o
                        ? ((i = ei()),
                          (a = Si()) !== o
                            ? (n = t = [t, e, u, i, a])
                            : ((zo = n), (n = o)))
                        : ((zo = n), (n = o)))
                    : ((zo = n), (n = o)),
                  n !== o
                    ? ((t = ei()),
                      (e = _i()) === o && (e = null),
                      (r = Be(n, e)))
                    : ((zo = r), (r = o)),
                  r === o &&
                    ((r = zo),
                    (n = Si()) !== o
                      ? ((t = ei()),
                        (e = _i()) === o && (e = null),
                        (r = He(n, e)))
                      : ((zo = r), (r = o)))),
                r
              );
            }
            function Si() {
              var r, n;
              return (
                (r = zo),
                (n = Ii()) !== o
                  ? ($e(n) ? o : void 0) !== o
                    ? (r = Ke(n))
                    : ((zo = r), (r = o))
                  : ((zo = r), (r = o)),
                r === o && ((r = zo), (n = Li()) !== o && (n = Ge(n)), (r = n)),
                r
              );
            }
            function Ii() {
              var r, n, t, e;
              if (((r = zo), (n = li()) !== o)) {
                for (t = [], e = ji(); e !== o; ) t.push(e), (e = ji());
                r = ze(n, t);
              } else (zo = r), (r = o);
              return r;
            }
            function ji() {
              var r;
              return (
                (r = t.charAt(zo)),
                an.test(r) ? zo++ : ((r = o), 0 === qo && ri(Hn)),
                r
              );
            }
            function Fi() {
              var r;
              return (
                46 === t.charCodeAt(zo)
                  ? ((r = I), zo++)
                  : ((r = o), 0 === qo && ri($n)),
                r
              );
            }
            function _i() {
              var r, n;
              return (
                (r = zo),
                Di() !== o && xi() !== o
                  ? ((n = (function () {
                      var r, n;
                      (r = zo),
                        (n = Ii()),
                        n !== o
                          ? (Ze(n) ? o : void 0) !== o
                            ? (r = qe(n))
                            : ((zo = r), (r = o))
                          : ((zo = r), (r = o));
                      r === o &&
                        ((r = zo), (n = Li()) !== o && (n = We(n)), (r = n));
                      return r;
                    })()),
                    n !== o ? (r = Je(n)) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r === o &&
                  ((r = zo),
                  Di() === o && null,
                  ei(),
                  (n = Si()) !== o ? (r = Ye(n)) : ((zo = r), (r = o))),
                r
              );
            }
            function Di() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 2)).toLowerCase() === j
                  ? (zo += 2)
                  : ((n = o), 0 === qo && ri(Kn)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Pi() {
              var r, n, e;
              return (
                (r = zo),
                (n = (function () {
                  var r, n, e, u;
                  (r = zo),
                    (n = t.substr(zo, 4)),
                    n.toLowerCase() === F
                      ? (zo += 4)
                      : ((n = o), 0 === qo && ri(Gn));
                  n !== o
                    ? ((e = zo),
                      qo++,
                      (u = li()),
                      qo--,
                      u === o ? (e = void 0) : ((zo = e), (e = o)),
                      e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                    : ((zo = r), (r = o));
                  return r;
                })()),
                n !== o
                  ? (ei(), (e = Ui()) !== o ? (r = Ve(e)) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Ui() {
              var r, n, t, e;
              if (((r = zo), (n = Mi()) !== o)) {
                for (t = [], e = Bi(); e !== o; ) t.push(e), (e = Bi());
                r = Qe(n, t);
              } else (zo = r), (r = o);
              return r;
            }
            function Mi() {
              var r, n, t;
              return (
                (r = zo),
                (n = ki()) !== o
                  ? (ei(), (t = _i()) === o && (t = null), (r = Xe(n, t)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function ki() {
              var r, n, t, e, u, i, a;
              return (
                (r = zo),
                (n = Si()) !== o
                  ? ((t = zo),
                    (e = ei()),
                    (u = Fi()) !== o
                      ? ((i = ei()),
                        (a = Si()) !== o
                          ? (t = e = [e, u, i, a])
                          : ((zo = t), (t = o)))
                      : ((zo = t), (t = o)),
                    t === o && (t = null),
                    (r = ru(n, t)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Bi() {
              var r, n, e;
              return (
                (r = zo),
                ei(),
                (n = pi()) !== o
                  ? (ei(), (e = Mi()) !== o ? (r = nu(e)) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r === o &&
                  ((r = zo),
                  ei(),
                  (n = (function () {
                    var r, n, e, u;
                    (r = zo),
                      (n = (function () {
                        var r, n, e;
                        (r = zo),
                          (n = (function () {
                            var r, n, e, u;
                            (r = zo),
                              (n = t.substr(zo, 4)),
                              n.toLowerCase() === _
                                ? (zo += 4)
                                : ((n = o), 0 === qo && ri(zn));
                            n !== o
                              ? ((e = zo),
                                qo++,
                                (u = li()),
                                qo--,
                                u === o ? (e = void 0) : ((zo = e), (e = o)),
                                e !== o
                                  ? (r = n = [n, e])
                                  : ((zo = r), (r = o)))
                              : ((zo = r), (r = o));
                            return r;
                          })()),
                          n !== o
                            ? ((e = ei()),
                              Hi() === o && null,
                              ei(),
                              $i() !== o ? (r = uu()) : ((zo = r), (r = o)))
                            : ((zo = r), (r = o));
                        r === o &&
                          ((r = zo),
                          (n = (function () {
                            var r, n, e, u;
                            (r = zo),
                              (n = t.substr(zo, 5)),
                              n.toLowerCase() === U
                                ? (zo += 5)
                                : ((n = o), 0 === qo && ri(Zn));
                            n !== o
                              ? ((e = zo),
                                qo++,
                                (u = li()),
                                qo--,
                                u === o ? (e = void 0) : ((zo = e), (e = o)),
                                e !== o
                                  ? (r = n = [n, e])
                                  : ((zo = r), (r = o)))
                              : ((zo = r), (r = o));
                            return r;
                          })()),
                          n !== o
                            ? ((e = ei()),
                              Hi() === o && null,
                              ei(),
                              $i() !== o ? (r = ou()) : ((zo = r), (r = o)))
                            : ((zo = r), (r = o)),
                          r === o &&
                            ((r = zo),
                            (n = zo),
                            (e = (function () {
                              var r, n, e, u;
                              (r = zo),
                                (n = t.substr(zo, 5)),
                                n.toLowerCase() === M
                                  ? (zo += 5)
                                  : ((n = o), 0 === qo && ri(qn));
                              n !== o
                                ? ((e = zo),
                                  qo++,
                                  (u = li()),
                                  qo--,
                                  u === o ? (e = void 0) : ((zo = e), (e = o)),
                                  e !== o
                                    ? (r = n = [n, e])
                                    : ((zo = r), (r = o)))
                                : ((zo = r), (r = o));
                              return r;
                            })()),
                            e !== o ? (n = e = [e, ei()]) : ((zo = n), (n = o)),
                            n === o && (n = null),
                            (e = $i()) !== o
                              ? (r = iu())
                              : ((zo = r), (r = o))));
                        return r;
                      })()),
                      n !== o
                        ? (ei(),
                          (e = Mi()) !== o
                            ? (ei(),
                              (u = (function () {
                                var r, n, e;
                                (r = zo),
                                  (n = (function () {
                                    var r, n, e, u;
                                    (r = zo),
                                      (n = t.substr(zo, 2)),
                                      n.toLowerCase() === k
                                        ? (zo += 2)
                                        : ((n = o), 0 === qo && ri(Wn));
                                    n !== o
                                      ? ((e = zo),
                                        qo++,
                                        (u = li()),
                                        qo--,
                                        u === o
                                          ? (e = void 0)
                                          : ((zo = e), (e = o)),
                                        e !== o
                                          ? (r = n = [n, e])
                                          : ((zo = r), (r = o)))
                                      : ((zo = r), (r = o));
                                    return r;
                                  })()),
                                  n !== o
                                    ? (ei(),
                                      (e = Ki()) !== o
                                        ? (r = au(e))
                                        : ((zo = r), (r = o)))
                                    : ((zo = r), (r = o));
                                return r;
                              })()),
                              u === o && (u = null),
                              (r = eu(n, e, u)))
                            : ((zo = r), (r = o)))
                        : ((zo = r), (r = o));
                    return r;
                  })()),
                  n !== o ? (r = tu(n)) : ((zo = r), (r = o))),
                r
              );
            }
            function Hi() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 5)).toLowerCase() === D
                  ? (zo += 5)
                  : ((n = o), 0 === qo && ri(Jn)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function $i() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 4)).toLowerCase() === P
                  ? (zo += 4)
                  : ((n = o), 0 === qo && ri(Yn)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Ki() {
              var r, n, t, e, u, i, a, s;
              if (((r = zo), (n = Gi()) !== o)) {
                for (
                  t = [],
                    e = zo,
                    u = ei(),
                    (i = Yi()) === o && (i = zi()) === o && (i = pi()),
                    i !== o
                      ? ((a = ei()),
                        (s = Gi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((zo = e), (e = o)))
                      : ((zo = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = zo),
                    (u = ei()),
                    (i = Yi()) === o && (i = zi()) === o && (i = pi()),
                    i !== o
                      ? ((a = ei()),
                        (s = Gi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((zo = e), (e = o)))
                      : ((zo = e), (e = o));
                r = su(n, t);
              } else (zo = r), (r = o);
              return r;
            }
            function Gi() {
              var r, n, t, e, u, i, a, s;
              if (((r = zo), (n = Ji()) !== o)) {
                for (
                  t = [],
                    e = zo,
                    (u = xi()) !== o && (i = zi()) !== o
                      ? ((a = ei()),
                        (s = Ji()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((zo = e), (e = o)))
                      : ((zo = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = zo),
                    (u = xi()) !== o && (i = zi()) !== o
                      ? ((a = ei()),
                        (s = Ji()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((zo = e), (e = o)))
                      : ((zo = e), (e = o));
                r = fu(n, t);
              } else (zo = r), (r = o);
              return r;
            }
            function zi() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 2)).toLowerCase() === B
                  ? (zo += 2)
                  : ((n = o), 0 === qo && ri(Vn)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = cu()) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Ji() {
              var r, n, t, e, u, i, a, s;
              if (((r = zo), (n = Zi()) !== o)) {
                for (
                  t = [],
                    e = zo,
                    (u = xi()) !== o && (i = Yi()) !== o
                      ? ((a = ei()),
                        (s = Zi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((zo = e), (e = o)))
                      : ((zo = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = zo),
                    (u = xi()) !== o && (i = Yi()) !== o
                      ? ((a = ei()),
                        (s = Zi()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((zo = e), (e = o)))
                      : ((zo = e), (e = o));
                r = lu(n, t);
              } else (zo = r), (r = o);
              return r;
            }
            function Yi() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 3)).toLowerCase() === H
                  ? (zo += 3)
                  : ((n = o), 0 === qo && ri(Qn)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = vu()) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Zi() {
              var r, n, e;
              return (
                (r = zo),
                (n = qi()) !== o
                  ? (ei(),
                    (e = (function () {
                      var r;
                      (r = (function () {
                        var r, n, t, e, u, i, a, s;
                        (r = zo),
                          (n = []),
                          (t = zo),
                          (e = ei()),
                          (u = na()) !== o
                            ? ((i = ei()),
                              (a = ta()),
                              (s = (s = Au(a)) ? o : void 0) !== o
                                ? (t = e = [e, u, i, a, s])
                                : ((zo = t), (t = o)))
                            : ((zo = t), (t = o));
                        if (t !== o)
                          for (; t !== o; )
                            n.push(t),
                              (t = zo),
                              (e = ei()),
                              (u = na()) !== o
                                ? ((i = ei()),
                                  (a = ta()),
                                  (s = (s = Au(a)) ? o : void 0) !== o
                                    ? (t = e = [e, u, i, a, s])
                                    : ((zo = t), (t = o)))
                                : ((zo = t), (t = o));
                        else n = o;
                        n !== o && (n = yu(n));
                        return (r = n), r;
                      })()),
                        r === o &&
                          ((r = (function () {
                            var r, n, e, u, i, a, s, f, c;
                            if (
                              ((r = zo),
                              ei(),
                              (n = (function () {
                                var r, n, e, u;
                                (r = zo),
                                  (n = t.substr(zo, 2)),
                                  n.toLowerCase() === nr
                                    ? (zo += 2)
                                    : ((n = o), 0 === qo && ri(ht));
                                n !== o
                                  ? ((e = zo),
                                    qo++,
                                    (u = li()),
                                    qo--,
                                    u === o
                                      ? (e = void 0)
                                      : ((zo = e), (e = o)),
                                    e !== o ? (r = xu()) : ((zo = r), (r = o)))
                                  : ((zo = r), (r = o));
                                return r;
                              })()),
                              n !== o)
                            )
                              if ((ei(), ua() !== o))
                                if ((ei(), (e = ia()) !== o)) {
                                  for (
                                    u = [],
                                      i = zo,
                                      a = ei(),
                                      (s = pi()) !== o
                                        ? ((f = ei()),
                                          (c = ia()) !== o
                                            ? (i = a = [a, s, f, c])
                                            : ((zo = i), (i = o)))
                                        : ((zo = i), (i = o));
                                    i !== o;

                                  )
                                    u.push(i),
                                      (i = zo),
                                      (a = ei()),
                                      (s = pi()) !== o
                                        ? ((f = ei()),
                                          (c = ia()) !== o
                                            ? (i = a = [a, s, f, c])
                                            : ((zo = i), (i = o)))
                                        : ((zo = i), (i = o));
                                  (i = ei()),
                                    (a = oa()) !== o
                                      ? (r = Ou(e, u))
                                      : ((zo = r), (r = o));
                                } else (zo = r), (r = o);
                              else (zo = r), (r = o);
                            else (zo = r), (r = o);
                            return r;
                          })()),
                          r === o &&
                            ((r = (function () {
                              var r, n, e, u;
                              (r = zo),
                                ei(),
                                (n = (function () {
                                  var r, n, e, u;
                                  (r = zo),
                                    (n = t.substr(zo, 7)),
                                    n.toLowerCase() === tr
                                      ? (zo += 7)
                                      : ((n = o), 0 === qo && ri(dt));
                                  n !== o
                                    ? ((e = zo),
                                      qo++,
                                      (u = li()),
                                      qo--,
                                      u === o
                                        ? (e = void 0)
                                        : ((zo = e), (e = o)),
                                      e !== o
                                        ? (r = Nu())
                                        : ((zo = r), (r = o)))
                                    : ((zo = r), (r = o));
                                  return r;
                                })()),
                                n !== o
                                  ? (ei(),
                                    (e = ia()) !== o && xi() !== o && Yi() !== o
                                      ? (ei(),
                                        (u = ia()) !== o
                                          ? (r = Ru(e, u))
                                          : ((zo = r), (r = o)))
                                      : ((zo = r), (r = o)))
                                  : ((zo = r), (r = o));
                              return r;
                            })()),
                            r === o &&
                              ((r = (function () {
                                var r, n, e, u;
                                (r = zo),
                                  ei(),
                                  (n = (function () {
                                    var r, n, e, u;
                                    (r = zo),
                                      (n = t.substr(zo, 2)),
                                      n.toLowerCase() === er
                                        ? (zo += 2)
                                        : ((n = o), 0 === qo && ri(Ct));
                                    n !== o
                                      ? ((e = zo),
                                        qo++,
                                        (u = li()),
                                        qo--,
                                        u === o
                                          ? (e = void 0)
                                          : ((zo = e), (e = o)),
                                        e !== o
                                          ? (r = Iu())
                                          : ((zo = r), (r = o)))
                                      : ((zo = r), (r = o));
                                    return r;
                                  })()),
                                  n !== o
                                    ? (ei(),
                                      (e = zo),
                                      (u = Xi()) !== o
                                        ? (e = u = [u, ei()])
                                        : ((zo = e), (e = o)),
                                      e === o && (e = null),
                                      (u = (function () {
                                        var r;
                                        (r = (function () {
                                          var r, n;
                                          (r = zo),
                                            (n = Qi()),
                                            n !== o && (n = ju());
                                          return (r = n), r;
                                        })()),
                                          r === o && (r = ia());
                                        return r;
                                      })()),
                                      u !== o
                                        ? (r = Su(e, u))
                                        : ((zo = r), (r = o)))
                                    : ((zo = r), (r = o));
                                return r;
                              })()),
                              r === o &&
                                (r = (function () {
                                  var r, n, t;
                                  (r = zo),
                                    (n = (function () {
                                      var r, n, t, e, u;
                                      (r = zo),
                                        (n = zo),
                                        (t = Xi()),
                                        t !== o
                                          ? ((e = ei()),
                                            (u = ra()) !== o
                                              ? (n = t = [t, e, u])
                                              : ((zo = n), (n = o)))
                                          : ((zo = n), (n = o));
                                      n !== o && (n = gu(n));
                                      (r = n), r === o && (r = ra());
                                      return r;
                                    })()),
                                    n !== o
                                      ? (ei(),
                                        (t = Wi()) !== o
                                          ? (r = du(n, t))
                                          : ((zo = r), (r = o)))
                                      : ((zo = r), (r = o));
                                  return r;
                                })()))));
                      return r;
                    })()),
                    e === o && (e = null),
                    (r = pu(n, e)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function qi() {
              var n;
              return (n = ki()) !== o && (n = hu(n)), n;
            }
            function Wi() {
              var r;
              return (
                (r = Ei()) === o &&
                  (r = (function () {
                    var r, n;
                    (r = zo),
                      (n = (function () {
                        var r, n, e, u;
                        (r = zo),
                          (n = t.substr(zo, 4)).toLowerCase() === $
                            ? (zo += 4)
                            : ((n = o), 0 === qo && ri(Xn));
                        n !== o
                          ? ((e = zo),
                            qo++,
                            (u = li()),
                            qo--,
                            u === o ? (e = void 0) : ((zo = e), (e = o)),
                            e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                          : ((zo = r), (r = o));
                        return r;
                      })()),
                      n !== o && (n = Cu());
                    (r = n),
                      r === o &&
                        ((r = zo),
                        (n = (function () {
                          var r, n, e, u;
                          (r = zo),
                            (n = t.substr(zo, 5)),
                            n.toLowerCase() === K
                              ? (zo += 5)
                              : ((n = o), 0 === qo && ri(rt));
                          n !== o
                            ? ((e = zo),
                              qo++,
                              (u = li()),
                              qo--,
                              u === o ? (e = void 0) : ((zo = e), (e = o)),
                              e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                            : ((zo = r), (r = o));
                          return r;
                        })()),
                        n !== o && (n = bu()),
                        (r = n));
                    return r;
                  })()) === o &&
                  (r = Vi()),
                r
              );
            }
            function Vi() {
              var n;
              return (n = Qi()) !== o && (n = Lu()), n;
            }
            function Qi() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 4)).toLowerCase() === G
                  ? (zo += 4)
                  : ((n = o), 0 === qo && ri(nt)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Xi() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 3)).toLowerCase() === z
                  ? (zo += 3)
                  : ((n = o), 0 === qo && ri(tt)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = wu()) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function ra() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 4)).toLowerCase() === J
                  ? (zo += 4)
                  : ((n = o), 0 === qo && ri(et)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = mu()) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function na() {
              var r;
              return (
                t.substr(zo, 2) === Y
                  ? ((r = Y), (zo += 2))
                  : ((r = o), 0 === qo && ri(ut)),
                r === o &&
                  (62 === t.charCodeAt(zo)
                    ? ((r = Z), zo++)
                    : ((r = o), 0 === qo && ri(ot)),
                  r === o &&
                    (t.substr(zo, 2) === q
                      ? ((r = q), (zo += 2))
                      : ((r = o), 0 === qo && ri(it)),
                    r === o &&
                      (t.substr(zo, 2) === W
                        ? ((r = W), (zo += 2))
                        : ((r = o), 0 === qo && ri(at)),
                      r === o &&
                        (60 === t.charCodeAt(zo)
                          ? ((r = V), zo++)
                          : ((r = o), 0 === qo && ri(st)),
                        r === o &&
                          (t.substr(zo, 2) === Q
                            ? ((r = Q), (zo += 2))
                            : ((r = o), 0 === qo && ri(ft)),
                          r === o &&
                            (61 === t.charCodeAt(zo)
                              ? ((r = X), zo++)
                              : ((r = o), 0 === qo && ri(ct)),
                            r === o &&
                              (t.substr(zo, 2) === rr
                                ? ((r = rr), (zo += 2))
                                : ((r = o), 0 === qo && ri(lt))))))))),
                r
              );
            }
            function ta() {
              var n, t, e, u;
              return (
                (n = ea()),
                (t = zo),
                (e = ei()),
                (u = Fi()) !== o
                  ? (t = e = [e, u, ei(), ea()])
                  : ((zo = t), (t = o)),
                t === o && (t = null),
                Eu(n, t)
              );
            }
            function ea() {
              var n, e, u;
              for (
                n = t.charAt(zo),
                  sn.test(n) ? zo++ : ((n = o), 0 === qo && ri(vt)),
                  n === o && (n = null),
                  e = [],
                  u = ji();
                u !== o;

              )
                e.push(u), (u = ji());
              return (
                (u = t.charAt(zo)),
                fn.test(u) ? zo++ : ((u = o), 0 === qo && ri(pt)),
                u === o && (u = null),
                Tu(n, e, u)
              );
            }
            function ua() {
              var r;
              return (
                40 === t.charCodeAt(zo)
                  ? ((r = T), zo++)
                  : ((r = o), 0 === qo && ri(Dn)),
                r
              );
            }
            function oa() {
              var r;
              return (
                41 === t.charCodeAt(zo)
                  ? ((r = O), zo++)
                  : ((r = o), 0 === qo && ri(Pn)),
                r
              );
            }
            function ia() {
              var r;
              return (r = Wi()) === o && (r = aa()) === o && (r = ta()), r;
            }
            function aa() {
              var r;
              return (r = gi()) === o && (r = wi()) === o && (r = mi()), r;
            }
            function sa() {
              var r, n, e;
              return (
                (r = zo),
                (n = (function () {
                  var r, n, e, u;
                  (r = zo),
                    (n = t.substr(zo, 5)),
                    n.toLowerCase() === ur
                      ? (zo += 5)
                      : ((n = o), 0 === qo && ri(bt));
                  n !== o
                    ? ((e = zo),
                      qo++,
                      (u = li()),
                      qo--,
                      u === o ? (e = void 0) : ((zo = e), (e = o)),
                      e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                    : ((zo = r), (r = o));
                  return r;
                })()),
                n !== o
                  ? (ei(), (e = Ki()) !== o ? (r = Fu(e)) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function fa() {
              var r, n, t;
              return (
                (r = zo),
                (n = Si()) !== o
                  ? (ei(),
                    Fi() !== o
                      ? (ei(),
                        (t = di()) !== o ? (r = Du(n, t)) : ((zo = r), (r = o)))
                      : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r === o && ((r = zo), (n = di()) !== o && (n = Pu(n)), (r = n)),
                r
              );
            }
            function ca() {
              var r, n, t, e, u;
              return (
                (r = zo),
                (n = ei()),
                (t = ci()) !== o
                  ? ((e = ei()),
                    (u = vi()) !== o
                      ? (r = n = [n, t, e, u])
                      : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r === o &&
                  ((r = zo),
                  (n = ei()),
                  (t = yi()) !== o ? (r = n = [n, t]) : ((zo = r), (r = o)),
                  r === o &&
                    ((r = zo),
                    (n = ei()),
                    (t = oa()) !== o ? (r = n = [n, t]) : ((zo = r), (r = o)))),
                r
              );
            }
            function la() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 4)).toLowerCase() === sr
                  ? (zo += 4)
                  : ((n = o), 0 === qo && ri(mt)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function va() {
              var r, n;
              return (
                (r = zo),
                (n = (function () {
                  var r, n, e, u;
                  (r = zo),
                    (n = t.substr(zo, 6)),
                    n.toLowerCase() === fr
                      ? (zo += 6)
                      : ((n = o), 0 === qo && ri(At));
                  n !== o
                    ? ((e = zo),
                      qo++,
                      (u = li()),
                      qo--,
                      u === o ? (e = void 0) : ((zo = e), (e = o)),
                      e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                    : ((zo = r), (r = o));
                  return r;
                })()),
                n !== o && (n = Bu()),
                (r = n) === o &&
                  ((r = zo),
                  (n = (function () {
                    var r, n, e, u;
                    (r = zo),
                      (n = t.substr(zo, 7)),
                      n.toLowerCase() === cr
                        ? (zo += 7)
                        : ((n = o), 0 === qo && ri(yt));
                    n !== o
                      ? ((e = zo),
                        qo++,
                        (u = li()),
                        qo--,
                        u === o ? (e = void 0) : ((zo = e), (e = o)),
                        e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                      : ((zo = r), (r = o));
                    return r;
                  })()),
                  n !== o && (n = Hu()),
                  (r = n)),
                r
              );
            }
            function pa() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 6)).toLowerCase() === lr
                  ? (zo += 6)
                  : ((n = o), 0 === qo && ri(Et)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function ha() {
              var r, n;
              return (
                (r = zo),
                ua() !== o
                  ? (ei(),
                    (n = (function () {
                      var r, n, t, e, u, i, a, s;
                      if (((r = zo), (n = Gi()), n !== o)) {
                        for (
                          t = [],
                            e = zo,
                            u = ei(),
                            (i = pi()) !== o
                              ? ((a = ei()),
                                (s = Gi()) !== o
                                  ? (e = u = [u, i, a, s])
                                  : ((zo = e), (e = o)))
                              : ((zo = e), (e = o));
                          e !== o;

                        )
                          t.push(e),
                            (e = zo),
                            (u = ei()),
                            (i = pi()) !== o
                              ? ((a = ei()),
                                (s = Gi()) !== o
                                  ? (e = u = [u, i, a, s])
                                  : ((zo = e), (e = o)))
                              : ((zo = e), (e = o));
                        r = zu(n, t);
                      } else (zo = r), (r = o);
                      return r;
                    })()),
                    n !== o
                      ? (ei(), oa() !== o ? (r = Gu(n)) : ((zo = r), (r = o)))
                      : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function da() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 3)).toLowerCase() === vr
                  ? (zo += 3)
                  : ((n = o), 0 === qo && ri(Tt)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = Yu()) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Ca() {
              var r, n, t, e, u, i, a, s;
              if (((r = zo), (n = ba()) !== o)) {
                for (
                  t = [],
                    e = zo,
                    u = ei(),
                    (i = pi()) !== o
                      ? ((a = ei()),
                        (s = ba()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((zo = e), (e = o)))
                      : ((zo = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = zo),
                    (u = ei()),
                    (i = pi()) !== o
                      ? ((a = ei()),
                        (s = ba()) !== o
                          ? (e = u = [u, i, a, s])
                          : ((zo = e), (e = o)))
                      : ((zo = e), (e = o));
                r = Zu(n, t);
              } else (zo = r), (r = o);
              return r;
            }
            function ba() {
              var r, n, e, u, i, a, s, f;
              return (
                (r = zo),
                (n = zo),
                (e = Si()) !== o
                  ? ((u = ei()),
                    (i = Fi()) !== o
                      ? (n = e = [e, u, i])
                      : ((zo = n), (n = o)))
                  : ((zo = n), (n = o)),
                n === o && (n = null),
                (e = ei()),
                (u = La()) !== o
                  ? ((i = ei()),
                    61 === t.charCodeAt(zo)
                      ? ((a = X), zo++)
                      : ((a = o), 0 === qo && ri(ct)),
                    a !== o
                      ? (ei(),
                        (s = qi()) !== o
                          ? (r = qu(n, u, s))
                          : ((zo = r), (r = o)))
                      : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r === o &&
                  ((r = zo),
                  (n = zo),
                  (e = Si()) !== o
                    ? ((u = ei()),
                      (i = Fi()) !== o
                        ? (n = e = [e, u, i])
                        : ((zo = n), (n = o)))
                    : ((zo = n), (n = o)),
                  n === o && (n = null),
                  (e = ei()),
                  (u = La()) !== o
                    ? ((i = ei()),
                      61 === t.charCodeAt(zo)
                        ? ((a = X), zo++)
                        : ((a = o), 0 === qo && ri(ct)),
                      a !== o
                        ? (ei(),
                          (s = pa()) !== o
                            ? (ei(),
                              ua() !== o
                                ? (ei(),
                                  (f = fa()) !== o
                                    ? (ei(),
                                      oa() !== o
                                        ? (r = Wu(n, u, f))
                                        : ((zo = r), (r = o)))
                                    : ((zo = r), (r = o)))
                                : ((zo = r), (r = o)))
                            : ((zo = r), (r = o)))
                        : ((zo = r), (r = o)))
                    : ((zo = r), (r = o))),
                r
              );
            }
            function La() {
              var r, n;
              return (
                (r = zo),
                (n = Ci()) !== o && (n = Vu(n)),
                (r = n) === o && (r = Li()),
                r
              );
            }
            function ga() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 4)).toLowerCase() === hr
                  ? (zo += 4)
                  : ((n = o), 0 === qo && ri(xt)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = ro()) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function wa() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 5)).toLowerCase() === dr
                  ? (zo += 5)
                  : ((n = o), 0 === qo && ri(Rt)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = no()) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function ma() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 8)).toLowerCase() === Cr
                  ? (zo += 8)
                  : ((n = o), 0 === qo && ri(Nt)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = eo()) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Aa() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 6)).toLowerCase() === br
                  ? (zo += 6)
                  : ((n = o), 0 === qo && ri(St)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function ya() {
              var r, n, e, u, i;
              return (
                (r = zo),
                (n = Ea()) === o && (n = null),
                ei(),
                (e = (function () {
                  var r, n, e;
                  (r = zo),
                    (n = t.substr(zo, 9)),
                    n.toLowerCase() === mr
                      ? (zo += 9)
                      : ((n = o), 0 === qo && ri(_t));
                  n !== o
                    ? (ei(),
                      (e = t.substr(zo, 3)).toLowerCase() === vr
                        ? (zo += 3)
                        : ((e = o), 0 === qo && ri(Tt)),
                      e !== o ? (r = co()) : ((zo = r), (r = o)))
                    : ((zo = r), (r = o));
                  return r;
                })()),
                e === o &&
                  ((e = t.substr(zo, 7)).toLowerCase() === Lr
                    ? (zo += 7)
                    : ((e = o), 0 === qo && ri(It)),
                  e === o &&
                    ((e = t.substr(zo, 7)).toLowerCase() === gr
                      ? (zo += 7)
                      : ((e = o), 0 === qo && ri(jt)))),
                e !== o
                  ? (ei(),
                    (u = (function () {
                      var r;
                      61 === t.charCodeAt(zo)
                        ? ((r = X), zo++)
                        : ((r = o), 0 === qo && ri(ct));
                      return r;
                    })()),
                    u === o && (u = null),
                    ei(),
                    (i = (function () {
                      var r;
                      (r = (function () {
                        var r, n;
                        (r = zo), (n = Ii()), n !== o && (n = vo(n));
                        return (r = n), r;
                      })()),
                        r === o && (r = aa());
                      return r;
                    })()),
                    i !== o ? (r = fo(n, e, u, i)) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Ea() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 7)).toLowerCase() === wr
                  ? (zo += 7)
                  : ((n = o), 0 === qo && ri(Ft)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Ta() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = La()) !== o
                  ? (ei(),
                    (e = (function () {
                      var r, n;
                      (r = (function () {
                        var r;
                        (r = t.substr(zo, 6)),
                          r.toLowerCase() === Sr
                            ? (zo += 6)
                            : ((r = o), 0 === qo && ri(Gt));
                        r === o &&
                          ((r = t.substr(zo, 6)).toLowerCase() === Ir
                            ? (zo += 6)
                            : ((r = o), 0 === qo && ri(zt)),
                          r === o &&
                            ((r = t.substr(zo, 7)).toLowerCase() === jr
                              ? (zo += 7)
                              : ((r = o), 0 === qo && ri(Jt)),
                            r === o &&
                              ((r = t.substr(zo, 9)).toLowerCase() === Fr
                                ? (zo += 9)
                                : ((r = o), 0 === qo && ri(Yt)),
                              r === o &&
                                ((r = t.substr(zo, 4)).toLowerCase() === G
                                  ? (zo += 4)
                                  : ((r = o), 0 === qo && ri(Zt)),
                                r === o &&
                                  ((r = t.substr(zo, 6)).toLowerCase() === _r
                                    ? (zo += 6)
                                    : ((r = o), 0 === qo && ri(qt)),
                                  r === o &&
                                    ((r = t.substr(zo, 6)).toLowerCase() === Dr
                                      ? (zo += 6)
                                      : ((r = o), 0 === qo && ri(Wt))))))));
                        return r;
                      })()),
                        r === o &&
                          ((r = zo),
                          (n = t.substr(zo, 6)).toLowerCase() === Ar
                            ? (zo += 6)
                            : ((n = o), 0 === qo && ri(Dt)),
                          n !== o && (n = po(n)),
                          (r = n) === o &&
                            ((r = zo),
                            (n = t.substr(zo, 5)).toLowerCase() === yr
                              ? (zo += 5)
                              : ((n = o), 0 === qo && ri(Pt)),
                            n !== o && (n = ho(n)),
                            (r = n) === o &&
                              ((r = zo),
                              (n = t.substr(zo, 4)).toLowerCase() === Er
                                ? (zo += 4)
                                : ((n = o), 0 === qo && ri(Ut)),
                              n !== o && (n = Co(n)),
                              (r = n) === o &&
                                ((r = (function () {
                                  var r, n;
                                  (r = zo),
                                    (n = t.substr(zo, 4)),
                                    n.toLowerCase() === Pr
                                      ? (zo += 4)
                                      : ((n = o), 0 === qo && ri(Vt));
                                  n !== o && (n = Eo());
                                  return (r = n), r;
                                })()),
                                r === o &&
                                  ((r = zo),
                                  (n = t.substr(zo, 4)).toLowerCase() === Tr
                                    ? (zo += 4)
                                    : ((n = o), 0 === qo && ri(Mt)),
                                  n !== o && (n = bo(n)),
                                  (r = n) === o &&
                                    ((r = zo),
                                    (n = t.substr(zo, 11)).toLowerCase() === Or
                                      ? (zo += 11)
                                      : ((n = o), 0 === qo && ri(kt)),
                                    n !== o && (n = Lo(n)),
                                    (r = n) === o &&
                                      ((r = zo),
                                      (n = t.substr(zo, 10)).toLowerCase() ===
                                      xr
                                        ? (zo += 10)
                                        : ((n = o), 0 === qo && ri(Bt)),
                                      n !== o && (n = go(n)),
                                      (r = n) === o &&
                                        ((r = zo),
                                        (n = t.substr(zo, 8)).toLowerCase() ===
                                        Rr
                                          ? (zo += 8)
                                          : ((n = o), 0 === qo && ri(Ht)),
                                        n !== o && (n = wo(n)),
                                        (r = n) === o &&
                                          ((r = zo),
                                          (n = t.substr(
                                            zo,
                                            3
                                          )).toLowerCase() === Nr
                                            ? (zo += 3)
                                            : ((n = o), 0 === qo && ri($t)),
                                          n !== o && (n = mo(n)),
                                          (r = n) === o &&
                                            ((r = zo),
                                            (n = t.substr(
                                              zo,
                                              3
                                            )).toLowerCase() === vr
                                              ? (zo += 3)
                                              : ((n = o), 0 === qo && ri(Kt)),
                                            n !== o && (n = Ao(n)),
                                            (r = n)))))))))));
                      return r;
                    })()),
                    e === o && (e = null),
                    ei(),
                    (u = (function () {
                      var r, n, t, e, u, i;
                      if (((r = zo), (n = Oa()), n !== o)) {
                        for (
                          ei(),
                            t = [],
                            e = zo,
                            u = ei(),
                            (i = Oa()) !== o
                              ? (e = u = [u, i])
                              : ((zo = e), (e = o));
                          e !== o;

                        )
                          t.push(e),
                            (e = zo),
                            (u = ei()),
                            (i = Oa()) !== o
                              ? (e = u = [u, i])
                              : ((zo = e), (e = o));
                        r = yo(n, t);
                      } else (zo = r), (r = o);
                      return r;
                    })()),
                    u === o && (u = null),
                    (r = lo(n, e, u)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Oa() {
              var r, n, e;
              return (
                (r = zo),
                (n = (function () {
                  var r, n;
                  (r = zo),
                    (n = (function () {
                      var r, n, e, u;
                      (r = zo),
                        (n = t.substr(zo, 8)),
                        n.toLowerCase() === $r
                          ? (zo += 8)
                          : ((n = o), 0 === qo && ri(ee));
                      n !== o
                        ? ((e = zo),
                          qo++,
                          (u = li()),
                          qo--,
                          u === o ? (e = void 0) : ((zo = e), (e = o)),
                          e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                        : ((zo = r), (r = o));
                      return r;
                    })()),
                    n !== o && (n = So());
                  return (r = n), r;
                })()),
                n === o && (n = Vi()),
                n !== o && (n = To(n)),
                (r = n) === o &&
                  ((r = zo),
                  (n = (function () {
                    var r, n, t;
                    (r = zo),
                      (n = Ea()),
                      n !== o
                        ? (ei(),
                          (t = Gi()) !== o ? (r = Io(t)) : ((zo = r), (r = o)))
                        : ((zo = r), (r = o));
                    return r;
                  })()),
                  n !== o && (n = Oo(n)),
                  (r = n) === o &&
                    ((r = zo),
                    (n = t.substr(zo, 14)).toLowerCase() === Ur
                      ? (zo += 14)
                      : ((n = o), 0 === qo && ri(Qt)),
                    n === o &&
                      ((n = t.substr(zo, 13)).toLowerCase() === Mr
                        ? (zo += 13)
                        : ((n = o), 0 === qo && ri(Xt))),
                    n !== o && (n = xo(n)),
                    (r = n) === o &&
                      ((r = zo),
                      (n = t.substr(zo, 6)).toLowerCase() === kr
                        ? (zo += 6)
                        : ((n = o), 0 === qo && ri(re)),
                      n !== o
                        ? (ei(),
                          (e = t.substr(zo, 3)).toLowerCase() === Br
                            ? (zo += 3)
                            : ((e = o), 0 === qo && ri(ne)),
                          e === o && (e = null),
                          (r = Ro(e)))
                        : ((zo = r), (r = o)),
                      r === o &&
                        ((r = zo),
                        (n = t.substr(zo, 7)).toLowerCase() === Hr
                          ? (zo += 7)
                          : ((n = o), 0 === qo && ri(te)),
                        n === o && (n = null),
                        ei(),
                        (e = t.substr(zo, 3)).toLowerCase() === Br
                          ? (zo += 3)
                          : ((e = o), 0 === qo && ri(ne)),
                        e !== o ? (r = No(n)) : ((zo = r), (r = o)))))),
                r
              );
            }
            function xa() {
              var r;
              return (
                (r = (function () {
                  var r, n, e, u;
                  (r = zo),
                    (n = (function () {
                      var r, n, e, u;
                      (r = zo),
                        (n = t.substr(zo, 3)).toLowerCase() === Gr
                          ? (zo += 3)
                          : ((n = o), 0 === qo && ri(oe));
                      n !== o
                        ? ((e = zo),
                          qo++,
                          (u = li()),
                          qo--,
                          u === o ? (e = void 0) : ((zo = e), (e = o)),
                          e !== o ? (r = Do()) : ((zo = r), (r = o)))
                        : ((zo = r), (r = o));
                      return r;
                    })()),
                    n !== o
                      ? (ei(),
                        (e = Ra()) === o && (e = null),
                        ei(),
                        (u = Ta()) !== o ? (r = _o(e, u)) : ((zo = r), (r = o)))
                      : ((zo = r), (r = o));
                  return r;
                })()) === o &&
                  (r = (function () {
                    var r, n, t;
                    (r = zo),
                      ga() !== o
                        ? (ei(),
                          (n = Ra()) === o && (n = null),
                          ei(),
                          (t = fa()) !== o
                            ? (r = Uo(n, t))
                            : ((zo = r), (r = o)))
                        : ((zo = r), (r = o));
                    return r;
                  })()) === o &&
                  (r = (function () {
                    var r, n, e, u;
                    (r = zo),
                      (n = (function () {
                        var r, n, e, u;
                        (r = zo),
                          (n = t.substr(zo, 6)).toLowerCase() === Jr
                            ? (zo += 6)
                            : ((n = o), 0 === qo && ri(ae));
                        n !== o
                          ? ((e = zo),
                            qo++,
                            (u = li()),
                            qo--,
                            u === o ? (e = void 0) : ((zo = e), (e = o)),
                            e !== o ? (r = ko()) : ((zo = r), (r = o)))
                          : ((zo = r), (r = o));
                        return r;
                      })()),
                      n !== o
                        ? (ei(),
                          (e = Ra()) === o && (e = null),
                          ei(),
                          (u = Ta()) !== o
                            ? (ei(), Na() === o && null, (r = Mo(e, u)))
                            : ((zo = r), (r = o)))
                        : ((zo = r), (r = o));
                    return r;
                  })()) === o &&
                  (r = (function () {
                    var r, n, e, u, i;
                    (r = zo),
                      (n = t.substr(zo, 6)).toLowerCase() === Yr
                        ? (zo += 6)
                        : ((n = o), 0 === qo && ri(se));
                    n !== o
                      ? (ei(),
                        (e = Ra()) === o && (e = null),
                        ei(),
                        (u = fa()) !== o
                          ? (ei(),
                            (i = Ta()) !== o
                              ? (ei(), Na() === o && null, (r = Bo(e, u, i)))
                              : ((zo = r), (r = o)))
                          : ((zo = r), (r = o)))
                      : ((zo = r), (r = o));
                    return r;
                  })()),
                r
              );
            }
            function Ra() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = t.substr(zo, 6)).toLowerCase() === zr
                  ? (zo += 6)
                  : ((n = o), 0 === qo && ri(ie)),
                n !== o
                  ? ((e = zo),
                    qo++,
                    (u = li()),
                    qo--,
                    u === o ? (e = void 0) : ((zo = e), (e = o)),
                    e !== o ? (r = Po()) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Na() {
              var r, n, e;
              return (
                (r = zo),
                (n = t.substr(zo, 5)).toLowerCase() === Zr
                  ? (zo += 5)
                  : ((n = o), 0 === qo && ri(fe)),
                n === o &&
                  ((n = t.substr(zo, 5)).toLowerCase() === qr
                    ? (zo += 5)
                    : ((n = o), 0 === qo && ri(ce))),
                n !== o
                  ? (ei(),
                    (e = fa()) !== o ? (r = Ho(n, e)) : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            function Sa() {
              var r, n, e, u;
              return (
                (r = zo),
                (n = ki()) !== o
                  ? (ei(),
                    (e = (function () {
                      var r, n, e, u;
                      (r = zo),
                        (n = t.substr(zo, 2)),
                        n.toLowerCase() === Vr
                          ? (zo += 2)
                          : ((n = o), 0 === qo && ri(ve));
                      n !== o
                        ? ((e = zo),
                          qo++,
                          (u = li()),
                          qo--,
                          u === o ? (e = void 0) : ((zo = e), (e = o)),
                          e !== o ? (r = n = [n, e]) : ((zo = r), (r = o)))
                        : ((zo = r), (r = o));
                      return r;
                    })()),
                    e !== o
                      ? (ei(),
                        (u = ki()) !== o ? (r = Go(n, u)) : ((zo = r), (r = o)))
                      : ((zo = r), (r = o)))
                  : ((zo = r), (r = o)),
                r
              );
            }
            var Ia = {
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
            function ja(n) {
              return r[n] || void 0;
            }
            if (
              ('init config' === t && (r = e),
              (exports.config = function () {
                return r;
              }),
              (exports.getConfigValue = ja),
              (u = s()),
              e.peg$library)
            )
              return {
                peg$result: u,
                peg$currPos: zo,
                peg$FAILED: o,
                peg$maxFailExpected: Zo,
                peg$maxFailPos: Yo
              };
            if (u !== o && zo === t.length) return u;
            throw (
              (u !== o && zo < t.length && ri({ type: 'end' }),
              ni(
                Zo,
                Yo < t.length ? t.charAt(Yo) : null,
                Yo < t.length ? Xo(Yo, Yo + 1) : Xo(Yo, Yo)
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

  var parserRuntime = parser;
  var Parser = /*#__PURE__*/ (function () {
    function Parser() {
      _classCallCheck(this, Parser);
      parserRuntime.parse('init config');
    }
    return _createClass(Parser, [
      {
        key: 'parse',
        value: function parse(sql) {
          return parserRuntime.parse(sql);
        }
      },
      {
        key: 'config',
        value: function config(options) {
          parserRuntime.parse('init config', {
            options: options
          });
          return true;
        }
      },
      {
        key: 'getConfig',
        value: function getConfig() {
          var _parserRuntime$config;
          return (_parserRuntime$config = parserRuntime.config) === null ||
            _parserRuntime$config === void 0
            ? void 0
            : _parserRuntime$config.call(parserRuntime);
        }
      },
      {
        key: 'getConfigValue',
        value: function getConfigValue(key) {
          if (key === 'options') {
            var _parserRuntime$getCon;
            return (_parserRuntime$getCon = parserRuntime.getConfigValue) ===
              null || _parserRuntime$getCon === void 0
              ? void 0
              : _parserRuntime$getCon.call(parserRuntime, 'options');
          }
          return undefined;
        }
      }
    ]);
  })();

  exports['default'] = Parser;

  Object.defineProperty(exports, '__esModule', { value: true });

  return exports;
})({});

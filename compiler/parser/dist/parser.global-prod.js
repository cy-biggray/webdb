var parserSql = (function (r) {
  'use strict';
  var n =
    'undefined' != typeof globalThis
      ? globalThis
      : 'undefined' != typeof window
      ? window
      : 'undefined' != typeof global
      ? global
      : 'undefined' != typeof self
      ? self
      : {};
  function t(r) {
    return r &&
      r.__esModule &&
      Object.prototype.hasOwnProperty.call(r, 'default')
      ? r.default
      : r;
  }
  var e,
    u = { exports: {} };
  ((e = u).exports = function (r, n) {
    if (!(r instanceof n))
      throw new TypeError('Cannot call a class as a function');
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
  var o = t(u.exports),
    i = { exports: {} },
    a = { exports: {} },
    f = { exports: {} };
  !(function (r) {
    function n(t) {
      return (
        (r.exports = n =
          'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
            ? function (r) {
                return typeof r;
              }
            : function (r) {
                return r &&
                  'function' == typeof Symbol &&
                  r.constructor === Symbol &&
                  r !== Symbol.prototype
                  ? 'symbol'
                  : typeof r;
              }),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports),
        n(t)
      );
    }
    (r.exports = n),
      (r.exports.__esModule = !0),
      (r.exports.default = r.exports);
  })(f),
    t(f.exports);
  var s = { exports: {} };
  !(function (r) {
    var n = f.exports.default;
    (r.exports = function (r, t) {
      if ('object' != n(r) || !r) return r;
      var e = r[Symbol.toPrimitive];
      if (void 0 !== e) {
        var u = e.call(r, t || 'default');
        if ('object' != n(u)) return u;
        throw new TypeError('@@toPrimitive must return a primitive value.');
      }
      return ('string' === t ? String : Number)(r);
    }),
      (r.exports.__esModule = !0),
      (r.exports.default = r.exports);
  })(s),
    t(s.exports),
    (function (r) {
      var n = f.exports.default,
        t = s.exports;
      (r.exports = function (r) {
        var e = t(r, 'string');
        return 'symbol' == n(e) ? e : e + '';
      }),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports);
    })(a),
    t(a.exports),
    (function (r) {
      var n = a.exports;
      function t(r, t) {
        for (var e = 0; e < t.length; e++) {
          var u = t[e];
          (u.enumerable = u.enumerable || !1),
            (u.configurable = !0),
            'value' in u && (u.writable = !0),
            Object.defineProperty(r, n(u.key), u);
        }
      }
      (r.exports = function (r, n, e) {
        return (
          n && t(r.prototype, n),
          e && t(r, e),
          Object.defineProperty(r, 'prototype', { writable: !1 }),
          r
        );
      }),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports);
    })(i);
  var c = t(i.exports),
    l = {};
  !(function (r) {
    var t =
      (n && n.__assign) ||
      function () {
        return (
          (t =
            Object.assign ||
            function (r) {
              for (var n, t = 1, e = arguments.length; t < e; t++)
                for (var u in (n = arguments[t]))
                  Object.prototype.hasOwnProperty.call(n, u) && (r[u] = n[u]);
              return r;
            }),
          t.apply(this, arguments)
        );
      };
    Object.defineProperty(r, '__esModule', { value: !0 }),
      (r.PeggySyntaxError = r.parse = void 0);
    var e = (function () {
      var n = {};
      function e(r, n, t, u) {
        var o = Error.call(this, r);
        return (
          Object.setPrototypeOf && Object.setPrototypeOf(o, e.prototype),
          (o.expected = n),
          (o.found = t),
          (o.location = u),
          (o.name = 'SyntaxError'),
          o
        );
      }
      function u(r, n, t) {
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
        })(e, Error),
        (e.prototype.format = function (r) {
          var n = 'Error: ' + this.message;
          if (this.location) {
            var t,
              e = null;
            for (t = 0; t < r.length; t++)
              if (r[t].source === this.location.source) {
                e = r[t].text.split(/\r\n|\n|\r/g);
                break;
              }
            var o = this.location.start,
              i =
                this.location.source &&
                'function' == typeof this.location.source.offset
                  ? this.location.source.offset(o)
                  : o,
              a = this.location.source + ':' + i.line + ':' + i.column;
            if (e) {
              var f = this.location.end,
                s = u('', i.line.toString().length, ' '),
                c = e[o.line - 1],
                l =
                  (o.line === f.line ? f.column : c.length + 1) - o.column || 1;
              n +=
                '\n --\x3e ' +
                a +
                '\n' +
                s +
                ' |\n' +
                i.line +
                ' | ' +
                c +
                '\n' +
                s +
                ' | ' +
                u('', o.column - 1, ' ') +
                u('', l, '^');
            } else n += '\n at ' + a;
          }
          return n;
        }),
        (e.buildMessage = function (r, n) {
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
          SyntaxError: e,
          parse: function (u, o) {
            var i,
              a = {},
              f = (o = void 0 !== o ? o : {}).grammarSource,
              s = { start: Uo },
              c = Uo,
              l = '/*',
              v = '*/',
              p = '--',
              d = '#',
              h = ';',
              b = 'init config',
              C = 'order',
              w = 'by',
              g = ',',
              L = '"',
              y = "'",
              m = '`',
              A = 'desc',
              E = 'asc',
              x = 'limit',
              O = 'offset',
              T = '(',
              S = ')',
              R = 'select',
              N = 'distinct',
              j = 'all',
              I = '*',
              _ = '.',
              F = 'as',
              D = 'from',
              M = 'left',
              P = 'outer',
              U = 'join',
              k = 'right',
              H = 'inner',
              $ = 'on',
              B = 'where',
              K = 'or',
              q = 'and',
              z = 'true',
              J = 'false',
              Y = 'null',
              Z = 'not',
              G = 'like',
              V = '>=',
              W = '>',
              Q = '<=',
              X = '<>',
              rr = '<',
              nr = '==',
              tr = '=',
              er = '!=',
              ur = 'delete',
              or = 'into',
              ir = 'insert',
              ar = 'replace',
              fr = 'values',
              sr = 'set',
              cr = 'update',
              lr = 'drop',
              vr = 'table',
              pr = 'create',
              dr = 'database',
              hr = 'charset',
              br = 'collate',
              Cr = 'default',
              wr = 'character',
              gr = 'object',
              Lr = 'array',
              yr = 'date',
              mr = 'file',
              Ar = 'arraybuffer',
              Er = 'typedarray',
              xr = 'dataview',
              Or = 'map',
              Tr = 'number',
              Sr = 'string',
              Rr = 'boolean',
              Nr = 'undefined',
              jr = 'symbol',
              Ir = 'bigint',
              _r = 'blob',
              Fr = 'auto_increment',
              Dr = 'autoincrement',
              Mr = 'unique',
              Pr = 'key',
              Ur = 'primary',
              kr = 'not null',
              Hr = 'alter',
              $r = 'add',
              Br = 'column',
              Kr = 'modify',
              qr = 'change',
              zr = 'after',
              Jr = 'first',
              Yr = 'rename',
              Zr = 'to',
              Gr = /^[ \t\n\r]/,
              Vr = /^[\n\r]/,
              Wr = /^[A-Za-z_]/,
              Qr = /^[A-Za-z0-9_:]/,
              Xr = /^[^"]/,
              rn = /^[^']/,
              nn = /^[^`]/,
              tn = /^[0-9]/,
              en = /^[A-Za-z0-9_]/,
              un = /^[{'"]/,
              on = /^['"}]/,
              an = Fo([' ', '\t', '\n', '\r'], !1, !1),
              fn = _o('/*', !1),
              sn = _o('*/', !1),
              cn = { type: 'any' },
              ln = _o('--', !1),
              vn = _o('#', !1),
              pn = Fo(['\n', '\r'], !1, !1),
              dn = _o(';', !1),
              hn = _o('init config', !1),
              bn = _o('ORDER', !0),
              Cn = Fo([['A', 'Z'], ['a', 'z'], '_'], !1, !1),
              wn = _o('BY', !0),
              gn = _o(',', !1),
              Ln = Fo([['A', 'Z'], ['a', 'z'], ['0', '9'], '_', ':'], !1, !1),
              yn = _o('"', !1),
              mn = Fo(['"'], !0, !1),
              An = _o("'", !1),
              En = Fo(["'"], !0, !1),
              xn = _o('`', !1),
              On = Fo(['`'], !0, !1),
              Tn = _o('DESC', !0),
              Sn = _o('ASC', !0),
              Rn = _o('LIMIT', !0),
              Nn = Fo([['0', '9']], !1, !1),
              jn = _o('OFFSET', !0),
              In = _o('(', !1),
              _n = _o(')', !1),
              Fn = _o('SELECT', !0),
              Dn = _o('DISTINCT', !0),
              Mn = _o('ALL', !0),
              Pn = _o('*', !1),
              Un = Fo([['A', 'Z'], ['a', 'z'], ['0', '9'], '_'], !1, !1),
              kn = _o('.', !1),
              Hn = _o('AS', !0),
              $n = _o('FROM', !0),
              Bn = _o('LEFT', !0),
              Kn = _o('OUTER', !0),
              qn = _o('JOIN', !0),
              zn = _o('RIGHT', !0),
              Jn = _o('INNER', !0),
              Yn = _o('ON', !0),
              Zn = _o('WHERE', !0),
              Gn = _o('OR', !0),
              Vn = _o('AND', !0),
              Wn = _o('TRUE', !0),
              Qn = _o('FALSE', !0),
              Xn = _o('NULL', !0),
              rt = _o('NOT', !0),
              nt = _o('LIKE', !0),
              tt = _o('>=', !1),
              et = _o('>', !1),
              ut = _o('<=', !1),
              ot = _o('<>', !1),
              it = _o('<', !1),
              at = _o('==', !1),
              ft = _o('=', !1),
              st = _o('!=', !1),
              ct = Fo(['{', "'", '"'], !1, !1),
              lt = Fo(["'", '"', '}'], !1, !1),
              vt = _o('DELETE', !0),
              pt = _o('INTO', !0),
              dt = _o('INSERT', !0),
              ht = _o('REPLACE', !0),
              bt = _o('VALUES', !0),
              Ct = _o('SET', !0),
              wt = _o('UPDATE', !0),
              gt = _o('DROP', !0),
              Lt = _o('TABLE', !0),
              yt = _o('CREATE', !0),
              mt = _o('DATABASE', !0),
              At = _o('CHARSET', !0),
              Et = _o('COLLATE', !0),
              xt = _o('DEFAULT', !0),
              Ot = _o('CHARACTER', !0),
              Tt = _o('object', !0),
              St = _o('array', !0),
              Rt = _o('date', !0),
              Nt = _o('file', !0),
              jt = _o('arraybuffer', !0),
              It = _o('typedarray', !0),
              _t = _o('dataview', !0),
              Ft = _o('map', !0),
              Dt = _o('set', !0),
              Mt = _o('number', !0),
              Pt = _o('string', !0),
              Ut = _o('boolean', !0),
              kt = _o('undefined', !0),
              Ht = _o('null', !0),
              $t = _o('symbol', !0),
              Bt = _o('bigint', !0),
              Kt = _o('blob', !0),
              qt = _o('AUTO_INCREMENT', !0),
              zt = _o('AUTOINCREMENT', !0),
              Jt = _o('UNIQUE', !0),
              Yt = _o('KEY', !0),
              Zt = _o('PRIMARY', !0),
              Gt = _o('NOT NULL', !0),
              Vt = _o('ALTER', !0),
              Wt = _o('ADD', !0),
              Qt = _o('COLUMN', !0),
              Xt = _o('MODIFY', !0),
              re = _o('CHANGE', !0),
              ne = _o('after', !0),
              te = _o('first', !0),
              ee = _o('RENAME', !0),
              ue = _o('TO', !0),
              oe = function (r) {
                return r;
              },
              ie = function (r, n) {
                return r;
              },
              ae = function () {
                return 'success!!';
              },
              fe = function (r, n, t, e) {
                return r;
              },
              se = function (r) {
                return r;
              },
              ce = function (r, n) {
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
              le = function (r, n) {
                return { field: r, sequence: n || 'ASC' };
              },
              ve = function (r) {
                return !0 === ea[r.toUpperCase()];
              },
              pe = function (r) {
                return r;
              },
              de = function (r, n) {
                return r + n.join('');
              },
              he = function (r) {
                return r;
              },
              be = function (r) {
                return r.join('');
              },
              Ce = function (r) {
                return r.join('');
              },
              we = function (r) {
                return r.join('');
              },
              ge = function () {
                return 'DESC';
              },
              Le = function () {
                return 'ASC';
              },
              ye = function (r, n) {
                return n ? r + ',' + n[2] : r;
              },
              me = function (r) {
                return r;
              },
              Ae = function (r) {
                return r.join('');
              },
              Ee = function () {
                return 'OFFSET';
              },
              xe = function (r) {
                return t(t({}, r[2]), { parentheses_symbol: !0 });
              },
              Oe = function (r, n, t, e, u, o) {
                return {
                  from: t.froms || '',
                  fields: n,
                  join: t.joins || [],
                  where: e,
                  order: u,
                  limit: o
                };
              },
              Te = function () {
                return 'DISTINCT';
              },
              Se = function (r, n) {
                return [{ name: '*' }];
              },
              Re = function (r, n) {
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
              Ne = function () {
                return 'ALL';
              },
              je = function (r) {
                return r && r[0], { name: '*' };
              },
              Ie = function (r, n) {
                return { name: r[0] + '' + r[2] + r[4], as: n };
              },
              _e = function (r, n) {
                return { name: r, as: n };
              },
              Fe = function (r) {
                return !0 === ea[r.toUpperCase()];
              },
              De = function (r) {
                return r;
              },
              Me = function (r) {
                return r;
              },
              Pe = function (r, n) {
                return r + n.join('');
              },
              Ue = function (r) {
                return r;
              },
              ke = function (r) {
                return r;
              },
              He = function (r) {
                if (!0 === ea[r.toUpperCase()])
                  throw new Error(
                    'Error: ' +
                      JSON.stringify(r) +
                      ' is a reserved word, can not as alias clause'
                  );
                return !1;
              },
              $e = function (r) {
                return r;
              },
              Be = function (r) {
                return r;
              },
              Ke = function (r) {
                return r;
              },
              qe = function (r, n) {
                var t = [],
                  e = [];
                if ((r && t.push(r), !n)) return { froms: t, joins: e };
                for (var u = 0; u < n.length; u++) {
                  var o = n[u];
                  o.type ? e.push(o) : t.push(o);
                }
                return { froms: t, joins: e };
              },
              ze = function (r, n) {
                return { name: r, as: n || '' };
              },
              Je = function (r, n) {
                return n ? r + '.' + n[3] : r;
              },
              Ye = function (r) {
                return r;
              },
              Ze = function (r) {
                return r;
              },
              Ge = function (r, n, t) {
                var e = n || {};
                return { name: e.name, as: e.as, type: r, on: t || [] };
              },
              Ve = function () {
                return 'LEFT JOIN';
              },
              We = function () {
                return 'RIGHT JOIN';
              },
              Qe = function () {
                return 'INNER JOIN';
              },
              Xe = function (r) {
                return r;
              },
              ru = function (r) {
                return r;
              },
              nu = function (r, n) {
                var t = [];
                if ((r && (t = t.concat(r)), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e].pop();
                  t = t.concat(u);
                }
                return t;
              },
              tu = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  t.push(u.pop());
                }
                return t;
              },
              eu = function () {
                return 'OR';
              },
              uu = function (r, n) {
                var t = {};
                if ((r && Object.assign(t, r), n))
                  for (var e = 0; e < n.length; e++) {
                    var u = n[e].pop();
                    Object.assign(t, u);
                  }
                return t;
              },
              ou = function () {
                return 'AND';
              },
              iu = function (r, n) {
                var t;
                return ((t = {})[r] = n), t;
              },
              au = function (r) {
                return r;
              },
              fu = function (r, n) {
                return { attr: 'like', value: n };
              },
              su = function () {
                return !0;
              },
              cu = function () {
                return !1;
              },
              lu = function () {
                return 'null';
              },
              vu = function (r) {
                return r[0] + ' ' + r[2];
              },
              pu = function () {
                return 'NOT';
              },
              du = function () {
                return 'LIKE';
              },
              hu = function (r) {
                return (
                  '[object String]' === Object.prototype.toString.call(r) &&
                  ea[r.toUpperCase()]
                );
              },
              bu = function (r) {
                return { attr: r[0][1], value: r[0][3] };
              },
              Cu = function (r, n) {
                return n ? r + '.' + n[3] : r;
              },
              wu = function (r, n, t) {
                if ((r && !t) || (!r && t))
                  throw new Error('ident effective parm identifier error');
                var e = n.join('');
                return r || t
                  ? r.match(/'"/)
                    ? r + e + t
                    : (ua && ua(e)) || e
                  : e;
              },
              gu = function (r, n, t, e, u) {
                return { from: n.froms, where: t, order: e, limit: u };
              },
              Lu = function (r, n, t) {
                return { into: n, values: t };
              },
              yu = function () {
                return 'insert';
              },
              mu = function () {
                return 'replace';
              },
              Au = function (r) {
                return r;
              },
              Eu = function (r, n) {
                return r;
              },
              xu = function (r) {
                return r;
              },
              Ou = function (r, n) {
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
              Tu = function (r, n, t) {
                return { into: n, values: t };
              },
              Su = function () {
                return 'SET';
              },
              Ru = function (r, n) {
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
              Nu = function (r, n, t) {
                var e = { key: { name: n, table: '' }, value: t };
                return r && (e.key.table = r[0]), e;
              },
              ju = function (r, n, t) {
                return {
                  column: n,
                  value: t,
                  table: r && r[0],
                  keyword: 'values'
                };
              },
              Iu = function (r, n) {
                return r + '.' + n;
              },
              _u = function (r) {
                return r;
              },
              Fu = function (r) {
                return r;
              },
              Du = function (r, n, t, e, u) {
                return {
                  from: r.froms || '',
                  set: n || [],
                  where: t,
                  order: e,
                  limit: u
                };
              },
              Mu = function (r, n, t) {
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
              Pu = function () {
                return 'DROP';
              },
              Uu = function () {
                return 'TABLE';
              },
              ku = function (r, n, t) {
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
              Hu = function (r, n, t) {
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
              $u = function (r, n, t, e) {
                return { type: 'createDatabase', name: t, definition: e };
              },
              Bu = function () {
                return 'DATABASE';
              },
              Ku = function (r, n) {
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
              qu = function (r, n) {
                return r;
              },
              zu = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && Array.isArray(u) && t.push(u[1]);
                }
                return t;
              },
              Ju = function (r, n, t, e) {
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
              Yu = function () {
                return 'CHARACTER SET';
              },
              Zu = function (r, n, t) {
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
              Gu = function (r) {
                return r;
              },
              Vu = function (r) {
                return r.toLowerCase();
              },
              Wu = function (r) {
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
              eo = function (r) {
                return r.toLowerCase();
              },
              uo = function (r) {
                return r.toLowerCase();
              },
              oo = function (r, n) {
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
              io = function () {
                return 'blob';
              },
              ao = function (r) {
                return r;
              },
              fo = function (r) {
                return r;
              },
              so = function (r) {
                return r.toLowerCase();
              },
              co = function (r) {
                var n = ['unique'];
                return r && n.push(r), n.join(' ').toLowerCase('');
              },
              lo = function (r) {
                var n = [];
                return (
                  r && n.push('primary'),
                  n.push('key'),
                  n.join(' ').toLowerCase('')
                );
              },
              vo = function () {
                return 'not null';
              },
              po = function (r) {
                return r;
              },
              ho = function (r, n) {
                return { name: r, actions: n || [] };
              },
              bo = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n || !n.length)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && u.length && t.push(u[3]);
                }
                return t;
              },
              Co = function (r, n) {
                return { action: 'add', field: n };
              },
              wo = function () {
                return 'ADD';
              },
              go = function () {
                return 'COLUMN';
              },
              Lo = function (r, n) {
                return { action: 'drop', field: { name: n } };
              },
              yo = function (r, n, t) {
                return { action: 'modify', field: n };
              },
              mo = function () {
                return 'MODIFY';
              },
              Ao = function (r, n, t, e) {
                return { action: 'change', field: t };
              },
              Eo = function (r, n) {
                return { keyword: r, expr: n };
              },
              xo = function (r) {
                return r;
              },
              Oo = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n || !n.length)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && u.length && t.push(u[3]);
                }
                return t;
              },
              To = function (r, n) {
                return { oldName: r, name: n };
              },
              So = 0 | o.peg$currPos,
              Ro = [{ line: 1, column: 1 }],
              No = So,
              jo = o.peg$maxFailExpected || [],
              Io = 0 | o.peg$silentFails;
            if (o.startRule) {
              if (!(o.startRule in s))
                throw new Error(
                  'Can\'t start parsing from rule "' + o.startRule + '".'
                );
              c = s[o.startRule];
            }
            function _o(r, n) {
              return { type: 'literal', text: r, ignoreCase: n };
            }
            function Fo(r, n, t) {
              return { type: 'class', parts: r, inverted: n, ignoreCase: t };
            }
            function Do(r) {
              var n,
                t = Ro[r];
              if (t) return t;
              if (r >= Ro.length) n = Ro.length - 1;
              else for (n = r; !Ro[--n]; );
              for (t = { line: (t = Ro[n]).line, column: t.column }; n < r; )
                10 === u.charCodeAt(n)
                  ? (t.line++, (t.column = 1))
                  : t.column++,
                  n++;
              return (Ro[r] = t), t;
            }
            function Mo(r, n, t) {
              var e = Do(r),
                u = Do(n),
                o = {
                  source: f,
                  start: { offset: r, line: e.line, column: e.column },
                  end: { offset: n, line: u.line, column: u.column }
                };
              return (
                t &&
                  f &&
                  'function' == typeof f.offset &&
                  ((o.start = f.offset(o.start)), (o.end = f.offset(o.end))),
                o
              );
            }
            function Po(r) {
              So < No || (So > No && ((No = So), (jo = [])), jo.push(r));
            }
            function Uo() {
              var r, n;
              return (
                (r = So),
                ko(),
                (n = (function () {
                  var r, n, t, e, o, i;
                  if (
                    ((r = So),
                    (n = (function () {
                      var r;
                      return (
                        (r = (function () {
                          var r, n;
                          return (
                            (r = So),
                            (n = oi()) !== a
                              ? (ko(), zo(), ko(), ti(), (r = fe(n)))
                              : ((So = r), (r = a)),
                            r
                          );
                        })()),
                        r === a &&
                          ((r = (function () {
                            var r, n, t, e, o, i, f;
                            return (
                              (r = So),
                              (n = (function () {
                                var r, n, t, e;
                                return (
                                  (r = So),
                                  (n = u.substr(So, 6)).toLowerCase() === cr
                                    ? (So += 6)
                                    : ((n = a), 0 === Io && Po(wt)),
                                  n !== a
                                    ? ((t = So),
                                      Io++,
                                      (e = Jo()),
                                      Io--,
                                      e === a
                                        ? (t = void 0)
                                        : ((So = t), (t = a)),
                                      t !== a
                                        ? (r = n = [n, t])
                                        : ((So = r), (r = a)))
                                    : ((So = r), (r = a)),
                                  r
                                );
                              })()),
                              n !== a
                                ? (ko(),
                                  (t = bi()) !== a
                                    ? (ko(),
                                      $i() !== a
                                        ? (ko(),
                                          (e = Bi()) !== a
                                            ? (ko(),
                                              (o = mi()) === a && (o = null),
                                              ko(),
                                              (i = zo()) === a && (i = null),
                                              ko(),
                                              (f = ti()) === a && (f = null),
                                              (r = Du(t, e, o, i, f)))
                                            : ((So = r), (r = a)))
                                        : ((So = r), (r = a)))
                                    : ((So = r), (r = a)))
                                : ((So = r), (r = a)),
                              r
                            );
                          })()),
                          r === a &&
                            ((r = (function () {
                              var r, n, t, e;
                              return (
                                (r = So),
                                (n = Mi()) !== a
                                  ? (ko(),
                                    Di(),
                                    ko(),
                                    (t = wi()) !== a
                                      ? (ko(),
                                        (e = (function () {
                                          var r, n;
                                          return (
                                            (r = So),
                                            Pi() !== a
                                              ? (ko(),
                                                (n = (function () {
                                                  var r, n, t, e, u, o, i, f;
                                                  if (
                                                    ((r = So), (n = Ui()) !== a)
                                                  ) {
                                                    for (
                                                      t = [],
                                                        e = So,
                                                        u = ko(),
                                                        (o = Yo()) !== a
                                                          ? ((i = ko()),
                                                            (f = Ui()) !== a
                                                              ? (e = u =
                                                                  [u, o, i, f])
                                                              : ((So = e),
                                                                (e = a)))
                                                          : ((So = e), (e = a));
                                                      e !== a;

                                                    )
                                                      t.push(e),
                                                        (e = So),
                                                        (u = ko()),
                                                        (o = Yo()) !== a
                                                          ? ((i = ko()),
                                                            (f = Ui()) !== a
                                                              ? (e = u =
                                                                  [u, o, i, f])
                                                              : ((So = e),
                                                                (e = a)))
                                                          : ((So = e), (e = a));
                                                    r = Eu(n);
                                                  } else (So = r), (r = a);
                                                  return r;
                                                })()),
                                                n !== a
                                                  ? (r = Au(n))
                                                  : ((So = r), (r = a)))
                                              : ((So = r), (r = a)),
                                            r
                                          );
                                        })()),
                                        e !== a
                                          ? (ko(), (r = Lu(n, t, e)))
                                          : ((So = r), (r = a)))
                                      : ((So = r), (r = a)))
                                  : ((So = r), (r = a)),
                                r
                              );
                            })()),
                            r === a &&
                              ((r = (function () {
                                var r, n, t, e;
                                return (
                                  (r = So),
                                  (n = Mi()) !== a
                                    ? (ko(),
                                      Di() !== a
                                        ? (ko(),
                                          (t = wi()) !== a
                                            ? (ko(),
                                              $i() !== a
                                                ? (ko(),
                                                  (e = Bi()) !== a
                                                    ? (ko(), (r = Tu(n, t, e)))
                                                    : ((So = r), (r = a)))
                                                : ((So = r), (r = a)))
                                            : ((So = r), (r = a)))
                                        : ((So = r), (r = a)))
                                    : ((So = r), (r = a)),
                                  r
                                );
                              })()),
                              r === a &&
                                ((r = (function () {
                                  var r, n, t, e, o, i, f;
                                  return (
                                    (r = So),
                                    (n = (function () {
                                      var r, n, t, e;
                                      return (
                                        (r = So),
                                        (n = u.substr(So, 6)).toLowerCase() ===
                                        ur
                                          ? (So += 6)
                                          : ((n = a), 0 === Io && Po(vt)),
                                        n !== a
                                          ? ((t = So),
                                            Io++,
                                            (e = Jo()),
                                            Io--,
                                            e === a
                                              ? (t = void 0)
                                              : ((So = t), (t = a)),
                                            t !== a
                                              ? (r = n = [n, t])
                                              : ((So = r), (r = a)))
                                          : ((So = r), (r = a)),
                                        r
                                      );
                                    })()),
                                    n !== a
                                      ? (ko(),
                                        (t = bi()) === a && (t = null),
                                        ko(),
                                        (e = hi()) !== a
                                          ? (ko(),
                                            (o = mi()) === a && (o = null),
                                            ko(),
                                            (i = zo()) === a && (i = null),
                                            ko(),
                                            (f = ti()) === a && (f = null),
                                            (r = gu(t, e, o, i, f)))
                                          : ((So = r), (r = a)))
                                      : ((So = r), (r = a)),
                                    r
                                  );
                                })()),
                                r === a &&
                                  ((r = (function () {
                                    var r;
                                    return (
                                      (r = (function () {
                                        var r, n, t, e;
                                        return (
                                          (r = So),
                                          (n = Ji()) !== a
                                            ? (ko(),
                                              (t = Yi()) !== a
                                                ? (ko(),
                                                  (e = bi()) !== a
                                                    ? (r = Mu(n, t, e))
                                                    : ((So = r), (r = a)))
                                                : ((So = r), (r = a)))
                                            : ((So = r), (r = a)),
                                          r
                                        );
                                      })()),
                                      r === a &&
                                        (r = (function () {
                                          var r, n, t, e;
                                          return (
                                            (r = So),
                                            (n = Ji()) !== a
                                              ? (ko(),
                                                (t = Yi()) !== a
                                                  ? (ko(),
                                                    (e = bi()) !== a
                                                      ? (r = ku(n, t, e))
                                                      : ((So = r), (r = a)))
                                                  : ((So = r), (r = a)))
                                              : ((So = r), (r = a)),
                                            r
                                          );
                                        })()),
                                      r
                                    );
                                  })()),
                                  r === a &&
                                    ((r = (function () {
                                      var r;
                                      return (
                                        (r = (function () {
                                          var r, n, t, e;
                                          return (
                                            (r = So),
                                            (n = Zi()) !== a
                                              ? (ko(),
                                                Yi() !== a
                                                  ? (ko(),
                                                    (t = wi()) !== a
                                                      ? (ko(),
                                                        (e = (function () {
                                                          var r,
                                                            n,
                                                            t,
                                                            e,
                                                            u,
                                                            o,
                                                            i,
                                                            f;
                                                          if (
                                                            ((r = So),
                                                            ki() !== a)
                                                          )
                                                            if (
                                                              (ko(),
                                                              (n = Wi()) !== a)
                                                            ) {
                                                              for (
                                                                t = [],
                                                                  e = So,
                                                                  u = ko(),
                                                                  (o = Yo()) !==
                                                                  a
                                                                    ? ((i =
                                                                        ko()),
                                                                      (f =
                                                                        Wi()) !==
                                                                      a
                                                                        ? (e =
                                                                            u =
                                                                              [
                                                                                u,
                                                                                o,
                                                                                i,
                                                                                f
                                                                              ])
                                                                        : ((So =
                                                                            e),
                                                                          (e =
                                                                            a)))
                                                                    : ((So = e),
                                                                      (e = a));
                                                                e !== a;

                                                              )
                                                                t.push(e),
                                                                  (e = So),
                                                                  (u = ko()),
                                                                  (o = Yo()) !==
                                                                  a
                                                                    ? ((i =
                                                                        ko()),
                                                                      (f =
                                                                        Wi()) !==
                                                                      a
                                                                        ? (e =
                                                                            u =
                                                                              [
                                                                                u,
                                                                                o,
                                                                                i,
                                                                                f
                                                                              ])
                                                                        : ((So =
                                                                            e),
                                                                          (e =
                                                                            a)))
                                                                    : ((So = e),
                                                                      (e = a));
                                                              (e = ko()),
                                                                (u = Hi()) !== a
                                                                  ? (r = Ku(
                                                                      n,
                                                                      t
                                                                    ))
                                                                  : ((So = r),
                                                                    (r = a));
                                                            } else
                                                              (So = r), (r = a);
                                                          else
                                                            (So = r), (r = a);
                                                          return r;
                                                        })()),
                                                        e === a && (e = null),
                                                        ko(),
                                                        (r = Hu(n, t, e)))
                                                      : ((So = r), (r = a)))
                                                  : ((So = r), (r = a)))
                                              : ((So = r), (r = a)),
                                            r
                                          );
                                        })()),
                                        r === a &&
                                          (r = (function () {
                                            var r, n, t, e, o;
                                            return (
                                              (r = So),
                                              (n = Zi()) !== a
                                                ? (ko(),
                                                  (t = (function () {
                                                    var r, n, t, e;
                                                    return (
                                                      (r = So),
                                                      (n = u.substr(
                                                        So,
                                                        8
                                                      )).toLowerCase() === dr
                                                        ? (So += 8)
                                                        : ((n = a),
                                                          0 === Io && Po(mt)),
                                                      n !== a
                                                        ? ((t = So),
                                                          Io++,
                                                          (e = Jo()),
                                                          Io--,
                                                          e === a
                                                            ? (t = void 0)
                                                            : ((So = t),
                                                              (t = a)),
                                                          t !== a
                                                            ? (r = Bu())
                                                            : ((So = r),
                                                              (r = a)))
                                                        : ((So = r), (r = a)),
                                                      r
                                                    );
                                                  })()),
                                                  t !== a
                                                    ? (ko(),
                                                      (e = (function () {
                                                        var r, n, t, e, u, o, i;
                                                        return (
                                                          (r = So),
                                                          (n = ci()) === a &&
                                                            (n = ni()),
                                                          n !== a
                                                            ? ((t = So),
                                                              (e = ko()),
                                                              (u = vi()) !== a
                                                                ? ((o = ko()),
                                                                  (i = ci()) ===
                                                                    a &&
                                                                    (i = ni()),
                                                                  i !== a
                                                                    ? (t = e =
                                                                        [
                                                                          e,
                                                                          u,
                                                                          o,
                                                                          i
                                                                        ])
                                                                    : ((So = t),
                                                                      (t = a)))
                                                                : ((So = t),
                                                                  (t = a)),
                                                              t === a &&
                                                                (t = null),
                                                              (r = qu(n)))
                                                            : ((So = r),
                                                              (r = a)),
                                                          r
                                                        );
                                                      })()),
                                                      e !== a
                                                        ? (ko(),
                                                          (o = (function () {
                                                            var r,
                                                              n,
                                                              t,
                                                              e,
                                                              u,
                                                              o;
                                                            if (
                                                              ((r = So),
                                                              (n = Gi()) !== a)
                                                            ) {
                                                              for (
                                                                t = [],
                                                                  e = So,
                                                                  u = ko(),
                                                                  (o = Gi()) !==
                                                                  a
                                                                    ? (e = u =
                                                                        [u, o])
                                                                    : ((So = e),
                                                                      (e = a));
                                                                e !== a;

                                                              )
                                                                t.push(e),
                                                                  (e = So),
                                                                  (u = ko()),
                                                                  (o = Gi()) !==
                                                                  a
                                                                    ? (e = u =
                                                                        [u, o])
                                                                    : ((So = e),
                                                                      (e = a));
                                                              r = zu(n, t);
                                                            } else
                                                              (So = r), (r = a);
                                                            return r;
                                                          })()),
                                                          o === a && (o = null),
                                                          (r = $u(n, t, e, o)))
                                                        : ((So = r), (r = a)))
                                                    : ((So = r), (r = a)))
                                                : ((So = r), (r = a)),
                                              r
                                            );
                                          })()),
                                        r
                                      );
                                    })()),
                                    r === a &&
                                      ((r = (function () {
                                        var r, n, t;
                                        return (
                                          (r = So),
                                          (n = (function () {
                                            var r, n, t, e;
                                            return (
                                              (r = So),
                                              (n = u.substr(
                                                So,
                                                6
                                              )).toLowerCase() === Yr
                                                ? (So += 6)
                                                : ((n = a), 0 === Io && Po(ee)),
                                              n !== a
                                                ? ((t = So),
                                                  Io++,
                                                  (e = Jo()),
                                                  Io--,
                                                  e === a
                                                    ? (t = void 0)
                                                    : ((So = t), (t = a)),
                                                  t !== a
                                                    ? (r = n = [n, t])
                                                    : ((So = r), (r = a)))
                                                : ((So = r), (r = a)),
                                              r
                                            );
                                          })()),
                                          n !== a
                                            ? (ko(),
                                              Yi() !== a
                                                ? (ko(),
                                                  (t = (function () {
                                                    var r, n, t, e, u, o, i, f;
                                                    if (
                                                      ((r = So),
                                                      (n = ta()) !== a)
                                                    ) {
                                                      for (
                                                        t = [],
                                                          e = So,
                                                          u = ko(),
                                                          (o = Yo()) !== a
                                                            ? ((i = ko()),
                                                              (f = ta()) !== a
                                                                ? (e = u =
                                                                    [
                                                                      u,
                                                                      o,
                                                                      i,
                                                                      f
                                                                    ])
                                                                : ((So = e),
                                                                  (e = a)))
                                                            : ((So = e),
                                                              (e = a));
                                                        e !== a;

                                                      )
                                                        t.push(e),
                                                          (e = So),
                                                          (u = ko()),
                                                          (o = Yo()) !== a
                                                            ? ((i = ko()),
                                                              (f = ta()) !== a
                                                                ? (e = u =
                                                                    [
                                                                      u,
                                                                      o,
                                                                      i,
                                                                      f
                                                                    ])
                                                                : ((So = e),
                                                                  (e = a)))
                                                            : ((So = e),
                                                              (e = a));
                                                      r = Oo(n, t);
                                                    } else (So = r), (r = a);
                                                    return r;
                                                  })()),
                                                  t !== a
                                                    ? (r = xo(t))
                                                    : ((So = r), (r = a)))
                                                : ((So = r), (r = a)))
                                            : ((So = r), (r = a)),
                                          r
                                        );
                                      })()),
                                      r === a &&
                                        (r = (function () {
                                          var r, n, t, e;
                                          return (
                                            (r = So),
                                            (n = (function () {
                                              var r, n, t, e;
                                              return (
                                                (r = So),
                                                (n = u.substr(
                                                  So,
                                                  5
                                                )).toLowerCase() === Hr
                                                  ? (So += 5)
                                                  : ((n = a),
                                                    0 === Io && Po(Vt)),
                                                n !== a
                                                  ? ((t = So),
                                                    Io++,
                                                    (e = Jo()),
                                                    Io--,
                                                    e === a
                                                      ? (t = void 0)
                                                      : ((So = t), (t = a)),
                                                    t !== a
                                                      ? (r = n = [n, t])
                                                      : ((So = r), (r = a)))
                                                  : ((So = r), (r = a)),
                                                r
                                              );
                                            })()),
                                            n !== a
                                              ? (ko(),
                                                Yi() !== a
                                                  ? (ko(),
                                                    (t = wi()) !== a
                                                      ? (ko(),
                                                        (e = (function () {
                                                          var r,
                                                            n,
                                                            t,
                                                            e,
                                                            u,
                                                            o,
                                                            i,
                                                            f;
                                                          if (
                                                            ((r = So),
                                                            (n = Xi()) !== a)
                                                          ) {
                                                            for (
                                                              t = [],
                                                                e = So,
                                                                u = ko(),
                                                                (o = Yo()) !== a
                                                                  ? ((i = ko()),
                                                                    (f =
                                                                      Xi()) !==
                                                                    a
                                                                      ? (e = u =
                                                                          [
                                                                            u,
                                                                            o,
                                                                            i,
                                                                            f
                                                                          ])
                                                                      : ((So =
                                                                          e),
                                                                        (e =
                                                                          a)))
                                                                  : ((So = e),
                                                                    (e = a));
                                                              e !== a;

                                                            )
                                                              t.push(e),
                                                                (e = So),
                                                                (u = ko()),
                                                                (o = Yo()) !== a
                                                                  ? ((i = ko()),
                                                                    (f =
                                                                      Xi()) !==
                                                                    a
                                                                      ? (e = u =
                                                                          [
                                                                            u,
                                                                            o,
                                                                            i,
                                                                            f
                                                                          ])
                                                                      : ((So =
                                                                          e),
                                                                        (e =
                                                                          a)))
                                                                  : ((So = e),
                                                                    (e = a));
                                                            r = bo(n, t);
                                                          } else
                                                            (So = r), (r = a);
                                                          return r;
                                                        })()),
                                                        e !== a
                                                          ? (r = ho(t, e))
                                                          : ((So = r), (r = a)))
                                                      : ((So = r), (r = a)))
                                                  : ((So = r), (r = a)))
                                              : ((So = r), (r = a)),
                                            r
                                          );
                                        })())))))))),
                        r
                      );
                    })()),
                    n !== a)
                  ) {
                    for (
                      t = [],
                        e = So,
                        o = ko(),
                        (i = qo()) !== a
                          ? (e = o = [o, i])
                          : ((So = e), (e = a));
                      e !== a;

                    )
                      t.push(e),
                        (e = So),
                        (o = ko()),
                        (i = qo()) !== a
                          ? (e = o = [o, i])
                          : ((So = e), (e = a));
                    r = ie(n);
                  } else (So = r), (r = a);
                  return r;
                })()),
                n !== a ? (r = oe(n)) : ((So = r), (r = a)),
                r === a &&
                  (r = (function () {
                    var r;
                    return (
                      u.substr(So, 11) === b
                        ? ((r = b), (So += 11))
                        : ((r = a), 0 === Io && Po(hn)),
                      r !== a && (r = ae()),
                      r
                    );
                  })()),
                r
              );
            }
            function ko() {
              var r, n;
              for (r = [], (n = Ho()) === a && (n = $o()); n !== a; )
                r.push(n), (n = Ho()) === a && (n = $o());
              return r;
            }
            function Ho() {
              var r;
              return (
                (r = u.charAt(So)),
                Gr.test(r) ? So++ : ((r = a), 0 === Io && Po(an)),
                r
              );
            }
            function $o() {
              var r;
              return (
                (r = (function () {
                  var r, n, t, e, o, i;
                  if (
                    ((r = So),
                    u.substr(So, 2) === l
                      ? ((n = l), (So += 2))
                      : ((n = a), 0 === Io && Po(fn)),
                    n !== a)
                  ) {
                    for (
                      t = [],
                        e = So,
                        o = So,
                        Io++,
                        u.substr(So, 2) === v
                          ? ((i = v), (So += 2))
                          : ((i = a), 0 === Io && Po(sn)),
                        Io--,
                        i === a ? (o = void 0) : ((So = o), (o = a)),
                        o !== a && (i = Bo()) !== a
                          ? (e = o = [o, i])
                          : ((So = e), (e = a));
                      e !== a;

                    )
                      t.push(e),
                        (e = So),
                        (o = So),
                        Io++,
                        u.substr(So, 2) === v
                          ? ((i = v), (So += 2))
                          : ((i = a), 0 === Io && Po(sn)),
                        Io--,
                        i === a ? (o = void 0) : ((So = o), (o = a)),
                        o !== a && (i = Bo()) !== a
                          ? (e = o = [o, i])
                          : ((So = e), (e = a));
                    u.substr(So, 2) === v
                      ? ((e = v), (So += 2))
                      : ((e = a), 0 === Io && Po(sn)),
                      e !== a ? (r = n = [n, t, e]) : ((So = r), (r = a));
                  } else (So = r), (r = a);
                  return r;
                })()) === a &&
                  (r = (function () {
                    var r, n, t, e, o, i;
                    if (
                      ((r = So),
                      u.substr(So, 2) === p
                        ? ((n = p), (So += 2))
                        : ((n = a), 0 === Io && Po(ln)),
                      n !== a)
                    ) {
                      for (
                        t = [],
                          e = So,
                          o = So,
                          Io++,
                          i = Ko(),
                          Io--,
                          i === a ? (o = void 0) : ((So = o), (o = a)),
                          o !== a && (i = Bo()) !== a
                            ? (e = o = [o, i])
                            : ((So = e), (e = a));
                        e !== a;

                      )
                        t.push(e),
                          (e = So),
                          (o = So),
                          Io++,
                          (i = Ko()),
                          Io--,
                          i === a ? (o = void 0) : ((So = o), (o = a)),
                          o !== a && (i = Bo()) !== a
                            ? (e = o = [o, i])
                            : ((So = e), (e = a));
                      r = n = [n, t];
                    } else (So = r), (r = a);
                    return r;
                  })()) === a &&
                  (r = (function () {
                    var r, n, t, e, o, i;
                    if (
                      ((r = So),
                      35 === u.charCodeAt(So)
                        ? ((n = d), So++)
                        : ((n = a), 0 === Io && Po(vn)),
                      n !== a)
                    ) {
                      for (
                        t = [],
                          e = So,
                          o = So,
                          Io++,
                          i = Ko(),
                          Io--,
                          i === a ? (o = void 0) : ((So = o), (o = a)),
                          o !== a && (i = Bo()) !== a
                            ? (e = o = [o, i])
                            : ((So = e), (e = a));
                        e !== a;

                      )
                        t.push(e),
                          (e = So),
                          (o = So),
                          Io++,
                          (i = Ko()),
                          Io--,
                          i === a ? (o = void 0) : ((So = o), (o = a)),
                          o !== a && (i = Bo()) !== a
                            ? (e = o = [o, i])
                            : ((So = e), (e = a));
                      r = n = [n, t];
                    } else (So = r), (r = a);
                    return r;
                  })()),
                r
              );
            }
            function Bo() {
              var r;
              return (
                u.length > So
                  ? ((r = u.charAt(So)), So++)
                  : ((r = a), 0 === Io && Po(cn)),
                r
              );
            }
            function Ko() {
              var r, n;
              if (
                ((r = (function () {
                  var r, n;
                  return (
                    (r = So),
                    Io++,
                    u.length > So
                      ? ((n = u.charAt(So)), So++)
                      : ((n = a), 0 === Io && Po(cn)),
                    Io--,
                    n === a ? (r = void 0) : ((So = r), (r = a)),
                    r
                  );
                })()),
                r === a)
              )
                if (
                  ((r = []),
                  (n = u.charAt(So)),
                  Vr.test(n) ? So++ : ((n = a), 0 === Io && Po(pn)),
                  n !== a)
                )
                  for (; n !== a; )
                    r.push(n),
                      (n = u.charAt(So)),
                      Vr.test(n) ? So++ : ((n = a), 0 === Io && Po(pn));
                else r = a;
              return r;
            }
            function qo() {
              var r;
              return (
                59 === u.charCodeAt(So)
                  ? ((r = h), So++)
                  : ((r = a), 0 === Io && Po(dn)),
                r
              );
            }
            function zo() {
              var r, n, t, e;
              return (
                (r = So),
                (n = (function () {
                  var r, n, t, e;
                  return (
                    (r = So),
                    (n = u.substr(So, 5)).toLowerCase() === C
                      ? (So += 5)
                      : ((n = a), 0 === Io && Po(bn)),
                    n !== a
                      ? ((t = So),
                        Io++,
                        (e = Jo()),
                        Io--,
                        e === a ? (t = void 0) : ((So = t), (t = a)),
                        t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                      : ((So = r), (r = a)),
                    r
                  );
                })()),
                n !== a
                  ? (ko(),
                    (t = (function () {
                      var r, n, t, e;
                      return (
                        (r = So),
                        (n = u.substr(So, 2)).toLowerCase() === w
                          ? (So += 2)
                          : ((n = a), 0 === Io && Po(wn)),
                        n !== a
                          ? ((t = So),
                            Io++,
                            (e = Jo()),
                            Io--,
                            e === a ? (t = void 0) : ((So = t), (t = a)),
                            t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                          : ((So = r), (r = a)),
                        r
                      );
                    })()),
                    t !== a
                      ? (ko(),
                        (e = (function () {
                          var r, n, t, e, u, o, i, f;
                          if (((r = So), (n = Zo()) !== a)) {
                            for (
                              t = [],
                                e = So,
                                u = ko(),
                                (o = Yo()) !== a
                                  ? ((i = ko()),
                                    (f = Zo()) !== a
                                      ? (e = u = [u, o, i, f])
                                      : ((So = e), (e = a)))
                                  : ((So = e), (e = a));
                              e !== a;

                            )
                              t.push(e),
                                (e = So),
                                (u = ko()),
                                (o = Yo()) !== a
                                  ? ((i = ko()),
                                    (f = Zo()) !== a
                                      ? (e = u = [u, o, i, f])
                                      : ((So = e), (e = a)))
                                  : ((So = e), (e = a));
                            r = ce(n, t);
                          } else (So = r), (r = a);
                          return r;
                        })()),
                        e !== a ? (r = se(e)) : ((So = r), (r = a)))
                      : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Jo() {
              var r;
              return (
                (r = u.charAt(So)),
                Wr.test(r) ? So++ : ((r = a), 0 === Io && Po(Cn)),
                r
              );
            }
            function Yo() {
              var r;
              return (
                44 === u.charCodeAt(So)
                  ? ((r = g), So++)
                  : ((r = a), 0 === Io && Po(gn)),
                r
              );
            }
            function Zo() {
              var r, n, t;
              return (
                (r = So),
                (n = Go()) !== a
                  ? (ko(),
                    (t = (function () {
                      var r, n, t, e;
                      return (
                        (r = So),
                        (n = u.substr(So, 4)).toLowerCase() === A
                          ? (So += 4)
                          : ((n = a), 0 === Io && Po(Tn)),
                        n !== a
                          ? ((t = So),
                            Io++,
                            (e = Jo()),
                            Io--,
                            e === a ? (t = void 0) : ((So = t), (t = a)),
                            t !== a ? (r = ge()) : ((So = r), (r = a)))
                          : ((So = r), (r = a)),
                        r
                      );
                    })()),
                    t === a &&
                      (t = (function () {
                        var r, n, t, e;
                        return (
                          (r = So),
                          (n = u.substr(So, 3)).toLowerCase() === E
                            ? (So += 3)
                            : ((n = a), 0 === Io && Po(Sn)),
                          n !== a
                            ? ((t = So),
                              Io++,
                              (e = Jo()),
                              Io--,
                              e === a ? (t = void 0) : ((So = t), (t = a)),
                              t !== a ? (r = Le()) : ((So = r), (r = a)))
                            : ((So = r), (r = a)),
                          r
                        );
                      })()),
                    t === a && (t = null),
                    (r = le(n, t)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Go() {
              var r, n;
              return (
                (r = So),
                (n = Vo()) !== a && (ve(n) ? a : void 0) !== a
                  ? (r = pe(n))
                  : ((So = r), (r = a)),
                r === a && (r = Qo()),
                r
              );
            }
            function Vo() {
              var r, n, t, e;
              if (((r = So), (n = Jo()) !== a)) {
                for (t = [], e = Wo(); e !== a; ) t.push(e), (e = Wo());
                r = de(n, t);
              } else (So = r), (r = a);
              return r;
            }
            function Wo() {
              var r;
              return (
                (r = u.charAt(So)),
                Qr.test(r) ? So++ : ((r = a), 0 === Io && Po(Ln)),
                r
              );
            }
            function Qo() {
              var r;
              return (
                (r = Xo()) === a && (r = ri()) === a && (r = ni()),
                r !== a && (r = he(r)),
                r
              );
            }
            function Xo() {
              var r, n, t, e;
              if (
                ((r = So),
                34 === u.charCodeAt(So)
                  ? ((n = L), So++)
                  : ((n = a), 0 === Io && Po(yn)),
                n !== a)
              ) {
                if (
                  ((t = []),
                  (e = u.charAt(So)),
                  Xr.test(e) ? So++ : ((e = a), 0 === Io && Po(mn)),
                  e !== a)
                )
                  for (; e !== a; )
                    t.push(e),
                      (e = u.charAt(So)),
                      Xr.test(e) ? So++ : ((e = a), 0 === Io && Po(mn));
                else t = a;
                t !== a
                  ? (34 === u.charCodeAt(So)
                      ? ((e = L), So++)
                      : ((e = a), 0 === Io && Po(yn)),
                    e !== a ? (r = be(t)) : ((So = r), (r = a)))
                  : ((So = r), (r = a));
              } else (So = r), (r = a);
              return r;
            }
            function ri() {
              var r, n, t, e;
              if (
                ((r = So),
                39 === u.charCodeAt(So)
                  ? ((n = y), So++)
                  : ((n = a), 0 === Io && Po(An)),
                n !== a)
              ) {
                if (
                  ((t = []),
                  (e = u.charAt(So)),
                  rn.test(e) ? So++ : ((e = a), 0 === Io && Po(En)),
                  e !== a)
                )
                  for (; e !== a; )
                    t.push(e),
                      (e = u.charAt(So)),
                      rn.test(e) ? So++ : ((e = a), 0 === Io && Po(En));
                else t = a;
                t !== a
                  ? (39 === u.charCodeAt(So)
                      ? ((e = y), So++)
                      : ((e = a), 0 === Io && Po(An)),
                    e !== a ? (r = Ce(t)) : ((So = r), (r = a)))
                  : ((So = r), (r = a));
              } else (So = r), (r = a);
              return r;
            }
            function ni() {
              var r, n, t, e;
              if (
                ((r = So),
                96 === u.charCodeAt(So)
                  ? ((n = m), So++)
                  : ((n = a), 0 === Io && Po(xn)),
                n !== a)
              ) {
                if (
                  ((t = []),
                  (e = u.charAt(So)),
                  nn.test(e) ? So++ : ((e = a), 0 === Io && Po(On)),
                  e !== a)
                )
                  for (; e !== a; )
                    t.push(e),
                      (e = u.charAt(So)),
                      nn.test(e) ? So++ : ((e = a), 0 === Io && Po(On));
                else t = a;
                t !== a
                  ? (96 === u.charCodeAt(So)
                      ? ((e = m), So++)
                      : ((e = a), 0 === Io && Po(xn)),
                    e !== a ? (r = we(t)) : ((So = r), (r = a)))
                  : ((So = r), (r = a));
              } else (So = r), (r = a);
              return r;
            }
            function ti() {
              var r, n, t, e, o, i, f;
              return (
                (r = So),
                (n = (function () {
                  var r, n, t, e;
                  return (
                    (r = So),
                    (n = u.substr(So, 5)).toLowerCase() === x
                      ? (So += 5)
                      : ((n = a), 0 === Io && Po(Rn)),
                    n !== a
                      ? ((t = So),
                        Io++,
                        (e = Jo()),
                        Io--,
                        e === a ? (t = void 0) : ((So = t), (t = a)),
                        t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                      : ((So = r), (r = a)),
                    r
                  );
                })()),
                n !== a
                  ? (ko(),
                    (t = ei()) !== a
                      ? (ko(),
                        (e = So),
                        (o = Yo()) === a &&
                          (o = (function () {
                            var r, n, t, e;
                            return (
                              (r = So),
                              (n = u.substr(So, 6)).toLowerCase() === O
                                ? (So += 6)
                                : ((n = a), 0 === Io && Po(jn)),
                              n !== a
                                ? ((t = So),
                                  Io++,
                                  (e = Jo()),
                                  Io--,
                                  e === a ? (t = void 0) : ((So = t), (t = a)),
                                  t !== a ? (r = Ee()) : ((So = r), (r = a)))
                                : ((So = r), (r = a)),
                              r
                            );
                          })()),
                        o !== a
                          ? ((i = ko()),
                            (f = ei()) !== a
                              ? (e = o = [o, i, f])
                              : ((So = e), (e = a)))
                          : ((So = e), (e = a)),
                        e === a && (e = null),
                        (r = ye(t, e)))
                      : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function ei() {
              var r;
              return (
                (r = (function () {
                  var r, n;
                  if (((r = []), (n = ui()) !== a))
                    for (; n !== a; ) r.push(n), (n = ui());
                  else r = a;
                  return r !== a && (r = Ae(r)), r;
                })()),
                r !== a && (r = me(r)),
                r
              );
            }
            function ui() {
              var r;
              return (
                (r = u.charAt(So)),
                tn.test(r) ? So++ : ((r = a), 0 === Io && Po(Nn)),
                r
              );
            }
            function oi() {
              var r, n, t, e, o, i, f;
              return (
                (r = (function () {
                  var r, n, t, e, o, i, f, s;
                  return (
                    (r = So),
                    ko(),
                    (n = (function () {
                      var r, n, t, e;
                      return (
                        (r = So),
                        (n = u.substr(So, 6)).toLowerCase() === R
                          ? (So += 6)
                          : ((n = a), 0 === Io && Po(Fn)),
                        n !== a
                          ? ((t = So),
                            Io++,
                            (e = Jo()),
                            Io--,
                            e === a ? (t = void 0) : ((So = t), (t = a)),
                            t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                          : ((So = r), (r = a)),
                        r
                      );
                    })()),
                    n !== a && ii() !== a
                      ? ((t = (function () {
                          var r, n, t, e;
                          return (
                            (r = So),
                            (n = u.substr(So, 8)).toLowerCase() === N
                              ? (So += 8)
                              : ((n = a), 0 === Io && Po(Dn)),
                            n !== a
                              ? ((t = So),
                                Io++,
                                (e = Jo()),
                                Io--,
                                e === a ? (t = void 0) : ((So = t), (t = a)),
                                t !== a ? (r = Te()) : ((So = r), (r = a)))
                              : ((So = r), (r = a)),
                            r
                          );
                        })()),
                        t === a && (t = null),
                        ko(),
                        (e = (function () {
                          var r, n, t, e, o, i, f, s;
                          if (
                            ((r = So),
                            (n = (function () {
                              var r, n, t, e;
                              return (
                                (r = So),
                                (n = u.substr(So, 3)).toLowerCase() === j
                                  ? (So += 3)
                                  : ((n = a), 0 === Io && Po(Mn)),
                                n !== a
                                  ? ((t = So),
                                    Io++,
                                    (e = Jo()),
                                    Io--,
                                    e === a
                                      ? (t = void 0)
                                      : ((So = t), (t = a)),
                                    t !== a ? (r = Ne()) : ((So = r), (r = a)))
                                  : ((So = r), (r = a)),
                                r
                              );
                            })()),
                            n === a &&
                              ((n = So),
                              (t = ai()) !== a
                                ? ((e = So),
                                  Io++,
                                  (o = Jo()),
                                  Io--,
                                  o === a ? (e = void 0) : ((So = e), (e = a)),
                                  e !== a
                                    ? (n = t = [t, e])
                                    : ((So = n), (n = a)))
                                : ((So = n), (n = a)),
                              n === a && (n = ai())),
                            n !== a)
                          ) {
                            for (
                              t = [],
                                e = So,
                                o = ko(),
                                (i = Yo()) !== a
                                  ? ((f = ko()),
                                    (s = fi()) !== a
                                      ? (e = o = [o, i, f, s])
                                      : ((So = e), (e = a)))
                                  : ((So = e), (e = a));
                              e !== a;

                            )
                              t.push(e),
                                (e = So),
                                (o = ko()),
                                (i = Yo()) !== a
                                  ? ((f = ko()),
                                    (s = fi()) !== a
                                      ? (e = o = [o, i, f, s])
                                      : ((So = e), (e = a)))
                                  : ((So = e), (e = a));
                            r = Se();
                          } else (So = r), (r = a);
                          if (r === a)
                            if (((r = So), (n = fi()) !== a)) {
                              for (
                                t = [],
                                  e = So,
                                  o = ko(),
                                  (i = Yo()) !== a
                                    ? ((f = ko()),
                                      (s = fi()) !== a
                                        ? (e = o = [o, i, f, s])
                                        : ((So = e), (e = a)))
                                    : ((So = e), (e = a));
                                e !== a;

                              )
                                t.push(e),
                                  (e = So),
                                  (o = ko()),
                                  (i = Yo()) !== a
                                    ? ((f = ko()),
                                      (s = fi()) !== a
                                        ? (e = o = [o, i, f, s])
                                        : ((So = e), (e = a)))
                                    : ((So = e), (e = a));
                              r = Re(n, t);
                            } else (So = r), (r = a);
                          return r;
                        })()),
                        e !== a
                          ? (ko(),
                            (o = hi()) === a && (o = null),
                            ko(),
                            (i = mi()) === a && (i = null),
                            ko(),
                            (f = zo()) === a && (f = null),
                            ko(),
                            (s = ti()) === a && (s = null),
                            (r = Oe(t, e, o, i, f, s)))
                          : ((So = r), (r = a)))
                      : ((So = r), (r = a)),
                    r
                  );
                })()),
                r === a &&
                  ((r = So),
                  (n = So),
                  40 === u.charCodeAt(So)
                    ? ((t = T), So++)
                    : ((t = a), 0 === Io && Po(In)),
                  t !== a
                    ? ((e = ko()),
                      (o = oi()) !== a
                        ? ((i = ko()),
                          41 === u.charCodeAt(So)
                            ? ((f = S), So++)
                            : ((f = a), 0 === Io && Po(_n)),
                          f !== a
                            ? (n = t = [t, e, o, i, f])
                            : ((So = n), (n = a)))
                        : ((So = n), (n = a)))
                    : ((So = n), (n = a)),
                  n !== a && (n = xe(n)),
                  (r = n)),
                r
              );
            }
            function ii() {
              var r, n;
              if (((r = []), (n = Ho()) === a && (n = $o()), n !== a))
                for (; n !== a; ) r.push(n), (n = Ho()) === a && (n = $o());
              else r = a;
              return r;
            }
            function ai() {
              var r;
              return (
                42 === u.charCodeAt(So)
                  ? ((r = I), So++)
                  : ((r = a), 0 === Io && Po(Pn)),
                r
              );
            }
            function fi() {
              var r, n, t, e, u, o, i;
              return (
                (r = So),
                (n = So),
                (t = si()) !== a
                  ? ((e = ko()),
                    (u = vi()) !== a
                      ? (n = t = [t, e, u])
                      : ((So = n), (n = a)))
                  : ((So = n), (n = a)),
                n === a && (n = null),
                (t = ko()),
                (e = ai()) !== a ? (r = je(n)) : ((So = r), (r = a)),
                r === a &&
                  ((r = So),
                  (n = So),
                  (t = si()) !== a
                    ? ((e = ko()),
                      (u = vi()) !== a
                        ? ((o = ko()),
                          (i = si()) !== a
                            ? (n = t = [t, e, u, o, i])
                            : ((So = n), (n = a)))
                        : ((So = n), (n = a)))
                    : ((So = n), (n = a)),
                  n !== a
                    ? ((t = ko()),
                      (e = pi()) === a && (e = null),
                      (r = Ie(n, e)))
                    : ((So = r), (r = a)),
                  r === a &&
                    ((r = So),
                    (n = si()) !== a
                      ? ((t = ko()),
                        (e = pi()) === a && (e = null),
                        (r = _e(n, e)))
                      : ((So = r), (r = a)))),
                r
              );
            }
            function si() {
              var r, n;
              return (
                (r = So),
                (n = ci()) !== a && (Fe(n) ? a : void 0) !== a
                  ? (r = De(n))
                  : ((So = r), (r = a)),
                r === a && ((r = So), (n = Qo()) !== a && (n = Me(n)), (r = n)),
                r
              );
            }
            function ci() {
              var r, n, t, e;
              if (((r = So), (n = Jo()) !== a)) {
                for (t = [], e = li(); e !== a; ) t.push(e), (e = li());
                r = Pe(n, t);
              } else (So = r), (r = a);
              return r;
            }
            function li() {
              var r;
              return (
                (r = u.charAt(So)),
                en.test(r) ? So++ : ((r = a), 0 === Io && Po(Un)),
                r
              );
            }
            function vi() {
              var r;
              return (
                46 === u.charCodeAt(So)
                  ? ((r = _), So++)
                  : ((r = a), 0 === Io && Po(kn)),
                r
              );
            }
            function pi() {
              var r, n;
              return (
                (r = So),
                di() !== a && ii() !== a
                  ? ((n = (function () {
                      var r, n;
                      return (
                        (r = So),
                        (n = ci()) !== a && (He(n) ? a : void 0) !== a
                          ? (r = $e(n))
                          : ((So = r), (r = a)),
                        r === a &&
                          ((r = So), (n = Qo()) !== a && (n = Be(n)), (r = n)),
                        r
                      );
                    })()),
                    n !== a ? (r = Ue(n)) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r === a &&
                  ((r = So),
                  di(),
                  ko(),
                  (n = si()) !== a ? (r = ke(n)) : ((So = r), (r = a))),
                r
              );
            }
            function di() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 2)).toLowerCase() === F
                  ? (So += 2)
                  : ((n = a), 0 === Io && Po(Hn)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function hi() {
              var r, n, t;
              return (
                (r = So),
                (n = (function () {
                  var r, n, t, e;
                  return (
                    (r = So),
                    (n = u.substr(So, 4)).toLowerCase() === D
                      ? (So += 4)
                      : ((n = a), 0 === Io && Po($n)),
                    n !== a
                      ? ((t = So),
                        Io++,
                        (e = Jo()),
                        Io--,
                        e === a ? (t = void 0) : ((So = t), (t = a)),
                        t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                      : ((So = r), (r = a)),
                    r
                  );
                })()),
                n !== a
                  ? (ko(), (t = bi()) !== a ? (r = Ke(t)) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function bi() {
              var r, n, t, e;
              if (((r = So), (n = Ci()) !== a)) {
                for (t = [], e = gi(); e !== a; ) t.push(e), (e = gi());
                r = qe(n, t);
              } else (So = r), (r = a);
              return r;
            }
            function Ci() {
              var r, n, t;
              return (
                (r = So),
                (n = wi()) !== a
                  ? (ko(), (t = pi()) === a && (t = null), (r = ze(n, t)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function wi() {
              var r, n, t, e, u, o, i;
              return (
                (r = So),
                (n = si()) !== a
                  ? ((t = So),
                    (e = ko()),
                    (u = vi()) !== a
                      ? ((o = ko()),
                        (i = si()) !== a
                          ? (t = e = [e, u, o, i])
                          : ((So = t), (t = a)))
                      : ((So = t), (t = a)),
                    t === a && (t = null),
                    (r = Je(n, t)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function gi() {
              var r, n, t;
              return (
                (r = So),
                ko(),
                (n = Yo()) !== a
                  ? (ko(), (t = Ci()) !== a ? (r = Ye(t)) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r === a &&
                  ((r = So),
                  ko(),
                  (n = (function () {
                    var r, n, t, e;
                    return (
                      (r = So),
                      (n = (function () {
                        var r, n, t;
                        return (
                          (r = So),
                          (n = (function () {
                            var r, n, t, e;
                            return (
                              (r = So),
                              (n = u.substr(So, 4)).toLowerCase() === M
                                ? (So += 4)
                                : ((n = a), 0 === Io && Po(Bn)),
                              n !== a
                                ? ((t = So),
                                  Io++,
                                  (e = Jo()),
                                  Io--,
                                  e === a ? (t = void 0) : ((So = t), (t = a)),
                                  t !== a
                                    ? (r = n = [n, t])
                                    : ((So = r), (r = a)))
                                : ((So = r), (r = a)),
                              r
                            );
                          })()),
                          n !== a
                            ? ((t = ko()),
                              Li(),
                              ko(),
                              yi() !== a ? (r = Ve()) : ((So = r), (r = a)))
                            : ((So = r), (r = a)),
                          r === a &&
                            ((r = So),
                            (n = (function () {
                              var r, n, t, e;
                              return (
                                (r = So),
                                (n = u.substr(So, 5)).toLowerCase() === k
                                  ? (So += 5)
                                  : ((n = a), 0 === Io && Po(zn)),
                                n !== a
                                  ? ((t = So),
                                    Io++,
                                    (e = Jo()),
                                    Io--,
                                    e === a
                                      ? (t = void 0)
                                      : ((So = t), (t = a)),
                                    t !== a
                                      ? (r = n = [n, t])
                                      : ((So = r), (r = a)))
                                  : ((So = r), (r = a)),
                                r
                              );
                            })()),
                            n !== a
                              ? ((t = ko()),
                                Li(),
                                ko(),
                                yi() !== a ? (r = We()) : ((So = r), (r = a)))
                              : ((So = r), (r = a)),
                            r === a &&
                              ((r = So),
                              (n = So),
                              (t = (function () {
                                var r, n, t, e;
                                return (
                                  (r = So),
                                  (n = u.substr(So, 5)).toLowerCase() === H
                                    ? (So += 5)
                                    : ((n = a), 0 === Io && Po(Jn)),
                                  n !== a
                                    ? ((t = So),
                                      Io++,
                                      (e = Jo()),
                                      Io--,
                                      e === a
                                        ? (t = void 0)
                                        : ((So = t), (t = a)),
                                      t !== a
                                        ? (r = n = [n, t])
                                        : ((So = r), (r = a)))
                                    : ((So = r), (r = a)),
                                  r
                                );
                              })()),
                              t !== a
                                ? (n = t = [t, ko()])
                                : ((So = n), (n = a)),
                              n === a && (n = null),
                              (t = yi()) !== a
                                ? (r = Qe())
                                : ((So = r), (r = a)))),
                          r
                        );
                      })()),
                      n !== a
                        ? (ko(),
                          (t = Ci()) !== a
                            ? (ko(),
                              (e = (function () {
                                var r, n, t;
                                return (
                                  (r = So),
                                  (n = (function () {
                                    var r, n, t, e;
                                    return (
                                      (r = So),
                                      (n = u.substr(So, 2)).toLowerCase() === $
                                        ? (So += 2)
                                        : ((n = a), 0 === Io && Po(Yn)),
                                      n !== a
                                        ? ((t = So),
                                          Io++,
                                          (e = Jo()),
                                          Io--,
                                          e === a
                                            ? (t = void 0)
                                            : ((So = t), (t = a)),
                                          t !== a
                                            ? (r = n = [n, t])
                                            : ((So = r), (r = a)))
                                        : ((So = r), (r = a)),
                                      r
                                    );
                                  })()),
                                  n !== a
                                    ? (ko(),
                                      (t = Ai()) !== a
                                        ? (r = Xe(t))
                                        : ((So = r), (r = a)))
                                    : ((So = r), (r = a)),
                                  r
                                );
                              })()),
                              e === a && (e = null),
                              (r = Ge(n, t, e)))
                            : ((So = r), (r = a)))
                        : ((So = r), (r = a)),
                      r
                    );
                  })()),
                  n !== a ? (r = Ze(n)) : ((So = r), (r = a))),
                r
              );
            }
            function Li() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 5)).toLowerCase() === P
                  ? (So += 5)
                  : ((n = a), 0 === Io && Po(Kn)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function yi() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 4)).toLowerCase() === U
                  ? (So += 4)
                  : ((n = a), 0 === Io && Po(qn)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function mi() {
              var r, n, t;
              return (
                (r = So),
                (n = (function () {
                  var r, n, t, e;
                  return (
                    (r = So),
                    (n = u.substr(So, 5)).toLowerCase() === B
                      ? (So += 5)
                      : ((n = a), 0 === Io && Po(Zn)),
                    n !== a
                      ? ((t = So),
                        Io++,
                        (e = Jo()),
                        Io--,
                        e === a ? (t = void 0) : ((So = t), (t = a)),
                        t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                      : ((So = r), (r = a)),
                    r
                  );
                })()),
                n !== a
                  ? (ko(), (t = Ai()) !== a ? (r = ru(t)) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Ai() {
              var r, n, t, e, u, o, i, f;
              if (((r = So), (n = Ei()) !== a)) {
                for (
                  t = [],
                    e = So,
                    u = ko(),
                    (o = Ti()) === a && (o = xi()) === a && (o = Yo()),
                    o !== a
                      ? ((i = ko()),
                        (f = Ei()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((So = e), (e = a)))
                      : ((So = e), (e = a));
                  e !== a;

                )
                  t.push(e),
                    (e = So),
                    (u = ko()),
                    (o = Ti()) === a && (o = xi()) === a && (o = Yo()),
                    o !== a
                      ? ((i = ko()),
                        (f = Ei()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((So = e), (e = a)))
                      : ((So = e), (e = a));
                r = nu(n, t);
              } else (So = r), (r = a);
              return r;
            }
            function Ei() {
              var r, n, t, e, u, o, i, f;
              if (((r = So), (n = Oi()) !== a)) {
                for (
                  t = [],
                    e = So,
                    (u = ii()) !== a && (o = xi()) !== a
                      ? ((i = ko()),
                        (f = Oi()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((So = e), (e = a)))
                      : ((So = e), (e = a));
                  e !== a;

                )
                  t.push(e),
                    (e = So),
                    (u = ii()) !== a && (o = xi()) !== a
                      ? ((i = ko()),
                        (f = Oi()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((So = e), (e = a)))
                      : ((So = e), (e = a));
                r = tu(n, t);
              } else (So = r), (r = a);
              return r;
            }
            function xi() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 2)).toLowerCase() === K
                  ? (So += 2)
                  : ((n = a), 0 === Io && Po(Gn)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = eu()) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Oi() {
              var r, n, t, e, u, o, i, f;
              if (((r = So), (n = Si()) !== a)) {
                for (
                  t = [],
                    e = So,
                    (u = ii()) !== a && (o = Ti()) !== a
                      ? ((i = ko()),
                        (f = Si()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((So = e), (e = a)))
                      : ((So = e), (e = a));
                  e !== a;

                )
                  t.push(e),
                    (e = So),
                    (u = ii()) !== a && (o = Ti()) !== a
                      ? ((i = ko()),
                        (f = Si()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((So = e), (e = a)))
                      : ((So = e), (e = a));
                r = uu(n, t);
              } else (So = r), (r = a);
              return r;
            }
            function Ti() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 3)).toLowerCase() === q
                  ? (So += 3)
                  : ((n = a), 0 === Io && Po(Vn)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = ou()) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Si() {
              var r, n, t;
              return (
                (r = So),
                (n = Ri()) !== a
                  ? (ko(),
                    (t = (function () {
                      var r;
                      return (
                        (r = (function () {
                          var r, n, t, e, u, o, i;
                          if (
                            ((r = []),
                            (n = So),
                            (t = ko()),
                            (e = Ii()) !== a
                              ? ((u = ko()),
                                (o = _i()),
                                (i = (i = hu(o)) ? a : void 0) !== a
                                  ? (n = t = [t, e, u, o, i])
                                  : ((So = n), (n = a)))
                              : ((So = n), (n = a)),
                            n !== a)
                          )
                            for (; n !== a; )
                              r.push(n),
                                (n = So),
                                (t = ko()),
                                (e = Ii()) !== a
                                  ? ((u = ko()),
                                    (o = _i()),
                                    (i = (i = hu(o)) ? a : void 0) !== a
                                      ? (n = t = [t, e, u, o, i])
                                      : ((So = n), (n = a)))
                                  : ((So = n), (n = a));
                          else r = a;
                          return r !== a && (r = bu(r)), r;
                        })()),
                        r === a &&
                          (r = (function () {
                            var r, n, t;
                            return (
                              (r = So),
                              (n = (function () {
                                var r, n, t, e, o;
                                return (
                                  (r = So),
                                  (n = So),
                                  (t = (function () {
                                    var r, n, t, e;
                                    return (
                                      (r = So),
                                      (n = u.substr(So, 3)).toLowerCase() === Z
                                        ? (So += 3)
                                        : ((n = a), 0 === Io && Po(rt)),
                                      n !== a
                                        ? ((t = So),
                                          Io++,
                                          (e = Jo()),
                                          Io--,
                                          e === a
                                            ? (t = void 0)
                                            : ((So = t), (t = a)),
                                          t !== a
                                            ? (r = pu())
                                            : ((So = r), (r = a)))
                                        : ((So = r), (r = a)),
                                      r
                                    );
                                  })()),
                                  t !== a
                                    ? ((e = ko()),
                                      (o = ji()) !== a
                                        ? (n = t = [t, e, o])
                                        : ((So = n), (n = a)))
                                    : ((So = n), (n = a)),
                                  n !== a && (n = vu(n)),
                                  (r = n) === a && (r = ji()),
                                  r
                                );
                              })()),
                              n !== a
                                ? (ko(),
                                  (t = (function () {
                                    var r;
                                    return (
                                      (r = ei()) === a &&
                                        ((r = (function () {
                                          var r, n;
                                          return (
                                            (r = So),
                                            (n = (function () {
                                              var r, n, t, e;
                                              return (
                                                (r = So),
                                                (n = u.substr(
                                                  So,
                                                  4
                                                )).toLowerCase() === z
                                                  ? (So += 4)
                                                  : ((n = a),
                                                    0 === Io && Po(Wn)),
                                                n !== a
                                                  ? ((t = So),
                                                    Io++,
                                                    (e = Jo()),
                                                    Io--,
                                                    e === a
                                                      ? (t = void 0)
                                                      : ((So = t), (t = a)),
                                                    t !== a
                                                      ? (r = n = [n, t])
                                                      : ((So = r), (r = a)))
                                                  : ((So = r), (r = a)),
                                                r
                                              );
                                            })()),
                                            n !== a && (n = su()),
                                            (r = n) === a &&
                                              ((r = So),
                                              (n = (function () {
                                                var r, n, t, e;
                                                return (
                                                  (r = So),
                                                  (n = u.substr(
                                                    So,
                                                    5
                                                  )).toLowerCase() === J
                                                    ? (So += 5)
                                                    : ((n = a),
                                                      0 === Io && Po(Qn)),
                                                  n !== a
                                                    ? ((t = So),
                                                      Io++,
                                                      (e = Jo()),
                                                      Io--,
                                                      e === a
                                                        ? (t = void 0)
                                                        : ((So = t), (t = a)),
                                                      t !== a
                                                        ? (r = n = [n, t])
                                                        : ((So = r), (r = a)))
                                                    : ((So = r), (r = a)),
                                                  r
                                                );
                                              })()),
                                              n !== a && (n = cu()),
                                              (r = n)),
                                            r
                                          );
                                        })()),
                                        r === a && (r = Ni())),
                                      r
                                    );
                                  })()),
                                  t !== a
                                    ? (r = fu(n, t))
                                    : ((So = r), (r = a)))
                                : ((So = r), (r = a)),
                              r
                            );
                          })()),
                        r
                      );
                    })()),
                    t === a && (t = null),
                    (r = iu(n, t)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Ri() {
              var r;
              return (r = wi()) !== a && (r = au(r)), r;
            }
            function Ni() {
              var r;
              return (
                (r = (function () {
                  var r, n, t, e;
                  return (
                    (r = So),
                    (n = u.substr(So, 4)).toLowerCase() === Y
                      ? (So += 4)
                      : ((n = a), 0 === Io && Po(Xn)),
                    n !== a
                      ? ((t = So),
                        Io++,
                        (e = Jo()),
                        Io--,
                        e === a ? (t = void 0) : ((So = t), (t = a)),
                        t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                      : ((So = r), (r = a)),
                    r
                  );
                })()),
                r !== a && (r = lu()),
                r
              );
            }
            function ji() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 4)).toLowerCase() === G
                  ? (So += 4)
                  : ((n = a), 0 === Io && Po(nt)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = du()) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Ii() {
              var r;
              return (
                u.substr(So, 2) === V
                  ? ((r = V), (So += 2))
                  : ((r = a), 0 === Io && Po(tt)),
                r === a &&
                  (62 === u.charCodeAt(So)
                    ? ((r = W), So++)
                    : ((r = a), 0 === Io && Po(et)),
                  r === a &&
                    (u.substr(So, 2) === Q
                      ? ((r = Q), (So += 2))
                      : ((r = a), 0 === Io && Po(ut)),
                    r === a &&
                      (u.substr(So, 2) === X
                        ? ((r = X), (So += 2))
                        : ((r = a), 0 === Io && Po(ot)),
                      r === a &&
                        (60 === u.charCodeAt(So)
                          ? ((r = rr), So++)
                          : ((r = a), 0 === Io && Po(it)),
                        r === a &&
                          (u.substr(So, 2) === nr
                            ? ((r = nr), (So += 2))
                            : ((r = a), 0 === Io && Po(at)),
                          r === a &&
                            (61 === u.charCodeAt(So)
                              ? ((r = tr), So++)
                              : ((r = a), 0 === Io && Po(ft)),
                            r === a &&
                              (u.substr(So, 2) === er
                                ? ((r = er), (So += 2))
                                : ((r = a), 0 === Io && Po(st))))))))),
                r
              );
            }
            function _i() {
              var r, n, t, e;
              return (
                (r = Fi()),
                (n = So),
                (t = ko()),
                (e = vi()) !== a
                  ? (n = t = [t, e, ko(), Fi()])
                  : ((So = n), (n = a)),
                n === a && (n = null),
                Cu(r, n)
              );
            }
            function Fi() {
              var r, n, t;
              for (
                r = u.charAt(So),
                  un.test(r) ? So++ : ((r = a), 0 === Io && Po(ct)),
                  r === a && (r = null),
                  n = [],
                  t = li();
                t !== a;

              )
                n.push(t), (t = li());
              return (
                (t = u.charAt(So)),
                on.test(t) ? So++ : ((t = a), 0 === Io && Po(lt)),
                t === a && (t = null),
                wu(r, n, t)
              );
            }
            function Di() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 4)).toLowerCase() === or
                  ? (So += 4)
                  : ((n = a), 0 === Io && Po(pt)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Mi() {
              var r, n;
              return (
                (r = So),
                (n = (function () {
                  var r, n, t, e;
                  return (
                    (r = So),
                    (n = u.substr(So, 6)).toLowerCase() === ir
                      ? (So += 6)
                      : ((n = a), 0 === Io && Po(dt)),
                    n !== a
                      ? ((t = So),
                        Io++,
                        (e = Jo()),
                        Io--,
                        e === a ? (t = void 0) : ((So = t), (t = a)),
                        t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                      : ((So = r), (r = a)),
                    r
                  );
                })()),
                n !== a && (n = yu()),
                (r = n) === a &&
                  ((r = So),
                  (n = (function () {
                    var r, n, t, e;
                    return (
                      (r = So),
                      (n = u.substr(So, 7)).toLowerCase() === ar
                        ? (So += 7)
                        : ((n = a), 0 === Io && Po(ht)),
                      n !== a
                        ? ((t = So),
                          Io++,
                          (e = Jo()),
                          Io--,
                          e === a ? (t = void 0) : ((So = t), (t = a)),
                          t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                        : ((So = r), (r = a)),
                      r
                    );
                  })()),
                  n !== a && (n = mu()),
                  (r = n)),
                r
              );
            }
            function Pi() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 6)).toLowerCase() === fr
                  ? (So += 6)
                  : ((n = a), 0 === Io && Po(bt)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Ui() {
              var r, n;
              return (
                (r = So),
                ki() !== a
                  ? (ko(),
                    (n = (function () {
                      var r, n, t, e, u, o, i, f;
                      if (((r = So), (n = Ei()) !== a)) {
                        for (
                          t = [],
                            e = So,
                            u = ko(),
                            (o = Yo()) !== a
                              ? ((i = ko()),
                                (f = Ei()) !== a
                                  ? (e = u = [u, o, i, f])
                                  : ((So = e), (e = a)))
                              : ((So = e), (e = a));
                          e !== a;

                        )
                          t.push(e),
                            (e = So),
                            (u = ko()),
                            (o = Yo()) !== a
                              ? ((i = ko()),
                                (f = Ei()) !== a
                                  ? (e = u = [u, o, i, f])
                                  : ((So = e), (e = a)))
                              : ((So = e), (e = a));
                        r = Ou(n, t);
                      } else (So = r), (r = a);
                      return r;
                    })()),
                    n !== a
                      ? (ko(), Hi() !== a ? (r = xu(n)) : ((So = r), (r = a)))
                      : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function ki() {
              var r;
              return (
                40 === u.charCodeAt(So)
                  ? ((r = T), So++)
                  : ((r = a), 0 === Io && Po(In)),
                r
              );
            }
            function Hi() {
              var r;
              return (
                41 === u.charCodeAt(So)
                  ? ((r = S), So++)
                  : ((r = a), 0 === Io && Po(_n)),
                r
              );
            }
            function $i() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 3)).toLowerCase() === sr
                  ? (So += 3)
                  : ((n = a), 0 === Io && Po(Ct)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = Su()) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Bi() {
              var r, n, t, e, u, o, i, f;
              if (((r = So), (n = Ki()) !== a)) {
                for (
                  t = [],
                    e = So,
                    u = ko(),
                    (o = Yo()) !== a
                      ? ((i = ko()),
                        (f = Ki()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((So = e), (e = a)))
                      : ((So = e), (e = a));
                  e !== a;

                )
                  t.push(e),
                    (e = So),
                    (u = ko()),
                    (o = Yo()) !== a
                      ? ((i = ko()),
                        (f = Ki()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((So = e), (e = a)))
                      : ((So = e), (e = a));
                r = Ru(n, t);
              } else (So = r), (r = a);
              return r;
            }
            function Ki() {
              var r, n, t, e, o, i, f, s;
              return (
                (r = So),
                (n = So),
                (t = si()) !== a
                  ? ((e = ko()),
                    (o = vi()) !== a
                      ? (n = t = [t, e, o])
                      : ((So = n), (n = a)))
                  : ((So = n), (n = a)),
                n === a && (n = null),
                (t = ko()),
                (e = zi()) !== a
                  ? ((o = ko()),
                    61 === u.charCodeAt(So)
                      ? ((i = tr), So++)
                      : ((i = a), 0 === Io && Po(ft)),
                    i !== a
                      ? (ko(),
                        (f = Ri()) !== a
                          ? (r = Nu(n, e, f))
                          : ((So = r), (r = a)))
                      : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r === a &&
                  ((r = So),
                  (n = So),
                  (t = si()) !== a
                    ? ((e = ko()),
                      (o = vi()) !== a
                        ? (n = t = [t, e, o])
                        : ((So = n), (n = a)))
                    : ((So = n), (n = a)),
                  n === a && (n = null),
                  (t = ko()),
                  (e = zi()) !== a
                    ? ((o = ko()),
                      61 === u.charCodeAt(So)
                        ? ((i = tr), So++)
                        : ((i = a), 0 === Io && Po(ft)),
                      i !== a
                        ? (ko(),
                          (f = Pi()) !== a
                            ? (ko(),
                              ki() !== a
                                ? (ko(),
                                  (s = qi()) !== a
                                    ? (ko(),
                                      Hi() !== a
                                        ? (r = ju(n, e, s))
                                        : ((So = r), (r = a)))
                                    : ((So = r), (r = a)))
                                : ((So = r), (r = a)))
                            : ((So = r), (r = a)))
                        : ((So = r), (r = a)))
                    : ((So = r), (r = a))),
                r
              );
            }
            function qi() {
              var r, n, t;
              return (
                (r = So),
                (n = si()) !== a
                  ? (ko(),
                    vi() !== a
                      ? (ko(),
                        (t = Go()) !== a ? (r = Iu(n, t)) : ((So = r), (r = a)))
                      : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r === a && ((r = So), (n = Go()) !== a && (n = _u(n)), (r = n)),
                r
              );
            }
            function zi() {
              var r, n;
              return (
                (r = So),
                (n = Vo()) !== a && (n = Fu(n)),
                (r = n) === a && (r = Qo()),
                r
              );
            }
            function Ji() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 4)).toLowerCase() === lr
                  ? (So += 4)
                  : ((n = a), 0 === Io && Po(gt)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = Pu()) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Yi() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 5)).toLowerCase() === vr
                  ? (So += 5)
                  : ((n = a), 0 === Io && Po(Lt)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = Uu()) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Zi() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 6)).toLowerCase() === pr
                  ? (So += 6)
                  : ((n = a), 0 === Io && Po(yt)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Gi() {
              var r, n, t, e, o;
              return (
                (r = So),
                (n = Vi()) === a && (n = null),
                ko(),
                (t = (function () {
                  var r, n, t;
                  return (
                    (r = So),
                    (n = u.substr(So, 9)).toLowerCase() === wr
                      ? (So += 9)
                      : ((n = a), 0 === Io && Po(Ot)),
                    n !== a
                      ? (ko(),
                        (t = u.substr(So, 3)).toLowerCase() === sr
                          ? (So += 3)
                          : ((t = a), 0 === Io && Po(Ct)),
                        t !== a ? (r = Yu()) : ((So = r), (r = a)))
                      : ((So = r), (r = a)),
                    r
                  );
                })()),
                t === a &&
                  ((t = u.substr(So, 7)).toLowerCase() === hr
                    ? (So += 7)
                    : ((t = a), 0 === Io && Po(At)),
                  t === a &&
                    ((t = u.substr(So, 7)).toLowerCase() === br
                      ? (So += 7)
                      : ((t = a), 0 === Io && Po(Et)))),
                t !== a
                  ? (ko(),
                    (e = (function () {
                      var r;
                      return (
                        61 === u.charCodeAt(So)
                          ? ((r = tr), So++)
                          : ((r = a), 0 === Io && Po(ft)),
                        r
                      );
                    })()),
                    e === a && (e = null),
                    ko(),
                    (o = (function () {
                      var r;
                      return (
                        (r = (function () {
                          var r;
                          return (r = ci()) !== a && (r = Gu(r)), r;
                        })()),
                        r === a &&
                          (r = (function () {
                            var r;
                            return (
                              (r = Xo()) === a &&
                                (r = ri()) === a &&
                                (r = ni()),
                              r
                            );
                          })()),
                        r
                      );
                    })()),
                    o !== a ? (r = Ju(n, t, e, o)) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Vi() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 7)).toLowerCase() === Cr
                  ? (So += 7)
                  : ((n = a), 0 === Io && Po(xt)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Wi() {
              var r, n, t, e;
              return (
                (r = So),
                (n = zi()) !== a
                  ? (ko(),
                    (t = (function () {
                      var r, n;
                      return (
                        (r = (function () {
                          var r;
                          return (
                            (r = u.substr(So, 6)).toLowerCase() === Tr
                              ? (So += 6)
                              : ((r = a), 0 === Io && Po(Mt)),
                            r === a &&
                              ((r = u.substr(So, 6)).toLowerCase() === Sr
                                ? (So += 6)
                                : ((r = a), 0 === Io && Po(Pt)),
                              r === a &&
                                ((r = u.substr(So, 7)).toLowerCase() === Rr
                                  ? (So += 7)
                                  : ((r = a), 0 === Io && Po(Ut)),
                                r === a &&
                                  ((r = u.substr(So, 9)).toLowerCase() === Nr
                                    ? (So += 9)
                                    : ((r = a), 0 === Io && Po(kt)),
                                  r === a &&
                                    ((r = u.substr(So, 4)).toLowerCase() === Y
                                      ? (So += 4)
                                      : ((r = a), 0 === Io && Po(Ht)),
                                    r === a &&
                                      ((r = u.substr(So, 6)).toLowerCase() ===
                                      jr
                                        ? (So += 6)
                                        : ((r = a), 0 === Io && Po($t)),
                                      r === a &&
                                        ((r = u.substr(So, 6)).toLowerCase() ===
                                        Ir
                                          ? (So += 6)
                                          : ((r = a), 0 === Io && Po(Bt)))))))),
                            r
                          );
                        })()) === a &&
                          ((r = So),
                          (n = u.substr(So, 6)).toLowerCase() === gr
                            ? (So += 6)
                            : ((n = a), 0 === Io && Po(Tt)),
                          n !== a && (n = Vu(n)),
                          (r = n) === a &&
                            ((r = So),
                            (n = u.substr(So, 5)).toLowerCase() === Lr
                              ? (So += 5)
                              : ((n = a), 0 === Io && Po(St)),
                            n !== a && (n = Wu(n)),
                            (r = n) === a &&
                              ((r = So),
                              (n = u.substr(So, 4)).toLowerCase() === yr
                                ? (So += 4)
                                : ((n = a), 0 === Io && Po(Rt)),
                              n !== a && (n = Qu(n)),
                              (r = n) === a &&
                                ((r = (function () {
                                  var r;
                                  return (
                                    (r = u.substr(So, 4)).toLowerCase() === _r
                                      ? (So += 4)
                                      : ((r = a), 0 === Io && Po(Kt)),
                                    r !== a && (r = io()),
                                    r
                                  );
                                })()),
                                r === a &&
                                  ((r = So),
                                  (n = u.substr(So, 4)).toLowerCase() === mr
                                    ? (So += 4)
                                    : ((n = a), 0 === Io && Po(Nt)),
                                  n !== a && (n = Xu(n)),
                                  (r = n) === a &&
                                    ((r = So),
                                    (n = u.substr(So, 11)).toLowerCase() === Ar
                                      ? (So += 11)
                                      : ((n = a), 0 === Io && Po(jt)),
                                    n !== a && (n = ro(n)),
                                    (r = n) === a &&
                                      ((r = So),
                                      (n = u.substr(So, 10)).toLowerCase() ===
                                      Er
                                        ? (So += 10)
                                        : ((n = a), 0 === Io && Po(It)),
                                      n !== a && (n = no(n)),
                                      (r = n) === a &&
                                        ((r = So),
                                        (n = u.substr(So, 8)).toLowerCase() ===
                                        xr
                                          ? (So += 8)
                                          : ((n = a), 0 === Io && Po(_t)),
                                        n !== a && (n = to(n)),
                                        (r = n) === a &&
                                          ((r = So),
                                          (n = u.substr(
                                            So,
                                            3
                                          )).toLowerCase() === Or
                                            ? (So += 3)
                                            : ((n = a), 0 === Io && Po(Ft)),
                                          n !== a && (n = eo(n)),
                                          (r = n) === a &&
                                            ((r = So),
                                            (n = u.substr(
                                              So,
                                              3
                                            )).toLowerCase() === sr
                                              ? (So += 3)
                                              : ((n = a), 0 === Io && Po(Dt)),
                                            n !== a && (n = uo(n)),
                                            (r = n))))))))))),
                        r
                      );
                    })()),
                    t === a && (t = null),
                    ko(),
                    (e = (function () {
                      var r, n, t, e, u, o;
                      if (((r = So), (n = Qi()) !== a)) {
                        for (
                          ko(),
                            t = [],
                            e = So,
                            u = ko(),
                            (o = Qi()) !== a
                              ? (e = u = [u, o])
                              : ((So = e), (e = a));
                          e !== a;

                        )
                          t.push(e),
                            (e = So),
                            (u = ko()),
                            (o = Qi()) !== a
                              ? (e = u = [u, o])
                              : ((So = e), (e = a));
                        r = oo(n, t);
                      } else (So = r), (r = a);
                      return r;
                    })()),
                    e === a && (e = null),
                    (r = Zu(n, t, e)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function Qi() {
              var r, n, t;
              return (
                (r = So),
                (n = (function () {
                  var r;
                  return (
                    (r = (function () {
                      var r, n, t, e;
                      return (
                        (r = So),
                        (n = u.substr(So, 8)).toLowerCase() === kr
                          ? (So += 8)
                          : ((n = a), 0 === Io && Po(Gt)),
                        n !== a
                          ? ((t = So),
                            Io++,
                            (e = Jo()),
                            Io--,
                            e === a ? (t = void 0) : ((So = t), (t = a)),
                            t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                          : ((So = r), (r = a)),
                        r
                      );
                    })()),
                    r !== a && (r = vo()),
                    r
                  );
                })()),
                n === a && (n = Ni()),
                n !== a && (n = ao(n)),
                (r = n) === a &&
                  ((r = So),
                  (n = (function () {
                    var r, n;
                    return (
                      (r = So),
                      Vi() !== a
                        ? (ko(),
                          (n = Ei()) !== a ? (r = po(n)) : ((So = r), (r = a)))
                        : ((So = r), (r = a)),
                      r
                    );
                  })()),
                  n !== a && (n = fo(n)),
                  (r = n) === a &&
                    ((r = So),
                    (n = u.substr(So, 14)).toLowerCase() === Fr
                      ? (So += 14)
                      : ((n = a), 0 === Io && Po(qt)),
                    n === a &&
                      ((n = u.substr(So, 13)).toLowerCase() === Dr
                        ? (So += 13)
                        : ((n = a), 0 === Io && Po(zt))),
                    n !== a && (n = so(n)),
                    (r = n) === a &&
                      ((r = So),
                      (n = u.substr(So, 6)).toLowerCase() === Mr
                        ? (So += 6)
                        : ((n = a), 0 === Io && Po(Jt)),
                      n !== a
                        ? (ko(),
                          (t = u.substr(So, 3)).toLowerCase() === Pr
                            ? (So += 3)
                            : ((t = a), 0 === Io && Po(Yt)),
                          t === a && (t = null),
                          (r = co(t)))
                        : ((So = r), (r = a)),
                      r === a &&
                        ((r = So),
                        (n = u.substr(So, 7)).toLowerCase() === Ur
                          ? (So += 7)
                          : ((n = a), 0 === Io && Po(Zt)),
                        n === a && (n = null),
                        ko(),
                        (t = u.substr(So, 3)).toLowerCase() === Pr
                          ? (So += 3)
                          : ((t = a), 0 === Io && Po(Yt)),
                        t !== a ? (r = lo(n)) : ((So = r), (r = a)))))),
                r
              );
            }
            function Xi() {
              var r;
              return (
                (r = (function () {
                  var r, n, t, e;
                  return (
                    (r = So),
                    (n = (function () {
                      var r, n, t, e;
                      return (
                        (r = So),
                        (n = u.substr(So, 3)).toLowerCase() === $r
                          ? (So += 3)
                          : ((n = a), 0 === Io && Po(Wt)),
                        n !== a
                          ? ((t = So),
                            Io++,
                            (e = Jo()),
                            Io--,
                            e === a ? (t = void 0) : ((So = t), (t = a)),
                            t !== a ? (r = wo()) : ((So = r), (r = a)))
                          : ((So = r), (r = a)),
                        r
                      );
                    })()),
                    n !== a
                      ? (ko(),
                        (t = ra()) === a && (t = null),
                        ko(),
                        (e = Wi()) !== a ? (r = Co(t, e)) : ((So = r), (r = a)))
                      : ((So = r), (r = a)),
                    r
                  );
                })()) === a &&
                  (r = (function () {
                    var r, n, t;
                    return (
                      (r = So),
                      Ji() !== a
                        ? (ko(),
                          (n = ra()) === a && (n = null),
                          ko(),
                          (t = qi()) !== a
                            ? (r = Lo(n, t))
                            : ((So = r), (r = a)))
                        : ((So = r), (r = a)),
                      r
                    );
                  })()) === a &&
                  (r = (function () {
                    var r, n, t, e;
                    return (
                      (r = So),
                      (n = (function () {
                        var r, n, t, e;
                        return (
                          (r = So),
                          (n = u.substr(So, 6)).toLowerCase() === Kr
                            ? (So += 6)
                            : ((n = a), 0 === Io && Po(Xt)),
                          n !== a
                            ? ((t = So),
                              Io++,
                              (e = Jo()),
                              Io--,
                              e === a ? (t = void 0) : ((So = t), (t = a)),
                              t !== a ? (r = mo()) : ((So = r), (r = a)))
                            : ((So = r), (r = a)),
                          r
                        );
                      })()),
                      n !== a
                        ? (ko(),
                          (t = ra()) === a && (t = null),
                          ko(),
                          (e = Wi()) !== a
                            ? (ko(), na(), (r = yo(t, e)))
                            : ((So = r), (r = a)))
                        : ((So = r), (r = a)),
                      r
                    );
                  })()) === a &&
                  (r = (function () {
                    var r, n, t, e, o;
                    return (
                      (r = So),
                      (n = u.substr(So, 6)).toLowerCase() === qr
                        ? (So += 6)
                        : ((n = a), 0 === Io && Po(re)),
                      n !== a
                        ? (ko(),
                          (t = ra()) === a && (t = null),
                          ko(),
                          (e = qi()) !== a
                            ? (ko(),
                              (o = Wi()) !== a
                                ? (ko(), na(), (r = Ao(t, e, o)))
                                : ((So = r), (r = a)))
                            : ((So = r), (r = a)))
                        : ((So = r), (r = a)),
                      r
                    );
                  })()),
                r
              );
            }
            function ra() {
              var r, n, t, e;
              return (
                (r = So),
                (n = u.substr(So, 6)).toLowerCase() === Br
                  ? (So += 6)
                  : ((n = a), 0 === Io && Po(Qt)),
                n !== a
                  ? ((t = So),
                    Io++,
                    (e = Jo()),
                    Io--,
                    e === a ? (t = void 0) : ((So = t), (t = a)),
                    t !== a ? (r = go()) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function na() {
              var r, n, t;
              return (
                (r = So),
                (n = u.substr(So, 5)).toLowerCase() === zr
                  ? (So += 5)
                  : ((n = a), 0 === Io && Po(ne)),
                n === a &&
                  ((n = u.substr(So, 5)).toLowerCase() === Jr
                    ? (So += 5)
                    : ((n = a), 0 === Io && Po(te))),
                n !== a
                  ? (ko(),
                    (t = qi()) !== a ? (r = Eo(n, t)) : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            function ta() {
              var r, n, t, e;
              return (
                (r = So),
                (n = wi()) !== a
                  ? (ko(),
                    (t = (function () {
                      var r, n, t, e;
                      return (
                        (r = So),
                        (n = u.substr(So, 2)).toLowerCase() === Zr
                          ? (So += 2)
                          : ((n = a), 0 === Io && Po(ue)),
                        n !== a
                          ? ((t = So),
                            Io++,
                            (e = Jo()),
                            Io--,
                            e === a ? (t = void 0) : ((So = t), (t = a)),
                            t !== a ? (r = n = [n, t]) : ((So = r), (r = a)))
                          : ((So = r), (r = a)),
                        r
                      );
                    })()),
                    t !== a
                      ? (ko(),
                        (e = wi()) !== a ? (r = To(n, e)) : ((So = r), (r = a)))
                      : ((So = r), (r = a)))
                  : ((So = r), (r = a)),
                r
              );
            }
            var ea = {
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
            function ua(r) {
              return n[r] || void 0;
            }
            if (
              ('init config' === u && (n = o),
              (r.config = function () {
                return n;
              }),
              (r.getConfigValue = ua),
              (i = c()),
              o.peg$library)
            )
              return {
                peg$result: i,
                peg$currPos: So,
                peg$FAILED: a,
                peg$maxFailExpected: jo,
                peg$maxFailPos: No
              };
            if (i !== a && So === u.length) return i;
            throw (
              (i !== a && So < u.length && Po({ type: 'end' }),
              (function (r, n, t) {
                return new e(e.buildMessage(r, n), r, n, t);
              })(
                jo,
                No < u.length ? u.charAt(No) : null,
                No < u.length ? Mo(No, No + 1) : Mo(No, No)
              ))
            );
          }
        }
      );
    })();
    (e.SyntaxError.prototype.name = 'PeggySyntaxError'),
      (r.parse = e.parse),
      (r.PeggySyntaxError = e.SyntaxError);
  })(l);
  var v = t(l),
    p = (function () {
      return c(
        function r() {
          o(this, r), v.parse('init config');
        },
        [
          {
            key: 'parse',
            value: function (r) {
              return v.parse(r);
            }
          },
          {
            key: 'config',
            value: function (r) {
              return v.parse('init config', { options: r }), !0;
            }
          },
          {
            key: 'getConfig',
            value: function () {
              // @ts-ignore
              return v.config();
            }
          },
          {
            key: 'getConfigValue',
            value: function (r) {
              // @ts-ignore
              return v.getConfigValue(r);
            }
          }
        ]
      );
    })();
  return (
    (r.default = p), Object.defineProperty(r, '__esModule', { value: !0 }), r
  );
})({});

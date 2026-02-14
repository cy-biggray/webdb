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
              s = { start: ei },
              c = ei,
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
              N = 'select',
              R = 'distinct',
              I = 'all',
              j = '*',
              _ = '.',
              F = 'as',
              D = 'from',
              P = 'left',
              M = 'outer',
              U = 'join',
              k = 'right',
              B = 'inner',
              H = 'on',
              $ = 'or',
              K = 'and',
              G = 'true',
              q = 'false',
              z = 'null',
              J = 'not',
              Y = 'like',
              Z = '>=',
              V = '>',
              W = '<=',
              Q = '<>',
              X = '<',
              rr = '==',
              nr = '=',
              tr = '!=',
              er = 'in',
              ur = 'between',
              or = 'is',
              ir = 'where',
              ar = 'group',
              fr = 'having',
              sr = 'delete',
              cr = 'into',
              lr = 'insert',
              vr = 'replace',
              pr = 'values',
              dr = 'set',
              hr = 'update',
              br = 'drop',
              Cr = 'table',
              wr = 'database',
              gr = 'create',
              Lr = 'charset',
              yr = 'collate',
              mr = 'default',
              Ar = 'character',
              Er = 'object',
              xr = 'array',
              Or = 'date',
              Tr = 'file',
              Sr = 'arraybuffer',
              Nr = 'typedarray',
              Rr = 'dataview',
              Ir = 'map',
              jr = 'number',
              _r = 'string',
              Fr = 'boolean',
              Dr = 'undefined',
              Pr = 'symbol',
              Mr = 'bigint',
              Ur = 'blob',
              kr = 'auto_increment',
              Br = 'autoincrement',
              Hr = 'unique',
              $r = 'key',
              Kr = 'primary',
              Gr = 'not null',
              qr = 'alter',
              zr = 'add',
              Jr = 'column',
              Yr = 'modify',
              Zr = 'change',
              Vr = 'after',
              Wr = 'first',
              Qr = 'rename',
              Xr = 'to',
              rn = /^[ \t\n\r]/,
              nn = /^[\n\r]/,
              tn = /^[A-Za-z_]/,
              en = /^[A-Za-z0-9_:]/,
              un = /^[^"]/,
              on = /^[^']/,
              an = /^[^`]/,
              fn = /^[0-9]/,
              sn = /^[A-Za-z0-9_]/,
              cn = /^[{'"]/,
              ln = /^['"}]/,
              vn = Xo([' ', '\t', '\n', '\r'], !1, !1),
              pn = Qo('/*', !1),
              dn = Qo('*/', !1),
              hn = { type: 'any' },
              bn = Qo('--', !1),
              Cn = Qo('#', !1),
              wn = Xo(['\n', '\r'], !1, !1),
              gn = Qo(';', !1),
              Ln = Qo('init config', !1),
              yn = Qo('ORDER', !0),
              mn = Xo([['A', 'Z'], ['a', 'z'], '_'], !1, !1),
              An = Qo('BY', !0),
              En = Qo(',', !1),
              xn = Xo([['A', 'Z'], ['a', 'z'], ['0', '9'], '_', ':'], !1, !1),
              On = Qo('"', !1),
              Tn = Xo(['"'], !0, !1),
              Sn = Qo("'", !1),
              Nn = Xo(["'"], !0, !1),
              Rn = Qo('`', !1),
              In = Xo(['`'], !0, !1),
              jn = Qo('DESC', !0),
              _n = Qo('ASC', !0),
              Fn = Qo('LIMIT', !0),
              Dn = Xo([['0', '9']], !1, !1),
              Pn = Qo('OFFSET', !0),
              Mn = Qo('(', !1),
              Un = Qo(')', !1),
              kn = Qo('SELECT', !0),
              Bn = Qo('DISTINCT', !0),
              Hn = Qo('ALL', !0),
              $n = Qo('*', !1),
              Kn = Xo([['A', 'Z'], ['a', 'z'], ['0', '9'], '_'], !1, !1),
              Gn = Qo('.', !1),
              qn = Qo('AS', !0),
              zn = Qo('FROM', !0),
              Jn = Qo('LEFT', !0),
              Yn = Qo('OUTER', !0),
              Zn = Qo('JOIN', !0),
              Vn = Qo('RIGHT', !0),
              Wn = Qo('INNER', !0),
              Qn = Qo('ON', !0),
              Xn = Qo('OR', !0),
              rt = Qo('AND', !0),
              nt = Qo('TRUE', !0),
              tt = Qo('FALSE', !0),
              et = Qo('NULL', !0),
              ut = Qo('NOT', !0),
              ot = Qo('LIKE', !0),
              it = Qo('>=', !1),
              at = Qo('>', !1),
              ft = Qo('<=', !1),
              st = Qo('<>', !1),
              ct = Qo('<', !1),
              lt = Qo('==', !1),
              vt = Qo('=', !1),
              pt = Qo('!=', !1),
              dt = Xo(['{', "'", '"'], !1, !1),
              ht = Xo(["'", '"', '}'], !1, !1),
              bt = Qo('IN', !0),
              Ct = Qo('BETWEEN', !0),
              wt = Qo('IS', !0),
              gt = Qo('WHERE', !0),
              Lt = Qo('GROUP', !0),
              yt = Qo('HAVING', !0),
              mt = Qo('DELETE', !0),
              At = Qo('INTO', !0),
              Et = Qo('INSERT', !0),
              xt = Qo('REPLACE', !0),
              Ot = Qo('VALUES', !0),
              Tt = Qo('SET', !0),
              St = Qo('UPDATE', !0),
              Nt = Qo('DROP', !0),
              Rt = Qo('TABLE', !0),
              It = Qo('DATABASE', !0),
              jt = Qo('CREATE', !0),
              _t = Qo('CHARSET', !0),
              Ft = Qo('COLLATE', !0),
              Dt = Qo('DEFAULT', !0),
              Pt = Qo('CHARACTER', !0),
              Mt = Qo('object', !0),
              Ut = Qo('array', !0),
              kt = Qo('date', !0),
              Bt = Qo('file', !0),
              Ht = Qo('arraybuffer', !0),
              $t = Qo('typedarray', !0),
              Kt = Qo('dataview', !0),
              Gt = Qo('map', !0),
              qt = Qo('set', !0),
              zt = Qo('number', !0),
              Jt = Qo('string', !0),
              Yt = Qo('boolean', !0),
              Zt = Qo('undefined', !0),
              Vt = Qo('null', !0),
              Wt = Qo('symbol', !0),
              Qt = Qo('bigint', !0),
              Xt = Qo('blob', !0),
              re = Qo('AUTO_INCREMENT', !0),
              ne = Qo('AUTOINCREMENT', !0),
              te = Qo('UNIQUE', !0),
              ee = Qo('KEY', !0),
              ue = Qo('PRIMARY', !0),
              oe = Qo('NOT NULL', !0),
              ie = Qo('ALTER', !0),
              ae = Qo('ADD', !0),
              fe = Qo('COLUMN', !0),
              se = Qo('MODIFY', !0),
              ce = Qo('CHANGE', !0),
              le = Qo('after', !0),
              ve = Qo('first', !0),
              pe = Qo('RENAME', !0),
              de = Qo('TO', !0),
              he = function (r) {
                return r;
              },
              be = function (r, n) {
                return r;
              },
              Ce = function () {
                return 'success!!';
              },
              we = function (r, n, t, e) {
                return r;
              },
              ge = function (r) {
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
              ye = function (r, n) {
                return { field: r, sequence: n || 'ASC' };
              },
              me = function (r) {
                return !0 === ja[r.toUpperCase()];
              },
              Ae = function (r) {
                return r;
              },
              Ee = function (r, n) {
                return r + n.join('');
              },
              xe = function (r) {
                return r;
              },
              Oe = function (r) {
                return r.join('');
              },
              Te = function (r) {
                return r.join('');
              },
              Se = function (r) {
                return r.join('');
              },
              Ne = function () {
                return 'DESC';
              },
              Re = function () {
                return 'ASC';
              },
              Ie = function (r, n) {
                return n ? r + ',' + n[2] : r;
              },
              je = function (r) {
                return r;
              },
              _e = function (r) {
                return r.join('');
              },
              Fe = function () {
                return 'OFFSET';
              },
              De = function (r) {
                return t(t({}, r[2]), { parentheses_symbol: !0 });
              },
              Pe = function (r, n, t, e, u, o, i, a) {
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
              Me = function () {
                return 'DISTINCT';
              },
              Ue = function (r, n) {
                return [{ name: '*' }];
              },
              ke = function (r, n) {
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
              Be = function () {
                return 'ALL';
              },
              He = function (r) {
                return r && r[0], { name: '*' };
              },
              $e = function (r, n) {
                return { name: r[0] + '' + r[2] + r[4], as: n };
              },
              Ke = function (r, n) {
                return { name: r, as: n };
              },
              Ge = function (r) {
                return !0 === ja[r.toUpperCase()];
              },
              qe = function (r) {
                return r;
              },
              ze = function (r) {
                return r;
              },
              Je = function (r, n) {
                return r + n.join('');
              },
              Ye = function (r) {
                return r;
              },
              Ze = function (r) {
                return r;
              },
              Ve = function (r) {
                if (!0 === ja[r.toUpperCase()])
                  throw new Error(
                    'Error: ' +
                      JSON.stringify(r) +
                      ' is a reserved word, can not as alias clause'
                  );
                return !1;
              },
              We = function (r) {
                return r;
              },
              Qe = function (r) {
                return r;
              },
              Xe = function (r) {
                return r;
              },
              ru = function (r, n) {
                var t = [],
                  e = [];
                if ((r && t.push(r), !n)) return { froms: t, joins: e };
                for (var u = 0; u < n.length; u++) {
                  var o = n[u];
                  o.type ? e.push(o) : t.push(o);
                }
                return { froms: t, joins: e };
              },
              nu = function (r, n) {
                return { name: r, as: n || '' };
              },
              tu = function (r, n) {
                return n ? r + '.' + n[3] : r;
              },
              eu = function (r) {
                return r;
              },
              uu = function (r) {
                return r;
              },
              ou = function (r, n, t) {
                var e = n || {};
                return { name: e.name, as: e.as, type: r, on: t || [] };
              },
              iu = function () {
                return 'LEFT JOIN';
              },
              au = function () {
                return 'RIGHT JOIN';
              },
              fu = function () {
                return 'INNER JOIN';
              },
              su = function (r) {
                return r;
              },
              cu = function (r, n) {
                var t = [];
                if ((r && (t = t.concat(r)), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e].pop();
                  t = t.concat(u);
                }
                return t;
              },
              lu = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  t.push(u.pop());
                }
                return t;
              },
              vu = function () {
                return 'OR';
              },
              pu = function (r, n) {
                var t = {};
                if ((r && Object.assign(t, r), n))
                  for (var e = 0; e < n.length; e++) {
                    var u = n[e].pop();
                    Object.assign(t, u);
                  }
                return t;
              },
              du = function () {
                return 'AND';
              },
              hu = function (r, n) {
                var t;
                return ((t = {})[r] = n), t;
              },
              bu = function (r) {
                return r;
              },
              Cu = function (r, n) {
                return { attr: 'like', value: n };
              },
              wu = function () {
                return !0;
              },
              gu = function () {
                return !1;
              },
              Lu = function () {
                return 'null';
              },
              yu = function (r) {
                return r[0] + ' ' + r[2];
              },
              mu = function () {
                return 'NOT';
              },
              Au = function () {
                return 'LIKE';
              },
              Eu = function (r) {
                return (
                  '[object String]' === Object.prototype.toString.call(r) &&
                  ja[r.toUpperCase()]
                );
              },
              xu = function (r) {
                return { attr: r[0][1], value: r[0][3] };
              },
              Ou = function (r, n) {
                return n ? r + '.' + n[3] : r;
              },
              Tu = function (r, n, t) {
                if ((r && !t) || (!r && t))
                  throw new Error('ident effective parm identifier error');
                var e = n.join('');
                return r || t
                  ? r.match(/'"/)
                    ? r + e + t
                    : (_a && _a(e)) || e
                  : e;
              },
              Su = function (r, n) {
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
              Nu = function () {
                return 'IN';
              },
              Ru = function (r, n) {
                return { attr: 'between', value: [r, n] };
              },
              Iu = function () {
                return 'BETWEEN';
              },
              ju = function (r, n) {
                return { attr: r ? '!=' : '=', value: n };
              },
              _u = function () {
                return 'IS';
              },
              Fu = function () {
                return null;
              },
              Du = function (r) {
                return r;
              },
              Pu = function (r, n) {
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
              Mu = function (r, n) {
                return r + '.' + n;
              },
              Uu = function (r) {
                return r;
              },
              ku = function (r) {
                return r.trim();
              },
              Bu = function (r, n, t, e, u) {
                return { from: n.froms, where: t, order: e, limit: u };
              },
              Hu = function (r, n, t) {
                return { into: n, values: t };
              },
              $u = function () {
                return 'insert';
              },
              Ku = function () {
                return 'replace';
              },
              Gu = function (r) {
                return r;
              },
              qu = function (r, n) {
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
              zu = function (r) {
                return r;
              },
              Ju = function (r, n) {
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
              Yu = function (r, n, t) {
                return { into: n, values: t };
              },
              Zu = function () {
                return 'SET';
              },
              Vu = function (r, n) {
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
              Wu = function (r, n, t) {
                var e = { key: { name: n, table: '' }, value: t };
                return r && (e.key.table = r[0]), e;
              },
              Qu = function (r, n, t) {
                return {
                  column: n,
                  value: t,
                  table: r && r[0],
                  keyword: 'values'
                };
              },
              Xu = function (r) {
                return r;
              },
              ro = function (r, n, t, e, u) {
                return {
                  from: r.froms || '',
                  set: n || [],
                  where: t,
                  order: e,
                  limit: u
                };
              },
              no = function (r, n, t) {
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
              to = function () {
                return 'DROP';
              },
              eo = function () {
                return 'TABLE';
              },
              uo = function (r, n, t) {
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
              oo = function () {
                return 'DATABASE';
              },
              io = function (r, n, t) {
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
              ao = function (r, n, t, e) {
                return { type: 'createDatabase', name: t, definition: e };
              },
              fo = function (r, n) {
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
              so = function (r, n) {
                return r;
              },
              co = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && Array.isArray(u) && t.push(u[1]);
                }
                return t;
              },
              lo = function (r, n, t, e) {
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
              vo = function () {
                return 'CHARACTER SET';
              },
              po = function (r, n, t) {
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
              ho = function (r) {
                return r;
              },
              bo = function (r) {
                return r.toLowerCase();
              },
              Co = function (r) {
                return r.toLowerCase();
              },
              wo = function (r) {
                return r.toLowerCase();
              },
              go = function (r) {
                return r.toLowerCase();
              },
              Lo = function (r) {
                return r.toLowerCase();
              },
              yo = function (r) {
                return r.toLowerCase();
              },
              mo = function (r) {
                return r.toLowerCase();
              },
              Ao = function (r) {
                return r.toLowerCase();
              },
              Eo = function (r) {
                return r.toLowerCase();
              },
              xo = function (r, n) {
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
              Oo = function () {
                return 'blob';
              },
              To = function (r) {
                return r;
              },
              So = function (r) {
                return r;
              },
              No = function (r) {
                return r.toLowerCase();
              },
              Ro = function (r) {
                var n = ['unique'];
                return r && n.push(r), n.join(' ').toLowerCase('');
              },
              Io = function (r) {
                var n = [];
                return (
                  r && n.push('primary'),
                  n.push('key'),
                  n.join(' ').toLowerCase('')
                );
              },
              jo = function () {
                return 'not null';
              },
              _o = function (r) {
                return r;
              },
              Fo = function (r, n) {
                return { name: r, actions: n || [] };
              },
              Do = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n || !n.length)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && u.length && t.push(u[3]);
                }
                return t;
              },
              Po = function (r, n) {
                return { action: 'add', field: n };
              },
              Mo = function () {
                return 'ADD';
              },
              Uo = function () {
                return 'COLUMN';
              },
              ko = function (r, n) {
                return { action: 'drop', field: { name: n } };
              },
              Bo = function (r, n, t) {
                return { action: 'modify', field: n };
              },
              Ho = function () {
                return 'MODIFY';
              },
              $o = function (r, n, t, e) {
                return { action: 'change', field: t };
              },
              Ko = function (r, n) {
                return { keyword: r, expr: n };
              },
              Go = function (r) {
                return r;
              },
              qo = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n || !n.length)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  u && u.length && t.push(u[3]);
                }
                return t;
              },
              zo = function (r, n) {
                return { oldName: r, name: n };
              },
              Jo = 0 | o.peg$currPos,
              Yo = [{ line: 1, column: 1 }],
              Zo = Jo,
              Vo = o.peg$maxFailExpected || [],
              Wo = 0 | o.peg$silentFails;
            if (o.startRule) {
              if (!(o.startRule in s))
                throw new Error(
                  'Can\'t start parsing from rule "' + o.startRule + '".'
                );
              c = s[o.startRule];
            }
            function Qo(r, n) {
              return { type: 'literal', text: r, ignoreCase: n };
            }
            function Xo(r, n, t) {
              return { type: 'class', parts: r, inverted: n, ignoreCase: t };
            }
            function ri(r) {
              var n,
                t = Yo[r];
              if (t) return t;
              if (r >= Yo.length) n = Yo.length - 1;
              else for (n = r; !Yo[--n]; );
              for (t = { line: (t = Yo[n]).line, column: t.column }; n < r; )
                10 === u.charCodeAt(n)
                  ? (t.line++, (t.column = 1))
                  : t.column++,
                  n++;
              return (Yo[r] = t), t;
            }
            function ni(r, n, t) {
              var e = ri(r),
                u = ri(n),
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
            function ti(r) {
              Jo < Zo || (Jo > Zo && ((Zo = Jo), (Vo = [])), Vo.push(r));
            }
            function ei() {
              var r, n;
              return (
                (r = Jo),
                ui(),
                (n = (function () {
                  var r, n, t, e, o, i;
                  if (
                    ((r = Jo),
                    (n = (function () {
                      var r;
                      return (
                        (r = (function () {
                          var r, n;
                          return (
                            (r = Jo),
                            (n = Ti()) !== a
                              ? (ui(), ci(), ui(), Ai(), (r = we(n)))
                              : ((Jo = r), (r = a)),
                            r
                          );
                        })()),
                        r === a &&
                          ((r = (function () {
                            var r, n, t, e, o, i, f;
                            return (
                              (r = Jo),
                              (n = (function () {
                                var r, n, t, e;
                                return (
                                  (r = Jo),
                                  (n = u.substr(Jo, 6)).toLowerCase() === hr
                                    ? (Jo += 6)
                                    : ((n = a), 0 === Wo && ti(St)),
                                  n !== a
                                    ? ((t = Jo),
                                      Wo++,
                                      (e = vi()),
                                      Wo--,
                                      e === a
                                        ? (t = void 0)
                                        : ((Jo = t), (t = a)),
                                      t !== a
                                        ? (r = n = [n, t])
                                        : ((Jo = r), (r = a)))
                                    : ((Jo = r), (r = a)),
                                  r
                                );
                              })()),
                              n !== a
                                ? (ui(),
                                  (t = Ui()) !== a
                                    ? (ui(),
                                      ba() !== a
                                        ? (ui(),
                                          (e = Ca()) !== a
                                            ? (ui(),
                                              (o = sa()) === a && (o = null),
                                              ui(),
                                              (i = ci()) === a && (i = null),
                                              ui(),
                                              (f = Ai()) === a && (f = null),
                                              (r = ro(t, e, o, i, f)))
                                            : ((Jo = r), (r = a)))
                                        : ((Jo = r), (r = a)))
                                    : ((Jo = r), (r = a)))
                                : ((Jo = r), (r = a)),
                              r
                            );
                          })()),
                          r === a &&
                            ((r = (function () {
                              var r, n, t, e;
                              return (
                                (r = Jo),
                                (n = pa()) !== a
                                  ? (ui(),
                                    va(),
                                    ui(),
                                    (t = Bi()) !== a
                                      ? (ui(),
                                        (e = (function () {
                                          var r, n;
                                          return (
                                            (r = Jo),
                                            da() !== a
                                              ? (ui(),
                                                (n = (function () {
                                                  var r, n, t, e, u, o, i, f;
                                                  if (
                                                    ((r = Jo), (n = ha()) !== a)
                                                  ) {
                                                    for (
                                                      t = [],
                                                        e = Jo,
                                                        u = ui(),
                                                        (o = di()) !== a
                                                          ? ((i = ui()),
                                                            (f = ha()) !== a
                                                              ? (e = u =
                                                                  [u, o, i, f])
                                                              : ((Jo = e),
                                                                (e = a)))
                                                          : ((Jo = e), (e = a));
                                                      e !== a;

                                                    )
                                                      t.push(e),
                                                        (e = Jo),
                                                        (u = ui()),
                                                        (o = di()) !== a
                                                          ? ((i = ui()),
                                                            (f = ha()) !== a
                                                              ? (e = u =
                                                                  [u, o, i, f])
                                                              : ((Jo = e),
                                                                (e = a)))
                                                          : ((Jo = e), (e = a));
                                                    r = qu(n, t);
                                                  } else (Jo = r), (r = a);
                                                  return r;
                                                })()),
                                                n !== a
                                                  ? (r = Gu(n))
                                                  : ((Jo = r), (r = a)))
                                              : ((Jo = r), (r = a)),
                                            r
                                          );
                                        })()),
                                        e !== a
                                          ? (ui(), (r = Hu(n, t, e)))
                                          : ((Jo = r), (r = a)))
                                      : ((Jo = r), (r = a)))
                                  : ((Jo = r), (r = a)),
                                r
                              );
                            })()),
                            r === a &&
                              ((r = (function () {
                                var r, n, t, e;
                                return (
                                  (r = Jo),
                                  (n = pa()) !== a
                                    ? (ui(),
                                      va() !== a
                                        ? (ui(),
                                          (t = Bi()) !== a
                                            ? (ui(),
                                              ba() !== a
                                                ? (ui(),
                                                  (e = Ca()) !== a
                                                    ? (ui(), (r = Yu(n, t, e)))
                                                    : ((Jo = r), (r = a)))
                                                : ((Jo = r), (r = a)))
                                            : ((Jo = r), (r = a)))
                                        : ((Jo = r), (r = a)))
                                    : ((Jo = r), (r = a)),
                                  r
                                );
                              })()),
                              r === a &&
                                ((r = (function () {
                                  var r, n, t, e, o, i, f;
                                  return (
                                    (r = Jo),
                                    (n = (function () {
                                      var r, n, t, e;
                                      return (
                                        (r = Jo),
                                        (n = u.substr(Jo, 6)).toLowerCase() ===
                                        sr
                                          ? (Jo += 6)
                                          : ((n = a), 0 === Wo && ti(mt)),
                                        n !== a
                                          ? ((t = Jo),
                                            Wo++,
                                            (e = vi()),
                                            Wo--,
                                            e === a
                                              ? (t = void 0)
                                              : ((Jo = t), (t = a)),
                                            t !== a
                                              ? (r = n = [n, t])
                                              : ((Jo = r), (r = a)))
                                          : ((Jo = r), (r = a)),
                                        r
                                      );
                                    })()),
                                    n !== a
                                      ? (ui(),
                                        (t = Ui()) === a && (t = null),
                                        ui(),
                                        (e = Mi()) !== a
                                          ? (ui(),
                                            (o = sa()) === a && (o = null),
                                            ui(),
                                            (i = ci()) === a && (i = null),
                                            ui(),
                                            (f = Ai()) === a && (f = null),
                                            (r = Bu(t, e, o, i, f)))
                                          : ((Jo = r), (r = a)))
                                      : ((Jo = r), (r = a)),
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
                                          (r = Jo),
                                          (n = La()) !== a
                                            ? (ui(),
                                              (t = ya()) !== a
                                                ? (ui(),
                                                  (e = Ui()) !== a
                                                    ? (r = no(n, t, e))
                                                    : ((Jo = r), (r = a)))
                                                : ((Jo = r), (r = a)))
                                            : ((Jo = r), (r = a)),
                                          r
                                        );
                                      })()),
                                      r === a &&
                                        (r = (function () {
                                          var r, n, t, e;
                                          return (
                                            (r = Jo),
                                            (n = La()) !== a
                                              ? (ui(),
                                                (t = ma()) !== a
                                                  ? (ui(),
                                                    (e = Ui()) !== a
                                                      ? (r = uo(n, t, e))
                                                      : ((Jo = r), (r = a)))
                                                  : ((Jo = r), (r = a)))
                                              : ((Jo = r), (r = a)),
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
                                            (r = Jo),
                                            (n = Aa()) !== a
                                              ? (ui(),
                                                ya() !== a
                                                  ? (ui(),
                                                    (t = Bi()) !== a
                                                      ? (ui(),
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
                                                            ((r = Jo),
                                                            oa() !== a)
                                                          )
                                                            if (
                                                              (ui(),
                                                              (n = Oa()) !== a)
                                                            ) {
                                                              for (
                                                                t = [],
                                                                  e = Jo,
                                                                  u = ui(),
                                                                  (o = di()) !==
                                                                  a
                                                                    ? ((i =
                                                                        ui()),
                                                                      (f =
                                                                        Oa()) !==
                                                                      a
                                                                        ? (e =
                                                                            u =
                                                                              [
                                                                                u,
                                                                                o,
                                                                                i,
                                                                                f
                                                                              ])
                                                                        : ((Jo =
                                                                            e),
                                                                          (e =
                                                                            a)))
                                                                    : ((Jo = e),
                                                                      (e = a));
                                                                e !== a;

                                                              )
                                                                t.push(e),
                                                                  (e = Jo),
                                                                  (u = ui()),
                                                                  (o = di()) !==
                                                                  a
                                                                    ? ((i =
                                                                        ui()),
                                                                      (f =
                                                                        Oa()) !==
                                                                      a
                                                                        ? (e =
                                                                            u =
                                                                              [
                                                                                u,
                                                                                o,
                                                                                i,
                                                                                f
                                                                              ])
                                                                        : ((Jo =
                                                                            e),
                                                                          (e =
                                                                            a)))
                                                                    : ((Jo = e),
                                                                      (e = a));
                                                              (e = ui()),
                                                                (u = ia()) !== a
                                                                  ? (r = fo(
                                                                      n,
                                                                      t
                                                                    ))
                                                                  : ((Jo = r),
                                                                    (r = a));
                                                            } else
                                                              (Jo = r), (r = a);
                                                          else
                                                            (Jo = r), (r = a);
                                                          return r;
                                                        })()),
                                                        e === a && (e = null),
                                                        ui(),
                                                        (r = io(n, t, e)))
                                                      : ((Jo = r), (r = a)))
                                                  : ((Jo = r), (r = a)))
                                              : ((Jo = r), (r = a)),
                                            r
                                          );
                                        })()),
                                        r === a &&
                                          (r = (function () {
                                            var r, n, t, e, u;
                                            return (
                                              (r = Jo),
                                              (n = Aa()) !== a
                                                ? (ui(),
                                                  (t = ma()) !== a
                                                    ? (ui(),
                                                      (e = (function () {
                                                        var r, n, t, e, u, o, i;
                                                        return (
                                                          (r = Jo),
                                                          (n = ji()) === a &&
                                                            (n = mi()),
                                                          n !== a
                                                            ? ((t = Jo),
                                                              (e = ui()),
                                                              (u = Fi()) !== a
                                                                ? ((o = ui()),
                                                                  (i = ji()) ===
                                                                    a &&
                                                                    (i = mi()),
                                                                  i !== a
                                                                    ? (t = e =
                                                                        [
                                                                          e,
                                                                          u,
                                                                          o,
                                                                          i
                                                                        ])
                                                                    : ((Jo = t),
                                                                      (t = a)))
                                                                : ((Jo = t),
                                                                  (t = a)),
                                                              t === a &&
                                                                (t = null),
                                                              (r = so(n)))
                                                            : ((Jo = r),
                                                              (r = a)),
                                                          r
                                                        );
                                                      })()),
                                                      e !== a
                                                        ? (ui(),
                                                          (u = (function () {
                                                            var r,
                                                              n,
                                                              t,
                                                              e,
                                                              u,
                                                              o;
                                                            if (
                                                              ((r = Jo),
                                                              (n = Ea()) !== a)
                                                            ) {
                                                              for (
                                                                t = [],
                                                                  e = Jo,
                                                                  u = ui(),
                                                                  (o = Ea()) !==
                                                                  a
                                                                    ? (e = u =
                                                                        [u, o])
                                                                    : ((Jo = e),
                                                                      (e = a));
                                                                e !== a;

                                                              )
                                                                t.push(e),
                                                                  (e = Jo),
                                                                  (u = ui()),
                                                                  (o = Ea()) !==
                                                                  a
                                                                    ? (e = u =
                                                                        [u, o])
                                                                    : ((Jo = e),
                                                                      (e = a));
                                                              r = co(n, t);
                                                            } else
                                                              (Jo = r), (r = a);
                                                            return r;
                                                          })()),
                                                          u === a && (u = null),
                                                          (r = ao(n, t, e, u)))
                                                        : ((Jo = r), (r = a)))
                                                    : ((Jo = r), (r = a)))
                                                : ((Jo = r), (r = a)),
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
                                          (r = Jo),
                                          (n = (function () {
                                            var r, n, t, e;
                                            return (
                                              (r = Jo),
                                              (n = u.substr(
                                                Jo,
                                                6
                                              )).toLowerCase() === Qr
                                                ? (Jo += 6)
                                                : ((n = a), 0 === Wo && ti(pe)),
                                              n !== a
                                                ? ((t = Jo),
                                                  Wo++,
                                                  (e = vi()),
                                                  Wo--,
                                                  e === a
                                                    ? (t = void 0)
                                                    : ((Jo = t), (t = a)),
                                                  t !== a
                                                    ? (r = n = [n, t])
                                                    : ((Jo = r), (r = a)))
                                                : ((Jo = r), (r = a)),
                                              r
                                            );
                                          })()),
                                          n !== a
                                            ? (ui(),
                                              ya() !== a
                                                ? (ui(),
                                                  (t = (function () {
                                                    var r, n, t, e, u, o, i, f;
                                                    if (
                                                      ((r = Jo),
                                                      (n = Ia()) !== a)
                                                    ) {
                                                      for (
                                                        t = [],
                                                          e = Jo,
                                                          u = ui(),
                                                          (o = di()) !== a
                                                            ? ((i = ui()),
                                                              (f = Ia()) !== a
                                                                ? (e = u =
                                                                    [
                                                                      u,
                                                                      o,
                                                                      i,
                                                                      f
                                                                    ])
                                                                : ((Jo = e),
                                                                  (e = a)))
                                                            : ((Jo = e),
                                                              (e = a));
                                                        e !== a;

                                                      )
                                                        t.push(e),
                                                          (e = Jo),
                                                          (u = ui()),
                                                          (o = di()) !== a
                                                            ? ((i = ui()),
                                                              (f = Ia()) !== a
                                                                ? (e = u =
                                                                    [
                                                                      u,
                                                                      o,
                                                                      i,
                                                                      f
                                                                    ])
                                                                : ((Jo = e),
                                                                  (e = a)))
                                                            : ((Jo = e),
                                                              (e = a));
                                                      r = qo(n, t);
                                                    } else (Jo = r), (r = a);
                                                    return r;
                                                  })()),
                                                  t !== a
                                                    ? (r = Go(t))
                                                    : ((Jo = r), (r = a)))
                                                : ((Jo = r), (r = a)))
                                            : ((Jo = r), (r = a)),
                                          r
                                        );
                                      })()),
                                      r === a &&
                                        (r = (function () {
                                          var r, n, t, e;
                                          return (
                                            (r = Jo),
                                            (n = (function () {
                                              var r, n, t, e;
                                              return (
                                                (r = Jo),
                                                (n = u.substr(
                                                  Jo,
                                                  5
                                                )).toLowerCase() === qr
                                                  ? (Jo += 5)
                                                  : ((n = a),
                                                    0 === Wo && ti(ie)),
                                                n !== a
                                                  ? ((t = Jo),
                                                    Wo++,
                                                    (e = vi()),
                                                    Wo--,
                                                    e === a
                                                      ? (t = void 0)
                                                      : ((Jo = t), (t = a)),
                                                    t !== a
                                                      ? (r = n = [n, t])
                                                      : ((Jo = r), (r = a)))
                                                  : ((Jo = r), (r = a)),
                                                r
                                              );
                                            })()),
                                            n !== a
                                              ? (ui(),
                                                ya() !== a
                                                  ? (ui(),
                                                    (t = Bi()) !== a
                                                      ? (ui(),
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
                                                            ((r = Jo),
                                                            (n = Sa()) !== a)
                                                          ) {
                                                            for (
                                                              t = [],
                                                                e = Jo,
                                                                u = ui(),
                                                                (o = di()) !== a
                                                                  ? ((i = ui()),
                                                                    (f =
                                                                      Sa()) !==
                                                                    a
                                                                      ? (e = u =
                                                                          [
                                                                            u,
                                                                            o,
                                                                            i,
                                                                            f
                                                                          ])
                                                                      : ((Jo =
                                                                          e),
                                                                        (e =
                                                                          a)))
                                                                  : ((Jo = e),
                                                                    (e = a));
                                                              e !== a;

                                                            )
                                                              t.push(e),
                                                                (e = Jo),
                                                                (u = ui()),
                                                                (o = di()) !== a
                                                                  ? ((i = ui()),
                                                                    (f =
                                                                      Sa()) !==
                                                                    a
                                                                      ? (e = u =
                                                                          [
                                                                            u,
                                                                            o,
                                                                            i,
                                                                            f
                                                                          ])
                                                                      : ((Jo =
                                                                          e),
                                                                        (e =
                                                                          a)))
                                                                  : ((Jo = e),
                                                                    (e = a));
                                                            r = Do(n, t);
                                                          } else
                                                            (Jo = r), (r = a);
                                                          return r;
                                                        })()),
                                                        e !== a
                                                          ? (r = Fo(t, e))
                                                          : ((Jo = r), (r = a)))
                                                      : ((Jo = r), (r = a)))
                                                  : ((Jo = r), (r = a)))
                                              : ((Jo = r), (r = a)),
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
                        e = Jo,
                        o = ui(),
                        (i = si()) !== a
                          ? (e = o = [o, i])
                          : ((Jo = e), (e = a));
                      e !== a;

                    )
                      t.push(e),
                        (e = Jo),
                        (o = ui()),
                        (i = si()) !== a
                          ? (e = o = [o, i])
                          : ((Jo = e), (e = a));
                    r = be(n);
                  } else (Jo = r), (r = a);
                  return r;
                })()),
                n !== a ? (r = he(n)) : ((Jo = r), (r = a)),
                r === a &&
                  (r = (function () {
                    var r;
                    return (
                      u.substr(Jo, 11) === b
                        ? ((r = b), (Jo += 11))
                        : ((r = a), 0 === Wo && ti(Ln)),
                      r !== a && (r = Ce()),
                      r
                    );
                  })()),
                r
              );
            }
            function ui() {
              var r, n;
              for (r = [], (n = oi()) === a && (n = ii()); n !== a; )
                r.push(n), (n = oi()) === a && (n = ii());
              return r;
            }
            function oi() {
              var r;
              return (
                (r = u.charAt(Jo)),
                rn.test(r) ? Jo++ : ((r = a), 0 === Wo && ti(vn)),
                r
              );
            }
            function ii() {
              var r;
              return (
                (r = (function () {
                  var r, n, t, e, o, i;
                  if (
                    ((r = Jo),
                    u.substr(Jo, 2) === l
                      ? ((n = l), (Jo += 2))
                      : ((n = a), 0 === Wo && ti(pn)),
                    n !== a)
                  ) {
                    for (
                      t = [],
                        e = Jo,
                        o = Jo,
                        Wo++,
                        u.substr(Jo, 2) === v
                          ? ((i = v), (Jo += 2))
                          : ((i = a), 0 === Wo && ti(dn)),
                        Wo--,
                        i === a ? (o = void 0) : ((Jo = o), (o = a)),
                        o !== a && (i = ai()) !== a
                          ? (e = o = [o, i])
                          : ((Jo = e), (e = a));
                      e !== a;

                    )
                      t.push(e),
                        (e = Jo),
                        (o = Jo),
                        Wo++,
                        u.substr(Jo, 2) === v
                          ? ((i = v), (Jo += 2))
                          : ((i = a), 0 === Wo && ti(dn)),
                        Wo--,
                        i === a ? (o = void 0) : ((Jo = o), (o = a)),
                        o !== a && (i = ai()) !== a
                          ? (e = o = [o, i])
                          : ((Jo = e), (e = a));
                    u.substr(Jo, 2) === v
                      ? ((e = v), (Jo += 2))
                      : ((e = a), 0 === Wo && ti(dn)),
                      e !== a ? (r = n = [n, t, e]) : ((Jo = r), (r = a));
                  } else (Jo = r), (r = a);
                  return r;
                })()) === a &&
                  (r = (function () {
                    var r, n, t, e, o, i;
                    if (
                      ((r = Jo),
                      u.substr(Jo, 2) === p
                        ? ((n = p), (Jo += 2))
                        : ((n = a), 0 === Wo && ti(bn)),
                      n !== a)
                    ) {
                      for (
                        t = [],
                          e = Jo,
                          o = Jo,
                          Wo++,
                          i = fi(),
                          Wo--,
                          i === a ? (o = void 0) : ((Jo = o), (o = a)),
                          o !== a && (i = ai()) !== a
                            ? (e = o = [o, i])
                            : ((Jo = e), (e = a));
                        e !== a;

                      )
                        t.push(e),
                          (e = Jo),
                          (o = Jo),
                          Wo++,
                          (i = fi()),
                          Wo--,
                          i === a ? (o = void 0) : ((Jo = o), (o = a)),
                          o !== a && (i = ai()) !== a
                            ? (e = o = [o, i])
                            : ((Jo = e), (e = a));
                      r = n = [n, t];
                    } else (Jo = r), (r = a);
                    return r;
                  })()) === a &&
                  (r = (function () {
                    var r, n, t, e, o, i;
                    if (
                      ((r = Jo),
                      35 === u.charCodeAt(Jo)
                        ? ((n = d), Jo++)
                        : ((n = a), 0 === Wo && ti(Cn)),
                      n !== a)
                    ) {
                      for (
                        t = [],
                          e = Jo,
                          o = Jo,
                          Wo++,
                          i = fi(),
                          Wo--,
                          i === a ? (o = void 0) : ((Jo = o), (o = a)),
                          o !== a && (i = ai()) !== a
                            ? (e = o = [o, i])
                            : ((Jo = e), (e = a));
                        e !== a;

                      )
                        t.push(e),
                          (e = Jo),
                          (o = Jo),
                          Wo++,
                          (i = fi()),
                          Wo--,
                          i === a ? (o = void 0) : ((Jo = o), (o = a)),
                          o !== a && (i = ai()) !== a
                            ? (e = o = [o, i])
                            : ((Jo = e), (e = a));
                      r = n = [n, t];
                    } else (Jo = r), (r = a);
                    return r;
                  })()),
                r
              );
            }
            function ai() {
              var r;
              return (
                u.length > Jo
                  ? ((r = u.charAt(Jo)), Jo++)
                  : ((r = a), 0 === Wo && ti(hn)),
                r
              );
            }
            function fi() {
              var r, n;
              if (
                ((r = (function () {
                  var r, n;
                  return (
                    (r = Jo),
                    Wo++,
                    u.length > Jo
                      ? ((n = u.charAt(Jo)), Jo++)
                      : ((n = a), 0 === Wo && ti(hn)),
                    Wo--,
                    n === a ? (r = void 0) : ((Jo = r), (r = a)),
                    r
                  );
                })()),
                r === a)
              )
                if (
                  ((r = []),
                  (n = u.charAt(Jo)),
                  nn.test(n) ? Jo++ : ((n = a), 0 === Wo && ti(wn)),
                  n !== a)
                )
                  for (; n !== a; )
                    r.push(n),
                      (n = u.charAt(Jo)),
                      nn.test(n) ? Jo++ : ((n = a), 0 === Wo && ti(wn));
                else r = a;
              return r;
            }
            function si() {
              var r;
              return (
                59 === u.charCodeAt(Jo)
                  ? ((r = h), Jo++)
                  : ((r = a), 0 === Wo && ti(gn)),
                r
              );
            }
            function ci() {
              var r, n;
              return (
                (r = Jo),
                li() !== a
                  ? (ui(),
                    pi() !== a
                      ? (ui(),
                        (n = (function () {
                          var r, n, t, e, u, o, i, f;
                          if (((r = Jo), (n = hi()) !== a)) {
                            for (
                              t = [],
                                e = Jo,
                                u = ui(),
                                (o = di()) !== a
                                  ? ((i = ui()),
                                    (f = hi()) !== a
                                      ? (e = u = [u, o, i, f])
                                      : ((Jo = e), (e = a)))
                                  : ((Jo = e), (e = a));
                              e !== a;

                            )
                              t.push(e),
                                (e = Jo),
                                (u = ui()),
                                (o = di()) !== a
                                  ? ((i = ui()),
                                    (f = hi()) !== a
                                      ? (e = u = [u, o, i, f])
                                      : ((Jo = e), (e = a)))
                                  : ((Jo = e), (e = a));
                            r = Le(n, t);
                          } else (Jo = r), (r = a);
                          return r;
                        })()),
                        n !== a ? (r = ge(n)) : ((Jo = r), (r = a)))
                      : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function li() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 5)).toLowerCase() === C
                  ? (Jo += 5)
                  : ((n = a), 0 === Wo && ti(yn)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function vi() {
              var r;
              return (
                (r = u.charAt(Jo)),
                tn.test(r) ? Jo++ : ((r = a), 0 === Wo && ti(mn)),
                r
              );
            }
            function pi() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 2)).toLowerCase() === w
                  ? (Jo += 2)
                  : ((n = a), 0 === Wo && ti(An)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function di() {
              var r;
              return (
                44 === u.charCodeAt(Jo)
                  ? ((r = g), Jo++)
                  : ((r = a), 0 === Wo && ti(En)),
                r
              );
            }
            function hi() {
              var r, n, t;
              return (
                (r = Jo),
                (n = bi()) !== a
                  ? (ui(),
                    (t = (function () {
                      var r, n, t, e;
                      return (
                        (r = Jo),
                        (n = u.substr(Jo, 4)).toLowerCase() === A
                          ? (Jo += 4)
                          : ((n = a), 0 === Wo && ti(jn)),
                        n !== a
                          ? ((t = Jo),
                            Wo++,
                            (e = vi()),
                            Wo--,
                            e === a ? (t = void 0) : ((Jo = t), (t = a)),
                            t !== a ? (r = Ne()) : ((Jo = r), (r = a)))
                          : ((Jo = r), (r = a)),
                        r
                      );
                    })()),
                    t === a &&
                      (t = (function () {
                        var r, n, t, e;
                        return (
                          (r = Jo),
                          (n = u.substr(Jo, 3)).toLowerCase() === E
                            ? (Jo += 3)
                            : ((n = a), 0 === Wo && ti(_n)),
                          n !== a
                            ? ((t = Jo),
                              Wo++,
                              (e = vi()),
                              Wo--,
                              e === a ? (t = void 0) : ((Jo = t), (t = a)),
                              t !== a ? (r = Re()) : ((Jo = r), (r = a)))
                            : ((Jo = r), (r = a)),
                          r
                        );
                      })()),
                    t === a && (t = null),
                    (r = ye(n, t)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function bi() {
              var r, n;
              return (
                (r = Jo),
                (n = Ci()) !== a && (me(n) ? a : void 0) !== a
                  ? (r = Ae(n))
                  : ((Jo = r), (r = a)),
                r === a && (r = gi()),
                r
              );
            }
            function Ci() {
              var r, n, t, e;
              if (((r = Jo), (n = vi()) !== a)) {
                for (t = [], e = wi(); e !== a; ) t.push(e), (e = wi());
                r = Ee(n, t);
              } else (Jo = r), (r = a);
              return r;
            }
            function wi() {
              var r;
              return (
                (r = u.charAt(Jo)),
                en.test(r) ? Jo++ : ((r = a), 0 === Wo && ti(xn)),
                r
              );
            }
            function gi() {
              var r;
              return (
                (r = Li()) === a && (r = yi()) === a && (r = mi()),
                r !== a && (r = xe(r)),
                r
              );
            }
            function Li() {
              var r, n, t, e;
              if (
                ((r = Jo),
                34 === u.charCodeAt(Jo)
                  ? ((n = L), Jo++)
                  : ((n = a), 0 === Wo && ti(On)),
                n !== a)
              ) {
                if (
                  ((t = []),
                  (e = u.charAt(Jo)),
                  un.test(e) ? Jo++ : ((e = a), 0 === Wo && ti(Tn)),
                  e !== a)
                )
                  for (; e !== a; )
                    t.push(e),
                      (e = u.charAt(Jo)),
                      un.test(e) ? Jo++ : ((e = a), 0 === Wo && ti(Tn));
                else t = a;
                t !== a
                  ? (34 === u.charCodeAt(Jo)
                      ? ((e = L), Jo++)
                      : ((e = a), 0 === Wo && ti(On)),
                    e !== a ? (r = Oe(t)) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a));
              } else (Jo = r), (r = a);
              return r;
            }
            function yi() {
              var r, n, t, e;
              if (
                ((r = Jo),
                39 === u.charCodeAt(Jo)
                  ? ((n = y), Jo++)
                  : ((n = a), 0 === Wo && ti(Sn)),
                n !== a)
              ) {
                if (
                  ((t = []),
                  (e = u.charAt(Jo)),
                  on.test(e) ? Jo++ : ((e = a), 0 === Wo && ti(Nn)),
                  e !== a)
                )
                  for (; e !== a; )
                    t.push(e),
                      (e = u.charAt(Jo)),
                      on.test(e) ? Jo++ : ((e = a), 0 === Wo && ti(Nn));
                else t = a;
                t !== a
                  ? (39 === u.charCodeAt(Jo)
                      ? ((e = y), Jo++)
                      : ((e = a), 0 === Wo && ti(Sn)),
                    e !== a ? (r = Te(t)) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a));
              } else (Jo = r), (r = a);
              return r;
            }
            function mi() {
              var r, n, t, e;
              if (
                ((r = Jo),
                96 === u.charCodeAt(Jo)
                  ? ((n = m), Jo++)
                  : ((n = a), 0 === Wo && ti(Rn)),
                n !== a)
              ) {
                if (
                  ((t = []),
                  (e = u.charAt(Jo)),
                  an.test(e) ? Jo++ : ((e = a), 0 === Wo && ti(In)),
                  e !== a)
                )
                  for (; e !== a; )
                    t.push(e),
                      (e = u.charAt(Jo)),
                      an.test(e) ? Jo++ : ((e = a), 0 === Wo && ti(In));
                else t = a;
                t !== a
                  ? (96 === u.charCodeAt(Jo)
                      ? ((e = m), Jo++)
                      : ((e = a), 0 === Wo && ti(Rn)),
                    e !== a ? (r = Se(t)) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a));
              } else (Jo = r), (r = a);
              return r;
            }
            function Ai() {
              var r, n, t, e, o, i;
              return (
                (r = Jo),
                Ei() !== a
                  ? (ui(),
                    (n = xi()) !== a
                      ? (ui(),
                        (t = Jo),
                        (e = di()) === a &&
                          (e = (function () {
                            var r, n, t, e;
                            return (
                              (r = Jo),
                              (n = u.substr(Jo, 6)).toLowerCase() === O
                                ? (Jo += 6)
                                : ((n = a), 0 === Wo && ti(Pn)),
                              n !== a
                                ? ((t = Jo),
                                  Wo++,
                                  (e = vi()),
                                  Wo--,
                                  e === a ? (t = void 0) : ((Jo = t), (t = a)),
                                  t !== a ? (r = Fe()) : ((Jo = r), (r = a)))
                                : ((Jo = r), (r = a)),
                              r
                            );
                          })()),
                        e !== a
                          ? ((o = ui()),
                            (i = xi()) !== a
                              ? (t = e = [e, o, i])
                              : ((Jo = t), (t = a)))
                          : ((Jo = t), (t = a)),
                        t === a && (t = null),
                        (r = Ie(n, t)))
                      : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Ei() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 5)).toLowerCase() === x
                  ? (Jo += 5)
                  : ((n = a), 0 === Wo && ti(Fn)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function xi() {
              var r;
              return (
                (r = (function () {
                  var r, n;
                  if (((r = []), (n = Oi()) !== a))
                    for (; n !== a; ) r.push(n), (n = Oi());
                  else r = a;
                  return r !== a && (r = _e(r)), r;
                })()),
                r !== a && (r = je(r)),
                r
              );
            }
            function Oi() {
              var r;
              return (
                (r = u.charAt(Jo)),
                fn.test(r) ? Jo++ : ((r = a), 0 === Wo && ti(Dn)),
                r
              );
            }
            function Ti() {
              var r, n, t, e, o, i, f;
              return (
                (r = (function () {
                  var r, n, t, e, o, i, f, s, c, l;
                  return (
                    (r = Jo),
                    ui(),
                    (n = (function () {
                      var r, n, t, e;
                      return (
                        (r = Jo),
                        (n = u.substr(Jo, 6)).toLowerCase() === N
                          ? (Jo += 6)
                          : ((n = a), 0 === Wo && ti(kn)),
                        n !== a
                          ? ((t = Jo),
                            Wo++,
                            (e = vi()),
                            Wo--,
                            e === a ? (t = void 0) : ((Jo = t), (t = a)),
                            t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                          : ((Jo = r), (r = a)),
                        r
                      );
                    })()),
                    n !== a && Si() !== a
                      ? ((t = (function () {
                          var r, n, t, e;
                          return (
                            (r = Jo),
                            (n = u.substr(Jo, 8)).toLowerCase() === R
                              ? (Jo += 8)
                              : ((n = a), 0 === Wo && ti(Bn)),
                            n !== a
                              ? ((t = Jo),
                                Wo++,
                                (e = vi()),
                                Wo--,
                                e === a ? (t = void 0) : ((Jo = t), (t = a)),
                                t !== a ? (r = Me()) : ((Jo = r), (r = a)))
                              : ((Jo = r), (r = a)),
                            r
                          );
                        })()),
                        t === a && (t = null),
                        ui(),
                        (e = (function () {
                          var r, n, t, e, o, i, f, s;
                          if (
                            ((r = Jo),
                            (n = (function () {
                              var r, n, t, e;
                              return (
                                (r = Jo),
                                (n = u.substr(Jo, 3)).toLowerCase() === I
                                  ? (Jo += 3)
                                  : ((n = a), 0 === Wo && ti(Hn)),
                                n !== a
                                  ? ((t = Jo),
                                    Wo++,
                                    (e = vi()),
                                    Wo--,
                                    e === a
                                      ? (t = void 0)
                                      : ((Jo = t), (t = a)),
                                    t !== a ? (r = Be()) : ((Jo = r), (r = a)))
                                  : ((Jo = r), (r = a)),
                                r
                              );
                            })()),
                            n === a &&
                              ((n = Jo),
                              (t = Ni()) !== a
                                ? ((e = Jo),
                                  Wo++,
                                  (o = vi()),
                                  Wo--,
                                  o === a ? (e = void 0) : ((Jo = e), (e = a)),
                                  e !== a
                                    ? (n = t = [t, e])
                                    : ((Jo = n), (n = a)))
                                : ((Jo = n), (n = a)),
                              n === a && (n = Ni())),
                            n !== a)
                          ) {
                            for (
                              t = [],
                                e = Jo,
                                o = ui(),
                                (i = di()) !== a
                                  ? ((f = ui()),
                                    (s = Ri()) !== a
                                      ? (e = o = [o, i, f, s])
                                      : ((Jo = e), (e = a)))
                                  : ((Jo = e), (e = a));
                              e !== a;

                            )
                              t.push(e),
                                (e = Jo),
                                (o = ui()),
                                (i = di()) !== a
                                  ? ((f = ui()),
                                    (s = Ri()) !== a
                                      ? (e = o = [o, i, f, s])
                                      : ((Jo = e), (e = a)))
                                  : ((Jo = e), (e = a));
                            r = Ue();
                          } else (Jo = r), (r = a);
                          if (r === a)
                            if (((r = Jo), (n = Ri()) !== a)) {
                              for (
                                t = [],
                                  e = Jo,
                                  o = ui(),
                                  (i = di()) !== a
                                    ? ((f = ui()),
                                      (s = Ri()) !== a
                                        ? (e = o = [o, i, f, s])
                                        : ((Jo = e), (e = a)))
                                    : ((Jo = e), (e = a));
                                e !== a;

                              )
                                t.push(e),
                                  (e = Jo),
                                  (o = ui()),
                                  (i = di()) !== a
                                    ? ((f = ui()),
                                      (s = Ri()) !== a
                                        ? (e = o = [o, i, f, s])
                                        : ((Jo = e), (e = a)))
                                    : ((Jo = e), (e = a));
                              r = ke(n, t);
                            } else (Jo = r), (r = a);
                          return r;
                        })()),
                        e !== a
                          ? (ui(),
                            (o = Mi()) === a && (o = null),
                            ui(),
                            (i = sa()) === a && (i = null),
                            ui(),
                            (f = (function () {
                              var r, n, t, e, o, i, f, s, c;
                              if (
                                ((r = Jo),
                                (n = (function () {
                                  var r, n, t, e;
                                  return (
                                    (r = Jo),
                                    (n = u.substr(Jo, 5)).toLowerCase() === ar
                                      ? (Jo += 5)
                                      : ((n = a), 0 === Wo && ti(Lt)),
                                    n !== a
                                      ? ((t = Jo),
                                        Wo++,
                                        (e = vi()),
                                        Wo--,
                                        e === a
                                          ? (t = void 0)
                                          : ((Jo = t), (t = a)),
                                        t !== a
                                          ? (r = n = [n, t])
                                          : ((Jo = r), (r = a)))
                                      : ((Jo = r), (r = a)),
                                    r
                                  );
                                })()),
                                n !== a)
                              )
                                if ((ui(), pi() !== a))
                                  if ((ui(), (t = ca()) !== a)) {
                                    for (
                                      e = [],
                                        o = Jo,
                                        i = ui(),
                                        (f = di()) !== a
                                          ? ((s = ui()),
                                            (c = ca()) !== a
                                              ? (o = i = [i, f, s, c])
                                              : ((Jo = o), (o = a)))
                                          : ((Jo = o), (o = a));
                                      o !== a;

                                    )
                                      e.push(o),
                                        (o = Jo),
                                        (i = ui()),
                                        (f = di()) !== a
                                          ? ((s = ui()),
                                            (c = ca()) !== a
                                              ? (o = i = [i, f, s, c])
                                              : ((Jo = o), (o = a)))
                                          : ((Jo = o), (o = a));
                                    r = Pu(t, e);
                                  } else (Jo = r), (r = a);
                                else (Jo = r), (r = a);
                              else (Jo = r), (r = a);
                              return r;
                            })()),
                            f === a && (f = null),
                            ui(),
                            (s = (function () {
                              var r, n, t, e, o, i, f;
                              if (
                                ((r = Jo),
                                (n = (function () {
                                  var r, n, t, e;
                                  return (
                                    (r = Jo),
                                    (n = u.substr(Jo, 6)).toLowerCase() === fr
                                      ? (Jo += 6)
                                      : ((n = a), 0 === Wo && ti(yt)),
                                    n !== a
                                      ? ((t = Jo),
                                        Wo++,
                                        (e = vi()),
                                        Wo--,
                                        e === a
                                          ? (t = void 0)
                                          : ((Jo = t), (t = a)),
                                        t !== a
                                          ? (r = n = [n, t])
                                          : ((Jo = r), (r = a)))
                                      : ((Jo = r), (r = a)),
                                    r
                                  );
                                })()),
                                n !== a)
                              ) {
                                if (
                                  (ui(),
                                  (t = Jo),
                                  (e = []),
                                  (o = Jo),
                                  (i = Jo),
                                  Wo++,
                                  (f = la()),
                                  Wo--,
                                  f === a ? (i = void 0) : ((Jo = i), (i = a)),
                                  i !== a
                                    ? (u.length > Jo
                                        ? ((f = u.charAt(Jo)), Jo++)
                                        : ((f = a), 0 === Wo && ti(hn)),
                                      f !== a
                                        ? (o = i = [i, f])
                                        : ((Jo = o), (o = a)))
                                    : ((Jo = o), (o = a)),
                                  o !== a)
                                )
                                  for (; o !== a; )
                                    e.push(o),
                                      (o = Jo),
                                      (i = Jo),
                                      Wo++,
                                      (f = la()),
                                      Wo--,
                                      f === a
                                        ? (i = void 0)
                                        : ((Jo = i), (i = a)),
                                      i !== a
                                        ? (u.length > Jo
                                            ? ((f = u.charAt(Jo)), Jo++)
                                            : ((f = a), 0 === Wo && ti(hn)),
                                          f !== a
                                            ? (o = i = [i, f])
                                            : ((Jo = o), (o = a)))
                                        : ((Jo = o), (o = a));
                                else e = a;
                                (t = e !== a ? u.substring(t, Jo) : e) !== a
                                  ? (r = ku(t))
                                  : ((Jo = r), (r = a));
                              } else (Jo = r), (r = a);
                              return r;
                            })()),
                            s === a && (s = null),
                            ui(),
                            (c = ci()) === a && (c = null),
                            ui(),
                            (l = Ai()) === a && (l = null),
                            (r = Pe(t, e, o, i, f, s, c, l)))
                          : ((Jo = r), (r = a)))
                      : ((Jo = r), (r = a)),
                    r
                  );
                })()),
                r === a &&
                  ((r = Jo),
                  (n = Jo),
                  40 === u.charCodeAt(Jo)
                    ? ((t = T), Jo++)
                    : ((t = a), 0 === Wo && ti(Mn)),
                  t !== a
                    ? ((e = ui()),
                      (o = Ti()) !== a
                        ? ((i = ui()),
                          41 === u.charCodeAt(Jo)
                            ? ((f = S), Jo++)
                            : ((f = a), 0 === Wo && ti(Un)),
                          f !== a
                            ? (n = t = [t, e, o, i, f])
                            : ((Jo = n), (n = a)))
                        : ((Jo = n), (n = a)))
                    : ((Jo = n), (n = a)),
                  n !== a && (n = De(n)),
                  (r = n)),
                r
              );
            }
            function Si() {
              var r, n;
              if (((r = []), (n = oi()) === a && (n = ii()), n !== a))
                for (; n !== a; ) r.push(n), (n = oi()) === a && (n = ii());
              else r = a;
              return r;
            }
            function Ni() {
              var r;
              return (
                42 === u.charCodeAt(Jo)
                  ? ((r = j), Jo++)
                  : ((r = a), 0 === Wo && ti($n)),
                r
              );
            }
            function Ri() {
              var r, n, t, e, u, o, i;
              return (
                (r = Jo),
                (n = Jo),
                (t = Ii()) !== a
                  ? ((e = ui()),
                    (u = Fi()) !== a
                      ? (n = t = [t, e, u])
                      : ((Jo = n), (n = a)))
                  : ((Jo = n), (n = a)),
                n === a && (n = null),
                (t = ui()),
                (e = Ni()) !== a ? (r = He(n)) : ((Jo = r), (r = a)),
                r === a &&
                  ((r = Jo),
                  (n = Jo),
                  (t = Ii()) !== a
                    ? ((e = ui()),
                      (u = Fi()) !== a
                        ? ((o = ui()),
                          (i = Ii()) !== a
                            ? (n = t = [t, e, u, o, i])
                            : ((Jo = n), (n = a)))
                        : ((Jo = n), (n = a)))
                    : ((Jo = n), (n = a)),
                  n !== a
                    ? ((t = ui()),
                      (e = Di()) === a && (e = null),
                      (r = $e(n, e)))
                    : ((Jo = r), (r = a)),
                  r === a &&
                    ((r = Jo),
                    (n = Ii()) !== a
                      ? ((t = ui()),
                        (e = Di()) === a && (e = null),
                        (r = Ke(n, e)))
                      : ((Jo = r), (r = a)))),
                r
              );
            }
            function Ii() {
              var r, n;
              return (
                (r = Jo),
                (n = ji()) !== a && (Ge(n) ? a : void 0) !== a
                  ? (r = qe(n))
                  : ((Jo = r), (r = a)),
                r === a && ((r = Jo), (n = gi()) !== a && (n = ze(n)), (r = n)),
                r
              );
            }
            function ji() {
              var r, n, t, e;
              if (((r = Jo), (n = vi()) !== a)) {
                for (t = [], e = _i(); e !== a; ) t.push(e), (e = _i());
                r = Je(n, t);
              } else (Jo = r), (r = a);
              return r;
            }
            function _i() {
              var r;
              return (
                (r = u.charAt(Jo)),
                sn.test(r) ? Jo++ : ((r = a), 0 === Wo && ti(Kn)),
                r
              );
            }
            function Fi() {
              var r;
              return (
                46 === u.charCodeAt(Jo)
                  ? ((r = _), Jo++)
                  : ((r = a), 0 === Wo && ti(Gn)),
                r
              );
            }
            function Di() {
              var r, n;
              return (
                (r = Jo),
                Pi() !== a && Si() !== a
                  ? ((n = (function () {
                      var r, n;
                      return (
                        (r = Jo),
                        (n = ji()) !== a && (Ve(n) ? a : void 0) !== a
                          ? (r = We(n))
                          : ((Jo = r), (r = a)),
                        r === a &&
                          ((r = Jo), (n = gi()) !== a && (n = Qe(n)), (r = n)),
                        r
                      );
                    })()),
                    n !== a ? (r = Ye(n)) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r === a &&
                  ((r = Jo),
                  Pi(),
                  ui(),
                  (n = Ii()) !== a ? (r = Ze(n)) : ((Jo = r), (r = a))),
                r
              );
            }
            function Pi() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 2)).toLowerCase() === F
                  ? (Jo += 2)
                  : ((n = a), 0 === Wo && ti(qn)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Mi() {
              var r, n, t;
              return (
                (r = Jo),
                (n = (function () {
                  var r, n, t, e;
                  return (
                    (r = Jo),
                    (n = u.substr(Jo, 4)).toLowerCase() === D
                      ? (Jo += 4)
                      : ((n = a), 0 === Wo && ti(zn)),
                    n !== a
                      ? ((t = Jo),
                        Wo++,
                        (e = vi()),
                        Wo--,
                        e === a ? (t = void 0) : ((Jo = t), (t = a)),
                        t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                      : ((Jo = r), (r = a)),
                    r
                  );
                })()),
                n !== a
                  ? (ui(), (t = Ui()) !== a ? (r = Xe(t)) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Ui() {
              var r, n, t, e;
              if (((r = Jo), (n = ki()) !== a)) {
                for (t = [], e = Hi(); e !== a; ) t.push(e), (e = Hi());
                r = ru(n, t);
              } else (Jo = r), (r = a);
              return r;
            }
            function ki() {
              var r, n, t;
              return (
                (r = Jo),
                (n = Bi()) !== a
                  ? (ui(), (t = Di()) === a && (t = null), (r = nu(n, t)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Bi() {
              var r, n, t, e, u, o, i;
              return (
                (r = Jo),
                (n = Ii()) !== a
                  ? ((t = Jo),
                    (e = ui()),
                    (u = Fi()) !== a
                      ? ((o = ui()),
                        (i = Ii()) !== a
                          ? (t = e = [e, u, o, i])
                          : ((Jo = t), (t = a)))
                      : ((Jo = t), (t = a)),
                    t === a && (t = null),
                    (r = tu(n, t)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Hi() {
              var r, n, t;
              return (
                (r = Jo),
                ui(),
                (n = di()) !== a
                  ? (ui(), (t = ki()) !== a ? (r = eu(t)) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r === a &&
                  ((r = Jo),
                  ui(),
                  (n = (function () {
                    var r, n, t, e;
                    return (
                      (r = Jo),
                      (n = (function () {
                        var r, n, t;
                        return (
                          (r = Jo),
                          (n = (function () {
                            var r, n, t, e;
                            return (
                              (r = Jo),
                              (n = u.substr(Jo, 4)).toLowerCase() === P
                                ? (Jo += 4)
                                : ((n = a), 0 === Wo && ti(Jn)),
                              n !== a
                                ? ((t = Jo),
                                  Wo++,
                                  (e = vi()),
                                  Wo--,
                                  e === a ? (t = void 0) : ((Jo = t), (t = a)),
                                  t !== a
                                    ? (r = n = [n, t])
                                    : ((Jo = r), (r = a)))
                                : ((Jo = r), (r = a)),
                              r
                            );
                          })()),
                          n !== a
                            ? ((t = ui()),
                              $i(),
                              ui(),
                              Ki() !== a ? (r = iu()) : ((Jo = r), (r = a)))
                            : ((Jo = r), (r = a)),
                          r === a &&
                            ((r = Jo),
                            (n = (function () {
                              var r, n, t, e;
                              return (
                                (r = Jo),
                                (n = u.substr(Jo, 5)).toLowerCase() === k
                                  ? (Jo += 5)
                                  : ((n = a), 0 === Wo && ti(Vn)),
                                n !== a
                                  ? ((t = Jo),
                                    Wo++,
                                    (e = vi()),
                                    Wo--,
                                    e === a
                                      ? (t = void 0)
                                      : ((Jo = t), (t = a)),
                                    t !== a
                                      ? (r = n = [n, t])
                                      : ((Jo = r), (r = a)))
                                  : ((Jo = r), (r = a)),
                                r
                              );
                            })()),
                            n !== a
                              ? ((t = ui()),
                                $i(),
                                ui(),
                                Ki() !== a ? (r = au()) : ((Jo = r), (r = a)))
                              : ((Jo = r), (r = a)),
                            r === a &&
                              ((r = Jo),
                              (n = Jo),
                              (t = (function () {
                                var r, n, t, e;
                                return (
                                  (r = Jo),
                                  (n = u.substr(Jo, 5)).toLowerCase() === B
                                    ? (Jo += 5)
                                    : ((n = a), 0 === Wo && ti(Wn)),
                                  n !== a
                                    ? ((t = Jo),
                                      Wo++,
                                      (e = vi()),
                                      Wo--,
                                      e === a
                                        ? (t = void 0)
                                        : ((Jo = t), (t = a)),
                                      t !== a
                                        ? (r = n = [n, t])
                                        : ((Jo = r), (r = a)))
                                    : ((Jo = r), (r = a)),
                                  r
                                );
                              })()),
                              t !== a
                                ? (n = t = [t, ui()])
                                : ((Jo = n), (n = a)),
                              n === a && (n = null),
                              (t = Ki()) !== a
                                ? (r = fu())
                                : ((Jo = r), (r = a)))),
                          r
                        );
                      })()),
                      n !== a
                        ? (ui(),
                          (t = ki()) !== a
                            ? (ui(),
                              (e = (function () {
                                var r, n, t;
                                return (
                                  (r = Jo),
                                  (n = (function () {
                                    var r, n, t, e;
                                    return (
                                      (r = Jo),
                                      (n = u.substr(Jo, 2)).toLowerCase() === H
                                        ? (Jo += 2)
                                        : ((n = a), 0 === Wo && ti(Qn)),
                                      n !== a
                                        ? ((t = Jo),
                                          Wo++,
                                          (e = vi()),
                                          Wo--,
                                          e === a
                                            ? (t = void 0)
                                            : ((Jo = t), (t = a)),
                                          t !== a
                                            ? (r = n = [n, t])
                                            : ((Jo = r), (r = a)))
                                        : ((Jo = r), (r = a)),
                                      r
                                    );
                                  })()),
                                  n !== a
                                    ? (ui(),
                                      (t = Gi()) !== a
                                        ? (r = su(t))
                                        : ((Jo = r), (r = a)))
                                    : ((Jo = r), (r = a)),
                                  r
                                );
                              })()),
                              e === a && (e = null),
                              (r = ou(n, t, e)))
                            : ((Jo = r), (r = a)))
                        : ((Jo = r), (r = a)),
                      r
                    );
                  })()),
                  n !== a ? (r = uu(n)) : ((Jo = r), (r = a))),
                r
              );
            }
            function $i() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 5)).toLowerCase() === M
                  ? (Jo += 5)
                  : ((n = a), 0 === Wo && ti(Yn)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Ki() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 4)).toLowerCase() === U
                  ? (Jo += 4)
                  : ((n = a), 0 === Wo && ti(Zn)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Gi() {
              var r, n, t, e, u, o, i, f;
              if (((r = Jo), (n = qi()) !== a)) {
                for (
                  t = [],
                    e = Jo,
                    u = ui(),
                    (o = Yi()) === a && (o = zi()) === a && (o = di()),
                    o !== a
                      ? ((i = ui()),
                        (f = qi()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((Jo = e), (e = a)))
                      : ((Jo = e), (e = a));
                  e !== a;

                )
                  t.push(e),
                    (e = Jo),
                    (u = ui()),
                    (o = Yi()) === a && (o = zi()) === a && (o = di()),
                    o !== a
                      ? ((i = ui()),
                        (f = qi()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((Jo = e), (e = a)))
                      : ((Jo = e), (e = a));
                r = cu(n, t);
              } else (Jo = r), (r = a);
              return r;
            }
            function qi() {
              var r, n, t, e, u, o, i, f;
              if (((r = Jo), (n = Ji()) !== a)) {
                for (
                  t = [],
                    e = Jo,
                    (u = Si()) !== a && (o = zi()) !== a
                      ? ((i = ui()),
                        (f = Ji()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((Jo = e), (e = a)))
                      : ((Jo = e), (e = a));
                  e !== a;

                )
                  t.push(e),
                    (e = Jo),
                    (u = Si()) !== a && (o = zi()) !== a
                      ? ((i = ui()),
                        (f = Ji()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((Jo = e), (e = a)))
                      : ((Jo = e), (e = a));
                r = lu(n, t);
              } else (Jo = r), (r = a);
              return r;
            }
            function zi() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 2)).toLowerCase() === $
                  ? (Jo += 2)
                  : ((n = a), 0 === Wo && ti(Xn)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = vu()) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Ji() {
              var r, n, t, e, u, o, i, f;
              if (((r = Jo), (n = Zi()) !== a)) {
                for (
                  t = [],
                    e = Jo,
                    (u = Si()) !== a && (o = Yi()) !== a
                      ? ((i = ui()),
                        (f = Zi()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((Jo = e), (e = a)))
                      : ((Jo = e), (e = a));
                  e !== a;

                )
                  t.push(e),
                    (e = Jo),
                    (u = Si()) !== a && (o = Yi()) !== a
                      ? ((i = ui()),
                        (f = Zi()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((Jo = e), (e = a)))
                      : ((Jo = e), (e = a));
                r = pu(n, t);
              } else (Jo = r), (r = a);
              return r;
            }
            function Yi() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 3)).toLowerCase() === K
                  ? (Jo += 3)
                  : ((n = a), 0 === Wo && ti(rt)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = du()) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Zi() {
              var r, n, t;
              return (
                (r = Jo),
                (n = Vi()) !== a
                  ? (ui(),
                    (t = (function () {
                      var r;
                      return (
                        (r = (function () {
                          var r, n, t, e, u, o, i;
                          if (
                            ((r = []),
                            (n = Jo),
                            (t = ui()),
                            (e = ta()) !== a
                              ? ((u = ui()),
                                (o = ea()),
                                (i = (i = Eu(o)) ? a : void 0) !== a
                                  ? (n = t = [t, e, u, o, i])
                                  : ((Jo = n), (n = a)))
                              : ((Jo = n), (n = a)),
                            n !== a)
                          )
                            for (; n !== a; )
                              r.push(n),
                                (n = Jo),
                                (t = ui()),
                                (e = ta()) !== a
                                  ? ((u = ui()),
                                    (o = ea()),
                                    (i = (i = Eu(o)) ? a : void 0) !== a
                                      ? (n = t = [t, e, u, o, i])
                                      : ((Jo = n), (n = a)))
                                  : ((Jo = n), (n = a));
                          else r = a;
                          return r !== a && (r = xu(r)), r;
                        })()),
                        r === a &&
                          ((r = (function () {
                            var r, n, t, e, o, i, f, s, c;
                            if (
                              ((r = Jo),
                              ui(),
                              (n = (function () {
                                var r, n, t, e;
                                return (
                                  (r = Jo),
                                  (n = u.substr(Jo, 2)).toLowerCase() === er
                                    ? (Jo += 2)
                                    : ((n = a), 0 === Wo && ti(bt)),
                                  n !== a
                                    ? ((t = Jo),
                                      Wo++,
                                      (e = vi()),
                                      Wo--,
                                      e === a
                                        ? (t = void 0)
                                        : ((Jo = t), (t = a)),
                                      t !== a
                                        ? (r = Nu())
                                        : ((Jo = r), (r = a)))
                                    : ((Jo = r), (r = a)),
                                  r
                                );
                              })()),
                              n !== a)
                            )
                              if ((ui(), oa() !== a))
                                if ((ui(), (t = aa()) !== a)) {
                                  for (
                                    e = [],
                                      o = Jo,
                                      i = ui(),
                                      (f = di()) !== a
                                        ? ((s = ui()),
                                          (c = aa()) !== a
                                            ? (o = i = [i, f, s, c])
                                            : ((Jo = o), (o = a)))
                                        : ((Jo = o), (o = a));
                                    o !== a;

                                  )
                                    e.push(o),
                                      (o = Jo),
                                      (i = ui()),
                                      (f = di()) !== a
                                        ? ((s = ui()),
                                          (c = aa()) !== a
                                            ? (o = i = [i, f, s, c])
                                            : ((Jo = o), (o = a)))
                                        : ((Jo = o), (o = a));
                                  (o = ui()),
                                    (i = ia()) !== a
                                      ? (r = Su(t, e))
                                      : ((Jo = r), (r = a));
                                } else (Jo = r), (r = a);
                              else (Jo = r), (r = a);
                            else (Jo = r), (r = a);
                            return r;
                          })()),
                          r === a &&
                            ((r = (function () {
                              var r, n, t, e;
                              return (
                                (r = Jo),
                                ui(),
                                (n = (function () {
                                  var r, n, t, e;
                                  return (
                                    (r = Jo),
                                    (n = u.substr(Jo, 7)).toLowerCase() === ur
                                      ? (Jo += 7)
                                      : ((n = a), 0 === Wo && ti(Ct)),
                                    n !== a
                                      ? ((t = Jo),
                                        Wo++,
                                        (e = vi()),
                                        Wo--,
                                        e === a
                                          ? (t = void 0)
                                          : ((Jo = t), (t = a)),
                                        t !== a
                                          ? (r = Iu())
                                          : ((Jo = r), (r = a)))
                                      : ((Jo = r), (r = a)),
                                    r
                                  );
                                })()),
                                n !== a
                                  ? (ui(),
                                    (t = aa()) !== a && Si() !== a && Yi() !== a
                                      ? (ui(),
                                        (e = aa()) !== a
                                          ? (r = Ru(t, e))
                                          : ((Jo = r), (r = a)))
                                      : ((Jo = r), (r = a)))
                                  : ((Jo = r), (r = a)),
                                r
                              );
                            })()),
                            r === a &&
                              ((r = (function () {
                                var r, n, t, e;
                                return (
                                  (r = Jo),
                                  ui(),
                                  (n = (function () {
                                    var r, n, t, e;
                                    return (
                                      (r = Jo),
                                      (n = u.substr(Jo, 2)).toLowerCase() === or
                                        ? (Jo += 2)
                                        : ((n = a), 0 === Wo && ti(wt)),
                                      n !== a
                                        ? ((t = Jo),
                                          Wo++,
                                          (e = vi()),
                                          Wo--,
                                          e === a
                                            ? (t = void 0)
                                            : ((Jo = t), (t = a)),
                                          t !== a
                                            ? (r = _u())
                                            : ((Jo = r), (r = a)))
                                        : ((Jo = r), (r = a)),
                                      r
                                    );
                                  })()),
                                  n !== a
                                    ? (ui(),
                                      (t = Jo),
                                      (e = ra()) !== a
                                        ? (t = e = [e, ui()])
                                        : ((Jo = t), (t = a)),
                                      t === a && (t = null),
                                      (e = (function () {
                                        var r;
                                        return (
                                          (r = (function () {
                                            var r;
                                            return (
                                              (r = Xi()) !== a && (r = Fu()), r
                                            );
                                          })()),
                                          r === a && (r = aa()),
                                          r
                                        );
                                      })()),
                                      e !== a
                                        ? (r = ju(t, e))
                                        : ((Jo = r), (r = a)))
                                    : ((Jo = r), (r = a)),
                                  r
                                );
                              })()),
                              r === a &&
                                (r = (function () {
                                  var r, n, t;
                                  return (
                                    (r = Jo),
                                    (n = (function () {
                                      var r, n, t, e, u;
                                      return (
                                        (r = Jo),
                                        (n = Jo),
                                        (t = ra()) !== a
                                          ? ((e = ui()),
                                            (u = na()) !== a
                                              ? (n = t = [t, e, u])
                                              : ((Jo = n), (n = a)))
                                          : ((Jo = n), (n = a)),
                                        n !== a && (n = yu(n)),
                                        (r = n) === a && (r = na()),
                                        r
                                      );
                                    })()),
                                    n !== a
                                      ? (ui(),
                                        (t = Wi()) !== a
                                          ? (r = Cu(n, t))
                                          : ((Jo = r), (r = a)))
                                      : ((Jo = r), (r = a)),
                                    r
                                  );
                                })())))),
                        r
                      );
                    })()),
                    t === a && (t = null),
                    (r = hu(n, t)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Vi() {
              var r;
              return (r = Bi()) !== a && (r = bu(r)), r;
            }
            function Wi() {
              var r;
              return (
                (r = xi()) === a &&
                  (r = (function () {
                    var r, n;
                    return (
                      (r = Jo),
                      (n = (function () {
                        var r, n, t, e;
                        return (
                          (r = Jo),
                          (n = u.substr(Jo, 4)).toLowerCase() === G
                            ? (Jo += 4)
                            : ((n = a), 0 === Wo && ti(nt)),
                          n !== a
                            ? ((t = Jo),
                              Wo++,
                              (e = vi()),
                              Wo--,
                              e === a ? (t = void 0) : ((Jo = t), (t = a)),
                              t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                            : ((Jo = r), (r = a)),
                          r
                        );
                      })()),
                      n !== a && (n = wu()),
                      (r = n) === a &&
                        ((r = Jo),
                        (n = (function () {
                          var r, n, t, e;
                          return (
                            (r = Jo),
                            (n = u.substr(Jo, 5)).toLowerCase() === q
                              ? (Jo += 5)
                              : ((n = a), 0 === Wo && ti(tt)),
                            n !== a
                              ? ((t = Jo),
                                Wo++,
                                (e = vi()),
                                Wo--,
                                e === a ? (t = void 0) : ((Jo = t), (t = a)),
                                t !== a
                                  ? (r = n = [n, t])
                                  : ((Jo = r), (r = a)))
                              : ((Jo = r), (r = a)),
                            r
                          );
                        })()),
                        n !== a && (n = gu()),
                        (r = n)),
                      r
                    );
                  })()) === a &&
                  (r = Qi()),
                r
              );
            }
            function Qi() {
              var r;
              return (r = Xi()) !== a && (r = Lu()), r;
            }
            function Xi() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 4)).toLowerCase() === z
                  ? (Jo += 4)
                  : ((n = a), 0 === Wo && ti(et)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function ra() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 3)).toLowerCase() === J
                  ? (Jo += 3)
                  : ((n = a), 0 === Wo && ti(ut)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = mu()) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function na() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 4)).toLowerCase() === Y
                  ? (Jo += 4)
                  : ((n = a), 0 === Wo && ti(ot)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = Au()) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function ta() {
              var r;
              return (
                u.substr(Jo, 2) === Z
                  ? ((r = Z), (Jo += 2))
                  : ((r = a), 0 === Wo && ti(it)),
                r === a &&
                  (62 === u.charCodeAt(Jo)
                    ? ((r = V), Jo++)
                    : ((r = a), 0 === Wo && ti(at)),
                  r === a &&
                    (u.substr(Jo, 2) === W
                      ? ((r = W), (Jo += 2))
                      : ((r = a), 0 === Wo && ti(ft)),
                    r === a &&
                      (u.substr(Jo, 2) === Q
                        ? ((r = Q), (Jo += 2))
                        : ((r = a), 0 === Wo && ti(st)),
                      r === a &&
                        (60 === u.charCodeAt(Jo)
                          ? ((r = X), Jo++)
                          : ((r = a), 0 === Wo && ti(ct)),
                        r === a &&
                          (u.substr(Jo, 2) === rr
                            ? ((r = rr), (Jo += 2))
                            : ((r = a), 0 === Wo && ti(lt)),
                          r === a &&
                            (61 === u.charCodeAt(Jo)
                              ? ((r = nr), Jo++)
                              : ((r = a), 0 === Wo && ti(vt)),
                            r === a &&
                              (u.substr(Jo, 2) === tr
                                ? ((r = tr), (Jo += 2))
                                : ((r = a), 0 === Wo && ti(pt))))))))),
                r
              );
            }
            function ea() {
              var r, n, t, e;
              return (
                (r = ua()),
                (n = Jo),
                (t = ui()),
                (e = Fi()) !== a
                  ? (n = t = [t, e, ui(), ua()])
                  : ((Jo = n), (n = a)),
                n === a && (n = null),
                Ou(r, n)
              );
            }
            function ua() {
              var r, n, t;
              for (
                r = u.charAt(Jo),
                  cn.test(r) ? Jo++ : ((r = a), 0 === Wo && ti(dt)),
                  r === a && (r = null),
                  n = [],
                  t = _i();
                t !== a;

              )
                n.push(t), (t = _i());
              return (
                (t = u.charAt(Jo)),
                ln.test(t) ? Jo++ : ((t = a), 0 === Wo && ti(ht)),
                t === a && (t = null),
                Tu(r, n, t)
              );
            }
            function oa() {
              var r;
              return (
                40 === u.charCodeAt(Jo)
                  ? ((r = T), Jo++)
                  : ((r = a), 0 === Wo && ti(Mn)),
                r
              );
            }
            function ia() {
              var r;
              return (
                41 === u.charCodeAt(Jo)
                  ? ((r = S), Jo++)
                  : ((r = a), 0 === Wo && ti(Un)),
                r
              );
            }
            function aa() {
              var r;
              return (r = Wi()) === a && (r = fa()) === a && (r = ea()), r;
            }
            function fa() {
              var r;
              return (r = Li()) === a && (r = yi()) === a && (r = mi()), r;
            }
            function sa() {
              var r, n, t;
              return (
                (r = Jo),
                (n = (function () {
                  var r, n, t, e;
                  return (
                    (r = Jo),
                    (n = u.substr(Jo, 5)).toLowerCase() === ir
                      ? (Jo += 5)
                      : ((n = a), 0 === Wo && ti(gt)),
                    n !== a
                      ? ((t = Jo),
                        Wo++,
                        (e = vi()),
                        Wo--,
                        e === a ? (t = void 0) : ((Jo = t), (t = a)),
                        t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                      : ((Jo = r), (r = a)),
                    r
                  );
                })()),
                n !== a
                  ? (ui(), (t = Gi()) !== a ? (r = Du(t)) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function ca() {
              var r, n, t;
              return (
                (r = Jo),
                (n = Ii()) !== a
                  ? (ui(),
                    Fi() !== a
                      ? (ui(),
                        (t = bi()) !== a ? (r = Mu(n, t)) : ((Jo = r), (r = a)))
                      : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r === a && ((r = Jo), (n = bi()) !== a && (n = Uu(n)), (r = n)),
                r
              );
            }
            function la() {
              var r, n, t, e, u;
              return (
                (r = Jo),
                (n = ui()),
                (t = li()) !== a
                  ? ((e = ui()),
                    (u = pi()) !== a
                      ? (r = n = [n, t, e, u])
                      : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r === a &&
                  ((r = Jo),
                  (n = ui()),
                  (t = Ei()) !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)),
                  r === a &&
                    ((r = Jo),
                    (n = ui()),
                    (t = ia()) !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))),
                r
              );
            }
            function va() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 4)).toLowerCase() === cr
                  ? (Jo += 4)
                  : ((n = a), 0 === Wo && ti(At)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function pa() {
              var r, n;
              return (
                (r = Jo),
                (n = (function () {
                  var r, n, t, e;
                  return (
                    (r = Jo),
                    (n = u.substr(Jo, 6)).toLowerCase() === lr
                      ? (Jo += 6)
                      : ((n = a), 0 === Wo && ti(Et)),
                    n !== a
                      ? ((t = Jo),
                        Wo++,
                        (e = vi()),
                        Wo--,
                        e === a ? (t = void 0) : ((Jo = t), (t = a)),
                        t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                      : ((Jo = r), (r = a)),
                    r
                  );
                })()),
                n !== a && (n = $u()),
                (r = n) === a &&
                  ((r = Jo),
                  (n = (function () {
                    var r, n, t, e;
                    return (
                      (r = Jo),
                      (n = u.substr(Jo, 7)).toLowerCase() === vr
                        ? (Jo += 7)
                        : ((n = a), 0 === Wo && ti(xt)),
                      n !== a
                        ? ((t = Jo),
                          Wo++,
                          (e = vi()),
                          Wo--,
                          e === a ? (t = void 0) : ((Jo = t), (t = a)),
                          t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                        : ((Jo = r), (r = a)),
                      r
                    );
                  })()),
                  n !== a && (n = Ku()),
                  (r = n)),
                r
              );
            }
            function da() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 6)).toLowerCase() === pr
                  ? (Jo += 6)
                  : ((n = a), 0 === Wo && ti(Ot)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function ha() {
              var r, n;
              return (
                (r = Jo),
                oa() !== a
                  ? (ui(),
                    (n = (function () {
                      var r, n, t, e, u, o, i, f;
                      if (((r = Jo), (n = qi()) !== a)) {
                        for (
                          t = [],
                            e = Jo,
                            u = ui(),
                            (o = di()) !== a
                              ? ((i = ui()),
                                (f = qi()) !== a
                                  ? (e = u = [u, o, i, f])
                                  : ((Jo = e), (e = a)))
                              : ((Jo = e), (e = a));
                          e !== a;

                        )
                          t.push(e),
                            (e = Jo),
                            (u = ui()),
                            (o = di()) !== a
                              ? ((i = ui()),
                                (f = qi()) !== a
                                  ? (e = u = [u, o, i, f])
                                  : ((Jo = e), (e = a)))
                              : ((Jo = e), (e = a));
                        r = Ju(n, t);
                      } else (Jo = r), (r = a);
                      return r;
                    })()),
                    n !== a
                      ? (ui(), ia() !== a ? (r = zu(n)) : ((Jo = r), (r = a)))
                      : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function ba() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 3)).toLowerCase() === dr
                  ? (Jo += 3)
                  : ((n = a), 0 === Wo && ti(Tt)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = Zu()) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Ca() {
              var r, n, t, e, u, o, i, f;
              if (((r = Jo), (n = wa()) !== a)) {
                for (
                  t = [],
                    e = Jo,
                    u = ui(),
                    (o = di()) !== a
                      ? ((i = ui()),
                        (f = wa()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((Jo = e), (e = a)))
                      : ((Jo = e), (e = a));
                  e !== a;

                )
                  t.push(e),
                    (e = Jo),
                    (u = ui()),
                    (o = di()) !== a
                      ? ((i = ui()),
                        (f = wa()) !== a
                          ? (e = u = [u, o, i, f])
                          : ((Jo = e), (e = a)))
                      : ((Jo = e), (e = a));
                r = Vu(n, t);
              } else (Jo = r), (r = a);
              return r;
            }
            function wa() {
              var r, n, t, e, o, i, f, s;
              return (
                (r = Jo),
                (n = Jo),
                (t = Ii()) !== a
                  ? ((e = ui()),
                    (o = Fi()) !== a
                      ? (n = t = [t, e, o])
                      : ((Jo = n), (n = a)))
                  : ((Jo = n), (n = a)),
                n === a && (n = null),
                (t = ui()),
                (e = ga()) !== a
                  ? ((o = ui()),
                    61 === u.charCodeAt(Jo)
                      ? ((i = nr), Jo++)
                      : ((i = a), 0 === Wo && ti(vt)),
                    i !== a
                      ? (ui(),
                        (f = Vi()) !== a
                          ? (r = Wu(n, e, f))
                          : ((Jo = r), (r = a)))
                      : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r === a &&
                  ((r = Jo),
                  (n = Jo),
                  (t = Ii()) !== a
                    ? ((e = ui()),
                      (o = Fi()) !== a
                        ? (n = t = [t, e, o])
                        : ((Jo = n), (n = a)))
                    : ((Jo = n), (n = a)),
                  n === a && (n = null),
                  (t = ui()),
                  (e = ga()) !== a
                    ? ((o = ui()),
                      61 === u.charCodeAt(Jo)
                        ? ((i = nr), Jo++)
                        : ((i = a), 0 === Wo && ti(vt)),
                      i !== a
                        ? (ui(),
                          (f = da()) !== a
                            ? (ui(),
                              oa() !== a
                                ? (ui(),
                                  (s = ca()) !== a
                                    ? (ui(),
                                      ia() !== a
                                        ? (r = Qu(n, e, s))
                                        : ((Jo = r), (r = a)))
                                    : ((Jo = r), (r = a)))
                                : ((Jo = r), (r = a)))
                            : ((Jo = r), (r = a)))
                        : ((Jo = r), (r = a)))
                    : ((Jo = r), (r = a))),
                r
              );
            }
            function ga() {
              var r, n;
              return (
                (r = Jo),
                (n = Ci()) !== a && (n = Xu(n)),
                (r = n) === a && (r = gi()),
                r
              );
            }
            function La() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 4)).toLowerCase() === br
                  ? (Jo += 4)
                  : ((n = a), 0 === Wo && ti(Nt)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = to()) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function ya() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 5)).toLowerCase() === Cr
                  ? (Jo += 5)
                  : ((n = a), 0 === Wo && ti(Rt)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = eo()) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function ma() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 8)).toLowerCase() === wr
                  ? (Jo += 8)
                  : ((n = a), 0 === Wo && ti(It)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = oo()) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Aa() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 6)).toLowerCase() === gr
                  ? (Jo += 6)
                  : ((n = a), 0 === Wo && ti(jt)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Ea() {
              var r, n, t, e, o;
              return (
                (r = Jo),
                (n = xa()) === a && (n = null),
                ui(),
                (t = (function () {
                  var r, n, t;
                  return (
                    (r = Jo),
                    (n = u.substr(Jo, 9)).toLowerCase() === Ar
                      ? (Jo += 9)
                      : ((n = a), 0 === Wo && ti(Pt)),
                    n !== a
                      ? (ui(),
                        (t = u.substr(Jo, 3)).toLowerCase() === dr
                          ? (Jo += 3)
                          : ((t = a), 0 === Wo && ti(Tt)),
                        t !== a ? (r = vo()) : ((Jo = r), (r = a)))
                      : ((Jo = r), (r = a)),
                    r
                  );
                })()),
                t === a &&
                  ((t = u.substr(Jo, 7)).toLowerCase() === Lr
                    ? (Jo += 7)
                    : ((t = a), 0 === Wo && ti(_t)),
                  t === a &&
                    ((t = u.substr(Jo, 7)).toLowerCase() === yr
                      ? (Jo += 7)
                      : ((t = a), 0 === Wo && ti(Ft)))),
                t !== a
                  ? (ui(),
                    (e = (function () {
                      var r;
                      return (
                        61 === u.charCodeAt(Jo)
                          ? ((r = nr), Jo++)
                          : ((r = a), 0 === Wo && ti(vt)),
                        r
                      );
                    })()),
                    e === a && (e = null),
                    ui(),
                    (o = (function () {
                      var r;
                      return (
                        (r = (function () {
                          var r;
                          return (r = ji()) !== a && (r = ho(r)), r;
                        })()),
                        r === a && (r = fa()),
                        r
                      );
                    })()),
                    o !== a ? (r = lo(n, t, e, o)) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function xa() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 7)).toLowerCase() === mr
                  ? (Jo += 7)
                  : ((n = a), 0 === Wo && ti(Dt)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Oa() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = ga()) !== a
                  ? (ui(),
                    (t = (function () {
                      var r, n;
                      return (
                        (r = (function () {
                          var r;
                          return (
                            (r = u.substr(Jo, 6)).toLowerCase() === jr
                              ? (Jo += 6)
                              : ((r = a), 0 === Wo && ti(zt)),
                            r === a &&
                              ((r = u.substr(Jo, 6)).toLowerCase() === _r
                                ? (Jo += 6)
                                : ((r = a), 0 === Wo && ti(Jt)),
                              r === a &&
                                ((r = u.substr(Jo, 7)).toLowerCase() === Fr
                                  ? (Jo += 7)
                                  : ((r = a), 0 === Wo && ti(Yt)),
                                r === a &&
                                  ((r = u.substr(Jo, 9)).toLowerCase() === Dr
                                    ? (Jo += 9)
                                    : ((r = a), 0 === Wo && ti(Zt)),
                                  r === a &&
                                    ((r = u.substr(Jo, 4)).toLowerCase() === z
                                      ? (Jo += 4)
                                      : ((r = a), 0 === Wo && ti(Vt)),
                                    r === a &&
                                      ((r = u.substr(Jo, 6)).toLowerCase() ===
                                      Pr
                                        ? (Jo += 6)
                                        : ((r = a), 0 === Wo && ti(Wt)),
                                      r === a &&
                                        ((r = u.substr(Jo, 6)).toLowerCase() ===
                                        Mr
                                          ? (Jo += 6)
                                          : ((r = a), 0 === Wo && ti(Qt)))))))),
                            r
                          );
                        })()) === a &&
                          ((r = Jo),
                          (n = u.substr(Jo, 6)).toLowerCase() === Er
                            ? (Jo += 6)
                            : ((n = a), 0 === Wo && ti(Mt)),
                          n !== a && (n = bo(n)),
                          (r = n) === a &&
                            ((r = Jo),
                            (n = u.substr(Jo, 5)).toLowerCase() === xr
                              ? (Jo += 5)
                              : ((n = a), 0 === Wo && ti(Ut)),
                            n !== a && (n = Co(n)),
                            (r = n) === a &&
                              ((r = Jo),
                              (n = u.substr(Jo, 4)).toLowerCase() === Or
                                ? (Jo += 4)
                                : ((n = a), 0 === Wo && ti(kt)),
                              n !== a && (n = wo(n)),
                              (r = n) === a &&
                                ((r = (function () {
                                  var r;
                                  return (
                                    (r = u.substr(Jo, 4)).toLowerCase() === Ur
                                      ? (Jo += 4)
                                      : ((r = a), 0 === Wo && ti(Xt)),
                                    r !== a && (r = Oo()),
                                    r
                                  );
                                })()),
                                r === a &&
                                  ((r = Jo),
                                  (n = u.substr(Jo, 4)).toLowerCase() === Tr
                                    ? (Jo += 4)
                                    : ((n = a), 0 === Wo && ti(Bt)),
                                  n !== a && (n = go(n)),
                                  (r = n) === a &&
                                    ((r = Jo),
                                    (n = u.substr(Jo, 11)).toLowerCase() === Sr
                                      ? (Jo += 11)
                                      : ((n = a), 0 === Wo && ti(Ht)),
                                    n !== a && (n = Lo(n)),
                                    (r = n) === a &&
                                      ((r = Jo),
                                      (n = u.substr(Jo, 10)).toLowerCase() ===
                                      Nr
                                        ? (Jo += 10)
                                        : ((n = a), 0 === Wo && ti($t)),
                                      n !== a && (n = yo(n)),
                                      (r = n) === a &&
                                        ((r = Jo),
                                        (n = u.substr(Jo, 8)).toLowerCase() ===
                                        Rr
                                          ? (Jo += 8)
                                          : ((n = a), 0 === Wo && ti(Kt)),
                                        n !== a && (n = mo(n)),
                                        (r = n) === a &&
                                          ((r = Jo),
                                          (n = u.substr(
                                            Jo,
                                            3
                                          )).toLowerCase() === Ir
                                            ? (Jo += 3)
                                            : ((n = a), 0 === Wo && ti(Gt)),
                                          n !== a && (n = Ao(n)),
                                          (r = n) === a &&
                                            ((r = Jo),
                                            (n = u.substr(
                                              Jo,
                                              3
                                            )).toLowerCase() === dr
                                              ? (Jo += 3)
                                              : ((n = a), 0 === Wo && ti(qt)),
                                            n !== a && (n = Eo(n)),
                                            (r = n))))))))))),
                        r
                      );
                    })()),
                    t === a && (t = null),
                    ui(),
                    (e = (function () {
                      var r, n, t, e, u, o;
                      if (((r = Jo), (n = Ta()) !== a)) {
                        for (
                          ui(),
                            t = [],
                            e = Jo,
                            u = ui(),
                            (o = Ta()) !== a
                              ? (e = u = [u, o])
                              : ((Jo = e), (e = a));
                          e !== a;

                        )
                          t.push(e),
                            (e = Jo),
                            (u = ui()),
                            (o = Ta()) !== a
                              ? (e = u = [u, o])
                              : ((Jo = e), (e = a));
                        r = xo(n, t);
                      } else (Jo = r), (r = a);
                      return r;
                    })()),
                    e === a && (e = null),
                    (r = po(n, t, e)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Ta() {
              var r, n, t;
              return (
                (r = Jo),
                (n = (function () {
                  var r;
                  return (
                    (r = (function () {
                      var r, n, t, e;
                      return (
                        (r = Jo),
                        (n = u.substr(Jo, 8)).toLowerCase() === Gr
                          ? (Jo += 8)
                          : ((n = a), 0 === Wo && ti(oe)),
                        n !== a
                          ? ((t = Jo),
                            Wo++,
                            (e = vi()),
                            Wo--,
                            e === a ? (t = void 0) : ((Jo = t), (t = a)),
                            t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                          : ((Jo = r), (r = a)),
                        r
                      );
                    })()),
                    r !== a && (r = jo()),
                    r
                  );
                })()),
                n === a && (n = Qi()),
                n !== a && (n = To(n)),
                (r = n) === a &&
                  ((r = Jo),
                  (n = (function () {
                    var r, n;
                    return (
                      (r = Jo),
                      xa() !== a
                        ? (ui(),
                          (n = qi()) !== a ? (r = _o(n)) : ((Jo = r), (r = a)))
                        : ((Jo = r), (r = a)),
                      r
                    );
                  })()),
                  n !== a && (n = So(n)),
                  (r = n) === a &&
                    ((r = Jo),
                    (n = u.substr(Jo, 14)).toLowerCase() === kr
                      ? (Jo += 14)
                      : ((n = a), 0 === Wo && ti(re)),
                    n === a &&
                      ((n = u.substr(Jo, 13)).toLowerCase() === Br
                        ? (Jo += 13)
                        : ((n = a), 0 === Wo && ti(ne))),
                    n !== a && (n = No(n)),
                    (r = n) === a &&
                      ((r = Jo),
                      (n = u.substr(Jo, 6)).toLowerCase() === Hr
                        ? (Jo += 6)
                        : ((n = a), 0 === Wo && ti(te)),
                      n !== a
                        ? (ui(),
                          (t = u.substr(Jo, 3)).toLowerCase() === $r
                            ? (Jo += 3)
                            : ((t = a), 0 === Wo && ti(ee)),
                          t === a && (t = null),
                          (r = Ro(t)))
                        : ((Jo = r), (r = a)),
                      r === a &&
                        ((r = Jo),
                        (n = u.substr(Jo, 7)).toLowerCase() === Kr
                          ? (Jo += 7)
                          : ((n = a), 0 === Wo && ti(ue)),
                        n === a && (n = null),
                        ui(),
                        (t = u.substr(Jo, 3)).toLowerCase() === $r
                          ? (Jo += 3)
                          : ((t = a), 0 === Wo && ti(ee)),
                        t !== a ? (r = Io(n)) : ((Jo = r), (r = a)))))),
                r
              );
            }
            function Sa() {
              var r;
              return (
                (r = (function () {
                  var r, n, t, e;
                  return (
                    (r = Jo),
                    (n = (function () {
                      var r, n, t, e;
                      return (
                        (r = Jo),
                        (n = u.substr(Jo, 3)).toLowerCase() === zr
                          ? (Jo += 3)
                          : ((n = a), 0 === Wo && ti(ae)),
                        n !== a
                          ? ((t = Jo),
                            Wo++,
                            (e = vi()),
                            Wo--,
                            e === a ? (t = void 0) : ((Jo = t), (t = a)),
                            t !== a ? (r = Mo()) : ((Jo = r), (r = a)))
                          : ((Jo = r), (r = a)),
                        r
                      );
                    })()),
                    n !== a
                      ? (ui(),
                        (t = Na()) === a && (t = null),
                        ui(),
                        (e = Oa()) !== a ? (r = Po(t, e)) : ((Jo = r), (r = a)))
                      : ((Jo = r), (r = a)),
                    r
                  );
                })()) === a &&
                  (r = (function () {
                    var r, n, t;
                    return (
                      (r = Jo),
                      La() !== a
                        ? (ui(),
                          (n = Na()) === a && (n = null),
                          ui(),
                          (t = ca()) !== a
                            ? (r = ko(n, t))
                            : ((Jo = r), (r = a)))
                        : ((Jo = r), (r = a)),
                      r
                    );
                  })()) === a &&
                  (r = (function () {
                    var r, n, t, e;
                    return (
                      (r = Jo),
                      (n = (function () {
                        var r, n, t, e;
                        return (
                          (r = Jo),
                          (n = u.substr(Jo, 6)).toLowerCase() === Yr
                            ? (Jo += 6)
                            : ((n = a), 0 === Wo && ti(se)),
                          n !== a
                            ? ((t = Jo),
                              Wo++,
                              (e = vi()),
                              Wo--,
                              e === a ? (t = void 0) : ((Jo = t), (t = a)),
                              t !== a ? (r = Ho()) : ((Jo = r), (r = a)))
                            : ((Jo = r), (r = a)),
                          r
                        );
                      })()),
                      n !== a
                        ? (ui(),
                          (t = Na()) === a && (t = null),
                          ui(),
                          (e = Oa()) !== a
                            ? (ui(), Ra(), (r = Bo(t, e)))
                            : ((Jo = r), (r = a)))
                        : ((Jo = r), (r = a)),
                      r
                    );
                  })()) === a &&
                  (r = (function () {
                    var r, n, t, e, o;
                    return (
                      (r = Jo),
                      (n = u.substr(Jo, 6)).toLowerCase() === Zr
                        ? (Jo += 6)
                        : ((n = a), 0 === Wo && ti(ce)),
                      n !== a
                        ? (ui(),
                          (t = Na()) === a && (t = null),
                          ui(),
                          (e = ca()) !== a
                            ? (ui(),
                              (o = Oa()) !== a
                                ? (ui(), Ra(), (r = $o(t, e, o)))
                                : ((Jo = r), (r = a)))
                            : ((Jo = r), (r = a)))
                        : ((Jo = r), (r = a)),
                      r
                    );
                  })()),
                r
              );
            }
            function Na() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = u.substr(Jo, 6)).toLowerCase() === Jr
                  ? (Jo += 6)
                  : ((n = a), 0 === Wo && ti(fe)),
                n !== a
                  ? ((t = Jo),
                    Wo++,
                    (e = vi()),
                    Wo--,
                    e === a ? (t = void 0) : ((Jo = t), (t = a)),
                    t !== a ? (r = Uo()) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Ra() {
              var r, n, t;
              return (
                (r = Jo),
                (n = u.substr(Jo, 5)).toLowerCase() === Vr
                  ? (Jo += 5)
                  : ((n = a), 0 === Wo && ti(le)),
                n === a &&
                  ((n = u.substr(Jo, 5)).toLowerCase() === Wr
                    ? (Jo += 5)
                    : ((n = a), 0 === Wo && ti(ve))),
                n !== a
                  ? (ui(),
                    (t = ca()) !== a ? (r = Ko(n, t)) : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            function Ia() {
              var r, n, t, e;
              return (
                (r = Jo),
                (n = Bi()) !== a
                  ? (ui(),
                    (t = (function () {
                      var r, n, t, e;
                      return (
                        (r = Jo),
                        (n = u.substr(Jo, 2)).toLowerCase() === Xr
                          ? (Jo += 2)
                          : ((n = a), 0 === Wo && ti(de)),
                        n !== a
                          ? ((t = Jo),
                            Wo++,
                            (e = vi()),
                            Wo--,
                            e === a ? (t = void 0) : ((Jo = t), (t = a)),
                            t !== a ? (r = n = [n, t]) : ((Jo = r), (r = a)))
                          : ((Jo = r), (r = a)),
                        r
                      );
                    })()),
                    t !== a
                      ? (ui(),
                        (e = Bi()) !== a ? (r = zo(n, e)) : ((Jo = r), (r = a)))
                      : ((Jo = r), (r = a)))
                  : ((Jo = r), (r = a)),
                r
              );
            }
            var ja = {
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
            function _a(r) {
              return n[r] || void 0;
            }
            if (
              ('init config' === u && (n = o),
              (r.config = function () {
                return n;
              }),
              (r.getConfigValue = _a),
              (i = c()),
              o.peg$library)
            )
              return {
                peg$result: i,
                peg$currPos: Jo,
                peg$FAILED: a,
                peg$maxFailExpected: Vo,
                peg$maxFailPos: Zo
              };
            if (i !== a && Jo === u.length) return i;
            throw (
              (i !== a && Jo < u.length && ti({ type: 'end' }),
              (function (r, n, t) {
                return new e(e.buildMessage(r, n), r, n, t);
              })(
                Vo,
                Zo < u.length ? u.charAt(Zo) : null,
                Zo < u.length ? ni(Zo, Zo + 1) : ni(Zo, Zo)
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
              var r;
              return null === (r = v.config) || void 0 === r
                ? void 0
                : r.call(v);
            }
          },
          {
            key: 'getConfigValue',
            value: function (r) {
              var n;
              if ('options' === r)
                return null === (n = v.getConfigValue) || void 0 === n
                  ? void 0
                  : n.call(v, 'options');
            }
          }
        ]
      );
    })();
  return (
    (r.default = p), Object.defineProperty(r, '__esModule', { value: !0 }), r
  );
})({});

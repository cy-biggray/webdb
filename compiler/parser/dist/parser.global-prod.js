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
  var c = { exports: {} };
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
  })(c),
    t(c.exports),
    (function (r) {
      var n = f.exports.default,
        t = c.exports;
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
  var s = t(i.exports),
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
              var f = this.location.end,
                c = n('', i.line.toString().length, ' '),
                s = u[o.line - 1],
                l =
                  (o.line === f.line ? f.column : s.length + 1) - o.column || 1;
              t +=
                '\n --\x3e ' +
                a +
                '\n' +
                c +
                ' |\n' +
                i.line +
                ' | ' +
                s +
                '\n' +
                c +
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
          parse: function (n, e) {
            var u,
              o = {},
              i = (e = void 0 !== e ? e : {}).grammarSource,
              a = { start: le },
              f = le,
              c = '/*',
              s = '*/',
              l = '--',
              v = '#',
              p = ';',
              d = 'order',
              h = 'by',
              b = ',',
              g = '"',
              y = "'",
              x = '`',
              C = 'desc',
              m = 'asc',
              A = 'limit',
              w = 'offset',
              E = '(',
              L = ')',
              S = 'select',
              O = 'distinct',
              T = 'all',
              _ = '*',
              j = '.',
              R = 'as',
              F = 'from',
              N = 'left',
              I = 'outer',
              P = 'join',
              M = 'right',
              D = 'inner',
              U = 'on',
              $ = 'or',
              k = 'and',
              z = 'true',
              J = 'false',
              Z = 'null',
              H = 'not',
              G = 'like',
              q = '>=',
              B = '>',
              K = '<=',
              W = '<>',
              Y = '<',
              V = '==',
              Q = '=',
              X = '!=',
              rr = 'where',
              nr = 'delete',
              tr = 'into',
              er = 'insert',
              ur = 'replace',
              or = 'values',
              ir = 'set',
              ar = 'update',
              fr = /^[ \t\n\r]/,
              cr = /^[\n\r]/,
              sr = /^[A-Za-z_]/,
              lr = /^[A-Za-z0-9_:]/,
              vr = /^[^"]/,
              pr = /^[^']/,
              dr = /^[^`]/,
              hr = /^[0-9]/,
              br = /^[A-Za-z0-9_]/,
              gr = ae([' ', '\t', '\n', '\r'], !1, !1),
              yr = ie('/*', !1),
              xr = ie('*/', !1),
              Cr = { type: 'any' },
              mr = ie('--', !1),
              Ar = ie('#', !1),
              wr = ae(['\n', '\r'], !1, !1),
              Er = ie(';', !1),
              Lr = ie('ORDER', !0),
              Sr = ae([['A', 'Z'], ['a', 'z'], '_'], !1, !1),
              Or = ie('BY', !0),
              Tr = ie(',', !1),
              _r = ae([['A', 'Z'], ['a', 'z'], ['0', '9'], '_', ':'], !1, !1),
              jr = ie('"', !1),
              Rr = ae(['"'], !0, !1),
              Fr = ie("'", !1),
              Nr = ae(["'"], !0, !1),
              Ir = ie('`', !1),
              Pr = ae(['`'], !0, !1),
              Mr = ie('DESC', !0),
              Dr = ie('ASC', !0),
              Ur = ie('LIMIT', !0),
              $r = ae([['0', '9']], !1, !1),
              kr = ie('OFFSET', !0),
              zr = ie('(', !1),
              Jr = ie(')', !1),
              Zr = ie('SELECT', !0),
              Hr = ie('DISTINCT', !0),
              Gr = ie('ALL', !0),
              qr = ie('*', !1),
              Br = ae([['A', 'Z'], ['a', 'z'], ['0', '9'], '_'], !1, !1),
              Kr = ie('.', !1),
              Wr = ie('AS', !0),
              Yr = ie('FROM', !0),
              Vr = ie('LEFT', !0),
              Qr = ie('OUTER', !0),
              Xr = ie('JOIN', !0),
              rn = ie('RIGHT', !0),
              nn = ie('INNER', !0),
              tn = ie('ON', !0),
              en = ie('OR', !0),
              un = ie('AND', !0),
              on = ie('TRUE', !0),
              an = ie('FALSE', !0),
              fn = ie('NULL', !0),
              cn = ie('NOT', !0),
              sn = ie('LIKE', !0),
              ln = ie('>=', !1),
              vn = ie('>', !1),
              pn = ie('<=', !1),
              dn = ie('<>', !1),
              hn = ie('<', !1),
              bn = ie('==', !1),
              gn = ie('=', !1),
              yn = ie('!=', !1),
              xn = ie('WHERE', !0),
              Cn = ie('DELETE', !0),
              mn = ie('INTO', !0),
              An = ie('INSERT', !0),
              wn = ie('REPLACE', !0),
              En = ie('VALUES', !0),
              Ln = ie('SET', !0),
              Sn = ie('UPDATE', !0),
              On = function (r) {
                return r;
              },
              Tn = function (r, n) {
                return r;
              },
              _n = function (r, n, t, e) {
                return r;
              },
              jn = function (r) {
                return r;
              },
              Rn = function (r, n) {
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
              Fn = function (r, n) {
                return { field: r, sequence: n || 'ASC' };
              },
              Nn = function (r) {
                return !0 === vu[r.toUpperCase()];
              },
              In = function (r) {
                return r;
              },
              Pn = function (r, n) {
                return r + n.join('');
              },
              Mn = function (r) {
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
              Zn = function (r) {
                return r;
              },
              Hn = function (r) {
                return r.join('');
              },
              Gn = function () {
                return 'OFFSET';
              },
              qn = function (r) {
                return t(t({}, r[2]), { parentheses_symbol: !0 });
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
              Vn = function () {
                return 'ALL';
              },
              Qn = function (r) {
                return r && r[0], { name: '*' };
              },
              Xn = function (r, n) {
                return { name: r[0] + '' + r[2] + r[4], as: n };
              },
              rt = function (r, n) {
                return { name: r, as: n };
              },
              nt = function (r) {
                return !0 === vu[r.toUpperCase()];
              },
              tt = function (r) {
                return r;
              },
              et = function (r) {
                return r;
              },
              ut = function (r, n) {
                return r + n.join('');
              },
              ot = function (r) {
                return r;
              },
              it = function (r) {
                return r;
              },
              at = function (r) {
                if (!0 === vu[r.toUpperCase()])
                  throw new Error(
                    'Error: ' +
                      JSON.stringify(r) +
                      ' is a reserved word, can not as alias clause'
                  );
                return !1;
              },
              ft = function (r) {
                return r;
              },
              ct = function (r) {
                return r;
              },
              st = function (r) {
                return r;
              },
              lt = function (r, n) {
                var t = [],
                  e = [];
                if ((r && t.push(r), !n)) return { froms: t, joins: e };
                for (var u = 0; u < n.length; u++) {
                  var o = n[u];
                  o.type ? e.push(o) : t.push(o);
                }
                return { froms: t, joins: e };
              },
              vt = function (r, n) {
                return { name: r, as: n || '' };
              },
              pt = function (r, n) {
                return n ? r + '.' + n[3] : r;
              },
              dt = function (r) {
                return r;
              },
              ht = function (r) {
                return r;
              },
              bt = function (r, n, t) {
                var e = n || {};
                return { name: e.name, as: e.as, type: r, on: t || [] };
              },
              gt = function () {
                return 'LEFT JOIN';
              },
              yt = function () {
                return 'RIGHT JOIN';
              },
              xt = function () {
                return 'INNER JOIN';
              },
              Ct = function (r) {
                return r;
              },
              mt = function (r, n) {
                var t = [];
                if ((r && (t = t.concat(r)), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e].pop();
                  t = t.concat(u);
                }
                return t;
              },
              At = function (r, n) {
                var t = [];
                if ((r && t.push(r), !n)) return t;
                for (var e = 0; e < n.length; e++) {
                  var u = n[e];
                  t.push(u.pop());
                }
                return t;
              },
              wt = function () {
                return 'OR';
              },
              Et = function (r, n) {
                var t = {};
                if ((r && Object.assign(t, r), n))
                  for (var e = 0; e < n.length; e++) {
                    var u = n[e].pop();
                    Object.assign(t, u);
                  }
                return t;
              },
              Lt = function () {
                return 'AND';
              },
              St = function (r, n) {
                var t;
                return ((t = {})[r] = n), t;
              },
              Ot = function (r) {
                return r;
              },
              Tt = function (r, n) {
                return { attr: 'like', value: n };
              },
              _t = function () {
                return !0;
              },
              jt = function () {
                return !1;
              },
              Rt = function () {
                return null;
              },
              Ft = function (r) {
                return r[0] + ' ' + r[2];
              },
              Nt = function () {
                return 'NOT';
              },
              It = function () {
                return 'LIKE';
              },
              Pt = function (r) {
                return vu[r.toUpperCase()];
              },
              Mt = function (r) {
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
              Zt = function (r, n) {
                return r;
              },
              Ht = function (r) {
                return r;
              },
              Gt = function (r, n) {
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
              qt = function (r, n, t) {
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
              Vt = function (r, n) {
                return r + '.' + n;
              },
              Qt = function (r) {
                return r;
              },
              Xt = function (r) {
                return r;
              },
              re = function (r, n, t, e, u) {
                return {
                  from: r.froms || '',
                  set: n || [],
                  where: t,
                  order: e,
                  limit: u
                };
              },
              ne = 0 | e.peg$currPos,
              te = [{ line: 1, column: 1 }],
              ee = ne,
              ue = e.peg$maxFailExpected || [],
              oe = 0 | e.peg$silentFails;
            if (e.startRule) {
              if (!(e.startRule in a))
                throw new Error(
                  'Can\'t start parsing from rule "' + e.startRule + '".'
                );
              f = a[e.startRule];
            }
            function ie(r, n) {
              return { type: 'literal', text: r, ignoreCase: n };
            }
            function ae(r, n, t) {
              return { type: 'class', parts: r, inverted: n, ignoreCase: t };
            }
            function fe(r) {
              var t,
                e = te[r];
              if (e) return e;
              if (r >= te.length) t = te.length - 1;
              else for (t = r; !te[--t]; );
              for (e = { line: (e = te[t]).line, column: e.column }; t < r; )
                10 === n.charCodeAt(t)
                  ? (e.line++, (e.column = 1))
                  : e.column++,
                  t++;
              return (te[r] = e), e;
            }
            function ce(r, n, t) {
              var e = fe(r),
                u = fe(n),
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
            function se(r) {
              ne < ee || (ne > ee && ((ee = ne), (ue = [])), ue.push(r));
            }
            function le() {
              var r, t;
              return (
                (r = ne),
                ve(),
                (t = (function () {
                  var r, t, e, u, i, a;
                  if (
                    ((r = ne),
                    (t = (function () {
                      var r;
                      return (
                        (r = (function () {
                          var r, n;
                          return (
                            (r = ne),
                            (n = _e()) !== o
                              ? (ve(), ye(), ve(), Se(), (r = _n(n)))
                              : ((ne = r), (r = o)),
                            r
                          );
                        })()),
                        r === o &&
                          ((r = (function () {
                            var r, t, e, u, i, a, f;
                            return (
                              (r = ne),
                              (t = (function () {
                                var r, t, e, u;
                                return (
                                  (r = ne),
                                  (t = n.substr(ne, 6)).toLowerCase() === ar
                                    ? (ne += 6)
                                    : ((t = o), 0 === oe && se(Sn)),
                                  t !== o
                                    ? ((e = ne),
                                      oe++,
                                      (u = xe()),
                                      oe--,
                                      u === o
                                        ? (e = void 0)
                                        : ((ne = e), (e = o)),
                                      e !== o
                                        ? (r = t = [t, e])
                                        : ((ne = r), (r = o)))
                                    : ((ne = r), (r = o)),
                                  r
                                );
                              })()),
                              t !== o
                                ? (ve(),
                                  (e = ke()) !== o
                                    ? (ve(),
                                      fu() !== o
                                        ? (ve(),
                                          (u = cu()) !== o
                                            ? (ve(),
                                              (i = nu()) === o && (i = null),
                                              ve(),
                                              (a = ye()) === o && (a = null),
                                              ve(),
                                              (f = Se()) === o && (f = null),
                                              (r = re(e, u, i, a, f)))
                                            : ((ne = r), (r = o)))
                                        : ((ne = r), (r = o)))
                                    : ((ne = r), (r = o)))
                                : ((ne = r), (r = o)),
                              r
                            );
                          })()),
                          r === o &&
                            ((r = (function () {
                              var r, n, t, e;
                              return (
                                (r = ne),
                                (n = eu()) !== o
                                  ? (ve(),
                                    tu(),
                                    ve(),
                                    (t = Je()) !== o
                                      ? (ve(),
                                        (e = (function () {
                                          var r, n;
                                          return (
                                            (r = ne),
                                            uu() !== o
                                              ? (ve(),
                                                (n = (function () {
                                                  var r, n, t, e, u, i, a, f;
                                                  if (
                                                    ((r = ne), (n = ou()) !== o)
                                                  ) {
                                                    for (
                                                      t = [],
                                                        e = ne,
                                                        u = ve(),
                                                        (i = Ce()) !== o
                                                          ? ((a = ve()),
                                                            (f = ou()) !== o
                                                              ? (e = u =
                                                                  [u, i, a, f])
                                                              : ((ne = e),
                                                                (e = o)))
                                                          : ((ne = e), (e = o));
                                                      e !== o;

                                                    )
                                                      t.push(e),
                                                        (e = ne),
                                                        (u = ve()),
                                                        (i = Ce()) !== o
                                                          ? ((a = ve()),
                                                            (f = ou()) !== o
                                                              ? (e = u =
                                                                  [u, i, a, f])
                                                              : ((ne = e),
                                                                (e = o)))
                                                          : ((ne = e), (e = o));
                                                    r = Zt(n);
                                                  } else (ne = r), (r = o);
                                                  return r;
                                                })()),
                                                n !== o
                                                  ? (r = Jt(n))
                                                  : ((ne = r), (r = o)))
                                              : ((ne = r), (r = o)),
                                            r
                                          );
                                        })()),
                                        e !== o
                                          ? (ve(), (r = $t(n, t, e)))
                                          : ((ne = r), (r = o)))
                                      : ((ne = r), (r = o)))
                                  : ((ne = r), (r = o)),
                                r
                              );
                            })()),
                            r === o &&
                              ((r = (function () {
                                var r, n, t, e;
                                return (
                                  (r = ne),
                                  (n = eu()) !== o
                                    ? (ve(),
                                      tu() !== o
                                        ? (ve(),
                                          (t = Je()) !== o
                                            ? (ve(),
                                              fu() !== o
                                                ? (ve(),
                                                  (e = cu()) !== o
                                                    ? (ve(), (r = qt(n, t, e)))
                                                    : ((ne = r), (r = o)))
                                                : ((ne = r), (r = o)))
                                            : ((ne = r), (r = o)))
                                        : ((ne = r), (r = o)))
                                    : ((ne = r), (r = o)),
                                  r
                                );
                              })()),
                              r === o &&
                                (r = (function () {
                                  var r, t, e, u, i, a, f;
                                  return (
                                    (r = ne),
                                    (t = (function () {
                                      var r, t, e, u;
                                      return (
                                        (r = ne),
                                        (t = n.substr(ne, 6)).toLowerCase() ===
                                        nr
                                          ? (ne += 6)
                                          : ((t = o), 0 === oe && se(Cn)),
                                        t !== o
                                          ? ((e = ne),
                                            oe++,
                                            (u = xe()),
                                            oe--,
                                            u === o
                                              ? (e = void 0)
                                              : ((ne = e), (e = o)),
                                            e !== o
                                              ? (r = t = [t, e])
                                              : ((ne = r), (r = o)))
                                          : ((ne = r), (r = o)),
                                        r
                                      );
                                    })()),
                                    t !== o
                                      ? (ve(),
                                        (e = ke()) === o && (e = null),
                                        ve(),
                                        (u = $e()) !== o
                                          ? (ve(),
                                            (i = nu()) === o && (i = null),
                                            ve(),
                                            (a = ye()) === o && (a = null),
                                            ve(),
                                            (f = Se()) === o && (f = null),
                                            (r = Ut(e, u, i, a, f)))
                                          : ((ne = r), (r = o)))
                                      : ((ne = r), (r = o)),
                                    r
                                  );
                                })())))),
                        r
                      );
                    })()),
                    t !== o)
                  ) {
                    for (
                      e = [],
                        u = ne,
                        i = ve(),
                        (a = ge()) !== o
                          ? (u = i = [i, a])
                          : ((ne = u), (u = o));
                      u !== o;

                    )
                      e.push(u),
                        (u = ne),
                        (i = ve()),
                        (a = ge()) !== o
                          ? (u = i = [i, a])
                          : ((ne = u), (u = o));
                    r = Tn(t);
                  } else (ne = r), (r = o);
                  return r;
                })()),
                t !== o ? (r = On(t)) : ((ne = r), (r = o)),
                r
              );
            }
            function ve() {
              var r, n;
              for (r = [], (n = pe()) === o && (n = de()); n !== o; )
                r.push(n), (n = pe()) === o && (n = de());
              return r;
            }
            function pe() {
              var r;
              return (
                (r = n.charAt(ne)),
                fr.test(r) ? ne++ : ((r = o), 0 === oe && se(gr)),
                r
              );
            }
            function de() {
              var r;
              return (
                (r = (function () {
                  var r, t, e, u, i, a;
                  if (
                    ((r = ne),
                    n.substr(ne, 2) === c
                      ? ((t = c), (ne += 2))
                      : ((t = o), 0 === oe && se(yr)),
                    t !== o)
                  ) {
                    for (
                      e = [],
                        u = ne,
                        i = ne,
                        oe++,
                        n.substr(ne, 2) === s
                          ? ((a = s), (ne += 2))
                          : ((a = o), 0 === oe && se(xr)),
                        oe--,
                        a === o ? (i = void 0) : ((ne = i), (i = o)),
                        i !== o && (a = he()) !== o
                          ? (u = i = [i, a])
                          : ((ne = u), (u = o));
                      u !== o;

                    )
                      e.push(u),
                        (u = ne),
                        (i = ne),
                        oe++,
                        n.substr(ne, 2) === s
                          ? ((a = s), (ne += 2))
                          : ((a = o), 0 === oe && se(xr)),
                        oe--,
                        a === o ? (i = void 0) : ((ne = i), (i = o)),
                        i !== o && (a = he()) !== o
                          ? (u = i = [i, a])
                          : ((ne = u), (u = o));
                    n.substr(ne, 2) === s
                      ? ((u = s), (ne += 2))
                      : ((u = o), 0 === oe && se(xr)),
                      u !== o ? (r = t = [t, e, u]) : ((ne = r), (r = o));
                  } else (ne = r), (r = o);
                  return r;
                })()) === o &&
                  (r = (function () {
                    var r, t, e, u, i, a;
                    if (
                      ((r = ne),
                      n.substr(ne, 2) === l
                        ? ((t = l), (ne += 2))
                        : ((t = o), 0 === oe && se(mr)),
                      t !== o)
                    ) {
                      for (
                        e = [],
                          u = ne,
                          i = ne,
                          oe++,
                          a = be(),
                          oe--,
                          a === o ? (i = void 0) : ((ne = i), (i = o)),
                          i !== o && (a = he()) !== o
                            ? (u = i = [i, a])
                            : ((ne = u), (u = o));
                        u !== o;

                      )
                        e.push(u),
                          (u = ne),
                          (i = ne),
                          oe++,
                          (a = be()),
                          oe--,
                          a === o ? (i = void 0) : ((ne = i), (i = o)),
                          i !== o && (a = he()) !== o
                            ? (u = i = [i, a])
                            : ((ne = u), (u = o));
                      r = t = [t, e];
                    } else (ne = r), (r = o);
                    return r;
                  })()) === o &&
                  (r = (function () {
                    var r, t, e, u, i, a;
                    if (
                      ((r = ne),
                      35 === n.charCodeAt(ne)
                        ? ((t = v), ne++)
                        : ((t = o), 0 === oe && se(Ar)),
                      t !== o)
                    ) {
                      for (
                        e = [],
                          u = ne,
                          i = ne,
                          oe++,
                          a = be(),
                          oe--,
                          a === o ? (i = void 0) : ((ne = i), (i = o)),
                          i !== o && (a = he()) !== o
                            ? (u = i = [i, a])
                            : ((ne = u), (u = o));
                        u !== o;

                      )
                        e.push(u),
                          (u = ne),
                          (i = ne),
                          oe++,
                          (a = be()),
                          oe--,
                          a === o ? (i = void 0) : ((ne = i), (i = o)),
                          i !== o && (a = he()) !== o
                            ? (u = i = [i, a])
                            : ((ne = u), (u = o));
                      r = t = [t, e];
                    } else (ne = r), (r = o);
                    return r;
                  })()),
                r
              );
            }
            function he() {
              var r;
              return (
                n.length > ne
                  ? ((r = n.charAt(ne)), ne++)
                  : ((r = o), 0 === oe && se(Cr)),
                r
              );
            }
            function be() {
              var r, t;
              if (
                ((r = (function () {
                  var r, t;
                  return (
                    (r = ne),
                    oe++,
                    n.length > ne
                      ? ((t = n.charAt(ne)), ne++)
                      : ((t = o), 0 === oe && se(Cr)),
                    oe--,
                    t === o ? (r = void 0) : ((ne = r), (r = o)),
                    r
                  );
                })()),
                r === o)
              )
                if (
                  ((r = []),
                  (t = n.charAt(ne)),
                  cr.test(t) ? ne++ : ((t = o), 0 === oe && se(wr)),
                  t !== o)
                )
                  for (; t !== o; )
                    r.push(t),
                      (t = n.charAt(ne)),
                      cr.test(t) ? ne++ : ((t = o), 0 === oe && se(wr));
                else r = o;
              return r;
            }
            function ge() {
              var r;
              return (
                59 === n.charCodeAt(ne)
                  ? ((r = p), ne++)
                  : ((r = o), 0 === oe && se(Er)),
                r
              );
            }
            function ye() {
              var r, t, e, u;
              return (
                (r = ne),
                (t = (function () {
                  var r, t, e, u;
                  return (
                    (r = ne),
                    (t = n.substr(ne, 5)).toLowerCase() === d
                      ? (ne += 5)
                      : ((t = o), 0 === oe && se(Lr)),
                    t !== o
                      ? ((e = ne),
                        oe++,
                        (u = xe()),
                        oe--,
                        u === o ? (e = void 0) : ((ne = e), (e = o)),
                        e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                      : ((ne = r), (r = o)),
                    r
                  );
                })()),
                t !== o
                  ? (ve(),
                    (e = (function () {
                      var r, t, e, u;
                      return (
                        (r = ne),
                        (t = n.substr(ne, 2)).toLowerCase() === h
                          ? (ne += 2)
                          : ((t = o), 0 === oe && se(Or)),
                        t !== o
                          ? ((e = ne),
                            oe++,
                            (u = xe()),
                            oe--,
                            u === o ? (e = void 0) : ((ne = e), (e = o)),
                            e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                          : ((ne = r), (r = o)),
                        r
                      );
                    })()),
                    e !== o
                      ? (ve(),
                        (u = (function () {
                          var r, n, t, e, u, i, a, f;
                          if (((r = ne), (n = me()) !== o)) {
                            for (
                              t = [],
                                e = ne,
                                u = ve(),
                                (i = Ce()) !== o
                                  ? ((a = ve()),
                                    (f = me()) !== o
                                      ? (e = u = [u, i, a, f])
                                      : ((ne = e), (e = o)))
                                  : ((ne = e), (e = o));
                              e !== o;

                            )
                              t.push(e),
                                (e = ne),
                                (u = ve()),
                                (i = Ce()) !== o
                                  ? ((a = ve()),
                                    (f = me()) !== o
                                      ? (e = u = [u, i, a, f])
                                      : ((ne = e), (e = o)))
                                  : ((ne = e), (e = o));
                            r = Rn(n, t);
                          } else (ne = r), (r = o);
                          return r;
                        })()),
                        u !== o ? (r = jn(u)) : ((ne = r), (r = o)))
                      : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function xe() {
              var r;
              return (
                (r = n.charAt(ne)),
                sr.test(r) ? ne++ : ((r = o), 0 === oe && se(Sr)),
                r
              );
            }
            function Ce() {
              var r;
              return (
                44 === n.charCodeAt(ne)
                  ? ((r = b), ne++)
                  : ((r = o), 0 === oe && se(Tr)),
                r
              );
            }
            function me() {
              var r, t, e;
              return (
                (r = ne),
                (t = Ae()) !== o
                  ? (ve(),
                    (e = (function () {
                      var r, t, e, u;
                      return (
                        (r = ne),
                        (t = n.substr(ne, 4)).toLowerCase() === C
                          ? (ne += 4)
                          : ((t = o), 0 === oe && se(Mr)),
                        t !== o
                          ? ((e = ne),
                            oe++,
                            (u = xe()),
                            oe--,
                            u === o ? (e = void 0) : ((ne = e), (e = o)),
                            e !== o ? (r = kn()) : ((ne = r), (r = o)))
                          : ((ne = r), (r = o)),
                        r
                      );
                    })()),
                    e === o &&
                      (e = (function () {
                        var r, t, e, u;
                        return (
                          (r = ne),
                          (t = n.substr(ne, 3)).toLowerCase() === m
                            ? (ne += 3)
                            : ((t = o), 0 === oe && se(Dr)),
                          t !== o
                            ? ((e = ne),
                              oe++,
                              (u = xe()),
                              oe--,
                              u === o ? (e = void 0) : ((ne = e), (e = o)),
                              e !== o ? (r = zn()) : ((ne = r), (r = o)))
                            : ((ne = r), (r = o)),
                          r
                        );
                      })()),
                    e === o && (e = null),
                    (r = Fn(t, e)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function Ae() {
              var r, n;
              return (
                (r = ne),
                (n = we()) !== o && (Nn(n) ? o : void 0) !== o
                  ? (r = In(n))
                  : ((ne = r), (r = o)),
                r === o && (r = Le()),
                r
              );
            }
            function we() {
              var r, n, t, e;
              if (((r = ne), (n = xe()) !== o)) {
                for (t = [], e = Ee(); e !== o; ) t.push(e), (e = Ee());
                r = Pn(n, t);
              } else (ne = r), (r = o);
              return r;
            }
            function Ee() {
              var r;
              return (
                (r = n.charAt(ne)),
                lr.test(r) ? ne++ : ((r = o), 0 === oe && se(_r)),
                r
              );
            }
            function Le() {
              var r;
              return (
                (r = (function () {
                  var r, t, e, u;
                  if (
                    ((r = ne),
                    34 === n.charCodeAt(ne)
                      ? ((t = g), ne++)
                      : ((t = o), 0 === oe && se(jr)),
                    t !== o)
                  ) {
                    if (
                      ((e = []),
                      (u = n.charAt(ne)),
                      vr.test(u) ? ne++ : ((u = o), 0 === oe && se(Rr)),
                      u !== o)
                    )
                      for (; u !== o; )
                        e.push(u),
                          (u = n.charAt(ne)),
                          vr.test(u) ? ne++ : ((u = o), 0 === oe && se(Rr));
                    else e = o;
                    e !== o
                      ? (34 === n.charCodeAt(ne)
                          ? ((u = g), ne++)
                          : ((u = o), 0 === oe && se(jr)),
                        u !== o ? (r = Dn(e)) : ((ne = r), (r = o)))
                      : ((ne = r), (r = o));
                  } else (ne = r), (r = o);
                  return r;
                })()),
                r === o &&
                  ((r = (function () {
                    var r, t, e, u;
                    if (
                      ((r = ne),
                      39 === n.charCodeAt(ne)
                        ? ((t = y), ne++)
                        : ((t = o), 0 === oe && se(Fr)),
                      t !== o)
                    ) {
                      if (
                        ((e = []),
                        (u = n.charAt(ne)),
                        pr.test(u) ? ne++ : ((u = o), 0 === oe && se(Nr)),
                        u !== o)
                      )
                        for (; u !== o; )
                          e.push(u),
                            (u = n.charAt(ne)),
                            pr.test(u) ? ne++ : ((u = o), 0 === oe && se(Nr));
                      else e = o;
                      e !== o
                        ? (39 === n.charCodeAt(ne)
                            ? ((u = y), ne++)
                            : ((u = o), 0 === oe && se(Fr)),
                          u !== o ? (r = Un(e)) : ((ne = r), (r = o)))
                        : ((ne = r), (r = o));
                    } else (ne = r), (r = o);
                    return r;
                  })()),
                  r === o &&
                    (r = (function () {
                      var r, t, e, u;
                      if (
                        ((r = ne),
                        96 === n.charCodeAt(ne)
                          ? ((t = x), ne++)
                          : ((t = o), 0 === oe && se(Ir)),
                        t !== o)
                      ) {
                        if (
                          ((e = []),
                          (u = n.charAt(ne)),
                          dr.test(u) ? ne++ : ((u = o), 0 === oe && se(Pr)),
                          u !== o)
                        )
                          for (; u !== o; )
                            e.push(u),
                              (u = n.charAt(ne)),
                              dr.test(u) ? ne++ : ((u = o), 0 === oe && se(Pr));
                        else e = o;
                        e !== o
                          ? (96 === n.charCodeAt(ne)
                              ? ((u = x), ne++)
                              : ((u = o), 0 === oe && se(Ir)),
                            u !== o ? (r = $n(e)) : ((ne = r), (r = o)))
                          : ((ne = r), (r = o));
                      } else (ne = r), (r = o);
                      return r;
                    })())),
                r !== o && (r = Mn(r)),
                r
              );
            }
            function Se() {
              var r, t, e, u, i, a, f;
              return (
                (r = ne),
                (t = (function () {
                  var r, t, e, u;
                  return (
                    (r = ne),
                    (t = n.substr(ne, 5)).toLowerCase() === A
                      ? (ne += 5)
                      : ((t = o), 0 === oe && se(Ur)),
                    t !== o
                      ? ((e = ne),
                        oe++,
                        (u = xe()),
                        oe--,
                        u === o ? (e = void 0) : ((ne = e), (e = o)),
                        e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                      : ((ne = r), (r = o)),
                    r
                  );
                })()),
                t !== o
                  ? (ve(),
                    (e = Oe()) !== o
                      ? (ve(),
                        (u = ne),
                        (i = Ce()) === o &&
                          (i = (function () {
                            var r, t, e, u;
                            return (
                              (r = ne),
                              (t = n.substr(ne, 6)).toLowerCase() === w
                                ? (ne += 6)
                                : ((t = o), 0 === oe && se(kr)),
                              t !== o
                                ? ((e = ne),
                                  oe++,
                                  (u = xe()),
                                  oe--,
                                  u === o ? (e = void 0) : ((ne = e), (e = o)),
                                  e !== o ? (r = Gn()) : ((ne = r), (r = o)))
                                : ((ne = r), (r = o)),
                              r
                            );
                          })()),
                        i !== o
                          ? ((a = ve()),
                            (f = Oe()) !== o
                              ? (u = i = [i, a, f])
                              : ((ne = u), (u = o)))
                          : ((ne = u), (u = o)),
                        u === o && (u = null),
                        (r = Jn(e, u)))
                      : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function Oe() {
              var r;
              return (
                (r = (function () {
                  var r, n;
                  if (((r = []), (n = Te()) !== o))
                    for (; n !== o; ) r.push(n), (n = Te());
                  else r = o;
                  return r !== o && (r = Hn(r)), r;
                })()),
                r !== o && (r = Zn(r)),
                r
              );
            }
            function Te() {
              var r;
              return (
                (r = n.charAt(ne)),
                hr.test(r) ? ne++ : ((r = o), 0 === oe && se($r)),
                r
              );
            }
            function _e() {
              var r, t, e, u, i, a, f;
              return (
                (r = (function () {
                  var r, t, e, u, i, a, f, c;
                  return (
                    (r = ne),
                    ve(),
                    (t = (function () {
                      var r, t, e, u;
                      return (
                        (r = ne),
                        (t = n.substr(ne, 6)).toLowerCase() === S
                          ? (ne += 6)
                          : ((t = o), 0 === oe && se(Zr)),
                        t !== o
                          ? ((e = ne),
                            oe++,
                            (u = xe()),
                            oe--,
                            u === o ? (e = void 0) : ((ne = e), (e = o)),
                            e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                          : ((ne = r), (r = o)),
                        r
                      );
                    })()),
                    t !== o && je() !== o
                      ? ((e = (function () {
                          var r, t, e, u;
                          return (
                            (r = ne),
                            (t = n.substr(ne, 8)).toLowerCase() === O
                              ? (ne += 8)
                              : ((t = o), 0 === oe && se(Hr)),
                            t !== o
                              ? ((e = ne),
                                oe++,
                                (u = xe()),
                                oe--,
                                u === o ? (e = void 0) : ((ne = e), (e = o)),
                                e !== o ? (r = Kn()) : ((ne = r), (r = o)))
                              : ((ne = r), (r = o)),
                            r
                          );
                        })()),
                        e === o && (e = null),
                        ve(),
                        (u = (function () {
                          var r, t, e, u, i, a, f, c;
                          if (
                            ((r = ne),
                            (t = (function () {
                              var r, t, e, u;
                              return (
                                (r = ne),
                                (t = n.substr(ne, 3)).toLowerCase() === T
                                  ? (ne += 3)
                                  : ((t = o), 0 === oe && se(Gr)),
                                t !== o
                                  ? ((e = ne),
                                    oe++,
                                    (u = xe()),
                                    oe--,
                                    u === o
                                      ? (e = void 0)
                                      : ((ne = e), (e = o)),
                                    e !== o ? (r = Vn()) : ((ne = r), (r = o)))
                                  : ((ne = r), (r = o)),
                                r
                              );
                            })()),
                            t === o &&
                              ((t = ne),
                              (e = Re()) !== o
                                ? ((u = ne),
                                  oe++,
                                  (i = xe()),
                                  oe--,
                                  i === o ? (u = void 0) : ((ne = u), (u = o)),
                                  u !== o
                                    ? (t = e = [e, u])
                                    : ((ne = t), (t = o)))
                                : ((ne = t), (t = o)),
                              t === o && (t = Re())),
                            t !== o)
                          ) {
                            for (
                              e = [],
                                u = ne,
                                i = ve(),
                                (a = Ce()) !== o
                                  ? ((f = ve()),
                                    (c = Fe()) !== o
                                      ? (u = i = [i, a, f, c])
                                      : ((ne = u), (u = o)))
                                  : ((ne = u), (u = o));
                              u !== o;

                            )
                              e.push(u),
                                (u = ne),
                                (i = ve()),
                                (a = Ce()) !== o
                                  ? ((f = ve()),
                                    (c = Fe()) !== o
                                      ? (u = i = [i, a, f, c])
                                      : ((ne = u), (u = o)))
                                  : ((ne = u), (u = o));
                            r = Wn();
                          } else (ne = r), (r = o);
                          if (r === o)
                            if (((r = ne), (t = Fe()) !== o)) {
                              for (
                                e = [],
                                  u = ne,
                                  i = ve(),
                                  (a = Ce()) !== o
                                    ? ((f = ve()),
                                      (c = Fe()) !== o
                                        ? (u = i = [i, a, f, c])
                                        : ((ne = u), (u = o)))
                                    : ((ne = u), (u = o));
                                u !== o;

                              )
                                e.push(u),
                                  (u = ne),
                                  (i = ve()),
                                  (a = Ce()) !== o
                                    ? ((f = ve()),
                                      (c = Fe()) !== o
                                        ? (u = i = [i, a, f, c])
                                        : ((ne = u), (u = o)))
                                    : ((ne = u), (u = o));
                              r = Yn(t, e);
                            } else (ne = r), (r = o);
                          return r;
                        })()),
                        u !== o
                          ? (ve(),
                            (i = $e()) === o && (i = null),
                            ve(),
                            (a = nu()) === o && (a = null),
                            ve(),
                            (f = ye()) === o && (f = null),
                            ve(),
                            (c = Se()) === o && (c = null),
                            (r = Bn(e, u, i, a, f, c)))
                          : ((ne = r), (r = o)))
                      : ((ne = r), (r = o)),
                    r
                  );
                })()),
                r === o &&
                  ((r = ne),
                  (t = ne),
                  40 === n.charCodeAt(ne)
                    ? ((e = E), ne++)
                    : ((e = o), 0 === oe && se(zr)),
                  e !== o
                    ? ((u = ve()),
                      (i = _e()) !== o
                        ? ((a = ve()),
                          41 === n.charCodeAt(ne)
                            ? ((f = L), ne++)
                            : ((f = o), 0 === oe && se(Jr)),
                          f !== o
                            ? (t = e = [e, u, i, a, f])
                            : ((ne = t), (t = o)))
                        : ((ne = t), (t = o)))
                    : ((ne = t), (t = o)),
                  t !== o && (t = qn(t)),
                  (r = t)),
                r
              );
            }
            function je() {
              var r, n;
              if (((r = []), (n = pe()) === o && (n = de()), n !== o))
                for (; n !== o; ) r.push(n), (n = pe()) === o && (n = de());
              else r = o;
              return r;
            }
            function Re() {
              var r;
              return (
                42 === n.charCodeAt(ne)
                  ? ((r = _), ne++)
                  : ((r = o), 0 === oe && se(qr)),
                r
              );
            }
            function Fe() {
              var r, n, t, e, u, i, a;
              return (
                (r = ne),
                (n = ne),
                (t = Ne()) !== o
                  ? ((e = ve()),
                    (u = Me()) !== o
                      ? (n = t = [t, e, u])
                      : ((ne = n), (n = o)))
                  : ((ne = n), (n = o)),
                n === o && (n = null),
                (t = ve()),
                (e = Re()) !== o ? (r = Qn(n)) : ((ne = r), (r = o)),
                r === o &&
                  ((r = ne),
                  (n = ne),
                  (t = Ne()) !== o
                    ? ((e = ve()),
                      (u = Me()) !== o
                        ? ((i = ve()),
                          (a = Ne()) !== o
                            ? (n = t = [t, e, u, i, a])
                            : ((ne = n), (n = o)))
                        : ((ne = n), (n = o)))
                    : ((ne = n), (n = o)),
                  n !== o
                    ? ((t = ve()),
                      (e = De()) === o && (e = null),
                      (r = Xn(n, e)))
                    : ((ne = r), (r = o)),
                  r === o &&
                    ((r = ne),
                    (n = Ne()) !== o
                      ? ((t = ve()),
                        (e = De()) === o && (e = null),
                        (r = rt(n, e)))
                      : ((ne = r), (r = o)))),
                r
              );
            }
            function Ne() {
              var r, n;
              return (
                (r = ne),
                (n = Ie()) !== o && (nt(n) ? o : void 0) !== o
                  ? (r = tt(n))
                  : ((ne = r), (r = o)),
                r === o && ((r = ne), (n = Le()) !== o && (n = et(n)), (r = n)),
                r
              );
            }
            function Ie() {
              var r, n, t, e;
              if (((r = ne), (n = xe()) !== o)) {
                for (t = [], e = Pe(); e !== o; ) t.push(e), (e = Pe());
                r = ut(n, t);
              } else (ne = r), (r = o);
              return r;
            }
            function Pe() {
              var r;
              return (
                (r = n.charAt(ne)),
                br.test(r) ? ne++ : ((r = o), 0 === oe && se(Br)),
                r
              );
            }
            function Me() {
              var r;
              return (
                46 === n.charCodeAt(ne)
                  ? ((r = j), ne++)
                  : ((r = o), 0 === oe && se(Kr)),
                r
              );
            }
            function De() {
              var r, n;
              return (
                (r = ne),
                Ue() !== o && je() !== o
                  ? ((n = (function () {
                      var r, n;
                      return (
                        (r = ne),
                        (n = Ie()) !== o && (at(n) ? o : void 0) !== o
                          ? (r = ft(n))
                          : ((ne = r), (r = o)),
                        r === o &&
                          ((r = ne), (n = Le()) !== o && (n = ct(n)), (r = n)),
                        r
                      );
                    })()),
                    n !== o ? (r = ot(n)) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r === o &&
                  ((r = ne),
                  Ue(),
                  ve(),
                  (n = Ne()) !== o ? (r = it(n)) : ((ne = r), (r = o))),
                r
              );
            }
            function Ue() {
              var r, t, e, u;
              return (
                (r = ne),
                (t = n.substr(ne, 2)).toLowerCase() === R
                  ? (ne += 2)
                  : ((t = o), 0 === oe && se(Wr)),
                t !== o
                  ? ((e = ne),
                    oe++,
                    (u = xe()),
                    oe--,
                    u === o ? (e = void 0) : ((ne = e), (e = o)),
                    e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function $e() {
              var r, t, e;
              return (
                (r = ne),
                (t = (function () {
                  var r, t, e, u;
                  return (
                    (r = ne),
                    (t = n.substr(ne, 4)).toLowerCase() === F
                      ? (ne += 4)
                      : ((t = o), 0 === oe && se(Yr)),
                    t !== o
                      ? ((e = ne),
                        oe++,
                        (u = xe()),
                        oe--,
                        u === o ? (e = void 0) : ((ne = e), (e = o)),
                        e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                      : ((ne = r), (r = o)),
                    r
                  );
                })()),
                t !== o
                  ? (ve(), (e = ke()) !== o ? (r = st(e)) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function ke() {
              var r, n, t, e;
              if (((r = ne), (n = ze()) !== o)) {
                for (t = [], e = Ze(); e !== o; ) t.push(e), (e = Ze());
                r = lt(n, t);
              } else (ne = r), (r = o);
              return r;
            }
            function ze() {
              var r, n, t;
              return (
                (r = ne),
                (n = Je()) !== o
                  ? (ve(), (t = De()) === o && (t = null), (r = vt(n, t)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function Je() {
              var r, n, t, e, u, i, a;
              return (
                (r = ne),
                (n = Ne()) !== o
                  ? ((t = ne),
                    (e = ve()),
                    (u = Me()) !== o
                      ? ((i = ve()),
                        (a = Ne()) !== o
                          ? (t = e = [e, u, i, a])
                          : ((ne = t), (t = o)))
                      : ((ne = t), (t = o)),
                    t === o && (t = null),
                    (r = pt(n, t)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function Ze() {
              var r, t, e;
              return (
                (r = ne),
                ve(),
                (t = Ce()) !== o
                  ? (ve(), (e = ze()) !== o ? (r = dt(e)) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r === o &&
                  ((r = ne),
                  ve(),
                  (t = (function () {
                    var r, t, e, u;
                    return (
                      (r = ne),
                      (t = (function () {
                        var r, t, e;
                        return (
                          (r = ne),
                          (t = (function () {
                            var r, t, e, u;
                            return (
                              (r = ne),
                              (t = n.substr(ne, 4)).toLowerCase() === N
                                ? (ne += 4)
                                : ((t = o), 0 === oe && se(Vr)),
                              t !== o
                                ? ((e = ne),
                                  oe++,
                                  (u = xe()),
                                  oe--,
                                  u === o ? (e = void 0) : ((ne = e), (e = o)),
                                  e !== o
                                    ? (r = t = [t, e])
                                    : ((ne = r), (r = o)))
                                : ((ne = r), (r = o)),
                              r
                            );
                          })()),
                          t !== o
                            ? ((e = ve()),
                              He(),
                              ve(),
                              Ge() !== o ? (r = gt()) : ((ne = r), (r = o)))
                            : ((ne = r), (r = o)),
                          r === o &&
                            ((r = ne),
                            (t = (function () {
                              var r, t, e, u;
                              return (
                                (r = ne),
                                (t = n.substr(ne, 5)).toLowerCase() === M
                                  ? (ne += 5)
                                  : ((t = o), 0 === oe && se(rn)),
                                t !== o
                                  ? ((e = ne),
                                    oe++,
                                    (u = xe()),
                                    oe--,
                                    u === o
                                      ? (e = void 0)
                                      : ((ne = e), (e = o)),
                                    e !== o
                                      ? (r = t = [t, e])
                                      : ((ne = r), (r = o)))
                                  : ((ne = r), (r = o)),
                                r
                              );
                            })()),
                            t !== o
                              ? ((e = ve()),
                                He(),
                                ve(),
                                Ge() !== o ? (r = yt()) : ((ne = r), (r = o)))
                              : ((ne = r), (r = o)),
                            r === o &&
                              ((r = ne),
                              (t = ne),
                              (e = (function () {
                                var r, t, e, u;
                                return (
                                  (r = ne),
                                  (t = n.substr(ne, 5)).toLowerCase() === D
                                    ? (ne += 5)
                                    : ((t = o), 0 === oe && se(nn)),
                                  t !== o
                                    ? ((e = ne),
                                      oe++,
                                      (u = xe()),
                                      oe--,
                                      u === o
                                        ? (e = void 0)
                                        : ((ne = e), (e = o)),
                                      e !== o
                                        ? (r = t = [t, e])
                                        : ((ne = r), (r = o)))
                                    : ((ne = r), (r = o)),
                                  r
                                );
                              })()),
                              e !== o
                                ? (t = e = [e, ve()])
                                : ((ne = t), (t = o)),
                              t === o && (t = null),
                              (e = Ge()) !== o
                                ? (r = xt())
                                : ((ne = r), (r = o)))),
                          r
                        );
                      })()),
                      t !== o
                        ? (ve(),
                          (e = ze()) !== o
                            ? (ve(),
                              (u = (function () {
                                var r, t, e;
                                return (
                                  (r = ne),
                                  (t = (function () {
                                    var r, t, e, u;
                                    return (
                                      (r = ne),
                                      (t = n.substr(ne, 2)).toLowerCase() === U
                                        ? (ne += 2)
                                        : ((t = o), 0 === oe && se(tn)),
                                      t !== o
                                        ? ((e = ne),
                                          oe++,
                                          (u = xe()),
                                          oe--,
                                          u === o
                                            ? (e = void 0)
                                            : ((ne = e), (e = o)),
                                          e !== o
                                            ? (r = t = [t, e])
                                            : ((ne = r), (r = o)))
                                        : ((ne = r), (r = o)),
                                      r
                                    );
                                  })()),
                                  t !== o
                                    ? (ve(),
                                      (e = qe()) !== o
                                        ? (r = Ct(e))
                                        : ((ne = r), (r = o)))
                                    : ((ne = r), (r = o)),
                                  r
                                );
                              })()),
                              u === o && (u = null),
                              (r = bt(t, e, u)))
                            : ((ne = r), (r = o)))
                        : ((ne = r), (r = o)),
                      r
                    );
                  })()),
                  t !== o ? (r = ht(t)) : ((ne = r), (r = o))),
                r
              );
            }
            function He() {
              var r, t, e, u;
              return (
                (r = ne),
                (t = n.substr(ne, 5)).toLowerCase() === I
                  ? (ne += 5)
                  : ((t = o), 0 === oe && se(Qr)),
                t !== o
                  ? ((e = ne),
                    oe++,
                    (u = xe()),
                    oe--,
                    u === o ? (e = void 0) : ((ne = e), (e = o)),
                    e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function Ge() {
              var r, t, e, u;
              return (
                (r = ne),
                (t = n.substr(ne, 4)).toLowerCase() === P
                  ? (ne += 4)
                  : ((t = o), 0 === oe && se(Xr)),
                t !== o
                  ? ((e = ne),
                    oe++,
                    (u = xe()),
                    oe--,
                    u === o ? (e = void 0) : ((ne = e), (e = o)),
                    e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function qe() {
              var r, n, t, e, u, i, a, f;
              if (((r = ne), (n = Be()) !== o)) {
                for (
                  t = [],
                    e = ne,
                    u = ve(),
                    (i = Ye()) === o && (i = Ke()) === o && (i = Ce()),
                    i !== o
                      ? ((a = ve()),
                        (f = Be()) !== o
                          ? (e = u = [u, i, a, f])
                          : ((ne = e), (e = o)))
                      : ((ne = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = ne),
                    (u = ve()),
                    (i = Ye()) === o && (i = Ke()) === o && (i = Ce()),
                    i !== o
                      ? ((a = ve()),
                        (f = Be()) !== o
                          ? (e = u = [u, i, a, f])
                          : ((ne = e), (e = o)))
                      : ((ne = e), (e = o));
                r = mt(n, t);
              } else (ne = r), (r = o);
              return r;
            }
            function Be() {
              var r, n, t, e, u, i, a, f;
              if (((r = ne), (n = We()) !== o)) {
                for (
                  t = [],
                    e = ne,
                    (u = je()) !== o && (i = Ke()) !== o
                      ? ((a = ve()),
                        (f = We()) !== o
                          ? (e = u = [u, i, a, f])
                          : ((ne = e), (e = o)))
                      : ((ne = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = ne),
                    (u = je()) !== o && (i = Ke()) !== o
                      ? ((a = ve()),
                        (f = We()) !== o
                          ? (e = u = [u, i, a, f])
                          : ((ne = e), (e = o)))
                      : ((ne = e), (e = o));
                r = At(n, t);
              } else (ne = r), (r = o);
              return r;
            }
            function Ke() {
              var r, t, e, u;
              return (
                (r = ne),
                (t = n.substr(ne, 2)).toLowerCase() === $
                  ? (ne += 2)
                  : ((t = o), 0 === oe && se(en)),
                t !== o
                  ? ((e = ne),
                    oe++,
                    (u = xe()),
                    oe--,
                    u === o ? (e = void 0) : ((ne = e), (e = o)),
                    e !== o ? (r = wt()) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function We() {
              var r, n, t, e, u, i, a, f;
              if (((r = ne), (n = Ve()) !== o)) {
                for (
                  t = [],
                    e = ne,
                    (u = je()) !== o && (i = Ye()) !== o
                      ? ((a = ve()),
                        (f = Ve()) !== o
                          ? (e = u = [u, i, a, f])
                          : ((ne = e), (e = o)))
                      : ((ne = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = ne),
                    (u = je()) !== o && (i = Ye()) !== o
                      ? ((a = ve()),
                        (f = Ve()) !== o
                          ? (e = u = [u, i, a, f])
                          : ((ne = e), (e = o)))
                      : ((ne = e), (e = o));
                r = Et(n, t);
              } else (ne = r), (r = o);
              return r;
            }
            function Ye() {
              var r, t, e, u;
              return (
                (r = ne),
                (t = n.substr(ne, 3)).toLowerCase() === k
                  ? (ne += 3)
                  : ((t = o), 0 === oe && se(un)),
                t !== o
                  ? ((e = ne),
                    oe++,
                    (u = xe()),
                    oe--,
                    u === o ? (e = void 0) : ((ne = e), (e = o)),
                    e !== o ? (r = Lt()) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function Ve() {
              var r, t, e;
              return (
                (r = ne),
                (t = Qe()) !== o
                  ? (ve(),
                    (e = (function () {
                      var r;
                      return (
                        (r = (function () {
                          var r, n, t, e, u, i, a;
                          if (
                            ((r = []),
                            (n = ne),
                            (t = ve()),
                            (e = ru()) !== o
                              ? ((u = ve()),
                                (i = Qe()) !== o &&
                                (a = (a = Pt(i)) ? o : void 0) !== o
                                  ? (n = t = [t, e, u, i, a])
                                  : ((ne = n), (n = o)))
                              : ((ne = n), (n = o)),
                            n !== o)
                          )
                            for (; n !== o; )
                              r.push(n),
                                (n = ne),
                                (t = ve()),
                                (e = ru()) !== o
                                  ? ((u = ve()),
                                    (i = Qe()) !== o &&
                                    (a = (a = Pt(i)) ? o : void 0) !== o
                                      ? (n = t = [t, e, u, i, a])
                                      : ((ne = n), (n = o)))
                                  : ((ne = n), (n = o));
                          else r = o;
                          return r !== o && (r = Mt(r)), r;
                        })()),
                        r === o &&
                          (r = (function () {
                            var r, t, e;
                            return (
                              (r = ne),
                              (t = (function () {
                                var r, t, e, u, i;
                                return (
                                  (r = ne),
                                  (t = ne),
                                  (e = (function () {
                                    var r, t, e, u;
                                    return (
                                      (r = ne),
                                      (t = n.substr(ne, 3)).toLowerCase() === H
                                        ? (ne += 3)
                                        : ((t = o), 0 === oe && se(cn)),
                                      t !== o
                                        ? ((e = ne),
                                          oe++,
                                          (u = xe()),
                                          oe--,
                                          u === o
                                            ? (e = void 0)
                                            : ((ne = e), (e = o)),
                                          e !== o
                                            ? (r = Nt())
                                            : ((ne = r), (r = o)))
                                        : ((ne = r), (r = o)),
                                      r
                                    );
                                  })()),
                                  e !== o
                                    ? ((u = ve()),
                                      (i = Xe()) !== o
                                        ? (t = e = [e, u, i])
                                        : ((ne = t), (t = o)))
                                    : ((ne = t), (t = o)),
                                  t !== o && (t = Ft(t)),
                                  (r = t) === o && (r = Xe()),
                                  r
                                );
                              })()),
                              t !== o
                                ? (ve(),
                                  (e = (function () {
                                    var r;
                                    return (
                                      (r = Oe()) === o &&
                                        ((r = (function () {
                                          var r, t;
                                          return (
                                            (r = ne),
                                            (t = (function () {
                                              var r, t, e, u;
                                              return (
                                                (r = ne),
                                                (t = n.substr(
                                                  ne,
                                                  4
                                                )).toLowerCase() === z
                                                  ? (ne += 4)
                                                  : ((t = o),
                                                    0 === oe && se(on)),
                                                t !== o
                                                  ? ((e = ne),
                                                    oe++,
                                                    (u = xe()),
                                                    oe--,
                                                    u === o
                                                      ? (e = void 0)
                                                      : ((ne = e), (e = o)),
                                                    e !== o
                                                      ? (r = t = [t, e])
                                                      : ((ne = r), (r = o)))
                                                  : ((ne = r), (r = o)),
                                                r
                                              );
                                            })()),
                                            t !== o && (t = _t()),
                                            (r = t) === o &&
                                              ((r = ne),
                                              (t = (function () {
                                                var r, t, e, u;
                                                return (
                                                  (r = ne),
                                                  (t = n.substr(
                                                    ne,
                                                    5
                                                  )).toLowerCase() === J
                                                    ? (ne += 5)
                                                    : ((t = o),
                                                      0 === oe && se(an)),
                                                  t !== o
                                                    ? ((e = ne),
                                                      oe++,
                                                      (u = xe()),
                                                      oe--,
                                                      u === o
                                                        ? (e = void 0)
                                                        : ((ne = e), (e = o)),
                                                      e !== o
                                                        ? (r = t = [t, e])
                                                        : ((ne = r), (r = o)))
                                                    : ((ne = r), (r = o)),
                                                  r
                                                );
                                              })()),
                                              t !== o && (t = jt()),
                                              (r = t)),
                                            r
                                          );
                                        })()),
                                        r === o &&
                                          (r = (function () {
                                            var r;
                                            return (
                                              (r = (function () {
                                                var r, t, e, u;
                                                return (
                                                  (r = ne),
                                                  (t = n.substr(
                                                    ne,
                                                    4
                                                  )).toLowerCase() === Z
                                                    ? (ne += 4)
                                                    : ((t = o),
                                                      0 === oe && se(fn)),
                                                  t !== o
                                                    ? ((e = ne),
                                                      oe++,
                                                      (u = xe()),
                                                      oe--,
                                                      u === o
                                                        ? (e = void 0)
                                                        : ((ne = e), (e = o)),
                                                      e !== o
                                                        ? (r = t = [t, e])
                                                        : ((ne = r), (r = o)))
                                                    : ((ne = r), (r = o)),
                                                  r
                                                );
                                              })()),
                                              r !== o && (r = Rt()),
                                              r
                                            );
                                          })())),
                                      r
                                    );
                                  })()),
                                  e !== o
                                    ? (r = Tt(t, e))
                                    : ((ne = r), (r = o)))
                                : ((ne = r), (r = o)),
                              r
                            );
                          })()),
                        r
                      );
                    })()),
                    e === o && (e = null),
                    (r = St(t, e)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function Qe() {
              var r;
              return (r = Je()) !== o && (r = Ot(r)), r;
            }
            function Xe() {
              var r, t, e, u;
              return (
                (r = ne),
                (t = n.substr(ne, 4)).toLowerCase() === G
                  ? (ne += 4)
                  : ((t = o), 0 === oe && se(sn)),
                t !== o
                  ? ((e = ne),
                    oe++,
                    (u = xe()),
                    oe--,
                    u === o ? (e = void 0) : ((ne = e), (e = o)),
                    e !== o ? (r = It()) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function ru() {
              var r;
              return (
                n.substr(ne, 2) === q
                  ? ((r = q), (ne += 2))
                  : ((r = o), 0 === oe && se(ln)),
                r === o &&
                  (62 === n.charCodeAt(ne)
                    ? ((r = B), ne++)
                    : ((r = o), 0 === oe && se(vn)),
                  r === o &&
                    (n.substr(ne, 2) === K
                      ? ((r = K), (ne += 2))
                      : ((r = o), 0 === oe && se(pn)),
                    r === o &&
                      (n.substr(ne, 2) === W
                        ? ((r = W), (ne += 2))
                        : ((r = o), 0 === oe && se(dn)),
                      r === o &&
                        (60 === n.charCodeAt(ne)
                          ? ((r = Y), ne++)
                          : ((r = o), 0 === oe && se(hn)),
                        r === o &&
                          (n.substr(ne, 2) === V
                            ? ((r = V), (ne += 2))
                            : ((r = o), 0 === oe && se(bn)),
                          r === o &&
                            (61 === n.charCodeAt(ne)
                              ? ((r = Q), ne++)
                              : ((r = o), 0 === oe && se(gn)),
                            r === o &&
                              (n.substr(ne, 2) === X
                                ? ((r = X), (ne += 2))
                                : ((r = o), 0 === oe && se(yn))))))))),
                r
              );
            }
            function nu() {
              var r, t, e;
              return (
                (r = ne),
                (t = (function () {
                  var r, t, e, u;
                  return (
                    (r = ne),
                    (t = n.substr(ne, 5)).toLowerCase() === rr
                      ? (ne += 5)
                      : ((t = o), 0 === oe && se(xn)),
                    t !== o
                      ? ((e = ne),
                        oe++,
                        (u = xe()),
                        oe--,
                        u === o ? (e = void 0) : ((ne = e), (e = o)),
                        e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                      : ((ne = r), (r = o)),
                    r
                  );
                })()),
                t !== o
                  ? (ve(), (e = qe()) !== o ? (r = Dt(e)) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function tu() {
              var r, t, e, u;
              return (
                (r = ne),
                (t = n.substr(ne, 4)).toLowerCase() === tr
                  ? (ne += 4)
                  : ((t = o), 0 === oe && se(mn)),
                t !== o
                  ? ((e = ne),
                    oe++,
                    (u = xe()),
                    oe--,
                    u === o ? (e = void 0) : ((ne = e), (e = o)),
                    e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function eu() {
              var r, t;
              return (
                (r = ne),
                (t = (function () {
                  var r, t, e, u;
                  return (
                    (r = ne),
                    (t = n.substr(ne, 6)).toLowerCase() === er
                      ? (ne += 6)
                      : ((t = o), 0 === oe && se(An)),
                    t !== o
                      ? ((e = ne),
                        oe++,
                        (u = xe()),
                        oe--,
                        u === o ? (e = void 0) : ((ne = e), (e = o)),
                        e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                      : ((ne = r), (r = o)),
                    r
                  );
                })()),
                t !== o && (t = kt()),
                (r = t) === o &&
                  ((r = ne),
                  (t = (function () {
                    var r, t, e, u;
                    return (
                      (r = ne),
                      (t = n.substr(ne, 7)).toLowerCase() === ur
                        ? (ne += 7)
                        : ((t = o), 0 === oe && se(wn)),
                      t !== o
                        ? ((e = ne),
                          oe++,
                          (u = xe()),
                          oe--,
                          u === o ? (e = void 0) : ((ne = e), (e = o)),
                          e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                        : ((ne = r), (r = o)),
                      r
                    );
                  })()),
                  t !== o && (t = zt()),
                  (r = t)),
                r
              );
            }
            function uu() {
              var r, t, e, u;
              return (
                (r = ne),
                (t = n.substr(ne, 6)).toLowerCase() === or
                  ? (ne += 6)
                  : ((t = o), 0 === oe && se(En)),
                t !== o
                  ? ((e = ne),
                    oe++,
                    (u = xe()),
                    oe--,
                    u === o ? (e = void 0) : ((ne = e), (e = o)),
                    e !== o ? (r = t = [t, e]) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function ou() {
              var r, n;
              return (
                (r = ne),
                iu() !== o
                  ? (ve(),
                    (n = (function () {
                      var r, n, t, e, u, i, a, f;
                      if (((r = ne), (n = Be()) !== o)) {
                        for (
                          t = [],
                            e = ne,
                            u = ve(),
                            (i = Ce()) !== o
                              ? ((a = ve()),
                                (f = Be()) !== o
                                  ? (e = u = [u, i, a, f])
                                  : ((ne = e), (e = o)))
                              : ((ne = e), (e = o));
                          e !== o;

                        )
                          t.push(e),
                            (e = ne),
                            (u = ve()),
                            (i = Ce()) !== o
                              ? ((a = ve()),
                                (f = Be()) !== o
                                  ? (e = u = [u, i, a, f])
                                  : ((ne = e), (e = o)))
                              : ((ne = e), (e = o));
                        r = Gt(n, t);
                      } else (ne = r), (r = o);
                      return r;
                    })()),
                    n !== o
                      ? (ve(), au() !== o ? (r = Ht(n)) : ((ne = r), (r = o)))
                      : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function iu() {
              var r;
              return (
                40 === n.charCodeAt(ne)
                  ? ((r = E), ne++)
                  : ((r = o), 0 === oe && se(zr)),
                r
              );
            }
            function au() {
              var r;
              return (
                41 === n.charCodeAt(ne)
                  ? ((r = L), ne++)
                  : ((r = o), 0 === oe && se(Jr)),
                r
              );
            }
            function fu() {
              var r, t, e, u;
              return (
                (r = ne),
                (t = n.substr(ne, 3)).toLowerCase() === ir
                  ? (ne += 3)
                  : ((t = o), 0 === oe && se(Ln)),
                t !== o
                  ? ((e = ne),
                    oe++,
                    (u = xe()),
                    oe--,
                    u === o ? (e = void 0) : ((ne = e), (e = o)),
                    e !== o ? (r = Bt()) : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r
              );
            }
            function cu() {
              var r, n, t, e, u, i, a, f;
              if (((r = ne), (n = su()) !== o)) {
                for (
                  t = [],
                    e = ne,
                    u = ve(),
                    (i = Ce()) !== o
                      ? ((a = ve()),
                        (f = su()) !== o
                          ? (e = u = [u, i, a, f])
                          : ((ne = e), (e = o)))
                      : ((ne = e), (e = o));
                  e !== o;

                )
                  t.push(e),
                    (e = ne),
                    (u = ve()),
                    (i = Ce()) !== o
                      ? ((a = ve()),
                        (f = su()) !== o
                          ? (e = u = [u, i, a, f])
                          : ((ne = e), (e = o)))
                      : ((ne = e), (e = o));
                r = Kt(n, t);
              } else (ne = r), (r = o);
              return r;
            }
            function su() {
              var r, t, e, u, i, a, f, c;
              return (
                (r = ne),
                (t = ne),
                (e = Ne()) !== o
                  ? ((u = ve()),
                    (i = Me()) !== o
                      ? (t = e = [e, u, i])
                      : ((ne = t), (t = o)))
                  : ((ne = t), (t = o)),
                t === o && (t = null),
                (e = ve()),
                (u = lu()) !== o
                  ? ((i = ve()),
                    61 === n.charCodeAt(ne)
                      ? ((a = Q), ne++)
                      : ((a = o), 0 === oe && se(gn)),
                    a !== o
                      ? (ve(),
                        (f = Qe()) !== o
                          ? (r = Wt(t, u, f))
                          : ((ne = r), (r = o)))
                      : ((ne = r), (r = o)))
                  : ((ne = r), (r = o)),
                r === o &&
                  ((r = ne),
                  (t = ne),
                  (e = Ne()) !== o
                    ? ((u = ve()),
                      (i = Me()) !== o
                        ? (t = e = [e, u, i])
                        : ((ne = t), (t = o)))
                    : ((ne = t), (t = o)),
                  t === o && (t = null),
                  (e = ve()),
                  (u = lu()) !== o
                    ? ((i = ve()),
                      61 === n.charCodeAt(ne)
                        ? ((a = Q), ne++)
                        : ((a = o), 0 === oe && se(gn)),
                      a !== o
                        ? (ve(),
                          (f = uu()) !== o
                            ? (ve(),
                              iu() !== o
                                ? (ve(),
                                  (c = (function () {
                                    var r, n, t;
                                    return (
                                      (r = ne),
                                      (n = Ne()) !== o
                                        ? (ve(),
                                          Me() !== o
                                            ? (ve(),
                                              (t = Ae()) !== o
                                                ? (r = Vt(n, t))
                                                : ((ne = r), (r = o)))
                                            : ((ne = r), (r = o)))
                                        : ((ne = r), (r = o)),
                                      r === o &&
                                        ((r = ne),
                                        (n = Ae()) !== o && (n = Qt(n)),
                                        (r = n)),
                                      r
                                    );
                                  })()),
                                  c !== o
                                    ? (ve(),
                                      au() !== o
                                        ? (r = Yt(t, u, c))
                                        : ((ne = r), (r = o)))
                                    : ((ne = r), (r = o)))
                                : ((ne = r), (r = o)))
                            : ((ne = r), (r = o)))
                        : ((ne = r), (r = o)))
                    : ((ne = r), (r = o))),
                r
              );
            }
            function lu() {
              var r, n;
              return (
                (r = ne),
                (n = we()) !== o && (n = Xt(n)),
                (r = n) === o && (r = Le()),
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
            if (((u = f()), e.peg$library))
              return {
                peg$result: u,
                peg$currPos: ne,
                peg$FAILED: o,
                peg$maxFailExpected: ue,
                peg$maxFailPos: ee
              };
            if (u !== o && ne === n.length) return u;
            throw (
              (u !== o && ne < n.length && se({ type: 'end' }),
              (function (n, t, e) {
                return new r(r.buildMessage(n, t), n, t, e);
              })(
                ue,
                ee < n.length ? n.charAt(ee) : null,
                ee < n.length ? ce(ee, ee + 1) : ce(ee, ee)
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
      return s(
        function r() {
          o(this, r);
        },
        [
          {
            key: 'parse',
            value: function (r) {
              return v.parse(r);
            }
          }
        ]
      );
    })();
  return (
    (r.default = p), Object.defineProperty(r, '__esModule', { value: !0 }), r
  );
})({});

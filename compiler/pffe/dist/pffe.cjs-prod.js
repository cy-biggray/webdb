'use strict';
Object.defineProperty(exports, '__esModule', { value: !0 });
var e = require('lodash'),
  t = require('path'),
  r = require('fs');
require('@babel/parser');
var n = require('@rollup/pluginutils'),
  o = require('peggy');
function a(e) {
  return e && 'object' == typeof e && 'default' in e ? e : { default: e };
}
var i = a(t),
  u = a(r);
function s(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, 'default')
    ? e.default
    : e;
}
var l = { exports: {} },
  p = { exports: {} },
  f = { exports: {} };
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
})(f),
  s(f.exports);
var c = { exports: {} };
!(function (e) {
  var t = f.exports.default;
  (e.exports = function (e, r) {
    if ('object' != t(e) || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (void 0 !== n) {
      var o = n.call(e, r || 'default');
      if ('object' != t(o)) return o;
      throw new TypeError('@@toPrimitive must return a primitive value.');
    }
    return ('string' === r ? String : Number)(e);
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(c),
  s(c.exports),
  (function (e) {
    var t = f.exports.default,
      r = c.exports;
    (e.exports = function (e) {
      var n = r(e, 'string');
      return 'symbol' == t(n) ? n : n + '';
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(p),
  s(p.exports),
  (function (e) {
    var t = p.exports;
    (e.exports = function (e, r, n) {
      return (
        (r = t(r)) in e
          ? Object.defineProperty(e, r, {
              value: n,
              enumerable: !0,
              configurable: !0,
              writable: !0
            })
          : (e[r] = n),
        e
      );
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(l);
var d = s(l.exports),
  h = {
    inputFile: './index.pffe',
    outputFile: 'dist/pffe.peggy',
    extensions: ['.pffe'],
    cleans: !0,
    filter: [],
    treeshake: !0
  };
// export type NormalizePath = (filename: string) => string;
// const normalizePath: NormalizePath = function normalizePath(filename: string) {
//   return filename.split(win32.sep).join(posix.sep);
// };
function v(e) {
  return t.isAbsolute(e)
    ? n.normalizePath(e)
    : n.normalizePath(i.default.resolve(process.cwd(), e));
}
function y() {
  try {
    throw new Error();
  } catch (e) {
    console.log(e.stack());
  }
}
function m(e) {
  // 提取所有动作部分
  for (
    var t, r = /\{([\s\S]*?)\}/g, n = '', o = 1;
    null !== (t = r.exec(e));

  ) {
    var a = t[1];
    (n += '// Action '.concat(o, '\n')),
      (n += ''.concat(a.trim(), '\n\n')),
      o++;
  }
  return n;
}
function g(e) {
  if (!e.length) return [];
  for (var t = [], r = 0; r < e.length; r++) {
    var n = e[r];
    if (n.parent) {
      var o = n.dependencies;
      o && o.length ? a(n, o) : t.push(n);
    } else t.push(n);
  }
  function a(e, r) {
    var n = t.length,
      o = (function (e) {
        var t = new Map();
        return e.length
          ? (e.forEach(function (e, r) {
              var n = e.filePath;
              return t.set(n, { index: r });
            }),
            t)
          : t;
      })(t);
    return (
      r.forEach(function (e) {
        var t,
          r = e.moduleAbsolutePath;
        (t = null == o ? void 0 : o.get(r)) && (n = n > t.index ? t.index : n);
      }),
      n < 0 ? (t.push(e), n) : (t.splice(n, 0, e), n)
    );
  }
  // 移动后，parent 改变。
  return (
    (function (e) {
      var t = new Map();
      e.forEach(function (e, r) {
        return t.set(e.filePath, r);
      });
      for (var r = e.length - 1; r >= 0; r--) {
        var n = e[r],
          o = n.parent;
        o && o.length && a(o, n, r);
      }
      function a(r, n, o) {
        for (var a = 0; a < r.length; a++) {
          var u = r[a],
            s = t.get(u.parentPath);
          if (void 0 === s)
            throw new Error(
              'update parent Index fail,parentPath:'
                .concat(u.parentPath, ',curPath:')
                .concat(n.filePath, ',step:')
                .concat(y())
            );
          (u.index = s), i(e[s], n.filePath, o);
        }
      }
      function i(e, t, r) {
        var n = e.dependencies,
          o = e.dependenciesMap;
        n.length;
        var a = o.get(t);
        if (void 0 !== a) {
          var i = n[a];
          i && (i.moduleIndex = r);
        }
      }
    })(t),
    t
  );
}
function x(t) {
  if (!t || !e.isObject(t)) return h;
  var r = t.inputFile,
    o = t.outputFile,
    a = t.extensions,
    i = t.filter,
    u = t.treeshake;
  return (
    e.isString(r)
      ? (t.inputFile = n.normalizePath(v(r)))
      : (t.inputFile = n.normalizePath(v(h.inputFile))),
    e.isString(o)
      ? (t.outputFile = n.normalizePath(v(o)))
      : (t.outputFile = n.normalizePath(v(h.outputFile))),
    a &&
      (t.extensions = (function (t) {
        return e.isArray(t) ? t.filter(Boolean) : e.isString(t) ? [t] : [];
      })(a)),
    i &&
      (t.filter = (function (t) {
        return e.isArray(t) ? t.filter(Boolean) : e.isString(t) ? [t] : [];
      })(i)),
    (t.treeshake = u ? !!u : h.treeshake),
    t
  );
}
var b = new Map();
function w(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t &&
      (n = n.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      r.push.apply(r, n);
  }
  return r;
}
function M(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = null != arguments[t] ? arguments[t] : {};
    t % 2
      ? w(Object(r), !0).forEach(function (t) {
          d(e, t, r[t]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
      : w(Object(r)).forEach(function (t) {
          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
        });
  }
  return e;
}
function P() {
  return !0;
}
function _() {
  return !1;
}
[
  'any',
  'class',
  'literal',
  'library_ref',
  'semantic_not',
  'semantic_and'
].forEach(function (e) {
  return b.set(e, e);
});
var O = {
  simple_and: _,
  simple_not: _,
  optional: _,
  zero_or_more: _,
  semantic_and: _,
  semantic_not: _,
  library_ref: function () {
    return !1;
  },
  literal: function (e) {
    return '' !== e.value;
  },
  class: P,
  any: P
};
var S = { exports: {} },
  A = { exports: {} };
!(function (e) {
  (e.exports = function (e) {
    if (Array.isArray(e)) return e;
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(A),
  s(A.exports);
var j = { exports: {} };
!(function (e) {
  (e.exports = function (e, t) {
    var r =
      null == e
        ? null
        : ('undefined' != typeof Symbol && e[Symbol.iterator]) ||
          e['@@iterator'];
    if (null != r) {
      var n,
        o,
        a,
        i,
        u = [],
        s = !0,
        l = !1;
      try {
        if (((a = (r = r.call(e)).next), 0 === t)) {
          if (Object(r) !== r) return;
          s = !1;
        } else
          for (
            ;
            !(s = (n = a.call(r)).done) && (u.push(n.value), u.length !== t);
            s = !0
          );
      } catch (e) {
        (l = !0), (o = e);
      } finally {
        try {
          if (!s && null != r.return && ((i = r.return()), Object(i) !== i))
            return;
        } finally {
          if (l) throw o;
        }
      }
      return u;
    }
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(j),
  s(j.exports);
var D = { exports: {} },
  E = { exports: {} };
!(function (e) {
  (e.exports = function (e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(E),
  s(E.exports),
  (function (e) {
    var t = E.exports;
    (e.exports = function (e, r) {
      if (e) {
        if ('string' == typeof e) return t(e, r);
        var n = {}.toString.call(e).slice(8, -1);
        return (
          'Object' === n && e.constructor && (n = e.constructor.name),
          'Map' === n || 'Set' === n
            ? Array.from(e)
            : 'Arguments' === n ||
              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
            ? t(e, r)
            : void 0
        );
      }
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(D),
  s(D.exports);
var T = { exports: {} };
!(function (e) {
  (e.exports = function () {
    throw new TypeError(
      'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(T),
  s(T.exports),
  (function (e) {
    var t = A.exports,
      r = j.exports,
      n = D.exports,
      o = T.exports;
    (e.exports = function (e, a) {
      return t(e) || r(e, a) || n(e, a) || o();
    }),
      (e.exports.__esModule = !0),
      (e.exports.default = e.exports);
  })(S);
var C = s(S.exports),
  R = { exports: {} };
!(function (e) {
  (e.exports = function (e, t) {
    if (!(e instanceof t))
      throw new TypeError('Cannot call a class as a function');
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(R);
var k = s(R.exports),
  N = { exports: {} };
!(function (e) {
  var t = p.exports;
  function r(e, r) {
    for (var n = 0; n < r.length; n++) {
      var o = r[n];
      (o.enumerable = o.enumerable || !1),
        (o.configurable = !0),
        'value' in o && (o.writable = !0),
        Object.defineProperty(e, t(o.key), o);
    }
  }
  (e.exports = function (e, t, n) {
    return (
      t && r(e.prototype, t),
      n && r(e, n),
      Object.defineProperty(e, 'prototype', { writable: !1 }),
      e
    );
  }),
    (e.exports.__esModule = !0),
    (e.exports.default = e.exports);
})(N);
var F = s(N.exports);
function I(e, t) {
  var r =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!r) {
    if (
      Array.isArray(e) ||
      (r = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return z(e, t);
          var r = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === r && e.constructor && (r = e.constructor.name),
            'Map' === r || 'Set' === r
              ? Array.from(e)
              : 'Arguments' === r ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
              ? z(e, t)
              : void 0
          );
        }
      })(e)) ||
      (t && e && 'number' == typeof e.length)
    ) {
      r && (e = r);
      var n = 0,
        o = function () {};
      return {
        s: o,
        n: function () {
          return n >= e.length ? { done: !0 } : { done: !1, value: e[n++] };
        },
        e: function (e) {
          throw e;
        },
        f: o
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var a,
    i = !0,
    u = !1;
  return {
    s: function () {
      r = r.call(e);
    },
    n: function () {
      var e = r.next();
      return (i = e.done), e;
    },
    e: function (e) {
      (u = !0), (a = e);
    },
    f: function () {
      try {
        i || null == r.return || r.return();
      } finally {
        if (u) throw a;
      }
    }
  };
}
function z(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
var B = new Map();
['expression', 'alternatives', 'elements'].forEach(function (e) {
  return B.set(e, e);
});
var W = (function () {
  return F(
    function e(t, r) {
      k(this, e),
        (this.dependenceMap = new Map()),
        (this.rules = []),
        (this.ruleDependences = new Map()),
        (this.assert = t),
        (this.needCodeMap = r);
    },
    [
      {
        key: 'add',
        value: function (e) {
          return e ? (this.rules.push(e), this) : this;
        }
      },
      {
        key: 'parse',
        value: function () {
          for (var e = 0; e < this.rules.length; e++) {
            var t = this.rules[e];
            this.addNeedCodeMap(t.name);
            var r = t.expression;
            r && (b.has(r.type) || this.parseRuleExpression(r));
          }
        }
      },
      {
        key: 'parseTheRuleAccordingToField',
        value: function (e, t) {
          if ('expression' === e) return this.parseRuleExpression(t.expression);
        }
      },
      {
        key: 'parseRuleElements',
        value: function (e) {
          for (var t = 0; t < e.length; t++) {
            var r = e[t];
            if ('rule_ref' !== r.type)
              // if (!has(element, 'expression')) {
              //   // 1. base type rule 2. catch rule 3. null rule
              //   continue;
              // }
              // this.classificationAnalysis((element as ast.Labeled).expression);
              this.classificationAnalysis(r);
            else {
              if (this.dependenceMap.has(r.name)) continue;
              this.dependenceMap.set(r.name, r.name),
                this.checkRuleType(r.name);
            }
          }
        }
      },
      {
        key: 'parseRuleAlternatives',
        value: function (e) {
          for (var t = 0; t < e.length; t++) {
            var r = e[t];
            if ('rule_ref' !== r.type)
              // if (!has(alternative, 'expression')) {
              //   // rule code | other
              //   continue;
              // }
              // this.classificationAnalysis((alternative as ast.Action).expression);
              this.classificationAnalysis(r);
            else {
              if (this.dependenceMap.has(r.name)) continue;
              this.dependenceMap.set(r.name, r.name),
                this.checkRuleType(r.name);
            }
          }
        }
      },
      {
        key: 'classificationAnalysis',
        value: function (t) {
          return 'rule_ref' === t.type
            ? !this.dependenceMap.has(t.name) &&
                (this.dependenceMap.set(t.name, t.name),
                this.checkRuleType(t.name),
                !0)
            : e.has(t, 'expression')
            ? this.parseRuleExpression(t.expression)
            : // ast.Choice
            e.has(t, 'alternatives')
            ? this.parseRuleAlternatives(t.alternatives)
            : // ast.Sequence
            e.has(t, 'elements')
            ? this.parseRuleElements(t.elements)
            : void 0;
        }
      },
      {
        key: 'parseRuleExpression',
        value: function (e) {
          if ('rule_ref' === e.type)
            return (
              !this.dependenceMap.has(e.name) &&
              (this.dependenceMap.set(e.name, e.name),
              this.checkRuleType(e.name),
              !0)
            );
          this.classificationAnalysis(e);
        }
        /**
         * 1. 检查依赖的rule是否是一个复合规则rule
         * 2. 将rule加入到needCodeMap中
         */
      },
      {
        key: 'checkRuleType',
        value: function (e) {
          this.handleFindRuleData(
            this.findRule(e),
            function (e) {
              /**
               * 1. 没有找到
               *    eg:
               *      test = test1111
               *    但是 test1111 rule没有定义，并且没有import引入
               *
               * 2. importDepNeedCodeMap下的
               */
              if (!e.size) return !1;
              var t,
                r = I(e);
              try {
                for (r.s(); !(t = r.n()).done; ) {
                  var n = C(t.value, 2),
                    o = n[0],
                    a = n[1];
                  this.needCodeMap.has(o)
                    ? // import的文件的方法和当前文件的方法冲突 ｜ dependence下引入重复的rule
                      // todo... 后期加上路径提示
                      console.warn(
                        'The method of the imported file conflicts with the current file,rule name:'.concat(
                          o
                        )
                      )
                    : this.needCodeMap.set(o, a);
                }
              } catch (e) {
                r.e(e);
              } finally {
                r.f();
              }
            },
            function (e) {
              if (e.isBaseType) return this.needCodeMap.set(e.ruleName, e), !1;
              var t = this.assert.grammer.rules
                .filter(function (t) {
                  return t.name === e.ruleName;
                })
                .pop();
              if (!t) return !1;
              this.rules.push(t);
            }
          );
        }
      },
      {
        key: 'findRule',
        value: function (e) {
          var t = this.assert.ruleCode,
            r = this.assert.importDepNeedCodeMap,
            n = new Map();
          if (t) {
            var o = t.get(e);
            if (o) return o;
          }
          // 正常的graphQueue 排序.
          if (r) {
            var a = r.get(e);
            if (a) return a;
          }
          return n;
        }
        // findRule方法的数据处理方法
      },
      {
        key: 'handleFindRuleData',
        value: function (e, t, r) {
          if (e instanceof Map) return t && t.call(this, e), !0;
          r && r.call(this, e);
        }
      },
      {
        key: 'addNeedCodeMap',
        value: function (e) {
          if (this.needCodeMap.has(e)) return !1;
          this.handleFindRuleData(
            this.findRule(e),
            function (e) {
              if (!e.size) return !1;
              var t,
                r = I(e);
              try {
                for (r.s(); !(t = r.n()).done; ) {
                  var n = C(t.value, 2),
                    o = n[0],
                    a = n[1];
                  this.needCodeMap.set(o, a);
                }
              } catch (e) {
                r.e(e);
              } finally {
                r.f();
              }
            },
            function (e) {
              this.needCodeMap.set(e.ruleName, e);
            }
          );
        }
      }
    ]
  );
})();
function U(e, t) {
  var r =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!r) {
    if (
      Array.isArray(e) ||
      (r = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return q(e, t);
          var r = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === r && e.constructor && (r = e.constructor.name),
            'Map' === r || 'Set' === r
              ? Array.from(e)
              : 'Arguments' === r ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
              ? q(e, t)
              : void 0
          );
        }
      })(e)) ||
      (t && e && 'number' == typeof e.length)
    ) {
      r && (e = r);
      var n = 0,
        o = function () {};
      return {
        s: o,
        n: function () {
          return n >= e.length ? { done: !0 } : { done: !1, value: e[n++] };
        },
        e: function (e) {
          throw e;
        },
        f: o
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var a,
    i = !0,
    u = !1;
  return {
    s: function () {
      r = r.call(e);
    },
    n: function () {
      var e = r.next();
      return (i = e.done), e;
    },
    e: function (e) {
      (u = !0), (a = e);
    },
    f: function () {
      try {
        i || null == r.return || r.return();
      } finally {
        if (u) throw a;
      }
    }
  };
}
function q(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function G(e, t) {
  if (!e.parent) return '';
  var r = e.parent;
  if (r && r.length)
    // for (let index = 0; index < parents.length; index++) {
    for (var n = r.length - 1; n >= 0; n--) {
      var o = r[n],
        a = u(o);
      // parseParent(parentInfo);
      a.needCode, i(a.importDepNeedCodeMap, o);
    }
  function i(e, r) {
    var n = t[r.index];
    if (!n)
      throw new Error('In graph, the parent graph is not found '.concat(y()));
    n.importDepNeedCodeMap || (n.importDepNeedCodeMap = new Map()),
      (function (e, t) {
        if (!t.size) return !1;
        var r,
          n = U(t);
        try {
          for (n.s(); !(r = n.n()).done; ) {
            var o = C(r.value, 2),
              a = o[0],
              i = o[1];
            e.set(a, i);
          }
        } catch (e) {
          n.e(e);
        } finally {
          n.f();
        }
      })(n.importDepNeedCodeMap, e);
  }
  function u(t) {
    for (var r = '', n = new Map(), o = t.import, a = 0; a < o.length; a++) {
      var i = o[a],
        u = new Map();
      if (
        i.type !== exports.DependenceWhatType.DEFAULT &&
        i.type === exports.DependenceWhatType.BINDING
      ) {
        if (!e.ruleCode) continue;
        var s = e.ruleCode.get(i.binding);
        // github.com/srTobi
        if (!s) continue;
        if (((r += s.code), u.set(s.ruleName, s), s.isBaseType)) {
          n.set(i.binding, u);
          continue;
        }
        L(e, i.binding, u), n.set(i.binding, u);
      }
    }
    // if (assert.dependencies) {
    //   // todo...
    // }
    return { needCode: r, importDepNeedCodeMap: n };
  }
}
// 解析rule依赖的代码
function L(e, t, r) {
  var n = e.grammer.rules;
  if (!n || !n.length) return '';
  var o = n
    .filter(function (e) {
      return e.name === t;
    })
    .pop();
  if (!o) return '';
  new W(e, r).add(o).parse();
}
function $(e, t) {
  var r =
    ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
  if (!r) {
    if (
      Array.isArray(e) ||
      (r = (function (e, t) {
        if (e) {
          if ('string' == typeof e) return Q(e, t);
          var r = {}.toString.call(e).slice(8, -1);
          return (
            'Object' === r && e.constructor && (r = e.constructor.name),
            'Map' === r || 'Set' === r
              ? Array.from(e)
              : 'Arguments' === r ||
                /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
              ? Q(e, t)
              : void 0
          );
        }
      })(e)) ||
      (t && e && 'number' == typeof e.length)
    ) {
      r && (e = r);
      var n = 0,
        o = function () {};
      return {
        s: o,
        n: function () {
          return n >= e.length ? { done: !0 } : { done: !1, value: e[n++] };
        },
        e: function (e) {
          throw e;
        },
        f: o
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var a,
    i = !0,
    u = !1;
  return {
    s: function () {
      r = r.call(e);
    },
    n: function () {
      var e = r.next();
      return (i = e.done), e;
    },
    e: function (e) {
      (u = !0), (a = e);
    },
    f: function () {
      try {
        i || null == r.return || r.return();
      } finally {
        if (u) throw a;
      }
    }
  };
}
function Q(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function V(e, t) {
  // debugger;
  var r = t.outputFile,
    n = e[0],
    o = n.importDepNeedCodeMap;
  if (
    ((function (e) {
      // const dependence = assert.dependencies;
      // tip: 使用原始的grammer.imports. 因为dependencies可能被tree shake.
      var t = e.grammer.imports,
        r = e.code;
      if (!t || !t.length) return !0;
      // tip: 理论上，所有的import都在最顶层
      var n = t.slice(-1).pop().location.end.offset;
      e.code = r.slice(n);
    })(n),
    !o || !o.size)
  )
    return H(n.code, r), !0;
  !(function (e) {
    var t,
      r = e.importDepNeedCodeMap,
      n = e.ruleCode,
      o = new Map(),
      a = $(r);
    try {
      for (a.s(); !(t = a.n()).done; ) {
        var i = C(t.value, 2),
          u = i[0],
          s = i[1];
        (null != n && n.has(u)) || l(s);
      }
    } catch (e) {
      a.e(e);
    } finally {
      a.f();
    }
    function l(e) {
      if (e) {
        var t,
          r = $(e);
        try {
          for (r.s(); !(t = r.n()).done; ) {
            var a = C(t.value, 2),
              i = a[0],
              u = a[1];
            (null != n && n.has(i)) || o.has(i) || o.set(i, u);
          }
        } catch (e) {
          r.e(e);
        } finally {
          r.f();
        }
      }
    }
    if (!o.size) return !0;
    var p,
      f = e.code,
      c = $(o);
    try {
      for (c.s(); !(p = c.n()).done; ) {
        var d = C(p.value, 2),
          h = (d[0], (d[1] || {}).code);
        h && (f += '\n' + h);
      }
    } catch (e) {
      c.e(e);
    } finally {
      c.f();
    }
    e.code = f;
  })(n),
    H(n.code, r);
}
function H(e, t) {
  !(function (e) {
    var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
    if (!u.default.existsSync(e)) return !1;
    var n = u.default.statSync(e);
    if (n.isFile()) return u.default.unlinkSync(e), !0;
    if (!n.isDirectory()) return !0;
    try {
      // @ts-ignore
      return r.rmSync(e, { recursive: t }), !0;
    } catch (t) {
      throw new Error(
        'Failed to delete a directory. path: '
          .concat(e, '.  stack: ')
          .concat(y())
      );
    }
  })(t);
  var n = t.split('/').pop();
  !(function (e, t, r) {
    u.default.existsSync(e) || u.default.mkdirSync(e, { recursive: !0 });
    var n = i.default.join(e, t);
    u.default.writeFileSync(n, r);
  })(t.split('/').slice(0, -1).join('/'), n, e);
}
function J(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t &&
      (n = n.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      r.push.apply(r, n);
  }
  return r;
}
function K(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = null != arguments[t] ? arguments[t] : {};
    t % 2
      ? J(Object(r), !0).forEach(function (t) {
          d(e, t, r[t]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
      : J(Object(r)).forEach(function (t) {
          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
        });
  }
  return e;
}
var X,
  Y = 0;
function Z(e) {
  return !!e && !!b.has(e);
}
/**
 * @param modulePath 引入的模块路径
 * @param filePath 当前文件的路径
 * @returns 模块的绝对路径
 */ function ee(e, r) {
  if (t.isAbsolute(e)) return e;
  var n = i.default.dirname(r);
  return v(i.default.resolve(n, e));
}
function te(e, t, r, n) {
  var a = (function (e, t) {
    try {
      return o.parser.parse(e, {
        grammarSource: t,
        reservedWords: o.RESERVED_WORDS.slice()
      });
    } catch (e) {
      throw new Error(
        'parse file fail: path: '.concat(t, ', error:').concat(e)
      );
    }
  })(t, e);
  return (
    (function (e) {
      var t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : O,
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        n = o.compiler.visitor.build(t);
      n(e, M(M({}, r), {}, { visitor: n }));
    })(a, r, n),
    a
  );
}
function re(e) {
  var t = new Map();
  if (!e) return t;
  for (var r = 0; r < e.length; r++) {
    var n = e[r],
      o = n.binding,
      a =
        'import_binding_default' === n.type
          ? exports.DependenceWhatType.DEFAULT
          : exports.DependenceWhatType.BINDING;
    if (t.has(o)) {
      var i = t.get(o);
      i.push(a), t.set(o, Array.from(new Set(i)));
    } else t.set(o, [a]);
  }
  return t;
}
function ne(t, n, o, a) {
  t || (t = process.cwd());
  var i = [],
    u = new Map(),
    s = new Map(),
    l = ee(n, t),
    p = new Map(),
    f = new Map(),
    c = r.readFileSync(l, { encoding: 'utf-8' }),
    d = {
      initializer: function (e, t) {
        // const codeGraph = parserJsCode(code);
        // source.codeGraph = codeGraph;
        // todo... 解析全局js. 创建函数graph
        return e.code, e;
      },
      grammar_import:
        // eslint-disable-next-line camelcase
        function (e) {
          var t,
            r = e.from,
            n = e.location,
            o = e.what,
            a = ee(r.module, l),
            s = o.map(function (e) {
              var t =
                'import_binding_default' === e.type
                  ? exports.DependenceWhatType.DEFAULT
                  : exports.DependenceWhatType.BINDING;
              // importFieldMap.set(meta.binding, { path: moduleAbsolutePath });
              return f.set(e.binding, !1), { binding: e.binding, type: t };
            });
          if ((t = u.get(a)) > -1 && void 0 !== t) {
            return (
              (function (e, t) {
                var r = e.what,
                  n = e.whatMap;
                if (!t.length) return !1;
                for (var o = 0; o < t.length; o++) {
                  var a = t[o],
                    i = a.binding,
                    u = a.type;
                  if (!n.has(i)) return n.set(i, [u]), void r.push(a);
                  s(a);
                }
                function s(e) {
                  var t = e.binding,
                    o = e.type,
                    a = n.get(t);
                  if (a.indexOf(o) > -1) return !1;
                  a.push(o), r.push(e);
                }
              })(i[t], s),
              e
            );
          }
          var p = {
            id: Y++,
            modulePath: r.module,
            moduleAbsolutePath: a,
            // path: enterFile,
            path: l,
            location: { start: n.start, end: n.end },
            whatMap: re(o),
            what: s
          };
          i.push(p), u.set(a, i.length - 1);
        },
      rule: function (t, r) {
        var n = r.content,
          o = r.visitor;
        p.set(t.name, {});
        var a = new Map();
        t.dependenceRule = a;
        var i = t.location,
          u = n.slice(i.start.offset, i.end.offset);
        t.code = u;
        var l = e.get(t, 'expression.type', '');
        return (
          (t.isBaseType = Z(l)),
          s.set(t.name, {
            code: u,
            isBaseType: t.isBaseType,
            ruleName: t.name,
            dependenceRule: a
          }),
          o(
            t.expression,
            K(K({}, r), {}, { rootRuleName: t.name, rootRuleDependenceMap: a })
          ),
          t
        );
      },
      rule_ref:
        // eslint-disable-next-line camelcase
        function (e, t) {
          var r = e.name,
            n = t.rootRuleName,
            o = t.rootRuleDependenceMap;
          n && o.set(r, r);
          if (!f.has(r)) return;
          f.set(r, !0);
        },
      action: function (e, t) {
        var r = t.visitor,
          n = e.code;
        return (
          m(n),
          // parserJsCode(extraCode);
          // todo... 解析root rule的js代码。找到依赖的js方法
          r(e.expression, t),
          e
        );
      }
    },
    h = K(K({}, a), {}, { content: c }),
    v = te(l, c, d, h);
  var y = (function (e, t) {
    var r = [],
      n = new Map();
    if (!t.length) return { deps: r, depMap: n };
    for (var o = t.length - 1; o >= 0; o--) {
      var a = t[o],
        i = a.what,
        u = a.whatMap;
      i && i.length
        ? (l(i, u),
          i && i.length
            ? (n.set(a.moduleAbsolutePath, r.length), r.push(a))
            : s(o))
        : s(o);
    }
    function s(e) {
      t.splice(e, 1);
    }
    function l(t, r) {
      for (var n = t.length - 1; n >= 0; n--) {
        var o = t[n].binding;
        (e.has(o) && e.get(o)) || (t.splice(n, 1), r.delete(o));
      }
      return t;
    }
    return { deps: r, depMap: n };
  })(f, i);
  return {
    dependencies: y.deps,
    dependenciesMap: y.depMap,
    code: c,
    grammer: v,
    parent: o ? [o] : null,
    filePath: l,
    path: n,
    ruleCode: s
  };
}
function oe(t) {
  var r = ne(void 0, t, null),
    n = [r],
    o = new Map();
  function a(t, r, a) {
    var i,
      u = !0,
      s = ee(t.modulePath, t.path);
    if ((i = o.get(s))) {
      // 存在graph
      var l = n[i.index];
      l.parent || (l.parent = []),
        l.parent.push(
          d({ index: a, parentPath: r.filePath, import: t.what }, s, t.what)
        ),
        (u = !1);
    }
    if ((r.mapping || (r.mapping = new Map()), !r.mapping.has(s)))
      return (
        r.mapping.set(s, { modulePath: t.modulePath, what: t.what }),
        {
          assert: ne(
            r.filePath,
            t.modulePath,
            d(
              { index: a, import: t.what, parentPath: n[a].filePath },
              s,
              t.what
            )
          ),
          updateQueue: u
        }
      );
    var p = r.mapping.get(s);
    if (p) {
      var f = p.what;
      e.isArray(f) || (p.what = []),
        t.what &&
          t.what.length &&
          (p.what = (function (e, t) {
            var r = new Map();
            e.forEach(function (e) {
              r.set(e.binding, e.type);
            });
            for (var n = 0; n < t.length; n++) {
              var o = t[n];
              (r.has(o.binding) && r.get(o.binding) === o.type) || e.push(o);
            }
            return e;
          })(f, t.what));
    }
  }
  o.set(r.filePath, { index: 0 });
  for (
    var i = function (e) {
        var t = n[e],
          r = [];
        if (
          (t.dependencies.forEach(function (n) {
            var o = a(n, t, e);
            o && r.push(o);
          }),
          !r.length)
        )
          return 1; // continue
        for (var i = 0; i < r.length; i++) {
          var u = r[i],
            s = u.assert,
            l = u.updateQueue;
          ae(s, n.length - 1, n),
            l && (n.push(s), o.set(s.filePath, { index: n.length - 1 }));
        }
      },
      u = 0;
    u < n.length;
    u++
  )
    i(u);
  return n;
}
function ae(t, r, n) {
  if (!t.parent) return !1;
  var o = t.parent;
  if (e.isArray(o) && o.length)
    for (var a = 0; a < o.length; a++) {
      var i = n[o[a].index];
      i ||
        console.warn(
          'The parent node was not found,curPath:'.concat(t.filePath)
        );
      for (var u = i.dependencies, s = 0; s < u.length; s++) {
        var l = u[s];
        l.moduleAbsolutePath === t.filePath && (l.moduleIndex = r);
      }
    }
}
(exports.DependenceWhatType = void 0),
  ((X =
    exports.DependenceWhatType || (exports.DependenceWhatType = {})).DEFAULT =
    'default'),
  (X.BINDING = 'binding'),
  // export default pffe;
  (module.exports = function (e) {
    var t = x(e);
    V(
      (function (e) {
        // debugger;
        for (var t = e.length - 1; t >= 0; t--) G(e[t], e);
        return e;
      })(g(oe(t.inputFile))),
      t
    ),
      console.log('executed successfully!!');
  }),
  (exports.traverse = te);

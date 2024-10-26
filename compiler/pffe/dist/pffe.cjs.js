'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var lodash = require('lodash');
var path = require('path');
var fs = require('fs');
require('@babel/parser');
var pluginutils = require('@rollup/pluginutils');
var peggy = require('peggy');

function _interopDefaultLegacy(e) {
  return e && typeof e === 'object' && 'default' in e ? e : { default: e };
}

var path__default = /*#__PURE__*/ _interopDefaultLegacy(path);
var fs__default = /*#__PURE__*/ _interopDefaultLegacy(fs);

function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default')
    ? x['default']
    : x;
}

var defineProperty = { exports: {} };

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
  function _defineProperty(e, r, t) {
    return (
      (r = toPropertyKey$1(r)) in e
        ? Object.defineProperty(e, r, {
            value: t,
            enumerable: !0,
            configurable: !0,
            writable: !0
          })
        : (e[r] = t),
      e
    );
  }
  (module.exports = _defineProperty),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(defineProperty);
var _defineProperty = getDefaultExportFromCjs(defineProperty.exports);

var pffe_config = {
  inputFile: './index.pffe',
  outputFile: 'dist/pffe.peggy',
  extensions: ['.pffe'],
  cleans: true,
  filter: [],
  treeshake: true
};

// export type NormalizePath = (filename: string) => string;
// const normalizePath: NormalizePath = function normalizePath(filename: string) {
//   return filename.split(win32.sep).join(posix.sep);
// };
function getAbsolutePath(filePath) {
  if (path.isAbsolute(filePath)) return pluginutils.normalizePath(filePath);
  return pluginutils.normalizePath(
    path__default['default'].resolve(process.cwd(), filePath)
  );
}
function writeFileSync(directory, filename, data) {
  if (!fs__default['default'].existsSync(directory)) {
    fs__default['default'].mkdirSync(directory, {
      recursive: true
    });
  }
  var filePath = path__default['default'].join(directory, filename);
  fs__default['default'].writeFileSync(filePath, data);
}
function mergeWhat(fromWhat, toWhat) {
  var fMap = new Map();
  fromWhat.forEach(function (what) {
    fMap.set(what.binding, what.type);
  });
  for (var index = 0; index < toWhat.length; index++) {
    var what = toWhat[index];
    if (fMap.has(what.binding) && fMap.get(what.binding) === what.type) {
      continue;
    }
    fromWhat.push(what);
  }
  return fromWhat;
}
function printCallStack() {
  try {
    throw new Error();
  } catch (e) {
    console.log(e.stack());
  }
}
function cleanResource(filePath) {
  var recursive =
    arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
  if (!fs__default['default'].existsSync(filePath)) return false;
  var stat = fs__default['default'].statSync(filePath);
  if (stat.isFile()) {
    fs__default['default'].unlinkSync(filePath);
    return true;
  } else if (stat.isDirectory()) {
    try {
      // @ts-ignore
      fs.rmSync(filePath, {
        recursive: recursive
      });
      return true;
    } catch (error) {
      throw new Error(
        'Failed to delete a directory. path: '
          .concat(filePath, '.  stack: ')
          .concat(printCallStack())
      );
    }
  } else {
    return true;
  }
}
function extraSopeCode(code) {
  var reg = /\{([\s\S]*?)\}/g;
  var match;
  var jsCode = '';
  var codeIndex = 1;
  // 提取所有动作部分
  while ((match = reg.exec(code)) !== null) {
    var actionCode = match[1];
    jsCode += '// Action '.concat(codeIndex, '\n');
    jsCode += ''.concat(actionCode.trim(), '\n\n');
    codeIndex++;
  }
  return jsCode;
}
function createAssertMap(graphs) {
  var map = new Map();
  if (!graphs.length) return map;
  graphs.forEach(function (_ref, index) {
    var filePath = _ref.filePath;
    return map.set(filePath, {
      index: index
    });
  });
  return map;
}
function sortGraph(graphs) {
  if (!graphs.length) return [];
  var asserts = [];
  for (var index = 0; index < graphs.length; index++) {
    var graph = graphs[index];
    if (!graph.parent) {
      asserts.push(graph);
      continue;
    }
    var deps = graph.dependencies;
    if (!deps || !deps.length) {
      asserts.push(graph);
      continue;
    } else {
      insertGraph(graph, deps);
      continue;
    }
  }
  function insertGraph(graph, deps) {
    var topDepIndex = asserts.length;
    var assertMap = createAssertMap(asserts);
    deps.forEach(function (dep) {
      var moduleAbsolutePath = dep.moduleAbsolutePath;
      var depIndex;
      if (
        (depIndex =
          assertMap === null || assertMap === void 0
            ? void 0
            : assertMap.get(moduleAbsolutePath))
      ) {
        topDepIndex =
          topDepIndex > depIndex.index ? depIndex.index : topDepIndex;
      }
    });
    if (topDepIndex < 0) {
      asserts.push(graph);
      return topDepIndex;
    }
    asserts.splice(topDepIndex, 0, graph);
    return topDepIndex;
  }
  // 移动后，parent 改变。
  sortDependence(asserts);
  return asserts;
}
function sortDependence(asserts) {
  var assertMap = new Map();
  asserts.forEach(function (assert, index) {
    return assertMap.set(assert.filePath, index);
  });
  for (var len = asserts.length - 1; len >= 0; len--) {
    var assert = asserts[len];
    var parent = assert.parent;
    if (!parent || !parent.length) continue;
    updateParent(parent, assert, len);
  }
  function updateParent(parents, assert, assertIndex) {
    for (var index = 0; index < parents.length; index++) {
      var _parent = parents[index];
      var parentIndex = assertMap.get(_parent.parentPath);
      if (parentIndex === undefined) {
        throw new Error(
          'update parent Index fail,parentPath:'
            .concat(_parent.parentPath, ',curPath:')
            .concat(assert.filePath, ',step:')
            .concat(printCallStack())
        );
      }
      _parent.index = parentIndex;
      updateParentDependence(
        asserts[parentIndex],
        assert.filePath,
        assertIndex
      );
    }
  }
  function updateParentDependence(
    parentAssert,
    childAssertFilePath,
    childAssertIndex
  ) {
    var deps = parentAssert.dependencies;
    var depsMap = parentAssert.dependenciesMap;
    if (!deps.length);
    var depIndex = depsMap.get(childAssertFilePath);
    if (depIndex === undefined) {
      // todo... add log
      return;
    }
    var dep = deps[depIndex];
    if (!dep) {
      // tree shake 掉了。 import引入但是没有使用
      // add log
      return;
    }
    dep.moduleIndex = childAssertIndex;
  }
}

function normalizeExtensions(extensions) {
  if (lodash.isArray(extensions)) return extensions.filter(Boolean);
  if (lodash.isString(extensions)) return [extensions];
  return [];
}
function normalizeFilter(extensions) {
  if (lodash.isArray(extensions)) return extensions.filter(Boolean);
  if (lodash.isString(extensions)) return [extensions];
  return [];
}
function normalizeOptions(options) {
  if (!options || !lodash.isObject(options)) return pffe_config;
  var inputFile = options.inputFile,
    outputFile = options.outputFile,
    extensions = options.extensions,
    filter = options.filter,
    treeshake = options.treeshake;
  if (!lodash.isString(inputFile)) {
    options.inputFile = pluginutils.normalizePath(
      getAbsolutePath(pffe_config.inputFile)
    );
  } else {
    options.inputFile = pluginutils.normalizePath(getAbsolutePath(inputFile));
  }
  if (!lodash.isString(outputFile)) {
    options.outputFile = pluginutils.normalizePath(
      getAbsolutePath(pffe_config.outputFile)
    );
  } else {
    options.outputFile = pluginutils.normalizePath(getAbsolutePath(outputFile));
  }
  if (extensions) {
    options.extensions = normalizeExtensions(extensions);
  }
  if (filter) {
    options.filter = normalizeFilter(filter);
  }
  if (!treeshake) {
    options.treeshake = pffe_config.treeshake;
  } else {
    options.treeshake = !!treeshake;
  }
  return options;
}

var baseType = [
  'any',
  'class',
  'literal',
  'library_ref',
  'semantic_not',
  'semantic_and'
];
var baseTypeMap = new Map();
baseType.forEach(function (type) {
  return baseTypeMap.set(type, type);
});

function ownKeys$1(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r &&
      (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })),
      t.push.apply(t, o);
  }
  return t;
}
function _objectSpread$1(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2
      ? ownKeys$1(Object(t), !0).forEach(function (r) {
          _defineProperty(e, r, t[r]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
      : ownKeys$1(Object(t)).forEach(function (r) {
          Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
  }
  return e;
}
function consumesTrue() {
  return true;
}
function consumesFalse() {
  return false;
}
var DEFAULT_VISITOR_NONE = {
  simple_and: consumesFalse,
  simple_not: consumesFalse,
  optional: consumesFalse,
  zero_or_more: consumesFalse,
  semantic_and: consumesFalse,
  semantic_not: consumesFalse,
  library_ref: function library_ref() {
    return false;
  },
  literal: function literal(node) {
    return node.value !== '';
  },
  class: consumesTrue,
  any: consumesTrue
};
function createVisitor(grammer) {
  var options =
    arguments.length > 1 && arguments[1] !== undefined
      ? arguments[1]
      : DEFAULT_VISITOR_NONE;
  var args =
    arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var consumes = peggy.compiler.visitor.build(options);
  return consumes(
    grammer,
    _objectSpread$1(
      _objectSpread$1({}, args),
      {},
      {
        visitor: consumes
      }
    )
  );
}

var slicedToArray = { exports: {} };

var arrayWithHoles = { exports: {} };

(function (module) {
  function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
  }
  (module.exports = _arrayWithHoles),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(arrayWithHoles);
getDefaultExportFromCjs(arrayWithHoles.exports);

var iterableToArrayLimit = { exports: {} };

(function (module) {
  function _iterableToArrayLimit(r, l) {
    var t =
      null == r
        ? null
        : ('undefined' != typeof Symbol && r[Symbol.iterator]) ||
          r['@@iterator'];
    if (null != t) {
      var e,
        n,
        i,
        u,
        a = [],
        f = !0,
        o = !1;
      try {
        if (((i = (t = t.call(r)).next), 0 === l)) {
          if (Object(t) !== t) return;
          f = !1;
        } else
          for (
            ;
            !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l);
            f = !0
          );
      } catch (r) {
        (o = !0), (n = r);
      } finally {
        try {
          if (
            !f &&
            null != t['return'] &&
            ((u = t['return']()), Object(u) !== u)
          )
            return;
        } finally {
          if (o) throw n;
        }
      }
      return a;
    }
  }
  (module.exports = _iterableToArrayLimit),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(iterableToArrayLimit);
getDefaultExportFromCjs(iterableToArrayLimit.exports);

var unsupportedIterableToArray = { exports: {} };

var arrayLikeToArray = { exports: {} };

(function (module) {
  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  (module.exports = _arrayLikeToArray),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(arrayLikeToArray);
getDefaultExportFromCjs(arrayLikeToArray.exports);

(function (module) {
  var arrayLikeToArray$1 = arrayLikeToArray.exports;
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ('string' == typeof r) return arrayLikeToArray$1(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return (
        'Object' === t && r.constructor && (t = r.constructor.name),
        'Map' === t || 'Set' === t
          ? Array.from(r)
          : 'Arguments' === t ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
          ? arrayLikeToArray$1(r, a)
          : void 0
      );
    }
  }
  (module.exports = _unsupportedIterableToArray),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(unsupportedIterableToArray);
getDefaultExportFromCjs(unsupportedIterableToArray.exports);

var nonIterableRest = { exports: {} };

(function (module) {
  function _nonIterableRest() {
    throw new TypeError(
      'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  (module.exports = _nonIterableRest),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(nonIterableRest);
getDefaultExportFromCjs(nonIterableRest.exports);

(function (module) {
  var arrayWithHoles$1 = arrayWithHoles.exports;
  var iterableToArrayLimit$1 = iterableToArrayLimit.exports;
  var unsupportedIterableToArray$1 = unsupportedIterableToArray.exports;
  var nonIterableRest$1 = nonIterableRest.exports;
  function _slicedToArray(r, e) {
    return (
      arrayWithHoles$1(r) ||
      iterableToArrayLimit$1(r, e) ||
      unsupportedIterableToArray$1(r, e) ||
      nonIterableRest$1()
    );
  }
  (module.exports = _slicedToArray),
    (module.exports.__esModule = true),
    (module.exports['default'] = module.exports);
})(slicedToArray);
var _slicedToArray = getDefaultExportFromCjs(slicedToArray.exports);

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

function _createForOfIteratorHelper$2(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (!t) {
    if (
      Array.isArray(r) ||
      (t = _unsupportedIterableToArray$2(r)) ||
      (e && r && 'number' == typeof r.length)
    ) {
      t && (r = t);
      var _n = 0,
        F = function F() {};
      return {
        s: F,
        n: function n() {
          return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] };
        },
        e: function e(r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var o,
    a = !0,
    u = !1;
  return {
    s: function s() {
      t = t.call(r);
    },
    n: function n() {
      var r = t.next();
      return (a = r.done), r;
    },
    e: function e(r) {
      (u = !0), (o = r);
    },
    f: function f() {
      try {
        a || null == t['return'] || t['return']();
      } finally {
        if (u) throw o;
      }
    }
  };
}
function _unsupportedIterableToArray$2(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray$2(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ? _arrayLikeToArray$2(r, a)
        : void 0
    );
  }
}
function _arrayLikeToArray$2(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
var parseFiledList = ['expression', 'alternatives', 'elements'];
var parseFiledMap = new Map();
parseFiledList.forEach(function (field) {
  return parseFiledMap.set(field, field);
});
var ParseRuleTree = /*#__PURE__*/ (function () {
  function ParseRuleTree(assert, needCodeMap) {
    _classCallCheck(this, ParseRuleTree);
    this.dependenceMap = new Map();
    this.rules = [];
    this.ruleDependences = new Map();
    this.assert = assert;
    this.needCodeMap = needCodeMap;
  }
  return _createClass(ParseRuleTree, [
    {
      key: 'add',
      value: function add(rule) {
        if (!rule) return this;
        this.rules.push(rule);
        return this;
      }
    },
    {
      key: 'parse',
      value: function parse() {
        for (var index = 0; index < this.rules.length; index++) {
          var rule = this.rules[index];
          this.addNeedCodeMap(rule.name);
          var expression = rule.expression;
          if (!expression) {
            // 不存在的rule VisitorRule
            continue;
          }
          if (baseTypeMap.has(expression.type)) {
            continue;
          }
          this.parseRuleExpression(expression);
        }
      }
    },
    {
      key: 'parseTheRuleAccordingToField',
      value: function parseTheRuleAccordingToField(field, rule) {
        if (field === 'expression') {
          return this.parseRuleExpression(rule.expression);
        }
      }
    },
    {
      key: 'parseRuleElements',
      value: function parseRuleElements(elements) {
        for (var index = 0; index < elements.length; index++) {
          var element = elements[index];
          if (element.type === 'rule_ref') {
            if (this.dependenceMap.has(element.name)) {
              continue;
            }
            this.dependenceMap.set(element.name, element.name);
            this.checkRuleType(element.name);
            continue;
          }
          // if (!has(element, 'expression')) {
          //   // 1. base type rule 2. catch rule 3. null rule
          //   continue;
          // }
          // this.classificationAnalysis((element as ast.Labeled).expression);
          this.classificationAnalysis(element);
        }
      }
    },
    {
      key: 'parseRuleAlternatives',
      value: function parseRuleAlternatives(alternatives) {
        for (var index = 0; index < alternatives.length; index++) {
          var alternative = alternatives[index];
          if (alternative.type === 'rule_ref') {
            if (this.dependenceMap.has(alternative.name)) continue;
            this.dependenceMap.set(alternative.name, alternative.name);
            this.checkRuleType(alternative.name);
            continue;
          }
          // if (!has(alternative, 'expression')) {
          //   // rule code | other
          //   continue;
          // }
          // this.classificationAnalysis((alternative as ast.Action).expression);
          this.classificationAnalysis(alternative);
        }
      }
    },
    {
      key: 'classificationAnalysis',
      value: function classificationAnalysis(rule) {
        if (rule.type === 'rule_ref') {
          if (this.dependenceMap.has(rule.name)) return false;
          this.dependenceMap.set(rule.name, rule.name);
          this.checkRuleType(rule.name);
          return true;
        }
        if (lodash.has(rule, 'expression')) {
          // ast.Action | ast.Labeled | ast.Prefixed | ast.primary? | ast.Repeated | ast.Suffixed
          return this.parseRuleExpression(rule.expression);
        }
        // ast.Choice
        if (lodash.has(rule, 'alternatives')) {
          return this.parseRuleAlternatives(rule.alternatives);
        }
        // ast.Sequence
        if (lodash.has(rule, 'elements')) {
          return this.parseRuleElements(rule.elements);
        }
      }
    },
    {
      key: 'parseRuleExpression',
      value: function parseRuleExpression(expression) {
        if (expression.type === 'rule_ref') {
          if (this.dependenceMap.has(expression.name)) return false;
          this.dependenceMap.set(expression.name, expression.name);
          this.checkRuleType(expression.name);
          return true;
        }
        this.classificationAnalysis(expression);
      }
      /**
       * 1. 检查依赖的rule是否是一个复合规则rule
       * 2. 将rule加入到needCodeMap中
       */
    },
    {
      key: 'checkRuleType',
      value: function checkRuleType(ruleName) {
        this.handleFindRuleData(
          this.findRule(ruleName),
          function handleMap(ruleMap) {
            /**
             * 1. 没有找到
             *    eg:
             *      test = test1111
             *    但是 test1111 rule没有定义，并且没有import引入
             *
             * 2. importDepNeedCodeMap下的
             */
            if (!ruleMap.size) return false;
            var _iterator = _createForOfIteratorHelper$2(ruleMap),
              _step;
            try {
              for (_iterator.s(); !(_step = _iterator.n()).done; ) {
                var _step$value = _slicedToArray(_step.value, 2),
                  _ruleName = _step$value[0],
                  value = _step$value[1];
                if (this.needCodeMap.has(_ruleName)) {
                  // import的文件的方法和当前文件的方法冲突 ｜ dependence下引入重复的rule
                  // todo... 后期加上路径提示
                  console.warn(
                    'The method of the imported file conflicts with the current file,rule name:'.concat(
                      _ruleName
                    )
                  );
                  continue;
                }
                this.needCodeMap.set(_ruleName, value);
              }
            } catch (err) {
              _iterator.e(err);
            } finally {
              _iterator.f();
            }
          },
          function handleRule(ruleInfo) {
            if (ruleInfo.isBaseType) {
              this.needCodeMap.set(ruleInfo.ruleName, ruleInfo);
              return false;
            }
            var rules = this.assert.grammer.rules;
            var rule = rules
              .filter(function (rule) {
                return rule.name === ruleInfo.ruleName;
              })
              .pop();
            if (!rule) {
              return false;
            }
            this.rules.push(rule);
          }
        );
      }
    },
    {
      key: 'findRule',
      value: function findRule(ruleName) {
        var ruleCode = this.assert.ruleCode;
        var importDepNeedCodeMap = this.assert.importDepNeedCodeMap;
        var map = new Map();
        if (ruleCode) {
          var rule = ruleCode.get(ruleName);
          if (rule) {
            return rule;
          }
        }
        // 正常的graphQueue 排序.
        if (importDepNeedCodeMap) {
          var ruleInfo = importDepNeedCodeMap.get(ruleName);
          if (ruleInfo) {
            return ruleInfo;
          }
        }
        return map;
      }
      // findRule方法的数据处理方法
    },
    {
      key: 'handleFindRuleData',
      value: function handleFindRuleData(data, mapHandler, ruleHandler) {
        if (data instanceof Map) {
          mapHandler && mapHandler.call(this, data);
          return true;
        }
        ruleHandler && ruleHandler.call(this, data);
      }
    },
    {
      key: 'addNeedCodeMap',
      value: function addNeedCodeMap(ruleName) {
        if (this.needCodeMap.has(ruleName)) return false;
        this.handleFindRuleData(
          this.findRule(ruleName),
          function mapHandler(data) {
            if (!data.size) return false;
            var _iterator2 = _createForOfIteratorHelper$2(data),
              _step2;
            try {
              for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
                var _step2$value = _slicedToArray(_step2.value, 2),
                  _ruleName2 = _step2$value[0],
                  value = _step2$value[1];
                this.needCodeMap.set(_ruleName2, value);
              }
            } catch (err) {
              _iterator2.e(err);
            } finally {
              _iterator2.f();
            }
          },
          function ruleHandler(data) {
            this.needCodeMap.set(data.ruleName, data);
          }
        );
      }
    }
  ]);
})();

function _createForOfIteratorHelper$1(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (!t) {
    if (
      Array.isArray(r) ||
      (t = _unsupportedIterableToArray$1(r)) ||
      (e && r && 'number' == typeof r.length)
    ) {
      t && (r = t);
      var _n = 0,
        F = function F() {};
      return {
        s: F,
        n: function n() {
          return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] };
        },
        e: function e(r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var o,
    a = !0,
    u = !1;
  return {
    s: function s() {
      t = t.call(r);
    },
    n: function n() {
      var r = t.next();
      return (a = r.done), r;
    },
    e: function e(r) {
      (u = !0), (o = r);
    },
    f: function f() {
      try {
        a || null == t['return'] || t['return']();
      } finally {
        if (u) throw o;
      }
    }
  };
}
function _unsupportedIterableToArray$1(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray$1(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ? _arrayLikeToArray$1(r, a)
        : void 0
    );
  }
}
function _arrayLikeToArray$1(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function translate(graph) {
  // debugger;
  for (var index = graph.length - 1; index >= 0; index--) {
    var assert = graph[index];
    fetchParentDependenceCode(assert, graph);
  }
  return graph;
}
function updateImportDepNeedCodeMap(leftCodeMap, rightCodeMap) {
  if (!rightCodeMap.size) return false;
  var _iterator = _createForOfIteratorHelper$1(rightCodeMap),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var _step$value = _slicedToArray(_step.value, 2),
        key = _step$value[0],
        value = _step$value[1];
      leftCodeMap.set(key, value);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return leftCodeMap;
}
function fetchParentDependenceCode(assert, graph) {
  var code = '';
  if (!assert.parent) return code;
  var parents = assert.parent;
  if (!parents || !parents.length) return;
  // for (let index = 0; index < parents.length; index++) {
  for (var index = parents.length - 1; index >= 0; index--) {
    var parentInfo = parents[index];
    // parseParent(parentInfo);
    var _parseParentImportFie = parseParentImportField(parentInfo);
    _parseParentImportFie.needCode;
    var importDepNeedCodeMap = _parseParentImportFie.importDepNeedCodeMap;
    updateParentNeedCode(importDepNeedCodeMap, parentInfo);
  }
  function updateParentNeedCode(importDepNeedCodeMap, parentInfo) {
    var findParentAssert = graph[parentInfo.index];
    if (!findParentAssert) {
      throw new Error(
        'In graph, the parent graph is not found '.concat(printCallStack())
      );
    }
    if (!findParentAssert.importDepNeedCodeMap) {
      findParentAssert.importDepNeedCodeMap = new Map();
    }
    updateImportDepNeedCodeMap(
      findParentAssert.importDepNeedCodeMap,
      importDepNeedCodeMap
    );
  }
  function parseParentImportField(parent) {
    var needCode = '';
    var importDepNeedCodeMap = new Map();
    var parentImport = parent['import'];
    for (var _index = 0; _index < parentImport.length; _index++) {
      var pIm = parentImport[_index];
      var needCodeMap = new Map();
      if (pIm.type === exports.DependenceWhatType.DEFAULT) {
        // 暂不支持default引入。 eg: import test from './test.pffe'
        continue;
      }
      if (pIm.type === exports.DependenceWhatType.BINDING) {
        if (!assert.ruleCode) continue;
        var content = assert.ruleCode.get(pIm.binding);
        // github.com/srTobi
        if (!content) continue;
        needCode += content.code;
        needCodeMap.set(content.ruleName, content);
        if (content.isBaseType) {
          importDepNeedCodeMap.set(pIm.binding, needCodeMap);
          continue;
        }
        parseRuleDependence(assert, pIm.binding, needCodeMap);
        importDepNeedCodeMap.set(pIm.binding, needCodeMap);
      }
    }
    // if (assert.dependencies) {
    //   // todo...
    // }
    return {
      needCode: needCode,
      importDepNeedCodeMap: importDepNeedCodeMap
    };
  }
}
// 解析rule依赖的代码
function parseRuleDependence(assert, ruleName, needCodeMap) {
  var rules = assert.grammer.rules;
  if (!rules || !rules.length) return '';
  var ruleInfo = rules
    .filter(function (rule) {
      return rule.name === ruleName;
    })
    .pop();
  if (!ruleInfo) return '';
  new ParseRuleTree(assert, needCodeMap).add(ruleInfo).parse();
}

function _createForOfIteratorHelper(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (!t) {
    if (
      Array.isArray(r) ||
      (t = _unsupportedIterableToArray(r)) ||
      (e && r && 'number' == typeof r.length)
    ) {
      t && (r = t);
      var _n = 0,
        F = function F() {};
      return {
        s: F,
        n: function n() {
          return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] };
        },
        e: function e(r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError(
      'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
    );
  }
  var o,
    a = !0,
    u = !1;
  return {
    s: function s() {
      t = t.call(r);
    },
    n: function n() {
      var r = t.next();
      return (a = r.done), r;
    },
    e: function e(r) {
      (u = !0), (o = r);
    },
    f: function f() {
      try {
        a || null == t['return'] || t['return']();
      } finally {
        if (u) throw o;
      }
    }
  };
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ? _arrayLikeToArray(r, a)
        : void 0
    );
  }
}
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function seal(graph, options) {
  // debugger;
  var outputFile = options.outputFile;
  var assert = graph[0];
  var importCode = assert.importDepNeedCodeMap;
  deleteImport(assert);
  if (!importCode || !importCode.size) {
    write(assert.code, outputFile);
    return true;
  }
  mergeCode(assert);
  write(assert.code, outputFile);
}
function deleteImport(assert) {
  // const dependence = assert.dependencies;
  // tip: 使用原始的grammer.imports. 因为dependencies可能被tree shake.
  var imports = assert.grammer.imports;
  var code = assert.code;
  if (!imports || !imports.length) return true;
  // tip: 理论上，所有的import都在最顶层
  var offset = imports.slice(-1).pop().location.end.offset;
  assert.code = code.slice(offset);
}
function write(code, outputFile) {
  cleanResource(outputFile);
  var filename = outputFile.split('/').pop();
  var dir = outputFile.split('/').slice(0, -1).join('/');
  writeFileSync(dir, filename, code);
}
function mergeCode(assert) {
  var importCode = assert.importDepNeedCodeMap;
  var ruleCode = assert.ruleCode;
  var codeMap = new Map();
  var _iterator = _createForOfIteratorHelper(importCode),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var _step$value = _slicedToArray(_step.value, 2),
        key = _step$value[0],
        value = _step$value[1];
      if (ruleCode !== null && ruleCode !== void 0 && ruleCode.has(key)) {
        continue;
      }
      getDepRules(value);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  function getDepRules(ruleMap) {
    if (!ruleMap) return;
    var _iterator2 = _createForOfIteratorHelper(ruleMap),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
        var _step2$value = _slicedToArray(_step2.value, 2),
          key = _step2$value[0],
          value = _step2$value[1];
        if (ruleCode !== null && ruleCode !== void 0 && ruleCode.has(key)) {
          continue;
        }
        if (codeMap.has(key)) {
          continue;
        }
        codeMap.set(key, value);
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
  }
  if (!codeMap.size) return true;
  var code = assert.code;
  var _iterator3 = _createForOfIteratorHelper(codeMap),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
      var _step3$value = _slicedToArray(_step3.value, 2),
        _key = _step3$value[0],
        _value = _step3$value[1];
      var _ref = _value || {},
        fragmentCode = _ref.code;
      if (!fragmentCode) continue;
      code += '\n' + fragmentCode;
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  assert.code = code;
}

function treeshakeImport(importFieldMap, dependencies) {
  var deps = [];
  var depMap = new Map();
  if (!dependencies.length)
    return {
      deps: deps,
      depMap: depMap
    };
  for (var len = dependencies.length - 1; len >= 0; len--) {
    var dep = dependencies[len];
    var what = dep.what;
    var whatMap = dep.whatMap;
    if (!what || !what.length) {
      removeImport(len);
      continue;
    }
    traverseWhat(what, whatMap);
    if (!what || !what.length) {
      removeImport(len);
      continue;
    }
    depMap.set(dep.moduleAbsolutePath, deps.length);
    deps.push(dep);
  }
  function removeImport(index) {
    dependencies.splice(index, 1);
  }
  function traverseWhat(whats, whatMap) {
    for (var _len = whats.length - 1; _len >= 0; _len--) {
      var _what = whats[_len];
      var whatName = _what.binding;
      if (!importFieldMap.has(whatName) || !importFieldMap.get(whatName)) {
        whats.splice(_len, 1);
        whatMap['delete'](whatName);
      }
    }
    return whats;
  }
  return {
    deps: deps,
    depMap: depMap
  };
}

function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r &&
      (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })),
      t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2
      ? ownKeys(Object(t), !0).forEach(function (r) {
          _defineProperty(e, r, t[r]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
      : ownKeys(Object(t)).forEach(function (r) {
          Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
        });
  }
  return e;
}
var ID = 0;
exports.DependenceWhatType = void 0;
(function (DependenceWhatType) {
  DependenceWhatType['DEFAULT'] = 'default';
  DependenceWhatType['BINDING'] = 'binding';
})(exports.DependenceWhatType || (exports.DependenceWhatType = {}));
function isBaseType(type) {
  if (!type) return false;
  return !!baseTypeMap.has(type);
}
/**
 * @param modulePath 引入的模块路径
 * @param filePath 当前文件的路径
 * @returns 模块的绝对路径
 */
function createModuleAbsolutePath(modulePath, filePath) {
  if (path.isAbsolute(modulePath)) return modulePath;
  var dirname = path__default['default'].dirname(filePath);
  return getAbsolutePath(path__default['default'].resolve(dirname, modulePath));
}
function createGrammer(code, filePath) {
  try {
    var grammer = peggy.parser.parse(code, {
      grammarSource: filePath,
      reservedWords: peggy.RESERVED_WORDS.slice()
    });
    return grammer;
  } catch (error) {
    throw new Error(
      'parse file fail: path: '.concat(filePath, ', error:').concat(error)
    );
  }
}
function traverse(filePath, code, options, args) {
  var grammer = createGrammer(code, filePath);
  createVisitor(grammer, options, args);
  return grammer;
}
function updateDependenceWhat(dep, newWhats) {
  var what = dep.what;
  var whatMap = dep.whatMap;
  if (!newWhats.length) return false;
  for (var index = 0; index < newWhats.length; index++) {
    var newWhat = newWhats[index];
    var binding = newWhat.binding,
      type = newWhat.type;
    if (!whatMap.has(binding)) {
      whatMap.set(binding, [type]);
      what.push(newWhat);
      return;
    }
    diffWhat(newWhat);
  }
  function diffWhat(newWhat) {
    var binding = newWhat.binding,
      type = newWhat.type;
    var findWhat = whatMap.get(binding);
    if (findWhat.indexOf(type) > -1) return false;
    findWhat.push(type);
    what.push(newWhat);
  }
  return dep;
}
function createDependenceWhat(what) {
  var whatMap = new Map();
  if (!what) return whatMap;
  for (var index = 0; index < what.length; index++) {
    var _what$index = what[index],
      binding = _what$index.binding,
      type = _what$index.type;
    var whatType =
      type === 'import_binding_default'
        ? exports.DependenceWhatType.DEFAULT
        : exports.DependenceWhatType.BINDING;
    if (whatMap.has(binding)) {
      var whatTypes = whatMap.get(binding);
      whatTypes.push(whatType);
      whatMap.set(binding, Array.from(new Set(whatTypes)));
    } else {
      whatMap.set(binding, [whatType]);
    }
  }
  return whatMap;
}
function createAssert(assertPath, enterFile, parent, args) {
  if (!assertPath) {
    assertPath = process.cwd();
  }
  var dependencies = [];
  var dependenciesMap = new Map();
  var ruleCode = new Map();
  // const absolutepath = getAbsolutePath(enterFile);
  var absolutepath = createModuleAbsolutePath(enterFile, assertPath);
  var ruleMap = new Map();
  var importFieldMap = new Map();
  var code = fs.readFileSync(absolutepath, {
    encoding: 'utf-8'
  });
  var ruleVisitor = {
    initializer: initializer,
    grammar_import: grammar_import,
    rule: rule,
    rule_ref: rule_ref,
    action: action
  };
  var params = _objectSpread(
    _objectSpread({}, args),
    {},
    {
      content: code
    }
  );
  var grammer = traverse(absolutepath, code, ruleVisitor, params);
  function initializer(source, args) {
    source.code;
    // const codeGraph = parserJsCode(code);
    // source.codeGraph = codeGraph;
    // todo... 解析全局js. 创建函数graph
    return source;
  }
  function action(source, args) {
    var visitor = args.visitor;
    var code = source.code;
    extraSopeCode(code);
    // parserJsCode(extraCode);
    // todo... 解析root rule的js代码。找到依赖的js方法
    visitor(source.expression, args);
    return source;
  }
  // eslint-disable-next-line camelcase
  function rule_ref(_ref, args) {
    var name = _ref.name;
    var rootRuleName = args.rootRuleName,
      rootRuleDependenceMap = args.rootRuleDependenceMap;
    if (rootRuleName) {
      rootRuleDependenceMap.set(name, name);
    }
    if (!importFieldMap.has(name)) {
      return;
    }
    importFieldMap.set(name, true);
  }
  // eslint-disable-next-line camelcase
  function grammar_import(source) {
    var from = source.from,
      location = source.location,
      what = source.what;
    var moduleAbsolutePath = createModuleAbsolutePath(
      from.module,
      absolutepath
    );
    var existIndex = -1;
    var normalizeWhat = what.map(function (meta) {
      var type =
        meta.type === 'import_binding_default'
          ? exports.DependenceWhatType.DEFAULT
          : exports.DependenceWhatType.BINDING;
      // importFieldMap.set(meta.binding, { path: moduleAbsolutePath });
      importFieldMap.set(meta.binding, false);
      return {
        binding: meta.binding,
        type: type
      };
    });
    if (
      (existIndex = dependenciesMap.get(moduleAbsolutePath)) > -1 &&
      existIndex !== undefined
    ) {
      var existDep = dependencies[existIndex];
      updateDependenceWhat(existDep, normalizeWhat);
      return source;
    }
    var dep = {
      id: ID++,
      modulePath: from.module,
      moduleAbsolutePath: moduleAbsolutePath,
      // path: enterFile,
      path: absolutepath,
      location: {
        start: location.start,
        end: location.end
      },
      whatMap: createDependenceWhat(what),
      what: normalizeWhat
    };
    dependencies.push(dep);
    dependenciesMap.set(moduleAbsolutePath, dependencies.length - 1);
  }
  function rule(source, args) {
    var content = args.content,
      visitor = args.visitor;
    ruleMap.set(source.name, {});
    var depMap = new Map();
    source.dependenceRule = depMap;
    var location = source.location;
    var code = content.slice(location.start.offset, location.end.offset);
    source.code = code;
    var type = lodash.get(source, 'expression.type', '');
    source.isBaseType = isBaseType(type);
    ruleCode.set(source.name, {
      code: code,
      isBaseType: source.isBaseType,
      ruleName: source.name,
      dependenceRule: depMap
    });
    visitor(
      source.expression,
      _objectSpread(
        _objectSpread({}, args),
        {},
        {
          rootRuleName: source.name,
          rootRuleDependenceMap: depMap
        }
      )
    );
    return source;
  }
  var _treeshakeImport = treeshakeImport(importFieldMap, dependencies),
    deps = _treeshakeImport.deps,
    depMap = _treeshakeImport.depMap;
  return {
    dependencies: deps,
    dependenciesMap: depMap,
    code: code,
    grammer: grammer,
    parent: parent ? [parent] : null,
    filePath: absolutepath,
    path: enterFile,
    ruleCode: ruleCode
  };
}
function createGraph(enterFile) {
  var mainAsserts = createAssert(undefined, enterFile, null);
  var graphQueue = [mainAsserts];
  var queueMap = new Map();
  queueMap.set(mainAsserts.filePath, {
    index: 0
  });
  function recursionDependence(dependence, assert, index) {
    var updateQueue = true;
    var depPath = createModuleAbsolutePath(
      dependence.modulePath,
      dependence.path
    );
    var existGraphInfo;
    if ((existGraphInfo = queueMap.get(depPath))) {
      // 存在graph
      var findAssert = graphQueue[existGraphInfo.index];
      if (!findAssert.parent) {
        findAssert.parent = [];
      }
      findAssert.parent.push(
        _defineProperty(
          {
            index: index,
            parentPath: assert.filePath,
            import: dependence.what
          },
          depPath,
          dependence.what
        )
      );
      updateQueue = false;
    }
    if (!assert.mapping) {
      assert.mapping = new Map();
    }
    if (assert.mapping.has(depPath)) {
      var moduleInfo = assert.mapping.get(depPath);
      if (!moduleInfo) return undefined;
      var mWhat = moduleInfo.what;
      if (!lodash.isArray(mWhat)) {
        moduleInfo.what = [];
      }
      if (!dependence.what || !dependence.what.length) return undefined;
      moduleInfo.what = mergeWhat(mWhat, dependence.what);
      return undefined;
    }
    assert.mapping.set(depPath, {
      modulePath: dependence.modulePath,
      what: dependence.what
    });
    var childAssert = createAssert(
      assert.filePath,
      dependence.modulePath,
      _defineProperty(
        {
          index: index,
          import: dependence.what,
          parentPath: graphQueue[index].filePath
        },
        depPath,
        dependence.what
      )
    );
    return {
      assert: childAssert,
      updateQueue: updateQueue
    };
  }
  var _loop = function _loop(index) {
    var assert = graphQueue[index];
    var dependenceAssert = [];
    assert.dependencies.forEach(function (dependence) {
      var depAssert = recursionDependence(dependence, assert, index);
      if (depAssert) {
        dependenceAssert.push(depAssert);
      }
    });
    if (!dependenceAssert.length) return 1; // continue
    for (var _index = 0; _index < dependenceAssert.length; _index++) {
      var assertInfo = dependenceAssert[_index];
      var depAssert = assertInfo.assert,
        updateQueue = assertInfo.updateQueue;
      updateParentInfo(depAssert, graphQueue.length - 1, graphQueue);
      if (updateQueue) {
        graphQueue.push(depAssert);
        queueMap.set(depAssert.filePath, {
          index: graphQueue.length - 1
        });
      }
    }
  };
  for (var index = 0; index < graphQueue.length; index++) {
    if (_loop(index)) continue;
  }
  return graphQueue;
}
function updateParentInfo(assert, curIndex, graphQueue) {
  if (!assert.parent) return false;
  var parents = assert.parent;
  if (!lodash.isArray(parents) || !parents.length) return;
  for (var index = 0; index < parents.length; index++) {
    var parentInfo = parents[index];
    var parentAssert = graphQueue[parentInfo.index];
    if (!parentAssert) {
      console.warn(
        'The parent node was not found,curPath:'.concat(assert.filePath)
      );
    }
    var parentDep = parentAssert.dependencies;
    for (var _index2 = 0; _index2 < parentDep.length; _index2++) {
      var dep = parentDep[_index2];
      if (dep.moduleAbsolutePath === assert.filePath) {
        dep.moduleIndex = curIndex;
      }
    }
  }
}
function pffe(enterOptions) {
  var options = normalizeOptions(enterOptions);
  var inputFile = options.inputFile;
  var graph = createGraph(inputFile);
  var bundle = translate(sortGraph(graph));
  seal(bundle, options);
  console.log('executed successfully!!');
}
// export default pffe;
module.exports = pffe;

exports.traverse = traverse;

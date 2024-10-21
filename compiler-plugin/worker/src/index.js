const { isArray, isFunction, isObject, isString } = require('lodash');
const MagicString = require('magic-string');
const { readFile } = require('../../../scripts/utils');
const { createFilter } = require('@rollup/pluginutils');
const {
  placeholderWorker,
  DEFAULT_SUFFIX,
  prefix,
  regWorkerUrl,
  placeholderCompilerCodeBackquoteRepalce
} = require('./constants');
const Dependence = require('./Dependence');
const { workerRegFactory, createParsingRules } = require('./utils');
const {
  workerCodeName,
  workerCodeClosingNote,
  workerCreateFunctionParam
} = require('@dswda/service-utils/constants');

const workerFunction = new Function(
  workerCreateFunctionParam,
  `return \`((${workerCreateFunctionParam})=>{
    let ${workerCodeName} = '\${${workerCreateFunctionParam} || placeholderWorker}';
    ${workerCodeClosingNote}
    new Worker(${workerCodeName});
  })()\``
);

/**
 *
 * @param {*} code
 * @param {*} id file path
 * @param {*} dep Dependence
 * @param { compiler status  } status   start | end
 * @returns
 */
function filter(code, id, dep, status = 'start') {
  if (!dep.checkWorker(code, status)) return false;
  if (!dep.checkExtensions(id)) return false;
  if (!dep.filter(id)) return false;
  return true;
}
function normalizeInclude(include) {
  if (!include) return [];
  if (!isArray(include)) return [include];
  return include;
}
function normalizeExclude(exclude) {
  if (!exclude) return [];
  if (!isArray(exclude)) return [exclude];
  return exclude;
}
function normalizeExtensions(extensions) {
  if (!extensions || !isArray(extensions)) return DEFAULT_SUFFIX;
  return extensions;
}
function normalizeParser(parser) {
  if (!parser || !isFunction(parser)) return null;
  return parser;
}

function normalizeAlias(alias) {
  if (!alias) return [];
  if (!isArray(alias)) return [];
  return alias.filter(alia => isObject(alia));
}
function normalizeResolve(resolve) {
  if (!resolve || !isString(resolve)) return '';
  return resolve;
}

function normalizeFilter(filter, options) {
  if (isFunction(filter)) {
    delete options.include;
    delete options.exclude;
    return options;
  }
  const { include, exclude } = options;
  const filterOptions = {};
  if (options.resolve) {
    filterOptions.resolve = options.resolve;
    // delete options.resolve;
  }
  options.filter = createFilter(include, exclude, filterOptions);
  return options;
}
function getOptions(options) {
  if (!options || !isObject(options)) {
    options = {};
  }
  const {
    include,
    exclude,
    filter,
    workerPath,
    extensions,
    parser,
    alias,
    resolve
  } = options;
  const pluginOptions = {
    include: normalizeInclude(include),
    exclude: normalizeExclude(exclude),
    prefix: options.prefix || prefix,
    extensions: normalizeExtensions(extensions),
    parser: normalizeParser(parser),
    workerPath: workerPath || '',
    resolve: normalizeResolve(resolve),
    alias: normalizeAlias(alias)
  };
  normalizeFilter(filter, pluginOptions);
  return pluginOptions;
}

function createWorkerPluginFactory(enterOption) {
  const options = getOptions(enterOption);
  const dep = new Dependence(options);
  return {
    name: '@dswda/rollup-plugin-worker',
    options(config) {
      dep.setConfig(config);
    },
    async resolveId(importee, importer) {
      if (!dep.urlScheme.test(importee)) return null;
      const path = importee.slice(prefix.length);
      const resolveId = await this.resolve(path, importer);
      if (!resolveId) {
        throw Error(`Cannot find module '${path}' from '${importer}'`);
      }
      const newId = resolveId.newId;
      return prefix + newId;
    },
    async transform(code, id) {
      if (!filter(code, id, dep)) return null;
      const sm = new MagicString(code);
      let importMatch = null;
      let importName = '';
      let fromPath = '';
      const pckName = '';
      const parser = createParsingRules(dep);
      while ((importMatch = parser(code)) !== null) {
        importName = importMatch.handler;
        fromPath = importMatch.from;
        sm.remove(importMatch.index, importMatch.index + importMatch[0].length);
      }

      let match;
      const codeReg = workerRegFactory(importName);
      while ((match = codeReg.exec(code)) !== null) {
        const matchStart = match.index;
        const matchEnd = match.index + match[0].length;
        const workerCode = await transCode(fromPath);
        let workerUrl = placeholderWorker + Date.now();
        let exist = false;
        if (!workerCode) {
          // 循环依赖解析
          if (dep.hasDepId(id)) {
            workerUrl = dep.getWorkerUrlById(id);
            exist = true;
          } else {
            workerUrl = placeholderWorker + Date.now();
          }
          dep.setTransform(false);
          // sm.overwrite(matchStart, matchEnd, workerFunction(workerUrl));
        }
        workerUrl &&
          dep.addDep(workerUrl, {
            pckName,
            id,
            target: fromPath,
            worker: dep.workerPath
          });

        sm.overwrite(matchStart, matchEnd, workerFunction(workerUrl));
      }
      return {
        code: sm.toString(),
        map: sm.generateMap()
      };
    },
    async renderChunk(code, chunk) {
      // if (dep.canTransform) return;
      if (!filter(code, chunk.facadeModuleId, dep, 'end')) return null;
      let match;
      if (!(match = code.match(regWorkerUrl))) return null;
      const flag = match[0];
      if (!flag) return null;
      const config = dep.depConfig(flag.slice(1, -1));
      const materialCode = await transCode(config.target, config.worker);
      if (!materialCode) return null;
      const { equipment, materials } = materialCode || {};
      const sm = new MagicString(
        updateCode(code, regWorkerUrl, materials, equipment)
      );
      return {
        code: sm.toString(),
        map: sm.generateMap()
      };
    }
  };
}
function renderUrl(bufferStr) {
  // tip: __BACKTICK__ => placeholderCompilerCodeBackquoteRepalce
  const blob = new Blob([
    bufferStr.replaceAll(placeholderCompilerCodeBackquoteRepalce, '`')
  ]);
  return URL.createObjectURL(blob);
}
async function transCode(filePath, workerPath) {
  let source = await readFile(filePath);
  if (!source) return false;
  if (workerPath) {
    const workerSource = await readFile(workerPath);
    if (workerSource) {
      source = source + workerSource;
    }
  }
  const code = generatorCode(source);
  return code;
}

function generatorCode(code) {
  let materials = code.replaceAll('`', placeholderCompilerCodeBackquoteRepalce);
  /**
   * worker的内容是module/package下的内容。 由于babel helpers中的某些提示有一些换行\n.将文件保存字符串后，在
   * 使用的地方转成使用的内容时，在worker中解析js时报错
   */
  materials = materials.replace(
    /(["'])([\s\S]*?)\1/g,
    (match, quote, content) => {
      const replaced = content.replace(/\\n/g, '');
      return quote + replaced + quote;
    }
  );
  return {
    equipment:
      '\n// @ts-ignore \n' +
      renderUrl
        .toString()
        .replaceAll(
          'placeholderCompilerCodeBackquoteRepalce',
          `'${placeholderCompilerCodeBackquoteRepalce}'`
        ),
    materials: `${renderUrl.name}(\`${materials}\`)`
  };
}

function updateCode(code, reg, materials, equipment) {
  code = code.replace(reg, materials);
  return (code += equipment);
}

module.exports = createWorkerPluginFactory;

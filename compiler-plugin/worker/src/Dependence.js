const {
  DEFAULT_SUFFIX,
  escapeRegExpCharacters,
  importReg,
  commonReg,
  prefix,
  regWorkerUrl
} = require('./constants');

const { get, isFunction, isString } = require('lodash');

const importRegFactofy = (prefix, model = '') => {
  let reg = null;

  return function () {
    if (reg) return reg;
    return (reg = new RegExp(
      importReg.toString().slice(1, -2).replace('webworker::', prefix),
      model
    ));
  };
};

let creaetImportReg;

const commonRegFactofy = (prefix, model = '') => {
  let reg = null;

  return function () {
    if (reg) return reg;
    return (reg = new RegExp(
      commonReg.toString().slice(1, -2).replace('webworker::', prefix),
      model
    ));
  };
};

let creaetCommonReg;

const URLSchemeFactory = prefix => () => new RegExp(prefix);
let createScheme;

const extensionsRegFactory = extensions =>
  new RegExp(`(${extensions.map(escapeRegExpCharacters).join('|')})$`);

let createExtensionsReg;

class Dependence {
  dep = new Map();
  config = {
    canTransform: true,
    pluginOption: null,
    compilerConfig: null
  };

  constructor(pluginOption) {
    this.config.pluginOption = pluginOption;
    createScheme = URLSchemeFactory(
      get(this.config, 'pluginOption.prefix', prefix)
    );
    creaetImportReg = importRegFactofy(
      get(this.config, 'pluginOption.prefix', prefix),
      'g'
    );
    creaetCommonReg = commonRegFactofy(
      get(this.config, 'pluginOption.prefix', prefix),
      'g'
    );
    createExtensionsReg = extensionsRegFactory(
      get(this.config, 'pluginOption.extensions', DEFAULT_SUFFIX)
    );
  }

  get parseFn() {
    return get(this.config, 'pluginOption.parser', null);
  }

  get resolve() {
    return get(this.config, 'pluginOption.resolve', '');
  }

  get alias() {
    return get(this.config, 'pluginOption.alias', []);
  }

  get hasParseFn() {
    return !!this.parseFn;
  }

  get canTransform() {
    return this.config.canTransform;
  }

  get importReg() {
    return creaetImportReg();
  }

  get commonReg() {
    return creaetCommonReg();
  }

  get urlScheme() {
    return createScheme();
  }

  get pluginOption() {
    return get(this.config, 'pluginOption', {});
  }

  get extensions() {
    return get(this.config, 'pluginOption.extensions', DEFAULT_SUFFIX);
  }

  get prefix() {
    return get(this.config, 'pluginOption.prefix', prefix);
  }

  get include() {
    return get(this.config, 'pluginOption.include', []);
  }

  get exclude() {
    return get(this.config, 'pluginOption.exclude', []);
  }

  get workerPath() {
    return get(this.config, 'pluginOption.workerPath', []);
  }

  findAlia(alia) {
    if (!alia || !isString(alia)) return false;
    for (const scope in this.alias) {
      if (scope === alia) return this.alias[scope];
    }
    return undefined;
  }

  /**
   *
   * @param {*} code
   * @param { compiler status  } status   start | end
   */
  checkWorker(code, status = 'start') {
    if (status === 'start') {
      const targetImport = this.importReg.test(code);
      this.importReg.lastIndex = 0;
      return targetImport;
    }
    if (status === 'end') {
      return regWorkerUrl.test(code);
    }
    return false;
  }

  filter(filePath) {
    const filter = get(this.config, 'pluginOption.filter', null);
    if (!isFunction(filter)) return () => true;
    return filter(filePath);
  }

  checkExtensions(filePath) {
    return createExtensionsReg.test(filePath);
  }

  setConfig(config) {
    this.config.compilerConfig = config;
    return this;
  }

  inputPath() {
    return get(this.config, 'compilerConfig.input', '');
  }

  outputPath() {
    return get(this.config, 'compilerConfig.output', '');
  }

  setTransform(canTransform) {
    this.config.canTransform = canTransform;
  }

  hasDepConfigId(id) {
    const has = false;
    if (!this.dep.size) return false;
    for (const [workerUrl, config] of this.dep) {
      if (!config || !config.id) continue;
      if (config.id === id) return true;
    }
    return has;
  }

  hasDepId(id) {
    if (!this.dep.size) return false;
    return this.hasDepConfigId(id);
  }

  getWorkerUrlById(id) {
    if (!id || !this.dep.size) return undefined;
    return this.depWorkerUrlById(id);
  }

  addDep(workerUrl, options) {
    this.dep.set(workerUrl, options);
  }

  depHas(workerUrl) {
    if (!this.dep.size) return false;
    return this.dep.has(workerUrl);
  }

  depConfig(workerUrl) {
    if (!this.dep.size || !this.dep.has(workerUrl)) return false;
    return this.dep.get(workerUrl);
  }

  depConfigById(id) {
    if (!this.dep.size) return null;
    const config = null;
    for (const [workerUrl, config] of this.dep) {
      if (!config || !config.id) continue;
      if (config.id === id) return config;
    }
    return config;
  }

  depWorkerUrlById(id) {
    if (!this.dep.size) return undefined;
    const url = undefined;
    for (const [workerUrl, config] of this.dep) {
      if (!config || !config.id) continue;
      if (config.id === id) return workerUrl;
    }
    return url;
  }

  find(workerUrl) {
    if (!this.dep.size) return false;
    return this.dep.get(workerUrl);
  }

  del(workerUrl) {
    this.dep.remove(workerUrl);
  }

  clean() {
    this.dep = new Map();
  }
}

module.exports = Dependence;

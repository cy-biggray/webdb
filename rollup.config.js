import path from 'path';
import typescript from 'rollup-plugin-typescript2';
import json from '@rollup/plugin-json';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import replace from '@rollup/plugin-replace';
import babel from '@rollup/plugin-babel';
import nodePolyfills from 'rollup-plugin-polyfill-node';
import terser from '@rollup/plugin-terser';
import cleanup from 'rollup-plugin-cleanup';
// import webWorker from './scripts/plugins/rollup-plugin-webworker';
import webWorker from './compiler-plugin/worker/src/index';

import { DEFAULT_EXTENSIONS } from '@babel/core';
import { createFilter } from '@rollup/pluginutils';
import { hasOwn, initModuleConfig } from './scripts/utils';

const {
  workerCodeName,
  workerCodeClosingNote,
  workerDefaultUrlName
} = require('@dswda/service-utils/constants');

const extensions = DEFAULT_EXTENSIONS.concat('.ts');

const {
  DEFAULT_BUILD_MODULE,
  BUILD_SOURCE,
  SOURCE_CONFIG_NAME
} = require('./scripts/constants');
// eslint-disable-next-line no-debugger
debugger;
const masterVersion = require('./package.json').version;
const packageFormats = process.env.formats && process.env.formats.split(',');
const sourceMap = process.env.sourceMap === 'true';
const target = process.env.target;
const rootDir = process.env.rootDir;
const moduleSource = require(path.resolve(
  rootDir,
  BUILD_SOURCE,
  SOURCE_CONFIG_NAME
));

const modules = initModuleConfig();
const m = process.env.m || DEFAULT_BUILD_MODULE; // module

const packagsDir = path.resolve(__dirname, m);
const packageDir = path.resolve(packagsDir, target);
const pkgName = path.basename(packageDir);

const resolve = p => path.resolve(packageDir, p);

const pkg = require(resolve('package.json'));

const buildOptions = pkg.buildOptions || {};

const formats = packageFormats || pkg.buildOptions.formats || [];

const language = buildOptions.language || moduleSource.language || 'ts';
const declarationDir = `${m}/${target}/dist/types`;
const filterModuleInclude = modules.map(
  module => module.split('/').shift() + '/*/src/**'
);
const filter = genFilter('');

const enterMap = formmatEnter(formats);

const workerPlugin = function () {
  if (hasOwn(buildOptions, 'useWorker') && !buildOptions.useWorker) return {};
  return webWorker({
    parser(option) {
      const { from } = option;
      const list = from.split('/');
      const pkgName = list.slice(1, 2).pop();
      option.from = path.resolve(
        __dirname,
        `packages/${pkgName}/dist/${pkgName}.global-prod.js`
      );
      return option;
    },
    workerPath: path.resolve(
      __dirname,
      `packages/collection/dist/collection.worker.js`
    )
  });
};

function createTs() {
  if (hasOwn(moduleSource, 'language') && moduleSource.language !== 'ts')
    return {};
  if (hasOwn(buildOptions, 'language') && buildOptions.language !== 'ts')
    return {};
  return typescript({
    useTsconfigDeclarationDir: true,
    clean: true,
    tsconfig: path.resolve(__dirname, 'tsconfig.json'),
    tsconfigOverride: {
      compilerOptions: {
        sourceMap,
        declaration: pkg.buildOptions.types,
        declarationDir
      }
    }
  });
}
const outputConfig = {
  'esm-bundler': {
    file: resolve(`dist/${pkgName}.esm-bundler.js`),
    format: 'es'
  },
  'esm-bundler-prod': {
    file: resolve(`dist/${pkgName}.esm-bundler-prod.js`),
    format: 'es'
  },
  cjs: {
    file: resolve(`dist/${pkgName}.cjs.js`),
    format: 'cjs'
  },
  'cjs-prod': {
    file: resolve(`dist/${pkgName}.cjs-prod.js`),
    format: 'cjs'
  },
  global: {
    file: resolve(`dist/${pkgName}.global.js`),
    format: 'iife'
  },
  'global-prod': {
    file: resolve(`dist/${pkgName}.global-prod.js`),
    format: 'iife'
  }
};
const babelConfig = {
  babelHelpers: 'runtime',
  extensions,
  filter
};
const commonPlugins = [
  json(),
  createTs(),
  createReplacePlugin(),
  workerPlugin(),
  commonjs(),
  nodePolyfills(),
  nodeResolve(),
  cleanup()
];

function createReplacePlugin(Production, isBrowserBuild, isGlobalBuild) {
  const replacements = {
    __VERSION__: `"${masterVersion}"`,
    __DEV__: Production,
    __BROWSER__: isBrowserBuild,
    __GLOBAL__: isGlobalBuild
  };
  Object.keys(replacements).forEach(item => {
    if (item in process.env) {
      replacements[item] = process.env[item];
    }
  });
  return replace({
    values: replacements,
    preventAssignment: true
  });
}
const config =
  Array.isArray(formats) &&
  formats.length &&
  formats.map(format => createConfig(format, outputConfig[format]));

export default config;
function createConfig(format, output) {
  const plugins = Array.from(commonPlugins.filter(Boolean));
  output.sourcemap = sourceMap || false;
  output.exports = 'named';
  let external = ['@rollup/pluginutils'];
  if (/(-prod)$/.test(format)) {
    plugins.push(
      terser({
        output: {
          comments: function (node, comment) {
            // return new RegExp(workerCodeClosingNote).test(comment.value);
            return comment.value;
          }
        },
        mangle: {
          reserved: [
            workerCodeName,
            workerDefaultUrlName,
            workerCodeClosingNote
          ]
        }
      })
    );
  }
  if (format === 'global' || format === 'global-prod') {
    output.name = pkg.buildOptions.name;
  } else {
    external = external.concat([
      ...Object.keys(pkg.dependencies || []),
      ...Object.keys(pkg.peerDependencies || [])
    ]);
  }
  // if (format !== 'esm-bundler') {
  plugins.push(babel(babelConfig));
  // }
  return {
    input: createInput(format),
    output,
    external,
    plugins
  };
}

function genFilter(path = '') {
  return createFilter(filterModuleInclude, ['node_modules/**'], {
    resolve: path
  });
}

function createInput(format) {
  // return resolve(`src/index.${language}`);
  return enterMap[format] || resolve(`src/index.${language}`);
}

function formmatEnter(formats) {
  const extra = buildOptions.extra;
  const enterName = 'index';
  const enterKV = {};

  if (!extra || !extra.enter) {
    addIndex(formats, enterName);
    return enterKV;
  }
  const enter = extra.enter;
  for (const indexName in enter) {
    const types = enter[indexName];
    if (!types) continue;
    addIndex(types, indexName);
  }

  function addIndex(types, indexName) {
    for (let index = 0; index < types.length; index++) {
      const type = types[index];
      enterKV[type] = getEnter(indexName);
    }
  }
  function getEnter(name) {
    return resolve(`src/${name}.${language}`);
  }
  return enterKV;
}

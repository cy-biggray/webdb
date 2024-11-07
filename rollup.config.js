import path from 'path';
import json from '@rollup/plugin-json';
import replace from '@rollup/plugin-replace';
import babel from '@rollup/plugin-babel';
import cleanup from 'rollup-plugin-cleanup';
// import webWorker from './scripts/plugins/rollup-plugin-webworker';

import { DEFAULT_EXTENSIONS } from '@babel/core';
import { createFilter, normalizePath } from '@rollup/pluginutils';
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
const visualizer = process.env.visualizer === 'true';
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

const formats = packageFormats || buildOptions.formats || [];

const nodeEnvironment = buildOptions.module === 'node';

const language = buildOptions.language || moduleSource.language || 'ts';
const declarationDir = `${m}/${target}/dist/types`;
const filterModuleInclude = modules.map(
  module => module.split('/').shift() + '/*/src/**'
);
const filter = genFilter('');

const enterMap = formmatEnter(formats);

const workerPlugin = function () {
  if (hasOwn(buildOptions, 'useWorker') && !buildOptions.useWorker) return {};
  // return webWorker({
  return require('@dswda/rollup-plugin-worker').default({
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

function ts() {
  if (hasOwn(moduleSource, 'language') && moduleSource.language !== 'ts')
    return [];
  if (hasOwn(buildOptions, 'language') && buildOptions.language !== 'ts')
    return [];
  return [
    require('rollup-plugin-typescript2')({
      useTsconfigDeclarationDir: true,
      clean: true,
      tsconfig: path.resolve(__dirname, 'tsconfig.json'),
      tsconfigOverride: {
        compilerOptions: {
          sourceMap,
          declaration: buildOptions.types,
          declarationDir
        }
      }
    })
  ];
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
const commonPlugins = [json(), ...ts(), createReplacePlugin(), workerPlugin()];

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

if (visualizer) {
  commonPlugins.unshift(
    require('rollup-plugin-visualizer').visualizer(outOptions => {
      const filePath = normalizePath(outOptions.file || 'bundle-stats.html');
      const name = filePath.split('/').pop().replace(/\.js$/, '.html');
      return {
        filename: 'visualizer/' + name,
        title: name,
        open: true
      };
    })
  );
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
  // let external = ['@rollup/pluginutils'];
  let external = [];
  if (/(-prod)$/.test(format)) {
    plugins.push(
      require('@rollup/plugin-terser')({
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
    output.name = buildOptions.name;
  } else {
    external = external.concat([
      ...Object.keys(pkg.dependencies || []),
      ...Object.keys(pkg.peerDependencies || [])
    ]);
  }

  const nodeplugins = [
    require('@rollup/plugin-commonjs')(),
    ...(format === 'cjs' || nodeEnvironment
      ? []
      : [require('rollup-plugin-polyfill-node')()]),
    require('@rollup/plugin-node-resolve').nodeResolve()
  ];

  plugins.push(...nodeplugins);
  // if (format !== 'esm-bundler') {
  plugins.push(babel(babelConfig));
  // }
  plugins.push(cleanup());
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

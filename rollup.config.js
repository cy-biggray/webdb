import path from 'path';
// const formats = pkg.buildOptions.formats || [];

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

const extensions = DEFAULT_EXTENSIONS.concat('.ts');

const { DEFAULT_BUILD_PACKAGE } = require('./scripts/constants');
// eslint-disable-next-line no-debugger
debugger;
const masterVersion = require('./package.json').version;
const packageFormats = process.env.formats && process.env.formats.split(',');
const sourceMap = process.env.sourceMap === 'true';
const target = process.env.target;

const b = process.env.b || DEFAULT_BUILD_PACKAGE; //

const packagsDir = path.resolve(__dirname, b);
const packageDir = path.resolve(packagsDir, target);
const pkgName = path.basename(packageDir);

const resolve = p => path.resolve(packageDir, p);

const pkg = require(resolve('package.json'));

const declarationDir = `${b}/${target}/dist/types`;
const filter = genFilter(packageDir);

const workerPlugin = webWorker({
  parser(option) {
    const { from } = option;
    const list = from.split('/');
    const pkgName = list.slice(1, 2).pop();
    option.from = path.resolve(
      __dirname,
      `packages/${pkgName}/dist/${pkgName}.global.js`
    );
    return option;
  },
  workerPath: path.resolve(
    __dirname,
    `packages/collection/dist/collection.worker.js`
  )
});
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
  }
};
const babelConfig = {
  babelHelpers: 'runtime',
  extensions,
  filter
};
const plugins = [
  commonjs(),
  nodeResolve(),
  workerPlugin,
  nodePolyfills(),
  createReplacePlugin(),
  json(),
  typescript({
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
  }),

  cleanup()
];
const formats = packageFormats || pkg.buildOptions.formats || [];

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
  const p = Array.from(plugins);
  output.sourcemap = sourceMap || false;
  output.exports = 'named';
  let external = [];
  if (/(-prod|global)$/.test(format)) {
    p.push(terser());
  }
  if (format === 'global') {
    output.name = pkg.buildOptions.name;
  } else {
    external = external.concat([
      ...Object.keys(pkg.dependencies || {}),
      ...Object.keys(pkg.peerDependencies || {})
    ]);
  }
  // if (format !== 'esm-bundler') {
  p.push(babel(babelConfig));
  // }
  return {
    input: resolve(`src/index.ts`),
    output,
    external,
    plugins: p
  };
}

function genFilter(path) {
  return createFilter(['src/**'], ['node_modules/**'], {
    resolve: path
  });
}

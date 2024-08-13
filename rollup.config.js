import path from 'path';
// const formats = pkg.buildOptions.formats || [];

import typescript from 'rollup-plugin-typescript2';
import json from '@rollup/plugin-json';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import replace from '@rollup/plugin-replace';
import babel from '@rollup/plugin-babel';
import nodePolyfills from 'rollup-plugin-polyfill-node';
import { terser } from 'rollup-plugin-terser';
import cleanup from 'rollup-plugin-cleanup';
import webWorker from './scripts/plugins/rollup-plugin-webworker';

const { DEFAULT_BUILD_PACKAGE } = require('./scripts/constants');

const masterVersion = require('./package.json').version;
const packageFormats = process.env.formats && process.env.formats.split(',');
const sourceMap = process.env.sourceMap === 'true';
const target = process.env.target;

const b = process.env.b || DEFAULT_BUILD_PACKAGE;

const packagsDir = path.resolve(__dirname, b);
const packageDir = path.resolve(packagsDir, target); // 入口
const pkgName = path.basename(packageDir);

const resolve = p => path.resolve(packageDir, p);

const pkg = require(resolve('package.json'));

const declarationDir = `${b}/${target}/dist/types`;

const outputConfig = {
  'esm-bundler': {
    file: resolve(`dist/${pkgName}.esm-bundler.js`),
    format: 'es'
  },
  cjs: {
    file: resolve(`dist/${pkgName}.cjs.js`),
    format: 'cjs'
  },
  global: {
    file: resolve(`dist/${pkgName}.global.js`),
    format: 'iife'
  }
};
const plugins = [
  webWorker(),
  // terser(),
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
  commonjs(),
  nodeResolve(),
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
export default Array.isArray(formats) &&
  formats.length &&
  formats.map(format => createConfig(format, outputConfig[format]));

function createConfig(format, output) {
  output.sourcemap = sourceMap || false;
  output.exports = 'named';
  let external = [];
  if (format !== 'esm-bundler') {
    plugins.push(
      babel({
        babelHelpers: 'runtime',
        exclude: 'node_modules/**'
      })
    );
  }
  if (format === 'global') {
    output.name = pkg.buildOptions.name;
  } else {
    external = external.concat([
      ...Object.keys(pkg.dependencies || {}),
      ...Object.keys(pkg.peerDependencies || {})
    ]);
  }
  return {
    input: resolve(`src/index.ts`),
    output,
    external,
    plugins
  };
}

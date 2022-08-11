/* eslint-env node */
const findCacheDir = require('find-cache-dir');
const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

// export { inlineWorkerPlugin as default };
module.exports = inlineWorkerPlugin;

function inlineWorkerPlugin(extraConfig) {
  return {
    name: 'esbuild-plugin-inline-worker',

    setup(build) {
      build.onLoad(
        { filter: /\.worker\.(js|jsx|ts|tsx)$/ },
        async ({ path: workerPath }) => {
          // let workerCode = await fs.promises.readFile(workerPath, {
          //   encoding: 'utf-8',
          // });

          const workerCode = await buildWorker(workerPath, extraConfig);
          return {
            contents: `const inlineWorker = require('__inline-worker') 
            module.exports =  function Worker() {
  return inlineWorker(${JSON.stringify(workerCode)});
}
`,
            loader: 'js'
          };
        }
      );

      const name = extraConfig.workerName
        ? { name: extraConfig.workerName }
        : {};

      const inlineWorkerFunctionCode = `
      module.exports= function inlineWorker(scriptText) {
  let blob = new Blob([scriptText], {type: 'text/javascript'});
  let url = URL.createObjectURL(blob);
  let worker = new Worker(url, ${JSON.stringify(name)});
  URL.revokeObjectURL(url);
  return worker;
}
`;

      build.onResolve({ filter: /^__inline-worker$/ }, ({ path }) => {
        return { path, namespace: 'inline-worker' };
      });
      build.onLoad({ filter: /.*/, namespace: 'inline-worker' }, () => {
        return { contents: inlineWorkerFunctionCode, loader: 'js' };
      });
    }
  };
}

const cacheDir = findCacheDir({
  name: 'esbuild-plugin-inline-worker',
  create: true
});

async function buildWorker(workerPath, extraConfig) {
  const scriptNameParts = path.basename(workerPath).split('.');
  scriptNameParts.pop();
  scriptNameParts.push('js');
  const scriptName = scriptNameParts.join('.');
  const bundlePath = path.resolve(cacheDir, scriptName);

  if (extraConfig) {
    delete extraConfig.entryPoints;
    delete extraConfig.outfile;
    delete extraConfig.outdir;
    delete extraConfig.workerName;
  }

  await esbuild.build({
    entryPoints: [workerPath],
    bundle: true,
    minify: true,
    outfile: bundlePath,
    target: 'es2017',
    format: 'esm',
    ...extraConfig
  });

  return fs.promises.readFile(bundlePath, { encoding: 'utf-8' });
}

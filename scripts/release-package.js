// git bash here:  winpty npm.cmd run release-package
const {
  message,
  resolve,
  existPath,
  readJsonFile
} = require('@dswda/service-utils');
const { choose } = require('@dswda/service-utils/choose');
const { STATUS } = require('@dswda/service-utils/constants');
const { exec } = require('@dswda/service-utils/fs');

(async () => {
  async function packageInfo(path = '') {
    if (!path) return '';
    if (!existPath(path)) return '';
    try {
      const result = await readJsonFile(path);
      return result;
    } catch (error) {
      message('Failed to read the configuration file ' + error, STATUS.ERROR);
      process.exit(1);
    }
  }
  try {
    const { moduleName, packageName, independent } = await choose([
      'module',
      'independent'
    ]);
    // debugger;
    // const pckPath = resolve(
    //   process.cwd(),
    //   moduleName,
    //   packageName,
    //   'package.json'
    // );
    // const pkg = await packageInfo(pckPath);
    // const independent =
    //   (pkg && pkg.buildOptions && pkg.buildOptions.independent) || false;
    let command = `npm run release -- -m=${moduleName} --${moduleName}=${packageName}`;
    if (independent) {
      command += ' --independent';
    }
    message(`exec command:${command}`, STATUS.SUCCESS);
    await exec(command, {
      stdio: 'inherit'
    });
    message('build success!!!', STATUS.SUCCESS);
  } catch (error) {
    message('build fail error:' + error, STATUS.ERROR);
    process.exit(1);
  }
})();

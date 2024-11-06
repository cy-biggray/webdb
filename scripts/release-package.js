// git bash here:  winpty npm.cmd run release-package
const { message } = require('@dswda/service-utils');
const { choose } = require('@dswda/service-utils/choose');
const { STATUS } = require('@dswda/service-utils/constants');
const { exec } = require('@dswda/service-utils/fs');

(async () => {
  try {
    const { moduleName, packageName } = await choose();
    const command = `npm run release -- -m=${moduleName} --${moduleName}=${packageName}`;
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

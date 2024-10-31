// git bash here:  winpty npm.cmd run build-package
const { message } = require('@dswda/service-utils');
const { choose } = require('@dswda/service-utils/choose');
const { STATUS } = require('@dswda/service-utils/constants');
const { execSync } = require('child_process');

(async () => {
  try {
    const { moduleName, packageName } = await choose();
    const command = `npm run packages -- -m=${moduleName} --${moduleName}=${packageName}`;
    message(`exec command:${command}`, STATUS.SUCCESS);
    execSync(command);
    message('build success!!!', STATUS.SUCCESS);
  } catch (error) {
    message('build fail', STATUS.ERROR);
    process.exit(1);
  }
})();

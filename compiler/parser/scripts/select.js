const { message } = require('@dswda/service-utils');
const { cli } = require('../bin/parser-cli');

(async () => {
  try {
    await cli();
    message('\n update success!!');
  } catch (error) {
    message('\n update fail, error:' + error);
    process.exit(1);
  }
})();

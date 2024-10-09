const DEFAULT_CONFIG_FILE = 'pffe.config.js';

const STATUS = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning'
};

const HELP_TEXT = `
   Usage your command [options]

   Options:

     -h,        Display this help message
     -c,        The path tp the configuration file
`;

module.exports = { DEFAULT_CONFIG_FILE, STATUS, HELP_TEXT };

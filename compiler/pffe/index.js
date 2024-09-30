'use strict';

if (process.env.NODE_ENV === 'production') {
  module.exports = require('./dist/pffe.cjs-prod.js');
} else {
  module.exports = require('./dist/pffe.cjs.js');
}

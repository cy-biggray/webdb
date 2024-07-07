const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const { resolve } = require('path');

const envPath = path.resolve(__dirname, '../.env');

function update() {
  dotenv.config({ override: true });
  console.log('update envsuccess!!!');
}

function genContent(config) {
  if (typeof config !== 'object') return '';
  return Object.entries(config)
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');
}

async function env(config) {
  return new Promise(resolve => {
    try {
      const str = genContent(config);
      fs.writeFileSync(envPath, str, 'utf-8');
      console.log('env file update success!!');
      update();
      resolve();
    } catch (error) {
      throw new Error('env file update fail', error);
    }
  });
}

module.exports = { env };

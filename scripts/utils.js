const fs = require('fs');
const path = require('path');

const dir = path.resolve(__dirname, '../packages');

const defaultTargets = (() => {
  return fs.readdirSync(dir).filter(f => {
    const dirPath = `${dir}/${f}`;
    const pckPath = `${dirPath}/package.json`;

    if (!fs.existsSync(dirPath) || !fs.existsSync(pckPath)) return false;
    if (!fs.statSync(dirPath).isDirectory()) return false;
    const source = require(pckPath);
    return !source.private && source.buildOptions;
  });
})();
function formatTarget(targets) {
  if (!targets.length) return defaultTargets;
  const map = {};
  for (let index = 0; index < targets.length; index++) {
    const target = targets[index];
    map[target] = true;
  }
  const list = defaultTargets.filter(target => map[target]);
  if (list.length) {
    return list;
  }
  return defaultTargets;
}

async function cleanResource(filePath, recursive = true) {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(filePath)) return resolve();
    const stat = fs.statSync(filePath);
    if (stat.isFile()) {
      fs.unlinkSync(filePath);
      return resolve();
    } else if (stat.isDirectory()) {
      fs.rmdir(filePath, { recursive }, err => {
        if (err) {
          return reject(err);
        }
        return resolve();
      });
      // return resolve();
    } else {
      return resolve();
    }
  });
}

async function readFile(inputFilePath) {
  return new Promise((resolve, reject) => {
    fs.readFile(inputFilePath, 'utf-8', function (err, data) {
      if (err) {
        reject(err);
      }
      resolve(data);
    });
  });
}

function requireFetch(path) {
  delete require.cache[require.resolve(path)];
  return require(path);
}

module.exports = {
  requireFetch,
  readFile,
  defaultTargets,
  formatTarget,
  cleanResource
};

const ejs = require('ejs');
const fs = require('fs');

async function generateTemplateFile(filePath = '', options = {}, outPath = '') {
  return new Promise((resolve, reject) => {
    if (!filePath || !outPath) return reject(new Error('The params invalid'));
    ejs.renderFile(filePath, options, function (err, code) {
      if (err) {
        return reject(new Error('generator template file fail'));
      }
      fs.writeFileSync(outPath, code);
      resolve(outPath);
    });
  });
}

module.exports = { generateTemplateFile };

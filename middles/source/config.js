module.exports = {
  generateIndexjs: {
    on: true,
    papth: 'assets/index.ejs'
  },
  generateDTS: true,
  apiConfig: {
    path: 'assets/api-extractor.ejson',
    param: ['moduleName']
  }
};

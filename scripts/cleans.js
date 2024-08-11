const { dir, cleanDirs } = require('./utils');
(async () => await cleanDirs(dir, 'dist'))();

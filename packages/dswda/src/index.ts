import { createDB, appStart } from '@dswda/core';

/**
 * @public
 */
function simpleCreateDB() {
  const app = createDB();
  return appStart(app);
}

export { simpleCreateDB };

export * from '@dswda/core';

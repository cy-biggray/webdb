import { createDB } from '@dswda/core';

function simpleCreateDB() {
  const app = createDB();
  return app.start();
}

export { simpleCreateDB };

export * from '@dswda/core';

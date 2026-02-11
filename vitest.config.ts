import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const fromRoot = (path: string) => resolve(rootDir, path);

export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
    exclude: ['node_modules', 'dist', '**/dist/**', '**/build/**', 'temp'],
    globals: false
  },
  resolve: {
    alias: {
      'webworker::@dswda/collection': fromRoot(
        'test/stubs/collection-worker.ts'
      ),
      '@dswda/shared': fromRoot('packages/shared/src'),
      '@dswda/types': fromRoot('packages/types/src'),
      '@dswda/core': fromRoot('packages/core/src'),
      '@dswda/collection': fromRoot('packages/collection/src'),
      '@dswda/localdb': fromRoot('packages/localdb/src'),
      '@dswda/chain': fromRoot('plugins/chain/src')
    }
  }
});

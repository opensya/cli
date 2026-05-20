import { resolve } from 'node:path';
import { rmRecursive } from './rm-recursive';
import { log as logger } from '@clack/prompts';

export async function cleanupOutputDirs(rootDir: string, outputDir: string) {
  logger.info('Cleaning up generated Opensya files and caches...');
  await rmRecursive(
    [outputDir, 'dist', 'node_modules/.vite', 'node_modules/.cache'].map(
      (dir) => resolve(rootDir, dir),
    ),
  );
}

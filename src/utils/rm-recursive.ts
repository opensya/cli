import { promises } from 'node:fs';
import { log as logger } from '@clack/prompts';

export async function rmRecursive(paths: string[]) {
  await Promise.all(
    paths
      .filter((p) => typeof p === 'string')
      .map(async (path) => {
        logger.error(`Removing recursive path: ${path}`);
        await promises
          .rm(path, {
            recursive: true,
            force: true,
          })
          .catch(() => {});
      }),
  );
}

import { defineCommand } from 'citty';
import { loadConfig } from '@opensya/config';
import { resolve } from 'node:path';
import { log as logger } from '@clack/prompts';
import { cleanupOutputDirs } from '../utils/clean-output-dirs';

export default defineCommand({
  meta: {
    name: 'cleanup',
    description: 'Clean up generated Opensya files and caches',
  },
  async run() {
    const config = await loadConfig();
    resolve(config.cwd, config.output);

    await cleanupOutputDirs(config.rootDir, config.output);
    logger.success('Cleanup complete!');
  },
});
//#endregion

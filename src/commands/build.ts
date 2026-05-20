import { defineCommand } from 'citty';
import { run, sharedRunArgs } from '../utils/run';

export default defineCommand({
  meta: {
    name: 'build',
    description: 'Build Opensya for production deployment',
  },
  args: {
    ...sharedRunArgs,
  },

  run({ args }) {
    run('build', args);
  },
});

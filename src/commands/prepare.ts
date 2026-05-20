import { defineCommand } from 'citty';
import { run, sharedRunArgs } from '../utils/run';

export default defineCommand({
  meta: {
    name: 'prepare',
    description: 'Prepare Opensya for development/build',
  },
  args: {
    ...sharedRunArgs,
  },

  run({ args }) {
    run('prepare', args);
  },
});

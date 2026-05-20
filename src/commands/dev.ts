import { defineCommand } from 'citty';
import { run, sharedRunArgs } from '../utils/run';

export default defineCommand({
  meta: {
    name: 'dev',
    description: 'Run Opensya development server',
  },
  args: {
    ...sharedRunArgs,

    watch: {
      type: 'boolean',
      alias: 'w',
      description: 'Watch for changes',
    },

    host: {
      alias: 'h',
      description: 'Host to listen on',
    },
  },

  run({ args }) {
    run('dev', { ...args, watch: true });
  },
});

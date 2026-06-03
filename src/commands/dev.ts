import { defineCommand } from 'citty';
import { sharedRunArgs } from '../utils/args';
import { dev } from '@opensya/core/run/dev';

export default defineCommand({
  meta: {
    name: 'dev',
    description: 'Run OpenSya development server',
  },
  args: {
    ...sharedRunArgs,

    host: {
      alias: 'h',
      description: 'Host to listen on',
      type: 'boolean',
    },
  },

  async run({ args }) {
    if (args.serverOnly && args.clientOnly) {
      throw new Error('"serverOnly" and "clientOnly" cannot be used together.');
    }

    void dev(args);
  },
});

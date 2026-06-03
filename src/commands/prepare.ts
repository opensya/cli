import { defineCommand } from 'citty';
import { sharedRunArgs } from '../utils/args';
import { prepare } from '@opensya/core/run/prepare';

export default defineCommand({
  meta: {
    name: 'prepare',
    description: 'Prepare OpenSya for development/build',
  },
  args: {
    ...sharedRunArgs,
  },

  run({ args }) {
    if (args.serverOnly && args.clientOnly) {
      throw new Error('"serverOnly" and "clientOnly" cannot be used together.');
    }

    void prepare(args);
  },
});

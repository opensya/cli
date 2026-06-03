import { defineCommand } from 'citty';
import { sharedRunArgs } from '../utils/args';
import { build } from '@opensya/core/run/build';

export default defineCommand({
  meta: {
    name: 'build',
    description: 'Build OpenSya for production deployment',
  },
  args: {
    ...sharedRunArgs,
  },

  run({ args }) {
    if (args.serverOnly && args.clientOnly) {
      throw new Error('"serverOnly" and "clientOnly" cannot be used together.');
    }

    void build(args);
  },
});

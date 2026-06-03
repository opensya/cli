// import { start } from '@opensya/core';

export const sharedRunArgs = {
  serverOnly: {
    type: 'boolean',
    description: 'Only server',
  },

  clientOnly: {
    type: 'boolean',
    description: 'Only client',
  },
} as const;

export function run(
  command: 'dev' | 'build' | 'prepare',
  args: Record<string, any>,
) {
  const options = { command, ...args };

  // if (!args.client) start(options);
}

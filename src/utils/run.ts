import { start } from '@opensya/server';

export const sharedRunArgs = {
  server: {
    type: 'boolean',
    description: 'Only server',
  },

  client: {
    type: 'boolean',
    description: 'Only client',
  },
} as const;

export function run(
  command: 'dev' | 'build' | 'prepare',
  args: Record<string, any>,
) {
  const options = { command, ...args };

  if (!args.client) start(options);
}

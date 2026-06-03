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

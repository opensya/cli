import { defineCommand, runMain } from 'citty';

const name = 'opensya';
const version = '0.28.1';
const description = 'Opensya CLI';

const commands = {
  create: () => import('./commands/create').then((m) => m.default),
  dev: () => import('./commands/dev').then((m) => m.default),
  prepare: () => import('./commands/prepare').then((m) => m.default),
  build: () => import('./commands/build').then((m) => m.default),
  cleanup: () => import('./commands/cleanup').then((m) => m.default),
  info: () => import('./commands/info').then((m) => m.default),
};

const main = defineCommand({
  meta: {
    name,
    alias: 'sya',
    version,
    description,
  },

  subCommands: commands,
});

void runMain(main);

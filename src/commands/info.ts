import { defineCommand } from 'citty';
import os from 'node:os';
import process from 'node:process';
import { colors } from 'consola/utils';
import { log as logger, outro } from '@clack/prompts';
import { detectPackageManager } from 'nypm';
import { getPackageManagerVersion } from '../utils/get-package-manager-version';
import { isBun, isDeno } from 'std-env';
import { readPackageJSON } from 'pkg-types';

export default defineCommand({
  meta: {
    name: 'info',
    description: 'Get information about Opensya project',
  },

  args: {},

  async run() {
    const cwd = process.cwd();
    const osType = os.type();
    let packageManager = (await detectPackageManager(cwd))?.name;
    if (packageManager) {
      packageManager += `@${getPackageManagerVersion(packageManager)}`;
    }

    const infoObj: Record<string, string | undefined> = {
      'Operating system':
        osType === 'Darwin'
          ? `macOS ${os.release()}`
          : osType === 'Windows_NT'
            ? `Windows ${os.release()}`
            : `${osType} ${os.release()}`,

      CPU: `${os.cpus()[0]?.model || 'unknown'} (${os.cpus().length} cores)`,

      ...(isBun
        ? // @ts-ignore
          { 'Bun version': Bun?.version }
        : isDeno
          ? // @ts-ignore
            { 'Deno version': Deno?.version.deno }
          : { 'Node.js version': process.version }),

      'Package manager': packageManager ?? 'unknown',

      'Opensya/cli version': (await readPackageJSON(cwd)).version,
      'Opensya version': (await readPackageJSON('@opensya/server')).version,

      'Nest.js version': (await readPackageJSON('@nestjs/core')).version,
      'Nuxt version': (await readPackageJSON(cwd)).version,
    };

    const docsURL = 'https://opensya.io/docs';
    const repo = 'opensya/opensya';

    const moreInfoObj = {
      'Read documentation': docsURL,
      'Report an issue': `https://github.com/${repo}/issues/new?template=bug-report.yml`,
      'Suggest an improvement': `https://github.com/${repo}/discussions/new`,
    };

    logger.info(
      [colors.bgCyanBright(colors.black(' Opensya project info '))].join(' '),
      {
        spacing: 1,
      },
    );
    logger.message('', { spacing: 0 });

    printObj(infoObj);

    logger.info([colors.bgCyanBright(colors.black(' More infos '))].join(' '), {
      spacing: 1,
    });
    logger.message('', { spacing: 0 });

    printObj(moreInfoObj);
    outro(''.padEnd(5, '*****'));
  },
});

function printObj(infoObj: Record<string, string | undefined>) {
  let firstColumnLength = 0;
  let secondColumnLength = 0;
  Object.entries(infoObj).map(([label, val]) => {
    if (label.length > firstColumnLength) {
      firstColumnLength = label.length + 4;
    }

    if ((val || 'unknown').length > secondColumnLength) {
      secondColumnLength = (val || 'unknown').length + 2;
    }
  });

  firstColumnLength = Math.max(firstColumnLength, 30);

  for (const key of Object.keys(infoObj)) {
    const value = infoObj[key] ?? 'unknown';
    logger.message(
      [
        colors.bold(key),
        colors.dim('-'.repeat(firstColumnLength - key.length)),
        colors.dim('⮞'),
        colors.cyanBright(value),
      ].join(' '),
      { spacing: 0, symbol: colors.cyanBright('🠶') },
    );
  }
}

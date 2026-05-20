import { defineCommand } from 'citty';
import {
  downloadTemplate as gigetDownloadTemplate,
  DownloadTemplateResult,
  startShell,
} from 'giget';
import {
  box,
  cancel,
  confirm,
  intro,
  isCancel,
  log as logger,
  outro,
  select,
  Task,
  tasks,
  text,
} from '@clack/prompts';
import { installDependencies, PackageManagerName } from 'nypm';
import { x } from 'tinyexec';
import { colors } from 'consola/utils';
import { join, relative, resolve } from 'node:path';
import { existsSync, mkdirSync } from 'node:fs';
import { cp, rm, mkdir } from 'node:fs/promises';
import { execSync } from 'node:child_process';
import { readPackageJSON, writePackageJSON } from 'pkg-types';
import { OpensyaIcon, themeColor } from '../utils/icon';

const DEFAULT_REGISTRY =
  'https://raw.githubusercontent.com/opensya/templates/main/templates';

export default defineCommand({
  meta: {
    name: 'create',
    description: 'Initialize a fresh project',
  },

  args: {
    name: {
      type: 'positional',
      description: 'Project name',
      required: true,
    },

    folder: {
      type: 'string',
      description: 'Project directory',
      alias: 'f',
    },

    packageManager: {
      type: 'string',
      description: 'Package manager choice (npm, pnpm, yarn, bun)',
    },

    install: {
      type: 'boolean',
      default: true,
      description: 'Install dependencies after project creation',
    },

    gitInit: {
      type: 'boolean',
      description: 'Initialize git repository',
    },

    shell: {
      type: 'boolean',
      description: 'Start shell after installation in project directory',
    },

    offline: {
      type: 'boolean',
      description: 'Force offline mode',
    },

    preferOffline: {
      type: 'boolean',
      description: 'Prefer offline mode',
    },

    template: {
      type: 'string',
      alias: 't',
      description: 'Template name',
      default: 'default',
    },
  },

  async run({ args }) {
    process.stdout.write(`\n${OpensyaIcon}\n\n`);

    intro(
      colors.bold(
        `Welcome to Opensya!`
          .split('')
          .map((m) => `${themeColor}${m}`)
          .join(''),
      ),
    );

    let folder = await getProjectFolder({
      folder: args.folder,
      name: args.name,
    });

    const templateName = args.template ?? 'default';

    const packageManager = await getPackageManager();
    const gitInit = await getGitInit(args.gitInit);

    logger.step(
      `Creating project in ${colors.cyan(relativeToProcess(folder))}`,
    );

    folder = await checkFolder(folder);

    // const template = await downloadTemplate(
    //   folder,
    //   templateName,
    //   args.name,
    //   args,
    // );

    const template = await downloadOpensyaTemplate(
      folder,
      templateName,
      args.name,
      {
        offline: args.offline,
        preferOffline: args.preferOffline,
      },
    );

    if (!args.install) logger.info('Skipping install dependencies step.');
    else {
      const setupTasks: Task[] = [
        {
          title: `Installing dependencies with ${colors.cyan(packageManager)}`,
          task: async () => {
            await installDependencies({
              cwd: folder,
              packageManager: {
                name: packageManager,
                command: packageManager,
              },
              silent: true,
            });
            return 'Dependencies installed';
          },
        },
      ];

      if (gitInit) {
        setupTasks.push({
          title: 'Initializing git repository',
          task: async () => {
            try {
              await x('git', ['init', folder], {
                throwOnError: true,
                nodeOptions: { stdio: 'inherit' },
              });
              return 'Git repository initialized';
            } catch (err) {
              return `Git initialization failed: ${err as any}`;
            }
          },
        });
      }

      try {
        await tasks(setupTasks);
      } catch (err) {
        if (process.env.DEBUG) throw err;
        logger.error((err as any).toString());
        process.exit(1);
      }
    }

    outro(
      `✨ Opensya project has been created with the ${colors.cyan(templateName)} template.`,
    );

    const relativeTemplateDir = relative(process.cwd(), template.dir) || '.';
    const runCmd = packageManager === 'deno' ? 'task' : 'run';
    box(
      `\n${[
        !args.shell &&
          relativeTemplateDir.length > 1 &&
          colors.cyan(`cd ${relativeTemplateDir}`),
        colors.cyan(`${packageManager} ${runCmd} dev`),
      ]
        .filter(Boolean)
        .map((step) => ` › ${step}`)
        .join('\n')}\n`,
      ` 👉 Next steps `,
      {
        contentAlign: 'left',
        titleAlign: 'left',
        width: 'auto',
        titlePadding: 2,
        contentPadding: 0,
        rounded: true,
        withGuide: false,
        formatBorder: (text) => `${themeColor + text}\x1B[0m`,
      },
    );

    if (args.shell) startShell(folder);
  },
});

const cwd = process.cwd();
function relativeToProcess(path: string) {
  return relative(cwd, path) || path;
}

async function getProjectFolder({
  folder,
  name,
  message = 'Where would you like to create your project?',
}: { folder?: string; name?: string; message?: string } = {}) {
  if (!folder) {
    const defaultDir = name ?? 'opensya-project';

    const result = await text({
      message,
      placeholder: `./${defaultDir}`,
      defaultValue: defaultDir,
    });

    if (isCancel(result)) {
      cancel('Operation cancelled.');
      process.exit(1);
    }

    folder = result;
  }

  return resolve(cwd, relativeToProcess(folder));
}

const packageManagerOptions = Object.keys({
  npm: void 0,
  pnpm: void 0,
  yarn: void 0,
  bun: void 0,
  deno: void 0,
});

function detectCurrentPackageManager() {
  const userAgent = process.env.npm_config_user_agent;
  if (!userAgent) return;
  const [name] = userAgent.split('/');
  if (packageManagerOptions.includes(name)) return name;
}

async function getPackageManager(packageManagerArg?: string) {
  const currentPackageManager = detectCurrentPackageManager();

  const packageManagerSelectOptions = packageManagerOptions.map((pm) => ({
    label: pm,
    value: pm as PackageManagerName,
    hint: currentPackageManager === pm ? 'current' : void 0,
  }));

  if (packageManagerArg && packageManagerOptions.includes(packageManagerArg)) {
    return packageManagerArg as PackageManagerName;
  }

  const result = await select({
    message: 'Which package manager would you like to use?',
    options: packageManagerSelectOptions,
    initialValue: currentPackageManager,
  });
  if (isCancel(result)) {
    cancel('Operation cancelled.');
    process.exit(1);
  }

  return result as PackageManagerName;
}

async function getGitInit(gitInit?: boolean) {
  if (typeof gitInit === 'boolean') return gitInit;

  const result = await confirm({ message: 'Initialize git repository?' });
  if (isCancel(result)) {
    cancel('Operation cancelled.');
    process.exit(1);
  }

  return result;
}

async function checkFolder(folder: string) {
  if (existsSync(folder)) {
    const selectedAction = await select({
      message: `The directory ${colors.cyan(relativeToProcess(folder))} already exists. What would you like to do?`,
      options: [
        {
          value: 'override',
          label: 'Override its contents',
        },
        {
          value: 'different',
          label: 'Select different directory',
        },
        {
          value: 'abort',
          label: 'Abort',
        },
      ],
    });
    if (isCancel(selectedAction)) {
      cancel('Operation cancelled.');
      process.exit(1);
    }
    switch (selectedAction) {
      case 'override':
        break;
      case 'different': {
        folder = await getProjectFolder({
          message: 'Please specify a different directory:',
        });

        break;
      }
      default:
        process.exit(1);
    }
  }

  return folder;
}

type DownloadOptions = {
  offline?: boolean;
  preferOffline?: boolean;
};

async function downloadOpensyaTemplate(
  folder: string,
  templateName: string,
  projectName: string,
  options: DownloadOptions = {},
) {
  const template = options.offline
    ? await downloadLocalTemplate(folder, templateName)
    : options.preferOffline
      ? ((await downloadLocalTemplate(folder, templateName)) ??
        (await downloadRemoteTemplate(folder, templateName, options)))
      : await downloadRemoteTemplate(folder, templateName, options);

  if (!template) {
    throw new Error(`Template "${templateName}" not found`);
  }

  await patchPackageName(folder, projectName);

  return template;
}

async function downloadRemoteTemplate(
  folder: string,
  templateName: string,
  options: DownloadOptions,
) {
  return gigetDownloadTemplate(templateName, {
    dir: folder,
    force: true,
    registry: DEFAULT_REGISTRY,
    offline: options.offline,
    preferOffline: options.preferOffline,
  });
}

async function downloadLocalTemplate(folder: string, templateName: string) {
  const source = join(__dirname, '../../templates', templateName);

  if (!existsSync(source)) return null;

  await rm(folder, { recursive: true, force: true });
  await mkdir(folder, { recursive: true });
  await cp(source, folder, {
    recursive: true,
    force: true,
  });

  return {
    dir: folder,
    source,
  };
}

async function patchPackageName(folder: string, projectName: string) {
  const packageJsonPath = resolve(folder, 'package.json');

  if (!existsSync(packageJsonPath)) return;

  const pkg = await readPackageJSON(packageJsonPath);

  const slug = projectName
    .toLowerCase()
    .replace(/[^\w-]/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-|-$/g, '');

  if (!slug) return;

  pkg.name = slug;

  await writePackageJSON(packageJsonPath, pkg);
}

# 🚀 OpenSya CLI

The official CLI for creating and managing OpenSya applications.

## Quick start

Create a new project:

```sh
pnpm create opensya
```

or

```sh
npx opensya create
```

## Usage

```sh
pnpm create opensya <project-name>
```

**Example:**

```sh
pnpm create opensya my-app
```

## Templates

Use the `--template` option to select a starter template.

```sh
pnpm create opensya my-app --template module
```

Available templates:

* `default`
* `module`

## Options

| Option              | Description                                    |
| ------------------- | ---------------------------------------------- |
| `--template`        | Template name                                  |
| `--package-manager` | Package manager (`pnpm`, `npm`, `yarn`, `bun`) |
| `--offline`         | Use local templates only                       |
| `--prefer-offline`  | Prefer local templates before remote registry  |
| `--git-init`        | Initialize git repository                      |
| `--install`         | Install dependencies after project creation                   |
| `--shell`           | Start shell in project directory               |

## Examples

Create a module:

```sh
pnpm create opensya my-module --template module
```

Create a project without installing dependencies:

```sh
pnpm create opensya my-app --no-install
```

Use local templates only:

```sh
pnpm create opensya my-app --offline
```

## Development

Clone repository:

```sh 
git clone https://github.com/opensya/cli.git
```

Install dependencies:

```sh 
pnpm install
```

Run locally:

```sh
pnpm dev
```

## License

[MIT](./LICENSE) - Made with 💚 by [OpenSya](https://github.com/opensya)

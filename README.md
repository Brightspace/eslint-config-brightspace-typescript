# eslint-config-brightspace-typescript

Common Brightspace TypeScript eslint configs. Sub-configs extend the corresponding [`eslint-config-brightspace`](https://github.com/Brightspace/eslint-config-brightspace) JS config and add a TypeScript layer (`typescript-eslint` typed rules + `eslint-plugin-import` typescript resolver + per-extension `import/extensions`).

## Installation

```shell
npm install eslint-config-brightspace eslint-config-brightspace-typescript --save-dev
```

`eslint-config-brightspace` is a peer dependency.

## Usage

Each sub-config is a flat-config array that can be spread into your `eslint.config.js`:

```js
import { nodeConfig } from 'eslint-config-brightspace-typescript';

export default [
	...nodeConfig
];
```

## Available configs

| Sub-config | Extends | Use for |
|---|---|---|
| `nodeConfig` | brightspace `nodeConfig` | TypeScript Node libraries / CLIs |
| `litConfig` | brightspace `litConfig` | TypeScript [Lit](https://lit.dev/) projects |
| `testingMochaConfig` | brightspace `testingConfig` | TypeScript [Mocha](https://mochajs.org/) tests (includes [chai-friendly](https://github.com/Mavfreaks/eslint-plugin-chai-friendly) for chai assertions) |
| `testingPlaywrightConfig` | — | TypeScript [Playwright](https://playwright.dev/) tests |

Each config layers a TypeScript-only set of rules (typescript-eslint typed rules + `eslint-plugin-import` typescript resolver + per-extension `import/extensions`) on top of its base.

## Helpers

This package re-exports the `addExtensions` and `setDirectoryConfigs` helpers from `eslint-config-brightspace` (with TypeScript type declarations), so consumers don't need to import the JS-only package directly.

| Helper | Purpose |
|---|---|
| `setDirectoryConfigs(global, { dir: cfg, ... })` | Apply different sub-configs to specific directories. Files outside any listed directory fall through to `global`. |
| `addExtensions(config, ['.js', '.ts'])` | Extend a config's `files` globs to also match the given extensions. |

See [the `eslint-config-brightspace` README](https://github.com/Brightspace/eslint-config-brightspace#readme) for full documentation.

## Examples

### TypeScript Node library with mocha tests

```js
import { nodeConfig, testingMochaConfig, setDirectoryConfigs } from 'eslint-config-brightspace-typescript';

export default setDirectoryConfigs(nodeConfig, {
	'test': testingMochaConfig
});
```

### TypeScript Lit web component site

```js
import { litConfig } from 'eslint-config-brightspace-typescript';

export default [
	...litConfig
];
```

### TypeScript Playwright test suite

```js
import { nodeConfig, testingPlaywrightConfig, setDirectoryConfigs } from 'eslint-config-brightspace-typescript';

export default setDirectoryConfigs(nodeConfig, {
	'tests': testingPlaywrightConfig
});
```

### TypeScript library with both unit and integration tests

```js
import {
	nodeConfig,
	testingMochaConfig,
	testingPlaywrightConfig,
	setDirectoryConfigs
} from 'eslint-config-brightspace-typescript';

export default setDirectoryConfigs(nodeConfig, {
	'test/unit': testingMochaConfig,
	'test/integration': testingPlaywrightConfig
});
```

## Parser options

The TypeScript layer defaults to `parserOptions.projectService: true`, which auto-discovers the nearest `tsconfig.json`. To override (e.g., to pin a specific project file), spread the config and merge `languageOptions`:

```js
import { fileURLToPath } from 'node:url';
import { nodeConfig } from 'eslint-config-brightspace-typescript';

const rootPath = fileURLToPath(new URL('./', import.meta.url));

export default nodeConfig.map(config => ({
	...config,
	languageOptions: {
		...config.languageOptions,
		parserOptions: {
			...config.languageOptions?.parserOptions,
			project: ['tsconfig.json'],
			tsconfigRootDir: rootPath
		}
	}
}));
```

## Developing and Contributing

After cloning the repo, run `npm install` to install dependencies.

### Versioning and Releasing

This repo is configured to use `semantic-release`. Commits prefixed with `fix:` and `feat:` will trigger patch and minor releases when merged to `main`.

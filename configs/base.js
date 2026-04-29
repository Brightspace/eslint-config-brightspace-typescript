import { configs as tsConfigs } from 'typescript-eslint';
import importPlugin from 'eslint-plugin-import';
import stylistic from '@stylistic/eslint-plugin';

const tsFiles = ['**/*.ts', '**/*.tsx'];
const jsTsFiles = ['**/*.{js,jsx,mjs,cjs,ts,tsx}'];
const importExtensions = {
	cjs: 'always',
	js: 'always',
	jsx: 'always',
	mjs: 'always',
	ts: 'always',
	tsx: 'always'
};
const typeCheckedConfigs = tsConfigs.recommendedTypeChecked.map(config => ({
	...config,
	files: tsFiles,
	languageOptions: {
		...config.languageOptions,
		parserOptions: {
			...config.languageOptions?.parserOptions,
			projectService: true
		}
	}
}));

const importTypescriptSettings = importPlugin.flatConfigs.typescript.settings;

export default [
	...typeCheckedConfigs,
	{
		files: jsTsFiles,
		plugins: { import: importPlugin },
		settings: {
			...importTypescriptSettings,
			'import/resolver': {
				...importTypescriptSettings['import/resolver'],
				typescript: { alwaysTryTypes: true }
			}
		},
		rules: {
			...importPlugin.flatConfigs.recommended.rules,
			...importPlugin.flatConfigs.typescript.rules,
			'import/extensions': ['error', 'ignorePackages', importExtensions]
		}
	},
	{
		files: tsFiles,
		plugins: { '@stylistic': stylistic },
		rules: {
			'@typescript-eslint/array-type': ['error', { default: 'array' }],
			'@typescript-eslint/await-thenable': 'error',
			'@typescript-eslint/consistent-indexed-object-style': ['error', 'record'],
			'@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
			'@typescript-eslint/consistent-type-definitions': 'error',
			'@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports', fixStyle: 'inline-type-imports' }],
			'@typescript-eslint/explicit-function-return-type': ['error', { allowExpressions: true }],
			'@typescript-eslint/explicit-member-accessibility': ['error', { accessibility: 'no-public' }],
			'@typescript-eslint/no-floating-promises': 'error',
			'@typescript-eslint/no-misused-promises': 'error',
			'@typescript-eslint/no-non-null-assertion': 'error',
			'@typescript-eslint/prefer-nullish-coalescing': 'error',
			'@typescript-eslint/prefer-optional-chain': 'error',
			'@typescript-eslint/promise-function-async': 'error',
			'@typescript-eslint/require-await': 'error',
			'@typescript-eslint/return-await': 'error',
			'@stylistic/member-delimiter-style': ['error', {
				multiline: { delimiter: 'semi', requireLast: true },
				singleline: { delimiter: 'comma', requireLast: false }
			}]
		}
	}
];

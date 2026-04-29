import playwrightPlugin from 'eslint-plugin-playwright';
import typescriptConfig from './base.js';

const playwrightConfig = playwrightPlugin.configs['flat/recommended'];

export default [
	...typescriptConfig,
	{
		...playwrightConfig,
		rules: {
			...playwrightConfig.rules,
			'playwright/expect-expect': 'off',
			'playwright/no-skipped-test': 'off',
			'playwright/no-useless-await': 'error',
			'playwright/no-useless-not': 'error',
			'playwright/prefer-hooks-on-top': 'error',
			'playwright/prefer-native-locators': 'error',
			'playwright/consistent-spacing-between-blocks': 'error',
			'no-restricted-syntax': [
				'error',
				{
					selector: 'NewExpression[callee.name="CpuThrottle"]',
					message: 'A throttle class should only be used for debugging tests.'
				},
				{
					selector: 'NewExpression[callee.name="NetworkThrottle"]',
					message: 'A throttle class should only be used for debugging tests.'
				}
			]
		}
	}
];

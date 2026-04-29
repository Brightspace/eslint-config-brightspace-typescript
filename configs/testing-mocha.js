import { addExtensions, testingConfig } from 'eslint-config-brightspace';
import chaiFriendlyPlugin from 'eslint-plugin-chai-friendly';
import typescriptConfig from './base.js';

export default [
	...addExtensions(testingConfig, ['.js', '.ts']),
	...typescriptConfig,
	{
		plugins: { 'chai-friendly': chaiFriendlyPlugin },
		rules: {
			'no-unused-expressions': 'off',
			'@typescript-eslint/no-unused-expressions': 'off',
			'chai-friendly/no-unused-expressions': 'error'
		}
	}
];

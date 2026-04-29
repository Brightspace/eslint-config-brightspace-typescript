import { addExtensions, litConfig } from 'eslint-config-brightspace';
import typescriptConfig from './base.js';

export default [
	...addExtensions(litConfig, ['.js', '.ts']),
	...typescriptConfig
];

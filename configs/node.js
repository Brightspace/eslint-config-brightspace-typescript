import { addExtensions, nodeConfig } from 'eslint-config-brightspace';
import typescriptConfig from './base.js';

export default [
	...addExtensions(nodeConfig, ['.js', '.ts']),
	...typescriptConfig
];

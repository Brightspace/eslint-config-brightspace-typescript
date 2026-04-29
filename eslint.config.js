import { nodeConfig as brightspaceNodeConfig, setDirectoryConfigs } from 'eslint-config-brightspace';
import {
	litConfig,
	nodeConfig,
	testingMochaConfig,
	testingPlaywrightConfig
} from './index.js';
import typescriptConfig from './configs/typescript.js';

export default setDirectoryConfigs(
	brightspaceNodeConfig,
	{
		'test/typescript': typescriptConfig,
		'test/node': nodeConfig,
		'test/lit': litConfig,
		'test/testing-mocha': testingMochaConfig,
		'test/testing-playwright': testingPlaywrightConfig
	}
);

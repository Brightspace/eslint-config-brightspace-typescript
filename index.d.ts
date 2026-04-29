import type { Linter } from 'eslint';

type ConfigArray = Linter.Config[];

export const nodeConfig: ConfigArray;
export const litConfig: ConfigArray;
export const testingMochaConfig: ConfigArray;
export const testingPlaywrightConfig: ConfigArray;

/**
 * Returns a copy of `config` whose `files` globs are extended to also match the
 * given file extensions (e.g. `['.js', '.ts']`).
 */
export function addExtensions(config: ConfigArray, extensions: string[]): ConfigArray;

/**
 * Composes a global flat-config array with per-directory overrides. Each entry
 * in `directoryConfigs` is applied to files inside that directory (and its
 * subdirectories); files outside any listed directory fall through to
 * `globalConfig`.
 */
export function setDirectoryConfigs(
	globalConfig: ConfigArray,
	directoryConfigs: Record<string, ConfigArray>
): ConfigArray;

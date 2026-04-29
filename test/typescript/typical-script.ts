import { stat } from 'node:fs/promises';

interface FileMetadata {
	size: number;
	isDirectory: boolean;
}

export const cache: Record<string, FileMetadata> = {};

export const SUPPORTED_EXTENSIONS: string[] = ['.ts', '.tsx'];

export async function readMetadata(path: string): Promise<FileMetadata> {
	const stats = await stat(path);
	const result: FileMetadata = {
		size: stats.size,
		isDirectory: stats.isDirectory()
	};
	cache[path] = result;
	return result;
}

export function isSupported(extension: string): boolean {
	return SUPPORTED_EXTENSIONS.includes(extension);
}

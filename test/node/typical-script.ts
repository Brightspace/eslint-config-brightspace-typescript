import { stat } from 'node:fs/promises';
import { resolve } from 'node:path';

async function getProjectFile(name: string): Promise<string> {
	const filePath = resolve(process.cwd(), name);
	const stats = await stat(filePath);
	if (!stats.isFile()) {
		throw new Error(`Not a file: ${filePath}`);
	}
	return filePath;
}

const path = await getProjectFile('package.json');
console.log(path);

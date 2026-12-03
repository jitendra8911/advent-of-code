import { readFileSync } from 'fs';
import { join } from 'path';

export function readFile(fileName: string): string[] {

	const path = join(import.meta.dirname, 'inputs', fileName);
	const content = readFileSync(path, 'utf-8');
	const rawData = content.split('\n');

	return rawData.filter(Boolean);
}

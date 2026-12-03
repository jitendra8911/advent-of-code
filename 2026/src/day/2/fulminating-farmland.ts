import { readFileSync } from 'fs';
import { join } from 'path';
function parseFile(fileName: string): string {
	const dirName = import.meta.dirname;
	const path = join(dirName, 'inputs', fileName);
	const content = readFileSync(path, 'utf-8');

	return content;
}

function calculateDistance(start: string, end: string, colorCodes: Map<string, number>) {
	const d1 = colorCodes.get(start) ?? 0;
	const d2 = colorCodes.get(end) ?? 0;
	const diff = d2 - d1;
	if (diff > 0) {
		return diff;
	} else {
		return 6 - Math.abs(diff);
	}
}

function part1(fileName: string) {

	const program = parseFile(fileName).trim();
	const colorCodes = new Map<string, number>([['r', 0], ['o', 1], ['y', 2], ['g', 3], ['b', 4], ['v', 5]]);
	let prev = 'r';
	let totalDistance = 0;
	for (let i = 0; i < program.length; i++) {
		const curr = program[i];
		totalDistance += calculateDistance(prev, curr, colorCodes);
		prev = curr;
	}

	return totalDistance;

}

function getFarthestDistance(prev: string, colorCodes: Map<string, number>, reverseColorCodes: Map<number, string>, frequencyCount: Map<string, number>) {
	let totalDistance = 0;
	let curr = prev;
	while (frequencyCount.size > 0) {
		let currPosition = colorCodes.get(curr)!;
		if (frequencyCount.has(curr)) {
			const x = frequencyCount.get(curr)!;
			totalDistance +=  calculateDistance(prev, curr, colorCodes);
			totalDistance += 6 * (x-1);
			frequencyCount.delete(curr);
			prev = curr;
		} else {
			currPosition -= 1;
			if (currPosition < 0) {
				currPosition = 5;
			}
			curr = reverseColorCodes.get(currPosition)!;
		}
	}

	return totalDistance;
}
function part2(fileName: string) {

	const program = parseFile(fileName).trim();

	const colorCodes = new Map<string, number>([['r', 0], ['o', 1], ['y', 2], ['g', 3], ['b', 4], ['v', 5]]);
	const reverseColorCodes = new Map<number, string>([[0, 'r'], [1, 'o'], [2, 'y'], [3, 'g'], [4, 'b'], [5, 'v']]);
	const frequencyCount = new Map<string, number>();
	for (let i = 0; i < program.length; i++) {
		if (frequencyCount.has(program[i])) {
			frequencyCount.set(program[i], frequencyCount.get(program[i])! + 1)
		} else {
			frequencyCount.set(program[i], 1);
		}
	}
	return getFarthestDistance('r', colorCodes, reverseColorCodes, frequencyCount);

}

//console.log(part1('program.txt'))

console.log(part2('program.txt'))

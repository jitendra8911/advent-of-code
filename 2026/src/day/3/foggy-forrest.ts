import { readFileSync } from 'fs';
import { join } from 'path';
function parseFile(fileName: string): string[][] {
	const dirName = import.meta.dirname;
	const path = join(dirName, 'inputs', fileName);
	const content = readFileSync(path, 'utf-8').trim();
	return content.split('\n').map(row => row.split(''));
}



function isTree(position: number[], map: string[][]): boolean {
	const [x, y] = [position[0] ?? 0, position[1] ?? 0];
	return map[x] && map[x][y] === '#';
}

function isSquare(topLeft: number[], topRight: number[], bottomLeft: number[], bottomRight: number[], map: string[][]): boolean {
	return isTree(topLeft, map) && isTree(topRight, map) && isTree(bottomLeft, map) && isTree(bottomRight, map);
}
function part1(fileName: string): number {
	const map = parseFile(fileName);
	let totalSquares = 0;
	let m = (map[0] ?? []).length;
	let n = map.length;
	for (let i = 0; i < m; i++) {
		for (let j = 0; j < n; j++) {
			let topLeft = [i, j];
			for (let x = i + 1; x < m; x++) {
				const dx = x - i;
				const y = j + dx;
				if (y < n) {
					const topRight = [x, j];
					const bottomLeft = [i, y];
					const bottomRight = [x, y];
					if (isSquare(topLeft, topRight, bottomLeft, bottomRight, map)) {
						totalSquares++;
					}
				}
			}
		}
	}

	return totalSquares;
}

function getKey(x: number, y: number): string {
	return `${x},${y}`;
}

function getPositionFromKey(key: string): { x: number, y: number } {
	const position = key.split(',');
	if (position.length !== 2) {
		throw new Error(`cannot get position from key. Incorrect key format ${key}. Key should be in the format x,y`);
	}
	if (isNaN(parseInt(position[0])) || isNaN(parseInt(position[1]))) {
		throw new Error(`Incorrect key format ${key}. Key should be x(integer),y(integer)`);
	}

	return { x: parseInt(position[0]), y: parseInt(position[1]) };
}
function part2(fileName: string): number {

	const map = parseFile(fileName);
	let totalSquares = 0;
	let m = (map[0] ?? []).length;
	let n = map.length;
	const allTrees = new Map<string, boolean>();
	for (let i = 0; i < m; i++) {
		for (let j = 0; j < n; j++) {
			if (map[i] && map[i][j] === '#') {
				allTrees.set(getKey(i, j), true);
			}
		}
	}
	for (const [key, _] of allTrees) {
		const top = getPositionFromKey(key);
		// right  = (r + offset,        c + size - offset)
		//left   = (r + size - offset, c - offset)
		//bottom = (r + size,          c + size - 2*offset)
		for (let i = top.x + 1; i < m; i++) {

			const right = { x: top.x + i, y: top.y + m - i };
			const left = {x: top.x + m - i, y: top.y - i};
			const bottom = {x: top.x + m, y: top.y + m - (2*i)};

			const rightKey = getKey(right.x, right.y);
			const leftKey = getKey(left.x, left.y);
			const bottomKey = getKey(bottom.x, bottom.y);

			if (allTrees.has(rightKey) && allTrees.has(leftKey) && allTrees.has(bottomKey)) {
				totalSquares++;
			}
		}
	}

	return totalSquares/4;

}
//console.log(part1('real-map.txt'))
console.log(part2('test1.txt'))

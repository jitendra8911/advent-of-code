import { readFileSync } from 'fs';
import { join } from 'path';

function findShortestSequenceLength(instruction: string): number {
	for (let i = 0; i < instruction.length; i++) {
		let currInstruction = instruction.slice(0, i + 1);
		let isCurrInstrSufficientForPrinting = true;
		for (let j = i + 1; j < instruction.length; j = j + i + 1) {
			const remainingInstruction = instruction.slice(j, j + i + 1);
			const nextInstruction = getDeterministicSeqFroPrinting(currInstruction, remainingInstruction);
			if (!nextInstruction) {
				isCurrInstrSufficientForPrinting = false;
				break;
			}
			currInstruction = nextInstruction;
		}
		if (isCurrInstrSufficientForPrinting) {
			return i + 1;
		}
	}

	return Number.POSITIVE_INFINITY;
}

function getDeterministicSeqFroPrinting(seq: string, instruction: string): string | undefined {
	const deterministicSequence = Array.from(seq);
	for (let i = 0; i < instruction.length; i++) {
		if (instruction[i] === deterministicSequence[i] || instruction[i] === '?') {
			continue;
		} else if (deterministicSequence[i] === '?') {
			deterministicSequence[i] = instruction[i];
		} else {
			return undefined;
		}
	}

	return deterministicSequence.join('');
}



function parseFile(fileName: string): string[] {
	const dirName = import.meta.dirname;
	const path = join(dirName, 'inputs', fileName);
	const content = readFileSync(path, 'utf-8').trim();
	return content.split('\n');
}

function part1(fileName: string): number {
	const instructions = parseFile(fileName);
	return instructions.reduce((sum, curr) => {
		sum += findShortestSequenceLength(curr);
		return sum;
	}, 0);
}

function part2(fileName: string): number {
	const instruction = parseFile(fileName).join('');
	return findShortestSequenceLength(instruction);
}
console.log(part2('real-input.txt'));

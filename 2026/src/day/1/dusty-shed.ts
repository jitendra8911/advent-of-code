import { readFileSync } from 'fs';
import { join } from 'path';
import { MaxHeap } from '../../shared/utils/max-heap.ts';
import { MinHeap } from '../../shared/utils/min-heap.ts';
class DustyShed {
	idsCountMap: Map<number, number>;
	private readonly __dirname: string;
	constructor(private fileName: string) {
		this.idsCountMap = new Map<number, number>();
		this.__dirname = import.meta.dirname;

		this.parseFile();
	}

	parseFile(): void {
		const path = join(this.__dirname, 'inputs', this.fileName);
		const content = readFileSync(path, 'utf-8');
		const ids = content.split('\n');
		ids.filter(_ => _).forEach(_ => {
			const id = parseInt(_);
			if (this.idsCountMap.has(id)) {
				this.idsCountMap.set(id, this.idsCountMap.get(id)! + 1);

			} else {
				this.idsCountMap.set(id, 1);
			}
		}
		)
	}

	buildMaxHeap(): MaxHeap {
		const arr = Array.from(this.idsCountMap.keys());
		return new MaxHeap(arr, (i, j) => {
			const x = this.idsCountMap.get(i);
			const y = this.idsCountMap.get(j);
			if (!x || !y) {
				throw new Error(`cannot find either ${i} or ${j} in the idsCountMap: ${this.idsCountMap}`);
			}
			if (x > y) return 1;
			if (x < y) return -1;
			return 0;
		});
	}

	buildMinHeap(): MinHeap {
		const arr = Array.from(this.idsCountMap.keys());
		return new MinHeap(arr, (i, j) => {

			const x = this.idsCountMap.get(i);
			const y = this.idsCountMap.get(j);
			if (!x || !y) {
				throw new Error(`cannot find either ${i} or ${j} in the idsCountMap: ${this.idsCountMap}`);
			}
			if (x < y) return 1;
			if (x > y) return -1;
			return 0;
		})
	}
}

function day1Sol(nCommonIds: number, fileName: string, commonalityType: 'least' | 'most') {
	const dustyShed = new DustyShed(fileName);
	let sol = 1;
	let mostCommonIds: MaxHeap;
	let leastCommonIds: MinHeap;
	if (commonalityType === 'most') {
		mostCommonIds = dustyShed.buildMaxHeap();
	} else {
		leastCommonIds = dustyShed.buildMinHeap();
	}
	for (let i = 0; i < nCommonIds; i++) {
		if (commonalityType === 'most') {
			sol *= mostCommonIds!.heapExtractMax();
		} else {
			sol *= leastCommonIds!.heapExtractMin();
		}
	}

	return sol;

}

console.log(day1Sol(3, 'ids.txt', 'least'));



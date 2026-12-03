export class MinHeap {
	arr: number[];
	heapSize: number;

	constructor(arr: number[], private compareFn: (i: number, j: number) => number = (i: number, j: number) => {
		if (i < j) {
			return 1;
		} else if (i > j) {
			return -1;
		} else return 0;
	}) {
		this.arr = arr;
		this.heapSize = arr.length;
		this.buildMinHeap();
	}

	private buildMinHeap() {
		for (let i = Math.floor(this.heapSize / 2) - 1; i >= 0; i--) {
			this.minHeapify(i);
		}

	}

	private left(i: number): number {
		return (2 * i) + 1;
	}

	private right(i: number): number {
		return (2 * i) + 2;
	}


	private parent(i: number): number {
		if (i % 2 === 0) {
			return (i / 2) - 1;
		}
		return Math.floor(i / 2);
	}

	private minHeapify(i: number) {

		const left = this.left(i);
		const right = this.right(i);
		let smallest: number;
		if (left <= (this.heapSize - 1) && this.compareFn(this.arr[left], this.arr[i]) > 0) {
			smallest = left;
		} else {
			smallest = i;
		}
		if (right <= (this.heapSize - 1) && this.compareFn(this.arr[right], this.arr[smallest]) > 0) {
			smallest = right;
		}
		if (smallest !== i) {
			const temp = this.arr[i];
			this.arr[i] = this.arr[smallest];
			this.arr[smallest] = temp;
			this.minHeapify(smallest);
		}
	}

	minHeapInsert(key: number) {

		this.heapSize++;
		// Seed the new slot with the key itself (not +Infinity) so a custom
		// compareFn never has to compare against a sentinel value.
		this.arr[this.heapSize - 1] = key;
		this.heapDecreaseKey(this.heapSize - 1, key);
	}

	heapDecreaseKey(i: number, key: number) {

		if (this.compareFn(key, this.arr[i]) < 0) {
			throw new Error('new key is larger than current key');
		}
		this.arr[i] = key;
		while (i > 0 && this.compareFn(this.arr[this.parent(i)], this.arr[i]) < 0) {
			const temp = this.arr[i];
			this.arr[i] = this.arr[this.parent(i)];
			this.arr[this.parent(i)] = temp;
			i = this.parent(i);
		}

	}

	heapExtractMin() {
		if (this.heapSize < 1) {
			throw new Error(`heap underflow`);
		}
		const min = this.arr[0];
		this.arr[0] = this.arr[this.heapSize - 1];
		this.heapSize--;
		this.minHeapify(0);
		return min;
	}


}

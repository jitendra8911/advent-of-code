export class MaxHeap {
	arr: number[];
	heapSize: number;

	constructor(arr: number[], private compareFn: (i: number, j: number) => number = (i: number, j: number) => {
		if (i > j) {
			return 1;
		} else if (i < j) {
			return -1;
		} else return 0;
	}) {
		this.arr = arr;
		this.heapSize = arr.length;
		this.buildMaxHeap();
	}

	 
	private buildMaxHeap() {
		for (let i = Math.floor(this.heapSize/2) - 1; i >= 0; i--) {
			this.maxHeapify(i);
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

	private maxHeapify(i: number) {

		const left = this.left(i);
		const right = this.right(i);
		let largest: number;
		if (left <= (this.heapSize - 1)  && this.compareFn(this.arr[left], this.arr[i]) > 0) {
			largest = left;
		} else {
			largest = i;
		}
		if (right <= (this.heapSize - 1) && this.compareFn(this.arr[right], this.arr[largest]) > 0) {
			largest = right;
		}
		if (largest !== i) {
			const temp = this.arr[i];
			this.arr[i] = this.arr[largest];
			this.arr[largest] = temp;
			this.maxHeapify(largest);
		}
	}

	 maxHeapInsert(key: number) {

		this.heapSize++;
		this.arr[this.heapSize - 1] = Number.NEGATIVE_INFINITY;
		this.heapIncreaseKey(this.heapSize - 1, key);
	}

	 heapIncreaseKey( i: number, key: number) {

		if (this.compareFn(key,this.arr[i]) < 0) {
			throw new Error('new key is smaller than current key');
		}
		this.arr[i] = key;
		while (i > 0 && this.compareFn(this.arr[this.parent(i)], this.arr[i]) < 0) {
			const temp = this.arr[i];
			this.arr[i] = this.arr[this.parent(i)];
			this.arr[this.parent(i)] = temp;
			i = this.parent(i);
		}

	}

	 heapExtractMax() {
		if (this.heapSize < 1) {
			throw new Error(`heap underflow`);
		}
		const max = this.arr[0];
		this.arr[0] = this.arr[this.heapSize - 1];
		this.heapSize--;
		this.maxHeapify(0);
		return max;
	}


}

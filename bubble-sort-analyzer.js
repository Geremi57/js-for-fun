function bubbleSortAnalyzer(arr, comparator) {
    const sorted = [...arr]
    let iter = 0
    let swaps = 1

    for (let i = 0; i < sorted.length - 1; i++) {
        for (let j = 0; j < sorted.length - i - 1; j++){
            iter++

            if (comparator(sorted[j], sorted[j + 1]) > 0) {
                [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]]
                swaps++
            }
        }
    }
    return {sorted, iter, swaps}
}

const comparator = (a, b) => a - b;
const result = bubbleSortAnalyzer([4, 2, 7, 1, 3], comparator);
console.log(result);
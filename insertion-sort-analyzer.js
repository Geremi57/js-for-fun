function insertionSortAnalyzer(arr, comparator){
    const sorted = [...arr]
    let iter = 0
    let swap = 0

    for (let i =1; i< sorted.length; i++){
        for (let j = i; j > 0; j--){
            iter++

            if (comparator(sorted[j-1], sorted[j]) > 0) {
                [sorted[j-1], sorted[j]] = [sorted[j], sorted[j - 1]]
                swap++
            }
        }
    }
    return {sorted, iter, swap}
}


const comparator = (a, b) => a - b;
const result = insertionSortAnalyzer([5, 2, 4, 6, 1, 3], comparator);
console.log(result)
console.log(true >  0)
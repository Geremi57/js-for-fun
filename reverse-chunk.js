function reverseChunks(arr, chunkSize) {
    const res = [...arr]
    
    for (let i = 0; i < arr.length; i+=chunkSize){
        const end = i + chunkSize
        const chunk = res.slice(i, end);
        chunk.reverse()
        for (let j = 0; j < chunk.length; j++){
            res[i+j] = chunk[j]
        }
        // return chunk
    }
    return res
}

console.log(reverseChunks([1, 2, 3, 4, 5, 6, 7], 3));
console.log(reverseChunks([10, 20, 30, 40, 50], 2));
console.log(reverseChunks([1, 2, 3, 4, 5], 4));
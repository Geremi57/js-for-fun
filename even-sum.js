function evenSum(nums){
    summ = 0
    for (let i = 1; i < nums; i ++){
        if (i % 2 == 0) {
            summ += i
        }
    }
    return summ
}

console.log(evenSum(5));
console.log(evenSum(1));
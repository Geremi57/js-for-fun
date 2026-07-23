function divisors(n){
    let arr = []
    let wasNeg = false
    if (n < 0) {
        wasNeg = true
        n *= -1
    }
    for (let i = 0; i < n; i++){
        if (n % i == 0) {
            arr.push(i)
        }
    }
    return arr
}

console.log(divisors(15));
console.log(divisors(28));
console.log(divisors(1));
console.log(divisors(-15));
function factorial(n){
  let pro = 1
    for (let i = 1; i <= n; i++){
        pro *= i
  }   
  return pro
}

console.log(factorial(5));
console.log(factorial(0));
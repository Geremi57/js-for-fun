const nestedArrayReverser =  function(words){
    if (words == []){
        // console.log()
        return "/n"
    }

    let final = ""
    words.reverse()
    for (let group of words){
        group.reverse()


        // console.log(group)
    }
    final = words.flat().join(' ')
    // const newArr = words.reverse().flatMap(gr => 
    //     gr.reverse()
    // )
    // console.log(newArr)
    return final
}



console.log(
  nestedArrayReverser([
    ["hello", "world"],
    ["this", "is"],
    ["a", "test"],
  ]),
  console.log(nestedArrayReverser([])),
);
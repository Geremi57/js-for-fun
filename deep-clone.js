function deepClone(obj, seen=new WeakMap()) {

    if (typeof obj != "object" || obj === null){
        return obj
    }
    if (seen.has(obj)){
        return seen.get(obj)
    }
    const clone = Array.isArray(obj) ? [] : {}
    console.log(clone)
    seen.set(obj, clone)

    for (const key in obj) {
        clone[key] = deepClone(obj[key], seen) 
    }

    return clone
}


const original = {
  name: "Alice",
  age: 25,
  hobbies: ["reading", "gaming"],
  address: {
    city: "Wonderland",
    zip: 12345,
  },
};

const cloned = deepClone(original);

cloned.name = "Bob";
cloned.hobbies.push("chess");
cloned.address.city = "Nowhere";

console.log(original);
console.log(cloned);
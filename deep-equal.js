 function deepEqual(obj, obj2){
    if (obj === obj2) return true

    if (typeof obj !== "object" || obj === null ||
        typeof obj2 !== "object" || obj2 === null ||
        Array.isArray(obj) !== Array.isArray(obj2)) {
            return false
        }

        const keys1 = Object.keys(obj)
        const keys2 = Object.keys(obj2)

        if (keys1.length !== keys2.length) return false

        return keys1.every((key) => key in obj2 && deepEqual(obj[key], obj2[key]))
}

const objA = {
  name: "Alice",
  age: 25,
  hobbies: ["reading", "gaming"],
  address: {
    city: "Wonderland",
    zip: 12345,
  },
};

const objB = {
  name: "Alice",
  age: 25,
  hobbies: ["reading", "gaming"],
  address: {
    city: "Wonderland",
    zip: 12345,
  },
};

const objC = {
  name: "Alice",
  age: 25,
  hobbies: ["reading", "gaming", "chess"],
  address: {
    city: "Wonderland",
    zip: 12345,
  },
};

console.log(deepEqual(objA, objB)); // true
console.log(deepEqual(objA, objC)); // false
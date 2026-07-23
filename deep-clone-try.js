function deepClone(obj){
    if (typeof obj != "object" || obj === null){
        return obj
    }

   const clone = Array.isArray(obj) ? [] : {}

   for (const key in obj){
    clone[key] = deepClone(obj[key])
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
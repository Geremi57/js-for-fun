function deepFreeze(obj){
    if (obj === null || (typeof obj !== "object" && typeof obj !== "function")) {
        return obj
    }

    Object.getOwnPropertyNames(obj).forEach((key) => {
        const value = obj[key]

        // console.log(value, key)

        if (value !== null && (typeof value === "object" || typeof value === "function")) {
            deepFreeze(value)
        }
    })

    return Object.freeze(obj)
}


const data = {
  user: "Alice",
  stats: {
    score: 100,
    achievements: ["gold", "silver"],
  },
};

deepFreeze(data);

data.user = "Bob"; // This should fail
data.stats.score = 200; // This should fail
// data.stats.achievements.push("bronze"); // This should fail

console.log(data);
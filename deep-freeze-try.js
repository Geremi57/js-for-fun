function deepFreeze(obj) {
    if (typeof obj !== "object" && typeof obj === "function" || obj === null){
        return obj
    }

    Object.getOwnPropertyNames(obj).forEach((key) => {
        const value = obj[key]

        if (value !== null && (typeof value === "object" || typeof value === "function")) {
            deepFreeze(value)
        }
    })

    return Object.freeze(obj)
}
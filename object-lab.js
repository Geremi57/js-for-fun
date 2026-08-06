const mergeAndTransform = function(objects, transforms){

    let merged = {...objects[0]}
    let keysAdded = 0

    const originalKeys = new Set(Object.keys(objects[0]));
    let keysOverwritten = 0


    for (let i = 1; i < objects.length; i++) {

    let obj = objects[i];

        for (let key in obj) {
            if (key in merged) {
                keysOverwritten++
            } else{
                keysAdded++
            }

            merged[key] = obj[key]
        }
    }

    for (let transform of transforms) {
        merged = transform(merged)
    }

    return {
        finalObject: merged,
        trasformatioCount: transforms.length,
        keysAdded,
        keysOverwritten
    }
}

const objArray = [{ a: 1, b: 2 }, { b: 3, c: 4 }, { d: 5 }];

const transforms = [
  (obj) => ({ ...obj, a: obj.a * 10 }),
  (obj) => {
    const { b, ...rest } = obj;
    return rest;
  },
  (obj) => (obj.e ? obj : { ...obj, e: "newKey" }),
];

const result = mergeAndTransform(objArray, transforms);

console.log(result);
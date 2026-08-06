function createCurriedCharacterCreator(initialCharacter) {

    let character = initialCharacter;

    function deepMerge(target, source) {

        for (let key in source) {

            if (
                typeof source[key] === "object" &&
                source[key] !== null &&
                !Array.isArray(source[key])
            ) {

                target[key] = deepMerge(target[key] || {}, source[key]);

            } else {

                target[key] = source[key];

            }
        }

        return target;
    }

    function builder(...args) {

        if (args.length === 0) {
            return character;
        }

        for (let item of args) {

            if (typeof item === "function") {
                character = item(character);
            } else {
                character = deepMerge(character, item);
            }

        }

        return builder;
    }

    return builder;
}
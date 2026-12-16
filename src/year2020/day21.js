(() => {
    function analyze(input) {
        const foods = input
            .trim()
            .split(/\r?\n/)
            .map(line => {
                const [ingredients, allergens] = line
                    .slice(0, -1)
                    .split(' (contains ');
                return {
                    ingredients: ingredients.split(' '),
                    allergens: allergens.split(', ')
                };
            });
        const possible = new Map();
        for (const food of foods)
            for (const allergen of food.allergens) {
                const previous = possible.get(allergen);
                possible.set(
                    allergen,
                    new Set(
                        food.ingredients.filter(
                            ingredient => !previous || previous.has(ingredient)
                        )
                    )
                );
            }
        return { foods, possible };
    }

    function safeCount(input) {
        const { foods, possible } = analyze(input);
        const unsafe = new Set([...possible.values()].flatMap(set => [...set]));
        return foods
            .flatMap(food => food.ingredients)
            .filter(ingredient => !unsafe.has(ingredient)).length;
    }

    function dangerousList(input) {
        const { possible } = analyze(input),
            assigned = new Map();
        while (possible.size) {
            const single = [...possible].find(
                ([, ingredients]) => ingredients.size === 1
            );
            if (!single) throw new Error('Allergen assignment is ambiguous.');
            const [allergen, ingredients] = single,
                ingredient = [...ingredients][0];
            assigned.set(allergen, ingredient);
            possible.delete(allergen);
            for (const other of possible.values()) other.delete(ingredient);
        }
        return [...assigned.keys()]
            .sort()
            .map(key => assigned.get(key))
            .join(',');
    }

    registerSolver(2020, 21, 1, function(input) {
        return safeCount(input);
    });

    registerSolver(2020, 21, 2, function(input) {
        return dangerousList(input);
    });
})();

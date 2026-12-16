(() => {
    function reactions(input) {
        const parse = text => {
            const [quantity, chemical] = text.trim().split(/\s+/);
            return { quantity: BigInt(quantity), chemical };
        };
        return new Map(
            input
                .trim()
                .split(/\r?\n/)
                .map(line => {
                    const [left, right] = line.split('=>'),
                        product = parse(right);
                    return [
                        product.chemical,
                        {
                            quantity: product.quantity,
                            ingredients: left.split(',').map(parse)
                        }
                    ];
                })
        );
    }

    function ore(recipes, fuel) {
        const surplus = new Map();

        function produce(chemical, quantity) {
            if (chemical === 'ORE') return quantity;
            const available = surplus.get(chemical) ?? 0n;
            const used = available < quantity ? available : quantity;
            quantity -= used;
            surplus.set(chemical, available - used);
            if (quantity === 0n) return 0n;
            const recipe = recipes.get(chemical);
            const batches = (quantity + recipe.quantity - 1n) / recipe.quantity;
            surplus.set(
                chemical,
                surplus.get(chemical) + batches * recipe.quantity - quantity
            );
            return recipe.ingredients.reduce(
                (sum, item) =>
                    sum + produce(item.chemical, item.quantity * batches),
                0n
            );
        }

        return produce('FUEL', fuel);
    }

    const part1 = input => ore(reactions(input), 1n).toString();

    function part2(input) {
        const recipes = reactions(input),
            budget = 1000000000000n;
        let low = 0n,
            high = 1n;
        while (ore(recipes, high) <= budget) high *= 2n;
        while (high - low > 1n) {
            const mid = (low + high) / 2n;
            if (ore(recipes, mid) <= budget) low = mid;
            else high = mid;
        }
        return low.toString();
    }

    registerSolver(2019, 14, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 14, 2, function(input) {
        return part2(input);
    });
})();

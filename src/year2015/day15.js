(() => {
    function solve(input, calorieLimit) {
        const ingredients = input.trim().split(/\r?\n/)
            .map(line => line.match(/-?\d+/g).map(Number));
        let best = 0;

        function search(index, remaining, totals) {
            if (index === ingredients.length) {
                if (remaining !== 0 || (calorieLimit && totals[4] !== 500))
                    return;
                const score = totals.slice(0, 4).reduce((product, value) =>
                    product * Math.max(0, value), 1);
                best = Math.max(best, score);
                return;
            }
            const minimum = index === ingredients.length - 1 ? remaining : 0;
            for (let amount = minimum; amount <= remaining; amount++) {
                search(
                    index + 1,
                    remaining - amount,
                    totals.map((value, i) =>
                        value + amount * ingredients[index][i])
                );
            }
        }
        search(0, 100, [0, 0, 0, 0, 0]);
        return best;
    }

    registerSolver(2015, 15, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2015, 15, 2, function(input) {
        return solve(input, true);
    });
})();

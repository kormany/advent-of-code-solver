(() => {
    function adapters(input) {
        const values = input
            .trim()
            .split(/\s+/)
            .map(Number)
            .sort((a, b) => a - b);
        return [0, ...values, values.at(-1) + 3];
    }

    function differences(input) {
        const values = adapters(input);
        let ones = 0,
            threes = 0;
        for (let i = 1; i < values.length; i++) {
            const delta = values[i] - values[i - 1];
            if (delta === 1) ones++;
            if (delta === 3) threes++;
        }
        return ones * threes;
    }

    function arrangements(input) {
        const ways = new Map([[0, 1]]);
        for (const value of adapters(input).slice(1)) {
            ways.set(
                value,
                [1, 2, 3].reduce(
                    (sum, step) => sum + (ways.get(value - step) || 0),
                    0
                )
            );
        }
        return ways.get(adapters(input).at(-1));
    }

    registerSolver(2020, 10, 1, function(input) {
        return differences(input);
    });

    registerSolver(2020, 10, 2, function(input) {
        return arrangements(input);
    });
})();

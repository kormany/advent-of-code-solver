(() => {
    function score(input, desiredOutcome) {
        let total = 0;
        for (const line of input.trim().split(/\r?\n/)) {
            const [a, b] = line.split(/\s+/);
            const opponent = 'ABC'.indexOf(a);
            const value = 'XYZ'.indexOf(b);
            const shape = desiredOutcome ? (opponent + value + 2) % 3 : value;
            const outcome = (shape - opponent + 3) % 3;
            total += shape + 1 + [3, 6, 0][outcome];
        }
        return total;
    }

    registerSolver(2022, 2, 1, function(input) {
        return score(input, false);
    });

    registerSolver(2022, 2, 2, function(input) {
        return score(input, true);
    });
})();

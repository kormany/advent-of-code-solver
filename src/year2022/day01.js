(() => {
    function calories(input) {
        return input
            .trim()
            .split(/\r?\n\s*\r?\n/)
            .map(group =>
                group
                    .split(/\s+/)
                    .map(Number)
                    .reduce((sum, n) => sum + n, 0)
            );
    }

    registerSolver(2022, 1, 1, function(input) {
        return Math.max(...calories(input));
    });

    registerSolver(2022, 1, 2, function(input) {
        return calories(input)
            .sort((a, b) => b - a)
            .slice(0, 3)
            .reduce((sum, n) => sum + n, 0);
    });
})();

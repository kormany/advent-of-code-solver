(() => {
    function pairs(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => line.split(/[-,]/).map(Number));
    }

    registerSolver(2022, 4, 1, function(input) {
        return pairs(input).filter(
            ([a, b, c, d]) => (a <= c && b >= d) || (c <= a && d >= b)
        ).length;
    });

    registerSolver(2022, 4, 2, function(input) {
        return pairs(input).filter(([a, b, c, d]) => a <= d && c <= b).length;
    });
})();

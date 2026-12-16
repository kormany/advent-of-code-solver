(() => {
    function matches(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => {
                const [winning, owned] = line
                    .split(':')[1]
                    .split('|')
                    .map(s => s.trim().split(/\s+/).map(Number));
                const set = new Set(winning);
                return owned.filter(n => set.has(n)).length;
            });
    }

    registerSolver(2023, 4, 1, function(input) {
        return matches(input).reduce(
            (sum, n) => sum + (n ? 2 ** (n - 1) : 0),
            0
        );
    });

    registerSolver(2023, 4, 2, function(input) {
        const counts = matches(input);
        const copies = counts.map(() => 1);
        for (let i = 0; i < counts.length; i++) {
            for (let j = 1; j <= counts[i] && i + j < counts.length; j++)
                copies[i + j] += copies[i];
        }
        return copies.reduce((a, b) => a + b, 0);
    });
})();

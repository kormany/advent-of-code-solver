(() => {
    function solve(input, countTimelines) {
        const grid = input.trim().split(/\r?\n/);
        let beams = new Map([[grid[0].indexOf('S'), 1n]]);
        let splits = 0;
        for (const row of grid.slice(1)) {
            const next = new Map();

            function add(x, count) {
                next.set(x, (next.get(x) ?? 0n) + count);
            }

            for (const [x, count] of beams) {
                if (row[x] === '^') {
                    splits++;
                    add(x - 1, count);
                    add(x + 1, count);
                } else add(x, count);
            }
            beams = next;
        }
        return countTimelines
            ? [...beams.values()].reduce((a, b) => a + b, 0n)
            : splits;
    }

    registerSolver(2025, 7, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2025, 7, 2, function(input) {
        return solve(input, true);
    });
})();

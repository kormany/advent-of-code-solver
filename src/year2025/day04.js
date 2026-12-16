(() => {
    function solve(input, repeat) {
        const grid = input
            .trim()
            .split(/\r?\n/)
            .map(row => [...row]);
        let total = 0;
        do {
            const accessible = [];
            for (let y = 0; y < grid.length; y++) {
                for (let x = 0; x < grid[y].length; x++) {
                    if (grid[y][x] !== '@') continue;
                    let neighbors = 0;
                    for (let dy = -1; dy <= 1; dy++) {
                        for (let dx = -1; dx <= 1; dx++) {
                            if ((dx || dy) && grid[y + dy]?.[x + dx] === '@')
                                neighbors++;
                        }
                    }
                    if (neighbors < 4) accessible.push([x, y]);
                }
            }
            total += accessible.length;
            if (!accessible.length || !repeat) return total;
            for (const [x, y] of accessible) grid[y][x] = '.';
        } while (true);
    }

    registerSolver(2025, 4, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2025, 4, 2, function(input) {
        return solve(input, true);
    });
})();

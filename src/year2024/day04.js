(() => {
    function solve(input, part) {
        const grid = input.trim().split(/\r?\n/);
        let count = 0;
        for (let y = 0; y < grid.length; y++) {
            for (let x = 0; x < grid[y].length; x++) {
                if (part === 1) {
                    for (let dy = -1; dy <= 1; dy++) {
                        for (let dx = -1; dx <= 1; dx++) {
                            if (!dx && !dy) continue;
                            if (
                                [...'XMAS'].every(
                                    (c, i) =>
                                        grid[y + i * dy]?.[x + i * dx] === c
                                )
                            )
                                count++;
                        }
                    }
                } else if (grid[y][x] === 'A') {
                    const a = grid[y - 1]?.[x - 1] + grid[y + 1]?.[x + 1];
                    const b = grid[y - 1]?.[x + 1] + grid[y + 1]?.[x - 1];
                    if (['MS', 'SM'].includes(a) && ['MS', 'SM'].includes(b))
                        count++;
                }
            }
        }
        return count;
    }

    registerSolver(2024, 4, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 4, 2, function(input) {
        return solve(input, 2);
    });
})();

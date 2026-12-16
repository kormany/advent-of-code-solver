(() => {
    function solve(input, part) {
        const grid = input
            .trim()
            .split(/\s+/)
            .map(s => [...s].map(Number));
        let total = 0;
        for (let step = 1; ; step++) {
            const queue = [],
                flashed = new Set();
            for (let r = 0; r < grid.length; r++)
                for (let c = 0; c < grid[r].length; c++)
                    if (++grid[r][c] === 10) queue.push([r, c]);
            for (let i = 0; i < queue.length; i++) {
                const [r, c] = queue[i];
                flashed.add(`${r},${c}`);
                for (let dy = -1; dy <= 1; dy++)
                    for (let dx = -1; dx <= 1; dx++) {
                        if (!dx && !dy) continue;
                        if (
                            grid[r + dy]?.[c + dx] !== undefined &&
                            ++grid[r + dy][c + dx] === 10
                        )
                            queue.push([r + dy, c + dx]);
                    }
            }
            for (const key of flashed) {
                const [r, c] = key.split(',').map(Number);
                grid[r][c] = 0;
            }
            total += flashed.size;
            if (part === 1 && step === 100) return total;
            if (part === 2 && flashed.size === grid.length * grid[0].length)
                return step;
        }
    }

    registerSolver(2021, 11, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 11, 2, function(input) {
        return solve(input, 2);
    });
})();

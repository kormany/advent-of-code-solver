(() => {
    function solve(input, part) {
        const grid = input
            .trim()
            .split(/\s+/)
            .map(s => [...s].map(Number));
        const neighbors = (r, c) =>
            [
                [r - 1, c],
                [r + 1, c],
                [r, c - 1],
                [r, c + 1]
            ].filter(([y, x]) => grid[y]?.[x] !== undefined);
        let risk = 0;
        const sizes = [],
            seen = new Set();
        for (let r = 0; r < grid.length; r++)
            for (let c = 0; c < grid[r].length; c++) {
                if (neighbors(r, c).every(([y, x]) => grid[y][x] > grid[r][c]))
                    risk += grid[r][c] + 1;
                if (grid[r][c] === 9 || seen.has(`${r},${c}`)) continue;
                const queue = [[r, c]];
                seen.add(`${r},${c}`);
                for (let i = 0; i < queue.length; i++)
                    for (const [y, x] of neighbors(...queue[i])) {
                        const key = `${y},${x}`;
                        if (grid[y][x] !== 9 && !seen.has(key)) {
                            seen.add(key);
                            queue.push([y, x]);
                        }
                    }
                sizes.push(queue.length);
            }
        return part === 1
            ? risk
            : sizes
                  .sort((a, b) => b - a)
                  .slice(0, 3)
                  .reduce((a, b) => a * b, 1);
    }

    registerSolver(2021, 9, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 9, 2, function(input) {
        return solve(input, 2);
    });
})();

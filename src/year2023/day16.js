(() => {
    const directions = [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1]
    ];

    function energy(grid, x, y, direction) {
        const stack = [[x, y, direction]],
            visited = new Set(),
            tiles = new Set();
        while (stack.length) {
            const [x, y, d] = stack.pop();
            const ch = grid[y]?.[x],
                key = `${x},${y},${d}`;
            if (!ch || visited.has(key)) continue;
            visited.add(key);
            tiles.add(`${x},${y}`);
            let next = [d];
            if (ch === '/') next = [3 - d];
            else if (ch === '\\') next = [d ^ 1];
            else if (ch === '|' && d % 2 === 0) next = [1, 3];
            else if (ch === '-' && d % 2 === 1) next = [0, 2];
            for (const n of next)
                stack.push([x + directions[n][0], y + directions[n][1], n]);
        }
        return tiles.size;
    }

    registerSolver(2023, 16, 1, function(input) {
        return energy(input.trim().split(/\r?\n/), 0, 0, 0);
    });

    registerSolver(2023, 16, 2, function(input) {
        const grid = input.trim().split(/\r?\n/);
        let best = 0;
        for (let y = 0; y < grid.length; y++)
            best = Math.max(
                best,
                energy(grid, 0, y, 0),
                energy(grid, grid[0].length - 1, y, 2)
            );
        for (let x = 0; x < grid[0].length; x++)
            best = Math.max(
                best,
                energy(grid, x, 0, 1),
                energy(grid, x, grid.length - 1, 3)
            );
        return best;
    });
})();

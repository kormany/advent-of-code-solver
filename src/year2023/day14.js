(() => {
    function tilt(grid, dx, dy) {
        const height = grid.length,
            width = grid[0].length;
        for (let r = 0; r < height; r++)
            for (let c = 0; c < width; c++) {
                let y = dy > 0 ? height - 1 - r : r,
                    x = dx > 0 ? width - 1 - c : c;
                if (grid[y][x] !== 'O') continue;
                while (grid[y + dy]?.[x + dx] === '.') {
                    grid[y][x] = '.';
                    x += dx;
                    y += dy;
                    grid[y][x] = 'O';
                }
            }
    }

    function load(grid) {
        return grid.reduce(
            (sum, row, y) =>
                sum + row.filter(ch => ch === 'O').length * (grid.length - y),
            0
        );
    }

    registerSolver(2023, 14, 1, function(input) {
        const grid = input
            .trim()
            .split(/\r?\n/)
            .map(row => [...row]);
        tilt(grid, 0, -1);
        return load(grid);
    });

    registerSolver(2023, 14, 2, function(input) {
        const grid = input
            .trim()
            .split(/\r?\n/)
            .map(row => [...row]);
        const seen = new Map(),
            total = 1000000000;
        for (let cycle = 0; cycle < total; cycle++) {
            const key = grid.map(row => row.join('')).join('\n');
            if (seen.has(key)) {
                const period = cycle - seen.get(key);
                cycle += Math.floor((total - cycle - 1) / period) * period;
            } else seen.set(key, cycle);
            for (const [dx, dy] of [
                [0, -1],
                [-1, 0],
                [0, 1],
                [1, 0]
            ])
                tilt(grid, dx, dy);
        }
        return load(grid);
    });
})();

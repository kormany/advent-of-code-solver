(() => {
    function solve(input, part) {
        const grid = input
                .trim()
                .split(/\r?\n/)
                .map(row => [...row].map(Number)),
            memo = new Map();

        function trails(x, y) {
            const key = `${x},${y}`;
            if (memo.has(key)) return memo.get(key);
            const peaks = new Set();
            let count = 0;
            if (grid[y][x] === 9) {
                peaks.add(key);
                count = 1;
            } else
                for (const [dx, dy] of [
                    [1, 0],
                    [-1, 0],
                    [0, 1],
                    [0, -1]
                ]) {
                    const nx = x + dx,
                        ny = y + dy;
                    if (grid[ny]?.[nx] !== grid[y][x] + 1) continue;
                    const next = trails(nx, ny);
                    count += next.count;
                    for (const peak of next.peaks) peaks.add(peak);
                }
            const result = { peaks, count };
            memo.set(key, result);
            return result;
        }

        let sum = 0;
        for (let y = 0; y < grid.length; y++)
            for (let x = 0; x < grid[y].length; x++)
                if (grid[y][x] === 0) {
                    const result = trails(x, y);
                    sum += part === 1 ? result.peaks.size : result.count;
                }
        return sum;
    }

    registerSolver(2024, 10, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 10, 2, function(input) {
        return solve(input, 2);
    });
})();

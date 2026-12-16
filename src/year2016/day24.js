(() => {
    function solve(input, returnHome) {
        const grid = input.trim().split(/\r?\n/),
            points = [];
        grid.forEach((row, y) =>
            [...row].forEach((cell, x) => {
                if (/\d/.test(cell)) points[+cell] = [x, y];
            })
        );
        const distances = points.map(([sx, sy]) => {
            const queue = [[sx, sy, 0]],
                seen = new Set([`${sx},${sy}`]),
                result = [];
            for (let head = 0; head < queue.length; head++) {
                const [x, y, d] = queue[head];
                if (/\d/.test(grid[y][x])) result[+grid[y][x]] = d;
                for (const [dx, dy] of [
                    [1, 0],
                    [-1, 0],
                    [0, 1],
                    [0, -1]
                ]) {
                    const nx = x + dx,
                        ny = y + dy,
                        key = `${nx},${ny}`;
                    if (
                        grid[ny]?.[nx] !== undefined &&
                        grid[ny][nx] !== '#' &&
                        !seen.has(key)
                    ) {
                        seen.add(key);
                        queue.push([nx, ny, d + 1]);
                    }
                }
            }
            return result;
        });
        let best = Infinity;

        function visit(current, remaining, cost) {
            if (cost >= best) return;
            if (!remaining.length) {
                best = Math.min(
                    best,
                    cost + (returnHome ? distances[current][0] : 0)
                );
                return;
            }
            for (const next of remaining)
                visit(
                    next,
                    remaining.filter(x => x !== next),
                    cost + distances[current][next]
                );
        }

        visit(0, points.map((_, i) => i).slice(1), 0);
        return best;
    }

    registerSolver(2016, 24, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2016, 24, 2, function(input) {
        return solve(input, true);
    });
})();

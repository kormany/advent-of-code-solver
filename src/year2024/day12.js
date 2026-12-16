(() => {
    function solve(input, part) {
        const grid = input.trim().split(/\r?\n/),
            visited = new Set();
        let total = 0;
        const directions = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1]
        ];
        for (let y = 0; y < grid.length; y++)
            for (let x = 0; x < grid[y].length; x++) {
                if (visited.has(`${x},${y}`)) continue;
                const plant = grid[y][x],
                    same = (a, b) => grid[b]?.[a] === plant;
                const queue = [[x, y]];
                visited.add(`${x},${y}`);
                let perimeter = 0,
                    corners = 0;
                for (const [a, b] of queue) {
                    for (let i = 0; i < 4; i++) {
                        const [dx, dy] = directions[i],
                            [ex, ey] = directions[(i + 1) % 4];
                        const first = same(a + dx, b + dy),
                            second = same(a + ex, b + ey);
                        if (!first) perimeter++;
                        else if (!visited.has(`${a + dx},${b + dy}`)) {
                            visited.add(`${a + dx},${b + dy}`);
                            queue.push([a + dx, b + dy]);
                        }
                        if (
                            (!first && !second) ||
                            (first && second && !same(a + dx + ex, b + dy + ey))
                        )
                            corners++;
                    }
                }
                total += queue.length * (part === 1 ? perimeter : corners);
            }
        return total;
    }

    registerSolver(2024, 12, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 12, 2, function(input) {
        return solve(input, 2);
    });
})();

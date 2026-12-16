(() => {
    function solve(input, part) {
        const grid = input.trim().split(/\r?\n/),
            groups = new Map(),
            antinodes = new Set();
        for (let y = 0; y < grid.length; y++)
            for (let x = 0; x < grid[y].length; x++) {
                const c = grid[y][x];
                if (c !== '.') {
                    if (!groups.has(c)) groups.set(c, []);
                    groups.get(c).push([x, y]);
                }
            }
        const inside = (x, y) =>
            y >= 0 && y < grid.length && x >= 0 && x < grid[y].length;
        for (const points of groups.values())
            for (let i = 0; i < points.length; i++)
                for (let j = i + 1; j < points.length; j++) {
                    const [ax, ay] = points[i],
                        [bx, by] = points[j],
                        dx = bx - ax,
                        dy = by - ay;
                    if (part === 1) {
                        for (const [x, y] of [
                            [ax - dx, ay - dy],
                            [bx + dx, by + dy]
                        ])
                            if (inside(x, y)) antinodes.add(`${x},${y}`);
                    } else {
                        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
                        const divisor = gcd(Math.abs(dx), Math.abs(dy));
                        const stepX = dx / divisor,
                            stepY = dy / divisor;
                        for (
                            let x = ax, y = ay;
                            inside(x, y);
                            x -= stepX, y -= stepY
                        )
                            antinodes.add(`${x},${y}`);
                        for (
                            let x = ax + stepX, y = ay + stepY;
                            inside(x, y);
                            x += stepX, y += stepY
                        )
                            antinodes.add(`${x},${y}`);
                    }
                }
        return antinodes.size;
    }

    registerSolver(2024, 8, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 8, 2, function(input) {
        return solve(input, 2);
    });
})();

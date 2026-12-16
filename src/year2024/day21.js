(() => {
    function solve(input, part) {
        const pads = [
                ['789', '456', '123', ' 0A'],
                [' ^A', '<v>']
            ],
            memo = new Map();

        function paths(pad, from, to) {
            const grid = pads[pad];

            function locate(c) {
                const y = grid.findIndex(row => row.includes(c));
                return [grid[y].indexOf(c), y];
            }

            const [tx, ty] = locate(to),
                [sx, sy] = locate(from),
                result = [];

            function walk(x, y, path) {
                if (x === tx && y === ty) {
                    result.push(path + 'A');
                    return;
                }
                for (const [dx, dy, c] of [
                    [1, 0, '>'],
                    [-1, 0, '<'],
                    [0, 1, 'v'],
                    [0, -1, '^']
                ]) {
                    const nx = x + dx,
                        ny = y + dy;
                    if (!grid[ny]?.[nx] || grid[ny][nx] === ' ') continue;
                    if (
                        Math.abs(nx - tx) + Math.abs(ny - ty) <
                        Math.abs(x - tx) + Math.abs(y - ty)
                    )
                        walk(nx, ny, path + c);
                }
            }

            walk(sx, sy, '');
            return result;
        }

        function transition(pad, from, to, depth) {
            const key = `${pad},${from},${to},${depth}`;
            if (memo.has(key)) return memo.get(key);
            let best = null;
            for (const path of paths(pad, from, to)) {
                let cost = 0n,
                    previous = 'A';
                if (depth === 0) cost = BigInt(path.length);
                else
                    for (const c of path) {
                        cost += transition(1, previous, c, depth - 1);
                        previous = c;
                    }
                if (best === null || cost < best) best = cost;
            }
            memo.set(key, best);
            return best;
        }

        let sum = 0n;
        for (const code of input.trim().split(/\r?\n/)) {
            let cost = 0n,
                previous = 'A';
            for (const c of code) {
                cost += transition(0, previous, c, part === 1 ? 2 : 25);
                previous = c;
            }
            sum += cost * BigInt(code.slice(0, -1));
        }
        return sum.toString();
    }

    registerSolver(2024, 21, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 21, 2, function(input) {
        return solve(input, 2);
    });
})();

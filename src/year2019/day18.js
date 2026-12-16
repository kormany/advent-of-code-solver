(() => {
    function solve(input, multiple) {
        const grid = input
            .trim()
            .split(/\r?\n/)
            .map(row => [...row]);
        let starts = [];
        let allKeys = 0;
        for (let y = 0; y < grid.length; y++)
            for (let x = 0; x < grid[y].length; x++) {
                const cell = grid[y][x];
                if (cell === '@') starts.push([x, y]);
                if (/[a-z]/.test(cell))
                    allKeys |= 1 << (cell.charCodeAt(0) - 97);
            }
        if (multiple && starts.length === 1) {
            const [x, y] = starts[0];
            for (const [dx, dy] of [
                [0, 0],
                [1, 0],
                [-1, 0],
                [0, 1],
                [0, -1]
            ])
                grid[y + dy][x + dx] = '#';
            starts = [
                [-1, -1],
                [1, -1],
                [-1, 1],
                [1, 1]
            ].map(([dx, dy]) => [x + dx, y + dy]);
            for (const [sx, sy] of starts) grid[sy][sx] = '@';
        }
        const memo = new Map();

        function reachable(position, keys) {
            const cacheKey = position.join(',') + ':' + keys;
            if (memo.has(cacheKey)) return memo.get(cacheKey);
            const queue = [[...position, 0]],
                seen = new Set([position.join(',')]),
                result = [];
            for (let i = 0; i < queue.length; i++) {
                const [x, y, distance] = queue[i];
                for (const [dx, dy] of [
                    [1, 0],
                    [-1, 0],
                    [0, 1],
                    [0, -1]
                ]) {
                    const nx = x + dx,
                        ny = y + dy,
                        cell = grid[ny]?.[nx],
                        id = `${nx},${ny}`;
                    if (!cell || cell === '#' || seen.has(id)) continue;
                    if (
                        /[A-Z]/.test(cell) &&
                        !(keys & (1 << (cell.charCodeAt(0) - 65)))
                    )
                        continue;
                    seen.add(id);
                    if (/[a-z]/.test(cell)) {
                        const bit = 1 << (cell.charCodeAt(0) - 97);
                        if (!(keys & bit)) {
                            result.push({
                                position: [nx, ny],
                                bit,
                                distance: distance + 1
                            });
                            continue;
                        }
                    }
                    queue.push([nx, ny, distance + 1]);
                }
            }
            memo.set(cacheKey, result);
            return result;
        }

        const best = new Map();

        function remaining(positions, keys) {
            if (keys === allKeys) return 0;
            const id = positions.map(p => p.join(',')).join(';') + ':' + keys;
            if (best.has(id)) return best.get(id);
            let distance = Infinity;
            for (let i = 0; i < positions.length; i++)
                for (const next of reachable(positions[i], keys)) {
                    const updated = positions.slice();
                    updated[i] = next.position;
                    distance = Math.min(
                        distance,
                        next.distance + remaining(updated, keys | next.bit)
                    );
                }
            best.set(id, distance);
            return distance;
        }

        return remaining(starts, 0);
    }

    const part1 = input => solve(input, false);
    const part2 = input => solve(input, true);

    registerSolver(2019, 18, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 18, 2, function(input) {
        return part2(input);
    });
})();

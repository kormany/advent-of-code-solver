(() => {
    function solve(input, part) {
        const grid = input.trim().split(/\r?\n/),
            width = grid[0].length;

        function find(c) {
            const y = grid.findIndex(row => row.includes(c));
            return y * width + grid[y].indexOf(c);
        }

        function distances(start) {
            const dist = new Int32Array(grid.length * width).fill(-1),
                queue = [start];
            dist[start] = 0;
            for (const cell of queue) {
                const x = cell % width,
                    y = Math.floor(cell / width);
                for (const [dx, dy] of [
                    [1, 0],
                    [-1, 0],
                    [0, 1],
                    [0, -1]
                ]) {
                    const nx = x + dx,
                        ny = y + dy,
                        next = ny * width + nx;
                    if (
                        !grid[ny]?.[nx] ||
                        grid[ny][nx] === '#' ||
                        dist[next] >= 0
                    )
                        continue;
                    dist[next] = dist[cell] + 1;
                    queue.push(next);
                }
            }
            return dist;
        }

        const from = distances(find('S')),
            to = distances(find('E')),
            normal = from[find('E')],
            limit = part === 1 ? 2 : 20;
        let count = 0;
        for (let cell = 0; cell < from.length; cell++)
            if (from[cell] >= 0) {
                const x = cell % width,
                    y = Math.floor(cell / width);
                for (let dy = -limit; dy <= limit; dy++)
                    for (
                        let dx = -(limit - Math.abs(dy));
                        dx <= limit - Math.abs(dy);
                        dx++
                    ) {
                        const nx = x + dx,
                            ny = y + dy;
                        if (
                            nx < 0 ||
                            nx >= width ||
                            ny < 0 ||
                            ny >= grid.length
                        )
                            continue;
                        const remaining = to[ny * width + nx];
                        if (
                            remaining >= 0 &&
                            normal -
                                from[cell] -
                                Math.abs(dx) -
                                Math.abs(dy) -
                                remaining >=
                                100
                        )
                            count++;
                    }
            }
        return count;
    }

    registerSolver(2024, 20, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 20, 2, function(input) {
        return solve(input, 2);
    });
})();

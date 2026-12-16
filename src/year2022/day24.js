(() => {
    function expedition(input, returnTrip) {
        const grid = input.trim().split(/\r?\n/),
            width = grid[0].length - 2,
            height = grid.length - 2;
        const start = [grid[0].indexOf('.') - 1, -1],
            end = [grid.at(-1).indexOf('.') - 1, height];
        const mod = (a, b) => ((a % b) + b) % b;

        function free(x, y, t) {
            if (
                (x === start[0] && y === start[1]) ||
                (x === end[0] && y === end[1])
            )
                return true;
            if (x < 0 || x >= width || y < 0 || y >= height) return false;
            return (
                grid[y + 1][mod(x - t, width) + 1] !== '>' &&
                grid[y + 1][mod(x + t, width) + 1] !== '<' &&
                grid[mod(y - t, height) + 1][x + 1] !== 'v' &&
                grid[mod(y + t, height) + 1][x + 1] !== '^'
            );
        }

        function travel(from, to, time) {
            let positions = new Set([from.join(',')]);
            const seen = new Set();
            while (positions.size) {
                time++;
                const next = new Set();
                for (const position of positions) {
                    const [x, y] = position.split(',').map(Number);
                    for (const [dx, dy] of [
                        [0, 0],
                        [1, 0],
                        [-1, 0],
                        [0, 1],
                        [0, -1]
                    ]) {
                        const nx = x + dx,
                            ny = y + dy,
                            key = `${nx},${ny}`,
                            state = `${key},${time % width},${time % height}`;
                        if (!free(nx, ny, time) || seen.has(state)) continue;
                        if (nx === to[0] && ny === to[1]) return time;
                        seen.add(state);
                        next.add(key);
                    }
                }
                positions = next;
            }
            throw new Error('No route found.');
        }

        const first = travel(start, end, 0);
        return returnTrip
            ? travel(start, end, travel(end, start, first))
            : first;
    }

    registerSolver(2022, 24, 1, function(input) {
        return expedition(input, false);
    });

    registerSolver(2022, 24, 2, function(input) {
        return expedition(input, true);
    });
})();

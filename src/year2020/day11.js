(() => {
    function stabilize(input, visible) {
        let grid = input
            .trim()
            .split(/\r?\n/)
            .map(line => [...line]);
        const directions = [-1, 0, 1]
            .flatMap(dy => [-1, 0, 1].map(dx => [dx, dy]))
            .filter(([dx, dy]) => dx || dy);
        const height = grid.length,
            width = grid[0].length;
        while (true) {
            let changed = false;
            const next = grid.map((row, y) =>
                row.map((seat, x) => {
                    if (seat === '.') return seat;
                    let occupied = 0;
                    for (const [dx, dy] of directions) {
                        let nx = x + dx,
                            ny = y + dy;
                        while (
                            nx >= 0 &&
                            nx < width &&
                            ny >= 0 &&
                            ny < height
                        ) {
                            if (grid[ny][nx] === '#') {
                                occupied++;
                                break;
                            }
                            if (!visible || grid[ny][nx] === 'L') break;
                            nx += dx;
                            ny += dy;
                        }
                    }
                    const result =
                        seat === 'L' && occupied === 0
                            ? '#'
                            : seat === '#' && occupied >= (visible ? 5 : 4)
                              ? 'L'
                              : seat;
                    if (result !== seat) changed = true;
                    return result;
                })
            );
            if (!changed)
                return next.flat().filter(seat => seat === '#').length;
            grid = next;
        }
    }

    registerSolver(2020, 11, 1, function(input) {
        return stabilize(input, false);
    });

    registerSolver(2020, 11, 2, function(input) {
        return stabilize(input, true);
    });
})();

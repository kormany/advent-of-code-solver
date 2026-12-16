(() => {
    function simulate(input, bursts, evolved) {
        const rows = input.trim().split(/\r?\n/),
            nodes = new Map();
        const key = (x, y) => x + ',' + y;
        for (let y = 0; y < rows.length; y++)
            for (let x = 0; x < rows[y].length; x++) {
                if (rows[y][x] === '#')
                    nodes.set(
                        key(
                            x - Math.floor(rows[y].length / 2),
                            y - Math.floor(rows.length / 2)
                        ),
                        2
                    );
            }
        const directions = [
            [0, -1],
            [1, 0],
            [0, 1],
            [-1, 0]
        ];
        let x = 0,
            y = 0,
            direction = 0,
            infections = 0;
        for (let i = 0; i < bursts; i++) {
            const position = key(x, y),
                state = nodes.get(position) || 0;
            direction = (direction + [3, 0, 1, 2][state]) % 4;
            const next = evolved ? (state + 1) % 4 : state === 0 ? 2 : 0;
            if (next === 0) nodes.delete(position);
            else nodes.set(position, next);
            if (next === 2) infections++;
            x += directions[direction][0];
            y += directions[direction][1];
        }
        return infections;
    }

    registerSolver(2017, 22, 1, function(input) {
        return simulate(input, 10000, false);
    });

    registerSolver(2017, 22, 2, function(input) {
        return simulate(input, 10000000, true);
    });
})();

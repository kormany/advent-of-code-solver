(() => {
    const directions = [
        [0, -1],
        [1, 0],
        [0, 1],
        [-1, 0]
    ];
    const pipes = {
        '|': [0, 2],
        '-': [1, 3],
        L: [0, 1],
        J: [0, 3],
        '7': [2, 3],
        F: [1, 2]
    };

    function trace(input) {
        const grid = input.trim().split(/\r?\n/);
        const sy = grid.findIndex(row => row.includes('S')),
            sx = grid[sy].indexOf('S');
        let direction = directions.findIndex(([dx, dy], d) =>
            pipes[grid[sy + dy]?.[sx + dx]]?.includes((d + 2) % 4)
        );
        const loop = [[sx, sy]];
        let x = sx,
            y = sy;
        do {
            x += directions[direction][0];
            y += directions[direction][1];
            if (x === sx && y === sy) break;
            loop.push([x, y]);
            direction = pipes[grid[y][x]].find(d => d !== (direction + 2) % 4);
        } while (true);
        return loop;
    }

    registerSolver(2023, 10, 1, function(input) {
        return trace(input).length / 2;
    });

    registerSolver(2023, 10, 2, function(input) {
        const loop = trace(input);
        let area = 0;
        for (let i = 0; i < loop.length; i++) {
            const [x, y] = loop[i],
                [nx, ny] = loop[(i + 1) % loop.length];
            area += x * ny - y * nx;
        }
        return (Math.abs(area) - loop.length) / 2 + 1;
    });
})();
